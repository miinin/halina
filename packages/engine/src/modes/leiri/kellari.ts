import type { Kuva, Rng, Uid } from '../../types.ts';
import { isInt, normalizeText } from '../../util.ts';
import {
  etaisyys, KAAPPEJA, KAATO_ENINTAAN, lukuja, porras, saantotehtava, samat, uusiLepakot, uusiSana, type Saantoruutu, type Saantoryhma,
} from './kokeet.ts';
import { ANOMUKSET, ASEET, EHTORUUDUT, EPAILLYT, HUONEET, KIRJEET, SAMAT_AIHEET, VERISANAT, type Epaillyn } from './veritekstit.ts';
import { samaSana } from './yhteiset.ts';

/**
 * Kuoppajaisvisan kellari: väärin vastanneiden kokeet. Osa on aikuisille kovennettuja muunnelmia Kummitusmökin leikeistä
 * (kokeet.ts), osa on vain täällä: sormet, puukko, ovet, epäillyt, armonanomus ja sama ajatus. Jokainen uhri pelaa itse.
 */
export const KELLARIKOKEET = [
  'sormi', 'puukko', 'ovet', 'mieli', 'anomus', 'epaillyt', 'salkku', 'hissit', 'maljat', 'luukut', 'vieraat', 'lunnas', 'verisana', 'ehdot', 'verta', 'nopat',
] as const;
export type Kellarilaji = (typeof KELLARIKOKEET)[number];

/** Näiden tulos kertoo taidosta: niillä mitataan sopiva vaikeus. */
export const KELLARIN_TAIDOT: readonly Kellarilaji[] = ['puukko', 'ovet', 'epaillyt', 'vieraat', 'lunnas', 'verisana', 'ehdot', 'verta'];

/** Vastausvaihtoehtojen sormet: etusormi, keskisormi, nimetön ja pikkurilli. Peukalo jää aina. */
export const SORMIA = 4;
/** Kieltäytyminen sormikokeessa. */
export const KIELTAYTYY = SORMIA;
/** Puukon paikat: peukalon ja etusormen välistä pikkurillin ulkopuolelle. */
export const VALEJA = 5;
/** Sormi, jonka harhaisku vie. */
const valinSormi = (vali: number) => Math.min(vali, SORMIA - 1);

export const MUKEJA = 6;
/** Näin monta luukkua on pakko avata ja enintään näin monta saa avata. */
export const KAAPIT = { pakko: 2, enintaan: 4 } as const;
export const NOPPA_RAJA = 21;
export const NOPPIA = 21;
export const noppasumma = (nopat: readonly number[], n: number): number => nopat.slice(0, n).reduce((a, b) => a + b, 0);

export const KELLARIRAHAT = { salkku: 200, luukku: 50, puukko: 100, tasan: 100, myrkky: 50, mieli: 50, veto: 50 } as const;
/** Vastausten enimmäispituudet */
export const KELLARITEKSTI = { anomus: 60, mieli: 24, kirje: 60 } as const;

/** Kyltti ovessa: väite uloskäynnistä tai toisesta kyltistä. */
export interface Kyltti {
  t: 'vie' | 'ei' | 'valehtelee' | 'totta';
  ovi: number;
}
export interface Ristikysymys {
  teksti: string;
  options: Kuva[];
  oikea: number;
}

