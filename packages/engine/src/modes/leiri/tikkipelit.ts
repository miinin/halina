import type { GameMode, PhaseSpec, Rng, RoundContext, Uid } from '../../types.ts';
import { createRng } from '../../util.ts';
import { arvo as syote, hylkaa, hyvaksy, osallistujat, vaihe } from './yhteiset.ts';
import {
  arvoSyvat, maa, numero, pakka, sallitut, tehtavienTila, tikinVoittaja, VALTTI, vihjeeksi,
  type Lyonti, type Tehtava, type Tikki, type Vihjemerkki,
} from './tikkitehtavat.ts';

/**
 * Kuutamokeikka ja Syvissä vesissä: tikkipelejä, joissa kaikki ovat samalla puolella. Jokainen ottaa tehtäviä ja koko
 * porukka yrittää saada ne onnistumaan. Korteista ei saa puhua, mutta jokainen saa kerran matkassa näyttää yhden korttinsa.
 * Kuutamokeikassa tehtävä on aina tietty kortti, Syvissä vesissä ehdot vaihtelevat.
 */
export type TikkiPeli = 'kuutamo' | 'syvyys';
/** Pöytään mahtuu seitsemän. Isommassa porukassa vuorot kiertävät matkasta toiseen. */
export const TIKKIPOYTA = 7;
export const TIKKI_MS = 2600;

/** hiljaa = ei vihjeitä, ratina = kortin näkee, mutta ei sitä, onko se suurin vai pienin, luku = vihjeet vasta siitä tikistä alkaen */
export type Radio = 'hiljaa' | 'ratina' | number;
export interface Matka {
  nimi: string;
  /** luetaan ääneen */
  tarina: string;
  /** Kuutamokeikka: tehtävien määrä. Syvissä vesissä: vaikeuksien summa. */
  n: number;
  /** monentenako ensimmäiset tehtävät täytetään; 0 = viimeisenä */
  jarjestys?: number[];
  radio?: Radio;
}

