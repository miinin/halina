import { teko } from '../../muistot.ts';
import type { GameMode, RoundContext, Uid } from '../../types.ts';
import { isInt } from '../../util.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, kierto, osallistujat, vaihe } from './yhteiset.ts';

/**
 * Karkuri. Yksi piileskelee mökkikylässä ja muut etsivät. Joka tunti karkuri siirtyy salaa viereiseen paikkaan ja etsijät
 * valitsevat yhtä aikaa, mistä he katsovat. Katsotusta paikasta löytyy karkuri tai jälki, joka kertoo, milloin hän oli siellä.
 * Välillä karkuri vilahtaa. Jokainen on vuorollaan karkuri.
 */
/** Paikat kartalla: x ja y prosentteina. Kuva on siluetti, tai oma kuva, jos sellainen on. */
export const KYLA = [
  { n: 'Laavu', pic: 'campfire', x: 9, y: 15 }, { n: 'Majakka', pic: 'lighthouse', x: 30, y: 12 }, { n: 'Tuulimylly', pic: 'windmill', x: 51, y: 14 }, { n: 'Lato', pic: 'barn', x: 71, y: 12 }, { n: 'Kuusikko', pic: 'pine-tree', x: 91, y: 16 },
  { n: 'Kaivo', pic: 'well', x: 19, y: 38 }, { n: 'Mökki', pic: 'family-house', x: 41, y: 37 }, { n: 'Halkopino', pic: 'wood-pile', x: 61, y: 38 }, { n: 'Koirankoppi', pic: 'dog-house', x: 82, y: 40 },
  { n: 'Kasvihuone', pic: 'greenhouse', x: 9, y: 62 }, { n: 'Puumaja', pic: 'treehouse', x: 30, y: 62 }, { n: 'Keinu', pic: 'tree-swing', x: 51, y: 61 }, { n: 'Sauna', pic: 'wood-cabin', x: 72, y: 63 }, { n: 'Teltta', pic: 'camping-tent', x: 92, y: 64 },
  { n: 'Laituri', pic: 'harbor-dock', x: 19, y: 86 }, { n: 'Vene', pic: 'fishing-boat', x: 41, y: 87 }, { n: 'Silta', pic: 'bridge', x: 62, y: 86 }, { n: 'Asuntovaunu', pic: 'caravan', x: 83, y: 87 },
] as const;
export const POLUT: readonly (readonly [number, number])[] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [5, 6], [6, 7], [7, 8], [9, 10], [10, 11], [11, 12], [12, 13], [14, 15], [15, 16], [16, 17],
  [0, 5], [1, 6], [2, 6], [2, 7], [3, 7], [3, 8], [4, 8], [5, 9], [5, 10], [6, 10], [6, 11], [7, 11], [7, 12], [8, 12], [8, 13], [9, 14], [10, 14], [10, 15], [11, 15], [11, 16], [12, 16], [12, 17], [13, 17],
];
const VIERESSA: number[][] = KYLA.map((_, i) => POLUT.flatMap(([a, b]) => (a === i ? [b] : b === i ? [a] : [])));
export const naapurit = (i: number): readonly number[] => VIERESSA[i] ?? [];
/** Pikajuoksulla pääsee kahden polun päähän. */
export const juoksumatkat = (i: number): number[] => [...new Set(naapurit(i).flatMap(naapurit))].filter((x) => x !== i && !naapurit(i).includes(x));

/** Näin monta tuntia karkurin pitää pysyä vapaana. */
export const TUNTEJA = 8;
/** Tämän tunnin jälkeen kaikki näkevät, missä karkuri juuri oli. Isossa joukossa on etsijöitä muutenkin tarpeeksi. */
export const VILAHTAA = 4;
const VILAHTAA_ENINTAAN = 4;
/** Montako paikkaa yksi etsijä saa katsoa tunnissa: yksin etsivä enemmän kuin iso joukko. */
export const katsottavia = (etsijoita: number): number => (etsijoita <= 1 ? 2 : 1);
/** Montako kertaa karkuri saa juosta: isoa joukkoa on vaikeampi paeta. */
export const juoksuja = (etsijoita: number): number => (etsijoita <= 2 ? 2 : etsijoita <= 4 ? 3 : 4);
const TAKAA_AJOJA_ENINTAAN = 6;
/** Takaa-ajoja: jokainen on karkurina yhtä monta kertaa, kunnes porukkaa on yli kuusi. */
export const takaaAjoja = (pelaajia: number): number => (pelaajia <= 2 ? 4 : Math.min(TAKAA_AJOJA_ENINTAAN, pelaajia));
export const TUNTIPISTEET = 10;
/** Löytäjälle, ja karkurille koko yöstä */
export const LOYTOPISTEET = 20;