export type Kellarikoe =
  /** Anna sormi tai kieltäydy. Yksi kieltäytyjä selviää, useampi kuolee. Yksin kieltäytyvän kohtalon ratkaisee kolikko. */
  | { laji: 'sormi'; kolikko: boolean }
  /** Puukko iskee sormien väleihin ja järjestys toistetaan. */
  | { laji: 'puukko'; jono: number[] }
  /** Tasan yksi kyltti puhuu totta (tai valehtelee) ja oikea ovi pitää päätellä. */
  | { laji: 'ovet'; kyltit: Kyltti[]; tosia: 'yksi-totta' | 'yksi-valhe'; oikea: number }
  /** Uhri selviää, jos joku muu kirjoittaa saman sanan. */
  | { laji: 'mieli'; aihe: string }
  /** Uhrit vetoavat ja muut äänestävät, kuka säästetään. */
  | { laji: 'anomus'; aihe: string }
  /** Kuka, missä ja millä: rivit näkyvät hetken. */
  | { laji: 'epaillyt'; rivit: { kuka: Kuva; ase: Kuva; huone: Kuva }[]; kysymykset: [Ristikysymys, Ristikysymys] }
  | { laji: 'salkku'; ottajat: Uid[] }
  | { laji: 'hissit'; pudonneet: number[] }
  | { laji: 'maljat'; myrkytetyt: number[]; myrkyttajat: Record<number, Uid[]> }
  | { laji: 'luukut'; vaarat: number[] }
  | { laji: 'vieraat'; tapahtumat: number[]; vaihtoehdot: number[]; oikea: number }
  | { laji: 'lunnas'; viesti: string; virheita: number }
  | { laji: 'verisana'; sana: string; vihje: string; kirjaimet: string }
  | { laji: 'ehdot'; ruudut: Saantoruutu[]; saannot: string[]; oikeat: number[] }
  | { laji: 'verta'; vauhti: number; raja: number }
  | { laji: 'nopat'; tavoite: number; nopat: Record<Uid, number[]> };

export interface Kellaritilanne {
  uhrit: Uid[];
  /** kaikki muut: turvassa olevat ja aaveet */
  muut: Uid[];
  /** menetetyt sormet */
  sormet: Record<Uid, number[]>;
  /** −2 = helpoin, 2 = vaikein */
  taso: number;
}

const EHDOT: readonly Saantoryhma<(typeof EHTORUUDUT)[number]>[] = [
  [['Valitse vain parillisia numeroita.', (r) => r.luku % 2 === 0], ['Valitse vain parittomia numeroita.', (r) => r.luku % 2 === 1], ['Älä valitse numeroa, joka on suurempi kuin 6.', (r) => r.luku <= 6], ['Älä valitse numeroa, joka on pienempi kuin 4.', (r) => r.luku >= 4]],
  [['Älä valitse mitään, mikä osaa lentää.', (r) => !r.lentaa], ['Älä koske mihinkään terävään.', (r) => !r.tera], ['Älä valitse mitään elävää.', (r) => !r.elain], ['Älä valitse esineitä, joilla ei voi leikata.', (r) => !!(r.elain || r.tera)]],
  [['Älä koske ylimpään riviin.', (r) => r.paikka > 2], ['Älä koske alimpaan riviin.', (r) => r.paikka < 6], ['Älä koske nurkkiin.', (r) => ![0, 2, 6, 8].includes(r.paikka)], ['Älä koske keskimmäiseen ruutuun.', (r) => r.paikka !== 4], ['Älä koske vasempaan reunaan.', (r) => r.paikka % 3 !== 0]],
];

function uusiPuukko(rng: Rng, taso: number): Kellarikoe {
  const jono: number[] = [];
  const n = porras([4, 5, 6, 7, 8], taso);
  // sama väli ei toistu heti: muuten iskuja ei erota toisistaan
  while (jono.length < n) jono.push(rng.pick([0, 1, 2, 3, 4].filter((x) => x !== jono.at(-1))));
  return { laji: 'puukko', jono };
}

