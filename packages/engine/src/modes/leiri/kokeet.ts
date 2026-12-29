import type { Ika, Kuva, Rng, Uid } from '../../types.ts';
import { isInt, normalizeText } from '../../util.ts';

/**
 * Kummitusmökin kokeet. Väärin vastannut tiimi joutuu kokeeseen ja koe vaihtuu joka kerralla. Lapsi ja aikuinen katsovat
 * samaa esitystä, mutta aikuisen tehtävä on vaikeampi. Osa kokeista vaatii lukemista, joten ne tulevat vain aikuisille.
 */
export const KOKEET = ['arkku', 'polku', 'lepakot', 'mukit', 'kaapit', 'piilo', 'kaato', 'noppa', 'silmat', 'purkki', 'vene', 'sana', 'viesti', 'saannot'] as const;
export type KoeLaji = (typeof KOKEET)[number];
/** Näistä selviää lukematta ja kirjoittamatta. */
export const LASTEN_KOKEET: readonly KoeLaji[] = KOKEET.filter((x) => !['sana', 'viesti', 'saannot'].includes(x));

/** Mitatut kokeet: niiden tulos kertoo taidosta. Muissa ratkaisee onni tai toisten valinta. */
export const MITATTAVAT: readonly KoeLaji[] = ['arkku', 'polku', 'lepakot', 'kaato', 'silmat', 'saannot', 'sana', 'viesti'];
/** Mukautuvan vaikeuden viisi porrasta helpoimmasta vaikeimpaan; keskimmäinen on tavallinen (taito.ts). */
export const porras = <T>(portaat: readonly [T, T, T, T, T], taso: number): T => portaat[taso + 2];

export const ARKKUJA = 5;
/** Reitin ikkunat. Lapsi toistaa jonosta vain alun. */
export const POLKU: Record<Ika, readonly [number, number, number, number, number]> = { kids: [2, 2, 3, 4, 5], adults: [4, 5, 6, 7, 8] };
export const MUKEJA = 6;
export const KAAPPEJA = 9;
/** Näin monta kaappia on pakko avata ja enintään näin monta saa avata. */
export const KAAPIT = { pakko: 2, enintaan: 4 } as const;

/** Kaakaomuki: näin täynnä sen pitää vähintään olla. Sata on reuna ja yli kaatunut on aina liikaa. */
export const KAATO: Record<Ika, readonly [number, number, number, number, number]> = { kids: [55, 63, 70, 77, 84], adults: [76, 82, 88, 91, 94] };
export const KAATO_ENINTAAN = 130;
export const NOPPA_RAJA = 21;
export const NOPPIA = 21;
/** Näin suuren osan silmäparien arvio saa heittää. */
const SILMAT_VIRHE = [0.25, 0.2, 0.15, 0.12, 0.1] as const;
/** Lasten vaihtoehtojen väli */
const SILMAT_VALI = [10, 10, 10, 8, 6] as const;

export const PIILOT: readonly Kuva[] = [
  { e: 'bed', n: 'Sängyn alla' }, { e: 'barrel', n: 'Tynnyrissä' }, { e: 'grand-piano', n: 'Pianossa' }, { e: 'bathtub', n: 'Ammeessa' }, { e: 'theater-curtains', n: 'Verhon takana' },
  { e: 'fireplace', n: 'Takassa' }, { e: 'fridge', n: 'Kylmiössä' }, { e: 'wood-pile', n: 'Halkopinossa' }, { e: 'armchair', n: 'Tuolin takana' },
];

export interface Saantoruutu extends Kuva {
  /** 1–9 */
  luku: number;
}

