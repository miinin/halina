import type { Ika, Kuva, Rng, Uid } from '../../types.ts';
import { isInt, normalizeText } from '../../util.ts';

/**
 * Kummitusmökin leikit. Kummituksella on tylsää, joten joka toisessa huoneessa se keksii leikin, jota kaikki tiimit
 * leikkivät yhtä aikaa. Lapsi ja aikuinen katsovat samaa esitystä, mutta aikuisen tehtävä on vaikeampi. Kukaan ei joudu
 * leikkiin rangaistuksena. Osa leikeistä vaatii lukemista tai monen säännön punnitsemista, joten ne tulevat vain aikuisille.
 */
export const KOKEET = ['arkku', 'polku', 'lepakot', 'kaapit', 'piilo', 'kaato', 'silmat', 'vene', 'varjo', 'juhlat', 'avain', 'langat', 'sana', 'viesti', 'saannot', 'purkki'] as const;
export type KoeLaji = (typeof KOKEET)[number];
/** Näistä selviää lukematta ja kirjoittamatta. */
export const LASTEN_KOKEET: readonly KoeLaji[] = KOKEET.filter((x) => !['sana', 'viesti', 'saannot', 'purkki'].includes(x));

/** Mitatut leikit: niiden tulos kertoo taidosta. Muissa ratkaisee onni tai toisten valinta. */
export const MITATTAVAT: readonly KoeLaji[] = KOKEET.filter((x) => !['piilo', 'vene', 'purkki'].includes(x));
/** Mukautuvan vaikeuden viisi porrasta helpoimmasta vaikeimpaan; keskimmäinen on tavallinen (taito.ts). */
export const porras = <T>(portaat: readonly [T, T, T, T, T], taso: number): T => portaat[taso + 2];

export const ARKKUJA = 5;
/** Reitin ikkunat. Lapsi toistaa jonosta vain alun. */
export const POLKU: Record<Ika, readonly [number, number, number, number, number]> = { kids: [2, 2, 3, 4, 5], adults: [4, 5, 6, 7, 8] };
export const KAAPPEJA = 9;
/** Näin monen tavaran paikan aikuinen painaa mieleen. */
const KAAPPITAVAROITA = [2, 3, 4, 4, 5] as const;
/** Näin monta kuvaa varjossa on päällekkäin ja näin monesta aikuinen valitsee. */
const VARJOSSA = [2, 3, 3, 4, 4] as const;
const VARJOVAIHTOEHTOJA = 9;
/** Lankojen määrä sotkussa */
const LANKOJA = [5, 5, 6, 6, 7] as const;
/** Kummitus kurkistaa näin moneen täyteen piiloon. */
const PIILOJA_LOYTYY = 2;
/** Lukon kolojen määrä ja syvyydet 0–3 */
export const AVAIN = { hampaita: 5, korkeus: 3 } as const;

