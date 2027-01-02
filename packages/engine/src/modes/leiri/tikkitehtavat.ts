import type { Rng, Uid } from '../../types.ts';

/**
 * Kuutamokeikan ja Syvissä vesissä -pelin kortit ja tehtävät. Kortti on maan kirjain ja numero, esim. "p7" eli punainen 7.
 * Valtti (x) voittaa kaikki värit.
 */
export type Maa = 's' | 'p' | 'k' | 'v' | 'h';
export const MAAT: Maa[] = ['s', 'p', 'k', 'v', 'h'];
export const VALTTI = 'x';
export const maa = (k: string): string => k[0];
export const numero = (k: string): number => Number(k.slice(1));

export interface Lyonti {
  uid: Uid;
  kortti: string;
}
export interface Tikki {
  kortit: Lyonti[];
  voittaja: Uid;
}

/** Kolmesta viiteen pelaajaa pelaa neljällä maalla; kuudelle ja seitsemälle lisätään viides, jotta tikkejä riittää. */
export const maita = (pelaajia: number): Maa[] => MAAT.slice(0, pelaajia > 5 ? 5 : 4);
export function pakka(pelaajia: number): string[] {
  const m = maita(pelaajia);
  return [...m.flatMap((x) => Array.from({ length: 9 }, (_, i) => `${x}${i + 1}`)), ...m.map((_, i) => `${VALTTI}${i + 1}`)];
}
/** Näitä kortteja saa lyödä: aloitusväriä on tunnustettava, jos sitä on. */
export function sallitut(kasi: string[], poyta: readonly Lyonti[]): string[] {
  if (!poyta.length) return kasi;
  const samaa = kasi.filter((k) => maa(k) === maa(poyta[0].kortti));
  return samaa.length ? samaa : kasi;
}
export function tikinVoittaja(kortit: readonly Lyonti[]): Uid {
  const voima = (k: string) => (maa(k) === VALTTI ? 100 : maa(k) === maa(kortit[0].kortti) ? 10 : 0) + numero(k);
  return kortit.reduce((a, x) => (voima(x.kortti) > voima(a.kortti) ? x : a)).uid;
}

/** Mitä kortti kertoo kädestä: suurin, pienin tai ainoa väriään. Valtista ei saa vihjata. */
export type Vihjemerkki = 'suurin' | 'pienin' | 'ainoa';
export function vihjeeksi(kasi: readonly string[]): { kortti: string; merkki: Vihjemerkki }[] {
  return kasi.flatMap((k): { kortti: string; merkki: Vihjemerkki }[] => {
    if (maa(k) === VALTTI) return [];
    const samat = kasi.filter((x) => maa(x) === maa(k)).map(numero);
    if (samat.length === 1) return [{ kortti: k, merkki: 'ainoa' }];
    return numero(k) === Math.max(...samat) ? [{ kortti: k, merkki: 'suurin' }] : numero(k) === Math.min(...samat) ? [{ kortti: k, merkki: 'pienin' }] : [];
  });
}

export type Tila = 'auki' | 'tehty' | 'pieleen';
/** Syvissä vesissä -pelin ehdot. Teksti tehdään näistä näytöllä (fi.ts ei tarvitse niitä, koska niitä ei lueta ääneen). */
export type Ehto =
  | { t: 'kortit'; kortit: string[] }
  | { t: 'eimaata'; maat: Maa[] }
  | { t: 'einumeroa'; n: number }
  | { t: 'tasan'; n: number }
  | { t: 'eka' }
  | { t: 'vika' }
  | { t: 'ekajavika' }
  | { t: 'vainvika' }
  | { t: 'eialkua'; n: number }
  | { t: 'kapteeni'; suhde: 'enemman' | 'vahemman' | 'sama' }
  | { t: 'eniten' }
  | { t: 'vahiten' }
  | { t: 'maata'; maa: Maa; n: number }
  | { t: 'numeroita'; n: number; kpl: number }
  | { t: 'valtteja'; n: number }
  | { t: 'putki'; n: number }
  | { t: 'eiputkea' }
  | { t: 'numerolla'; n: number }
  | { t: 'vertaa'; enemman: Maa; kuin: Maa }
  | { t: 'pienet'; raja: number }
  | { t: 'jokamaata' }
  /** kiellettyjä numeroita on monta */
  | { t: 'einumeroita'; ns: number[] }
  /** tasan n korttia jokaista näistä maista */
  | { t: 'tasanmaata'; maat: Maa[]; n: number }
  | { t: 'tasannumeroa'; n: number; kpl: number }
  /** tikin numerot yhteensä; valtti ei saa olla mukana */
  | { t: 'summa'; min?: number; max?: number }
  | { t: 'pariton'; pariton: boolean }
  | { t: 'isot'; raja: number }
  /** tikki, jossa on n ja jonka vei omalla kortilla milla */
  | { t: 'vieda'; n: number; milla: number }
  | { t: 'valtilla'; kortti: string }
  | { t: 'alku'; n: number }
  | { t: 'vainalku'; n: number }
  | { t: 'tasanputki'; n: number }
  | { t: 'yhteensa' }
  | { t: 'vainvaltti'; n: number }
  | { t: 'eialoita'; maat: Maa[] }
  | { t: 'vikassa'; kortti: string }
  | { t: 'samaverran'; a: Maa; b: Maa }
  | { t: 'tikissasama'; a: Maa; b: Maa }
  | { t: 'kokomaa' }
  | { t: 'kaikkimaata'; maa: Maa }
  /** ainoa tikki, eikä sitä saa voittaa valtilla */
  | { t: 'yksivarilla' }
  /** ensimmäinen ja viimeinen, mutta ei muita eikä valtilla */
  | { t: 'vainreunat' }
  // koko porukan yhteiset ehdot
  | { t: 'voittokortti'; n: number; kpl: number }
  | { t: 'eivoittoa'; n: number }
  | { t: 'valtitvoittavat'; jarjestyksessa: boolean }
  /** kenelläkään ei saa missään vaiheessa olla liikaa enemmän tikkejä kuin toisella (TASAERO) */
  | { t: 'tasaisesti' };