export type Koe =
  /** Iso kummitus menee yhteen arkkuun ja pieni toiseen. Lapsi seuraa isoa, aikuinen molempia. */
  | { laji: 'arkku'; alku: [number, number]; vaihdot: [number, number][]; loppu: [number, number] }
  /** Kummitus käy ikkunoissa ja reitti toistetaan. */
  | { laji: 'polku'; jono: number[]; pituus: Record<Ika, number> }
  /** Lepakoita lentää sisään (+) ja ulos (−), välillä juoksee hiiri (0). Aikuinen laskee lepakot, lapsi hiiret. */
  | { laji: 'lepakot'; tapahtumat: number[]; vaihtoehdot: { kids: number[]; adults: number[] }; oikea: { kids: number; adults: number } }
  /** Turvassa olevat tiimit ja kummitus suolaavat kaakaomukeja. */
  | { laji: 'mukit'; suolatut: number[]; suolaajat: Record<number, string[]> }
  /** Kaapeissa piilee kaksi kummitusta. Kaksi on avattava ja jatkamalla voi voittaa askelia. */
  | { laji: 'kaapit'; aaveet: number[] }
  /** Kokeessa olevat piiloutuvat ja turvassa olevat ja kummitus etsivät yhtä aikaa. `etsityt` selviää vastauksista. */
  | { laji: 'piilo'; kummitus: number[]; etsityt: number[] }
  /** Kaada muki mahdollisimman täyteen muttei yli. `vauhti` = prosenttia sekunnissa, `raja` = pienin kelpaava prosentti. */
  | { laji: 'kaato'; vauhti: number; raja: Record<Ika, number> }
  /** Heitä noppaa niin, että summa on vähintään kummituksen tulos mutta enintään 21. Jokaisella on omat nopat. */
  | { laji: 'noppa'; tavoite: number; nopat: Record<Uid, number[]> }
  /** Pimeässä vilahtaa silmäpareja: montako? Aikuisen arvio saa heittää osuuden `virhe`. */
  | { laji: 'silmat'; kohdat: [number, number][]; vaihtoehdot: number[]; virhe: number }
  /** Piparipurkki: jos kukaan ei ota, kaikki selviävät. Yksin ottanut hyötyy, mutta jos kaikki ottavat, kaikki häviävät. */
  | { laji: 'purkki'; ottajat: string[] }
  /** Kaksi venettä: samassa veneessä kaikki selviävät, muuten täydempi uppoaa. */
  | { laji: 'vene'; uponneet: number[] }
  | { laji: 'saannot'; ruudut: Saantoruutu[]; saannot: string[]; oikeat: number[] }
  | { laji: 'sana'; sana: string; vihje: string; kirjaimet: string }
  /** `virheita` = näin monta kirjainta saa olla pielessä: kirjoitusvirheet eivät haittaa, puuttuva sana haittaa */
  | { laji: 'viesti'; viesti: string; virheita: number };

/** Sana ja vihje. Kirjaimista saa vain yhden järkevän sanan. */
export const SANAT = `KYNTTILÄ|Palaa pimeässä
LUURANKO|Jokaisella on sellainen sisällään
HÄMÄHÄKKI|Asuu nurkassa eikä maksa vuokraa
LEPAKKO|Nukkuu pää alaspäin
NAAMIAISET|Juhlat, joissa kukaan ei ole oma itsensä
VAMPYYRI|Ei tilaa valkosipulia
TAIKAVIITTA|Sen alla ei näy kukaan
PIMEÄNPELKO|Syy nukkua valot päällä
TUULIVIIRI|Narisee katolla ja vaihtaa suuntaa
SALAKÄYTÄVÄ|Kirjahyllyn takana elokuvissa
MUSTEPULLO|Vanhan kirjoituspöydän vaarallisin esine
OVENKAHVA|Siihen tartutaan ennen kiljaisua
PAKOREITTI|Tätä te etsitte juuri nyt
UKKONEN|Kuuluu aina, kun sähköt katkeavat
KELLOTAULU|Näyttää puolta yötä
VERHOTANKO|Siinä roikkuu se, minkä takana joku seisoo
MUOTOKUVA|Seinällä ja silmät seuraavat
KOPUTUS|Kuuluu ovelta, vaikka ketään ei ole
PUUJALKA|Merirosvon askel ei ole hiljainen
AMULETTI|Kaulassa suojelemassa pahalta`.split('\n').map((r) => r.split('|') as [string, string]);

/** Kummituksen viestit: näkyvät hetken ja ne kirjoitetaan muistista. Vastauksen enimmäispituus on 60 merkkiä. */
export const VIESTIT = `Kolme märkää villasukkaa vaeltaa vintillä keskiyöllä.
Seitsemäs porras narisee, mutta kahdeksas puree.
Joku söi kinkun ja se joku katsoo nyt teitä.
Vihreä nojatuoli valehtelee aina keskiviikkoisin.
Kellarissa asuu Pertti, eikä Pertti pidä vieraista.
Neljä mustaa kissaa pelaa korttia lukitussa kylmiössä.
Peilissä on yksi teistä liikaa, laskekaa uudestaan.
Vanha piano soittaa väärin, koska sillä on nälkä.
Lainasin hammasharjaasi, terveisin sängyn alta.
Tuulikaapin saappaat kävelivät yöllä naapuriin.
Yhdeksän harmaata hiirtä äänesti teidät ulos.`.split('\n');

