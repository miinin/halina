import * as L from './leiri-lisaa.ts';
import type { HuijariItem, KarttaItem, Kuva, LahinItem, LeiriContent, LevelQuestion, NaytteleItem, SuurennusItem, VisaItem } from '@halina/engine';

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
 */

// Oikea vastaus kirjoitetaan aina ensimmäiseksi; peli sekoittaa järjestyksen.
const q = (star: string, prompt: string, options: string[], pics?: string[]): LevelQuestion => ({ star, prompt, options, correct: 0, ...(pics ? { pics } : {}) });
const visa = (id: string, topic: string, kids: LevelQuestion, adults: LevelQuestion, teema?: 'joulu'): VisaItem => ({ id, topic, kids, adults, ...(teema ? { teema } : {}) });
const PIENET = '5–6-vuotiaat';
const ISOT = '7–9-vuotiaat';
const VANHEMMAT = 'vanhemmat';
const ISOVANHEMMAT = 'isovanhemmat';

const VISA: VisaItem[] = [
  visa('v-avaruus', 'Avaruus',
    q(ISOT, 'Mikä planeetta on lähimpänä Aurinkoa?', ['Merkurius', 'Mars', 'Jupiter', 'Maa']),
    q(ISOVANHEMMAT, 'Kuka oli Suomen presidentti, kun ihminen käveli ensimmäisen kerran Kuussa?', ['Urho Kekkonen', 'J. K. Paasikivi', 'Mauno Koivisto', 'Risto Ryti'])),
  visa('v-elaimet', 'Eläimet',
    q(PIENET, 'Kuka näistä nukkuu talviunta?', ['Karhu', 'Kettu', 'Poro', 'Jänis'], ['bear-head', 'fox', 'deer', 'rabbit']),
    q(VANHEMMAT, 'Mikä on Suomen ainoa luonnonvarainen kissaeläin?', ['Ilves', 'Ahma', 'Näätä', 'Supikoira'])),
  visa('v-puhelin', 'Puhelimet',
    q(ISOT, 'Miksi mummolan vanhaa puhelinta ei voinut viedä pihalle?', ['Se oli johdolla kiinni seinässä', 'Se pelkäsi pimeää', 'Se oli liian painava', 'Se toimi vain öisin'], ['plug', 'moon', 'weight', 'night-sleep']),
    q(VANHEMMAT, 'Mikä peli tuli monelle tutuksi Nokian 6110:stä?', ['Matopeli', 'Tetris', 'Miinaharava', 'Pac-Man'])),
  visa('v-raha', 'Raha',
    q(ISOT, 'Jäätelö maksaa 2 euroa. Montako jäätelöä saat 10 eurolla?', ['5', '4', '8', '2'], ['ice-cream-cone ice-cream-cone ice-cream-cone ice-cream-cone ice-cream-cone', 'ice-cream-cone ice-cream-cone ice-cream-cone ice-cream-cone', 'ice-cream-cone ice-cream-cone ice-cream-cone ice-cream-cone ice-cream-cone ice-cream-cone ice-cream-cone ice-cream-cone', 'ice-cream-cone ice-cream-cone']),
    q(ISOVANHEMMAT, 'Mitä Suomen markalle tapahtui vuoden 1963 alussa?', ['Siitä poistettiin kaksi nollaa', 'Se sidottiin kultaan', 'Se vaihdettiin ruplaan', 'Se sai uuden nimen'])),
  visa('v-vesi', 'Vesi',
    q(PIENET, 'Kuka näistä asuu meressä?', ['Mustekala', 'Lehmä', 'Orava', 'Pöllö'], ['octopus', 'cow', 'squirrel', 'owl']),
    q(VANHEMMAT, 'Mikä on Suomen suurin järvi?', ['Saimaa', 'Päijänne', 'Inarijärvi', 'Oulujärvi'])),
  visa('v-liikenne', 'Liikenne',
    q(PIENET, 'Minkä värinen valo tarkoittaa, että saa mennä?', ['Vihreä', 'Punainen', 'Keltainen', 'Sininen'], ['#43a860', '#e2483d', '#f2c230', '#2f6fd0']),
    q(ISOVANHEMMAT, 'Mikä muuttui Ruotsin liikenteessä syyskuussa 1967?', ['Siirryttiin oikealle puolelle', 'Turvavyöstä tuli pakollinen', 'Raitiovaunut kiellettiin', 'Ajokortti-ikä nousi'])),
  visa('v-musiikki', 'Musiikki',
    q(PIENET, 'Mitä näistä soitetaan puhaltamalla?', ['Trumpetti', 'Rumpu', 'Kitara', 'Piano'], ['trumpet', 'drum', 'guitar', 'grand-piano']),
    q(ISOVANHEMMAT, 'Minkä yhtyeen kappale on Yesterday?', ['The Beatles', 'The Rolling Stones', 'ABBA', 'Bee Gees'])),
  visa('v-ruoka', 'Ruoka',
    q(PIENET, 'Kuka tekee hunajan?', ['Mehiläinen', 'Lehmä', 'Kana', 'Muurahainen'], ['bee', 'cow', 'chicken', 'ant']),
    q(VANHEMMAT, 'Mikä on painoonsa nähden maailman kallein mauste?', ['Sahrami', 'Vanilja', 'Kardemumma', 'Kaneli'])),
  visa('v-tv', 'Televisio',
    q(PIENET, 'Millä laitteella vaihdetaan televisiosta kanavaa?', ['Kaukosäädin', 'Sakset', 'Harja', 'Avain'], ['tv-remote', 'scissors', 'broom', 'key']),
    q(ISOVANHEMMAT, 'Mikä näkyi televisiossa ennen, kun ohjelmat olivat päättyneet?', ['Virityskuva', 'Uutiset uusintana', 'Mainoskatko', 'Karaoke'])),
  visa('v-koulu', 'Koulu',
    q(ISOT, 'Minkä värin saat, kun sekoitat sinistä ja keltaista?', ['Vihreän', 'Punaisen', 'Ruskean', 'Mustan'], ['#43a860', '#e2483d', '#80532f', '#1c1c22']),
    q(VANHEMMAT, 'Mitä virtuaalilemmikkiä hoidettiin 1990-luvulla avaimenperässä?', ['Tamagotchia', 'Furbya', 'Pokémonia', 'Marsua'])),
  visa('v-keho', 'Keho',
    q(ISOT, 'Mikä elin pumppaa verta?', ['Sydän', 'Aivot', 'Maha', 'Korva'], ['heart-organ', 'brain', 'stomach', 'human-ear']),
    q(VANHEMMAT, 'Mikä on ihmisen suurin elin?', ['Iho', 'Maksa', 'Aivot', 'Keuhkot'])),
  visa('v-suomi', 'Suomi',
    q(PIENET, 'Minkä värinen risti on Suomen lipussa?', ['Sininen', 'Punainen', 'Vihreä', 'Keltainen'], ['#2f6fd0', '#e2483d', '#43a860', '#f2c230']),
    q(ISOVANHEMMAT, 'Minkä kilpailun Armi Kuusela voitti vuonna 1952?', ['Miss Universum', 'Euroviisut', 'Olympiakultaa hiihdossa', 'Syksyn Sävelen'])),
  visa('v-mitat', 'Mitat ja painot',
    q(ISOT, 'Kumpi painaa enemmän: kilo höyheniä vai kilo kiviä?', ['Yhtä paljon', 'Kivet', 'Höyhenet'], ['scales', 'stone-pile', 'feather']),
    q(VANHEMMAT, 'Montako senttiä on yksi tuuma?', ['Noin 2,5', 'Noin 1', 'Noin 5', 'Noin 10'])),
  visa('v-urheilu', 'Urheilu',
    q(PIENET, 'Millä pelataan jääkiekkoa?', ['Mailalla', 'Melalla', 'Keilalla', 'Tikalla'], ['hockey', 'canoe', 'bowling-pin', 'dart']),
    q(ISOVANHEMMAT, 'Kuka voitti Münchenin olympialaisissa 1972 sekä 5 000 että 10 000 metriä?', ['Lasse Virén', 'Paavo Nurmi', 'Pekka Vasala', 'Juha Väätäinen'])),
  visa('v-sadut', 'Sadut',
    q(PIENET, 'Montako pientä porsasta rakensi talon?', ['Kolme', 'Yksi', 'Viisi', 'Seitsemän'], ['pig pig pig', 'pig', 'pig pig pig pig pig', 'pig pig pig pig pig pig pig']),
    q(VANHEMMAT, 'Mikä on Peppi Pitkätossun apinan nimi?', ['Herra Tossavainen', 'Herra Hakkarainen', 'Pikku-Ukko', 'Tommi'])),
  visa('v-torni', 'Rakennukset',
    q(ISOT, 'Missä kaupungissa on Eiffel-torni?', ['Pariisissa', 'Helsingissä', 'Lontoossa', 'New Yorkissa']),
    q(VANHEMMAT, 'Missä kaupungissa on Näsinneula?', ['Tampereella', 'Turussa', 'Lahdessa', 'Kuopiossa'])),
  visa('v-keittio', 'Keittiö',
    q(PIENET, 'Millä syödään keittoa?', ['Lusikalla', 'Veitsellä', 'Saksilla', 'Hammasharjalla'], ['spoon', 'bowie-knife', 'scissors', 'toothbrush']),
    q(ISOVANHEMMAT, 'Mihin separaattoria käytettiin maatilalla?', ['Erottamaan kerma maidosta', 'Puimaan viljaa', 'Keräämään perunoita', 'Keritsemään lampaita'])),
  visa('v-koirat', 'Koirat',
    q(PIENET, 'Montako jalkaa on kahdella koiralla yhteensä?', ['8', '4', '6', '10']),
    q(VANHEMMAT, 'Mikä on Suomen kansalliskoira?', ['Suomenpystykorva', 'Lapinporokoira', 'Suomenajokoira', 'Karjalankarhukoira'])),
  visa('v-joulu1', 'Joulu',
    q(PIENET, 'Missä tunturissa Joulupukki asuu?', ['Korvatunturilla', 'Käsikukkulalla', 'Varvasmäellä', 'Polvikalliolla'], ['human-ear', 'hand', 'footprint', 'leg']),
    q(VANHEMMAT, 'Missä kaupungissa joulurauha julistetaan aattona kello 12?', ['Turussa', 'Porvoossa', 'Helsingissä', 'Rovaniemellä']), 'joulu'),
  visa('v-joulu2', 'Jouluperinteet',
    q(ISOT, 'On 18. joulukuuta. Montako yötä on jouluaattoon?', ['6', '4', '7', '8']),
    q(ISOVANHEMMAT, 'Minkä päivän jälkeen joulu on perinteen mukaan ohi?', ['Nuutinpäivän', 'Tapaninpäivän', 'Loppiaisen', 'Kynttilänpäivän']), 'joulu'),
];

