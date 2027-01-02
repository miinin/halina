import { teko } from '../../muistot.ts';
import { KYMPPI_AIHEET, type GameMode, type KymppiAihe, type KymppiItem, type KymppiValinta, type Rng, type RoundContext, type Uid } from '../../types.ts';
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

const VARALLA = 2;

const mukana = (s: KymppiState, ctx: RoundContext) => s.jono.filter((u) => ctx.players[u] && s.tilat[u] === 'mukana');
const avoinna = (s: KymppiState) => Object.keys(s.avatut).length;
const ohi = (s: KymppiState, ctx: RoundContext) => avoinna(s) >= KYMPPI_KOHTIA || !mukana(s, ctx).length;
function seuraava(s: KymppiState, ctx: RoundContext, uid: Uid): Uid {
  const i = s.jono.indexOf(uid);
  return [...s.jono.slice(i + 1), ...s.jono.slice(0, i + 1)].find((u) => ctx.players[u] && s.tilat[u] === 'mukana') ?? uid;
}
/**
 * Poimii kysymykset niin, että aiheita on vetäjän valitsemassa suhteessa ja ne jakautuvat tasaisesti koko peliin.
 * `kaikki` tulee järjestyksessä, jossa ennen näkemättömät ovat ensin.
 */
function poimiKympit(kaikki: readonly KymppiItem[], maara: number, rng: Rng, valinta?: KymppiValinta): KymppiItem[] {
  const paino = (a: KymppiAihe) => (valinta ? Math.max(0, valinta.painot[a] ?? 0) : 1);
  const aiheet = rng.shuffle(KYMPPI_AIHEET.filter((a) => paino(a) > 0 && kaikki.some((x) => x.aihe === a)));
  const summa = aiheet.reduce((n, a) => n + paino(a), 0);
  const velka = new Map(aiheet.map((a) => [a, rng.next() * summa * 0.5]));
  const jono = new Map(aiheet.map((a) => [a, kaikki.filter((x) => x.aihe === a)]));
  const out: KymppiItem[] = [];
  while (out.length < maara) {
    const jaljella = aiheet.filter((a) => jono.get(a)!.length);
    if (!jaljella.length) break;
    for (const a of jaljella) velka.set(a, velka.get(a)! + paino(a));
    const a = jaljella.reduce((x, y) => (velka.get(y)! > velka.get(x)! ? y : x));
    velka.set(a, velka.get(a)! - summa);
    const omat = jono.get(a)!;
    const q = omat.slice(0, 4).find((x) => x.tyyppi !== out.at(-1)?.tyyppi) ?? omat[0];
    omat.splice(omat.indexOf(q), 1);
    out.push(q);
  }
  return out;
}
/** Lasten kanssa joka toinen kysymys on lasten tasoa, pelkkien lasten kanssa jokainen, ja ilman lapsia ei mikään, ellei muita tasoja ole valittu. */
function otaKysymys(s: KymppiState, ctx: RoundContext): KymppiItem | null {
  const lapsia = s.jono.filter((u) => lapsena(ctx, u)).length;
  const helppo = lapsia > 0 && (lapsia === s.jono.length || s.i % 2 === 0);
  const sopivat = s.pool.filter((x) => (x.taso === 't1') === helppo);
  const jono = sopivat.length ? sopivat : s.pool;
  // aihe vaihtuu kysymysten välissä, jos seuraavakin sen sallii
  const q = jono.slice(0, 2).find((x) => x.aihe !== s.q?.aihe) ?? jono[0] ?? null;
  s.pool = s.pool.filter((x) => x !== q);
  return q;
}
const jaljella = (s: KymppiState, n: number) => Array.from({ length: n }, (_, v) => v).filter((v) => s.q!.tyyppi !== 'jarjestys' || !Object.keys(s.avatut).some((k) => s.q!.kohdat[Number(k)].v === v));

export const kymppi: GameMode<KymppiState> = {
  id: 'kymppi',
  minPlayers: 2,
  viive: 250,
  leiri: {
    pool: 'kymppi', take: () => 999,
    // lasten ja muiden kysymyksiä kumpiakin koko pelin verran: lapsi voi tulla mukaan tai lähteä kesken
    poimi: (kaikki, count, rng, valinta) => {
      const v = valinta as KymppiValinta | undefined;
      const mukana = (x: KymppiItem) => !v || v.tasot.includes(x.taso);
      const omat = (kaikki as KymppiItem[]).some(mukana) ? (kaikki as KymppiItem[]).filter(mukana) : (kaikki as KymppiItem[]);
      const aiheita = !v || KYMPPI_AIHEET.some((a) => v.painot[a] > 0);
      return [true, false].flatMap((helppo) => poimiKympit(omat.filter((x) => (x.taso === 't1') === helppo), count + VARALLA, rng, aiheita ? v : undefined));
    },
  },
  init: (ctx) => {
    const istuu = lomittain(ctx);
    const jono = [...istuu, ...osallistujat(ctx).filter((u) => !istuu.includes(u))];
    return { pool: [...((ctx.questions.items ?? []) as KymppiItem[])], n: ctx.count, i: -1, stage: 'start', q: null, jono, avatut: {}, tilat: {}, saalis: {}, armot: {}, vuoro: '', aloitti: '', viime: null };
  },
  nextPhase(s, ctx) {
    const base = (kaikki: boolean) => ({
      index: s.i, total: s.n, aihe: s.q!.aihe, taso: s.q!.taso, prompt: s.q!.prompt, tyyppi: s.q!.tyyppi, vaihtoehdot: kymppiVaihtoehdot(s.q!),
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
