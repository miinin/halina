import { teko } from '../../muistot.ts';
import type { GameMode, KymppiItem, RoundContext, Uid } from '../../types.ts';
import { isInt } from '../../util.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, lapsena, lomittain, osallistujat, vaihe } from './yhteiset.ts';

/**
 * Täysi kymppi. Yksi kysymys ja kymmenen kohtaa. Vuorossa oleva valitsee kohdan ja vastaa siihen, tai lopettaa ja pitää
 * keräämänsä. Väärä vastaus vie kysymyksen kaikki kohdat ja pudottaa pois seuraavaan kysymykseen asti. Kohta paljastuu aina.
 * Lapsen ensimmäinen virhe kysymystä kohti ei vie mitään.
 */
export const KYMPPI_KOHTIA = 10;
export const KYMPPI_PISTEET = 10;
export const KYMPPI_VAIHTOEHDOT = ['Kyllä', 'Ei'] as const;
/** Vastausvaihtoehdot: järjestyksessä sijat 1–10. */
export const kymppiVaihtoehdot = (q: Pick<KymppiItem, 'tyyppi' | 'vaihtoehdot'>): string[] =>
  q.tyyppi === 'totta' ? [...KYMPPI_VAIHTOEHDOT] : q.tyyppi === 'jarjestys' ? Array.from({ length: KYMPPI_KOHTIA }, (_, i) => String(i + 1)) : [...(q.vaihtoehdot ?? [])];

export type KymppiTila = 'mukana' | 'lopetti' | 'putosi';
export interface KymppiViime {
  uid: Uid;
  /** kohdan numero; puuttuu, jos pelaaja lopetti */
  k?: number;
  vastaus?: number;
  oikein?: boolean;
  /** lapsen ensimmäinen virhe, joka ei vienyt mitään */
  armo?: boolean;
  /** montako kohtaa virhe vei */
  menetti?: number;
}
interface KymppiState {
  pool: KymppiItem[];
  n: number;
  i: number;
  stage: 'start' | 'vuoro' | 'tulos';
  q: KymppiItem | null;
  jono: Uid[];
  /** avatut kohdat: kuka avasi ja menikö oikein */
  avatut: Record<number, { uid: Uid; oikein: boolean }>;
  tilat: Record<Uid, KymppiTila>;
  saalis: Record<Uid, number>;
  armot: Record<Uid, boolean>;
  vuoro: Uid;
  /** kysymyksen aloittaja: seuraavan aloittaa hänestä seuraava */
  aloitti: Uid;
  viime: KymppiViime | null;
}

const mukana = (s: KymppiState, ctx: RoundContext) => s.jono.filter((u) => ctx.players[u] && s.tilat[u] === 'mukana');
const avoinna = (s: KymppiState) => Object.keys(s.avatut).length;
const ohi = (s: KymppiState, ctx: RoundContext) => avoinna(s) >= KYMPPI_KOHTIA || !mukana(s, ctx).length;
function seuraava(s: KymppiState, ctx: RoundContext, uid: Uid): Uid {
  const i = s.jono.indexOf(uid);
  return [...s.jono.slice(i + 1), ...s.jono.slice(0, i + 1)].find((u) => ctx.players[u] && s.tilat[u] === 'mukana') ?? uid;
}
/** Lasten kanssa joka toinen kysymys on helppo, pelkkien lasten kanssa jokainen. Peräkkäiset kysymykset ovat eri tyyppiä, jos voi. */
function otaKysymys(s: KymppiState, ctx: RoundContext): KymppiItem | null {
  const lapsia = s.jono.filter((u) => lapsena(ctx, u)).length;
  const helppo = lapsia > 0 && (lapsia === s.jono.length || s.i % 2 === 0);
  const sopii = (x: KymppiItem) => !!x.helppo === helppo;
  const eri = (x: KymppiItem) => x.tyyppi !== s.q?.tyyppi;
  const q = s.pool.find((x) => sopii(x) && eri(x)) ?? s.pool.find(sopii) ?? s.pool[0] ?? null;
  s.pool = s.pool.filter((x) => x !== q);
  return q;
}
const jaljella = (s: KymppiState, n: number) => Array.from({ length: n }, (_, v) => v).filter((v) => s.q!.tyyppi !== 'jarjestys' || !Object.keys(s.avatut).some((k) => s.q!.kohdat[Number(k)].v === v));