const kuvat = (s: string): Kuva[] => s.trim().split('\n').map((r) => { const [e, ...n] = r.trim().split(' '); return { e, n: n.join(' ') }; });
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

/** Näyteltävät: yksi selkeä asia, jonka voi arvata yhdellä tai kahdella sanalla. */
const nay = (id: string, f: NaytteleItem['for'], pic: string, text: string, istuen = false): NaytteleItem => ({ id, for: f, pic, text, ...(istuen ? { istuen } : {}) });
const NAYTTELE: NaytteleItem[] = [
  nay('y1', 'kids', 'elephant', 'Norsu'),
  nay('y2', 'kids', 'monkey', 'Apina'),
  nay('y3', 'kids', 'frog', 'Sammakko'),
  nay('y4', 'kids', 'penguin', 'Pingviini'),
  nay('y5', 'kids', 'snake', 'Käärme'),
  nay('y6', 'kids', 'vintage-robot', 'Robotti'),
  nay('y7', 'kids', 'ghost', 'Kummitus'),
  nay('y8', 'kids', 'toothbrush', 'Hampaiden pesu', true),
  nay('y9', 'kids', 'pool-dive', 'Uiminen'),
  nay('y10', 'kids', 'night-sleep', 'Nukkuminen', true),
  nay('y11', 'adults', 'fishing-pole', 'Kalastaminen', true),
  nay('y12', 'adults', 'steering-wheel', 'Auton ajaminen', true),
  nay('y13', 'adults', 'violin', 'Viulun soittaminen', true),
  nay('y14', 'adults', 'vacuum-cleaner', 'Imurointi'),
  nay('y15', 'adults', 'baby-face', 'Vauvan nukuttaminen', true),
  nay('y16', 'adults', 'weight-lifting-up', 'Painonnosto'),
  nay('y17', 'adults', 'comb', 'Kampaaja'),
  nay('y18', 'adults', 'hot-surface', 'Saunominen', true),
  nay('y19', 'adults', 'photo-camera', 'Valokuvaaja'),
  nay('y20', 'adults', 'juggler', 'Jonglööri'),
  nay('y21', 'all', 'skier', 'Hiihtäminen'),
  nay('y22', 'all', 'boxing-glove', 'Nyrkkeily'),
  nay('y23', 'all', 'grand-piano', 'Pianon soittaminen', true),
  nay('y24', 'all', 'noodles', 'Spagetin syöminen', true),
  nay('y25', 'all', 'kangaroo', 'Kenguru'),
  nay('y26', 'all', 'chicken', 'Kana'),
  nay('y27', 'all', 'snowman', 'Lumiukon tekeminen'),
  nay('y28', 'all', 'cycling', 'Pyöräily'),
  nay('y29', 'all', 'shower', 'Suihkussa käynti'),
  nay('y30', 'all', 'balloons', 'Ilmapallon puhaltaminen', true),
  { ...nay('y-j1', 'all', 'present', 'Lahjan avaaminen', true), teema: 'joulu' },
  { ...nay('y-j2', 'all', 'santa-hat', 'Joulupukki'), teema: 'joulu' },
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
  luku('l-piano', 'Montako kosketinta on tavallisessa pianossa?', 'kosketinta', 88, 200),
  luku('l-shakki', 'Montako ruutua on shakkilaudalla?', 'ruutua', 64, 200),
  luku('l-dalma', 'Montako dalmatialaista on kuuluisan koirasadun nimessä?', 'koiraa', 101, 300),
  luku('l-hampaat', 'Montako hammasta on aikuisella, jos kaikki ovat tallella?', 'hammasta', 32, 100),
  luku('l-marathon', 'Montako täyttä kilometriä on maratonilla?', 'km', 42, 150),
  luku('l-halti', 'Montako metriä korkealla on Suomen korkein kohta Haltilla?', 'm', 1324, 5000),
  luku('l-eiffel', 'Montako metriä korkea Eiffel-torni on antenneineen?', 'm', 330, 1000),
  luku('l-norsu', 'Montako kuukautta norsu odottaa poikastaan?', 'kuukautta', 22, 60),
  luku('l-luut', 'Montako luuta on aikuisella ihmisellä?', 'luuta', 206, 600),
  luku('l-kortit', 'Montako korttia on korttipakassa ilman jokereita?', 'korttia', 52, 150),
  luku('l-burj', 'Montako metriä korkea on maailman korkein rakennus Burj Khalifa?', 'm', 828, 2000),
  luku('l-stadion', 'Montako metriä korkea on Helsingin olympiastadionin torni?', 'm', 72, 300),
  { ...luku('l-joulu', 'Montako yötä on juhannusaatosta 2026 jouluaattoon 2026?', 'yötä', 188, 365), teema: 'joulu' },
];

