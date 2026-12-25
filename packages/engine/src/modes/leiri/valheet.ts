import type { Apu, GameMode, PhaseSpec, PiirraItem, PotyItem, RoundContext, Uid, Validation } from '../../types.ts';
import { normalizeText } from '../../util.ts';
import { aani, botinAani, julki, laskeAanet, omat, siisti, tunnus, type Vaihtoehto } from './luovat.ts';
import { bottiPiirros, onPiirros } from './piirros.ts';
import { bottiavain, hylkaa, hyvaksy, kaikkiLaitteet, muotoile, mukana, osuus, pisteet, sama, samaSana, tulosrivit, vaihe, type LeiriTulos } from './yhteiset.ts';

/**
 * Pötypuhetta ja Väärä taulu: muut keksivät uskottavan valheen, ja oikea vastaus pitää löytää joukosta.
 * Pisteitä saa oikean löytämisestä ja siitä, että muut uskovat oman valheen.
 */

/** Vähimmäismäärä vaihtoehtoja, joista jokainen leiri saa valita. */
const VALITTAVIA = 3;

interface Kohde {
  prompt: string;
  truth: string;
  /** täytteeksi, jos pelaajien valheita on vähän */
  talon: string[];
  /** Väärä taulu: piirros ja piirtäjän leiri (tietää aiheen, joten ei kirjoita eikä äänestä) */
  kuva?: string;
  star?: string;
  uid?: Uid;
}
interface Valhe extends Vaihtoehto {
  talo?: boolean;
}

/** Valhe on liian lähellä, jos siinä on sama sana tai kaikki oikean vastauksen sanat. */
export function liianLahella(valhe: string, totuus: string): boolean {
  if (samaSana(valhe, totuus)) return true;
  const v = normalizeText(valhe).split(' ');
  return normalizeText(totuus).split(' ').every((s) => v.some((x) => samaSana(x, s)));
}

const huijaajat = (ctx: RoundContext, k: Kohde) => kaikkiLaitteet(ctx).filter((u) => ctx.players[u].team !== k.star);

function kokoa(ctx: RoundContext, k: Kohde, valheet: { uid: Uid; text: string }[]): Valhe[] {
  const o: Omit<Valhe, 'id'>[] = [{ text: muotoile(k.truth), teams: [], truth: true }];
  for (const v of valheet) {
    const team = ctx.players[v.uid]?.team;
    if (!team) continue;
    // sama valhe kahdelta: yksi vaihtoehto, josta kumpikin saa pisteet
    const vanha = o.find((x) => !x.truth && sama(x.text, v.text));
    if (vanha) {
      if (!vanha.teams.includes(team)) vanha.teams.push(team);
    } else o.push({ text: muotoile(v.text), teams: [team] });
  }
  const teams = mukana(ctx).filter((t) => t.id !== k.star);
  const vapaita = () => Math.min(...teams.map((t) => o.filter((x) => !x.teams.includes(t.id)).length));
  for (const t of ctx.rng.shuffle(k.talon)) {
    if (vapaita() >= VALITTAVIA) break;
    if (!o.some((x) => samaSana(x.text, t))) o.push({ text: muotoile(t), teams: [], talo: true });
  }
  return ctx.rng.shuffle(o).map((x, i) => ({ ...x, id: tunnus(i) }));
}

function laske(ctx: RoundContext, k: Kohde, options: Valhe[], aanet: Record<string, Uid[]>): { deltas: Record<string, number>; tulos: LeiriTulos[] } {
  const loysi = aanet[options.find((o) => o.truth)!.id] ?? [];
  const kaikki = Object.values(aanet).flat();
  const deltas: Record<string, number> = {};
  const notes: Record<string, string> = {};
  for (const t of mukana(ctx)) {
    if (t.id === k.star) {
      // selkeä piirros palkitaan: leiri saa saman osuuden kuin muut löysivät oikean
      deltas[t.id] = kaikki.length ? pisteet(loysi.length / kaikki.length) : 0;
      notes[t.id] = 'piirsi taulun';
      continue;
    }
    const muut = kaikki.filter((u) => ctx.players[u]?.team !== t.id);
    const huijatut = options.filter((o) => o.teams.includes(t.id)).flatMap((o) => (aanet[o.id] ?? []).filter((u) => ctx.players[u]?.team !== t.id));
    deltas[t.id] = pisteet(osuus(ctx, t.id, (u) => loysi.includes(u))) + (muut.length ? pisteet(huijatut.length / muut.length) : 0);
    if (huijatut.length) notes[t.id] = huijatut.length === 1 ? 'huijasi yhtä' : `huijasi ${huijatut.length} pelaajaa`;
  }
  return { deltas, tulos: tulosrivit(ctx, deltas, notes) };
}

interface ValheState {
  apu: Apu | null;
  q: Kohde[];
  i: number;
  stage: 'start' | 'draw' | 'write' | 'vote' | 'reveal';
  options: Valhe[];
  aanet: Record<string, Uid[]>;
  tulos: LeiriTulos[];
}

