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
  | { t: 'jokamaata' };

export interface Tehtava {
  /** yksilöllinen tunnus kierroksen sisällä */
  id: string;
  ehto: Ehto;
  /** ottaja; puuttuu, kunnes tehtävä on valittu */
  uid?: Uid;
  /** monentenako tehtävän pitää täyttyä; 0 = viimeisenä */
  jarjestys?: number;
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
  }
}

/** Kaikkien tehtävien tilanne järjestysvaatimuksineen. Lasketaan alusta joka kerta: tikit riittävät lähtötiedoksi. */
export function tehtavienTila(tehtavat: readonly Tehtava[], t: Tilanne): Tila[] {
  const lopuksi = tehtavat.map((x) => (x.uid ? ehdonTila(x.ehto, x.uid, t) : 'auki'));
  if (!tehtavat.some((x) => x.jarjestys !== undefined)) return lopuksi;
  // järjestys katsotaan tikki kerrallaan: samassa tikissä täyttyneet saavat järjestyä keskenään miten vain
  let ennen = 0;
  for (let i = 1; i <= t.tikit.length; i++) {
    const nyt = tehtavat.filter((x) => x.uid && ehdonTila(x.ehto, x.uid, { ...t, tikit: t.tikit.slice(0, i), jaljella: t.jaljella + t.tikit.length - i }) === 'tehty').length;
    tehtavat.forEach((x, j) => {
      if (x.jarjestys === undefined || lopuksi[j] === 'pieleen') return;
      const sija = x.jarjestys || tehtavat.length;
      const tehty = ehdonTila(x.ehto, x.uid!, { ...t, tikit: t.tikit.slice(0, i), jaljella: t.jaljella + t.tikit.length - i }) === 'tehty';
      const tassa = tehty && ehdonTila(x.ehto, x.uid!, { ...t, tikit: t.tikit.slice(0, i - 1), jaljella: t.jaljella + t.tikit.length - i + 1 }) !== 'tehty';
      // liian aikaisin tai joku muu vei paikan
      if ((tassa && !(ennen < sija && sija <= nyt)) || (!tehty && nyt >= sija)) lopuksi[j] = 'pieleen';
    });
    ennen = nyt;
  }
  return lopuksi;
}

// ---------- tehtävien arvonta ----------

