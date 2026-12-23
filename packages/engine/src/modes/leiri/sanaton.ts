import type { GameMode, NaytteleItem, PhaseSpec, PiirraItem, RoundContext, Uid } from '../../types.ts';
import { bottiPiirros, onPiirros } from './piirros.ts';
import {
  arvo, bottiavain, hylkaa, hyvaksy, mukana, osuus, pisteet, poimi, sekoita, sopii, TAYSI, tulosrivit, vaihe, valinta, vuorossa, type LeiriTulos,
} from './yhteiset.ts';

/**
 * Sanaton: vuorossa oleva leiri esittää kortin ilman sanoja tai piirtää sen ilman kirjaimia.
 * Kierrokset vuorottelevat: ensin jokainen leiri näyttelee kerran, sitten jokainen piirtää kerran, ja niin edelleen.
 */

const leirilaiset = (ctx: RoundContext, ok: (uid: Uid, team: string) => boolean = () => true): Uid[] =>
  Object.values(ctx.players).filter((p) => p.team && ok(p.uid, p.team)).map((p) => p.uid);
const keskiarvo = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
const ryhmita = (inputs: Record<Uid, { value: unknown }>, n: number): Uid[][] => {
  const out: Uid[][] = Array.from({ length: n }, () => []);
  for (const [u, i] of Object.entries(inputs)) out[i.value as number]?.push(u);
  return out;
};

// ---------- näyttelykierros ----------

interface NaytteleState {
  pool: NaytteleItem[];
  n: number;
  i: number;
  /** leirin vuorossa olevan laitteen siirto: vuoro kiertää kierroksesta toiseen */
  siirto: number;
  stage: 'start' | 'act' | 'reveal';
  kortti: NaytteleItem | null;
  star: string;
  vaihto: boolean;
  arvasi: string | null;
  tulos: LeiriTulos[];
}
const nayttele: GameMode<NaytteleState> = {
  id: 'sanaton',
  minPlayers: 2,
  init: (ctx) => ({ pool: ((ctx.questions.items ?? []) as NaytteleItem[]).filter((x) => 'text' in x), n: ctx.count, i: -1, siirto: 0, stage: 'start', kortti: null, star: '', vaihto: false, arvasi: null, tulos: [] }),
  nextPhase(s, ctx) {
    if (s.stage === 'act' && !s.vaihto) {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-nayttele-reveal', index: s.i, total: s.n, star: s.star, text: s.kortti!.text, pic: s.kortti!.pic, arvasi: s.arvasi, tulos: s.tulos });
    }
    const teams = mukana(ctx);
    if (!s.vaihto) {
      if (++s.i >= s.n || !s.pool.length || teams.length < 2) return 'round-end';
      s.star = teams[s.i % teams.length].id;
    }
    s.vaihto = false;
    s.stage = 'act';
    const t = ctx.teams.find((x) => x.id === s.star)!;
    s.kortti = poimi(s.pool, (x) => sopii(x.for, t)) ?? s.kortti;
    if (s.kortti) (ctx.stats.kortit ??= []).push(s.kortti.id);
    const u = vuorossa(ctx, s.star, s.siirto + Math.floor(s.i / teams.length));
    return vaihe(
      'act',
      { kind: 'l-nayttele', index: s.i, total: s.n, star: s.star },
      { input: 'card', audience: u ? [u] : [], secrets: u ? { [u]: { text: s.kortti!.text, pic: s.kortti!.pic, istuen: !!s.kortti!.istuen, vaihda: s.pool.length > 0 } } : {} },
    );
  },
  validateInput(s, phase, raw, _p, ctx) {
    if (phase.input !== 'card') return hylkaa('no-input');
    return raw === 'ohi' || (raw === 'vaihda' && s.pool.length > 0) || mukana(ctx).some((t) => t.id === raw && t.id !== s.star) ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'act') {
      const v = (Object.values(inputs)[0]?.value as string | undefined) ?? 'ohi';
      s.vaihto = v === 'vaihda';
      s.arvasi = v === 'ohi' || v === 'vaihda' ? null : v;
      if (s.arvasi) teamDeltas[s.arvasi] = teamDeltas[s.star] = TAYSI;
      if (!s.vaihto) s.tulos = tulosrivit(ctx, teamDeltas);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, _p, _u, ctx) => (ctx.rng.next() < 0.8 ? ctx.rng.pick(mukana(ctx).filter((t) => t.id !== s.star)).id : 'ohi')),
};