/** Kaakaomuki: näin täynnä sen pitää vähintään olla. Sata on reuna ja yli kaatunut on aina liikaa. */
export const KAATO: Record<Ika, readonly [number, number, number, number, number]> = { kids: [55, 63, 70, 77, 84], adults: [76, 82, 88, 91, 94] };
export const KAATO_ENINTAAN = 130;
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
  /** Kaapin ovet käyvät auki yksi kerrallaan. Lapsi muistaa kummituksen paikan, aikuinen etukäteen kerrottujen tavaroiden paikat. */
  | { laji: 'kaapit'; sisalto: string[]; avaukset: number[]; haettavat: Kuva[]; oikea: { kids: number; adults: number[] } }
  /** Kaikki piiloutuvat. Jos samassa piilossa on monta, siellä kikatetaan ja kummitus löytää täysimmät piilot. */
  | { laji: 'piilo'; loydetyt: number[] }
  /** Kaada muki mahdollisimman täyteen muttei yli. `vauhti` = prosenttia sekunnissa, `raja` = pienin kelpaava prosentti. */
  | { laji: 'kaato'; vauhti: number; raja: Record<Ika, number> }
  /** Pimeässä vilahtaa silmäpareja: montako? Aikuisen arvio saa heittää osuuden `virhe`. */
  | { laji: 'silmat'; kohdat: [number, number][]; vaihtoehdot: number[]; virhe: number }
  /** Piparipurkki: jos kukaan ei ota, kaikki onnistuvat. Jos vain osa ottaa, vain ottajat onnistuvat, mutta kaikki eivät saa ottaa. */
  | { laji: 'purkki'; ottajat: string[] }
  /** Kaksi venettä: samassa veneessä kaikki onnistuvat, muuten täydempi uppoaa. */
  | { laji: 'vene'; uponneet: number[] }
  /** Monta kuvaa samassa varjossa. Lapsi tunnistaa yhden, aikuinen kaikki. `osat` on piirretty prosentteina varjon keskeltä. */
  | { laji: 'varjo'; osat: Varjopala[]; vaihtoehdot: Record<Ika, Kuva[]>; oikea: { kids: number; adults: number[] } }
  /** Kummitusten juhlat: lapsi laskee yhden asun, aikuinen niiden yhdistelmän. Vieras on lista asuista. */
  | { laji: 'juhlat'; vieraat: Asu[][]; ehto: { kids: Asu; adults: Asuehto }; vaihtoehdot: Record<Ika, number[]>; oikea: Record<Ika, number> }
  /** Avaimen hampaiden pitää täyttää lukon kolot. */
  | { laji: 'avain'; lukko: number[]; vaihtoehdot: Record<Ika, number[][]>; oikea: Record<Ika, number> }
  /** Sotkuiset langat. `vaihdot` on taso kerrallaan ne kohdat, joissa vierekkäiset langat vaihtavat paikkaa. `alku` = ison ja pienen kummituksen lanka. */
  | { laji: 'langat'; maara: number; vaihdot: number[][]; alku: [number, number]; paat: Kuva[]; loppu: [number, number] }
  | { laji: 'saannot'; ruudut: Saantoruutu[]; saannot: string[]; oikeat: number[] }
  | { laji: 'sana'; sana: string; vihje: string; kirjaimet: string }
  /** `virheita` = näin monta kirjainta saa olla pielessä: kirjoitusvirheet eivät haittaa, puuttuva sana haittaa */
  | { laji: 'viesti'; viesti: string; virheita: number };

export interface Varjopala {
  e: string;
  x: number;
  y: number;
  kulma: number;
  peili: boolean;
}
export const ASUT = ['hattu', 'huivi', 'lasit', 'lyhty'] as const;
export type Asu = (typeof ASUT)[number];
/** Aikuisen laskuehto: kaikki `on`-asut ja ei yhtään `ei`-asua tai tasan toinen `joko`-asuista. */
export type Asuehto = { on: Asu[]; ei: Asu[] } | { joko: [Asu, Asu] };
const ASUNIMET: Record<Asu, { on: string; ei: string }> = {
  hattu: { on: 'hattu', ei: 'hattua' }, huivi: { on: 'huivi', ei: 'huivia' }, lasit: { on: 'silmälasit', ei: 'silmälaseja' }, lyhty: { on: 'lyhty', ei: 'lyhtyä' },
};
export const lastenJuhlakysymys = (a: Asu): string => `Monellako kummituksella on ${ASUNIMET[a].on}?`;
export function juhlakysymys(x: Asuehto): string {
  if ('joko' in x) return `Monellako on joko ${ASUNIMET[x.joko[0]].on} tai ${ASUNIMET[x.joko[1]].on}, mutta ei molempia?`;
  return `Monellako on ${x.on.map((a) => ASUNIMET[a].on).join(' ja ')}${x.ei.length ? `, mutta ei ${x.ei.map((a) => ASUNIMET[a].ei).join(' eikä ')}` : ''}?`;
}
export const sopiiEhtoon = (asut: readonly Asu[], x: Asuehto): boolean =>
  'joko' in x ? asut.includes(x.joko[0]) !== asut.includes(x.joko[1]) : x.on.every((a) => asut.includes(a)) && !x.ei.some((a) => asut.includes(a));