/** Puhuuko kyltti totta, kun uloskäynti on ovella `ulos`. Kylteistä puhuva kyltti viittaa aina oveen, joka puhuu uloskäynnistä. */
export function kylttiTotta(kyltit: readonly Kyltti[], i: number, ulos: number): boolean {
  const k = kyltit[i];
  if (k.t === 'vie') return k.ovi === ulos;
  if (k.t === 'ei') return k.ovi !== ulos;
  return kylttiTotta(kyltit, k.ovi, ulos) === (k.t === 'totta');
}
export const kylttiteksti = (k: Kyltti, i: number): string => {
  const tama = k.ovi === i;
  if (k.t === 'vie') return tama ? 'Tämä ovi vie ulos.' : `Ovi ${k.ovi + 1} vie ulos.`;
  if (k.t === 'ei') return tama ? 'Tämä ovi ei vie ulos.' : `Ovi ${k.ovi + 1} ei vie ulos.`;
  return k.t === 'totta' ? `Ovi ${k.ovi + 1} puhuu totta.` : `Ovi ${k.ovi + 1} valehtelee.`;
};
function uudetOvet(rng: Rng, taso: number): Kellarikoe {
  const n = porras([3, 3, 3, 4, 4], taso);
  const mutkia = porras([0, 0, 1, 1, 2], taso);
  for (;;) {
    const mutkat = rng.shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, mutkia);
    const suorat = Array.from({ length: n }, (_, i) => i).filter((i) => !mutkat.includes(i));
    const kyltit = Array.from({ length: n }, (_, i): Kyltti => (mutkat.includes(i) ? { t: rng.pick(['valehtelee', 'totta']), ovi: rng.pick(suorat) } : { t: rng.pick(['vie', 'ei', 'ei']), ovi: rng.int(n) }));
    // kaksi samaa väitettä paljastaisi liikaa
    if (new Set(kyltit.map((k) => `${k.t}${k.ovi}`)).size < n) continue;
    const tosia = rng.pick(['yksi-totta', 'yksi-valhe'] as const);
    const haluttu = tosia === 'yksi-totta' ? 1 : n - 1;
    const sopii = Array.from({ length: n }, (_, ulos) => ulos).filter((ulos) => kyltit.filter((_, i) => kylttiTotta(kyltit, i, ulos)).length === haluttu);
    if (sopii.length === 1) return { laji: 'ovet', kyltit, tosia, oikea: sopii[0] };
  }
}

const kuva = ({ e, n }: Epaillyn): Kuva => ({ e, n });
function uudetEpaillyt(rng: Rng, taso: number): Kellarikoe {
  const n = porras([3, 3, 4, 4, 5], taso);
  const [kuka, ase, huone] = [EPAILLYT, ASEET, HUONEET].map((x) => rng.shuffle(x).slice(0, n));
  const kysymys = (teksti: string, lista: Epaillyn[], i: number): Ristikysymys => {
    const jarjestys = rng.shuffle(lista.map((_, k) => k));
    return { teksti, options: jarjestys.map((k) => kuva(lista[k])), oikea: jarjestys.indexOf(i) };
  };
  // eri epäillyt, jotta toisen vastauksesta ei voi päätellä toista
  const [a, b] = rng.shuffle(kuka.map((_, i) => i));
  const mista = (i: number) =>
    rng.pick([
      () => kysymys(`Mikä ase oli ${kuka[i].muoto}?`, ase, i),
      () => kysymys(`Kenellä oli ${ase[i].n.toLocaleLowerCase('fi')}?`, kuka, i),
      () => kysymys(`Kuka oli ${huone[i].muoto}?`, kuka, i),
      () => kysymys(`Mikä ase oli ${huone[i].muoto}?`, ase, i),
    ])();
  const eka = mista(a);
  let toka = mista(b);
  while (toka.teksti.split(' ').slice(0, 2).join() === eka.teksti.split(' ').slice(0, 2).join()) toka = mista(b);
  return { laji: 'epaillyt', rivit: kuka.map((x, i) => ({ kuka: kuva(x), ase: kuva(ase[i]), huone: kuva(huone[i]) })), kysymykset: [eka, toka] };
}

/** Osa kokeista vaatii useamman uhrin, yleisön tai kaikki sormet. */
function sopii(x: Kellarilaji, t: Kellaritilanne): boolean {
  const n = t.uhrit.length;
  switch (x) {
    case 'sormi': return t.uhrit.every((u) => (t.sormet[u]?.length ?? 0) < 2);
    case 'mieli': return n + t.muut.length > 2;
    case 'anomus': return n > 1 && n + t.muut.length > 2;
    case 'salkku': return n > 1;
    case 'hissit': return n > 2;
    default: return true;
  }
}

