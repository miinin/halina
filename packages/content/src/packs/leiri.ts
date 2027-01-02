import { PAIKAT } from '../paikat.ts';
import * as A from './aikuiset.ts';
import { KYMPIT } from './kymppi.ts';
import * as L from './leiri-lisaa.ts';
import { LAHIKUVAT } from './lahikuvat.ts';
import * as M from './oma.ts';
import * as P from './porukka.ts';
import * as U from './uudet.ts';
import { VERI_RIVIT } from './veri.ts';
import { VERI_MUUT } from './verilisa.ts';
import { KOODIKUVAT, PEITE_KORTTEJA } from '@halina/engine';
import type { HuijariItem, KarttaItem, Kuva, LahinItem, LeiriContent, LevelQuestion, PaikkaItem, PorukkaItem, PotyItem, SaantoItem, SanaItem, SuurennusItem, VeriItem, VisaItem } from '@halina/engine';

/**
 * Leiripelien sisältö. Ympärivuotinen; `teema: 'joulu'` on mukana vain, kun jouluteema on päällä.
 *
 * Kuvat ovat game-icons.net-kirjaston nimiä (apps/web/src/leiri/ikonit.json); '#rrggbb' piirtää värilaikun ja
 * välilyönnillä erotetut nimet useamman kuvan. Uuden kuvan jälkeen aja apps/web/scripts/ikonit.mjs.
 *
 * Sääntöjä sisällön tekijälle:
 * - Jokainen ikä loistaa vuorollaan: `star` kertoo, kenelle kysymys on tehty.
 * - Lasten kysymyksissä on kuvat aina, kun se on mahdollista.
 * - Joulupukki on totta. Mikään teksti ei vihjaa lapsille muuta.
 * - Repo on julkinen: perheen nimiä tai yksityisiä asioita ei kirjoiteta tähän.
 * - Rivit, jotka eivät sovi lapsille, ovat tiedostossa aikuiset.ts ja mukana vain ilman lapsia.
 * - Oma paketti (oma.ts) ei ole julkisessa koodissa (tools/paketti.mjs) ja on mukana vain, kun se on päällä.
 */

// Oikea vastaus kirjoitetaan aina ensimmäiseksi; peli sekoittaa järjestyksen.
const q = (star: string, prompt: string, options: string[], pics?: string[]): LevelQuestion => ({ star, prompt, options, correct: 0, ...(pics ? { pics } : {}) });
const PIENET = '5–6-vuotiaat';
const ISOT = '7–9-vuotiaat';
const VANHEMMAT = 'vanhemmat';
const ISOVANHEMMAT = 'isovanhemmat';

// Kaikki visakysymykset ovat riveinä tiedostossa leiri-lisaa.ts.
const VISA: VisaItem[] = [];

const kuvat = (s: string): Kuva[] => s.trim().split('\n').filter(Boolean).map((r) => { const [e, ...n] = r.trim().split(' '); return { e, n: n.join(' ') }; });
const ESINEET = kuvat(`
key Avain
spoon Lusikka
big-diamond-ring Sormus
alarm-clock Herätyskello
socks Sukat
flower-hat Hattu
sunglasses Aurinkolasit
scissors Sakset
candle-light Kynttilä
ringing-bell Kello
soccer-ball Jalkapallo
shiny-apple Omena
banana Banaani
strawberry Mansikka
carrot Porkkana
cheese-wedge Juusto
cookie Keksi
donut Donitsi
umbrella Sateenvarjo
balloons Ilmapallot
present Paketti
photo-camera Kamera
book-pile Kirjat
pencil Kynä
magnet Magneetti
claw-hammer Vasara
screwdriver Ruuvimeisseli
flashlight Taskulamppu
compass Kompassi
anchor Ankkuri
kite Leija
jigsaw-piece Palapelin pala
dice-six-faces-five Noppa
guitar Kitara
drum Rumpu
trumpet Trumpetti
winter-gloves Käsineet
crown Kruunu
cut-diamond Timantti
feather Sulka
nautilus-shell Simpukka
mushroom Sieni
acorn Terho
flower-pot Kukkaruukku
soap Saippua
toothbrush Hammasharja
basket Kori
full-metal-bucket Ämpäri
boots Saappaat
backpack Reppu
trophy Pokaali
teapot Teepannu
ice-cream-cone Jäätelö
hourglass Tiimalasi
padlock Lukko
whistle Pilli
watering-can Kastelukannu
`);