export type Tasot = Record<Ika, number>;

function uusiArkku(rng: Rng, lapsia: boolean, vaikeus: number, taso: Tasot): Koe {
  const [a, b] = rng.shuffle([0, 1, 2, 3, 4]);
  const iso = { nyt: a };
  const pieni = { nyt: b };
  const vaihdot: [number, number][] = [];
  const n = 9 + Math.min(3, vaikeus) + (vaikeus ? taso.adults : taso.kids);
  // iso kummitus liikkuu harvemmin silloin, kun lapsi seuraa sitä
  const isonVuorot = new Set(rng.shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, lapsia ? porras([2, 2, 3, 4, 5], taso.kids) : 5));
  for (let k = 0; k < n; k++) {
    const x = isonVuorot.has(k) ? iso.nyt : k % 3 === 2 ? rng.pick([0, 1, 2, 3, 4].filter((i) => i !== iso.nyt)) : pieni.nyt;
    const y = rng.pick([0, 1, 2, 3, 4].filter((i) => i !== x && (isonVuorot.has(k) || i !== iso.nyt)));
    vaihdot.push([x, y]);
    for (const h of [iso, pieni]) h.nyt = h.nyt === x ? y : h.nyt === y ? x : h.nyt;
  }
  return { laji: 'arkku', alku: [a, b], vaihdot, loppu: [iso.nyt, pieni.nyt] };
}

function uusiPolku(rng: Rng, taso: Tasot): Koe {
  const kids = porras(POLKU.kids, taso.kids);
  // lapsi toistaa vain alun, joten reitti jatkuu aina vielä sen jälkeen
  const adults = Math.max(porras(POLKU.adults, taso.adults), kids + 1);
  // sama ikkuna ei toistu
  return { laji: 'polku', jono: rng.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, adults), pituus: { kids, adults } };
}

/** Peräkkäiset luvut, joiden joukossa oikea on satunnaisella paikalla. */
function vaihtoehdot(rng: Rng, oikea: number, n: number): number[] {
  const alku = Math.max(0, oikea - rng.int(n));
  return Array.from({ length: n }, (_, i) => alku + i);
}

export function uusiLepakot(rng: Rng, taso: Tasot): Extract<Koe, { laji: 'lepakot' }> {
  const lepakot = [3 + rng.int(4)];
  let n = lepakot[0];
  while (lepakot.length < 7 + taso.adults) {
    // ensin sisään, sitten vuorotellen: aina jää joku mökkiin
    const ulos = lepakot.length % 2 === 1;
    const m = ulos ? 1 + rng.int(Math.min(4, n - 1)) : 2 + rng.int(4);
    lepakot.push(ulos ? -m : m);
    n += ulos ? -m : m;
  }
  const vahiten = porras([1, 2, 2, 3, 3], taso.kids);
  const paikkoja = lepakot.slice(1).map((_, i) => i + 1);
  const hiiria = Math.min(paikkoja.length, vahiten + rng.int(3));
  const paikat = new Set(rng.shuffle(paikkoja).slice(0, hiiria));
  const tapahtumat = lepakot.flatMap((x, i) => (paikat.has(i) ? [0, x] : [x]));
  return { laji: 'lepakot', tapahtumat, oikea: { kids: hiiria, adults: n }, vaihtoehdot: { kids: [0, 1, 2, 3].map((x) => vahiten + x), adults: vaihtoehdot(rng, n, 6) } };
}

/** Sekoitettu sana, jota ei ole vielä nähty. */
export function uusiSana(rng: Rng, kaytetyt: string[], taso: number, sanat: readonly [string, string][] = SANAT): Extract<Koe, { laji: 'sana' }> {
  const uudet = sanat.filter(([x]) => !kaytetyt.includes(x));
  // lyhyt sana on helpompi selvittää kuin pitkä
  const sopivat = uudet.filter(([x]) => (taso < 0 ? x.length < 9 : taso > 0 ? x.length > 9 : true));
  const [sana, vihje] = rng.pick(sopivat.length ? sopivat : uudet.length ? uudet : sanat);
  let kirjaimet = sana;
  while (kirjaimet === sana) kirjaimet = rng.shuffle([...sana]).join('');
  return { laji: 'sana', sana, vihje, kirjaimet };
}

