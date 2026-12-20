import type { GameMode, Kuva, LahinItem, MittariItem, NaytteleItem, PhaseSpec, RoundContext, Uid, VisaItem } from '../../types.ts';
import { isInt } from '../../util.ts';
import { mittariPisteet } from './mielipiteet.ts';
import { bottiPiirros, onPiirros } from './piirros.ts';
import {
  arvo, bottiavain, eiKysymyksia, hylkaa, hyvaksy, laitteet, leiri, mukana, osuus, pisteet, poimi, PUOLIKAS, sekoita, sopii, TAYSI, tulosrivit, vaihe,
  valinta, vuorossa, type LeiriTulos,
} from './yhteiset.ts';

/** Uusia pelejä muiden pelien sisällöstä: luvut, visakysymykset, näyttelykortit ja mittarit. */

const leirilaiset = (ctx: RoundContext, ok: (uid: Uid, team: string) => boolean = () => true): Uid[] =>
  Object.values(ctx.players).filter((p) => p.team && ok(p.uid, p.team)).map((p) => p.uid);
const keskiarvo = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
const ryhmita = (inputs: Record<Uid, { value: unknown }>, n: number): Uid[][] => {
  const out: Uid[][] = Array.from({ length: n }, () => []);
  for (const [u, i] of Object.entries(inputs)) out[i.value as number]?.push(u);
  return out;
};

// ---------- Yli vai ali? (Lähimmäksen luvut) ----------

/** Vastaukset: varmasti enemmän, ehkä enemmän, ehkä vähemmän, varmasti vähemmän */
export const YLIALI_PISTEET = { varma: TAYSI, ehka: 60, ehkaVaarin: 30 };

/** Selvästi väärä mutta uskottava luku; pyöristetään kahteen merkitsevään numeroon. */
export function vaitaLuku(oikea: number, kerroin: number): number {
  const x = oikea * kerroin;
  const k = x >= 100 ? 10 ** (Math.floor(Math.log10(x)) - 1) : 1;
  const n = Math.max(1, Math.round(x / k) * k);
  return n === oikea ? n + (kerroin > 1 || n === 1 ? 1 : -1) : n;
}

interface YliAliState {
  q: (LahinItem & { vaite: number })[];
  i: number;
  stage: 'question' | 'reveal';
  aanet: Uid[][];
  tulos: LeiriTulos[];
}
export const yliali: GameMode<YliAliState> = {
  id: 'yliali',
  minPlayers: 2,
  needs: eiKysymyksia,
  leiri: { pool: 'lahin', take: (n) => n },
  init: (ctx) => ({
    q: ((ctx.questions.items ?? []) as LahinItem[]).slice(0, ctx.count).map((x) => ({ ...x, vaite: vaitaLuku(x.answer, ctx.rng.pick([0.4, 0.55, 0.7, 1.4, 1.7, 2.2])) })),
    i: -1, stage: 'reveal', aanet: [], tulos: [],
  }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.q.length, prompt: s.q[s.i].prompt, unit: s.q[s.i].unit, vaite: s.q[s.i].vaite });
    if (s.stage === 'question') {
      s.stage = 'reveal';
      const { answer, unit } = s.q[s.i];
      return vaihe('reveal', { kind: 'l-yliali-reveal', ...base(), answer, aanet: s.aanet, tulos: s.tulos, say: `Oikea vastaus on ${answer} ${unit}.` });
    }
    if (++s.i >= s.q.length) return 'round-end';
    s.stage = 'question';
    const q = s.q[s.i];
    return vaihe('question', { kind: 'l-yliali-question', ...base(), say: `${q.prompt} Onko oikea luku enemmän vai vähemmän kuin ${q.vaite}?` }, { input: 'mc', audience: leirilaiset(ctx) });
  },
  validateInput: (_s, phase, raw) => (phase.input === 'mc' ? valinta(raw, 4) : hylkaa('no-input')),
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'question') {
      s.aanet = ryhmita(inputs, 4);
      const q = s.q[s.i];
      const yli = q.answer > q.vaite;
      const p = (u: Uid) => {
        const n = arvo(inputs, u) as number | undefined;
        if (n === undefined) return 0;
        const oikein = n < 2 === yli;
        return n === 0 || n === 3 ? (oikein ? YLIALI_PISTEET.varma : 0) : oikein ? YLIALI_PISTEET.ehka : YLIALI_PISTEET.ehkaVaarin;
      };
      for (const t of mukana(ctx)) teamDeltas[t.id] = pisteet(keskiarvo(laitteet(ctx, t.id).map(p)) / TAYSI);
      s.tulos = tulosrivit(ctx, teamDeltas);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, _p, _u, ctx) => {
    const yli = s.q[s.i].answer > s.q[s.i].vaite === ctx.rng.next() < 0.7;
    return yli ? ctx.rng.int(2) : 2 + ctx.rng.int(2);
  }),
};