const uusiAihe = (rng: Rng, aiheet: readonly string[], kaytetyt: string[]): string => {
  const uudet = aiheet.filter((x) => !kaytetyt.includes(x));
  const x = rng.pick(uudet.length ? uudet : aiheet);
  kaytetyt.push(x);
  return x;
};

/** Uusi koe. Mikään laji ei toistu ennen kuin kaikki sopivat on nähty. */
export function uusiKellarikoe(rng: Rng, kaytetyt: string[], t: Kellaritilanne): Kellarikoe {
  const sopivat = KELLARIKOKEET.filter((x) => sopii(x, t));
  const kertoja = (x: string) => kaytetyt.filter((y) => y === x).length;
  const vahiten = Math.min(...sopivat.map(kertoja));
  const viimeksi = kaytetyt.filter((x) => (KELLARIKOKEET as readonly string[]).includes(x)).at(-1);
  const uudet = sopivat.filter((x) => kertoja(x) === vahiten && x !== viimeksi);
  // sormikoe on pelin tunnus: se tulee varmasti ensimmäisten joukossa
  const kokeita = kaytetyt.filter((x) => (KELLARIKOKEET as readonly string[]).includes(x)).length;
  const laji = kokeita === 1 && uudet.includes('sormi') ? 'sormi' : rng.pick(uudet.length ? uudet : sopivat);
  kaytetyt.push(laji);
  switch (laji) {
    case 'sormi': return { laji, kolikko: rng.next() < 0.5 };
    case 'puukko': return uusiPuukko(rng, t.taso);
    case 'ovet': return uudetOvet(rng, t.taso);
    case 'mieli': return { laji, aihe: uusiAihe(rng, SAMAT_AIHEET, kaytetyt) };
    case 'anomus': return { laji, aihe: uusiAihe(rng, ANOMUKSET, kaytetyt) };
    case 'epaillyt': return uudetEpaillyt(rng, t.taso);
    case 'salkku': return { laji, ottajat: [] };
    case 'hissit': return { laji, pudonneet: [] };
    case 'maljat': return { laji, ...myrkyta(rng, []) };
    case 'luukut': return { laji, vaarat: rng.shuffle(Array.from({ length: KAAPPEJA }, (_, i) => i)).slice(0, 2) };
    case 'vieraat': {
      const k = uusiLepakot(rng, { kids: 0, adults: t.taso + 1 });
      // vain vieraat: hiiret eivät kuulu tähän
      return { laji, tapahtumat: k.tapahtumat.filter(Boolean), vaihtoehdot: k.vaihtoehdot.adults, oikea: k.oikea.adults };
    }
    case 'lunnas': return { laji, viesti: uusiAihe(rng, KIRJEET, kaytetyt), virheita: porras([5, 4, 3, 2, 2], t.taso) };
    case 'verisana': {
      const { sana, vihje, kirjaimet } = uusiSana(rng, kaytetyt, t.taso, VERISANAT);
      kaytetyt.push(sana);
      return { laji, sana, vihje, kirjaimet };
    }
    case 'ehdot': {
      const { ruudut, saannot, oikeat } = saantotehtava(rng, EHTORUUDUT, EHDOT, t.taso < -1 ? 2 : 3, t.taso > 0 ? 2 : 1, (n) => `Numero ${n} on valittava, vaikka muut ehdot kieltäisivät sen.`);
      return { laji, ruudut, saannot, oikeat };
    }
    case 'verta': return { laji, vauhti: 20 + rng.int(14), raja: porras([80, 85, 90, 92, 94], t.taso) };
    case 'nopat': return { laji, tavoite: 16 + rng.int(4), nopat: Object.fromEntries(t.uhrit.map((u) => [u, Array.from({ length: NOPPIA }, () => 1 + rng.int(6))])) };
  }
}

/**
 * Jokainen muu pelaaja myrkyttää salaa yhden maljan ja Isäntä huolehtii, että myrkytettyjä on vähintään kaksi.
 * Puhtaita jää aina vähintään kaksi: jos myrkytettyjä olisi enemmän, vähiten valitut jäävät myrkyttämättä.
 */
