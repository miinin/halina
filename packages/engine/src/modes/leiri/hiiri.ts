import { teko } from '../../muistot.ts';
import type { GameMode, Rng, RoundContext, Uid } from '../../types.ts';
import { arvo, bottiavain, hyvaksy, hylkaa, lapsena, osallistujat, TAYSI, vaihe, valinta } from './yhteiset.ts';

/**
 * Missä hiiri? Hiiri menee televisiossa mukin alle ja mukit vaihtavat paikkoja. Kun liike on ohi, jokainen painaa
 * puhelimesta mukia, jonka alla hiiri on. Ei lukemista eikä kiirettä: vain silmät tarkkoina. Kierros kierrokselta mukeja
 * on enemmän, hiiri juoksee kesken kaiken toisen mukin alle ja mukana on myös pipari.
 */
export type HiiriPiilo = 'hiiri' | 'pipari';
/** Mukien paikat vasemmalta alkaen. vaihto = mukit vaihtavat paikkaa, juoksu = hiiri juoksee mukin a alta mukin b alle. */
export interface HiiriLiike { t: 'vaihto' | 'juoksu'; a: number; b: number }
interface Kierros {
  mukeja: number;
  /** paikat alussa ja lopussa */
  alku: Partial<Record<HiiriPiilo, number>>;
  loppu: Partial<Record<HiiriPiilo, number>>;
  liikkeet: HiiriLiike[];
  kysymys: HiiriPiilo;
  /** yhden vaihdon kesto */
  ms: number;
}

/** Hiiri näkyy, mukit laskeutuvat ja pieni hetki ennen ensimmäistä liikettä. */
export const HIIRI_ALKU_MS = 3600;
export const HIIRI_JUOKSU_MS = 2200;
const HIIRI_LOPPU_MS = 500;
/** Kun joku pelaa lapsena, mukit liikkuvat rauhallisemmin. */
const LAPSEN_TAHTI = 1.2;

const TASOT = [
  // ensimmäisellä kierroksella vain vierekkäiset mukit vaihtavat paikkaa
  { mukeja: 3, vaihtoja: 3, ms: 1000, vierekkain: true },
  { mukeja: 3, vaihtoja: 5, ms: 850 },
  { mukeja: 4, vaihtoja: 5, ms: 800 },
  { mukeja: 4, vaihtoja: 5, ms: 750, juoksu: true },
  { mukeja: 5, vaihtoja: 6, ms: 720, pipari: true },
  { mukeja: 5, vaihtoja: 7, ms: 680, pipari: true, juoksu: true },
] as const;
/** Lyhyessäkin pelissä aloitetaan helposta ja päästään vaikeaan; pitkässä jatketaan vaikeilla. */
export const hiiriTaso = (i: number, n: number): number => (n >= TASOT.length ? (i < TASOT.length ? i : 3 + (i % 3)) : n < 2 ? 2 : Math.round((i * (TASOT.length - 1)) / (n - 1)));

export const HIIRI_SANOO = {
  alku: 'Katsokaa, minkä mukin alle hiiri menee!',
  uusi: 'Pitäkää hiirtä silmällä!',
  molemmat: 'Seuratkaa sekä hiirtä että piparia!',
  hiiri: 'Missä hiiri on?',
  pipari: 'Missä pipari on?',
  tassaHiiri: 'Täällähän se hiiri on!',
  tassaPipari: 'Täällähän se pipari on!',
} as const;

export function teeHiiriKierros(rng: Rng, taso: number, lapsia: boolean): Kierros {
  const x: { mukeja: number; vaihtoja: number; ms: number; juoksu?: boolean; pipari?: boolean; vierekkain?: boolean } = TASOT[taso];
  const paikat = rng.shuffle(Array.from({ length: x.mukeja }, (_, i) => i));
  const alku: Kierros['alku'] = { hiiri: paikat[0], ...(x.pipari ? { pipari: paikat[1] } : {}) };
  const loppu = { ...alku };
  const liikkeet: HiiriLiike[] = [];
  const juoksee = x.juoksu ? 2 + rng.int(x.vaihtoja - 3) : -1;
  for (let i = 0; i < x.vaihtoja; i++) {
    if (i === juoksee) {
      const b = rng.pick(paikat.filter((p) => p !== loppu.hiiri && p !== loppu.pipari));
      liikkeet.push({ t: 'juoksu', a: loppu.hiiri!, b });
      loppu.hiiri = b;
    }
    const edellinen = liikkeet.at(-1);
    const parit = paikat.flatMap((a) => paikat.filter((b) => (x.vierekkain ? b === a + 1 : b > a)).map((b) => ({ a, b }))).filter((p) => !(edellinen?.t === 'vaihto' && edellinen.a === p.a && edellinen.b === p.b));
    // ainakin joka toisessa vaihdossa liikkuu muki, jonka alla on jotain
    const omat = parit.filter((p) => Object.values(loppu).some((y) => y === p.a || y === p.b));
    const p = rng.pick(i % 2 === 0 && omat.length ? omat : parit);
    liikkeet.push({ t: 'vaihto', ...p });
    for (const k of Object.keys(loppu) as HiiriPiilo[]) loppu[k] = loppu[k] === p.a ? p.b : loppu[k] === p.b ? p.a : loppu[k];
  }
  return { mukeja: x.mukeja, alku, loppu, liikkeet, kysymys: x.pipari && rng.next() < 0.5 ? 'pipari' : 'hiiri', ms: Math.round(x.ms * (lapsia ? LAPSEN_TAHTI : 1)) };
}
export const hiiriKesto = (k: Pick<Kierros, 'liikkeet' | 'ms'>): number => HIIRI_ALKU_MS + k.liikkeet.reduce((a, x) => a + (x.t === 'juoksu' ? HIIRI_JUOKSU_MS : k.ms), 0) + HIIRI_LOPPU_MS;

