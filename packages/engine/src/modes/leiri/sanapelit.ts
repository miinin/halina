import type { Apu, GameMode, RoundContext, SanaItem, Team, Uid } from '../../types.ts';
import { isInt, normalizeText } from '../../util.ts';
import { laskeAanet, siisti } from './luovat.ts';
import { henkilot } from './mielipiteet.ts';
import {
  arvo, bottiavain, hylkaa, hyvaksy, kaikkiLaitteet, kiertava, laitteet, leiri, mukana, muotoile, pisteet, samaSana, TAYSI, tulosrivit, vaihe, type LeiriTulos,
} from './yhteiset.ts';

// ---------- Peitesanat ----------

export type Vari = 'a' | 'b' | 'ei' | 'musta';
export type PuoliId = 'a' | 'b';
export interface Puoli {
  nimi: string;
  color: string;
  teams: string[];
}
export const PEITE_KORTTEJA = 20;
/** aloittajalla on yksi sana enemmän */
const OMIA = 7;
/** pelkkien lasten puoli aikuisia vastaan: aloitus ja vähemmän sanoja */
const LAPSILLA = 5;
/** vihjeitä enintään yhdessä erässä */
const VUOROJA = 16;

/**
 * Leirit kahteen puoleen niin, että laitteita on mahdollisimman tasan ja kummallakin puolella vihjeen antaja ja arvaaja.
 * Leiri pysyy aina koossa. Jos yhtä hyviä jakoja on useita, ne vuorottelevat eristä toiseen.
 */
export function jaaPuolet(ctx: RoundContext, era: number): Record<PuoliId, string[]> {
  const teams = mukana(ctx);
  const koko = (ts: Team[]) => ts.reduce((n, t) => n + laitteet(ctx, t.id).length, 0);
  const jaot: { a: Team[]; b: Team[]; ero: number }[] = [];
  // ensimmäinen leiri on aina a-puolella: jokainen jako tulee kerran
  for (let maski = 0; maski < 2 ** (teams.length - 1) - 1; maski++) {
    const a = teams.filter((_, i) => i === 0 || (maski >> (i - 1)) & 1);
    const b = teams.filter((t) => !a.includes(t));
    // lapset ja aikuiset samalla puolella vain, jos muuten tasan ei mene
    const seka = [a, b].filter((p) => new Set(p.map((t) => t.level)).size > 1).length;
    jaot.push({ a, b, ero: Math.abs(koko(a) - koko(b)) * 10 + (Math.min(koko(a), koko(b)) < 2 ? 100 : 0) + seka });
  }
  const paras = Math.min(...jaot.map((j) => j.ero));
  const hyvat = jaot.filter((j) => j.ero === paras);
  const { a, b } = hyvat[era % hyvat.length];
  return { a: a.map((t) => t.id), b: b.map((t) => t.id) };
}

interface PeiteState {
  pool: SanaItem[];
  n: number;
  i: number;
  stage: 'start' | 'vihje' | 'arvaa' | 'reveal';
  lauta: { text: string; pic: string; vari: Vari; auki: boolean }[];
  puolet: Record<PuoliId, string[]>;
  vuoro: PuoliId;
  /** annetut vihjevuorot puolittain ja yhteensä */
  vuoroja: Record<PuoliId, number>;
  antaja: Uid;
  vihje: { s: string; n: number } | null;
  /** arvauksia jäljellä tällä vihjeellä */
  jaljella: number;
  viime: { text: string; vari: Vari; puoli: PuoliId } | null;
  voittaja: PuoliId | null;
  loppu: boolean;
  /** löydettäviä sanoja erän alussa */
  sanoja: Record<PuoliId, number>;
  /** ratkenneen erän pisteet, joita ei ole vielä annettu */
  maksamatta: Record<string, number> | null;
  tulos: LeiriTulos[];
}
const toinen = (p: PuoliId): PuoliId => (p === 'a' ? 'b' : 'a');
const jaljellaOlevat = (s: PeiteState, v: Vari) => s.lauta.filter((k) => k.vari === v && !k.auki).length;

