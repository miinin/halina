import { teko } from '../../muistot.ts';
import type { GameMode, RoundContext, Uid } from '../../types.ts';
import { isInt } from '../../util.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, lomittain, osallistujat, TAYSI, vaihe } from './yhteiset.ts';

/**
 * Lonkeroiden yö. Jokaisella on yksi kortti. Vuorolla nostetaan toinen ja pelataan jompikumpi, ja pelattu kortti tekee sen,
 * mitä siinä lukee. Viimeinen järjissään oleva voittaa kierroksen. Jos kortit loppuvat ensin, suurin kortti voittaa.
 */
export const LONKERO_KORTIT = [
  { n: 1, id: 'kultisti', nimi: 'Kultisti', pic: 'hoodie', teksti: 'Arvaa, mikä kortti toisella on. Jos osut, hän menettää järkensä.' },
  { n: 2, id: 'meedio', nimi: 'Meedio', pic: 'crystal-ball', teksti: 'Katso salaa toisen kortti.' },
  { n: 3, id: 'tutkija', nimi: 'Tutkija', pic: 'magnifying-glass', teksti: 'Vertaa korttiasi toisen korttiin. Pienemmän haltija menettää järkensä.' },
  { n: 4, id: 'suojamerkki', nimi: 'Suojamerkki', pic: 'sea-star', teksti: 'Kukaan ei voi valita sinua ennen seuraavaa vuoroasi.' },
  { n: 5, id: 'unennakija', nimi: 'Unennäkijä', pic: 'sleepy', teksti: 'Valitsemasi pelaaja heittää korttinsa pois ja nostaa uuden. Voit valita itsesi.' },
  { n: 6, id: 'muukalainen', nimi: 'Muukalainen', pic: 'domino-mask', teksti: 'Vaihda korttia toisen pelaajan kanssa.' },
  { n: 7, id: 'kirja', nimi: 'Kielletty kirja', pic: 'secret-book', teksti: 'Tämä on pakko pelata, jos toinen korttisi on 5 tai 6.' },
  { n: 8, id: 'cthulhu', nimi: 'Cthulhu', pic: 'giant-squid', teksti: 'Jos tämä lähtee kädestäsi pöytään, menetät järkesi.' },
] as const;
export const lonkeroKortti = (n: number) => LONKERO_KORTIT[n - 1];
/** Korttien määrät numeroittain: isommalle porukalle enemmän kortteja. */
export const lonkeroPakka = (pelaajia: number): number[] =>
  pelaajia <= 4 ? [5, 2, 2, 2, 2, 1, 1, 1] : pelaajia <= 6 ? [7, 3, 3, 3, 2, 2, 1, 1] : pelaajia <= 10 ? [11, 5, 4, 5, 4, 2, 2, 1] : [16, 7, 6, 7, 5, 3, 3, 1];
export const LONKERO_SELVISI = 30;
/** Kortit, joille valitaan kohde. Unennäkijän kohde voi olla myös pelaaja itse. */
export const LONKERO_KOHTEELLISET: readonly number[] = [1, 2, 3, 5, 6];
export const LONKERO_SANOO = {
  alku: 'Lonkerot heräävät. Pidä järkesi ja pelaa korttisi viisaasti!',
  putosi: 'Yksi menetti järkensä!',
  viimeinen: 'Vain yksi on enää järjissään!',
  korkein: 'Yö on ohi. Suurin kortti voittaa!',
} as const;

export interface LonkeroSiirto {
  /** pelattava kortti */
  k: number;
  kohde?: Uid;
  /** Kultistin arvaus 2–8 */
  arvaus?: number;
}
export type LonkeroTulos = 'osui' | 'ohi' | 'naki' | 'tasan' | 'voitti' | 'havisi' | 'suojassa' | 'vaihtoi' | 'nosti' | 'kirja' | 'sekosi' | 'eikohdetta';
export interface LonkeroViime extends LonkeroSiirto {
  uid: Uid;
  tulos: LonkeroTulos;
  /** järkensä menettänyt ja hänen korttinsa */
  putosi?: Uid;
  kortti?: number;
}
interface LonkeroState {
  n: number;
  i: number;
  stage: 'start' | 'vuoro' | 'tulos';
  jono: Uid[];
  pakka: number[];
  syrjassa: number;
  /** kahdestaan pelatessa kolme korttia on pois näkyvillä */
  nakyvat: number[];
  kadet: Record<Uid, number[]>;
  poydassa: { uid: Uid; k: number }[];
  suojassa: Uid[];
  ulkona: Uid[];
  /** kuka tietää kenenkin kortin */
  tieto: Record<Uid, { uid: Uid; k: number }[]>;
  vuoro: Uid;
  viime: LonkeroViime | null;
  voittajat: Uid[];
}