export const KUUTAMON_MATKAT: Matka[] = [
  { nimi: 'Lähtölaskenta', tarina: 'Savusaunasta tuli raketti. Yksi tehtävä riittää, että se irtoaa pihasta.', n: 1 },
  { nimi: 'Kuusten yli', tarina: 'Raketti nousee kuusten yli. Nyt hoidetaan kaksi asiaa yhtä aikaa.', n: 2 },
  { nimi: 'Kaksi nappia', tarina: 'Ohjaamossa on kaksi nappia ja niitä on painettava oikeassa järjestyksessä.', n: 2, jarjestys: [1, 2] },
  { nimi: 'Pilvien läpi', tarina: 'Pilvien yläpuolella kaikilla on kädet täynnä työtä.', n: 3 },
  { nimi: 'Radio rätisee', tarina: 'Radio rätisee. Kortin voi yhä näyttää, mutta sen merkitys jää arvattavaksi.', n: 2, radio: 'ratina' },
  { nimi: 'Karannut satelliitti', tarina: 'Vanha satelliitti on tiellä. Yksi tehtävä on jätettävä viimeiseksi.', n: 3, jarjestys: [0] },
  { nimi: 'Avaruuskävely', tarina: 'Joku unohti löylykauhan raketin ulkopuolelle. Se haetaan tarkassa järjestyksessä.', n: 3, jarjestys: [1, 2] },
  { nimi: 'Kuun pimeä puoli', tarina: 'Kuun pimeällä puolella radio vaikenee ja palaa vasta kolmannessa tikissä.', n: 3, radio: 3 },
  { nimi: 'Kierros kuun ympäri', tarina: 'Ennen laskeutumista on vielä paljon tehtävää.', n: 4 },
  { nimi: 'Laskeutuminen', tarina: 'Laskutelineet ensin ja moottori viimeisenä. Älkää sotkeko järjestystä!', n: 4, jarjestys: [1, 0] },
  { nimi: 'Ensimmäinen askel', tarina: 'Kuussa kävellään varovasti, askel kerrallaan.', n: 4, jarjestys: [1, 2, 3] },
  { nimi: 'Kadonneet eväät', tarina: 'Eväät ovat hukassa ja radio rätisee nälästä.', n: 4, radio: 'ratina' },
  { nimi: 'Kotimatka', tarina: 'Maa näkyy jo ikkunasta, mutta työt eivät lopu.', n: 5 },
  { nimi: 'Ilmakehään', tarina: 'Raketti kuumenee kuin kiuas. Kaksi ensimmäistä tehtävää on hoidettava järjestyksessä.', n: 5, jarjestys: [1, 2] },
  { nimi: 'Kotirantaan', tarina: 'Radio on hiljaa ja järvi lähestyy. Viekää raketti kotirantaan ilman vihjeitä!', n: 5, jarjestys: [0], radio: 'hiljaa' },
];
export const SYVYYDEN_MATKAT: Matka[] = [
  { nimi: 'Laiturin alla', tarina: 'Kotijärven pohjassa on vanha kirkonkello. Ensin harjoitellaan laiturin alla.', n: 1 },
  { nimi: 'Lumpeiden juurilla', tarina: 'Lumpeiden juurilla vesi on vielä lämmintä ja tehtävät helppoja.', n: 2 },
  { nimi: 'Hauen kotona', tarina: 'Hauki ei pidä vieraista. Hoitakaa asianne nopeasti!', n: 3 },
  { nimi: 'Kadonnut uistin', tarina: 'Ukin paras uistin kiiltää mudassa. Se otetaan mukaan.', n: 4 },
  { nimi: 'Samea vesi', tarina: 'Vesi samenee. Kortin voi yhä näyttää, mutta sen merkitys jää arvattavaksi.', n: 3, radio: 'ratina' },
  { nimi: 'Uponnut soutuvene', tarina: 'Pohjassa makaa soutuvene täynnä kalaverkkoja. Siitä pitää päästä ohi.', n: 5 },
  { nimi: 'Kylmä virta', tarina: 'Kylmä virta vie mukanaan. Pysykää yhdessä!', n: 6 },
  { nimi: 'Pimeä syvänne', tarina: 'Syvänteessä radio vaikenee ja palaa vasta kolmannessa tikissä.', n: 5, radio: 3 },
  { nimi: 'Norpan reitti', tarina: 'Norppa näyttää tietä, mutta se ei odota ketään.', n: 7 },
  { nimi: 'Vanha hylky', tarina: 'Hylyn ruumassa on ahdasta ja tehtäviä riittää kaikille.', n: 8 },
  { nimi: 'Ruosteinen ankkuri', tarina: 'Ankkuri on juuttunut pohjaan ja radio rätisee.', n: 7, radio: 'ratina' },
  { nimi: 'Kirkonkello', tarina: 'Siinä se on! Kello on painavampi kuin kukaan osasi arvata.', n: 9 },
  { nimi: 'Nosto alkaa', tarina: 'Köydet kiristyvät. Nyt jokaisen on onnistuttava.', n: 10 },
  { nimi: 'Myrsky pinnalla', tarina: 'Pinnalla myrskyää ja radio on hiljaa.', n: 8, radio: 'hiljaa' },
  { nimi: 'Takaisin laiturille', tarina: 'Kello soi jo melkein. Viekää se laiturille asti!', n: 12 },
];
export const TIKKIMATKAT: Record<TikkiPeli, Matka[]> = { kuutamo: KUUTAMON_MATKAT, syvyys: SYVYYDEN_MATKAT };
/** Viimeisen matkan jälkeen jatketaan samalla vaikeudella: aina uusi jako. */
export const matkaOf = (p: TikkiPeli, taso: number): Matka => TIKKIMATKAT[p][Math.min(taso, TIKKIMATKAT[p].length) - 1];

export const TIKKI_SANOO = {
  jatko: 'Jatketaanko siitä, mihin viimeksi jäätiin?',
  valinta: 'Kapteeni valitsee ensimmäisenä. Tehtävistä saa puhua, mutta korteista ei!',
  onnistui: 'Hienoa! Kaikki tehtävät onnistuivat.',
  epaonnistui: 'Voi ei, yksi tehtävä meni pieleen. Yritetään uudestaan!',
} as const;