export const KARKURI_SANOO = {
  piiloon: 'Karkuri valitsee nyt piilopaikan. Etsijät, laskekaa kymmeneen!',
  vilahti: 'Karkuri vilahti!',
  kiinni: 'Karkuri jäi kiinni!',
  vapaa: 'Karkuri pääsi pakoon!',
} as const;

interface KarkuriState {
  /** koirankopin nimikyltit: joka takaa-ajossa eri koira */
  koirat: string[];
  n: number;
  i: number;
  stage: 'start' | 'piilo' | 'etsinta' | 'tulos';
  karkuri: Uid;
  /** karkurin paikat tunneittain: ensimmäinen on piilopaikka */
  reitti: number[];
  /** pikajuoksuja jäljellä */
  juoksuja: number;
  /** viimeisimmän tunnin katsotut paikat: etsijä → paikat */
  katsotut: Record<Uid, number[]>;
  /** löydetyt jäljet: paikka → tunti, jolloin karkuri viimeksi oli siellä */
  jaljet: Record<number, number>;
  /** etsijöiden päätelmä botteja varten: todennäköisyys paikoittain */
  arvelu: number[];
  vilahti: number | null;
  loytaja: Uid | null;
}
const etsijat = (s: KarkuriState, ctx: RoundContext): Uid[] => osallistujat(ctx).filter((u) => u !== s.karkuri);
const tunti = (s: KarkuriState) => s.reitti.length - 1;

/** Etsijöiden päätelmä tunnin jälkeen: karkuri siirtyi, katsotuista paikoista häntä ei löytynyt. */
function paattele(arvelu: number[], ohi: number[], oli: number | null): number[] {
  const lahto = oli === null ? arvelu : KYLA.map((_, i) => (i === oli ? 1 : 0));
  const uusi = KYLA.map(() => 0);
  lahto.forEach((p, i) => { for (const x of naapurit(i)) uusi[x] += p / naapurit(i).length; });
  for (const x of ohi) uusi[x] = 0;
  const summa = uusi.reduce((a, b) => a + b, 0);
  return summa ? uusi.map((p) => p / summa) : KYLA.map(() => 1 / KYLA.length);
}