/** Puolen laitteet; aikuisleirien laitteet ensin, joten ensimmäisen vihjeen antaa aikuinen, jos puolella on aikuisia. */
function puolenLaitteet(ctx: RoundContext, ids: string[]): Uid[] {
  const teams = mukana(ctx).filter((t) => ids.includes(t.id));
  return [...teams.filter((t) => t.level === 'adults'), ...teams.filter((t) => t.level === 'kids')].flatMap((t) => laitteet(ctx, t.id));
}

/** Löydetyistä sanoista enintään 100 ja voitosta 100 pistettä puolen jokaiselle leirille. */
function pisteyta(s: PeiteState, ctx: RoundContext) {
  const d: Record<string, number> = {};
  const notes: Record<string, string> = {};
  for (const p of ['a', 'b'] as const) {
    const loytyi = s.sanoja[p] - jaljellaOlevat(s, p);
    for (const t of s.puolet[p]) {
      d[t] = pisteet(loytyi / s.sanoja[p]) + (s.voittaja === p ? TAYSI : 0);
      notes[t] = `${loytyi}/${s.sanoja[p]} sanaa`;
    }
  }
  s.maksamatta = d;
  s.tulos = tulosrivit(ctx, d, notes);
}

export const peitesanat: GameMode<PeiteState> = {
  id: 'peitesanat',
  minPlayers: 4,
  leiri: { pool: 'sanat', take: (n) => n * PEITE_KORTTEJA },
  init: (ctx) => ({
    pool: [...((ctx.questions.items ?? []) as SanaItem[])], n: ctx.count, i: -1, stage: 'start', lauta: [], puolet: { a: [], b: [] }, vuoro: 'a', vuoroja: { a: 0, b: 0 },
    antaja: '', vihje: null, jaljella: 0, viime: null, voittaja: null, loppu: false, sanoja: { a: 0, b: 0 }, maksamatta: null, tulos: [],
  }),
  nextPhase(s, ctx) {
    const puoli = (p: PuoliId): Puoli => {
      const teams = ctx.teams.filter((t) => s.puolet[p].includes(t.id));
      return { nimi: teams.map((t) => t.name).join(' ja '), color: teams[0]?.color ?? '#fff', teams: teams.map((t) => t.id) };
    };
    const base = (auki = false) => ({
      index: s.i, total: s.n, puolet: { a: puoli('a'), b: puoli('b') }, vuoro: s.vuoro, antaja: s.antaja, viime: s.viime,
      jaljella: { a: jaljellaOlevat(s, 'a'), b: jaljellaOlevat(s, 'b') },
      lauta: s.lauta.map((k) => ({ text: k.text, pic: k.pic, auki: k.auki, vari: k.auki || auki ? k.vari : null })),
    });
    const vihjevaihe = () => {
      const omat = puolenLaitteet(ctx, s.puolet[s.vuoro]);
      s.stage = 'vihje';
      s.vihje = null;
      s.antaja = omat[(s.vuoroja[s.vuoro]++ + s.i) % omat.length] ?? '';
      return vaihe('vihje', { kind: 'l-peite-vihje', ...base() }, { input: 'combo', audience: s.antaja ? [s.antaja] : [], secrets: { [s.antaja]: { varit: s.lauta.map((k) => k.vari) } } });
    };
    if ((s.stage === 'vihje' || s.stage === 'arvaa') && !s.loppu) {
      if (s.vihje && s.jaljella > 0) {
        const eka = s.stage === 'vihje';
        s.stage = 'arvaa';
        const muut = puolenLaitteet(ctx, s.puolet[s.vuoro]).filter((u) => u !== s.antaja);
        const say = !eka ? '' : s.vihje.s ? `Vihje: ${s.vihje.s}, ${s.vihje.n}.` : 'Kuunnelkaa vihje!';
        // yhden laitteen puolella vihjeen antaja painaa itse sitä, mitä muut näyttävät ruudulta
        return vaihe('arvaa', { kind: 'l-peite-arvaa', ...base(), vihje: s.vihje, arvauksia: s.jaljella, yksin: !muut.length, say }, { input: 'choice', audience: muut.length ? muut : [s.antaja] });
      }
      // vuoro vaihtuu
      if (s.vuoroja.a + s.vuoroja.b < VUOROJA) {
        s.vuoro = toinen(s.vuoro);
        return vihjevaihe();
      }
      // vihjeet loppuivat: enemmän löytänyt voittaa
      const [a, b] = [jaljellaOlevat(s, 'a'), jaljellaOlevat(s, 'b')];
      s.voittaja = a === b ? null : a < b ? 'a' : 'b';
      s.loppu = true;
      pisteyta(s, ctx);
    }
    if (s.stage !== 'start' && s.stage !== 'reveal') {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-peite-reveal', ...base(true), voittaja: s.voittaja, tulos: s.tulos });
    }
    if (++s.i >= s.n || mukana(ctx).length < 2 || s.pool.length < PEITE_KORTTEJA) return 'round-end';
    s.puolet = jaaPuolet(ctx, s.i);
    const lapsia = (p: PuoliId) => s.puolet[p].every((id) => ctx.teams.find((t) => t.id === id)?.level === 'kids');
    const helpotus = lapsia('a') === lapsia('b') ? null : lapsia('a') ? 'a' : 'b';
    s.vuoro = helpotus ?? (s.i % 2 ? 'b' : 'a');
    s.sanoja = { a: OMIA - 1, b: OMIA - 1 };
    s.sanoja[s.vuoro] = helpotus ? LAPSILLA : OMIA;
    s.vuoroja = { a: 0, b: 0 };
    s.viime = null;
    s.voittaja = null;
    s.loppu = false;
    s.maksamatta = null;
    const varit = ctx.rng.shuffle<Vari>([
      ...Array<Vari>(s.sanoja.a).fill('a'), ...Array<Vari>(s.sanoja.b).fill('b'), 'musta', ...Array<Vari>(PEITE_KORTTEJA - 1 - s.sanoja.a - s.sanoja.b).fill('ei'),
    ]);
    s.lauta = s.pool.splice(0, PEITE_KORTTEJA).map((x, j) => ({ text: x.text, pic: x.pic, vari: varit[j], auki: false }));
    return vihjevaihe();
  },
  validateInput(s, phase, raw) {
    if (phase.input === 'combo') {
      const v = raw as { s?: unknown; n?: unknown } | null;
      if (!v || typeof v !== 'object' || !isInt(v.n) || v.n < 1 || v.n > 9 || typeof v.s !== 'string') return hylkaa('invalid');
      // tyhjä sana = vihje sanotaan ääneen
      if (!v.s.trim()) return hyvaksy({ s: '', n: v.n });
      const t = siisti(v.s, 30);
      if (!t.ok) return t;
      const vihje = muotoile(t.value as string);
      return s.lauta.some((k) => !k.auki && samaSana(k.text, vihje)) ? hylkaa('used') : hyvaksy({ s: vihje, n: v.n });
    }
    if (phase.input !== 'choice') return hylkaa('no-input');
    if (raw === 'ohi') return hyvaksy(raw);
    return typeof raw === 'string' && /^\d{1,2}$/.test(raw) && s.lauta[Number(raw)] && !s.lauta[Number(raw)].auki ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'vihje') {
      s.vihje = (arvo(inputs, s.antaja) as PeiteState['vihje'] | undefined) ?? null;
      // sääntö: yksi arvaus enemmän kuin vihjeen luku
      s.jaljella = s.vihje ? s.vihje.n + 1 : 0;
      s.viime = null;
    }
    if (phase.name === 'arvaa') {
      const aanet = laskeAanet(inputs);
      const max = Math.max(0, ...Object.values(aanet).map((x) => x.length));
      const karki = Object.keys(aanet).filter((x) => aanet[x].length === max);
      const valinta = karki.length ? ctx.rng.pick(karki) : 'ohi';
      if (valinta === 'ohi') {
        s.jaljella = 0;
        s.viime = null;
      } else {
        const k = s.lauta[Number(valinta)];
        k.auki = true;
        s.viime = { text: k.text, vari: k.vari, puoli: s.vuoro };
        s.jaljella = k.vari === s.vuoro ? s.jaljella - 1 : 0;
        if (k.vari === 'musta') s.voittaja = toinen(s.vuoro);
        else for (const p of ['a', 'b'] as const) if (!jaljellaOlevat(s, p)) s.voittaja = p;
        if (s.voittaja) {
          s.loppu = true;
          pisteyta(s, ctx);
        }
      }
    }
    // pisteet annetaan, kun erä on ratkennut
    const teamDeltas = s.maksamatta ?? {};
    s.maksamatta = null;
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, _u, ctx) => {
    if (p.input === 'combo') return { s: ctx.rng.pick(['Kesäloma', 'Mummola', 'Kiireinen', 'Pehmeä', 'Hankala'].filter((x) => !s.lauta.some((k) => samaSana(k.text, x)))), n: 1 + ctx.rng.int(3) };
    const kiinni = s.lauta.map((k, i) => ({ ...k, i })).filter((k) => !k.auki);
    const omat = kiinni.filter((k) => k.vari === s.vuoro);
    return String((ctx.rng.next() < 0.65 && omat.length ? omat[0] : ctx.rng.pick(kiinni)).i);
  }),
};

