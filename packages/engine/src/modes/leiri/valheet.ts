import type { Apu, GameMode, PhaseSpec, PiirraItem, PotyItem, RoundContext, Uid, Validation } from '../../types.ts';
import { normalizeText } from '../../util.ts';
import { laskeAanet, siisti, tunnus } from './luovat.ts';
import { bottiPiirros, onPiirros } from './piirros.ts';
import { botinOmaAani, bottiavain, hylkaa, hyvaksy, kaikkiLaitteet, muotoile, omaAani, omatKohdat, pisteet, sama, samaSana, TAYSI, vaihe, type OmaVaihtoehto } from './yhteiset.ts';

/**
 * Pötypuhetta ja Väärä taulu: muut keksivät uskottavan valheen, ja oikea vastaus pitää löytää joukosta.
 * Jokainen laite saa omat pisteensä oikean löytämisestä ja siitä, että muut uskovat oman valheen.
 */

/** Vähimmäismäärä vaihtoehtoja, joista jokainen saa valita. */
const VALITTAVIA = 3;

interface Kohde {
  prompt: string;
  truth: string;
  /** täytteeksi, jos pelaajien valheita on vähän */
  talon: string[];
  /** Väärä taulu: piirros ja piirtäjä (tietää aiheen, joten ei kirjoita eikä äänestä) */
  kuva?: string;
  uid?: Uid;
}
interface Valhe extends OmaVaihtoehto {
  text: string;
  talo?: boolean;
}

/** Valhe on liian lähellä, jos siinä on sama sana tai kaikki oikean vastauksen sanat. */
export function liianLahella(valhe: string, totuus: string): boolean {
  if (samaSana(valhe, totuus)) return true;
  const v = normalizeText(valhe).split(' ');
  return normalizeText(totuus).split(' ').every((s) => v.some((x) => samaSana(x, s)));
}

const huijaajat = (ctx: RoundContext, k: Kohde) => kaikkiLaitteet(ctx).filter((u) => u !== k.uid);

function kokoa(ctx: RoundContext, k: Kohde, valheet: { uid: Uid; text: string }[]): Valhe[] {
  const o: Omit<Valhe, 'id'>[] = [{ text: muotoile(k.truth), uids: [], truth: true }];
  for (const v of valheet) {
    // sama valhe kahdelta: yksi vaihtoehto, josta kumpikin saa pisteet
    const vanha = o.find((x) => !x.truth && sama(x.text, v.text));
    if (vanha) vanha.uids.push(v.uid);
    else o.push({ text: muotoile(v.text), uids: [v.uid] });
  }
  const vapaita = () => Math.min(...huijaajat(ctx, k).map((u) => o.filter((x) => !x.uids.includes(u)).length));
  for (const t of ctx.rng.shuffle(k.talon)) {
    if (vapaita() >= VALITTAVIA) break;
    if (!o.some((x) => samaSana(x.text, t))) o.push({ text: muotoile(t), uids: [], talo: true });
  }
  return ctx.rng.shuffle(o).map((x, i) => ({ ...x, id: tunnus(i) }));
}

function laske(ctx: RoundContext, k: Kohde, options: Valhe[], aanet: Record<string, Uid[]>): Record<Uid, number> {
  const loysi = aanet[options.find((o) => o.truth)!.id] ?? [];
  const kaikki = Object.values(aanet).flat();
  return Object.fromEntries(kaikkiLaitteet(ctx).map((u) => {
    // selkeä piirros palkitaan: piirtäjä saa saman osuuden kuin muut löysivät oikean
    if (u === k.uid) return [u, kaikki.length ? pisteet(loysi.length / kaikki.length) : 0];
    const muut = kaikki.filter((x) => x !== u).length;
    const huijatut = options.filter((o) => o.uids.includes(u)).flatMap((o) => aanet[o.id] ?? []).length;
    return [u, (loysi.includes(u) ? TAYSI : 0) + (muut ? pisteet(huijatut / muut) : 0)];
  }));
}

interface ValheState {
  apu: Apu | null;
  q: Kohde[];
  i: number;
  stage: 'start' | 'draw' | 'write' | 'vote' | 'reveal';
  options: Valhe[];
  aanet: Record<string, Uid[]>;
}