export interface Tehtava {
  /** yksilöllinen tunnus kierroksen sisällä */
  id: string;
  ehto: Ehto;
  /** ottaja; puuttuu, kunnes tehtävä on valittu */
  uid?: Uid;
  /** monentenako tehtävän pitää täyttyä; 0 = viimeisenä */
  jarjestys?: number;
  /** nuolitehtävä: täytetään vasta, kun pienemmät nuolet ovat valmiit, mutta muita saa tehdä välissä */
  ketju?: number;
  /** koko porukan yhteinen: kukaan ei ota sitä */
  yhteinen?: boolean;
  tila: Tila;
  /** kuinka vaikea (1–5), Syvissä vesissä */
  vaikeus?: number;
}

export interface Tilanne {
  tikit: readonly Tikki[];
  /** pelaamatta olevat tikit */
  jaljella: number;
  kapteeni: Uid;
  uids: readonly Uid[];
}

/** Näin monen tikin ero on liikaa, kun tikit on jaettava tasaisesti. */
export const TASAERO = 3;
/** Yhden ehdon tilanne. Tehty tai pieleen vasta, kun mikään jäljellä oleva tikki ei voi enää muuttaa sitä. */
export function ehdonTila(e: Ehto, uid: Uid, { tikit, jaljella, kapteeni, uids }: Tilanne): Tila {
  const omat = tikit.filter((x) => x.voittaja === uid);
  const kortit = omat.flatMap((x) => x.kortit.map((y) => y.kortti));
  const lopussa = jaljella === 0;
  /** ei saa tapahtua: onnistuu vasta lopussa */
  const ei = (rikottu: boolean): Tila => (rikottu ? 'pieleen' : lopussa ? 'tehty' : 'auki');
  /** pitää tapahtua: onnistuu heti */
  const pitaa = (ok: boolean, mahdoton = false): Tila => (ok ? 'tehty' : mahdoton || lopussa ? 'pieleen' : 'auki');
  const tikkeja = (u: Uid) => tikit.filter((x) => x.voittaja === u).length;
  const ulkona = (ehto: (k: string) => boolean) => tikit.filter((x) => x.voittaja !== uid).flatMap((x) => x.kortit).filter((x) => ehto(x.kortti)).length;
  switch (e.t) {
    case 'kortit': return pitaa(e.kortit.every((k) => kortit.includes(k)), ulkona((k) => e.kortit.includes(k)) > 0);
    case 'eimaata': return ei(kortit.some((k) => (e.maat as string[]).includes(maa(k))));
    case 'einumeroa': return ei(kortit.some((k) => numero(k) === e.n));
    case 'tasan': return omat.length > e.n || omat.length + jaljella < e.n ? 'pieleen' : lopussa ? 'tehty' : 'auki';
    case 'eka': return pitaa(tikit[0]?.voittaja === uid, tikit.length > 0);
    case 'vika': return lopussa ? pitaa(tikit.at(-1)?.voittaja === uid) : 'auki';
    case 'ekajavika': return tikit.length && tikit[0].voittaja !== uid ? 'pieleen' : lopussa ? pitaa(tikit.at(-1)?.voittaja === uid) : 'auki';
    case 'vainvika': return lopussa ? pitaa(omat.length === 1 && tikit.at(-1)?.voittaja === uid) : omat.length ? 'pieleen' : 'auki';
    case 'eialkua': return tikit.slice(0, e.n).some((x) => x.voittaja === uid) ? 'pieleen' : tikit.length >= e.n || lopussa ? 'tehty' : 'auki';
    case 'kapteeni': {
      const ero = omat.length - tikkeja(kapteeni);
      if (e.suhde === 'sama') return Math.abs(ero) > jaljella ? 'pieleen' : lopussa ? 'tehty' : 'auki';
      const x = e.suhde === 'enemman' ? ero : -ero;
      return x > jaljella ? 'tehty' : x + jaljella <= 0 ? 'pieleen' : 'auki';
    }
    case 'eniten': {
      const paras = Math.max(0, ...uids.filter((u) => u !== uid).map(tikkeja));
      return omat.length > paras + jaljella ? 'tehty' : omat.length + jaljella <= paras ? 'pieleen' : 'auki';
    }
    case 'vahiten': {
      const muut = uids.filter((u) => u !== uid).map(tikkeja);
      if (lopussa) return pitaa(muut.every((n) => n > omat.length));
      // jokaisen muun on päästävä vähintään yhden ohi
      return muut.reduce((a, n) => a + Math.max(0, omat.length + 1 - n), 0) > jaljella ? 'pieleen' : 'auki';
    }
    case 'maata': return pitaa(kortit.filter((k) => maa(k) === e.maa).length >= e.n, ulkona((k) => maa(k) === e.maa) > 9 - e.n);
    case 'numeroita': {
      const maat = maita(uids.length).length;
      // myös valtin numero lasketaan, jos niin suuri valtti on olemassa
      const yhteensa = maat + (e.n <= maat ? 1 : 0);
      const se = (k: string) => numero(k) === e.n;
      return pitaa(kortit.filter(se).length >= e.kpl, ulkona(se) > yhteensa - e.kpl);
    }
    case 'valtteja': {
      const n = kortit.filter((k) => maa(k) === VALTTI).length;
      const loput = maita(uids.length).length - n - ulkona((k) => maa(k) === VALTTI);
      return n > e.n || n + loput < e.n ? 'pieleen' : lopussa || loput === 0 ? (n === e.n ? 'tehty' : 'pieleen') : 'auki';
    }
    case 'putki': {
      let pisin = 0;
      let nyt = 0;
      for (const x of tikit) pisin = Math.max(pisin, (nyt = x.voittaja === uid ? nyt + 1 : 0));
      return pitaa(pisin >= e.n, Math.max(nyt + jaljella, 0) < e.n);
    }
    case 'eiputkea': return ei(tikit.some((x, i) => i > 0 && x.voittaja === uid && tikit[i - 1].voittaja === uid));
    case 'numerolla': return pitaa(omat.some((x) => x.kortit.some((y) => y.uid === uid && numero(y.kortti) === e.n && maa(y.kortti) !== VALTTI)));
    case 'vertaa': {
      const n = (m: Maa) => kortit.filter((k) => maa(k) === m).length;
      return lopussa ? pitaa(n(e.enemman) > n(e.kuin)) : 'auki';
    }
    case 'pienet': return pitaa(omat.some((x) => x.kortit.every((y) => numero(y.kortti) < e.raja)));
    case 'jokamaata': return pitaa(maita(uids.length).every((m) => kortit.some((k) => maa(k) === m)));
    case 'einumeroita': return ei(kortit.some((k) => e.ns.includes(numero(k))));
    case 'tasanmaata': {
      const n = e.maat.map((m) => kortit.filter((k) => maa(k) === m).length);
      return n.some((x) => x > e.n) || e.maat.some((m) => ulkona((k) => maa(k) === m) > 9 - e.n) ? 'pieleen' : lopussa ? pitaa(n.every((x) => x === e.n)) : 'auki';
    }
    case 'tasannumeroa': {
      const maat = maita(uids.length).length;
      const se = (k: string) => numero(k) === e.n;
      const n = kortit.filter(se).length;
      return n > e.kpl || ulkona(se) > maat + (e.n <= maat ? 1 : 0) - e.kpl ? 'pieleen' : lopussa ? pitaa(n === e.kpl) : 'auki';
    }
    case 'summa': return pitaa(omat.some(({ kortit: x }) => {
      const s = x.reduce((a, y) => a + numero(y.kortti), 0);
      return x.every((y) => maa(y.kortti) !== VALTTI) && s >= (e.min ?? 0) && s <= (e.max ?? 99);
    }));
    case 'pariton': return pitaa(omat.some((x) => x.kortit.every((y) => numero(y.kortti) % 2 === (e.pariton ? 1 : 0))));
    case 'isot': return pitaa(omat.some((x) => x.kortit.every((y) => numero(y.kortti) > e.raja)));
    case 'vieda': {
      const pelattu = (n: number) => tikit.flatMap((x) => x.kortit).filter((y) => maa(y.kortti) !== VALTTI && numero(y.kortti) === n).length;
      const jaa = (n: number) => maita(uids.length).length - pelattu(n);
      return pitaa(
        omat.some((x) => x.kortit.some((y) => y.uid === uid && maa(y.kortti) !== VALTTI && numero(y.kortti) === e.milla && x.kortit.some((z) => z !== y && maa(z.kortti) !== VALTTI && numero(z.kortti) === e.n))),
        e.n === e.milla ? jaa(e.n) < 2 : !jaa(e.n) || !jaa(e.milla),
      );
    }
    case 'valtilla': {
      const ok = omat.some((x) => x.kortit.some((y) => y.kortti === e.kortti) && x.kortit.some((y) => y.uid === uid && maa(y.kortti) === VALTTI));
      return pitaa(ok, tikit.some((x) => x.kortit.some((y) => y.kortti === e.kortti)));
    }
    case 'alku': return tikit.slice(0, e.n).some((x) => x.voittaja !== uid) ? 'pieleen' : pitaa(tikit.length >= e.n);
    case 'vainalku': return tikit.some((x, i) => (x.voittaja === uid) !== i < e.n) ? 'pieleen' : lopussa ? pitaa(tikit.length >= e.n) : 'auki';
    case 'tasanputki': {
      const i = tikit.findIndex((x) => x.voittaja === uid);
      // kun putki on alkanut, sen on jatkuttava täyteen ja loputtava siihen
      if (i < 0) return jaljella < e.n ? 'pieleen' : 'auki';
      if (omat.length > e.n || tikit.slice(i, i + e.n).some((x) => x.voittaja !== uid) || omat.length + jaljella < e.n) return 'pieleen';
      return lopussa ? 'tehty' : 'auki';
    }
    case 'yhteensa': {
      const muut = tikit.length - omat.length;
      return omat.length > muut + jaljella ? 'tehty' : omat.length + jaljella <= muut ? 'pieleen' : 'auki';
    }
    case 'vainvaltti': {
      if (kortit.some((k) => maa(k) === VALTTI && numero(k) !== e.n) || ulkona((k) => k === `${VALTTI}${e.n}`)) return 'pieleen';
      return lopussa ? pitaa(kortit.includes(`${VALTTI}${e.n}`)) : 'auki';
    }
    case 'eialoita': return ei(tikit.some((x) => x.kortit[0].uid === uid && (e.maat as string[]).includes(maa(x.kortit[0].kortti))));
    case 'vikassa': {
      const i = tikit.findIndex((x) => x.kortit.some((y) => y.kortti === e.kortti));
      return pitaa(lopussa && i === tikit.length - 1 && i >= 0 && tikit[i].voittaja === uid, i >= 0);
    }
    case 'samaverran': {
      const n = (m: Maa) => kortit.filter((k) => maa(k) === m).length;
      return lopussa ? pitaa(n(e.a) > 0 && n(e.a) === n(e.b)) : 'auki';
    }
    case 'tikissasama': return pitaa(omat.some((x) => {
      const n = (m: Maa) => x.kortit.filter((y) => maa(y.kortti) === m).length;
      return n(e.a) > 0 && n(e.a) === n(e.b);
    }));
    case 'kokomaa': {
      const m = maita(uids.length);
      return pitaa(m.some((x) => kortit.filter((k) => maa(k) === x).length === 9), m.every((x) => ulkona((k) => maa(k) === x) > 0));
    }
    // kolmen pelissä yksi kortti jää pelaamatta: se ei haittaa
    case 'kaikkimaata': return ei(ulkona((k) => maa(k) === e.maa) > 0);
    case 'yksivarilla': return omat.length > 1 || omat.some((x) => x.kortit.some((y) => y.uid === uid && maa(y.kortti) === VALTTI)) || omat.length + jaljella < 1 ? 'pieleen' : lopussa ? 'tehty' : 'auki';
    case 'vainreunat': {
      if (tikit.some((x, i) => (i === 0 || (lopussa && i === tikit.length - 1) ? x.voittaja !== uid || x.kortit.some((y) => y.uid === uid && maa(y.kortti) === VALTTI) : x.voittaja === uid))) return 'pieleen';
      return lopussa ? 'tehty' : 'auki';
    }
    case 'voittokortti': {
      const voitot = tikit.filter((x) => x.kortit.some((y) => y.uid === x.voittaja && maa(y.kortti) !== VALTTI && numero(y.kortti) === e.n)).length;
      const pelattu = tikit.flatMap((x) => x.kortit).filter((y) => maa(y.kortti) !== VALTTI && numero(y.kortti) === e.n).length;
      return pitaa(voitot >= e.kpl, voitot + maita(uids.length).length - pelattu < e.kpl);
    }
    case 'eivoittoa': return ei(tikit.some((x) => x.kortit.some((y) => y.uid === x.voittaja && maa(y.kortti) !== VALTTI && numero(y.kortti) === e.n)));
    case 'valtitvoittavat': {
      // valtti 1 on vapautettu: se jäisi liian usein toisen valtin alle
      const pelatut = tikit.flatMap((x) => x.kortit.filter((y) => maa(y.kortti) === VALTTI && numero(y.kortti) > 1).map((y) => ({ n: numero(y.kortti), voitti: y.uid === x.voittaja })));
      if (pelatut.some((x) => !x.voitti) || (e.jarjestyksessa && pelatut.some((x, i) => x.n !== i + 2))) return 'pieleen';
      return pitaa(pelatut.length === maita(uids.length).length - 1);
    }
    case 'tasaisesti': return ei(tikit.some((_, i) => {
      const n = uids.map((u) => tikit.slice(0, i + 1).filter((x) => x.voittaja === u).length);
      return Math.max(...n) - Math.min(...n) >= TASAERO;
    }));
  }
}

