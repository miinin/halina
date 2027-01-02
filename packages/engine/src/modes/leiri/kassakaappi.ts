import { teko } from '../../muistot.ts';
import type { GameMode, Rng, RoundContext, Uid } from '../../types.ts';
import { isInt } from '../../util.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, lapsena, osallistujat, TAYSI, vaihe } from './yhteiset.ts';

/**
 * Kassakaappi. Kaapin koodissa on neljä eri kuvaa kahdeksasta. Kaksi pelaajaa keksii koodin toisilleen, isommalla porukalla
 * kaikki murtavat samaa kaappia. Kaikki kokeilevat yhtä aikaa. Lamput kertovat, moniko kuva on oikealla paikalla ja moniko
 * väärällä. Lapsi näkee lisäksi, mitkä kuvat ne ovat.
 */
export const KAAPPIKUVAT = [
  { n: 'Avain', pic: 'key' }, { n: 'Sieni', pic: 'mushroom' }, { n: 'Kala', pic: 'double-fish' }, { n: 'Tähti', pic: 'round-star' },
  { n: 'Kuu', pic: 'moon' }, { n: 'Omena', pic: 'shiny-apple' }, { n: 'Ankkuri', pic: 'anchor' }, { n: 'Kynttilä', pic: 'candle-light' },
] as const;
export const KAAPPI_PITUUS = 4;
export const KAAPPI_YRITYKSIA = 8;
/** Pisteet jokaisesta oikealla paikalla olevasta kuvasta, jos kaappi ei auennut: paras yritys ratkaisee. */
export const KAAPPI_KUVASTA = 10;

export const KAAPPI_SANOO = {
  koodi: 'Keksikää toisillenne neljän kuvan koodi. Älkää näyttäkö sitä!',
  yhteinen: 'Murtakaa kaikki samaa kassakaappia. Älkää näyttäkö kokeilujanne muille!',
  auki: 'Kassakaappi aukesi!',
  kiinni: 'Kassakaappi pysyi kiinni.',
} as const;

/** o = oikealla paikalla, v = väärällä paikalla, x = ei koodissa */
export type Kaappimerkki = 'o' | 'v' | 'x';
export interface Kokeilu {
  k: number[];
  merkit: Kaappimerkki[];
  oikein: number;
  vaarin: number;
}
export function tarkista(k: readonly number[], koodi: readonly number[]): Kokeilu {
  const merkit = k.map((x, i): Kaappimerkki => (koodi[i] === x ? 'o' : koodi.includes(x) ? 'v' : 'x'));
  return { k: [...k], merkit, oikein: merkit.filter((x) => x === 'o').length, vaarin: merkit.filter((x) => x === 'v').length };
}
export const onKoodi = (x: unknown): x is number[] =>
  Array.isArray(x) && x.length === KAAPPI_PITUUS && x.every((n) => isInt(n) && n >= 0 && n < KAAPPIKUVAT.length) && new Set(x).size === x.length;

const arvoKoodi = (rng: Rng): number[] => rng.shuffle(KAAPPIKUVAT.map((_, i) => i)).slice(0, KAAPPI_PITUUS);
const KAIKKI_KOODIT: number[][] = (() => {
  const out: number[][] = [];
  const jatka = (k: number[]) => {
    if (k.length === KAAPPI_PITUUS) return void out.push(k);
    for (let i = 0; i < KAAPPIKUVAT.length; i++) if (!k.includes(i)) jatka([...k, i]);
  };
  jatka([]);
  return out;
})();

interface KaappiState {
  n: number;
  i: number;
  stage: 'start' | 'koodi' | 'arvaus' | 'auki';
  /** murtajat; tyhjä ennen ensimmäistä kaappia */
  uids: Uid[];
  kaksin: boolean;
  /** murtaja → koodi, jota hän etsii */
  koodit: Record<Uid, number[]>;
  kokeilut: Record<Uid, Kokeilu[]>;
  kierros: number;
}
const murtajat = (s: KaappiState, ctx: RoundContext) => s.uids.filter((u) => ctx.players[u]);
const auki = (s: KaappiState, u: Uid) => s.kokeilut[u]?.at(-1)?.oikein === KAAPPI_PITUUS;