/** Kuvat, jotka tunnistaa pelkästä ääriviivasta. */
export const VARJOKUVAT: readonly Kuva[] = `cat|Kissa
sitting-dog|Koira
umbrella|Sateenvarjo
teapot|Teekannu
guitar|Kitara
key|Avain
boots|Saappaat
top-hat|Silinterihattu
rabbit|Jänis
snail|Etana
elephant|Norsu
duck|Ankka
dutch-bike|Polkupyörä
hedgehog|Siili
mushroom|Sieni
scissors|Sakset
cactus|Kaktus
owl|Pöllö
snowman|Lumiukko
sailboat|Purjevene
butterfly|Perhonen
trumpet|Trumpetti
ladder|Tikkaat
anchor|Ankkuri
penguin|Pingviini
watering-can|Kastelukannu
squirrel|Orava
airplane|Lentokone
rooster|Kukko
turtle|Kilpikonna
kangaroo|Kenguru
candle-holder|Kynttilänjalka`.split('\n').map((r) => r.split('|')).map(([e, n]) => ({ e, n }));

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

/** Kaapit avautuvat satunnaisessa järjestyksessä: yhdessä on kummitus, muissa tavaroita. */
function uudetKaapit(rng: Rng, taso: Tasot): Koe {
  const tavarat = rng.shuffle(VARJOKUVAT).slice(0, KAAPPEJA - 1);
  const paikat = rng.shuffle(Array.from({ length: KAAPPEJA }, (_, i) => i));
  const kids = paikat[KAAPPEJA - 1];
  const sisalto = Array.from({ length: KAAPPEJA }, (_, i) => (i === kids ? 'ghost' : tavarat[paikat.indexOf(i)].e));
  const n = porras(KAAPPITAVAROITA, taso.adults);
  return { laji: 'kaapit', sisalto, avaukset: rng.shuffle(paikat), haettavat: tavarat.slice(0, n), oikea: { kids, adults: paikat.slice(0, n) } };
}

/** Kuvien paikat varjossa: osittain päällekkäin, mutta jokaisesta jää osa näkyviin. */
const VARJOPAIKAT: Record<number, readonly [number, number][]> = { 2: [[-12, 3], [12, -3]], 3: [[-15, 9], [15, 9], [0, -13]], 4: [[-18, -11], [16, -13], [-14, 13], [18, 12]] };
function uusiVarjo(rng: Rng, taso: Tasot): Koe {
  const n = porras(VARJOSSA, taso.adults);
  const [...kuvat] = rng.shuffle(VARJOKUVAT).slice(0, VARJOVAIHTOEHTOJA);
  const varjossa = kuvat.slice(0, n);
  const adults = rng.shuffle(kuvat);
  // lapsi tunnistaa päällimmäisen: se piirretään suorassa
  const oma = varjossa[n - 1];
  const kids = rng.shuffle([oma, ...kuvat.slice(n, n + 3)]);
  const paikat = rng.shuffle(VARJOPAIKAT[n]);
  return {
    laji: 'varjo',
    osat: varjossa.map((k, i) => ({ e: k.e, x: paikat[i][0], y: paikat[i][1], kulma: k === oma ? rng.int(17) - 8 : rng.int(121) - 60, peili: rng.next() < 0.5 })),
    vaihtoehdot: { kids, adults },
    oikea: { kids: kids.indexOf(oma), adults: varjossa.map((k) => adults.indexOf(k)).sort((a, b) => a - b) },
  };
}

function uudetJuhlat(rng: Rng, taso: Tasot): Koe {
  const n = 12 + taso.adults + (taso.adults > 0 ? 1 : 0);
  for (;;) {
    const vieraat = Array.from({ length: n }, () => ASUT.filter(() => rng.next() < 0.5));
    const [a, b, c] = rng.shuffle(ASUT);
    const adults: Asuehto = rng.pick<Asuehto>(taso.adults < 0 ? [{ on: [a, b], ei: [] }, { on: [a], ei: [b] }] : taso.adults > 0 ? [{ on: [a, b], ei: [c] }, { on: [a], ei: [b, c] }, { joko: [a, b] }] : [{ on: [a], ei: [b] }, { on: [a, b], ei: [c] }, { joko: [a, b] }]);
    const kids = rng.pick(ASUT);
    const oikea = { kids: vieraat.filter((x) => x.includes(kids)).length, adults: vieraat.filter((x) => sopiiEhtoon(x, adults)).length };
    if (oikea.kids < 3 || oikea.kids > porras([5, 6, 7, 8, 9], taso.kids) || oikea.adults < 2) continue;
    return { laji: 'juhlat', vieraat, ehto: { kids, adults }, oikea, vaihtoehdot: { kids: vaihtoehdot(rng, oikea.kids, 4), adults: vaihtoehdot(rng, oikea.adults, 6) } };
  }
}