const suur = (id: string, oikea: string, ...harhat: string[]): SuurennusItem => ({ id, ...kuvat(oikea)[0], harhat: harhat.map((x) => kuvat(x)[0]) });
const SUURENNUS: SuurennusItem[] = [
  suur('z1', 'tiger-head Tiikeri', 'lion Leijona', 'bear-face Karhu', 'wolf-head Susi', 'fox Kettu', 'panda Panda'),
  suur('z2', 'strawberry Mansikka', 'tomato Tomaatti', 'cherry Kirsikat', 'ladybug Leppäkerttu', 'shiny-apple Omena', 'acorn Terho'),
  suur('z3', 'frog Sammakko', 'turtle Kilpikonna', 'croc-jaws Krokotiili', 'snake Käärme', 'crab Rapu', 'octopus Mustekala'),
  suur('z4', 'panda Panda', 'bear-face Karhu', 'monkey Apina', 'owl Pöllö', 'clown Klovni', 'baby-face Vauva'),
  suur('z5', 'full-pizza Pizza', 'cookie Keksi', 'donut Donitsi', 'car-wheel Rengas', 'soccer-ball Jalkapallo', 'sunflower Auringonkukka'),
  suur('z6', 'snail Etana', 'nautilus-shell Simpukka', 'snake Käärme', 'turtle Kilpikonna', 'hedgehog Siili', 'duck Ankka'),
  suur('z7', 'donut Donitsi', 'cookie Keksi', 'car-wheel Rengas', 'compass Kompassi', 'full-pizza Pizza', 'beach-ball Rantapallo'),
  suur('z8', 'owl Pöllö', 'raven Korppi', 'chicken Kana', 'parrot-head Papukaija', 'penguin Pingviini', 'squirrel Orava'),
  suur('z9', 'farm-tractor Traktori', 'truck Kuorma-auto', 'bus Bussi', 'steam-locomotive Höyryveturi', 'race-car Kilpa-auto', 'scooter Skootteri'),
  suur('z10', 'corn Maissi', 'pine-tree Kuusi', 'carrot Porkkana', 'cactus Kaktus', 'broccoli Parsakaali', 'banana Banaani'),
  suur('z11', 'sperm-whale Valas', 'dolphin Delfiini', 'shark-jaws Hai', 'double-fish Kalat', 'swan Joutsen', 'penguin Pingviini'),
  suur('z12', 'elephant Norsu', 'gorilla Gorilla', 'cow Lehmä', 'camel Kameli', 'polar-bear Jääkarhu', 'pig Possu'),
  suur('z13', 'flamingo Flamingo', 'swan Joutsen', 'duck Ankka', 'kangaroo Kenguru', 'deer Peura', 'horse-head Hevonen'),
  suur('z14', 'hedgehog Siili', 'squirrel Orava', 'mouse Hiiri', 'rabbit Jänis', 'polar-bear Jääkarhu', 'cactus Kaktus'),
  suur('z15', 'guitar Kitara', 'violin Viulu', 'trumpet Trumpetti', 'drum Rumpu', 'skateboard Rullalauta', 'spoon Lusikka'),
  suur('z16', 'steam-locomotive Höyryveturi', 'farm-tractor Traktori', 'wood-cabin Mökki', 'bus Bussi', 'castle Linna', 'truck Kuorma-auto'),
  { ...suur('z-j1', 'snowman Lumiukko', 'penguin Pingviini', 'panda Panda', 'ghost Kummitus', 'baby-face Vauva', 'hourglass Tiimalasi'), teema: 'joulu' },
];