/** Kaikkien tehtävien tilanne järjestysvaatimuksineen. Lasketaan alusta joka kerta: tikit riittävät lähtötiedoksi. */
export function tehtavienTila(tehtavat: readonly Tehtava[], t: Tilanne): Tila[] {
  const lopuksi = tehtavat.map((x) => (x.uid || x.yhteinen ? ehdonTila(x.ehto, x.uid ?? '', t) : 'auki'));
  // monennessako tikissä tehtävä täyttyi; Infinity = ei vielä
  if (tehtavat.some((x) => x.ketju)) {
    const milloin = tehtavat.map((x, j) => {
      if (!x.ketju || !x.uid || lopuksi[j] !== 'tehty') return Infinity;
      return t.tikit.findIndex((_, i) => ehdonTila(x.ehto, x.uid!, { ...t, tikit: t.tikit.slice(0, i + 1), jaljella: t.jaljella + t.tikit.length - i - 1 }) === 'tehty');
    });
    // samassa tikissä täyttyneet saavat järjestyä keskenään miten vain
    tehtavat.forEach((x, j) => {
      if (x.ketju && milloin[j] < Infinity && tehtavat.some((y, i) => y.ketju && y.ketju < x.ketju! && milloin[i] > milloin[j])) lopuksi[j] = 'pieleen';
    });
  }
  if (!tehtavat.some((x) => x.jarjestys !== undefined)) return lopuksi;
  const numeroitavia = tehtavat.filter((x) => !x.yhteinen).length;
  // järjestys katsotaan tikki kerrallaan: samassa tikissä täyttyneet saavat järjestyä keskenään miten vain
  let ennen = 0;
  for (let i = 1; i <= t.tikit.length; i++) {
    const nyt = tehtavat.filter((x) => x.uid && ehdonTila(x.ehto, x.uid, { ...t, tikit: t.tikit.slice(0, i), jaljella: t.jaljella + t.tikit.length - i }) === 'tehty').length;
    tehtavat.forEach((x, j) => {
      if (x.jarjestys === undefined || lopuksi[j] === 'pieleen') return;
      const sija = x.jarjestys || numeroitavia;
      const tehty = ehdonTila(x.ehto, x.uid!, { ...t, tikit: t.tikit.slice(0, i), jaljella: t.jaljella + t.tikit.length - i }) === 'tehty';
      const tassa = tehty && ehdonTila(x.ehto, x.uid!, { ...t, tikit: t.tikit.slice(0, i - 1), jaljella: t.jaljella + t.tikit.length - i + 1 }) !== 'tehty';
      // liian aikaisin tai joku muu vei paikan
      if ((tassa && !(ennen < sija && sija <= nyt)) || (!tehty && nyt >= sija)) lopuksi[j] = 'pieleen';
    });
    ennen = nyt;
  }
  return lopuksi;
}