// ---------- piirroskierros ----------

export const TOHERRYS_VAIHTOEHTOJA = 6;
interface ToherrysState {
  q: { star: string; text: string; pic: string; options: string[]; pics: string[]; correct: number; kuva: string }[];
  /** montako teosta on jo annettu piirrettäväksi */
  jaettu: number;
  i: number;
  siirto: number;
  stage: 'start' | 'draw' | 'guess' | 'reveal';
  aanet: Uid[][];
  tulos: LeiriTulos[];
}
const toherrys: GameMode<ToherrysState> = {
  id: 'sanaton',
  minPlayers: 2,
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
    return { q, jaettu: 0, i: 0, siirto: 0, stage: 'start', aanet: [], tulos: [] };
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
        const u = vuorossa(ctx, s.q[n].star, s.siirto + Math.floor(alku / leireja));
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

// ---------- Sanaton ----------

type Osa = 'nayttele' | 'piirra';
const OSAT: Record<Osa, GameMode<NaytteleState> | GameMode<ToherrysState>> = { nayttele, piirra: toherrys };
type OsaState = (NaytteleState | ToherrysState) & { siirto: number };

interface SanatonState {
  /** kierros: jokainen leiri on kerran vuorossa */
  k: number;
  n: number;
  osa: Osa;
  sub: OsaState | null;
  /** näyttelykortit ja piirrosaiheet; käytetyt (stats.kortit) jätetään pois */
  items: (NaytteleItem | PiirraItem)[];
  /** leirejä kierroksen alussa: vuoroja kierrosta kohti */
  t: number;
}

/** Kierroksen k osa: parilliset näytellään, parittomat piirretään. */
export const sanatonOsa = (k: number): Osa => (k % 2 ? 'piirra' : 'nayttele');
/**
 * Leirin vuorossa oleva laite: näyttely ja piirros kiertävät eri tahdissa, jotta kahden laitteen
 * leirissä kumpikin pääsee sekä näyttelemään että piirtämään.
 */
const siirto = (k: number) => Math.floor(k / 2) + (k % 2);

const osa = (s: SanatonState) => OSAT[s.osa] as GameMode<OsaState>;

export const sanaton: GameMode<SanatonState> = {
  id: 'sanaton',
  minPlayers: 2,
  // näyttelykortit ja piirrosaiheet: kumpaakin saa katsoa kokonaan harhoja varten
  leiri: { pool: 'nayttele', lisa: 'piirra', take: () => 999 },
  init: (ctx) => ({ k: -1, n: ctx.count, osa: 'nayttele', sub: null, items: [...((ctx.questions.items ?? []) as (NaytteleItem | PiirraItem)[])], t: 1 }),
  nextPhase(s, ctx) {
    for (;;) {
      if (s.sub) {
        const p = osa(s).nextPhase(s.sub, ctx);
        if (p !== 'round-end') {
          // vuorot numeroidaan koko pelin yli
          const v = p.view;
          return typeof v.index === 'number' ? { ...p, view: { ...v, index: s.k * s.t + v.index, total: s.n * s.t } } : p;
        }
      }
      s.sub = null;
      if (++s.k >= s.n || mukana(ctx).length < 2) return 'round-end';
      s.osa = sanatonOsa(s.k);
      s.t = mukana(ctx).length;
      const kaytetty = new Set(ctx.stats.kortit ?? []);
      const items = s.items.filter((x) => !kaytetty.has(x.id));
      s.sub = { ...osa(s).init({ ...ctx, questions: { items }, count: s.t }), siirto: siirto(s.k) };
    }
  },
  validateInput: (s, phase, raw, p, ctx) => (s.sub ? osa(s).validateInput(s.sub, phase, raw, p, ctx) : hylkaa('no-input')),
  resolve: (s, phase, inputs, ctx) => (s.sub ? osa(s).resolve(s.sub, phase, inputs, ctx) : { deltas: {} }),
  answerKey: (s, phase, ctx) => (s.sub ? (osa(s).answerKey?.(s.sub, phase, ctx) ?? null) : null),
};