const paikka = (id: string, map: string, pic: string, name: string, lat: number, lon: number, hint: string): KarttaItem => ({ id, map, pic, name, lat, lon, hint });
const KARTTA: KarttaItem[] = [
  paikka('k-helsinki', 'suomi', 'modern-city', 'Helsinki', 60.17, 24.94, 'Etelässä meren rannalla. Siellä on paljon taloja ja raitiovaunuja.'),
  paikka('k-rovaniemi', 'suomi', 'deer', 'Rovaniemi', 66.5, 25.73, 'Pohjoisessa napapiirillä, porojen maassa.'),
  paikka('k-turku', 'suomi', 'castle', 'Turun linna', 60.44, 22.23, 'Alhaalla vasemmassa kulmassa, saariston vieressä.'),
  paikka('k-oulu', 'suomi', 'dutch-bike', 'Oulu', 65.01, 25.47, 'Meren rannalla siinä, missä Suomen vyötärö on.'),
  paikka('k-joensuu', 'suomi', 'pie-slice', 'Joensuu', 62.6, 29.76, 'Idässä, karjalanpiirakoiden seudulla.'),
  paikka('k-halti', 'suomi', 'mountaintop', 'Halti', 69.31, 21.28, 'Suomen korkein kohta. Katso Suomen käsivartta.'),
  paikka('k-savonlinna', 'suomi', 'castle-ruins', 'Olavinlinna', 61.86, 28.9, 'Järvien keskellä idässä.'),
  paikka('k-vaasa', 'suomi', 'sunset', 'Vaasa', 63.1, 21.62, 'Lännessä, lähellä Ruotsia.'),
  paikka('k-pyramidit', 'maailma', 'egyptian-pyramids', 'Gizan suuri pyramidi', 29.98, 31.13, 'Kuuma hiekka-aavikko Afrikan yläreunassa.'),
  paikka('k-eiffel', 'maailma', 'radio-tower', 'Eiffel-torni', 48.86, 2.29, 'Euroopassa, alaspäin Suomesta.'),
  paikka('k-sydney', 'maailma', 'kangaroo', 'Sydneyn oopperatalo', -33.86, 151.22, 'Kengurujen maassa, kartan alakulmassa.'),
  paikka('k-vapaus', 'maailma', 'primitive-torch', 'Vapaudenpatsas', 40.69, -74.04, 'Ison meren toisella puolella lännessä.'),
  paikka('k-muuri', 'maailma', 'panda', 'Kiinan muuri', 40.43, 116.57, 'Pandojen maassa kaukana idässä.'),
  paikka('k-kilimanjaro', 'maailma', 'lion', 'Kilimanjaro-vuori', -3.07, 37.35, 'Leijonien ja kirahvien seudulla Afrikassa.'),
  paikka('k-amazon', 'maailma', 'parrot-head', 'Amazonin sademetsä', -3.5, -62, 'Papukaijojen viidakossa Etelä-Amerikassa.'),
  { ...paikka('k-korvatunturi', 'suomi', 'santa-hat', 'Korvatunturi', 68.07, 29.32, 'Ylhäällä aivan itärajalla. Pukin koti!'), teema: 'joulu' },
];

const luku = (id: string, prompt: string, unit: string, answer: number, max: number): LahinItem => ({ id, prompt, unit, answer, max });
const LAHIN: LahinItem[] = [
  luku('l-stadion', 'Montako metriä korkea on Helsingin olympiastadionin torni?', 'm', 72, 300),
  { ...luku('l-joulu', 'Montako yötä on juhannusaatosta jouluaattoon suunnilleen?', 'yötä', 185, 365), teema: 'joulu' },
];

// ---------- laaja sisältö riveistä (leiri-lisaa.ts) ----------

/** Pysyvä tunnus tekstistä: peli muistaa näytetyt tehtävät, vaikka rivien järjestys muuttuu. */
const tunnus = (etu: string, s: string) => `${etu}-${[...s].reduce((h, c) => (Math.imul(h, 31) + c.codePointAt(0)!) >>> 0, 7).toString(36)}`;
/**
 * Rivit kentiksi; alun "*" = jouluteema ja lopun "~23" = vaikeus (lasten ja aikuisten kysymys, 1–3). Vaikeus ei kuulu
 * tunnukseen: arvion muuttaminen ei tee tehtävästä uutta.
 */
const rivit = <T>(etu: string, s: string, f: (k: string[], id: string) => T): T[] =>
  s.trim().split('\n').filter(Boolean).map((r) => {
    const joulu = r.startsWith('*');
    const [, teksti, lapset, aikuiset] = /^\*?(.*?)(?:~([123])([123]))?$/.exec(r)!;
    return {
      ...f(teksti.split('|'), tunnus(etu, teksti)), ...(joulu ? { teema: 'joulu' as const } : {}),
      ...(lapset ? { vaikeus: { kids: Number(lapset), adults: Number(aikuiset) } } : {}),
    };
  });
const TAHDET: Record<string, string> = { P: PIENET, S: ISOT, V: VANHEMMAT, I: ISOVANHEMMAT };
const lista = (s: string) => s.trim().split(/[;\n]/).map((x) => x.trim()).filter(Boolean);