/**
 * Voiko tehtävässä onnistua näillä korteilla. Sukellusveneen saa vain omalla sukellusveneellä ja numerolla voittaminen
 * vaatii oman numeron, joten ilman niitä tehtävä olisi menetetty jo jaossa.
 */
export function voiOnnistua(kasi: readonly string[], e: Ehto): boolean {
  const valtit = kasi.filter((k) => maa(k) === VALTTI).map(numero);
  switch (e.t) {
    // omalla suurimmalla voi viedä vain sitä pienemmät
    case 'valtteja': return !e.n || Math.max(0, ...valtit) >= e.n;
    case 'valtilla': return valtit.length > 0;
    case 'vainvaltti': return valtit.includes(e.n);
    case 'vieda': return kasi.some((k) => maa(k) !== VALTTI && numero(k) === e.milla);
    case 'numerolla': return kasi.some((k) => maa(k) !== VALTTI && numero(k) === e.n);
    default: return true;
  }
}

// ---------- tehtävien arvonta ----------

/** Ehto ja sen vaikeus 1–5 kolmella, neljällä, viidellä ja vähintään kuudella pelaajalla (mitattu: kuinka usein botit onnistuvat). */
type Malli = { tee: (r: Rng, m: Maa[], pelaajia: number) => Ehto; v: [number, number, number, number]; /** samasta ryhmästä tulee vain yksi, koska eri pelaajat eivät voisi täyttää kahta yhtä aikaa */ ryhma?: ('alku' | 'loppu' | 'valtit' | 'enemmisto' | 'vahemmisto')[] };
const muuMaa = (r: Rng, m: Maa[], x: Maa) => r.pick(m.filter((y) => y !== x));
export const SYVAT_TEHTAVAT: Record<string, Malli> = {
  pieni: { tee: (r, m) => ({ t: 'kortit', kortit: [`${r.pick(m)}${1 + r.int(5)}`] }), v: [1, 2, 2, 2] },
  iso: { tee: (r, m) => ({ t: 'kortit', kortit: [`${r.pick(m)}${6 + r.int(4)}`] }), v: [1, 1, 1, 2] },
  kaksi: { tee: (r, m) => { const a = r.pick(m); return { t: 'kortit', kortit: [`${a}${1 + r.int(9)}`, `${muuMaa(r, m, a)}${1 + r.int(9)}`] }; }, v: [2, 3, 4, 4] },
  kolme: { tee: (r, m) => ({ t: 'kortit', kortit: r.shuffle(m).slice(0, 3).map((x) => `${x}${1 + r.int(9)}`) }), v: [4, 5, 5, 5] },
  eimaata: { tee: (r, m) => ({ t: 'eimaata', maat: [r.pick(m)] }), v: [2, 1, 1, 1] },
  eikahta: { tee: (r, m) => ({ t: 'eimaata', maat: r.shuffle(m).slice(0, 2) }), v: [3, 2, 2, 1] },
  einumeroa: { tee: (r) => ({ t: 'einumeroa', n: r.pick([1, 5, 9]) }), v: [2, 1, 1, 1] },
  nolla: { tee: () => ({ t: 'tasan', n: 0 }), v: [5, 3, 3, 2], ryhma: ['vahemmisto'] },
  yksi: { tee: () => ({ t: 'tasan', n: 1 }), v: [3, 2, 2, 1] },
  kaksitikkia: { tee: () => ({ t: 'tasan', n: 2 }), v: [3, 2, 1, 3] },
  nelja: { tee: () => ({ t: 'tasan', n: 4 }), v: [2, 3, 4, 5] },
  eka: { tee: () => ({ t: 'eka' }), v: [1, 1, 1, 2], ryhma: ['alku'] },
  vika: { tee: () => ({ t: 'vika' }), v: [1, 2, 2, 3], ryhma: ['loppu'] },
  ekajavika: { tee: () => ({ t: 'ekajavika' }), v: [3, 4, 4, 5], ryhma: ['alku', 'loppu'] },
  vainvika: { tee: () => ({ t: 'vainvika' }), v: [5, 5, 4, 4], ryhma: ['loppu'] },
  eialkua: { tee: (r) => ({ t: 'eialkua', n: 3 + r.int(2) }), v: [1, 1, 1, 1] },
  yli: { tee: () => ({ t: 'kapteeni', suhde: 'enemman' }), v: [2, 3, 3, 4] },
  alle: { tee: () => ({ t: 'kapteeni', suhde: 'vahemman' }), v: [2, 1, 2, 1] },
  samat: { tee: () => ({ t: 'kapteeni', suhde: 'sama' }), v: [3, 2, 2, 3] },
  eniten: { tee: () => ({ t: 'eniten' }), v: [2, 3, 3, 4], ryhma: ['enemmisto'] },
  vahiten: { tee: () => ({ t: 'vahiten' }), v: [2, 3, 3, 5], ryhma: ['vahemmisto'] },
  maata: { tee: (r, m) => ({ t: 'maata', maa: r.pick(m), n: 4 }), v: [1, 2, 3, 3] },
  paljonmaata: { tee: (r, m) => ({ t: 'maata', maa: r.pick(m), n: 6 }), v: [3, 4, 4, 4] },
  ysit: { tee: () => ({ t: 'numeroita', n: 9, kpl: 3 }), v: [3, 3, 4, 4] },
  vitoset: { tee: (r) => ({ t: 'numeroita', n: r.pick([5, 6, 7]), kpl: 2 }), v: [1, 1, 2, 3] },
  valtti: { tee: () => ({ t: 'valtteja', n: 1 }), v: [2, 3, 3, 3], ryhma: ['valtit'] },
  kaksivalttia: { tee: () => ({ t: 'valtteja', n: 2 }), v: [2, 3, 4, 4], ryhma: ['valtit'] },
  eivaltteja: { tee: () => ({ t: 'valtteja', n: 0 }), v: [3, 2, 2, 1] },
  kaksiputki: { tee: () => ({ t: 'putki', n: 2 }), v: [1, 1, 2, 3] },
  kolmeputki: { tee: () => ({ t: 'putki', n: 3 }), v: [1, 2, 4, 5] },
  eiputkea: { tee: () => ({ t: 'eiputkea' }), v: [1, 1, 1, 1] },
  pikkukortti: { tee: (r) => ({ t: 'numerolla', n: r.pick([2, 3]) }), v: [3, 5, 5, 5] },
  kutonen: { tee: (r) => ({ t: 'numerolla', n: r.pick([5, 6]) }), v: [2, 3, 4, 5] },
  vertaa: { tee: (r, m) => { const a = r.pick(m); return { t: 'vertaa', enemman: a, kuin: muuMaa(r, m, a) }; }, v: [1, 2, 1, 2] },
  pienet: { tee: (r) => ({ t: 'pienet', raja: 6 + r.int(2) }), v: [1, 3, 4, 5] },
  jokamaata: { tee: () => ({ t: 'jokamaata' }), v: [1, 1, 2, 4] },
  // vaikeammat ja erikoisemmat
  kolmetikkia: { tee: () => ({ t: 'tasan', n: 3 }), v: [1, 2, 3, 3] },
  alkukaksi: { tee: () => ({ t: 'alku', n: 2 }), v: [1, 2, 3, 3], ryhma: ['alku'] },
  alkukolme: { tee: () => ({ t: 'alku', n: 3 }), v: [3, 4, 5, 5], ryhma: ['alku'] },
  eialkuviisi: { tee: () => ({ t: 'eialkua', n: 5 }), v: [4, 4, 4, 2] },
  tasankaksi: { tee: () => ({ t: 'tasanputki', n: 2 }), v: [5, 5, 4, 3] },
  tasankolme: { tee: () => ({ t: 'tasanputki', n: 3 }), v: [5, 5, 4, 4] },
  yhteensa: { tee: () => ({ t: 'yhteensa' }), v: [2, 4, 4, 5], ryhma: ['enemmisto'] },
  yksivaria: { tee: (r, m) => ({ t: 'tasanmaata', maat: [r.pick(m)], n: 1 }), v: [3, 3, 4, 4] },
  kaksivaria: { tee: (r, m) => ({ t: 'tasanmaata', maat: [r.pick(m)], n: 2 }), v: [3, 4, 5, 5] },
  yksijayksi: { tee: (r, m) => ({ t: 'tasanmaata', maat: r.shuffle(m).slice(0, 2), n: 1 }), v: [5, 5, 5, 5] },
  seitseman: { tee: (r, m) => ({ t: 'maata', maa: r.pick(m), n: 7 }), v: [5, 5, 5, 5] },
  viisivaria: { tee: (r, m) => ({ t: 'maata', maa: r.pick(m), n: 5 }), v: [3, 4, 4, 4] },
  kokomaa: { tee: () => ({ t: 'kokomaa' }), v: [4, 4, 5, 5] },
  samaverran: { tee: (r, m) => { const a = r.pick(m); return { t: 'samaverran', a, b: muuMaa(r, m, a) }; }, v: [3, 3, 4, 4] },
  tikissasama: { tee: (r, m) => { const a = r.pick(m); return { t: 'tikissasama', a, b: muuMaa(r, m, a) }; }, v: [2, 2, 2, 3] },
  parittomat: { tee: () => ({ t: 'pariton', pariton: true }), v: [1, 1, 4, 5] },
  parilliset: { tee: () => ({ t: 'pariton', pariton: false }), v: [1, 4, 5, 0] },
  isot: { tee: (_r, _m, n) => ({ t: 'isot', raja: n > 5 ? 3 : n > 4 ? 4 : 5 }), v: [2, 4, 5, 4] },
  // isommassa porukassa tikissä on enemmän kortteja, joten rajat kasvavat mukana
  summapieni: { tee: (_r, _m, n) => ({ t: 'summa', max: 4 * n - 3 }), v: [1, 3, 4, 4] },
  summaiso: { tee: (_r, _m, n) => ({ t: 'summa', min: [24, 28, 32, 36, 40][Math.min(7, n) - 3] }), v: [4, 3, 3, 2] },
  summatasan: { tee: (_r, _m, n) => ({ t: 'summa', min: n > 5 ? 30 : 22, max: n > 5 ? 31 : 23 }), v: [2, 1, 1, 2] },
  eipienia: { tee: () => ({ t: 'einumeroita', ns: [1, 2, 3] }), v: [5, 3, 1, 1] },
  eiisoja: { tee: () => ({ t: 'einumeroita', ns: [8, 9] }), v: [3, 1, 1, 1] },
  kaikkikolmoset: { tee: (r) => ({ t: 'numeroita', n: r.pick([3, 4]), kpl: 4 }), v: [4, 5, 5, 4] },
  kolmeviitosta: { tee: () => ({ t: 'numeroita', n: 5, kpl: 3 }), v: [1, 3, 3, 2] },
  kaksiysia: { tee: () => ({ t: 'tasannumeroa', n: 9, kpl: 2 }), v: [1, 1, 2, 1] },
  kolmekutosta: { tee: () => ({ t: 'tasannumeroa', n: 6, kpl: 3 }), v: [2, 3, 3, 3] },
  seiskalla: { tee: () => ({ t: 'vieda', n: 5, milla: 7 }), v: [2, 1, 3, 3] },
  neljalla: { tee: () => ({ t: 'vieda', n: 8, milla: 4 }), v: [5, 5, 5, 5] },
  kutosella: { tee: () => ({ t: 'vieda', n: 6, milla: 6 }), v: [5, 5, 5, 5] },
  valttikortti: { tee: (r, m) => ({ t: 'valtilla', kortti: `${r.pick(m)}${r.pick([7, 9])}` }), v: [4, 4, 4, 3] },
  vainvaltti: { tee: (r) => ({ t: 'vainvaltti', n: 1 + r.int(3) }), v: [5, 4, 4, 3], ryhma: ['valtit'] },
  kolmevalttia: { tee: () => ({ t: 'valtteja', n: 3 }), v: [4, 4, 4, 4], ryhma: ['valtit'] },
  eialoitakahta: { tee: (r, m) => ({ t: 'eialoita', maat: r.shuffle(m).slice(0, 2) }), v: [1, 1, 1, 1] },
  eialoitakolmea: { tee: (r, m) => ({ t: 'eialoita', maat: r.shuffle(m).slice(0, 3) }), v: [4, 2, 1, 1] },
  vikassa: { tee: (r, m) => ({ t: 'vikassa', kortti: `${r.pick(m)}${1 + r.int(9)}` }), v: [5, 5, 5, 5], ryhma: ['loppu'] },
};
export const tehtavanVaikeus = (laji: string, pelaajia: number): number => SYVAT_TEHTAVAT[laji].v[Math.max(0, Math.min(3, pelaajia - 3))];