// ---------- laaja sisältö riveistä (leiri-lisaa.ts) ----------

/** Pysyvä tunnus tekstistä: peli muistaa näytetyt tehtävät, vaikka rivien järjestys muuttuu. */
const tunnus = (etu: string, s: string) => `${etu}-${[...s].reduce((h, c) => (Math.imul(h, 31) + c.codePointAt(0)!) >>> 0, 7).toString(36)}`;
/** Rivit kentiksi; alun "*" = jouluteema */
const rivit = <T>(etu: string, s: string, f: (k: string[], id: string) => T): T[] =>
  s.trim().split('\n').map((r) => {
    const joulu = r.startsWith('*');
    const teksti = joulu ? r.slice(1) : r;
    return { ...f(teksti.split('|'), tunnus(etu, teksti)), ...(joulu ? { teema: 'joulu' as const } : {}) };
  });
const TAHDET: Record<string, string> = { P: PIENET, S: ISOT, V: VANHEMMAT, I: ISOVANHEMMAT };
const lista = (s: string) => s.trim().split(/[;\n]/).map((x) => x.trim()).filter(Boolean);

const LISAA = {
  visa: rivit('v', L.VISA_RIVIT, ([topic, p, kp, ko, kuvatK, a, ap, ao], id): VisaItem => ({ id, topic, kids: q(TAHDET[p], kp, ko.split(';'), kuvatK ? kuvatK.split(';') : undefined), adults: q(TAHDET[a], ap, ao.split(';')) })),
  suurennus: rivit('z', L.SUURENNUS_RIVIT, ([r], id): SuurennusItem => { const [oikea, ...harhat] = r.split(';'); return suur(id, oikea, ...harhat); }),
  piirra: rivit('p', L.PIIRRA_RIVIT, ([pic, title], id) => ({ id, pic, title })),
  nayttele: rivit('y', L.NAYTTELE_RIVIT, ([k, pic, text, i], id): NaytteleItem => nay(id, k === 'K' ? 'kids' : k === 'A' ? 'adults' : 'all', pic, text, i === 'i')),
  sutkaus: rivit('u', L.SUTKAUS_RIVIT, ([prompt], id) => ({ id, prompt })),
  lauseet: rivit('c', L.LAUSE_RIVIT, ([prompt], id) => ({ id, prompt })),
  kartta: rivit('k', L.KARTTA_RIVIT, ([map, pic, name, lat, lon, hint], id): KarttaItem => paikka(id, map, pic, name, Number(lat), Number(lon), hint)),
  lahin: rivit('l', L.LAHIN_RIVIT, ([prompt, unit, answer, max], id): LahinItem => luku(id, prompt, unit, Number(answer), Number(max))),
  huijari: rivit('h', L.HUIJARI_RIVIT, ([tapa, pic, task], id): HuijariItem => ({ id, tapa: tapa as HuijariItem['tapa'], pic, task })),
};