function uudetSilmat(rng: Rng, taso: Tasot): Koe {
  const n = 16 + rng.int(25);
  // tasainen ruudukko, josta poikkeillaan hieman: silmäparit eivät mene päällekkäin
  const kohdat = rng.shuffle(Array.from({ length: 60 }, (_, i) => i)).slice(0, n).map((i): [number, number] => [(i % 10) * 10 + 1 + rng.int(4), Math.floor(i / 10) * 16 + 3 + rng.int(6)]);
  const v = porras(SILMAT_VALI, taso.kids);
  return { laji: 'silmat', kohdat, virhe: porras(SILMAT_VIRHE, taso.adults), vaihtoehdot: rng.pick([[n - v, n, n + v], [n, n + v, n + 2 * v], n > 24 ? [n - 2 * v, n - v, n] : [n - v, n, n + v]]) };
}

const RUUDUT: readonly (Kuva & { elain?: true; lentaa?: true; ruoka?: true })[] = [
  { e: 'bat', n: 'Lepakko', elain: true, lentaa: true }, { e: 'owl', n: 'Pöllö', elain: true, lentaa: true }, { e: 'dragonfly', n: 'Sudenkorento', elain: true, lentaa: true },
  { e: 'feline', n: 'Kissa', elain: true }, { e: 'mouse', n: 'Hiiri', elain: true }, { e: 'snake', n: 'Käärme', elain: true }, { e: 'frog', n: 'Sammakko', elain: true },
  { e: 'pumpkin', n: 'Kurpitsa', ruoka: true }, { e: 'cheese-wedge', n: 'Juusto', ruoka: true }, { e: 'mushroom', n: 'Sieni', ruoka: true }, { e: 'banana', n: 'Banaani', ruoka: true },
  { e: 'key', n: 'Avain' }, { e: 'umbrella', n: 'Sateenvarjo' }, { e: 'old-lantern', n: 'Lyhty' }, { e: 'crystal-ball', n: 'Kristallipallo' }, { e: 'broom', n: 'Luuta' },
];
/** Ryhmä vaihtoehtoisia kieltoja: jokaisesta ryhmästä tulee mukaan enintään yksi. */
export type Saantoryhma<R> = readonly (readonly [string, (r: R & { luku: number; paikka: number }) => boolean])[];
type Ruutu = (typeof RUUDUT)[number];
/** Kaksi tai kolme kieltoa ja lopuksi poikkeus, joka kumoaa ne. */
const SAANNOT: readonly Saantoryhma<Ruutu>[] = [
  [['Valitkaa vain parillisia numeroita.', (r) => r.luku % 2 === 0], ['Valitkaa vain parittomia numeroita.', (r) => r.luku % 2 === 1], ['Älkää valitko numeroa, joka on suurempi kuin 6.', (r) => r.luku <= 6], ['Älkää valitko numeroa, joka on pienempi kuin 4.', (r) => r.luku >= 4]],
  [['Älkää valitko mitään, mikä osaa lentää.', (r) => !r.lentaa], ['Älkää valitko ruokaa.', (r) => !r.ruoka], ['Älkää valitko esineitä.', (r) => !!(r.elain || r.ruoka)], ['Älkää valitko eläimiä.', (r) => !r.elain]],
  [['Älkää koskeko ylimpään riviin.', (r) => r.paikka > 2], ['Älkää koskeko alimpaan riviin.', (r) => r.paikka < 6], ['Älkää koskeko nurkkiin.', (r) => ![0, 2, 6, 8].includes(r.paikka)], ['Älkää koskeko keskimmäiseen ruutuun.', (r) => r.paikka !== 4]],
];
export function saantotehtava<R extends Kuva>(rng: Rng, kaikki: readonly R[], ryhmat: readonly Saantoryhma<R>[], maara: number, sallittuja: number, poikkeusteksti: (luku: number) => string): Extract<Koe, { laji: 'saannot' }> {
  for (;;) {
    const luvut = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    const ruudut = rng.shuffle(kaikki).slice(0, 9).map((r, paikka) => ({ ...r, luku: luvut[paikka], paikka }));
    const saannot = rng.shuffle(ryhmat.map((x) => rng.pick(x))).slice(0, maara);
    const sallitut = ruudut.filter((r) => saannot.every(([, ok]) => ok(r)));
    // jokaisen säännön pitää vaikuttaa ja valittavaa pitää jäädä
    if (sallitut.length < sallittuja || sallitut.length > 4 || saannot.some((_, i) => ruudut.filter((r) => saannot.every(([, ok], j) => j === i || ok(r))).length === sallitut.length)) continue;
    const poikkeus = rng.pick(ruudut.filter((r) => !sallitut.includes(r)));
    return {
      laji: 'saannot', ruudut: ruudut.map(({ e, n, luku }) => ({ e, n, luku })),
      saannot: [...saannot.map(([x]) => x), poikkeusteksti(poikkeus.luku)],
      oikeat: [...sallitut, poikkeus].map((r) => r.paikka).sort((a, b) => a - b),
    };
  }
}
const uudetSaannot = (rng: Rng, taso: number): Koe =>
  saantotehtava(rng, RUUDUT, SAANNOT, taso < 0 ? 2 : 3, taso > 0 ? 2 : 1, (n) => `Numero ${n} on valittava, vaikka muut säännöt kieltäisivät sen.`);