// ---------- Pokerinaama (visakysymykset) ----------

interface TottaState {
  q: { prompt: string; options: string[]; correct: number; star: string; uid: Uid }[];
  i: number;
  stage: 'start' | 'claim' | 'vote' | 'reveal';
  vaite: number;
  aanet: Uid[][];
  tulos: LeiriTulos[];
}
/**
 * Yksi laite näkee kysymyksen oikean vastauksen ja väittää jotain, totta tai tarua. Kysymys on aina aikuisten,
 * joten myös lapsi tietää vuorollaan jotain, mitä muut eivät tiedä.
 */
export const totta: GameMode<TottaState> = {
  id: 'totta',
  minPlayers: 2,
  needs: eiKysymyksia,
  leiri: { pool: 'visa', take: (n) => n },
  init(ctx) {
    const teams = mukana(ctx);
    const q = ((ctx.questions.items ?? []) as VisaItem[]).slice(0, ctx.count).map((x, i) => {
      const t = teams[i % teams.length];
      const { prompt, options, correct } = sekoita(x.adults, ctx.rng);
      return { prompt, options, correct, star: t.id, uid: vuorossa(ctx, t.id, Math.floor(i / teams.length))! };
    });
    return { q, i: 0, stage: 'start', vaite: -1, aanet: [], tulos: [] };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    if (s.i >= s.q.length) return 'round-end';
    const q = s.q[s.i];
    const nimi = ctx.players[q.uid]?.name ?? '';
    const base = { index: s.i, total: s.q.length, prompt: q.prompt, star: q.star, uid: q.uid };
    if (s.stage === 'start' || s.stage === 'reveal') {
      s.stage = 'claim';
      s.vaite = -1;
      s.aanet = [[], []];
      s.tulos = tulosrivit(ctx, {});
      return vaihe(
        'claim',
        { kind: 'l-totta-claim', ...base, say: `${q.prompt} ${nimi} näkee oikean vastauksen. Kertooko hän sen vai keksiikö tarinan?` },
        { input: 'mc', audience: ctx.players[q.uid]?.connected ? [q.uid] : [], secrets: { [q.uid]: { options: q.options, correct: q.correct } } },
      );
    }
    if (s.stage === 'claim' && s.vaite >= 0) {
      s.stage = 'vote';
      const vaite = q.options[s.vaite];
      return vaihe('vote', { kind: 'l-totta-vote', ...base, vaite, say: `${nimi} väittää: ${vaite}. Totta vai tarua?` }, { input: 'mc', audience: leirilaiset(ctx, (_u, t) => t !== q.star) });
    }
    s.stage = 'reveal';
    const tosi = s.vaite === q.correct;
    return vaihe('reveal', {
      kind: 'l-totta-reveal', ...base, vaite: s.vaite >= 0 ? q.options[s.vaite] : null, tosi, oikea: q.options[q.correct], aanet: s.aanet, tulos: s.tulos,
      say: s.vaite < 0 ? `Oikea vastaus on ${q.options[q.correct]}.` : tosi ? 'Se oli totta!' : `Se oli tarua! Oikea vastaus on ${q.options[q.correct]}.`,
    });
  },
  validateInput: (s, phase, raw) => (phase.input === 'mc' ? valinta(raw, phase.name === 'claim' ? s.q[s.i].options.length : 2) : hylkaa('no-input')),
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    const q = s.q[s.i];
    if (phase.name === 'claim') s.vaite = (arvo(inputs, q.uid) as number | undefined) ?? -1;
    if (phase.name === 'vote') {
      s.aanet = ryhmita(inputs, 2);
      const oikea = s.vaite === q.correct ? 0 : 1;
      const muut = mukana(ctx).filter((t) => t.id !== q.star);
      for (const t of muut) teamDeltas[t.id] = pisteet(osuus(ctx, t.id, (u) => arvo(inputs, u) === oikea));
      teamDeltas[q.star] = pisteet(keskiarvo(muut.map((t) => osuus(ctx, t.id, (u) => arvo(inputs, u) === 1 - oikea))));
      s.tulos = tulosrivit(ctx, teamDeltas, teamDeltas[q.star] ? { [q.star]: 'pokerinaama piti' } : {});
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, _u, ctx) => {
    const q = s.q[s.i];
    if (p.name === 'claim') return ctx.rng.next() < 0.45 ? q.correct : ctx.rng.int(q.options.length);
    return ctx.rng.int(2);
  }),
};

// ---------- Töherrys (näyttelykortit) ----------