// ---------- Sama vihje ----------

interface SamaVihjeState {
  q: SanaItem[];
  i: number;
  stage: 'start' | 'clue' | 'guess' | 'judge' | 'reveal';
  arvaaja: Uid;
  tuomari: Uid;
  vihjeet: { uid: Uid; text: string; pois: boolean }[];
  /** null = ei arvausta, true = sanoi ääneen */
  arvaus: string | true | null;
  oikein: boolean;
  /** yhdessä arvattuja sanoja */
  yhteensa: number;
  tulos: LeiriTulos[];
}

/** Vihje paljastaa sanan, jos se on sama sana, sen osa tai sisältää sen. */
export function paljastaa(vihje: string, sana: string): boolean {
  const v = normalizeText(vihje).replace(/ /g, '');
  const s = normalizeText(sana).replace(/ /g, '');
  return samaSana(v, s) || (v.length >= 3 && s.includes(v)) || (s.length >= 3 && v.includes(s));
}

export const samavihje: GameMode<SamaVihjeState> = {
  id: 'samavihje',
  minPlayers: 3,
  leiri: { pool: 'sanat', take: (n) => n },
  init: (ctx) => ({
    q: ((ctx.questions.items ?? []) as SanaItem[]).slice(0, ctx.count), i: -1, stage: 'start', arvaaja: '', tuomari: '', vihjeet: [], arvaus: null, oikein: false, yhteensa: 0, tulos: [],
  }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.q.length, arvaaja: s.arvaaja, yhteensa: s.yhteensa });
    if (s.stage === 'clue') {
      s.stage = 'guess';
      const jaivat = s.vihjeet.filter((v) => !v.pois);
      return vaihe(
        'guess',
        { kind: 'l-samavihje-guess', ...base(), vihjeet: jaivat.map((v) => v.text), poistui: s.vihjeet.length - jaivat.length, say: jaivat.length ? `Vihjeet ovat: ${jaivat.map((v) => v.text).join('. ')}.` : '' },
        { input: 'text', audience: [s.arvaaja] },
      );
    }
    // väärältä näyttävän arvauksen hyväksyy tai hylkää toinen pelaaja: monikko tai kirjoitusvirhe ei kaada
    if (s.stage === 'guess' && s.arvaus !== null && !s.oikein) {
      s.stage = 'judge';
      const { text, pic } = s.q[s.i];
      return vaihe('judge', { kind: 'l-samavihje-judge', ...base(), arvaus: s.arvaus === true ? '' : s.arvaus, tuomari: s.tuomari }, { input: 'mc', audience: [s.tuomari], secrets: { [s.tuomari]: { text, pic } } });
    }
    if (s.stage === 'guess' || s.stage === 'judge') {
      s.stage = 'reveal';
      const { text, pic } = s.q[s.i];
      return vaihe('reveal', { kind: 'l-samavihje-reveal', ...base(), text, pic, vihjeet: s.vihjeet, arvaus: s.arvaus === true ? '' : s.arvaus, oikein: s.oikein, tulos: s.tulos });
    }
    const uids = kaikkiLaitteet(ctx);
    if (++s.i >= s.q.length || uids.length < 2) return 'round-end';
    s.stage = 'clue';
    s.arvaaja = kiertava(ctx, s.i).uid;
    const muut = uids.filter((u) => u !== s.arvaaja);
    // tuomari mieluiten toisesta leiristä
    const vieraat = muut.filter((u) => leiri(ctx, u)?.id !== leiri(ctx, s.arvaaja)?.id);
    s.tuomari = (vieraat.length ? vieraat : muut)[s.i % (vieraat.length || muut.length)];
    s.vihjeet = [];
    s.arvaus = null;
    s.oikein = false;
    const { text, pic } = s.q[s.i];
    return vaihe('clue', { kind: 'l-samavihje-clue', ...base() }, { input: 'text', audience: muut, secrets: Object.fromEntries(muut.map((u) => [u, { text, pic }])) });
  },
  validateInput(s, phase, raw) {
    if (phase.name === 'clue') {
      const v = siisti(raw, 30);
      return v.ok && paljastaa(v.value as string, s.q[s.i].text) ? hylkaa('too-close') : v;
    }
    // true = arvaus sanotaan ääneen, false = en tiedä
    if (phase.name === 'guess') return typeof raw === 'boolean' ? hyvaksy(raw) : siisti(raw, 40);
    return phase.name === 'judge' && (raw === 0 || raw === 1) ? hyvaksy(raw) : hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'clue') {
      const v = Object.entries(inputs).map(([uid, i]) => ({ uid, text: muotoile(i.value as string) }));
      s.vihjeet = ctx.rng.shuffle(v.map((x) => ({ ...x, pois: v.some((y) => y.uid !== x.uid && samaSana(x.text, y.text)) })));
      return { deltas: {} };
    }
    if (phase.name !== 'guess' && phase.name !== 'judge') return { deltas: {} };
    if (phase.name === 'guess') {
      const v = arvo(inputs, s.arvaaja);
      s.arvaus = v === true ? true : typeof v === 'string' ? muotoile(v) : null;
      s.oikein = typeof s.arvaus === 'string' && samaSana(s.arvaus, s.q[s.i].text);
      if (!s.oikein && s.arvaus !== null) return { deltas: {} };
    } else s.oikein = arvo(inputs, s.tuomari) === 1;
    // yhteispeli: oikeasta arvauksesta kaikki leirit saavat täydet
    if (s.oikein) s.yhteensa++;
    const teamDeltas = Object.fromEntries(mukana(ctx).map((t) => [t.id, s.oikein ? TAYSI : 0]));
    const oma = ctx.players[s.arvaaja]?.team;
    s.tulos = tulosrivit(ctx, teamDeltas, oma ? { [oma]: 'arvaajan leiri' } : {});
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, _u, ctx) => {
    if (p.name === 'judge') return 0;
    if (p.name === 'guess') return s.i === 0 || ctx.rng.next() < 0.6 ? s.q[s.i].text : false;
    const pool = ['Iso', 'Pieni', 'Hauska', 'Mummola', 'Kesä', 'Talvi', 'Kaunis', 'Vanha', 'Ulkona', 'Yllättävä'].filter((x) => !paljastaa(x, s.q[s.i].text));
    return ctx.rng.pick(pool);
  }),
};