export const leiriPerus: LeiriContent = {
  eniten: rivit('e', L.ENITEN_RIVIT, ([prompt], id) => ({ id, prompt })),
  // kolmas kenttä "-": asteikko ei sovi tavaroille
  mittari: rivit('m', L.MITTARI_RIVIT, ([ala, yla, t], id) => ({ id, ala, yla, ...(t === '-' ? { tavaroille: false as const } : {}) })),
  visa: [...VISA, ...LISAA.visa],
  suurennus: [...SUURENNUS, ...LISAA.suurennus],
  esineet: [...ESINEET, ...kuvat(L.ESINEET_LISAA)],
  nayttele: [...NAYTTELE, ...LISAA.nayttele],
  kartta: [...KARTTA, ...LISAA.kartta],
  lahin: [...LAHIN, ...LISAA.lahin],
  piirra: [
    ...LISAA.piirra,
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
    { id: 'u1', prompt: 'Minne pesukoneen syömät sukat oikeasti menevät?' },
    { id: 'u2', prompt: 'Huonoin mahdollinen nimi koiralle' },
    { id: 'u3', prompt: 'Mitä ei kannata ottaa mukaan saunaan?' },
    { id: 'u4', prompt: 'Uusi olympialaji, jonka meidän perhe voittaisi' },
    { id: 'u5', prompt: 'Mitä lohikäärme tilaa ravintolassa?' },
    { id: 'u6', prompt: 'Avasit jääkaapin, ja siellä olikin…' },
    { id: 'u7', prompt: 'Mitä kissa ajattelee, kun se tuijottaa seinää?' },
    { id: 'u8', prompt: 'Maailman huonoin keksintö' },
    { id: 'u9', prompt: 'Mitä naapuri luulee meidän tekevän juuri nyt?' },
    { id: 'u10', prompt: 'Kuninkaan salainen harrastus' },
    { id: 'u-j1', prompt: 'Mitä Joulupukki sanoo, kun reki ei käynnisty?', teema: 'joulu' },
    { id: 'u-j2', prompt: 'Lahja, jota kukaan ei ole ikinä toivonut', teema: 'joulu' },
  ],
  // Lauseen alku, jonka jokainen voi täydentää iästä ja tiedoista riippumatta
  lauseet: [
    ...LISAA.lauseet,
    { id: 'c1', prompt: 'Jos olisin eläin, olisin ____' },
    { id: 'c2', prompt: 'Maailman paras tuoksu on ____' },
    { id: 'c3', prompt: 'En ikinä söisi ____' },
    { id: 'c4', prompt: 'Salainen supervoimani on ____' },
    { id: 'c5', prompt: 'Jos saisin päättää, koulussa opetettaisiin ____' },
    { id: 'c6', prompt: 'Minua pelottaa vähän ____' },
    { id: 'c7', prompt: 'Autiolle saarelle ottaisin mukaan ____' },
    { id: 'c8', prompt: 'Miljoonalla eurolla ostaisin ensimmäisenä ____' },
    { id: 'c9', prompt: 'Paras lahja, jonka olen saanut, on ____' },
    { id: 'c10', prompt: 'Osaan yllättävän hyvin ____' },
    { id: 'c11', prompt: 'Lempipaikkani on ____' },
    { id: 'c12', prompt: 'Minua naurattaa aina ____' },
    { id: 'c13', prompt: 'Jos olisin päivän näkymätön, ____' },
    { id: 'c14', prompt: 'Maailman tylsin asia on ____' },
    { id: 'c15', prompt: 'Jos minulla olisi oma kauppa, myisin siellä ____' },
    { id: 'c16', prompt: 'Haluaisin joskus oppia ____' },
    { id: 'c17', prompt: 'Aamupalalla pitäisi olla joka päivä ____' },
    { id: 'c18', prompt: 'Minulla menee hermot, kun ____' },
    { id: 'c19', prompt: 'Uuden lemmikkini nimi olisi ____' },
    { id: 'c20', prompt: 'Tulen heti iloiseksi, kun ____' },
    { id: 'c21', prompt: 'Jos olisin presidentti, kieltäisin ____' },
    { id: 'c22', prompt: 'Huonoin ruoka, jota olen maistanut, on ____' },
    { id: 'c-j1', prompt: 'Joulussa parasta on ____', teema: 'joulu' },
    { id: 'c-j2', prompt: 'Joulupukilta toivoisin ____', teema: 'joulu' },
  ],
  huijari: [
    ...LISAA.huijari,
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
    'Vihainen lokki', 'Isän vanhat sukat', 'Räjähtävä puuro', 'Sata kiloa nakkeja', 'Jättiläisvauva', 'Kakku, jolla on silmät', 'Pieru purkissa',
    'Laulava vessaharja', 'Salainen tunneli mummolaan', 'Kolme lehmää ja yksi pyörä', 'Limainen peruna', 'Karvainen banaani', 'Tanssiva makkara', 'Ninja pyjamassa', 'Liikaa ketsuppia',
  ],
  vaaratNimet: [
    ...lista(L.VAARAT_NIMET),
    'Väsynyt sohva', 'Robotti lomalla', 'Suuttunut peruna', 'Ukkonen purkissa', 'Lehmä lomalla', 'Banaani kokouksessa', 'Eksynyt sukka', 'Koira bussissa', 'Kiireinen pilvi',
    'Koulun uusi rehtori', 'Muurahaisen syntymäpäivä', 'Salainen jäätelötehdas', 'Krokotiili kylvyssä', 'Naapurin auto', 'Laulava kaktus', 'Hiihtävä hai',
  ],
  iskulauseet: [
    ...lista(L.ISKULAUSEET),
    'En jaa', 'Kysy äidiltä', 'Minä en koskenut siihen', 'Maailman paras nukkuja', 'Vielä viisi minuuttia', 'Tämä oli puhdas aamulla', 'Nakkimestari', 'Varo, söin hernekeittoa',
    'Virallinen pomo', 'Täällä haisee voitto', 'Ei ennen kahvia', 'Synnyin tanssimaan', 'Kadonnut, palauta sohvalle', 'Huomenna siivoan',
  ],
};