export interface Kadesta {
  kortti: string;
  merkki: Vihjemerkki;
}
interface TikkiState {
  peli: TikkiPeli;
  stage: 'start' | 'jatko' | 'jaa' | 'valinta' | 'valmis' | 'peli' | 'tikki' | 'tulos' | 'loppu';
  /** monesko yritys menossa (0-pohjainen) ja montako niitä on */
  i: number;
  maara: number;
  taso: number;
  /** taso, jolta voidaan jatkaa; 1 = ei kysytä */
  jatkotaso: number;
  onnistui: number;
  /** saman matkan epäonnistumiset: jokaisesta saa yhden lisävihjeen */
  uusintoja: number;
  istuvat: Uid[];
  istuttu: Record<Uid, number>;
  kapteeni: Uid;
  kadet: Record<Uid, string[]>;
  tehtavat: Tehtava[];
  poyta: Lyonti[];
  tikit: Tikki[];
  tikkeja: number;
  vuoro: Uid;
  /** tehtävien valinnan ensimmäisellä kierroksella ohittaneet */
  ohittaneet: number;
  valittu: number;
  /** näytetyt kortit, jotka ovat vielä kädessä, ja jäljellä olevat vihjeet */
  vihjeet: Record<Uid, Kadesta[]>;
  vihjeita: Record<Uid, number>;
  lapi: boolean;
}

const seuraava = (s: TikkiState, uid: Uid): Uid => s.istuvat[(s.istuvat.indexOf(uid) + 1) % s.istuvat.length];
const tilanne = (s: TikkiState) => ({ tikit: s.tikit, jaljella: s.tikkeja - s.tikit.length, kapteeni: s.kapteeni, uids: s.istuvat });
const vapaat = (s: TikkiState) => s.tehtavat.filter((x) => !x.uid);

/** Voiko pelaaja ottaa tehtävän. Kapteeni ei voi kilpailla itsensä kanssa. */
const sopii = (s: TikkiState, x: Tehtava, uid: Uid): boolean => !x.uid && !(x.ehto.t === 'kapteeni' && uid === s.kapteeni);
/** Syvissä vesissä ensimmäisellä kierroksella saa ohittaa, jos tehtäviä jää vielä muille otettavaksi. */
function saaOhittaa(s: TikkiState): boolean {
  if (!vapaat(s).some((x) => sopii(s, x, s.vuoro))) return true;
  return s.peli === 'syvyys' && s.valittu + s.ohittaneet < s.istuvat.length && vapaat(s).length <= s.istuvat.length - 1 - s.valittu - s.ohittaneet;
}

/** Ovatko vihjeet auki ennen seuraavaa tikkiä. */
function radioAuki(s: TikkiState): boolean {
  const r = matkaOf(s.peli, s.taso).radio;
  return r !== 'hiljaa' && !(typeof r === 'number' && s.tikit.length + 1 < r);
}
const vihjeetSalli = (s: TikkiState, uid: Uid): Kadesta[] =>
  (s.stage === 'valmis' || s.stage === 'peli') && !s.poyta.length && radioAuki(s) && s.vihjeita[uid] > 0 && s.kadet[uid]
    ? vihjeeksi(s.kadet[uid]).filter((x) => !s.vihjeet[uid].some((y) => y.kortti === x.kortti))
    : [];

function jaa(s: TikkiState, ctx: RoundContext) {
  // isossa porukassa pöytään pääsevät ne, jotka ovat pelanneet vähiten
  const kaikki = osallistujat(ctx);
  const valitut = kaikki.length <= TIKKIPOYTA ? kaikki : [...kaikki].sort((a, b) => (s.istuttu[a] ?? 0) - (s.istuttu[b] ?? 0)).slice(0, TIKKIPOYTA);
  s.istuvat = kaikki.filter((u) => valitut.includes(u));
  for (const u of s.istuvat) s.istuttu[u] = (s.istuttu[u] ?? 0) + 1;
  const n = s.istuvat.length;
  const p = ctx.rng.shuffle(pakka(n));
  s.tikkeja = Math.floor(p.length / n);
  s.kadet = Object.fromEntries(s.istuvat.map((u) => [u, [] as string[]]));
  p.forEach((k, i) => s.kadet[s.istuvat[i % n]].push(k));
  // kädet maittain ja suurin viimeisenä, valtit lopussa
  const jarjestys = (k: string) => 'spkvhx'.indexOf(maa(k)) * 10 + numero(k);
  for (const u of s.istuvat) s.kadet[u].sort((a, b) => jarjestys(a) - jarjestys(b));
  const suurin = p.filter((k) => maa(k) === VALTTI).sort((a, b) => numero(b) - numero(a))[0];
  s.kapteeni = s.istuvat.find((u) => s.kadet[u].includes(suurin))!;
  const m = matkaOf(s.peli, s.taso);
  // isolla porukalla tikkejä on vain seitsemän tai kahdeksan: pitkiltä matkoilta jää yksi tehtävä pois
  const maara = n > 5 && m.n > 3 ? m.n - 1 : m.n;
  s.tehtavat = s.peli === 'syvyys'
    ? arvoSyvat(ctx.rng, n, maara)
    : ctx.rng.shuffle(pakka(n).filter((k) => maa(k) !== VALTTI)).slice(0, maara).map((k, i) => ({ id: k, ehto: { t: 'kortit', kortit: [k] }, tila: 'auki', ...(m.jarjestys?.[i] !== undefined ? { jarjestys: m.jarjestys[i] } : {}) }));
  Object.assign(s, { poyta: [], tikit: [], vuoro: s.kapteeni, ohittaneet: 0, valittu: 0, lapi: false });
  s.vihjeet = Object.fromEntries(s.istuvat.map((u) => [u, []]));
  s.vihjeita = Object.fromEntries(s.istuvat.map((u) => [u, 1 + Math.min(2, s.uusintoja)]));
}