/** Ehto ja sen vaikeus 1–5 kolmella, neljällä, viidellä ja vähintään kuudella pelaajalla (mitattu: kuinka usein botit onnistuvat). */
type Malli = { tee: (r: Rng, m: Maa[]) => Ehto; v: [number, number, number, number] };
const muuMaa = (r: Rng, m: Maa[], x: Maa) => r.pick(m.filter((y) => y !== x));
export const SYVAT_TEHTAVAT: Record<string, Malli> = {
  pieni: { tee: (r, m) => ({ t: 'kortit', kortit: [`${r.pick(m)}${1 + r.int(5)}`] }), v: [1, 2, 2, 2] },
  iso: { tee: (r, m) => ({ t: 'kortit', kortit: [`${r.pick(m)}${6 + r.int(4)}`] }), v: [1, 1, 1, 2] },
  kaksi: { tee: (r, m) => { const a = r.pick(m); return { t: 'kortit', kortit: [`${a}${1 + r.int(9)}`, `${muuMaa(r, m, a)}${1 + r.int(9)}`] }; }, v: [2, 3, 4, 4] },
  kolme: { tee: (r, m) => ({ t: 'kortit', kortit: r.shuffle(m).slice(0, 3).map((x) => `${x}${1 + r.int(9)}`) }), v: [4, 5, 5, 5] },
  eimaata: { tee: (r, m) => ({ t: 'eimaata', maat: [r.pick(m)] }), v: [2, 1, 1, 1] },
  eikahta: { tee: (r, m) => ({ t: 'eimaata', maat: r.shuffle(m).slice(0, 2) }), v: [3, 2, 2, 1] },
  einumeroa: { tee: (r) => ({ t: 'einumeroa', n: r.pick([1, 5, 9]) }), v: [2, 1, 1, 1] },
  nolla: { tee: () => ({ t: 'tasan', n: 0 }), v: [5, 3, 3, 2] },
  yksi: { tee: () => ({ t: 'tasan', n: 1 }), v: [3, 2, 2, 1] },
  kaksitikkia: { tee: () => ({ t: 'tasan', n: 2 }), v: [3, 2, 1, 3] },
  nelja: { tee: () => ({ t: 'tasan', n: 4 }), v: [2, 3, 4, 5] },
  eka: { tee: () => ({ t: 'eka' }), v: [1, 1, 1, 2] },
  vika: { tee: () => ({ t: 'vika' }), v: [1, 2, 2, 3] },
  ekajavika: { tee: () => ({ t: 'ekajavika' }), v: [3, 4, 4, 5] },
  vainvika: { tee: () => ({ t: 'vainvika' }), v: [5, 5, 4, 4] },
  eialkua: { tee: (r) => ({ t: 'eialkua', n: 3 + r.int(2) }), v: [1, 1, 1, 1] },
  yli: { tee: () => ({ t: 'kapteeni', suhde: 'enemman' }), v: [2, 3, 3, 4] },
  alle: { tee: () => ({ t: 'kapteeni', suhde: 'vahemman' }), v: [2, 1, 2, 1] },
  samat: { tee: () => ({ t: 'kapteeni', suhde: 'sama' }), v: [3, 2, 2, 3] },
  eniten: { tee: () => ({ t: 'eniten' }), v: [2, 3, 3, 4] },
  vahiten: { tee: () => ({ t: 'vahiten' }), v: [2, 3, 3, 5] },
  maata: { tee: (r, m) => ({ t: 'maata', maa: r.pick(m), n: 4 }), v: [1, 2, 3, 3] },
  paljonmaata: { tee: (r, m) => ({ t: 'maata', maa: r.pick(m), n: 6 }), v: [3, 4, 4, 4] },
  ysit: { tee: () => ({ t: 'numeroita', n: 9, kpl: 3 }), v: [3, 3, 4, 4] },
  vitoset: { tee: (r) => ({ t: 'numeroita', n: r.pick([5, 6, 7]), kpl: 2 }), v: [1, 1, 2, 3] },
  valtti: { tee: () => ({ t: 'valtteja', n: 1 }), v: [2, 3, 3, 3] },
  kaksivalttia: { tee: () => ({ t: 'valtteja', n: 2 }), v: [2, 3, 4, 4] },
  eivaltteja: { tee: () => ({ t: 'valtteja', n: 0 }), v: [3, 2, 2, 1] },
  kaksiputki: { tee: () => ({ t: 'putki', n: 2 }), v: [1, 1, 2, 3] },
  kolmeputki: { tee: () => ({ t: 'putki', n: 3 }), v: [1, 2, 4, 5] },
  eiputkea: { tee: () => ({ t: 'eiputkea' }), v: [1, 1, 1, 1] },
  pikkukortti: { tee: (r) => ({ t: 'numerolla', n: r.pick([2, 3]) }), v: [3, 5, 5, 5] },
  kutonen: { tee: (r) => ({ t: 'numerolla', n: r.pick([5, 6]) }), v: [2, 3, 4, 5] },
  vertaa: { tee: (r, m) => { const a = r.pick(m); return { t: 'vertaa', enemman: a, kuin: muuMaa(r, m, a) }; }, v: [1, 2, 1, 2] },
  pienet: { tee: (r) => ({ t: 'pienet', raja: 6 + r.int(2) }), v: [1, 3, 4, 5] },
  jokamaata: { tee: () => ({ t: 'jokamaata' }), v: [1, 1, 2, 4] },
};
export const tehtavanVaikeus = (laji: string, pelaajia: number): number => SYVAT_TEHTAVAT[laji].v[Math.max(0, Math.min(3, pelaajia - 3))];

/** Arpoo tehtäviä, kunnes vaikeudet ovat yhteensä täsmälleen `summa`. Sama laji tulee vain kerran. */
export function arvoSyvat(r: Rng, pelaajia: number, summa: number): Tehtava[] {
  const m = maita(pelaajia);
  let out: Tehtava[] = [];
  let jaljella = summa;
  // jos viimeiseen rakoon ei löydy sopivaa, arvotaan alusta
  for (let yritys = 0; yritys < 30 && jaljella; yritys++) {
    out = [];
    jaljella = summa;
    for (const laji of r.shuffle(Object.keys(SYVAT_TEHTAVAT))) {
      const v = tehtavanVaikeus(laji, pelaajia);
      if (v > jaljella || out.length >= pelaajia * 2) continue;
      out.push({ id: laji, ehto: SYVAT_TEHTAVAT[laji].tee(r, m), vaikeus: v, tila: 'auki' });
      jaljella -= v;
      if (!jaljella) break;
    }
  }
  return out;
}