export function myrkyta(rng: Rng, valinnat: [uid: Uid, malja: number][]): { myrkytetyt: number[]; myrkyttajat: Record<number, Uid[]> } {
  const myrkyttajat: Record<number, Uid[]> = {};
  for (const [u, m] of valinnat) (myrkyttajat[m] ??= []).push(u);
  const valitut = Object.keys(myrkyttajat).map(Number).sort((a, b) => myrkyttajat[b].length - myrkyttajat[a].length).slice(0, MUKEJA - 2);
  const loput = rng.shuffle(Array.from({ length: MUKEJA }, (_, i) => i).filter((i) => !valitut.includes(i)));
  while (valitut.length < 2) valitut.push(loput.pop()!);
  return { myrkytetyt: valitut.sort((a, b) => a - b), myrkyttajat };
}

/** Kelpaako uhrin vastaus (oikeellisuudesta riippumatta). */
export function kelpaaKellarissa(k: Kellarikoe, raw: unknown, sormet: readonly number[] = []): boolean {
  switch (k.laji) {
    case 'sormi': return isInt(raw) && raw >= 0 && raw <= KIELTAYTYY && !sormet.includes(raw);
    case 'puukko': return Array.isArray(raw) && raw.length === k.jono.length && raw.every((x) => isInt(x) && x >= 0 && x < VALEJA);
    case 'ovet': return isInt(raw) && raw >= 0 && raw < k.kyltit.length;
    case 'mieli': return typeof raw === 'string' && !!normalizeText(raw) && raw.length <= KELLARITEKSTI.mieli;
    case 'anomus': return typeof raw === 'string' && !!raw.trim() && raw.trim().length <= KELLARITEKSTI.anomus;
    case 'epaillyt': return Array.isArray(raw) && raw.length === 2 && raw.every((x, i) => isInt(x) && x >= 0 && x < k.kysymykset[i].options.length);
    case 'salkku': case 'hissit': return raw === 0 || raw === 1;
    case 'maljat': return isInt(raw) && raw >= 0 && raw < MUKEJA;
    case 'luukut': return lukuja(raw, KAAPPEJA) && raw.length >= 1 && raw.length <= KAAPIT.enintaan;
    case 'vieraat': return isInt(raw) && k.vaihtoehdot.includes(raw);
    case 'lunnas': case 'verisana': return typeof raw === 'string' && raw.length <= KELLARITEKSTI.kirje;
    case 'ehdot': return lukuja(raw, 9) && raw.length > 0;
    case 'verta': return isInt(raw) && raw >= 0 && raw <= KAATO_ENINTAAN;
    case 'nopat': return isInt(raw) && raw >= 1 && raw <= NOPPIA;
  }
}

export interface Kohtalo {
  elossa: boolean;
  /** tässä kokeessa menetetty sormi */
  sormi?: number;
  /** palkkio rohkeudesta tai taidosta */
  raha?: number;
}
const elaa = (elossa: boolean, raha = 0): Kohtalo => ({ elossa, ...(elossa && raha ? { raha } : {}) });

