import { teko } from '../../muistot.ts';
import type { Apu, GameMode, PhaseSpec, PotyItem, RoundContext, Uid, Validation } from '../../types.ts';
import { normalizeText } from '../../util.ts';
import { laskeAanet, siisti, tunnus } from './luovat.ts';
import { botinOmaAani, bottiavain, hylkaa, kaikkiLaitteet, muotoile, omaAani, omatKohdat, osallistujat, pisteet, sama, samaSana, TAYSI, vaihe, type OmaVaihtoehto } from './yhteiset.ts';

/**
 * Pötypuhetta: jokainen keksii uskottavan valheen, ja oikea vastaus pitää löytää joukosta.
 * Jokainen laite saa omat pisteensä oikean löytämisestä ja siitä, että muut uskovat oman valheen.
 */

/** Vähimmäismäärä vaihtoehtoja, joista jokainen saa valita. */
const VALITTAVIA = 3;

interface Kohde {
  prompt: string;
  truth: string;
  /** täytteeksi, jos pelaajien valheita on vähän */
  talon: string[];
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

function kokoa(ctx: RoundContext, k: Kohde, valheet: { uid: Uid; text: string }[]): Valhe[] {
  const o: Omit<Valhe, 'id'>[] = [{ text: muotoile(k.truth), uids: [], truth: true }];
  for (const v of valheet) {
    // sama valhe kahdelta: yksi vaihtoehto, josta kumpikin saa pisteet
    const vanha = o.find((x) => !x.truth && sama(x.text, v.text));
    if (vanha) vanha.uids.push(v.uid);
    else o.push({ text: muotoile(v.text), uids: [v.uid] });
  }
  const vapaita = () => Math.min(...kaikkiLaitteet(ctx).map((u) => o.filter((x) => !x.uids.includes(u)).length));
  for (const t of ctx.rng.shuffle(k.talon)) {
    if (vapaita() >= VALITTAVIA) break;
    if (!o.some((x) => samaSana(x.text, t))) o.push({ text: muotoile(t), uids: [], talo: true });
  }
  return ctx.rng.shuffle(o).map((x, i) => ({ ...x, id: tunnus(i) }));
}

function laske(ctx: RoundContext, options: Valhe[], aanet: Record<string, Uid[]>): Record<Uid, number> {
  const loysi = aanet[options.find((o) => o.truth)!.id] ?? [];
  const kaikki = Object.values(aanet).flat();
  return Object.fromEntries(osallistujat(ctx).map((u) => {
    const muut = kaikki.filter((x) => x !== u).length;
    const huijatut = options.filter((o) => o.uids.includes(u)).flatMap((o) => aanet[o.id] ?? []).length;
    return [u, (loysi.includes(u) ? TAYSI : 0) + (muut ? pisteet(huijatut / muut) : 0)];
  }));
}

interface ValheState {
  apu: Apu | null;
  q: Kohde[];
  i: number;
  stage: 'start' | 'write' | 'vote' | 'reveal';
  options: Valhe[];
  aanet: Record<string, Uid[]>;
}

/** Kirjoitus, äänestys ja paljastus yhdelle kohteelle; null = seuraava kohde. */
function valhevaihe(s: ValheState, ctx: RoundContext): PhaseSpec | null {
  const k = s.q[s.i];
  if (!k) return null;
  const base = { index: s.i, total: s.q.length, prompt: k.prompt };
  if (s.stage === 'write') {
    s.stage = 'vote';
    const luettelo = s.options.map((o) => o.text).join('. ');
    return vaihe('vote', { kind: 'l-valhe-vote', ...base, options: s.options.map(({ id, text }) => ({ id, text })), say: `${k.prompt} ${luettelo}.` }, { input: 'choice', audience: osallistujat(ctx).filter((u) => s.options.some((o) => !o.uids.includes(u))), secrets: omatKohdat(ctx, s.options) });
  }
  if (s.stage === 'vote') {
    s.stage = 'reveal';
    return vaihe('reveal', { kind: 'l-valhe-reveal', ...base, options: s.options, aanet: s.aanet });
  }
  s.stage = 'write';
  s.options = [];
  s.aanet = {};
  return vaihe('write', { kind: 'l-valhe-write', ...base, say: k.prompt }, { input: 'text', audience: osallistujat(ctx) });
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
    for (const o of s.options) {
      if (o.uids.length === 1) teko(ctx, 'satuilija', o.uids[0], s.aanet[o.id]?.length ?? 0, o.text);
      if (o.truth) for (const u of s.aanet[o.id] ?? []) teko(ctx, 'huijausvainu', u);
    }
    return { deltas: laske(ctx, s.options, s.aanet) };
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