/** Näyttää kortin kädestä. Näytettyä korttia saa pelata tavallisesti. */
function vihjaa(s: TikkiState, uid: Uid, kortti: string) {
  const v = vihjeetSalli(s, uid).find((x) => x.kortti === kortti);
  if (!v) return;
  s.vihjeet[uid].push(v);
  s.vihjeita[uid]--;
}

function lyo(s: TikkiState, uid: Uid, kortti: string) {
  s.kadet[uid] = s.kadet[uid].filter((k) => k !== kortti);
  s.vihjeet[uid] = s.vihjeet[uid].filter((x) => x.kortti !== kortti);
  s.poyta.push({ uid, kortti });
  s.vuoro = seuraava(s, uid);
}

// ---------- botti ----------

/** Pelaa jaon loppuun nopeasti: tehtäväkortit yritetään ohjata oikealle pelaajalle, muuten pelataan umpimähkään. */
function loppuunArvaten(s: TikkiState, rng: Rng, uid: Uid, kortti: string): number {
  const kadet: Record<Uid, string[]> = {};
  for (const u of s.istuvat) kadet[u] = [...s.kadet[u]];
  const halutut = new Map(s.tehtavat.flatMap((x) => (x.uid && x.ehto.t === 'kortit' ? x.ehto.kortit.map((k) => [k, x.uid!] as const) : [])));
  const tikit = [...s.tikit];
  let poyta = [...s.poyta];
  let vuoro = uid;
  let eka: string | null = kortti;
  const n = s.istuvat.length;
  while (tikit.length < s.tikkeja) {
    while (poyta.length < n) {
      const voi = sallitut(kadet[vuoro], poyta);
      let k = eka ?? voi[0];
      if (!eka && voi.length > 1) {
        const saaja = poyta.map((x) => halutut.get(x.kortti)).find(Boolean);
        if (saaja) {
          const jarj = [...voi].sort((a, b) => (maa(a) === VALTTI ? 20 : 0) + numero(a) - (maa(b) === VALTTI ? 20 : 0) - numero(b));
          k = saaja === vuoro ? jarj[jarj.length - 1] : jarj[0];
        } else k = voi[rng.int(voi.length)];
      }
      eka = null;
      const i = kadet[vuoro].indexOf(k);
      kadet[vuoro].splice(i, 1);
      poyta.push({ uid: vuoro, kortti: k });
      vuoro = s.istuvat[(s.istuvat.indexOf(vuoro) + 1) % n];
    }
    const voittaja = tikinVoittaja(poyta);
    tikit.push({ kortit: poyta, voittaja });
    poyta = [];
    vuoro = voittaja;
  }
  const t = tehtavienTila(s.tehtavat, { ...tilanne(s), tikit, jaljella: 0 });
  const ok = t.filter((x) => x === 'tehty').length;
  return ok / t.length + (ok === t.length ? 1.5 : 0);
}