interface HiiriState {
  n: number;
  i: number;
  stage: 'start' | 'sekoitus' | 'arvaus' | 'tulos';
  k: Kierros | null;
  valinnat: Record<Uid, number>;
}

export const hiiri: GameMode<HiiriState> = {
  id: 'hiiri',
  minPlayers: 2,
  init: (ctx) => ({ n: ctx.count, i: -1, stage: 'start', k: null, valinnat: {} }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.n, mukeja: s.k!.mukeja });
    if (s.stage === 'sekoitus') {
      s.stage = 'arvaus';
      const { kysymys, loppu, mukeja } = s.k!;
      // lapselta karsitaan yksi väärä muki pois, kun niitä on paljon
      const vaarat = Array.from({ length: mukeja }, (_, i) => i).filter((i) => i !== loppu[kysymys]);
      const secrets = Object.fromEntries(osallistujat(ctx).map((u) => [u, mukeja > 3 && lapsena(ctx, u) ? { lapsi: true, pois: ctx.rng.pick(vaarat) } : {}]));
      return vaihe('arvaus', { kind: 'l-hiiri-arvaus', ...base(), kysymys, say: HIIRI_SANOO[kysymys] }, { input: 'choice', secrets });
    }
    if (s.stage === 'arvaus') {
      s.stage = 'tulos';
      const { kysymys, loppu } = s.k!;
      return vaihe('tulos', { kind: 'l-hiiri-tulos', ...base(), kysymys, loppu, valinnat: s.valinnat, say: kysymys === 'hiiri' ? HIIRI_SANOO.tassaHiiri : HIIRI_SANOO.tassaPipari });
    }
    if (++s.i >= s.n) return 'round-end';
    s.stage = 'sekoitus';
    s.valinnat = {};
    s.k = teeHiiriKierros(ctx.rng, hiiriTaso(s.i, s.n), osallistujat(ctx).some((u) => lapsena(ctx, u)));
    const { alku, liikkeet, ms } = s.k;
    return vaihe('sekoitus', { kind: 'l-hiiri-sekoitus', ...base(), alku, liikkeet, ms, say: alku.pipari !== undefined ? HIIRI_SANOO.molemmat : s.i ? HIIRI_SANOO.uusi : HIIRI_SANOO.alku }, { ms: hiiriKesto(s.k) });
  },
  validateInput(s, phase, raw, p) {
    if (phase.input !== 'choice') return hylkaa('no-input');
    return raw === phase.secrets?.[p.uid]?.pois ? hylkaa('invalid') : valinta(raw, s.k!.mukeja).ok ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx: RoundContext) {
    if (phase.name !== 'arvaus') return { deltas: {} };
    const oikea = s.k!.loppu[s.k!.kysymys];
    s.valinnat = Object.fromEntries(Object.keys(inputs).filter((u) => ctx.players[u]).map((u) => [u, arvo(inputs, u) as number]));
    const oikein = Object.keys(s.valinnat).filter((u) => s.valinnat[u] === oikea);
    for (const u of oikein) teko(ctx, 'hiirenvahti', u);
    return { deltas: Object.fromEntries(oikein.map((u) => [u, TAYSI])) };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    const { kysymys, loppu, mukeja } = s.k!;
    if (ctx.rng.next() < 0.7) return loppu[kysymys];
    return ctx.rng.pick(Array.from({ length: mukeja }, (_, i) => i).filter((i) => i !== p.secrets?.[u]?.pois));
  }),
};