/** Saman muotoiset sisällöt tehdään samoista riveistä. Oman paketin rivit merkitään teemalla. */
const pelirivit = (L: Record<'PIIRRA_RIVIT' | 'SUTKAUS_RIVIT' | 'HUIJARI_RIVIT' | 'ENITEN_RIVIT' | 'MITTARI_RIVIT', string>, e: string) => ({
  piirra: rivit(`${e}p`, L.PIIRRA_RIVIT, ([pic, title], id) => ({ id, pic, title })),
  sutkaus: rivit(`${e}u`, L.SUTKAUS_RIVIT, ([prompt], id) => ({ id, prompt })),
  huijari: rivit(`${e}h`, L.HUIJARI_RIVIT, ([tapa, pic, task], id): HuijariItem => ({ id, tapa: tapa as HuijariItem['tapa'], pic, task })),
  eniten: rivit(`${e}e`, L.ENITEN_RIVIT, ([prompt], id) => ({ id, prompt })),
  // kolmas kenttä "-": asteikko ei sovi tavaroille
  mittari: rivit(`${e}m`, L.MITTARI_RIVIT, ([ala, yla, t], id) => ({ id, ala, yla, ...(t === '-' ? { tavaroille: false as const } : {}) })),
});
const sisalto = (L: typeof import('./leiri-lisaa.ts') | typeof M, e: string) => ({
  visa: rivit(`${e}v`, L.VISA_RIVIT, ([topic, p, kp, ko, kuvatK, a, ap, ao], id): VisaItem => ({ id, topic, kids: q(TAHDET[p], kp, ko.split(';'), kuvatK ? kuvatK.split(';') : undefined), adults: q(TAHDET[a], ap, ao.split(';')) })),
  suurennus: rivit(`${e}z`, L.SUURENNUS_RIVIT, ([r], id): SuurennusItem => { const [oikea, ...harhat] = r.split(';'); return suur(id, oikea, ...harhat); }),
  kartta: rivit(`${e}k`, L.KARTTA_RIVIT, ([map, pic, name, lat, lon, hint], id): KarttaItem => paikka(id, map, pic, name, Number(lat), Number(lon), hint)),
  ...pelirivit(L, e),
  lahin: rivit(`${e}l`, L.LAHIN_RIVIT, ([prompt, unit, answer, max], id): LahinItem => luku(id, prompt, unit, Number(answer), Number(max))),
});
const LISAA = sisalto(L, '');
const omaPaketti = <T extends object>(xs: T[]): (T & { teema: 'omaPaketti' })[] => xs.map((x) => ({ ...x, teema: 'omaPaketti' as const }));
const OMA = (() => {
  const m = sisalto(M, 'mi');
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [k, omaPaketti(v as object[])])) as unknown as typeof m;
})();

// ---------- uudet pelit (uudet.ts) ----------

const potyt = (etu: string, r: string) => rivit(etu, r, ([prompt, truth, talon], id): PotyItem => ({ id, prompt, truth, talon: talon.split(';') }));

const saannot = (etu: string, r: string) => rivit(etu, r, ([laji, pic, text, esim, helppo], id): SaantoItem => ({ id, laji: laji as SaantoItem['laji'], pic, text, esim, ...(helppo === '*' ? { helppo: true } : {}) }));

/** Meidän porukan visa (porukka.ts). Taso L sopii lapsellekin ja R on mukana vain ilman lapsia. */
const porukat = (etu: string, r: string, f: (k: string[]) => Pick<PorukkaItem, 'laji' | 'prompt' | 'options' | 'muista'>) =>
  rivit(etu, r.replace(/\n+/g, '\n'), ([taso, ...k], id): PorukkaItem => ({ id, ...f(k), ...(taso === 'L' ? { lapsi: true as const } : taso === 'R' ? { teema: 'aikuiset' as const } : {}) }));

/** Sanapelien sanat: omat rivit, tavarat ja Suurennuslasin kuvat. Jokainen sana ja kuva on listassa kerran. */
const sana = ({ e, n }: Kuva): SanaItem => ({ id: tunnus('s', n), text: n, pic: e });
function eriSanat(lista: SanaItem[]): SanaItem[] {
  const sanat = new Set<string>();
  const kuvat = new Set<string>();
  return lista.filter((x) => {
    if (x.text.length > 14 || sanat.has(x.text) || kuvat.has(x.pic)) return false;
    sanat.add(x.text);
    kuvat.add(x.pic);
    return true;
  });
}
const SANAT: SanaItem[] = eriSanat([
  ...kuvat(U.SANAT_RIVIT.replaceAll('|', ' ')).map(sana),
  ...[...ESINEET, ...kuvat(L.ESINEET_LISAA)].map(sana),
  ...[...SUURENNUS, ...LISAA.suurennus].filter((x) => !x.teema).map(sana),
  ...kuvat(M.ESINEET).map(sana).map((x) => ({ ...x, teema: 'omaPaketti' as const })),
]);