/** Yhden uhrin kohtalo kokeessa, jossa muiden valinnat eivät vaikuta. */
function kohtalo(k: Kellarikoe, raw: unknown, u: Uid, sormet: readonly number[]): Kohtalo {
  if (!kelpaaKellarissa(k, raw, sormet)) return elaa(false);
  switch (k.laji) {
    case 'puukko': {
      const harhat = (raw as number[]).filter((x, i) => x !== k.jono[i]);
      if (!harhat.length) return elaa(true, KELLARIRAHAT.puukko);
      if (harhat.length > 1) return elaa(false);
      // terä osuu tyhjään, jos sormi on jo mennyt
      const sormi = valinSormi(harhat[0]);
      return { elossa: true, ...(sormet.includes(sormi) ? {} : { sormi }) };
    }
    case 'ovet': return elaa(raw === k.oikea);
    case 'epaillyt': return elaa((raw as number[]).every((x, i) => x === k.kysymykset[i].oikea));
    case 'maljat': return elaa(!k.myrkytetyt.includes(raw as number));
    case 'luukut': {
      const x = raw as number[];
      return elaa(x.length >= KAAPIT.pakko && !x.some((i) => k.vaarat.includes(i)), (x.length - KAAPIT.pakko) * KELLARIRAHAT.luukku);
    }
    case 'hissit': return elaa(!k.pudonneet.includes(raw as number));
    case 'vieraat': return elaa(raw === k.oikea);
    case 'lunnas': return elaa(etaisyys(normalizeText(raw as string), normalizeText(k.viesti)) <= k.virheita);
    case 'verisana': return elaa(normalizeText(raw as string) === normalizeText(k.sana));
    case 'ehdot': return elaa(samat([...(raw as number[])].sort((a, b) => a - b), k.oikeat));
    case 'verta': return elaa((raw as number) <= 100 && (raw as number) >= k.raja);
    case 'nopat': {
      const summa = noppasumma(k.nopat[u] ?? [], raw as number);
      return elaa(summa <= NOPPA_RAJA && summa >= k.tavoite, summa === NOPPA_RAJA ? KELLARIRAHAT.tasan : 0);
    }
    default: return elaa(false);
  }
}

/**
 * Uhrien kohtalot. Täydentää kokeeseen sen, mikä selviää vasta vastauksista (pudonneet hissit, salkun ottajat).
 * `vastaus` antaa myös muiden kuin uhrien vastaukset (sama ajatus). Armonanomus ratkaistaan äänestyksellä.
 */
export function kohtalot(k: Kellarikoe, vastaus: (u: Uid) => unknown, t: Kellaritilanne, rng: Rng): Record<Uid, Kohtalo> {
  const { uhrit } = t;
  const kaikille = (f: (u: Uid) => Kohtalo) => Object.fromEntries(uhrit.map((u) => [u, f(u)]));
  const omat = (u: Uid) => t.sormet[u] ?? [];
  if (k.laji === 'sormi') {
    // vastaamatta jättäneeltä Isäntä ottaa itse
    const valinta = Object.fromEntries(uhrit.map((u) => {
      const x = vastaus(u);
      return [u, kelpaaKellarissa(k, x, omat(u)) ? (x as number) : rng.pick([0, 1, 2, 3].filter((s) => !omat(u).includes(s)))];
    }));
    const kieltaytyi = uhrit.filter((u) => valinta[u] === KIELTAYTYY);
    const armo = uhrit.length === 1 ? k.kolikko : kieltaytyi.length === 1;
    return kaikille((u) => (valinta[u] === KIELTAYTYY ? elaa(armo) : { elossa: true, sormi: valinta[u] }));
  }
  if (k.laji === 'salkku') {
    k.ottajat = uhrit.filter((u) => vastaus(u) === 1);
    const n = k.ottajat.length;
    return kaikille((u) => (!n ? elaa(true) : n === uhrit.length ? elaa(false) : k.ottajat.includes(u) ? elaa(true, KELLARIRAHAT.salkku) : elaa(false)));
  }
  if (k.laji === 'hissit') {
    const [a, b] = [0, 1].map((x) => uhrit.filter((u) => vastaus(u) === x).length);
    k.pudonneet = !a || !b ? [] : a === b ? [0, 1] : [a > b ? 0 : 1];
  }
  if (k.laji === 'mieli') {
    const sana = (u: Uid) => (kelpaaKellarissa(k, vastaus(u)) ? (vastaus(u) as string) : '');
    return kaikille((u) => elaa([...uhrit, ...t.muut].some((x) => x !== u && samaSana(sana(u), sana(x)))));
  }
  return kaikille((u) => kohtalo(k, vastaus(u), u, omat(u)));
}