function uusiAvain(rng: Rng, taso: Tasot): Koe {
  const { hampaita, korkeus } = AVAIN;
  const arvottu = () => Array.from({ length: hampaita }, () => rng.int(korkeus + 1));
  const eroja = (a: number[], b: number[]) => a.filter((x, i) => x !== b[i]).length;
  for (;;) {
    const oikea = arvottu();
    const kaannetty = oikea.map((x) => korkeus - x);
    const peilattu = [...oikea].reverse();
    if (new Set(oikea).size < 3 || eroja(oikea, peilattu) < 2) continue;
    // aikuisen harhat ovat tyypillisiä erehdyksiä: lukon oma muoto, väärin päin oleva avain ja yhden hampaan erot
    const harhat = [kaannetty, peilattu];
    while (harhat.length < porras([3, 4, 5, 5, 5], taso.adults)) {
      const x = [...oikea];
      const i = rng.int(hampaita);
      x[i] = rng.pick([0, 1, 2, 3].filter((k) => k !== oikea[i] && Math.abs(k - oikea[i]) <= (taso.adults > 0 ? 1 : 2)));
      if (!harhat.some((y) => !eroja(x, y))) harhat.push(x);
    }
    // lapsen harhat ovat selvästi erilaisia
    const helpot: number[][] = [];
    for (let k = 0; k < 200 && helpot.length < 3; k++) {
      const x = arvottu();
      if (eroja(x, oikea) >= 4 && helpot.every((y) => eroja(x, y) >= 3)) helpot.push(x);
    }
    if (helpot.length < 3) continue;
    const [kids, adults] = [rng.shuffle([oikea, ...helpot]), rng.shuffle([oikea, ...harhat])];
    return { laji: 'avain', lukko: kaannetty, vaihtoehdot: { kids, adults }, oikea: { kids: kids.indexOf(oikea), adults: adults.indexOf(oikea) } };
  }
}

/** Langan kohta lopussa ja se, montako kertaa se risteää muiden kanssa. */
export function seuraaLankaa(vaihdot: readonly (readonly number[])[], alku: number): { loppu: number; risteyksia: number } {
  let loppu = alku;
  let risteyksia = 0;
  for (const taso of vaihdot) for (const k of taso) if (loppu === k || loppu === k + 1) {
    loppu = loppu === k ? k + 1 : k;
    risteyksia++;
    break;
  }
  return { loppu, risteyksia };
}
function uudetLangat(rng: Rng, taso: Tasot): Koe {
  const maara = porras(LANKOJA, taso.adults);
  const tasoja = 8 + Math.max(0, taso.adults);
  const lapselle = porras([1, 2, 2, 3, 4], taso.kids);
  for (;;) {
    const pari = rng.int(2);
    const vaihdot = Array.from({ length: tasoja }, (_, t) => {
      const rivi: number[] = [];
      for (let k = (t + pari) % 2; k < maara - 1; k += 2) if (rng.next() < 0.8) rivi.push(k);
      return rivi.length ? rivi : [(t + pari) % 2];
    });
    // iso kummitus on lapsen: sen lanka risteää harvemmin. Kummitukset eivät ole aivan vierekkäin.
    const langat = rng.shuffle(Array.from({ length: maara }, (_, alku) => ({ alku, ...seuraaLankaa(vaihdot, alku) })));
    const iso = langat.find((x) => x.risteyksia > 0 && x.risteyksia <= lapselle + 1);
    const pieni = iso && langat.find((x) => x.risteyksia >= 5 && Math.abs(x.alku - iso.alku) > 1);
    if (!iso || !pieni) continue;
    return { laji: 'langat', maara, vaihdot, alku: [iso.alku, pieni.alku], loppu: [iso.loppu, pieni.loppu], paat: rng.shuffle(VARJOKUVAT).slice(0, maara) };
  }
}