/** Vain aikuisille (aikuiset.ts): mukana, kun pelissä ei ole lapsia */
const aikuisille = <T extends object>(xs: T[]): (T & { teema: 'aikuiset' })[] => xs.map((x) => ({ ...x, teema: 'aikuiset' as const }));
const AIKUISET = pelirivit(A, 'ai');

/** Kuvaoperaatio. Jos kuvia on alle yhden pöydän verran, loput ovat tyhjiä kortteja: peliä voi jo kokeilla. */
const koodikuva = (n: string, kuva?: string): SanaItem => ({ id: `kk-${n}`, text: `Kuva ${n}`, pic: 'photo-camera', ...(kuva ? { kuva } : {}) });
const KUVAKORTIT: SanaItem[] = [
  ...KOODIKUVAT.map((x) => koodikuva(x, x)),
  ...Array.from({ length: Math.max(0, PEITE_KORTTEJA - KOODIKUVAT.length) }, (_, i) => koodikuva(`puuttuu-${i + 1}`)),
];

export const leiriPerus: LeiriContent = {
  sanat: SANAT,
  koodikuvat: KUVAKORTIT,
  paikat: PAIKAT,
  koirat: M.KOIRAT.split('\n').map((x) => x.trim()).filter(Boolean).map((nimi) => ({ id: `koira-${nimi.toLowerCase()}`, nimi })),
  poty: [...potyt('q', U.POTY_RIVIT), ...aikuisille(potyt('aiq', A.POTY_RIVIT)), ...omaPaketti(potyt('miq', M.POTY_RIVIT))],
  saannot: [...saannot('o', U.SAANNOT_RIVIT), ...aikuisille(saannot('aio', A.SAANNOT_RIVIT)), ...omaPaketti(saannot('mio', M.SAANNOT_RIVIT))],
  porukka: [
    ...porukat('pv', P.VALINTA_RIVIT, ([prompt, o]) => ({ laji: 'valinta', prompt, options: o.split(';') })),
    ...porukat('pm', P.MONI_RIVIT, ([prompt, muista]) => ({ laji: 'moni', prompt, ...(muista ? { muista } : {}) })),
    ...porukat('pt', P.OMIN_SANOIN_RIVIT, ([prompt]) => ({ laji: 'teksti', prompt })),
  ],
  eniten: [...LISAA.eniten, ...aikuisille(AIKUISET.eniten), ...OMA.eniten],
  mittari: [...LISAA.mittari, ...aikuisille(AIKUISET.mittari), ...OMA.mittari],
  visa: [...VISA, ...LISAA.visa, ...OMA.visa],
  veri: rivit('ve', VERI_RIVIT, ([topic, vaikeus, prompt, o], id): VeriItem => ({ id, topic, prompt, options: o.split(';'), correct: 0, vaikeus: Number(vaikeus) })),
  veriMuut: VERI_MUUT,
  suurennus: [...LAHIKUVAT, ...SUURENNUS, ...LISAA.suurennus, ...OMA.suurennus],
  esineet: [...ESINEET, ...kuvat(L.ESINEET_LISAA), ...omaPaketti(kuvat(M.ESINEET))],
  kartta: [...KARTTA, ...LISAA.kartta, ...OMA.kartta],
  lahin: [...LAHIN, ...LISAA.lahin, ...OMA.lahin],
  kymppi: KYMPIT,
  teemaApu: { omaPaketti: { palat: lista(M.PALAT) } },
  piirra: [
    ...LISAA.piirra,
    ...aikuisille(AIKUISET.piirra),
    ...OMA.piirra,
    { id: 'p1', pic: 'horse-head elevator', title: 'Hevonen hississä' },
    { id: 'p2', pic: 'snowman palm-tree', title: 'Lumiukko rannalla' },
    { id: 'p3', pic: 'monkey farm-tractor', title: 'Apina ajaa traktoria' },
    { id: 'p4', pic: 'dinosaur-rex tooth', title: 'Dinosaurus hammaslääkärissä' },
    { id: 'p5', pic: 'cow skateboard', title: 'Lehmä skeittaa' },
    { id: 'p6', pic: 'double-fish toothbrush', title: 'Kala pesee hampaita' },
    { id: 'p7', pic: 'pig rocket', title: 'Possu avaruudessa' },
    { id: 'p8', pic: 'ghost mouse', title: 'Kummitus pelkää hiirtä' },
    { id: 'p9', pic: 'bear-face comb', title: 'Karhu kampaajalla' },
    { id: 'p10', pic: 'pizza-slice feathered-wing', title: 'Lentävä pizza' },
    { id: 'p11', pic: 'elephant dutch-bike', title: 'Elefantti pyöräilee' },
    { id: 'p12', pic: 'snail checkered-flag', title: 'Etana voittaa kilpailun' },
    { id: 'p-j1', pic: 'deer night-sleep', title: 'Poro ei jaksa nousta sängystä', teema: 'joulu' },
    { id: 'p-j2', pic: 'santa-hat surf-board', title: 'Joulupukki surffaa', teema: 'joulu' },
  ],
  sutkaus: [
    ...LISAA.sutkaus,
    ...aikuisille(AIKUISET.sutkaus),
    ...OMA.sutkaus,
    { id: 'u1', prompt: 'Minne pesukoneen syömät sukat oikeasti menevät?' },
    { id: 'u2', prompt: 'Huonoin mahdollinen nimi koiralle' },
    { id: 'u3', prompt: 'Mitä ei kannata ottaa mukaan saunaan?' },
    { id: 'u4', prompt: 'Uusi olympialaji, jonka meidän perhe voittaisi' },
    { id: 'u5', prompt: 'Mitä lohikäärme tilaa ravintolassa?' },
    { id: 'u6', prompt: 'Avasit jääkaapin ja siellä olikin…' },
    { id: 'u7', prompt: 'Mitä kissa ajattelee, kun se tuijottaa seinää?' },
    { id: 'u8', prompt: 'Maailman huonoin keksintö' },
    { id: 'u9', prompt: 'Mitä naapuri luulee meidän tekevän juuri nyt?' },
    { id: 'u10', prompt: 'Kuninkaan salainen harrastus' },
    { id: 'u-j1', prompt: 'Mitä Joulupukki sanoo, kun reki ei käynnisty?', teema: 'joulu' },
    { id: 'u-j2', prompt: 'Lahja, jota kukaan ei ole ikinä toivonut', teema: 'joulu' },
  ],
  huijari: [
    ...LISAA.huijari,
    ...aikuisille(AIKUISET.huijari),
    ...OMA.huijari,
    { id: 'h1', tapa: 'kasi', pic: 'snowing', task: 'Nosta käsi, jos olet joskus syönyt lunta' },
    { id: 'h2', tapa: 'kasi', pic: 'chocolate-bar', task: 'Nosta käsi, jos olet syönyt herkkua salaa' },
    { id: 'h3', tapa: 'kasi', pic: 'spider-alt', task: 'Nosta käsi, jos pelkäät hämähäkkejä' },
    { id: 'h4', tapa: 'sormet', pic: 'ice-cream-cone', task: 'Näytä sormilla, montako jäätelöä jaksat syödä' },
    { id: 'h5', tapa: 'sormet', pic: 'shower', task: 'Näytä sormilla, montako kertaa viikossa käyt suihkussa' },
    { id: 'h6', tapa: 'sormet', pic: 'socks', task: 'Näytä sormilla, montako paria villasukkia sinulla on' },
    { id: 'h7', tapa: 'osoita', pic: 'night-sleep', task: 'Osoita sitä, joka nukahtaa tänään ensimmäisenä' },
    { id: 'h8', tapa: 'osoita', pic: 'clown', task: 'Osoita sitä, jolla on hauskin nauru' },
    { id: 'h9', tapa: 'ilme', pic: 'lemon', task: 'Tee ilme, kun puraiset sitruunaa' },
    { id: 'h10', tapa: 'ilme', pic: 'potato', task: 'Tee ilme, kun saat paketista perunan' },
    { id: 'h-j1', tapa: 'kasi', pic: 'pine-tree', task: 'Nosta käsi, jos olet avannut joulukalenterin luukun etuajassa', teema: 'joulu' },
  ],
  palat: [
    ...lista(L.PALAT_LISAA),
    'Vihainen lokki', 'Isän vanhat sukat', 'Räjähtävä puuro', 'Sata kiloa nakkeja', 'Jättiläisvauva', 'Kakku, jolla on silmät', 'Naapurin vihainen lappu',
    'Laulava moottorisaha', 'Salainen tunneli mummolaan', 'Kolme lehmää ja yksi pyörä', 'Limainen peruna', 'Karvainen banaani', 'Tanssiva makkara', 'Ninja pyjamassa', 'Liikaa ketsuppia',
  ],
};