export const karkuri: GameMode<KarkuriState> = {
  id: 'karkuri',
  minPlayers: 2,
  leiri: { pool: 'koirat', take: () => 999, poimi: (kaikki) => kaikki.slice(0, TAKAA_AJOJA_ENINTAAN) },
  init: (ctx) => ({ koirat: ((ctx.questions.items ?? []) as { nimi: string }[]).map((x) => x.nimi), n: takaaAjoja(osallistujat(ctx).length), i: -1, stage: 'start', karkuri: '', reitti: [], juoksuja: 0, katsotut: {}, jaljet: {}, arvelu: [], vilahti: null, loytaja: null }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.n, karkuri: s.karkuri, tunti: Math.max(0, tunti(s)), tunteja: TUNTEJA, ...(s.koirat.length ? { koira: s.koirat[s.i % s.koirat.length] } : {}) });
    const paikalla = !!ctx.players[s.karkuri] && etsijat(s, ctx).length > 0;
    if (paikalla && (s.stage === 'piilo' || s.stage === 'etsinta')) {
      if (!s.loytaja && tunti(s) < TUNTEJA) {
        s.stage = 'etsinta';
        const jaljet = Object.entries(s.jaljet).map(([p, t]) => ({ p: Number(p), t }));
        const k = katsottavia(etsijat(s, ctx).length);
        return vaihe(
          'etsinta',
          { kind: 'l-karkuri-etsinta', ...base(), katsottavia: k, katsotut: s.katsotut, jaljet, vilahti: s.vilahti, ...(s.vilahti !== null ? { say: KARKURI_SANOO.vilahti } : {}) },
          { input: 'choice', audience: osallistujat(ctx), secrets: { [s.karkuri]: { paikka: s.reitti.at(-1), juoksuja: s.juoksuja } } },
        );
      }
      s.stage = 'tulos';
      return vaihe('tulos', { kind: 'l-karkuri-tulos', ...base(), loytaja: s.loytaja, reitti: s.reitti, say: s.loytaja ? KARKURI_SANOO.kiinni : KARKURI_SANOO.vapaa });
    }
    if (++s.i >= s.n || osallistujat(ctx).length < 2) return 'round-end';
    s.stage = 'piilo';
    s.karkuri = kierto(ctx, s.i) ?? osallistujat(ctx)[s.i % osallistujat(ctx).length];
    s.reitti = [];
    s.juoksuja = juoksuja(etsijat(s, ctx).length);
    s.katsotut = {};
    s.jaljet = {};
    s.arvelu = KYLA.map(() => 1 / KYLA.length);
    s.vilahti = null;
    s.loytaja = null;
    return vaihe('piilo', { kind: 'l-karkuri-piilo', ...base(), say: KARKURI_SANOO.piiloon }, { input: 'choice', audience: [s.karkuri] });
  },
  /** karkuri: paikan numero. Etsijä: luettelo paikoista. */
  validateInput(s, phase, raw, p, ctx) {
    if (phase.input !== 'choice') return hylkaa('no-input');
    const paikka = (x: unknown): x is number => isInt(x) && x >= 0 && x < KYLA.length;
    if (p.uid === s.karkuri) {
      if (!paikka(raw)) return hylkaa('invalid');
      const nyt = s.reitti.at(-1);
      return nyt === undefined || naapurit(nyt).includes(raw) || (s.juoksuja > 0 && juoksumatkat(nyt).includes(raw)) ? hyvaksy(raw) : hylkaa('invalid');
    }
    const k = katsottavia(etsijat(s, ctx).length);
    return Array.isArray(raw) && raw.length === k && raw.every(paikka) && new Set(raw).size === k ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'piilo') {
      const v = arvo(inputs, s.karkuri);
      s.reitti = [typeof v === 'number' ? v : ctx.rng.int(KYLA.length)];
      return { deltas: {} };
    }
    if (phase.name !== 'etsinta' || !ctx.players[s.karkuri]) return { deltas: {} };
    const ennen = s.reitti.at(-1)!;
    const v = arvo(inputs, s.karkuri);
    // nukkuva karkuri siirtyy sattumalta: paikalleen ei voi jäädä
    const nyt = typeof v === 'number' ? v : ctx.rng.pick(naapurit(ennen));
    if (!naapurit(ennen).includes(nyt)) s.juoksuja--;
    s.reitti.push(nyt);
    const uids = etsijat(s, ctx);
    s.katsotut = Object.fromEntries(uids.flatMap((u) => (Array.isArray(arvo(inputs, u)) ? [[u, arvo(inputs, u) as number[]]] : [])));
    s.loytaja = uids.find((u) => s.katsotut[u]?.includes(nyt)) ?? null;
    const katsottu = [...new Set(Object.values(s.katsotut).flat())];
    const t = tunti(s);
    let tuore: number | null = null;
    for (const p of katsottu) {
      const viimeksi = s.reitti.slice(0, -1).lastIndexOf(p);
      if (viimeksi >= 0) s.jaljet[p] = viimeksi;
      if (viimeksi === t - 1) tuore = p;
    }
    s.arvelu = paattele(s.arvelu, katsottu, tuore);
    s.vilahti = t === VILAHTAA && uids.length <= VILAHTAA_ENINTAAN && !s.loytaja ? nyt : null;
    if (s.vilahti !== null) {
      s.jaljet[nyt] = t;
      s.arvelu = KYLA.map((_, i) => (i === nyt ? 1 : 0));
    }
    if (!s.loytaja && t < TUNTEJA) return { deltas: {} };
    const vapaana = s.loytaja ? t - 1 : t;
    const deltas: Record<Uid, number> = { [s.karkuri]: vapaana * TUNTIPISTEET + (s.loytaja ? 0 : LOYTOPISTEET) };
    if (s.loytaja) {
      for (const u of uids) deltas[u] = (TUNTEJA - vapaana) * TUNTIPISTEET + (s.katsotut[u]?.includes(nyt) ? LOYTOPISTEET : 0);
      for (const u of uids) if (s.katsotut[u]?.includes(nyt)) teko(ctx, 'vainukoira', u);
    } else teko(ctx, 'karkulainen', s.karkuri);
    return { deltas };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.name === 'piilo') return u === s.karkuri ? ctx.rng.int(KYLA.length) : null;
    const nyt = s.reitti.at(-1);
    if (u === s.karkuri) {
      if (nyt === undefined) return ctx.rng.int(KYLA.length);
      // vilahduksen jälkeen on hyvä hetki juosta; muuten mennään sinne, mistä etsijät tuskin katsovat
      const kohteet = s.juoksuja > 0 && ctx.rng.next() < (s.vilahti !== null ? 0.8 : 0.35) ? juoksumatkat(nyt) : naapurit(nyt);
      const arvelu = paattele(s.arvelu, [], null);
      const jono = ctx.rng.shuffle(kohteet).sort((a, b) => arvelu[a] - arvelu[b]);
      return ctx.rng.next() < 0.5 ? jono[0] : ctx.rng.pick(jono);
    }
    const arvelu = paattele(s.arvelu, [], null);
    const k = katsottavia(etsijat(s, ctx).length);
    // etsijät eivät tuplaa toisiaan: jokainen saa oman osansa todennäköisimmistä paikoista
    const jono = KYLA.map((_, i) => i).map((i) => ({ i, p: arvelu[i] * (0.6 + ctx.rng.next() * 0.8) })).sort((a, b) => b.p - a.p).map((x) => x.i);
    const oma = etsijat(s, ctx).indexOf(u) * k;
    return Array.from({ length: k }, (_, j) => jono[(oma + j) % jono.length]);
  }),
};
