import type { GameMode, NaytteleItem, PhaseSpec, PiirraItem, RoundContext, Uid, VisaItem } from '../../types.ts';
import { bottiPiirros, onPiirros } from './piirros.ts';
import { arvo, bottiavain, eiKysymyksia, hylkaa, hyvaksy, mukana, osuus, pisteet, poimi, sekoita, sopii, tulosrivit, vaihe, valinta, vuorossa, type LeiriTulos } from './yhteiset.ts';

/** Uusia pelejä muiden pelien sisällöstä: visakysymykset, näyttelykortit ja piirrosaiheet. */

const leirilaiset = (ctx: RoundContext, ok: (uid: Uid, team: string) => boolean = () => true): Uid[] =>
  Object.values(ctx.players).filter((p) => p.team && ok(p.uid, p.team)).map((p) => p.uid);
const keskiarvo = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
const ryhmita = (inputs: Record<Uid, { value: unknown }>, n: number): Uid[][] => {
  const out: Uid[][] = Array.from({ length: n }, () => []);
  for (const [u, i] of Object.entries(inputs)) out[i.value as number]?.push(u);
  return out;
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
    const base = { index: s.i, total: s.q.length, prompt: q.prompt, star: q.star, uid: q.uid };
    if (s.stage === 'start' || s.stage === 'reveal') {
      s.stage = 'claim';
      s.vaite = -1;
      s.aanet = [[], []];
      s.tulos = tulosrivit(ctx, {});
      return vaihe(
        'claim',
        { kind: 'l-totta-claim', ...base, say: q.prompt },
        { input: 'mc', audience: ctx.players[q.uid]?.connected ? [q.uid] : [], secrets: { [q.uid]: { options: q.options, correct: q.correct } } },
      );
    }
    if (s.stage === 'claim' && s.vaite >= 0) {
      s.stage = 'vote';
      const vaite = q.options[s.vaite];
      // väittäjän leirikaveritkin arvaavat, mutta heidän äänistään ei tule pisteitä
      return vaihe('vote', { kind: 'l-totta-vote', ...base, vaite, say: `${vaite}. Totta vai tarua?` }, { input: 'mc', audience: leirilaiset(ctx, (u) => u !== q.uid) });
    }
    s.stage = 'reveal';
    const tosi = s.vaite === q.correct;
    return vaihe('reveal', {
      kind: 'l-totta-reveal', ...base, vaite: s.vaite >= 0 ? q.options[s.vaite] : null, tosi, oikea: q.options[q.correct], aanet: s.aanet, tulos: s.tulos,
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
  // näyttelykortit ja piirrosaiheet: kumpaakin saa katsoa kokonaan harhoja varten
  leiri: { pool: 'nayttele', lisa: 'piirra', take: () => 999 },
  init(ctx) {
    const teams = mukana(ctx);
    const kaikki = (ctx.questions.items ?? []) as (NaytteleItem | PiirraItem)[];
    const kortit = kaikki.filter((x): x is NaytteleItem => 'text' in x);
    const aiheet = kaikki.filter((x): x is PiirraItem => 'title' in x).map((x): NaytteleItem => ({ id: x.id, text: x.title, pic: x.pic, for: 'all' }));
    // vuorotellen kortti ja piirrosaihe; harhat samasta lähteestä, jotta tyyli ei paljasta oikeaa
    const lahteet = [kortit, aiheet].filter((l) => l.length >= TOHERRYS_VAIHTOEHTOJA);
    const q: ToherrysState['q'] = [];
    for (let i = 0; i < ctx.count && lahteet.length; i++) {
      const t = teams[i % teams.length];
      const pool = lahteet[i % lahteet.length];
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
      if (pool.length < TOHERRYS_VAIHTOEHTOJA) lahteet.splice(lahteet.indexOf(pool), 1);
    }
    return { q, jaettu: 0, i: 0, stage: 'start', aanet: [], tulos: [] };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'guess') {
      s.stage = 'reveal';
      const { options, pics, correct, kuva, star } = s.q[s.i];
      return vaihe('reveal', { kind: 'l-toherrys-reveal', index: s.i, total: s.q.length, star, kuva, options, pics, correct, aanet: s.aanet, tulos: s.tulos });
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
      return vaihe('draw', { kind: 'l-piirra' }, { input: 'draw', audience: Object.keys(secrets), secrets });
    }
    s.stage = 'guess';
    const { options, pics, kuva, star } = s.q[s.i];
    return vaihe('guess', { kind: 'l-toherrys-guess', index: s.i, total: s.q.length, star, kuva, options, pics, say: 'Mikä se on?' }, { input: 'mc', audience: leirilaiset(ctx, (_u, t) => t !== star) });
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