/** Kirjoitus, äänestys ja paljastus yhdelle kohteelle; null = seuraava kohde. */
function valhevaihe(s: ValheState, ctx: RoundContext): PhaseSpec | null {
  const k = s.q[s.i];
  if (!k) return null;
  const base = { index: s.i, total: s.q.length, prompt: k.prompt, ...(k.kuva ? { kuva: k.kuva, uid: k.uid } : {}) };
  if (s.stage === 'write') {
    s.stage = 'vote';
    const luettelo = s.options.map((o) => o.text).join('. ');
    return vaihe('vote', { kind: 'l-valhe-vote', ...base, options: s.options.map(({ id, text }) => ({ id, text })), say: `${k.prompt} ${luettelo}.` }, { input: 'choice', audience: huijaajat(ctx, k), secrets: omatKohdat(ctx, s.options) });
  }
  if (s.stage === 'vote') {
    s.stage = 'reveal';
    return vaihe('reveal', { kind: 'l-valhe-reveal', ...base, options: s.options, aanet: s.aanet });
  }
  s.stage = 'write';
  s.options = [];
  s.aanet = {};
  return vaihe('write', { kind: 'l-valhe-write', ...base, say: k.prompt }, { input: 'text', audience: huijaajat(ctx, k) });
}

function tarkista(s: ValheState, phase: PhaseSpec, raw: unknown, uid: Uid): Validation {
  if (phase.input === 'text') {
    const v = siisti(raw, 45);
    return v.ok && liianLahella(v.value as string, s.q[s.i].truth) ? hylkaa('too-close') : v;
  }
  return phase.input === 'choice' ? omaAani(s.options, raw, uid) : hylkaa('no-input');
}

function ratkaise(s: ValheState, phase: PhaseSpec, inputs: Record<Uid, { value: unknown }>, ctx: RoundContext) {
  if (phase.name === 'write') s.options = kokoa(ctx, s.q[s.i], Object.entries(inputs).map(([uid, i]) => ({ uid, text: i.value as string })));
  if (phase.name === 'vote') {
    s.aanet = laskeAanet(inputs);
    return { deltas: laske(ctx, s.q[s.i], s.options, s.aanet) };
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
    i: 0, stage: 'start', options: [], aanet: {},
  }),
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    return valhevaihe(s, ctx) ?? 'round-end';
  },
  validateInput: (s, phase, raw, p) => tarkista(s, phase, raw, p.uid),
  resolve: ratkaise,
  answerKey: bottiavain((s, p, u, ctx) => (p.input === 'text' ? bottivalhe(s, ctx) : botinOmaAani(s.options, ctx, u))),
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
      k: 0, n: ctx.count, q: [], i: 0, stage: 'start', options: [], aanet: {},
    };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    if (s.stage !== 'start' && s.i < s.q.length) return valhevaihe(s, ctx)!;
    // seuraava piirroskierros
    const uids = kaikkiLaitteet(ctx);
    if (s.k >= s.n || uids.length < 2 || s.pool.length < uids.length + VALITTAVIA) return 'round-end';
    s.k++;
    s.stage = 'draw';
    s.i = 0;
    s.q = [];
    const aiheet = s.pool.splice(0, uids.length);
    (ctx.stats.kortit ??= []).push(...aiheet.map((x) => x.id));
    return vaihe('draw', { kind: 'l-taulu-draw', kierros: s.k, kierroksia: s.n }, { input: 'draw', audience: uids, secrets: Object.fromEntries(uids.map((u, j) => [u, { title: aiheet[j].title, pic: aiheet[j].pic }])) });
  },
  validateInput(s, phase, raw, p) {
    if (phase.input === 'draw') return onPiirros(raw) ? hyvaksy(raw) : hylkaa('invalid');
    return tarkista(s, phase, raw, p.uid);
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name !== 'draw') return ratkaise(s, phase, inputs, ctx);
    s.q = ctx.rng.shuffle(Object.entries(inputs)).filter(([u]) => ctx.players[u]?.team).map(([uid, i]) => ({
      prompt: 'Mikä tämän taulun nimi on?',
      truth: phase.secrets![uid].title as string,
      talon: ctx.rng.shuffle(s.pool).slice(0, 6).map((x) => x.title),
      kuva: i.value as string,
      uid,
    }));
    return { deltas: {} };
  },
  answerKey: bottiavain((s, p, u, ctx) => (p.input === 'draw' ? bottiPiirros(ctx.rng) : p.input === 'text' ? bottivalhe(s, ctx) : botinOmaAani(s.options, ctx, u))),
};