/** Armonanomus: vähiten ääniä saanut kuolee. Jos kaikki saivat saman verran, kaikki säästyvät. */
export function anomustenTulos(uhrit: Uid[], aanet: Record<Uid, number>, kirjoitti: (u: Uid) => boolean): Record<Uid, Kohtalo> {
  // tyhjän paperin jättänyt on aina viimeinen
  const n = (u: Uid) => (kirjoitti(u) ? (aanet[u] ?? 0) : -1);
  const vahiten = Math.min(...uhrit.map(n));
  const tasan = uhrit.every((u) => n(u) === vahiten);
  return Object.fromEntries(uhrit.map((u) => [u, elaa(vahiten >= 0 && tasan ? true : n(u) !== vahiten)]));
}

/** Se osa kokeesta, jonka televisio ja puhelimet saavat nähdä ennen vastauksia. */
export function julkinenKellarikoe(k: Kellarikoe): Record<string, unknown> {
  const { laji } = k;
  switch (laji) {
    case 'sormi': case 'salkku': case 'hissit': case 'maljat': case 'luukut': return { laji };
    case 'puukko': return { laji, jono: k.jono };
    case 'ovet': return { laji, kyltit: k.kyltit.map(kylttiteksti), tosia: k.tosia };
    case 'mieli': case 'anomus': return { laji, aihe: k.aihe };
    case 'epaillyt': return { laji, rivit: k.rivit, kysymykset: k.kysymykset.map(({ teksti, options }) => ({ teksti, options })) };
    case 'vieraat': return { laji, tapahtumat: k.tapahtumat, vaihtoehdot: k.vaihtoehdot };
    case 'lunnas': return { laji, viesti: k.viesti };
    case 'verisana': return { laji, vihje: k.vihje, kirjaimet: k.kirjaimet };
    case 'ehdot': return { laji, ruudut: k.ruudut, saannot: k.saannot };
    case 'verta': return { laji, vauhti: k.vauhti, raja: k.raja };
    case 'nopat': return { laji, tavoite: k.tavoite };
  }
}

/** Television esityksen osat (ms): uhrin puhelin aukeaa vasta esityksen jälkeen. */
export const KELLARIESITYS = { alku: 2600, isku: 850, vieras: 1900, rivi: 3000, kirje: 8000 } as const;
export function kellarinKesto(v: { laji: string; jono?: readonly unknown[]; rivit?: readonly unknown[]; tapahtumat?: readonly unknown[] }): number {
  const E = KELLARIESITYS;
  switch (v.laji) {
    case 'puukko': return E.alku + (v.jono?.length ?? 0) * E.isku + 300;
    case 'epaillyt': return E.alku + (v.rivit?.length ?? 0) * E.rivi;
    case 'vieraat': return E.alku + (v.tapahtumat?.length ?? 0) * E.vieras;
    case 'lunnas': return E.alku + E.kirje;
    default: return 0;
  }
}
/** Vastausaika sekunteina. Lukemista ja kirjoittamista vaativissa on eniten aikaa, pelkässä valinnassa vähiten. */
export const KELLARIAJAT: Record<Kellarilaji, number> = {
  sormi: 20, puukko: 25, ovet: 45, mieli: 25, anomus: 50, epaillyt: 25, salkku: 20, hissit: 15, maljat: 15, luukut: 30, vieraat: 15, lunnas: 50, verisana: 45, ehdot: 45, verta: 25, nopat: 30,
};
/** Kello lähtee käymään, kun ohje on ehditty lukea ääneen ja televisio on esittänyt kokeen. */
export const kellarinKello = (k: Kellarikoe, ohje: string): { johdanto: number; aika: number } => ({
  johdanto: Math.max(kellarinKesto(k), 1600 + ohje.length * 75),
  aika: (KELLARIAJAT[k.laji] + (k.laji === 'ovet' && k.kyltit.length > 3 ? 10 : 0)) * 1000,
});