export interface Koetilanne {
  /** kaikki leikkivät laitteet tiimeittäin */
  tiimit: Record<string, Uid[]>;
  lapsi: (u: Uid) => boolean;
  /** ikäryhmien taidot aiempien kokeiden perusteella (taito.ts) */
  taso?: Tasot;
}

/** Osa leikeistä vaatii useamman tiimin tai laitteen. */
function sopii(x: KoeLaji, t: Koetilanne): boolean {
  if (x === 'purkki') return Object.values(t.tiimit).filter((u) => u.length).length > 1;
  if (x === 'vene') return Object.values(t.tiimit).flat().length > 2;
  return true;
}

/** Uusi leikki. `kaytetyt` kertoo jo nähdyt lajit, sanat ja viestit: mikään ei toistu ennen kuin on pakko. */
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
    case 'kaapit': return uudetKaapit(rng, taso);
    case 'piilo': return { laji, loydetyt: [] };
    case 'varjo': return uusiVarjo(rng, taso);
    case 'juhlat': return uudetJuhlat(rng, taso);
    case 'avain': return uusiAvain(rng, taso);
    case 'langat': return uudetLangat(rng, taso);
    case 'kaato': return { laji, vauhti: 16 + rng.int(14), raja: { kids: porras(KAATO.kids, taso.kids), adults: porras(KAATO.adults, taso.adults) } };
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

/** Kelpaako vastaus leikkiin (oikeellisuudesta riippumatta). */
export function kelpaaKokeeseen(k: Koe, raw: unknown, lapsi: boolean): boolean {
  const ika = lapsi ? 'kids' : 'adults';
  switch (k.laji) {
    case 'arkku': return lapsi ? isInt(raw) && raw >= 0 && raw < ARKKUJA : lukuja(raw, ARKKUJA) && raw.length === 2;
    case 'polku': return lukuja(raw, 9) && raw.length === k.pituus[ika];
    case 'lepakot': case 'juhlat': return isInt(raw) && k.vaihtoehdot[ika].includes(raw);
    case 'kaapit': return lapsi ? isInt(raw) && raw >= 0 && raw < KAAPPEJA : lukuja(raw, KAAPPEJA) && raw.length === k.haettavat.length;
    case 'piilo': return isInt(raw) && raw >= 0 && raw < PIILOT.length;
    case 'kaato': return isInt(raw) && raw >= 0 && raw <= KAATO_ENINTAAN;
    case 'silmat': return lapsi ? isInt(raw) && k.vaihtoehdot.includes(raw) : isInt(raw) && raw >= 0 && raw <= 99;
    case 'purkki': case 'vene': return raw === 0 || raw === 1;
    case 'varjo': return lapsi ? isInt(raw) && raw >= 0 && raw < k.vaihtoehdot.kids.length : lukuja(raw, k.vaihtoehdot.adults.length) && raw.length === k.osat.length;
    case 'avain': return isInt(raw) && raw >= 0 && raw < k.vaihtoehdot[ika].length;
    case 'langat': return lapsi ? isInt(raw) && raw >= 0 && raw < k.maara : lukuja(raw, k.maara) && raw.length === 2;
    case 'saannot': return lukuja(raw, 9) && raw.length > 0;
    case 'sana': case 'viesti': return typeof raw === 'string' && raw.length <= 60;
  }
}

const jarjestyksessa = (x: unknown) => [...(x as number[])].sort((a, b) => a - b);