/** Kirjoitus, äänestys ja paljastus yhdelle kohteelle; null = seuraava kohde. */
function valhevaihe(s: ValheState, ctx: RoundContext): PhaseSpec | null {
  const k = s.q[s.i];
  if (!k) return null;
  const base = { index: s.i, total: s.q.length, prompt: k.prompt, ...(k.kuva ? { kuva: k.kuva, star: k.star, uid: k.uid } : {}) };
  if (s.stage === 'write') {
    s.stage = 'vote';
    const luettelo = s.options.map((o) => o.text).join('. ');
    return vaihe('vote', { kind: 'l-valhe-vote', ...base, options: julki(s.options), say: `${k.prompt} ${luettelo}.` }, { input: 'choice', audience: huijaajat(ctx, k), secrets: omat(ctx, s.options) });
  }
  if (s.stage === 'vote') {
    s.stage = 'reveal';
    return vaihe('reveal', { kind: 'l-valhe-reveal', ...base, options: s.options, aanet: s.aanet, tulos: s.tulos });
  }
  s.stage = 'write';
  s.options = [];
  s.aanet = {};
  return vaihe('write', { kind: 'l-valhe-write', ...base, say: k.prompt }, { input: 'text', audience: huijaajat(ctx, k) });
}

function tarkista(s: ValheState, phase: PhaseSpec, raw: unknown, uid: Uid, ctx: RoundContext): Validation {
  if (phase.input === 'text') {
    const v = siisti(raw, 45);
    return v.ok && liianLahella(v.value as string, s.q[s.i].truth) ? hylkaa('too-close') : v;
  }
  return phase.input === 'choice' ? aani(s.options, raw, ctx, uid) : hylkaa('no-input');
}

function ratkaise(s: ValheState, phase: PhaseSpec, inputs: Record<Uid, { value: unknown }>, ctx: RoundContext) {
  if (phase.name === 'write') s.options = kokoa(ctx, s.q[s.i], Object.entries(inputs).map(([uid, i]) => ({ uid, text: i.value as string })));
  if (phase.name === 'vote') {
    s.aanet = laskeAanet(inputs);
    const r = laske(ctx, s.q[s.i], s.options, s.aanet);
    s.tulos = r.tulos;
    return { deltas: {}, teamDeltas: r.deltas };
  }
  return { deltas: {} };
}

function bottivalhe(s: ValheState, ctx: RoundContext): string {
  const palat = (s.apu?.palat ?? []).filter((p) => p.length <= 45 && !liianLahella(p, s.q[s.i]?.truth ?? ''));
  return palat.length ? ctx.rng.pick(palat) : 'Kolme lokkia';
}

// ---------- Pötypuhetta ----------

export const potypuhe: GameMode<ValheState> = {
  id: 'potypuhe',
  minPlayers: 2,
  leiri: { pool: 'poty', take: (n) => n },
  init: (ctx) => ({
    apu: ctx.apu ?? null,
    q: ((ctx.questions.items ?? []) as PotyItem[]).slice(0, ctx.count).map(({ prompt, truth, talon }) => ({ prompt, truth, talon })),
    i: 0, stage: 'start', options: [], aanet: {}, tulos: [],
  }),
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    return valhevaihe(s, ctx) ?? 'round-end';
  },
  validateInput: (s, phase, raw, p, ctx) => tarkista(s, phase, raw, p.uid, ctx),
  resolve: ratkaise,
  answerKey: bottiavain((s, p, u, ctx) => (p.input === 'text' ? bottivalhe(s, ctx) : botinAani(s.options, ctx, u))),
};

// ---------- Väärä taulu ----------

interface TauluState extends ValheState {
  pool: PiirraItem[];
  /** piirroskierros: jokainen laite piirtää kerran */
  k: number;
  n: number;
}
export const vaarataulu: GameMode<TauluState> = {
  id: 'vaarataulu',
  minPlayers: 2,
  // koko aihelista: aiheista tehdään myös talon valenimet
  leiri: { pool: 'piirra', take: () => 999 },
  init(ctx) {
    const kaytetty = new Set(ctx.stats.kortit ?? []);
    return {
      apu: ctx.apu ?? null, pool: ((ctx.questions.items ?? []) as PiirraItem[]).filter((x) => !kaytetty.has(x.id)),
      k: 0, n: ctx.count, q: [], i: 0, stage: 'start', options: [], aanet: {}, tulos: [],
    };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    if (s.stage !== 'start' && s.i < s.q.length) return valhevaihe(s, ctx)!;
    // seuraava piirroskierros
    const uids = kaikkiLaitteet(ctx);
    if (s.k >= s.n || mukana(ctx).length < 2 || s.pool.length < uids.length + VALITTAVIA) return 'round-end';
    s.k++;
    s.stage = 'draw';
    s.i = 0;
    s.q = [];
    const aiheet = s.pool.splice(0, uids.length);
    (ctx.stats.kortit ??= []).push(...aiheet.map((x) => x.id));
    return vaihe('draw', { kind: 'l-taulu-draw', kierros: s.k, kierroksia: s.n }, { input: 'draw', audience: uids, secrets: Object.fromEntries(uids.map((u, j) => [u, { title: aiheet[j].title, pic: aiheet[j].pic }])) });
  },
  validateInput(s, phase, raw, p, ctx) {
    if (phase.input === 'draw') return onPiirros(raw) ? hyvaksy(raw) : hylkaa('invalid');
    return tarkista(s, phase, raw, p.uid, ctx);
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name !== 'draw') return ratkaise(s, phase, inputs, ctx);
    s.q = ctx.rng.shuffle(Object.entries(inputs)).filter(([u]) => ctx.players[u]?.team).map(([uid, i]) => ({
      prompt: 'Mikä tämän taulun nimi on?',
      truth: phase.secrets![uid].title as string,
      talon: ctx.rng.shuffle(s.pool).slice(0, 6).map((x) => x.title),
      kuva: i.value as string,
      star: ctx.players[uid].team!,
      uid,
    }));
    return { deltas: {} };
  },
  answerKey: bottiavain((s, p, u, ctx) => (p.input === 'draw' ? bottiPiirros(ctx.rng) : p.input === 'text' ? bottivalhe(s, ctx) : botinAani(s.options, ctx, u))),
};