const jarjissaan = (s: LonkeroState, ctx: RoundContext) => s.jono.filter((u) => ctx.players[u] && s.kadet[u] && !s.ulkona.includes(u));
function seuraava(s: LonkeroState, ctx: RoundContext, uid: Uid): Uid {
  const i = s.jono.indexOf(uid);
  const mukana = jarjissaan(s, ctx);
  return [...s.jono.slice(i + 1), ...s.jono.slice(0, i + 1)].find((u) => mukana.includes(u)) ?? uid;
}
/** Kortit, jotka kädestä saa pelata: Kielletty kirja on pakko pelata, jos toinen on 5 tai 6. */
export const lonkeroSallitut = (kasi: readonly number[]): number[] => (kasi.includes(7) && kasi.some((k) => k === 5 || k === 6) ? [7] : [...new Set(kasi)]);
const kohteet = (s: LonkeroState, ctx: RoundContext, uid: Uid, k: number) =>
  LONKERO_KOHTEELLISET.includes(k) ? [...jarjissaan(s, ctx).filter((u) => u !== uid && !s.suojassa.includes(u)), ...(k === 5 ? [uid] : [])] : [];

/** Kortti lähtee kädestä: kukaan ei enää tiedä varmasti, mitä pelaajalle jäi, jos lähtenyt oli se, jonka he tiesivät. */
const unohda = (s: LonkeroState, uid: Uid, k?: number) => {
  for (const u of Object.keys(s.tieto)) s.tieto[u] = s.tieto[u].filter((x) => x.uid !== uid || (k !== undefined && x.k !== k));
};
const opi = (s: LonkeroState, kuka: Uid, kenesta: Uid) => {
  s.tieto[kuka] = [...(s.tieto[kuka] ?? []).filter((x) => x.uid !== kenesta), { uid: kenesta, k: s.kadet[kenesta][0] }];
};
function sekoa(s: LonkeroState, uid: Uid, viime: LonkeroViime) {
  const kasi = s.kadet[uid] ?? [];
  s.poydassa.push(...kasi.map((k) => ({ uid, k })));
  viime.putosi = uid;
  if (kasi.length) viime.kortti = kasi[0];
  s.kadet[uid] = [];
  s.ulkona.push(uid);
  unohda(s, uid);
}

/** Pelaa kortin. Siirto on jo tarkistettu. */
function pelaa(s: LonkeroState, ctx: RoundContext, uid: Uid, x: LonkeroSiirto) {
  const kasi = s.kadet[uid];
  kasi.splice(kasi.indexOf(x.k), 1);
  s.poydassa.push({ uid, k: x.k });
  unohda(s, uid, x.k);
  const v: LonkeroViime = (s.viime = { ...x, uid, tulos: 'eikohdetta' });
  const t = x.kohde;
  if (x.k === 4) {
    v.tulos = 'suojassa';
    s.suojassa.push(uid);
  } else if (x.k === 7) v.tulos = 'kirja';
  else if (x.k === 8) {
    v.tulos = 'sekosi';
    sekoa(s, uid, v);
    v.kortti = 8;
  } else if (!t) return;
  else if (x.k === 1) {
    v.tulos = s.kadet[t][0] === x.arvaus ? 'osui' : 'ohi';
    if (v.tulos === 'osui') {
      sekoa(s, t, v);
      teko(ctx, 'mielenlukija', uid);
    }
  } else if (x.k === 2) {
    v.tulos = 'naki';
    opi(s, uid, t);
  } else if (x.k === 3) {
    const [a, b] = [kasi[0], s.kadet[t][0]];
    v.tulos = a === b ? 'tasan' : a > b ? 'voitti' : 'havisi';
    if (a === b) {
      opi(s, uid, t);
      opi(s, t, uid);
    } else {
      // voittaja jää hävinneen tietoon, mutta hävinnyt näkee joka tapauksessa kaikki kortit
      sekoa(s, a > b ? t : uid, v);
    }
  } else if (x.k === 5) {
    v.tulos = 'nosti';
    const pois = s.kadet[t][0];
    v.kortti = pois;
    if (pois === 8) sekoa(s, t, v);
    else {
      s.poydassa.push({ uid: t, k: pois });
      unohda(s, t);
      // viimeinen nostaa syrjään pannun kortin
      const uusi = s.pakka.shift();
      s.kadet[t] = [uusi ?? s.syrjassa];
      if (!uusi) s.syrjassa = 0;
    }
  } else if (x.k === 6) {
    v.tulos = 'vaihtoi';
    [s.kadet[uid], s.kadet[t]] = [s.kadet[t], s.kadet[uid]];
    for (const u of Object.keys(s.tieto)) s.tieto[u] = s.tieto[u].map((y) => (y.uid === uid ? { ...y, uid: t } : y.uid === t ? { ...y, uid } : y)).filter((y) => y.uid !== u);
    opi(s, uid, t);
    opi(s, t, uid);
  }
}