// ---------- Samalla aallolla ----------

export const AALTO_YRITYKSIA = 7;
/** Pisteet sen mukaan, monennellako yrityksellä sanat osuivat yhteen */
const AALTO_PISTEET = [150, 120, 100, 80, 60, 40, 20];

export interface AaltoRyhma {
  uids: Uid[];
  /** sanat yrityksittäin */
  sanat: Record<Uid, string>[];
  /** monesko yritys osui (1–7) */
  osuma: number | null;
  sana: string;
}
interface AaltoState {
  apu: Apu | null;
  n: number;
  i: number;
  stage: 'start' | 'sana' | 'reveal';
  yritys: number;
  ryhmat: AaltoRyhma[];
  tulos: LeiriTulos[];
}

/** Parit omasta leiristä. Pariton laite tekee kolmikon, ja yhden laitteen leirit saavat parin toisistaan. */
export function aaltoRyhmat(ctx: RoundContext): Uid[][] {
  const out: Uid[][] = [];
  const yksin: Uid[] = [];
  for (const t of mukana(ctx)) {
    const d = ctx.rng.shuffle(laitteet(ctx, t.id));
    if (d.length === 1) yksin.push(d[0]);
    else for (let i = 0; i + 1 < d.length; i += 2) out.push(i + 3 === d.length ? d.slice(i) : d.slice(i, i + 2));
  }
  for (let i = 0; i + 1 < yksin.length; i += 2) out.push(yksin.slice(i, i + 2));
  if (yksin.length % 2) {
    const pienin = [...out].sort((a, b) => a.length - b.length)[0];
    if (pienin) pienin.push(yksin[yksin.length - 1]);
  }
  return out;
}
const kaytetyt = (r: AaltoRyhma) => r.sanat.flatMap((x) => Object.values(x));