/** Kokeen nimi ja ohje. Ohje luetaan ääneen, joten se on valmis kokonaisuus ilman nimiä. */
const OHJEET: Record<Kellarilaji, { nimi: string; ohje: string }> = {
  sormi: { nimi: 'Sormikokoelma', ohje: 'Isäntä keräilee sormia. Anna yksi ja pääset ylös. Yksi kieltäytyjä selviää ehjänä, mutta jos kieltäytyjiä on monta, he kaikki kuolevat.' },
  puukko: { nimi: 'Puukkopeli', ohje: 'Paina mieleen, missä järjestyksessä puukko iskee sormien väliin. Toista sama. Yksi virhe vie sormen, kaksi hengen.' },
  ovet: { nimi: 'Valehtelevat ovet', ohje: 'Yksi ovi vie ulos. Muiden takana odottaa Isäntä. Lue kyltit ja päättele oikea ovi.' },
  mieli: { nimi: 'Sama ajatus', ohje: 'Kaikki kirjoittavat yhden sanan. Uhri selviää, jos joku toinen kirjoittaa saman.' },
  anomus: { nimi: 'Armonanomus', ohje: 'Kirjoita, miksi juuri sinut pitää säästää. Muut äänestävät ja vähiten ääniä saanut kuolee.' },
  epaillyt: { nimi: 'Epäillyt', ohje: 'Paina mieleen, kuka oli missä ja mikä ase kenellä oli. Lista katoaa pian ja sitten kysytään kaksi asiaa. Molemmat pitää tietää.' },
  salkku: { nimi: 'Salkku', ohje: 'Salkussa on rahaa. Jos kukaan ei ota sitä, kaikki selviävät. Jos vain osa ottaa, ottajat rikastuvat ja muut kuolevat. Jos kaikki ottavat, kaikki kuolevat.' },
  hissit: { nimi: 'Kaksi hissiä', ohje: 'Valitse hissi sanomatta sanaakaan. Täydempi hissi putoaa ja tasatilanteessa putoavat molemmat. Jos kaikki tulevat samaan hissiin, se kestää.' },
  maljat: { nimi: 'Isännän maljat', ohje: 'Valitse malja ja juo se pohjaan. Osa on myrkytetty.' },
  luukut: { nimi: 'Kellarin luukut', ohje: 'Avaa ainakin kaksi luukkua. Kahden takana odottaa Isäntä. Jokaisesta ylimääräisestä luukusta saat rahaa. Uskallatko jatkaa?' },
  vieraat: { nimi: 'Vieraskirja', ohje: 'Motelliin tulee vieraita ja osa lähtee kesken kaiken. Montako jää yöksi?' },
  lunnas: { nimi: 'Kiristyskirje', ohje: 'Lue kiristyskirje. Se katoaa pian ja sinun pitää kirjoittaa se muistista.' },
  verisana: { nimi: 'Sana seinässä', ohje: 'Joku kirjoitti seinään sanan, mutta kirjaimet menivät sekaisin. Mikä sana siinä pitäisi lukea?' },
  ehdot: { nimi: 'Isännän ehdot', ohje: 'Lue Isännän ehdot tarkasti ja valitse kaikki sallitut ruudut.' },
  verta: { nimi: 'Verenluovutus', ohje: 'Täytä veripussi merkkiviivan yli. Jos pussi halkeaa, olet itse seuraava.' },
  nopat: { nimi: 'Luunopat', ohje: 'Heitä noppaa. Päihitä Isäntä, mutta älä mene yli kahdenkymmenenyhden.' },
};
const SORMI_YKSIN = 'Isäntä keräilee sormia. Anna yksi ja pääset ylös. Jos kieltäydyt, kolikko päättää, elätkö.';
export const MYRKYTYSOHJE = 'Myrkytä salaa yksi malja. Kellarissa odottaa janoinen vieras.';
export const kellarinOhje = (laji: Kellarilaji, uhreja: number): { nimi: string; ohje: string } => (laji === 'sormi' && uhreja === 1 ? { ...OHJEET.sormi, ohje: SORMI_YKSIN } : OHJEET[laji]);
/** Kaikki kokeiden ohjeet, joita peli voi lukea ääneen. */
export const KELLARIN_OHJEET: readonly string[] = [...KELLARIKOKEET.map((x) => OHJEET[x].ohje), SORMI_YKSIN, MYRKYTYSOHJE, 'Kenet säästetään? Äänestäkää.'];