/** Onnistuiko laite. Piparissa ratkaisee koko tiimi (kokeenTulokset). */
export function onnistui(k: Koe, raw: unknown, lapsi: boolean): boolean {
  if (!kelpaaKokeeseen(k, raw, lapsi)) return false;
  const ika = lapsi ? 'kids' : 'adults';
  switch (k.laji) {
    case 'arkku': case 'langat': return lapsi ? raw === k.loppu[0] : samat(jarjestyksessa(raw), jarjestyksessa(k.loppu));
    // aikuisen reitistä yksi ikkuna saa mennä väärin
    case 'polku': return (raw as number[]).filter((x, i) => x !== k.jono[i]).length <= (lapsi ? 0 : 1);
    case 'lepakot': case 'juhlat': case 'avain': return raw === k.oikea[ika];
    case 'kaapit': return lapsi ? raw === k.oikea.kids : samat(raw as number[], k.oikea.adults);
    case 'varjo': return lapsi ? raw === k.oikea.kids : samat(jarjestyksessa(raw), k.oikea.adults);
    case 'piilo': return !k.loydetyt.includes(raw as number);
    case 'kaato': return (raw as number) <= 100 && (raw as number) >= k.raja[ika];
    case 'silmat': return lapsi ? raw === k.kohdat.length : Math.abs((raw as number) - k.kohdat.length) <= Math.ceil(k.kohdat.length * k.virhe);
    case 'purkki': return false;
    case 'vene': return !k.uponneet.includes(raw as number);
    case 'saannot': return samat(jarjestyksessa(raw), k.oikeat);
    case 'sana': return normalizeText(raw as string) === normalizeText(k.sana);
    case 'viesti': return etaisyys(normalizeText(raw as string), normalizeText(k.viesti)) <= k.virheita;
  }
}

/** Onnistuneet tiimit ja laitteet. Täydentää leikkiin sen, mikä selviää vasta vastauksista (löydetyt piilot, uponneet veneet, ottajat). */
export function kokeenTulokset(k: Koe, vastaus: (u: Uid) => unknown, t: Koetilanne): { tiimit: string[]; laitteet: Uid[] } {
  const uids = Object.values(t.tiimit).flat();
  const kelvot = (x: Uid[]) => x.map((u) => vastaus(u)).filter((r): r is number => kelpaaKokeeseen(k, r, false));
  if (k.laji === 'piilo') {
    const piiloissa = kelvot(uids);
    const vakea = (x: number) => piiloissa.filter((y) => y === x).length;
    k.loydetyt = [...new Set(piiloissa)].filter((x) => vakea(x) > 1).sort((a, b) => vakea(b) - vakea(a) || a - b).slice(0, PIILOJA_LOYTYY);
  }
  if (k.laji === 'vene') {
    const [a, b] = [0, 1].map((x) => kelvot(uids).filter((y) => y === x).length);
    k.uponneet = !a || !b ? [] : a === b ? [0, 1] : [a > b ? 0 : 1];
  }
  const mukana = Object.keys(t.tiimit).filter((x) => t.tiimit[x].length);
  if (k.laji === 'purkki') {
    // tiimi ottaa, jos enemmistö sen laitteista haluaa
    k.ottajat = mukana.filter((x) => t.tiimit[x].filter((u) => vastaus(u) === 1).length * 2 > t.tiimit[x].length);
    const tiimit = !k.ottajat.length ? mukana : k.ottajat.length === mukana.length ? [] : k.ottajat;
    return { tiimit, laitteet: tiimit.flatMap((x) => t.tiimit[x]) };
  }
  const laitteet = uids.filter((u) => onnistui(k, vastaus(u), t.lapsi(u)));
  return { tiimit: mukana.filter((x) => riittaako(t.tiimit[x].filter((u) => laitteet.includes(u)).length, t.tiimit[x].length)), laitteet };
}
/** Tiimi onnistuu, kun ainakin puolet sen laitteista onnistuu. Sama sääntö kysymyksissä ja leikeissä. */
export const riittaako = (onnistuneita: number, laitteita: number): boolean => laitteita > 0 && onnistuneita * 2 >= laitteita;