export const TOHERRYS_VAIHTOEHTOJA = 6;
interface ToherrysState {
  q: { star: string; text: string; pic: string; options: string[]; pics: string[]; correct: number; kuva: string }[];
  /** montako teosta on jo annettu piirrettäväksi */
  jaettu: number;
  i: number;
  stage: 'start' | 'draw' | 'guess' | 'reveal';
  aanet: Uid[][];
  tulos: LeiriTulos[];
}
export const toherrys: GameMode<ToherrysState> = {
  id: 'toherrys',
  minPlayers: 2,
  needs: eiKysymyksia,
  leiri: { pool: 'nayttele', take: () => 999 },
  init(ctx) {
    const teams = mukana(ctx);
    const pool = [...((ctx.questions.items ?? []) as NaytteleItem[])];
    const q: ToherrysState['q'] = [];
    for (let i = 0; i < ctx.count && pool.length >= TOHERRYS_VAIHTOEHTOJA; i++) {
      const t = teams[i % teams.length];
      const x = poimi(pool, (y) => sopii(y.for, t))!;
      (ctx.stats.kortit ??= []).push(x.id);
      // harhat kuluttamatta, eri kuvalla, jotta vaihtoehdot erottaa myös lukematta
      const harhat: NaytteleItem[] = [];
      for (const y of ctx.rng.shuffle(pool)) {
        if (harhat.length === TOHERRYS_VAIHTOEHTOJA - 1) break;
        if (![x, ...harhat].some((z) => z.pic === y.pic || z.text === y.text)) harhat.push(y);
      }
      const s = sekoita({ options: [x, ...harhat].map((y) => y.text), pics: [x, ...harhat].map((y) => y.pic), correct: 0 }, ctx.rng);
      q.push({ star: t.id, text: x.text, pic: x.pic, ...s, kuva: '' });
    }
    return { q, jaettu: 0, i: 0, stage: 'start', aanet: [], tulos: [] };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'guess') {
      s.stage = 'reveal';
      const { options, pics, correct, kuva, star, text } = s.q[s.i];
      return vaihe('reveal', { kind: 'l-toherrys-reveal', index: s.i, total: s.q.length, star, kuva, options, pics, correct, aanet: s.aanet, tulos: s.tulos, say: `Kuvassa oli: ${text}.` });
    }
    if (s.stage === 'reveal') s.i++;
    while (s.i < s.jaettu && !s.q[s.i].kuva) s.i++;
    if (s.i >= s.q.length) return 'round-end';
    if (s.i >= s.jaettu) {
      // seuraava erä: jokainen leiri piirtää yhden kuvan yhtä aikaa
      const alku = s.jaettu;
      const leireja = new Set(s.q.map((x) => x.star)).size;
      s.jaettu = Math.min(s.q.length, alku + leireja);
      s.stage = 'draw';
      const secrets: NonNullable<PhaseSpec['secrets']> = {};
      for (let n = alku; n < s.jaettu; n++) {
        const u = vuorossa(ctx, s.q[n].star, Math.floor(alku / leireja));
        if (u) secrets[u] = { teos: n, title: s.q[n].text, pic: s.q[n].pic };
      }
      return vaihe('draw', { kind: 'l-piirra', say: 'Piirtäkää kortin asia niin, että muut arvaavat sen. Kirjaimia ei saa käyttää!' }, { input: 'draw', audience: Object.keys(secrets), secrets });
    }
    s.stage = 'guess';
    const { options, pics, kuva, star } = s.q[s.i];
    const nimi = ctx.teams.find((t) => t.id === star)!.name;
    return vaihe('guess', { kind: 'l-toherrys-guess', index: s.i, total: s.q.length, star, kuva, options, pics, say: `${nimi} piirsivät tämän. Mikä se on? ${options.join(', ')}.` }, { input: 'mc', audience: leirilaiset(ctx, (_u, t) => t !== star) });
  },
  validateInput(_s, phase, raw) {
    if (phase.input === 'draw') return onPiirros(raw) ? hyvaksy(raw) : hylkaa('invalid');
    return phase.input === 'mc' ? valinta(raw, TOHERRYS_VAIHTOEHTOJA) : hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'draw') {
      for (const [u, i] of Object.entries(inputs)) {
        const n = phase.secrets?.[u]?.teos as number | undefined;
        if (n !== undefined) s.q[n].kuva = i.value as string;
      }
    }
    if (phase.name === 'guess') {
      const q = s.q[s.i];
      s.aanet = ryhmita(inputs, TOHERRYS_VAIHTOEHTOJA);
      const muut = mukana(ctx).filter((t) => t.id !== q.star);
      const osuudet = muut.map((t) => osuus(ctx, t.id, (u) => arvo(inputs, u) === q.correct));
      muut.forEach((t, i) => (teamDeltas[t.id] = pisteet(osuudet[i])));
      teamDeltas[q.star] = pisteet(keskiarvo(osuudet));
      s.tulos = tulosrivit(ctx, teamDeltas, { [q.star]: 'piirsi kuvan' });
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, _u, ctx) => (p.input === 'draw' ? bottiPiirros(ctx.rng) : ctx.rng.next() < 0.6 ? s.q[s.i].correct : ctx.rng.int(TOHERRYS_VAIHTOEHTOJA))),
};