/** Enempää ei mahdu puhelimen ruudulle valittavaksi. */
export const TEHTAVIA_ENINTAAN = 6;
/** Arpoo tehtäviä, kunnes vaikeudet ovat yhteensä täsmälleen `summa`. Sama laji tulee vain kerran. lajit = vain näistä. */
export function arvoSyvat(r: Rng, pelaajia: number, summa: number, lajit?: readonly string[]): Tehtava[] {
  const m = maita(pelaajia);
  const sallittu = lajit ?? Object.keys(SYVAT_TEHTAVAT);
  let out: Tehtava[] = [];
  let jaljella = summa;
  // jos viimeiseen rakoon ei löydy sopivaa, arvotaan alusta
  for (let yritys = 0; yritys < 60 && jaljella; yritys++) {
    out = [];
    jaljella = summa;
    const ryhmat = new Set<string>();
    const varatut = new Set<string>();
    for (const laji of r.shuffle([...sallittu])) {
      const v = tehtavanVaikeus(laji, pelaajia);
      const { tee, ryhma } = SYVAT_TEHTAVAT[laji];
      // 0 = ei sovi tälle pelaajamäärälle
      if (!v || v > jaljella || out.length >= TEHTAVIA_ENINTAAN || ryhma?.some((x) => ryhmat.has(x))) continue;
      const ehto = tee(r, m, pelaajia);
      // samaa korttia ei voi pyytää kahdelta
      const kortit = ehto.t === 'kortit' ? ehto.kortit : 'kortti' in ehto ? [ehto.kortti] : [];
      if (kortit.some((k) => varatut.has(k))) continue;
      for (const k of kortit) varatut.add(k);
      ryhma?.forEach((x) => ryhmat.add(x));
      out.push({ id: laji, ehto, vaikeus: v, tila: 'auki' });
      jaljella -= v;
      if (!jaljella) break;
    }
  }
  return out;
}