/** Botin ja ohitetun pelaajan siirto: ei koskaan Cthulhua, ja tiedettyä korttia käytetään hyväksi. */
function bottisiirto(s: LonkeroState, ctx: RoundContext, uid: Uid): LonkeroSiirto {
  const kasi = s.kadet[uid];
  const tiedetyt = s.tieto[uid] ?? [];
  const ehdot = lonkeroSallitut(kasi).map((k): { x: LonkeroSiirto; arvo: number } => {
    const jaa = kasi[kasi.indexOf(k) === 0 ? 1 : 0] ?? 0;
    const kenelle = kohteet(s, ctx, uid, k);
    const muut = kenelle.filter((u) => u !== uid);
    const tuttu = tiedetyt.find((y) => muut.includes(y.uid) && (k === 1 ? y.k > 1 : k === 3 ? y.k < jaa : k === 5 ? y.k === 8 : false));
    const kohde = tuttu?.uid ?? (muut.length ? ctx.rng.pick(muut) : kenelle[0]);
    const nahdyt = [...s.poydassa.map((y) => y.k), ...s.nakyvat, ...kasi];
    const jaljella = lonkeroPakka(s.jono.length).flatMap((m, j) => (j ? Array<number>(Math.max(0, m - nahdyt.filter((y) => y === j + 1).length)).fill(j + 1) : []));
    return {
      x: { k, ...(kohde ? { kohde } : {}), ...(k === 1 && kohde ? { arvaus: tuttu?.k ?? (jaljella.length ? ctx.rng.pick(jaljella) : 8) } : {}) },
      arvo: (k === 8 ? -100 : 0) + (tuttu ? 20 : 0) + jaa + (k === 3 && jaa < 5 ? -4 : 0) + ctx.rng.next() * 2,
    };
  });
  return ehdot.reduce((a, b) => (b.arvo > a.arvo ? b : a)).x;
}