/** Botti kokeilee jokaista sallittua korttia muutamalla arvotulla lopulla ja lyö parhaan. Se näkee kaikkien kortit, joten siitä on apua. */
function botinKortti(s: TikkiState, rng: Rng, uid: Uid, kokeita = 6): string {
  const voi = sallitut(s.kadet[uid], s.poyta);
  if (voi.length < 2) return voi[0];
  let paras = voi[0];
  let eniten = -1;
  for (const k of voi) {
    let p = 0;
    for (let i = 0; i < kokeita; i++) p += loppuunArvaten(s, rng, uid, k);
    if (p > eniten) [paras, eniten] = [k, p];
  }
  return paras;
}
function botinTehtava(s: TikkiState, rng: Rng, uid: Uid): string {
  const voi = vapaat(s).filter((x) => sopii(s, x, uid));
  if (!voi.length) return 'ohi';
  const kasi = s.kadet[uid];
  /** kuinka luontevasti tehtävä sopii käteen */
  const sopivuus = (x: Tehtava): number => {
    const vahvat = kasi.filter((k) => maa(k) === VALTTI || numero(k) >= 8).length;
    if (x.ehto.t === 'kortit') return x.ehto.kortit.reduce((a, k) => a + (kasi.some((y) => maa(y) === maa(k) && numero(y) >= Math.max(numero(k), 7)) ? 3 : 0) + (kasi.includes(k) ? 1 : 0), vahvat / 4);
    if (x.ehto.t === 'eimaata') return 6 - kasi.filter((k) => (x.ehto as { maat: string[] }).maat.includes(maa(k))).length - vahvat / 3;
    if (['einumeroa', 'vahiten', 'vainvika'].includes(x.ehto.t) || (x.ehto.t === 'tasan' && x.ehto.n < 2) || (x.ehto.t === 'kapteeni' && x.ehto.suhde === 'vahemman')) return 5 - vahvat;
    return vahvat;
  };
  const paras = voi.map((x) => ({ id: x.id, p: sopivuus(x) + rng.next() * 0.5 })).sort((a, b) => b.p - a.p)[0];
  return saaOhittaa(s) && paras.p < 1 ? 'ohi' : paras.id;
}

/** Testien ja mittausten apu: botin kortti halutulla tarkkuudella. */
export const tikkibotti = (s: unknown, rng: Rng, kokeita: number): string => botinKortti(s as TikkiState, rng, (s as TikkiState).vuoro, kokeita);

// ---------- peli ----------