/** Se osa leikistä, jonka televisio ja puhelimet saavat nähdä ennen vastauksia. */
export function julkinenKoe(k: Koe): Record<string, unknown> {
  switch (k.laji) {
    case 'arkku': return { laji: k.laji, alku: k.alku, vaihdot: k.vaihdot };
    case 'polku': return { laji: k.laji, jono: k.jono, pituus: k.pituus };
    case 'lepakot': return { laji: k.laji, tapahtumat: k.tapahtumat, vaihtoehdot: k.vaihtoehdot };
    case 'purkki': case 'vene': return { laji: k.laji };
    case 'kaapit': return { laji: k.laji, sisalto: k.sisalto, avaukset: k.avaukset, haettavat: k.haettavat };
    case 'piilo': return { laji: k.laji, paikat: PIILOT };
    case 'kaato': return { laji: k.laji, vauhti: k.vauhti, raja: k.raja };
    case 'silmat': return { laji: k.laji, kohdat: k.kohdat, vaihtoehdot: k.vaihtoehdot };
    case 'varjo': return { laji: k.laji, osat: k.osat, vaihtoehdot: k.vaihtoehdot };
    case 'juhlat': return { laji: k.laji, vieraat: k.vieraat, ehto: k.ehto, vaihtoehdot: k.vaihtoehdot };
    case 'avain': return { laji: k.laji, lukko: k.lukko, vaihtoehdot: k.vaihtoehdot };
    case 'langat': return { laji: k.laji, maara: k.maara, vaihdot: k.vaihdot, alku: k.alku, paat: k.paat };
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
/** Leikin lyhyt ohje luetaan ääneen. */
const OHJEET: Record<Exclude<KoeLaji, 'polku' | 'juhlat'>, Koeohje> = {
  arkku: { kids: 'Seuratkaa isoa kummitusta. Mihin arkkuun se jää?', adults: 'Seuratkaa molempia kummituksia. Mihin arkkuihin ne jäävät?' },
  lepakot: { kids: 'Laskekaa hiiret. Montako hiirtä juoksee ohi?', adults: 'Lepakoita lentää sisään ja ulos. Montako jää mökkiin?' },
  kaapit: { kids: 'Kaappien ovet käyvät auki. Missä kaapissa kummitus on?', adults: 'Painakaa mieleen, missä kaapeissa ruudussa näkyvät tavarat ovat.' },
  piilo: { yhdessa: 'Piiloutukaa! Jos samassa piilossa on monta, kummitus kuulee kikatuksen ja löytää teidät.' },
  kaato: { yhdessa: 'Kaatakaa muki niin täyteen kuin uskallatte, mutta ei yli. Vaahto peittää lopun näkyvistä.' },
  silmat: { yhdessa: 'Pimeässä vilahtaa silmiä. Montako olentoa siellä on?' },
  vene: { yhdessa: 'Valitkaa vene puhumatta. Jos kaikki tulevat samaan veneeseen, kaikki onnistuvat. Muuten täydempi vene uppoaa.' },
  varjo: { kids: 'Katsokaa varjoa. Mikä näistä siinä näkyy?', adults: 'Varjossa on monta kuvaa päällekkäin. Etsikää ne kaikki.' },
  avain: { yhdessa: 'Mikä avain sopii lukkoon? Hampaiden pitää täyttää lukon kolot.' },
  langat: { kids: 'Seuratkaa ison kummituksen lankaa. Mitä sen päässä on?', adults: 'Seuratkaa molempien kummitusten lankoja. Mitä niiden päissä on?' },
  purkki: { yhdessa: 'Otatteko viimeisen piparin? Jos kukaan ei ota, kaikki onnistuvat. Jos vain osa ottaa, vain ottajat onnistuvat. Jos kaikki ottavat, kukaan ei onnistu.' },
  saannot: { yhdessa: 'Lukekaa säännöt tarkasti ja valitkaa kaikki sallitut ruudut.' },
  sana: { yhdessa: 'Kummitus sotki kirjaimet. Mikä sana tästä pitäisi tulla?' },
  viesti: { yhdessa: 'Lukekaa kummituksen viesti. Se katoaa pian ja teidän pitää kirjoittaa se muistista.' },
};
const juhlaohje = (a: Asu): Koeohje => ({ kids: lastenJuhlakysymys(a), adults: 'Laskekaa ne kummitukset, jotka sopivat ruudun ehtoon.' });
export const kokeenOhje = (k: { laji: KoeLaji; pituus?: Record<Ika, number>; ehto?: { kids: Asu } }): Koeohje =>
  k.laji === 'polku' ? reittiohje(k.pituus!) : k.laji === 'juhlat' ? juhlaohje(k.ehto!.kids) : OHJEET[k.laji];
/** Kaikki ohjeet, joita peli voi lukea ääneen. */
export const KOKEIDEN_OHJEET: readonly Koeohje[] = [...Object.values(OHJEET), ...ASUT.map(juhlaohje), ...LUVUT.map((_, i) => reittiohje({ kids: Math.min(i + 2, 5), adults: Math.max(i + 2, 4) }))];