export interface Koetilanne {
  /** kokeessa olevat laitteet tiimeittäin */
  tiimit: Record<string, Uid[]>;
  /** muiden tiimien laitteet */
  turvassa: Uid[];
  lapsi: (u: Uid) => boolean;
  /** ikäryhmien taidot aiempien kokeiden perusteella (taito.ts) */
  taso?: Tasot;
}

/** Osa kokeista vaatii vastapelureita. */
function sopii(x: KoeLaji, t: Koetilanne): boolean {
  if (x === 'purkki') return Object.values(t.tiimit).filter((u) => u.length).length > 1;
  if (x === 'vene') return Object.values(t.tiimit).flat().length > 2;
  return true;
}

/** Uusi koe. `kaytetyt` kertoo jo nähdyt lajit, sanat ja viestit: mikään ei toistu ennen kuin on pakko. */
export function uusiKoe(rng: Rng, kaytetyt: string[], t: Koetilanne): Koe {
  const uids = Object.values(t.tiimit).flat();
  const lapsia = uids.some(t.lapsi);
  const aikuisia = uids.some((u) => !t.lapsi(u));
  const sopivat = (lapsia ? LASTEN_KOKEET : KOKEET).filter((x) => sopii(x, t));
  const uudet = sopivat.filter((x) => !kaytetyt.includes(x));
  // kun kaikki on nähty, sama koe ei tule ainakaan heti uudestaan
  const viimeksi = kaytetyt.filter((x) => (KOKEET as readonly string[]).includes(x)).at(-1);
  const laji = rng.pick(uudet.length ? uudet : sopivat.filter((x) => x !== viimeksi));
  const monesko = kaytetyt.filter((x) => x === laji).length;
  if (!uudet.length) for (const x of sopivat) if (x !== laji) kaytetyt.splice(0, kaytetyt.length, ...kaytetyt.filter((y) => y !== x));
  kaytetyt.push(laji);
  const taso = t.taso ?? { kids: 0, adults: 0 };
  switch (laji) {
    case 'arkku': return uusiArkku(rng, lapsia, aikuisia ? monesko + 1 : 0, taso);
    case 'polku': return uusiPolku(rng, taso);
    case 'lepakot': return uusiLepakot(rng, taso);
    case 'mukit': return { laji, suolatut: [], suolaajat: {} };
    case 'kaapit': return { laji, aaveet: rng.shuffle(Array.from({ length: KAAPPEJA }, (_, i) => i)).slice(0, 2) };
    case 'piilo': return { laji, kummitus: rng.shuffle(PIILOT.map((_, i) => i)).slice(0, 3), etsityt: [] };
    case 'kaato': return { laji, vauhti: 16 + rng.int(14), raja: { kids: porras(KAATO.kids, taso.kids), adults: porras(KAATO.adults, taso.adults) } };
    case 'noppa': return { laji, tavoite: 15 + rng.int(4), nopat: Object.fromEntries(uids.map((u) => [u, Array.from({ length: NOPPIA }, () => 1 + rng.int(6))])) };
    case 'silmat': return uudetSilmat(rng, taso);
    case 'purkki': return { laji, ottajat: [] };
    case 'vene': return { laji, uponneet: [] };
    case 'saannot': return uudetSaannot(rng, taso.adults);
    case 'sana': {
      const k = uusiSana(rng, kaytetyt, taso.adults);
      kaytetyt.push(k.sana);
      return k;
    }
    case 'viesti': {
      const viesti = rng.pick(VIESTIT.filter((x) => !kaytetyt.includes(x)));
      kaytetyt.push(viesti);
      return { laji, viesti, virheita: porras([6, 4, 3, 3, 2], taso.adults) };
    }
  }
}