export const kymppi: GameMode<KymppiState> = {
  id: 'kymppi',
  minPlayers: 2,
  viive: 250,
  leiri: { pool: 'kymppi', take: () => 999 },
  init: (ctx) => {
    const istuu = lomittain(ctx);
    const jono = [...istuu, ...osallistujat(ctx).filter((u) => !istuu.includes(u))];
    return { pool: [...((ctx.questions.items ?? []) as KymppiItem[])], n: ctx.count, i: -1, stage: 'start', q: null, jono, avatut: {}, tilat: {}, saalis: {}, armot: {}, vuoro: '', aloitti: '', viime: null };
  },
  nextPhase(s, ctx) {
    const base = (kaikki: boolean) => ({
      index: s.i, total: s.n, prompt: s.q!.prompt, tyyppi: s.q!.tyyppi, vaihtoehdot: kymppiVaihtoehdot(s.q!),
      kohdat: s.q!.kohdat.map((x, k) => ({ n: x.n, ...(s.avatut[k] ? { v: x.v, ...s.avatut[k] } : kaikki ? { v: x.v } : {}) })),
      jono: s.jono.filter((u) => ctx.players[u]), tilat: s.tilat, saalis: s.saalis, viime: s.viime,
    });
    const vuoroon = (say?: string) => vaihe('vuoro', { kind: 'l-kymppi-vuoro', ...base(false), vuoro: s.vuoro, lapsi: lapsena(ctx, s.vuoro) && !s.armot[s.vuoro], ...(say ? { say } : {}) }, { input: 'choice', audience: [s.vuoro] });
    if (s.stage === 'vuoro') {
      if (ohi(s, ctx)) {
        s.stage = 'tulos';
        return vaihe('tulos', { kind: 'l-kymppi-tulos', ...base(true) });
      }
      if (!mukana(s, ctx).includes(s.vuoro)) s.vuoro = seuraava(s, ctx, s.vuoro);
      return vuoroon();
    }
    // kesken pelin tulleet pääsevät mukaan seuraavaan kysymykseen
    s.jono.push(...osallistujat(ctx).filter((u) => !s.jono.includes(u)));
    s.i++;
    const uids = s.jono.filter((u) => ctx.players[u]);
    if (s.i >= s.n || uids.length < 2) return 'round-end';
    s.q = otaKysymys(s, ctx);
    if (!s.q) return 'round-end';
    // järjestys ei saa paljastaa vastauksia
    s.q = { ...s.q, kohdat: ctx.rng.shuffle(s.q.kohdat) };
    (ctx.stats.kortit ??= []).push(s.q.id);
    s.avatut = {};
    s.armot = {};
    s.viime = null;
    s.tilat = Object.fromEntries(uids.map((u) => [u, 'mukana' as const]));
    s.saalis = Object.fromEntries(uids.map((u) => [u, 0]));
    s.vuoro = s.aloitti = s.aloitti ? seuraava(s, ctx, s.aloitti) : ctx.rng.pick(uids);
    s.stage = 'vuoro';
    return vuoroon(s.q.prompt);
  },
  /** { k: kohta, v: vastaus } tai 'seis' */
  validateInput(s, phase, raw) {
    if (phase.input !== 'choice' || !s.q) return hylkaa('no-input');
    if (raw === 'seis') return hyvaksy(raw);
    const x = raw as { k?: unknown; v?: unknown } | null;
    if (!x || typeof x !== 'object' || !isInt(x.k) || !isInt(x.v) || !s.q.kohdat[x.k as number] || s.avatut[x.k as number]) return hylkaa('invalid');
    return jaljella(s, kymppiVaihtoehdot(s.q).length).includes(x.v as number) ? hyvaksy({ k: x.k, v: x.v }) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name !== 'vuoro' || !s.q) return { deltas: {} };
    const uid = s.vuoro;
    if (ctx.players[uid]) {
      // vetäjä ohitti tai pelaaja lopetti: kerätty säilyy
      const x = (arvo(inputs, uid) ?? 'seis') as 'seis' | { k: number; v: number };
      if (x === 'seis') {
        s.tilat[uid] = 'lopetti';
        s.viime = { uid };
      } else {
        const oikein = s.q.kohdat[x.k].v === x.v;
        s.avatut[x.k] = { uid, oikein };
        s.viime = { uid, k: x.k, vastaus: x.v, oikein };
        if (oikein) s.saalis[uid]++;
        else if (lapsena(ctx, uid) && !s.armot[uid]) s.armot[uid] = s.viime.armo = true;
        else {
          s.viime.menetti = s.saalis[uid];
          s.saalis[uid] = 0;
          s.tilat[uid] = 'putosi';
        }
      }
    }
    s.vuoro = seuraava(s, ctx, uid);
    if (!ohi(s, ctx)) return { deltas: {} };
    const saaneet = s.jono.filter((u) => ctx.players[u] && s.saalis[u]);
    for (const u of saaneet) teko(ctx, 'tietopankki', u, s.saalis[u]);
    return { deltas: Object.fromEntries(saaneet.map((u) => [u, s.saalis[u] * KYMPPI_PISTEET])) };
  },
  answerKey: bottiavain((s, _p, u, ctx) => {
    if (u !== s.vuoro || !s.q) return null;
    const auki = s.q.kohdat.map((_, k) => k).filter((k) => !s.avatut[k]);
    if (!auki.length || (s.saalis[u] && ctx.rng.next() < 0.1 * s.saalis[u] + 0.03 * avoinna(s))) return 'seis';
    const k = ctx.rng.pick(auki);
    const vaarat = jaljella(s, kymppiVaihtoehdot(s.q).length).filter((v) => v !== s.q!.kohdat[k].v);
    return { k, v: !vaarat.length || ctx.rng.next() < 0.78 ? s.q.kohdat[k].v : ctx.rng.pick(vaarat) };
  }),
};