export const lonkero: GameMode<LonkeroState> = {
  id: 'lonkero',
  minPlayers: 2,
  viive: 250,
  init: (ctx) => {
    const istuu = lomittain(ctx);
    return { n: ctx.count, i: -1, stage: 'start', jono: [...istuu, ...osallistujat(ctx).filter((u) => !istuu.includes(u))], pakka: [], syrjassa: 0, nakyvat: [], kadet: {}, poydassa: [], suojassa: [], ulkona: [], tieto: {}, vuoro: '', viime: null, voittajat: [] };
  },
  nextPhase(s, ctx) {
    const base = () => ({
      index: s.i, total: s.n, jono: s.jono.filter((u) => ctx.players[u] && s.kadet[u]), ulkona: s.ulkona, suojassa: s.suojassa, poydassa: s.poydassa, nakyvat: s.nakyvat,
      pakassa: s.pakka.length, maarat: lonkeroPakka(s.jono.length), viime: s.viime,
    });
    const vuoroon = (say?: string) => {
      // suoja kestää oman seuraavan vuoron alkuun
      s.suojassa = s.suojassa.filter((u) => u !== s.vuoro);
      if (s.kadet[s.vuoro].length < 2) s.kadet[s.vuoro].push(s.pakka.shift()!);
      const mukana = jarjissaan(s, ctx);
      const secrets = Object.fromEntries(osallistujat(ctx).filter((u) => s.kadet[u]).map((u) => [u, mukana.includes(u) ? { kasi: s.kadet[u], tieto: s.tieto[u] ?? [] } : { kaikki: Object.fromEntries(mukana.map((x) => [x, s.kadet[x]])) }]));
      return vaihe('vuoro', { kind: 'l-lonkero-vuoro', ...base(), vuoro: s.vuoro, ...(say ? { say } : s.viime?.putosi ? { say: LONKERO_SANOO.putosi } : {}) }, { input: 'choice', audience: [s.vuoro], secrets });
    };
    if (s.stage === 'vuoro') {
      const mukana = jarjissaan(s, ctx);
      if (mukana.length > 1 && (s.pakka.length || s.kadet[s.vuoro]?.length > 1)) {
        if (!mukana.includes(s.vuoro)) s.vuoro = seuraava(s, ctx, s.vuoro);
        return vuoroon();
      }
      s.stage = 'tulos';
      if (!s.voittajat.length) s.voittajat = mukana;
      return vaihe('tulos', { kind: 'l-lonkero-tulos', ...base(), kadet: s.kadet, syrjassa: s.syrjassa, voittajat: s.voittajat, syy: mukana.length > 1 ? 'korkein' : 'viimeinen', say: mukana.length > 1 ? LONKERO_SANOO.korkein : LONKERO_SANOO.viimeinen });
    }
    s.jono = [...s.jono.filter((u) => ctx.players[u]), ...osallistujat(ctx).filter((u) => !s.jono.includes(u))];
    if (++s.i >= s.n || s.jono.length < 2) return 'round-end';
    const pakka = ctx.rng.shuffle(lonkeroPakka(s.jono.length).flatMap((n, i) => Array<number>(n).fill(i + 1)));
    s.syrjassa = pakka.shift()!;
    s.nakyvat = s.jono.length === 2 ? pakka.splice(0, 3) : [];
    s.kadet = Object.fromEntries(s.jono.map((u) => [u, [pakka.shift()!]]));
    s.pakka = pakka;
    // edellisen kierroksen voittaja aloittaa
    s.vuoro = s.voittajat.find((u) => s.jono.includes(u)) ?? ctx.rng.pick(s.jono);
    Object.assign(s, { poydassa: [], suojassa: [], ulkona: [], tieto: {}, viime: null, voittajat: [], stage: 'vuoro' });
    return vuoroon(LONKERO_SANOO.alku);
  },
  validateInput(s, phase, raw, p, ctx) {
    const x = raw as Partial<LonkeroSiirto> | null;
    if (phase.input !== 'choice') return hylkaa('no-input');
    if (!x || typeof x !== 'object' || !isInt(x.k) || !lonkeroSallitut(s.kadet[p.uid] ?? []).includes(x.k)) return hylkaa('invalid');
    const sallitut = kohteet(s, ctx, p.uid, x.k);
    // kun kaikki muut ovat suojassa, kortti pelataan ilman kohdetta
    if (!sallitut.length) return hyvaksy({ k: x.k });
    if (!x.kohde || !sallitut.includes(x.kohde)) return hylkaa('invalid');
    if (x.k !== 1) return hyvaksy({ k: x.k, kohde: x.kohde });
    return isInt(x.arvaus) && x.arvaus >= 2 && x.arvaus <= 8 ? hyvaksy({ k: x.k, kohde: x.kohde, arvaus: x.arvaus }) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name !== 'vuoro') return { deltas: {} };
    const uid = s.vuoro;
    if (ctx.players[uid]) pelaa(s, ctx, uid, (arvo(inputs, uid) as LonkeroSiirto | undefined) ?? bottisiirto(s, ctx, uid));
    else {
      // vuorossa ollut lähti pelistä: kortit pois
      s.kadet[uid] = [];
      s.ulkona.push(uid);
      s.viime = null;
      unohda(s, uid);
    }
    s.vuoro = seuraava(s, ctx, uid);
    const mukana = jarjissaan(s, ctx);
    if (mukana.length > 1 && s.pakka.length) return { deltas: {} };
    const suurin = Math.max(0, ...mukana.map((u) => s.kadet[u][0]));
    s.voittajat = mukana.filter((u) => s.kadet[u][0] === suurin);
    return { deltas: Object.fromEntries(mukana.map((u) => [u, s.voittajat.includes(u) ? TAYSI : LONKERO_SELVISI])) };
  },
  answerKey: bottiavain((s, _p, u, ctx) => (u === s.vuoro && s.kadet[u]?.length > 1 ? bottisiirto(s, ctx, u) : null)),
};