export const aalto: GameMode<AaltoState> = {
  id: 'aalto',
  minPlayers: 2,
  init: (ctx) => ({ apu: ctx.apu ?? null, n: ctx.count, i: -1, stage: 'start', yritys: 0, ryhmat: [], tulos: [] }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.n, ryhmat: s.ryhmat, yritys: s.yritys, yrityksia: AALTO_YRITYKSIA });
    if (s.stage === 'sana' && (s.yritys >= AALTO_YRITYKSIA || s.ryhmat.every((r) => r.osuma))) {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-aalto-reveal', ...base(), tulos: s.tulos });
    }
    if (s.stage !== 'sana') {
      if (++s.i >= s.n) return 'round-end';
      s.ryhmat = aaltoRyhmat(ctx).map((uids) => ({ uids, sanat: [], osuma: null, sana: '' }));
      if (!s.ryhmat.length) return 'round-end';
      s.yritys = 0;
      s.stage = 'sana';
    }
    s.yritys++;
    const uids = s.ryhmat.filter((r) => !r.osuma).flatMap((r) => r.uids).filter((u) => ctx.players[u]?.connected);
    // ensimmäinen sana on vapaa: lapset voivat valita sen valmiista
    const lapset = s.yritys === 1 ? uids.filter((u) => leiri(ctx, u)?.level === 'kids') : [];
    const secrets = Object.fromEntries(lapset.map((u) => [u, { palat: ctx.rng.shuffle((s.apu?.esineet ?? []).filter((x) => x.n.length <= 12)).slice(0, 6).map((x) => x.n) }]));
    const say = s.yritys === 1 ? 'Kirjoittakaa mikä tahansa sana.' : 'Mikä sana on näiden kahden välissä?';
    return vaihe('sana', { kind: 'l-aalto-sana', ...base(), say }, { input: 'text', audience: uids, ...(lapset.length ? { secrets } : {}) });
  },
  validateInput(s, phase, raw, p) {
    if (phase.input !== 'text') return hylkaa('no-input');
    const v = siisti(raw, 30);
    const r = s.ryhmat.find((x) => x.uids.includes(p.uid));
    // jo sanottua sanaa ei saa toistaa
    return v.ok && r && kaytetyt(r).some((x) => normalizeText(x) === normalizeText(v.value as string)) ? hylkaa('used') : v;
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name !== 'sana') return { deltas: {} };
    for (const r of s.ryhmat) {
      if (r.osuma) continue;
      const sanat = Object.fromEntries(r.uids.filter((u) => inputs[u]).map((u) => [u, muotoile(inputs[u].value as string)]));
      r.sanat.push(sanat);
      const lista = Object.values(sanat);
      // kolmikossa riittää, että kahden sanat osuvat yhteen
      const osuma = lista.find((x, i) => lista.some((y, j) => j > i && samaSana(x, y)));
      if (osuma) {
        r.osuma = s.yritys;
        r.sana = osuma;
      }
    }
    if (s.yritys < AALTO_YRITYKSIA && !s.ryhmat.every((r) => r.osuma)) return { deltas: {} };
    const teamDeltas: Record<string, number> = {};
    for (const t of mukana(ctx)) {
      const omat = laitteet(ctx, t.id);
      const p = omat.map((u) => {
        const o = s.ryhmat.find((r) => r.uids.includes(u))?.osuma;
        return o ? AALTO_PISTEET[o - 1] : 0;
      });
      teamDeltas[t.id] = Math.round(p.reduce((a, b) => a + b, 0) / omat.length / 10) * 10;
    }
    s.tulos = tulosrivit(ctx, teamDeltas);
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, _p, u, ctx) => {
    const r = s.ryhmat.find((x) => x.uids.includes(u));
    const vanhat = (r ? kaytetyt(r) : []).map(normalizeText);
    const sanat = (s.apu?.esineet ?? []).map((x) => x.n).filter((x) => x.length <= 30 && !vanhat.includes(normalizeText(x)));
    if (!sanat.length) return `Sana ${u.length} ${ctx.rng.int(9999)}`;
    // samaan ryhmään kuuluvat botit päätyvät välillä samaan sanaan
    return s.yritys > 1 && ctx.rng.next() < 0.6 ? sanat[(s.yritys * 37 + s.i * 11 + (r?.uids[0].length ?? 0)) % sanat.length] : ctx.rng.pick(sanat);
  }),
};