// ---------- Kultainen keskitie (mittarit + tavarat) ----------

interface KeskitieState {
  q: (MittariItem & { esine: Kuva })[];
  i: number;
  stage: 'place' | 'reveal';
  merkit: { uid: Uid; n: number }[];
  keski: number;
  osuma: Uid[];
  tulos: LeiriTulos[];
}
/** Oikeaa vastausta ei ole: pisteitä saa sitä enemmän, mitä lähempänä on kaikkien keskiarvoa. */
export const keskitie: GameMode<KeskitieState> = {
  id: 'keskitie',
  minPlayers: 3,
  needs: eiKysymyksia,
  // otetaan varalle, koska kaikki asteikot eivät sovi tavaroille
  leiri: { pool: 'mittari', take: (n) => n * 2 },
  init(ctx) {
    const esineet = ctx.rng.shuffle(ctx.apu?.esineet ?? [{ e: 'umbrella', n: 'Sateenvarjo' }]);
    const kaikki = (ctx.questions.items ?? []) as MittariItem[];
    const sopivat = [...kaikki.filter((x) => x.tavaroille !== false), ...kaikki.filter((x) => x.tavaroille === false)];
    const q = sopivat.slice(0, ctx.count).map((x, i) => ({ ...x, esine: esineet[i % esineet.length] }));
    return { q, i: -1, stage: 'reveal', merkit: [], keski: 50, osuma: [], tulos: [] };
  },
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.q.length, ala: s.q[s.i].ala, yla: s.q[s.i].yla, esine: s.q[s.i].esine });
    if (s.stage === 'place') {
      s.stage = 'reveal';
      const nimet = s.osuma.map((u) => ctx.players[u]?.name).join(' ja ');
      return vaihe('reveal', { kind: 'l-keskitie-reveal', ...base(), merkit: s.merkit, keski: s.keski, osuma: s.osuma, tulos: s.tulos, say: nimet ? `Lähimpänä keskitietä: ${nimet}!` : 'Merkkejä ei tullut.' });
    }
    if (++s.i >= s.q.length) return 'round-end';
    s.stage = 'place';
    const q = s.q[s.i];
    return vaihe('place', { kind: 'l-keskitie-place', ...base(), say: `${q.esine.n}. Onko se enemmän ${q.ala.toLowerCase()} vai ${q.yla.toLowerCase()}? Merkitkää kohta, johon uskotte muidenkin osuvan.` }, { input: 'number', audience: leirilaiset(ctx) });
  },
  validateInput: (_s, phase, raw) => (phase.input === 'number' ? (isInt(raw) && raw >= 0 && raw <= 100 ? hyvaksy(raw) : hylkaa('invalid')) : hylkaa('no-input')),
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'place') {
      s.merkit = Object.entries(inputs).map(([uid, i]) => ({ uid, n: i.value as number }));
      s.keski = s.merkit.length ? Math.round(keskiarvo(s.merkit.map((m) => m.n))) : 50;
      const ero = new Map(s.merkit.map((m) => [m.uid, Math.abs(m.n - s.keski)]));
      const pienin = Math.min(...ero.values());
      // yksin ei voi olla samaa mieltä kenenkään kanssa
      s.osuma = s.merkit.length > 1 ? s.merkit.filter((m) => ero.get(m.uid) === pienin).map((m) => m.uid) : [];
      const notes: Record<string, string> = {};
      for (const t of mukana(ctx)) {
        teamDeltas[t.id] = s.osuma.length ? pisteet(keskiarvo(laitteet(ctx, t.id).map((u) => (ero.has(u) ? mittariPisteet(ero.get(u)!) : 0))) / TAYSI) : 0;
        if (s.osuma.some((u) => leiri(ctx, u)?.id === t.id)) {
          teamDeltas[t.id] += PUOLIKAS;
          notes[t.id] = 'lähin merkki';
        }
      }
      s.tulos = tulosrivit(ctx, teamDeltas, notes);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, _p, _u, ctx) => {
    // botit ovat suunnilleen samaa mieltä: kohta lasketaan tavaran nimestä
    const k = 20 + ([...s.q[s.i].esine.n + s.q[s.i].ala].reduce((a, c) => a + c.codePointAt(0)!, 0) % 60);
    return Math.max(0, Math.min(100, Math.round(k + (ctx.rng.next() - 0.5) * 50)));
  }),
};