/**
 * Mukit suolataan: jokainen turvassa oleva valitsee yhden ja kummitus suolaa niin, että suolaisia on ainakin kaksi.
 * Puhtaita jää aina vähintään kaksi: jos suolattuja olisi enemmän, vähiten valitut jäävät suolaamatta.
 */
export function suolaa(rng: Rng, valinnat: [uid: string, muki: number][]): { suolatut: number[]; suolaajat: Record<number, string[]> } {
  const suolaajat: Record<number, string[]> = {};
  for (const [u, m] of valinnat) (suolaajat[m] ??= []).push(u);
  const valitut = Object.keys(suolaajat).map(Number).sort((a, b) => suolaajat[b].length - suolaajat[a].length).slice(0, MUKEJA - 2);
  const loput = rng.shuffle(Array.from({ length: MUKEJA }, (_, i) => i).filter((i) => !valitut.includes(i)));
  while (valitut.length < 2) valitut.push(loput.pop()!);
  return { suolatut: valitut.sort((a, b) => a - b), suolaajat };
}

/** Muutosten määrä kahden tekstin välillä. */
export function etaisyys(a: string, b: string): number {
  let rivi = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const uusi = [i];
    for (let j = 1; j <= b.length; j++) uusi[j] = Math.min(rivi[j] + 1, uusi[j - 1] + 1, rivi[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    rivi = uusi;
  }
  return rivi[b.length];
}
export const samat = (a: readonly number[], b: readonly number[]) => a.length === b.length && a.every((x, i) => x === b[i]);
export const lukuja = (raw: unknown, n: number): raw is number[] => Array.isArray(raw) && raw.every((x) => isInt(x) && x >= 0 && x < n) && new Set(raw).size === raw.length;

/** Kelpaako vastaus kokeeseen (oikeellisuudesta riippumatta). */
export function kelpaaKokeeseen(k: Koe, raw: unknown, lapsi: boolean): boolean {
  switch (k.laji) {
    case 'arkku': return lapsi ? isInt(raw) && raw >= 0 && raw < ARKKUJA : lukuja(raw, ARKKUJA) && raw.length === 2;
    case 'polku': return lukuja(raw, 9) && raw.length === k.pituus[lapsi ? 'kids' : 'adults'];
    case 'lepakot': return isInt(raw) && k.vaihtoehdot[lapsi ? 'kids' : 'adults'].includes(raw);
    case 'mukit': return isInt(raw) && raw >= 0 && raw < MUKEJA;
    case 'kaapit': return lukuja(raw, KAAPPEJA) && raw.length >= 1 && raw.length <= KAAPIT.enintaan;
    case 'piilo': return isInt(raw) && raw >= 0 && raw < PIILOT.length;
    case 'kaato': return isInt(raw) && raw >= 0 && raw <= KAATO_ENINTAAN;
    case 'noppa': return isInt(raw) && raw >= 1 && raw <= NOPPIA;
    case 'silmat': return lapsi ? isInt(raw) && k.vaihtoehdot.includes(raw) : isInt(raw) && raw >= 0 && raw <= 99;
    case 'purkki': case 'vene': return raw === 0 || raw === 1;
    case 'saannot': return lukuja(raw, 9) && raw.length > 0;
    case 'sana': case 'viesti': return typeof raw === 'string' && raw.length <= 60;
  }
}

/** Montako askelta laitteen vastaus liikuttaa: −1 = epäonnistui, 0 = selvisi, enemmän = uhkarohkeus palkittiin. */
export function kokeenTulos(k: Koe, raw: unknown, lapsi: boolean, uid: Uid = ''): number {
  if (!kelpaaKokeeseen(k, raw, lapsi)) return -1;
  const ok = (x: boolean) => (x ? 0 : -1);
  switch (k.laji) {
    case 'arkku': return ok(lapsi ? raw === k.loppu[0] : samat([...(raw as number[])].sort(), [...k.loppu].sort()));
    // aikuisen reitistä yksi ikkuna saa mennä väärin
    case 'polku': return ok((raw as number[]).filter((x, i) => x !== k.jono[i]).length <= (lapsi ? 0 : 1));
    case 'lepakot': return ok(raw === k.oikea[lapsi ? 'kids' : 'adults']);
    case 'mukit': return ok(!k.suolatut.includes(raw as number));
    case 'kaapit': {
      const x = raw as number[];
      return x.length < KAAPIT.pakko || x.some((i) => k.aaveet.includes(i)) ? -1 : x.length - KAAPIT.pakko;
    }
    case 'piilo': return ok(!k.etsityt.includes(raw as number));
    case 'kaato': return ok((raw as number) <= 100 && (raw as number) >= k.raja[lapsi ? 'kids' : 'adults']);
    case 'noppa': {
      const summa = noppasumma(k.nopat[uid] ?? [], raw as number);
      // tasan 21 palkitaan askeleella
      return summa === NOPPA_RAJA ? 1 : ok(summa < NOPPA_RAJA && summa >= k.tavoite);
    }
    case 'silmat': return ok(lapsi ? raw === k.kohdat.length : Math.abs((raw as number) - k.kohdat.length) <= Math.ceil(k.kohdat.length * k.virhe));
    case 'purkki': return -1;
    case 'vene': return ok(!k.uponneet.includes(raw as number));
    case 'saannot': return ok(samat([...(raw as number[])].sort(), k.oikeat));
    case 'sana': return ok(normalizeText(raw as string) === normalizeText(k.sana));
    case 'viesti': return ok(etaisyys(normalizeText(raw as string), normalizeText(k.viesti)) <= k.virheita);
  }
}

export const noppasumma = (nopat: readonly number[], n: number): number => nopat.slice(0, n).reduce((a, b) => a + b, 0);

/** Kaikkien kokeessa olevien tiimien tulokset. Täydentää kokeeseen sen, mikä selviää vasta vastauksista (etsityt paikat, uponneet veneet). */
export function kokeenTulokset(k: Koe, vastaus: (u: Uid) => unknown, t: Koetilanne): Record<string, number> {
  const uids = Object.values(t.tiimit).flat();
  const kelvot = (x: Uid[]) => x.map((u) => vastaus(u)).filter((r): r is number => kelpaaKokeeseen(k, r, false));
  if (k.laji === 'piilo') {
    // turvassa olevat valitsevat etsittävät paikat; kummitus etsii aina yhdestä ja kolmesta, jos kukaan muu ei etsi
    const haut = kelvot(t.turvassa);
    const suosio = (x: number) => haut.filter((y) => y === x).length;
    const omat = [...new Set(haut)].sort((a, b) => suosio(b) - suosio(a)).slice(0, 3);
    k.etsityt = [...new Set([...omat, ...k.kummitus.slice(0, omat.length ? 1 : 3)])];
  }
  if (k.laji === 'vene') {
    const [a, b] = [0, 1].map((x) => kelvot(uids).filter((y) => y === x).length);
    k.uponneet = !a || !b ? [] : a === b ? [0, 1] : [a > b ? 0 : 1];
  }
  if (k.laji === 'purkki') {
    // tiimi ottaa, jos enemmistö sen laitteista haluaa
    const tiimit = Object.keys(t.tiimit).filter((x) => t.tiimit[x].length);
    k.ottajat = tiimit.filter((x) => t.tiimit[x].filter((u) => vastaus(u) === 1).length * 2 > t.tiimit[x].length);
    const { ottajat } = k;
    return Object.fromEntries(tiimit.map((x) => [x, !ottajat.length ? 0 : ottajat.length === tiimit.length || !ottajat.includes(x) ? -1 : 1]));
  }
  return Object.fromEntries(Object.entries(t.tiimit).map(([id, x]) => {
    // puolet laitteista riittää; uhkarohkeat palkitaan keskiarvon mukaan
    const tulokset = x.map((u) => kokeenTulos(k, vastaus(u), t.lapsi(u), u));
    const selvinneet = tulokset.filter((n) => n >= 0);
    return [id, tulokset.length && selvinneet.length * 2 >= tulokset.length ? Math.round(selvinneet.reduce((a, b) => a + b, 0) / tulokset.length) : -1];
  }));
}

/** Se osa kokeesta, jonka televisio ja puhelimet saavat nähdä ennen vastauksia. */
export function julkinenKoe(k: Koe): Record<string, unknown> {
  switch (k.laji) {
    case 'arkku': return { laji: k.laji, alku: k.alku, vaihdot: k.vaihdot };
    case 'polku': return { laji: k.laji, jono: k.jono, pituus: k.pituus };
    case 'lepakot': return { laji: k.laji, tapahtumat: k.tapahtumat, vaihtoehdot: k.vaihtoehdot };
    case 'mukit': case 'kaapit': case 'purkki': case 'vene': return { laji: k.laji };
    case 'piilo': return { laji: k.laji, paikat: PIILOT };
    case 'kaato': return { laji: k.laji, vauhti: k.vauhti, raja: k.raja };
    case 'noppa': return { laji: k.laji, tavoite: k.tavoite };
    case 'silmat': return { laji: k.laji, kohdat: k.kohdat, vaihtoehdot: k.vaihtoehdot };
    case 'saannot': return { laji: k.laji, ruudut: k.ruudut, saannot: k.saannot };
    case 'sana': return { laji: k.laji, vihje: k.vihje, kirjaimet: k.kirjaimet };
    case 'viesti': return { laji: k.laji, viesti: k.viesti };
  }
}

export type Koeohje = { yhdessa?: string; kids?: string; adults?: string };
const LUVUT = ['kaksi', 'kolme', 'neljä', 'viisi', 'kuusi', 'seitsemän', 'kahdeksan'];
const reittiohje = (n: Record<Ika, number>): Koeohje => ({
  kids: `Muistakaa ${LUVUT[n.kids - 2]} ensimmäistä ikkunaa järjestyksessä.`,
  adults: `Muistakaa koko reitti: ${LUVUT[n.adults - 2]} ikkunaa oikeassa järjestyksessä. Yksi saa mennä väärin.`,
});
/** Kokeen lyhyt ohje luetaan ääneen. */
const OHJEET: Record<Exclude<KoeLaji, 'polku'>, Koeohje> = {
  arkku: { kids: 'Seuratkaa isoa kummitusta. Mihin arkkuun se jää?', adults: 'Seuratkaa molempia kummituksia. Mihin arkkuihin ne jäävät?' },
  lepakot: { kids: 'Laskekaa hiiret. Montako hiirtä juoksee ohi?', adults: 'Lepakoita lentää sisään ja ulos. Montako jää mökkiin?' },
  mukit: { yhdessa: 'Valitkaa muki ja juokaa. Osassa on suolaa!' },
  kaapit: { yhdessa: 'Avatkaa ainakin kaksi kaappia. Kahdessa piilee kummitus. Uskallatteko jatkaa?' },
  piilo: { yhdessa: 'Piiloutukaa! Turvassa olevat tiimit ja kummitus etsivät teitä.' },
  kaato: { yhdessa: 'Kaatakaa muki niin täyteen kuin uskallatte, mutta ei yli. Vaahto peittää lopun näkyvistä.' },
  noppa: { yhdessa: 'Heittäkää noppaa. Päihittäkää kummitus, mutta älkää menkö yli kahdenkymmenenyhden.' },
  silmat: { yhdessa: 'Pimeässä vilahtaa silmiä. Montako olentoa siellä on?' },
  purkki: { yhdessa: 'Otatteko viimeisen piparin? Jos kukaan ei ota, kaikki pääsevät pakoon. Jos vain osa ottaa, ottajat etenevät ja muut jäävät kiinni. Jos kaikki ottavat, kaikki jäävät kiinni.' },
  vene: { yhdessa: 'Valitkaa vene puhumatta. Jos kaikki tulevat samaan veneeseen, kaikki pääsevät pakoon. Muuten täydempi vene uppoaa.' },
  saannot: { yhdessa: 'Lukekaa säännöt tarkasti ja valitkaa kaikki sallitut ruudut.' },
  sana: { yhdessa: 'Kummitus sotki kirjaimet. Mikä sana tästä pitäisi tulla?' },
  viesti: { yhdessa: 'Lukekaa kummituksen viesti. Se katoaa pian ja teidän pitää kirjoittaa se muistista.' },
};
export const kokeenOhje = (k: { laji: KoeLaji; pituus?: Record<Ika, number> }): Koeohje => (k.laji === 'polku' ? reittiohje(k.pituus!) : OHJEET[k.laji]);
/** Kaikki ohjeet, joita peli voi lukea ääneen. */
export const KOKEIDEN_OHJEET: readonly Koeohje[] = [...Object.values(OHJEET), ...LUVUT.map((_, i) => reittiohje({ kids: Math.min(i + 2, 5), adults: Math.max(i + 2, 4) }))];