// ---------- Kolme kierrosta ----------

export const KOLME_MS = { adults: 60_000, kids: 90_000 };
const KOLME_SANA_PISTEET = 20;

interface KolmeState {
  sanat: SanaItem[];
  stage: 'start' | 'vuoro' | 'selita' | 'reveal';
  /** 0 = vapaasti, 1 = yhdellä sanalla, 2 = esittäen */
  osa: number;
  /** pakassa olevat sanat (indeksit) */
  pakka: number[];
  /** selittäjän pakka tällä vuorolla */
  kasi: number[];
  vuoro: number;
  /** vuoroja tässä osassa */
  vuoroja: number;
  star: string;
  uid: Uid;
  viime: { team: string; uid: Uid; sanat: string[] } | null;
  /** leirin arvaamat sanat osittain */
  saalis: Record<string, [number, number, number]>;
  tulos: LeiriTulos[];
}

export const kolme: GameMode<KolmeState> = {
  id: 'kolme',
  minPlayers: 2,
  // kierrosmäärä = sanojen määrä
  leiri: { pool: 'sanat', take: (n) => n },
  init: (ctx) => {
    const sanat = ((ctx.questions.items ?? []) as SanaItem[]).slice(0, ctx.count);
    return { sanat, stage: 'start', osa: 0, pakka: sanat.map((_, i) => i), kasi: [], vuoro: -1, vuoroja: 0, star: '', uid: '', viime: null, saalis: {}, tulos: [] };
  },
  nextPhase(s, ctx) {
    const base = () => ({ osa: s.osa, star: s.star, uid: s.uid, jaljella: s.pakka.length, sanoja: s.sanat.length, saalis: s.saalis });
    if (s.stage === 'reveal' || mukana(ctx).length < 2) return 'round-end';
    if (s.stage === 'vuoro') {
      s.stage = 'selita';
      s.kasi = ctx.rng.shuffle(s.pakka);
      const taso = leiri(ctx, s.uid)?.level ?? 'adults';
      // yhden pelaajan leirillä ei ole omia arvaajia: silloin kaikki saavat arvata
      const yksin = henkilot(ctx).filter((h) => h.team === s.star).length < 2;
      return vaihe(
        'selita',
        { kind: 'l-kolme-selita', ...base(), yksin },
        { input: 'choice', audience: [s.uid], ms: KOLME_MS[taso], secrets: { [s.uid]: { sanat: s.kasi.map((i) => ({ text: s.sanat[i].text, pic: s.sanat[i].pic })) } } },
      );
    }
    // osa loppuu, kun pakka on tyhjä (tai kun vuoroja on kulunut kohtuuttomasti)
    if (!s.pakka.length || s.vuoroja >= mukana(ctx).length * 4) {
      if (s.osa === 2) {
        s.stage = 'reveal';
        const summa = Object.fromEntries(mukana(ctx).map((t) => [t.id, (s.saalis[t.id] ?? [0, 0, 0]).reduce((a, b) => a + b, 0)]));
        s.tulos = tulosrivit(ctx, Object.fromEntries(Object.entries(summa).map(([t, n]) => [t, n * KOLME_SANA_PISTEET])), Object.fromEntries(Object.entries(summa).map(([t, n]) => [t, n === 1 ? '1 sana' : `${n} sanaa`])));
        return vaihe('reveal', { kind: 'l-kolme-reveal', ...base(), sanat: s.sanat.map(({ text, pic }) => ({ text, pic })), viime: s.viime, tulos: s.tulos });
      }
      s.osa++;
      s.vuoroja = 0;
      s.pakka = s.sanat.map((_, i) => i);
    }
    s.stage = 'vuoro';
    s.vuoro++;
    s.vuoroja++;
    const { team, uid } = kiertava(ctx, s.vuoro);
    s.star = team;
    s.uid = uid;
    return vaihe('vuoro', { kind: 'l-kolme-vuoro', ...base(), viime: s.viime, uusi: s.vuoroja === 1 }, { input: 'ready', audience: [uid] });
  },
  /** '1' tai '0' (vuoro ohi tai kesken) ja arvattujen sanojen kirjaimet käden järjestyksessä */
  validateInput(s, phase, raw) {
    if (phase.input === 'ready') return raw === true ? hyvaksy(true) : hylkaa('invalid');
    if (phase.input !== 'choice' || typeof raw !== 'string' || !/^[01][a-z]{0,26}$/.test(raw)) return hylkaa('invalid');
    const k = [...raw.slice(1)].map((c) => c.charCodeAt(0) - 97);
    return new Set(k).size === k.length && k.every((i) => i < s.kasi.length) ? hyvaksy(raw) : hylkaa('invalid');
  },
  kesken: (_s, phase, value) => phase.name === 'selita' && typeof value === 'string' && value[0] === '0',
  resolve(s, phase, inputs) {
    if (phase.name !== 'selita') return { deltas: {} };
    const v = (arvo(inputs, s.uid) as string | undefined) ?? '0';
    const arvatut = [...v.slice(1)].map((c) => s.kasi[c.charCodeAt(0) - 97]);
    s.pakka = s.pakka.filter((i) => !arvatut.includes(i));
    s.viime = { team: s.star, uid: s.uid, sanat: arvatut.map((i) => s.sanat[i].text) };
    (s.saalis[s.star] ??= [0, 0, 0])[s.osa] += arvatut.length;
    return { deltas: {}, teamDeltas: { [s.star]: arvatut.length * KOLME_SANA_PISTEET } };
  },
  answerKey: bottiavain((s, p, _u, ctx) => (p.input === 'ready' ? true : `1${s.kasi.slice(0, 1 + ctx.rng.int(4)).map((_, i) => String.fromCharCode(97 + i)).join('')}`)),
};