export const kaappi: GameMode<KaappiState> = {
  id: 'kaappi',
  minPlayers: 2,
  init: (ctx) => ({ n: ctx.count, i: -1, stage: 'start', uids: [], kaksin: false, koodit: {}, kokeilut: {}, kierros: 0 }),
  nextPhase(s, ctx) {
    const uids = murtajat(s, ctx);
    const base = () => ({ index: s.i, total: s.n, kaksin: s.kaksin, murtajat: uids, kierros: s.kierros, yrityksia: KAAPPI_YRITYKSIA });
    if (s.stage === 'koodi' || s.stage === 'arvaus') {
      const avasi = uids.filter((u) => auki(s, u));
      if (uids.length && !avasi.length && s.kierros < KAAPPI_YRITYKSIA) {
        const alkaa = s.stage === 'koodi' || (!s.kierros && !s.kaksin);
        s.stage = 'arvaus';
        // kaksin pelatessa kokeilut saa näyttää: toinen tietää koodin jo. Muuten televisio näyttää vain lamput.
        const rivit = Object.fromEntries(uids.map((u) => [u, s.kokeilut[u].map(({ k, oikein, vaarin }) => ({ oikein, vaarin, ...(s.kaksin ? { k } : {}) }))]));
        const secrets = Object.fromEntries(uids.map((u) => {
          const lapsi = lapsena(ctx, u);
          return [u, { lapsi, kokeilut: s.kokeilut[u].map(({ merkit, ...x }) => (lapsi ? { ...x, merkit } : x)) }];
        }));
        return vaihe('arvaus', { kind: 'l-kaappi-arvaus', ...base(), rivit, ...(alkaa && !s.kaksin ? { say: KAAPPI_SANOO.yhteinen } : {}) }, { input: 'choice', audience: uids, secrets });
      }
      s.stage = 'auki';
      if (uids.length)
        return vaihe('auki', { kind: 'l-kaappi-auki', ...base(), avasi, koodit: Object.fromEntries(uids.map((u) => [u, s.koodit[u]])), kokeilut: Object.fromEntries(uids.map((u) => [u, s.kokeilut[u]])), say: avasi.length ? KAAPPI_SANOO.auki : KAAPPI_SANOO.kiinni });
    }
    const kaikki = osallistujat(ctx);
    const valveilla = kaikki.filter((u) => ctx.players[u].connected);
    s.uids = valveilla.length > 1 ? valveilla : kaikki;
    if (++s.i >= s.n || s.uids.length < 2) return 'round-end';
    s.kaksin = s.uids.length === 2;
    s.kierros = 0;
    s.kokeilut = Object.fromEntries(s.uids.map((u) => [u, []]));
    const koodi = arvoKoodi(ctx.rng);
    s.koodit = Object.fromEntries(s.uids.map((u) => [u, koodi]));
    if (!s.kaksin) {
      s.stage = 'arvaus';
      return kaappi.nextPhase(s, ctx);
    }
    s.stage = 'koodi';
    return vaihe('koodi', { kind: 'l-kaappi-koodi', index: s.i, total: s.n, kaksin: true, murtajat: s.uids, kierros: 0, yrityksia: KAAPPI_YRITYKSIA, say: KAAPPI_SANOO.koodi }, { input: 'choice', audience: s.uids });
  },
  validateInput: (_s, phase, raw) => (phase.input !== 'choice' ? hylkaa('no-input') : onKoodi(raw) ? hyvaksy(raw) : hylkaa('invalid')),
  resolve(s, phase, inputs, ctx) {
    const uids = murtajat(s, ctx);
    if (phase.name === 'koodi') {
      // koodi menee toisen murrettavaksi; jos sitä ei tullut, peli arpoo sen
      for (const u of s.uids) {
        const toinen = s.uids.find((x) => x !== u)!;
        const k = arvo(inputs, u);
        s.koodit[toinen] = onKoodi(k) ? k : arvoKoodi(ctx.rng);
      }
      return { deltas: {} };
    }
    if (phase.name !== 'arvaus') return { deltas: {} };
    s.kierros++;
    for (const u of uids) {
      const k = arvo(inputs, u);
      if (onKoodi(k)) s.kokeilut[u].push(tarkista(k, s.koodit[u]));
    }
    const avasi = uids.filter((u) => auki(s, u));
    if (!avasi.length && s.kierros < KAAPPI_YRITYKSIA) return { deltas: {} };
    for (const u of avasi) teko(ctx, 'salapoliisi', u);
    return { deltas: Object.fromEntries(uids.map((u) => [u, avasi.includes(u) ? TAYSI : KAAPPI_KUVASTA * Math.max(0, ...s.kokeilut[u].map((x) => x.oikein))]).filter(([, n]) => n)) };
  },
  // botti kokeilee koodia, joka sopii kaikkiin sen näkemiin lamppuihin
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.name === 'koodi' || !s.koodit[u]) return arvoKoodi(ctx.rng);
    const omat = s.kokeilut[u] ?? [];
    if (!omat.length) return arvoKoodi(ctx.rng);
    const sopii = KAIKKI_KOODIT.filter((k) => omat.every((x) => { const t = tarkista(x.k, k); return t.oikein === x.oikein && t.vaarin === x.vaarin; }));
    return sopii.length ? ctx.rng.pick(sopii) : arvoKoodi(ctx.rng);
  }),
};