function tikkipeli(peli: TikkiPeli): GameMode<TikkiState> {
  const k = (nimi: string) => `l-tikki-${nimi}`;
  return {
    id: peli,
    minPlayers: 3,
    // kortit tulevat pöytään ripeästi peräkkäin
    viive: 200,
    init: (ctx) => ({
      peli, stage: 'start', i: 0, maara: Math.max(1, ctx.count), taso: 1, jatkotaso: Math.max(1, ctx.stats.tasot?.[peli] ?? 1), onnistui: 0, uusintoja: 0, istuvat: [], istuttu: {}, kapteeni: '', kadet: {}, tehtavat: [],
      poyta: [], tikit: [], tikkeja: 0, vuoro: '', ohittaneet: 0, valittu: 0, vihjeet: {}, vihjeita: {}, lapi: false,
    }),
    nextPhase(s, ctx) {
      const base = () => {
        const m = matkaOf(s.peli, s.taso);
        return {
          peli, taso: s.taso, nimi: m.nimi, i: s.i, maara: s.maara, onnistui: s.onnistui, radio: m.radio ?? null, uusinta: s.uusintoja > 0, istuvat: s.istuvat, kapteeni: s.kapteeni, tehtavat: s.tehtavat, poyta: s.poyta, vuoro: s.vuoro,
          tikki: s.tikit.length, tikkeja: s.tikkeja, omat: Object.fromEntries(s.istuvat.map((u) => [u, s.tikit.filter((x) => x.voittaja === u).length])), kortteja: Object.fromEntries(s.istuvat.map((u) => [u, s.kadet[u].length])),
          // rätisevä radio vie vain kortin: merkitys ei saa kulkea mukana edes piilossa
          vihjeet: m.radio === 'ratina' ? Object.fromEntries(s.istuvat.map((u) => [u, s.vihjeet[u].map((x) => ({ kortti: x.kortti, merkki: null }))])) : s.vihjeet, vihjeita: s.vihjeita, radioAuki: radioAuki(s),
        };
      };
      const kasiksi = () => Object.fromEntries(s.istuvat.map((u) => [u, { kortit: s.kadet[u], sallitut: s.stage === 'peli' && u === s.vuoro ? sallitut(s.kadet[u], s.poyta) : [], vihjeeksi: vihjeetSalli(s, u) }]));
      const uids = osallistujat(ctx);
      if (s.stage === 'loppu' || uids.length < 3) return 'round-end';
      if (s.stage === 'start' && s.jatkotaso > 1) {
        s.stage = 'jatko';
        return vaihe('jatko', { kind: k('jatko'), peli, taso: s.jatkotaso, nimi: matkaOf(peli, s.jatkotaso).nimi, say: TIKKI_SANOO.jatko }, { input: 'choice' });
      }
      // joku lähti kesken matkan: kortteja puuttuu, joten sama matka jaetaan uudestaan
      const kesken = ['valinta', 'valmis', 'peli', 'tikki', 'jaa'].includes(s.stage);
      if (kesken && s.istuvat.some((u) => !ctx.players[u])) s.stage = 'start';
      if (s.stage === 'start' || s.stage === 'jatko' || s.stage === 'tulos') {
        if (s.i >= s.maara) {
          s.stage = 'loppu';
          return vaihe('loppu', { kind: k('loppu'), peli, onnistui: s.onnistui, maara: s.maara, taso: s.taso, nimi: matkaOf(peli, s.taso).nimi, matkoja: TIKKIMATKAT[peli].length });
        }
        jaa(s, ctx);
        s.stage = 'jaa';
        return vaihe('matka', { kind: k('matka'), ...base(), tarina: matkaOf(peli, s.taso).tarina, say: matkaOf(peli, s.taso).tarina }, { secrets: kasiksi() });
      }
      if ((s.stage === 'jaa' || s.stage === 'valinta') && vapaat(s).length) {
        const eka = s.stage === 'jaa';
        s.stage = 'valinta';
        return vaihe('valinta', { kind: k('valinta'), ...base(), ohi: saaOhittaa(s), ...(eka && s.i === 0 ? { say: TIKKI_SANOO.valinta } : {}) }, { input: 'choice', audience: [s.vuoro], secrets: kasiksi() });
      }
      if (s.stage === 'valinta') {
        s.stage = 'valmis';
        s.vuoro = s.kapteeni;
        return vaihe('valmis', { kind: k('valmis'), ...base() }, { input: 'choice', audience: s.istuvat, secrets: kasiksi() });
      }
      if (s.stage === 'peli' && s.poyta.length === s.istuvat.length) {
        const voittaja = tikinVoittaja(s.poyta);
        const ennen = s.tehtavat.map((x) => x.tila);
        s.tikit.push({ kortit: s.poyta, voittaja });
        s.tehtavat.forEach((x, i, t) => (x.tila = tehtavienTila(t, tilanne(s))[i]));
        s.stage = 'tikki';
        const poyta = s.poyta;
        s.poyta = [];
        s.vuoro = voittaja;
        const muuttui = s.tehtavat.filter((x, i) => x.tila !== ennen[i]).map((x) => x.id);
        return vaihe('tikki', { kind: k('ohi'), ...base(), poyta, voittaja, muuttui }, { ms: muuttui.length ? TIKKI_MS + 900 : TIKKI_MS, secrets: kasiksi() });
      }
      if (s.stage === 'tikki' && (s.tehtavat.some((x) => x.tila === 'pieleen') || s.tehtavat.every((x) => x.tila === 'tehty'))) {
        s.stage = 'tulos';
        s.lapi = s.tehtavat.every((x) => x.tila === 'tehty');
        const nakyma = { kind: k('tulos'), ...base(), lapi: s.lapi, viimeinen: s.i === s.maara - 1, say: s.lapi ? TIKKI_SANOO.onnistui : s.i === s.maara - 1 ? undefined : TIKKI_SANOO.epaonnistui };
        if (!nakyma.say) delete nakyma.say;
        s.i++;
        if (s.lapi) {
          s.onnistui++;
          s.taso++;
          s.uusintoja = 0;
        } else s.uusintoja++;
        nakyma.onnistui = s.onnistui;
        (ctx.stats.tasot ??= {})[peli] = Math.min(s.taso, TIKKIMATKAT[peli].length);
        return vaihe('tulos', nakyma);
      }
      s.stage = 'peli';
      // ennen tikin ensimmäistä korttia kuka tahansa saa vihjata
      const vihjaajat = s.istuvat.filter((u) => u !== s.vuoro && vihjeetSalli(s, u).length);
      return vaihe('peli', { kind: k('peli'), ...base(), edellinen: s.tikit.at(-1) ?? null }, { input: 'choice', audience: [s.vuoro, ...vihjaajat], secrets: kasiksi() });
    },
    /** jatko: true/false. Valinta: tehtävän tunnus tai 'ohi'. Muuten kortti, '?kortti' eli vihje tai 'valmis'. */
    validateInput(s, phase, raw, p) {
      if (phase.input !== 'choice') return hylkaa('no-input');
      if (phase.name === 'jatko') return typeof raw === 'boolean' ? hyvaksy(raw) : hylkaa('invalid');
      if (phase.name === 'valinta') return (raw === 'ohi' ? saaOhittaa(s) : s.tehtavat.some((x) => x.id === raw && sopii(s, x, p.uid))) ? hyvaksy(raw) : hylkaa('invalid');
      if (phase.name === 'valmis' && raw === 'valmis') return hyvaksy(raw);
      if (typeof raw !== 'string') return hylkaa('invalid');
      // ei vihjettä tällä kertaa
      if (phase.name === 'peli' && raw === 'ei' && p.uid !== s.vuoro) return hyvaksy(raw);
      if (raw[0] === '?') return vihjeetSalli(s, p.uid).some((x) => x.kortti === raw.slice(1)) ? hyvaksy(raw) : hylkaa('invalid');
      return phase.name === 'peli' && p.uid === s.vuoro && sallitut(s.kadet[p.uid], s.poyta).includes(raw) ? hyvaksy(raw) : hylkaa('invalid');
    },
    ratkaisee: (_s, phase, v) => phase.name === 'peli' && v !== 'ei',
    riittaa: (_s, phase, v, odotetut) => phase.name === 'jatko' && odotetut.length > 0 && [true, false].some((x) => Object.values(v).filter((y) => y === x).length > odotetut.length / 2),
    resolve(s, phase, inputs, ctx) {
      if (phase.name === 'jatko') {
        const v = Object.values(inputs).map((x) => x.value);
        // tasan menevä äänestys jatkaa matkaa
        if (v.filter((x) => x === false).length <= v.length / 2) s.taso = s.jatkotaso;
        return { deltas: {} };
      }
      if (phase.name === 'valinta') {
        const v = (syote(inputs, s.vuoro) as string | undefined) ?? botinTehtava(s, ctx.rng, s.vuoro);
        const x = s.tehtavat.find((y) => y.id === v);
        if (x) {
          x.uid = s.vuoro;
          s.valittu++;
        } else s.ohittaneet++;
        s.vuoro = seuraava(s, s.vuoro);
        return { deltas: {} };
      }
      if (phase.name !== 'valmis' && phase.name !== 'peli') return { deltas: {} };
      const vihjeet = Object.entries(inputs).filter(([, x]) => typeof x.value === 'string' && x.value[0] === '?');
      for (const [u, x] of vihjeet) vihjaa(s, u, (x.value as string).slice(1));
      if (phase.name === 'valmis') return { deltas: {} };
      const kortti = syote(inputs, s.vuoro);
      if (typeof kortti === 'string' && kortti[0] !== '?') lyo(s, s.vuoro, kortti);
      // vetäjä ohitti nukkuvan puhelimen: sen puolesta lyödään järkevä kortti
      else if (!vihjeet.length) lyo(s, s.vuoro, botinKortti(s, ctx.rng, s.vuoro));
      return { deltas: {} };
    },
    yhteistulos: (s) => ({ n: s.onnistui, max: s.maara }),
    answerKey(s, phase: PhaseSpec, ctx) {
      if (phase.input !== 'choice') return null;
      const uids = Object.keys(ctx.players);
      if (phase.name === 'jatko') return { bots: Object.fromEntries(uids.map((u) => [u, true])) };
      if (phase.name === 'valinta') return { bots: { [s.vuoro]: botinTehtava(s, ctx.rng, s.vuoro) } };
      if (phase.name === 'valmis') return { bots: Object.fromEntries(s.istuvat.map((u) => {
        // botti vihjaa heti alussa, jos sillä on kerrottavaa: ainoa kortti tai yhdeksikkö
        const v = vihjeetSalli(s, u).find((x) => (x.merkki === 'ainoa' || numero(x.kortti) === 9) && ctx.rng.next() < 0.5);
        return [u, v ? `?${v.kortti}` : 'valmis'];
      })) };
      return { bots: { ...Object.fromEntries(s.istuvat.map((u) => [u, 'ei'])), [s.vuoro]: botinKortti(s, createRng({ rngState: ctx.rng.int(1e9) }), s.vuoro) } };
    },
  };
}

export const kuutamo = tikkipeli('kuutamo');
export const syvyys = tikkipeli('syvyys');
