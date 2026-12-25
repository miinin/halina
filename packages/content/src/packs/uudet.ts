/**
 * Joulukuun 2026 uusien pelien sisältö riveinä: Vakooja mökissä, Pötypuhetta ja sanapelit
 * (Peitesanat, Sama vihje, Kolme kierrosta). Säännöt ovat samat kuin tiedostossa leiri-lisaa.ts.
 * Rikkinäinen puhelin ja Väärä taulu käyttävät samoja aiheita kuin Sanattoman piirroskierros (PIIRRA_RIVIT).
 */

/**
 * Vakoojan paikat: tunnus | varakuva | nimi. Valokuva tai piirros haetaan tunnuksella kansiosta
 * apps/web/src/assets/paikat (esim. kummakivi.webp); jos kuvaa ei ole, näytetään varakuva.
 */
export const PAIKAT_RIVIT = `
mansikkaniemi|strawberry|Mansikkaniemi
ruokolahti|lion|Ruokolahti
satama|harbor-dock|Lappeenrannan satama (Vetykioski)
imatrankoski|waterfall|Imatrankoski
kummakivi|stone-sphere|Kummakivi
ruotsinlaivanyokerho|cargo-ship|Ruotsinlaivan yökerho / buffet
taloyhtiontalkoot|rake|Taloyhtiön talkoot
yleinensauna|hot-surface|Yleinen sauna
kesafestarit|guitar|Kesäfestarit
kirpputori|price-tag|Kirpputori
pilkkikilpailut|fishing-hook|Pilkkikilpailut
kylakauppa|shop|Kyläkauppa
huoltoasemankahvio|gas-pump|Huoltoaseman kahvio
pakohuone|locked-door|Pakohuone
elokuvankuvauspaikka|clapperboard|Elokuvan kuvauspaikka
hylattyhuvipuisto|carousel|Hylätty huvipuisto
keskiaikaisetmarkkinat|medieval-pavilion|Keskiaikaiset markkinat
maanalainenbunkkeri|bunker|Maanalainen bunkkeri
tositvnkuvaukset|video-camera|Tosi-tv:n kuvaukset
antiikkihuutokauppa|banging-gavel|Antiikkihuutokauppa
salainenagenttikoulu|secret-book|Salainen agenttikoulu
aikakoneenlaboratorio|backward-time|Aikakoneen laboratorio
sukellusvene|submarine|Sukellusvene
kummitustalo|haunting|Kummitustalo
`;

/** Sanapelien sanat: kuva | sana. Lisäksi mukana ovat tavarat ja Suurennuslasin kuvat. Sanan pitää olla lapsellekin tuttu. */
export const SANAT_RIVIT = `
mountaintop|Vuori
island|Saari
volcano|Tulivuori
waterfall|Vesiputous
forest|Metsä
desert|Aavikko
bridge|Silta
road|Tie
rainbow-star|Tähti
lightning-arc|Salama
tornado|Pyörremyrsky
snowing|Lumisade
raining|Sade
earth-africa-europe|Maapallo
ringed-planet|Planeetta
night-sleep|Uni
heart-organ|Sydän
hand|Käsi
footprint|Jalka
eye-target|Silmä
nose-front|Nenä
human-ear|Korva
beard|Parta
mustache|Viikset
skeleton|Luuranko
wizard-staff|Taikasauva
wizard-face|Velho
witch-flight|Noita
mounted-knight|Ritari
pirate-captain|Merirosvo
astronaut-helmet|Astronautti
cook|Kokki
police-badge|Poliisi
diving-helmet|Sukeltaja
ninja-head|Ninja
vampire-dracula|Vampyyri
troll|Peikko
mermaid|Merenneito
giant|Jättiläinen
fairy|Keiju
king|Kuningas
queen-crown|Kuningatar
throne-king|Valtaistuin
angel-wings|Enkeli
teacher|Opettaja
boxing-glove|Nyrkkeily
goal-keeper|Maalivahti
podium-winner|Voittaja
bow-arrow|Jousipyssy
broadsword|Miekka
shield|Kilpi
catapult|Katapultti
cannon|Tykki
unlit-bomb|Pommi
treasure-map|Aarrekartta
tree-swing|Keinu
kid-slide|Liukumäki
sand-castle|Hiekkalinna
marshmallows|Vaahtokarkki
present|Lahja
carousel|Karuselli
film-projector|Elokuva
newspaper|Uutiset
money-stack|Raha
gold-bar|Kulta
chess-knight|Shakki
card-ace-hearts|Pelikortti
target-dummy|Maalitaulu
magic-lamp|Taikalamppu
snowflake-2|Lumi
ice-cube|Jää
wool|Villa
nest-eggs|Pesä
beehive|Hunaja
milk-carton|Maito
sliced-bread|Paahtoleipä
bowl-of-rice|Puuro
noodles|Spagetti
soda-can|Limu
teapot|Tee
coffee-beans|Kahvi
salt-shaker|Suola
fishing-net|Verkko
rope-coil|Köysi
breaking-chain|Ketju
nails|Naula
gears|Ratas
battery-pack|Akku
satellite-communication|Avaruusasema
traffic-lights-red|Liikennevalot
car-key|Autonavain
steering-wheel|Ratti
cargo-ship|Laiva
canoe|Melonta
swimfins|Räpylät
mirror-mirror|Peili
theater-curtains|Verho
stairs|Portaat
chimney|Savupiippu
exit-door|Uloskäynti
hospital|Sairaala
prisoner|Vanki
handcuffs|Käsiraudat
sherlock-holmes|Etsivä
bandage-roll|Laastari
tooth|Hammaslääkäri
shower|Suihku
bubbles|Kupla
candle-holder|Kynttelikkö
fireplace|Takka
smoke-bomb|Savu
match-tip|Tulitikku
hot-surface|Sauna
wood-pile|Halko
wood-axe|Kirves
tree-branch|Oksa
oak-leaf|Lehti
high-grass|Ruoho
clover|Apila
daisy|Päivänkakkara
spider-web|Seitti
snake-egg|Muna
feathered-wing|Siipi
paw|Tassu
fish-bucket|Kalastaja
bone-gnawer|Luu
dog-house|Koirankoppi
jumping-dog|Koira
cat|Kissa
rooster|Aamu
trombone|Pasuuna
musical-notes|Nuotti
love-song|Laulu
megaphone|Huuto
conversation|Juttelu
think|Ajatus
party-popper|Juhlat
cake-slice|Synttärit
calendar|Joulukuu
`;

/** Outo mutta tosi kysymys | oikea vastaus | talon valheet (käytetään, jos pelaajien valheita on vähän) */
export const POTY_RIVIT = `
Mikä eläin kakkaa kuution muotoisia papanoita?|Vompatti|Kapybara;Laiskiainen;Mäyrä
Mikä on Skotlannin kansalliseläin?|Yksisarvinen|Lohikäärme;Karvainen lehmä;Merihirviö
Montako sydäntä mustekalalla on?|Kolme|Yksi;Kahdeksan;Yhdeksän
Minkä väristä mustekalan veri on?|Sinistä|Vihreää;Mustaa;Oranssia
Mitä merisaukot tekevät, etteivät ajaudu unissaan erilleen?|Pitävät toisiaan tassusta|Sitovat hännät solmuun;Nukkuvat kivien alla;Purevat samaa oksaa
Mistä flamingo saa vaaleanpunaisen värinsä?|Ruoasta|Auringosta;Mudasta;Häpeilystä
Minkä muotoinen myrsky pyörii Saturnuksen pohjoisnavalla?|Kuusikulmion|Sydämen;Kolmion;Donitsin
Mikä on maailman yleisin lintu?|Kana|Varpunen;Pulu;Lokki
Mikä hedelmä on kasvitieteen mukaan marja, vaikka mansikka ei ole?|Banaani|Omena;Vadelma;Kirsikka
Millä ruumiinosalla perhonen maistaa ruokansa?|Jaloillaan|Silmillään;Vatsallaan;Selällään
Mikä strutsilla on pienempi kuin sen silmä?|Aivot|Sydän;Varvas;Muna
Minkä värinen iho jääkarhulla on turkin alla?|Musta|Vaaleanpunainen;Valkoinen;Sininen
Kuinka kauan jotkin etanat voivat nukkua yhteen menoon?|Kolme vuotta|Kolme tuntia;Kaksi päivää;Viisi viikkoa
Mitä lemmikkiä Sveitsissä ei saa pitää yksinään?|Marsua|Hamsteria;Kilpikonnaa;Käärmettä
Minä ketsuppia myytiin Amerikassa 1830-luvulla?|Lääkkeenä|Hiusvoiteena;Maalina;Koiranruokana
Miksi kuplamuovi alun perin keksittiin?|Tapetiksi|Patjaksi;Sadetakiksi;Uimapuvuksi
Mikä eläin antoi nimen Kanariansaarille?|Koira|Kanarialintu;Kana;Kaniini
Mitä peliä astronautti pelasi Kuussa vuonna 1971?|Golfia|Jalkapalloa;Shakkia;Tennistä
Mitä peliyhtiö Nintendo valmisti, kun se perustettiin vuonna 1889?|Pelikortteja|Paperilyhtyjä;Leijoja;Riisikulhoja
Mitä Lego valmistaa kappaleissa laskettuna enemmän kuin yksikään muu tehdas?|Renkaita|Hattuja;Ikkunoita;Hammasrattaita
Mitä lintuja vastaan Australian armeija taisteli ja hävisi vuonna 1932?|Emuja|Papukaijoja;Pingviinejä;Lokkeja
Mitä Savonlinnan MM-kisoissa on heitetty?|Kännyköitä|Kumisaappaita;Haukia;Perunoita
Mitä soitinta Oulun MM-kisoissa soitetaan?|Ilmakitaraa|Nenähuilua;Sahaa;Kattilankantta
Missä Hyrynsalmella pelataan jalkapallon MM-kisoja?|Suossa|Järvessä;Saunassa;Hiekkakuopassa
Millä eläimellä on lähes samanlaiset sormenjäljet kuin ihmisellä?|Koalalla|Karhulla;Norsulla;Saukolla
Minkä värinen lentokoneen musta laatikko on?|Oranssi|Valkoinen;Hopeinen;Vihreä
Mikä vihannes oli ennen vanhaan usein violetti?|Porkkana|Kurkku;Herne;Maissi
Miltä avaruus haisee astronauttien mukaan?|Palaneelta pihviltä|Märältä koiralta;Vaniljalta;Sitruunalta
Kuinka kauan historian lyhin sota kesti?|Alle tunnin|Yhden viikon;Kolme päivää;Kuusi tuntia
Mitä muurahaiskarhulla ei ole lainkaan?|Hampaita|Häntää;Korvia;Kynsiä
Missä katkaravun sydän on?|Päässä|Pyrstössä;Jalassa;Selässä
Mitä Eiffel-torni tekee kesähelteellä?|Kasvaa pituutta|Vaihtaa väriä;Hyrisee hiljaa;Tuoksuu raudalta
Banaani on aivan pikkuisen… mitä?|Radioaktiivinen|Magneettinen;Sähköinen;Itsevalaiseva
Norjan kaarti on lyönyt ritariksi Nils Olavin. Mikä Nils on?|Pingviini|Poro;Lunni;Laivakoira
Mikä eläin oli alaskalaisen kylän kunniapormestari 20 vuotta?|Kissa|Hirvi;Aasi;Mursu
Mitä delfiineillä on, vaikka ne eivät osaa puhua?|Omat nimet|Salainen kerho;Lempinumerot;Syntymäpäivät
Mitä lehmillä on tutkimusten mukaan?|Parhaita ystäviä|Lempivärejä;Kutiavia sarvia;Unelma-ammatteja
Mikä planeetta kelluisi vedessä, jos löytyisi tarpeeksi iso kylpyamme?|Saturnus|Mars;Venus;Merkurius
Millä mantereella on maailman suurin aavikko?|Etelämantereella|Afrikassa;Aasiassa;Australiassa
Mitä mansikan pinnan pienet pisteet oikeasti ovat?|Hedelmiä|Karvoja;Silmuja;Ilmareikiä
Mitä jääkiekkofanit heittävät jäälle Detroitissa?|Mustekaloja|Kumiankkoja;Pizzaa;Lapasia
Millä muinaiset roomalaiset pesivät vaatteitaan?|Pissalla|Viinillä;Hunajalla;Hiekalla
Millaisella tyynyllä muinaiset egyptiläiset nukkuivat?|Kivisellä|Kissankarvaisella;Hiekkaisella;Leivotulla
Mitä muinaiset egyptiläiset ajelivat pois, kun perheen kissa kuoli?|Kulmakarvat|Säärikarvat;Parran;Koiran hännän
Mikä oli ensimmäinen eläin avaruudessa?|Banaanikärpänen|Koira;Apina;Hiiri
Mikä porolla vaihtaa väriä talveksi turkin lisäksi?|Silmät|Kieli;Sarvet;Hampaat
Minkä mukaan Islannin puhelinluettelo on aakkosissa?|Etunimen|Kotikadun;Ammatin;Lemmikin nimen
Mitä Tanskassa heitetään naimattoman päälle, kun hän täyttää 25?|Kanelia|Sinappia;Lunta;Konfettia
Mitä espanjalaisessa Buñolin kylässä heitellään joka elokuu?|Tomaatteja|Munia;Vesi-ilmapalloja;Kakkuja
Minkä perässä ihmiset juoksevat mäkeä alas eräässä englantilaisessa kisassa?|Juuston|Lampaan;Tynnyrin;Kaalin
Mitä Thaimaan Lopburissa järjestetään apinoille kerran vuodessa?|Juhlabuffet|Elokuvailta;Kauneuskilpailu;Uimakoulu
Minkä muotoisia vesimeloneja Japanissa kasvatetaan?|Kuution|Banaanin;Pullon;Kirjaimen
Mitä Japanin Naran peurat tekevät, kun ne haluavat keksin?|Kumartavat|Tanssivat;Vinkkaavat silmää;Laulavat
Mikä eläin voi elää viikon ilman päätä?|Torakka|Käärme;Kilpikonna;Hamsteri
Mistä tulivat signaalit, joita australialaiset tähtitieteilijät ihmettelivät vuosia?|Mikroaaltouunista|Lampaan kellosta;Vakoojasatelliitista;Naapurin radiosta
Missä tiikerillä on raitoja turkin lisäksi?|Ihossa|Kielessä;Hampaissa;Kynsissä
Kuinka usein laiskiainen käy kakalla?|Kerran viikossa|Kerran tunnissa;Kerran kuussa;Kerran vuodessa
Kuka synnyttää merihevosen poikaset?|Isä|Isoäiti;Kuningatar;Naapuri
Mitä jotkin pingviinit antavat lahjaksi rakkaalleen?|Kiven|Kalan;Sulan;Lumipallon
Mitä maailman ensimmäinen nettikamera kuvasi?|Kahvinkeitintä|Kissaa;Ovikelloa;Liikenneruuhkaa
Mistä hammasharjan harjakset tehtiin ennen nailonia?|Sian karvoista|Heinästä;Kissan viiksistä;Männynneulasista
Millä kirjoitusvirheet pyyhittiin ennen pyyhekumia?|Leivällä|Juustolla;Kielellä;Hiekalla
Kenen kodin takia tietyömaa on Islannissa pysäytetty?|Haltijoiden|Lohikäärmeen;Merirosvojen;Lunnien
Montako kertaa salama iski puistonvartija Roy Sullivaniin?|Seitsemän|Kaksi;Kolme;Kaksitoista
Mitä pientä eläintä norsut väistävät?|Mehiläistä|Perhosta;Kanaa;Etanaa
Mitä vauvalla on enemmän kuin aikuisella?|Luita|Varpaita;Hampaita;Lihaksia
Montako silmää mehiläisellä on?|Viisi|Kaksi;Kahdeksan;Sata
*Mitä japanilaiset syövät perinteisesti jouluna?|Paistettua kanaa|Sushia;Riisipuuroa;Kalakeittoa
*Mitä Ukrainassa ripustetaan kuuseen tuomaan onnea?|Hämähäkinseittejä|Perunoita;Villasukkia;Sieniä
*Millä Venezuelan Caracasissa mennään jouluaamuna kirkkoon?|Rullaluistimilla|Aasilla;Köysiradalla;Takaperin
*Mitä Norjassa piilotetaan jouluaattona noidilta?|Luudat|Kattilat;Sukset;Villasukat
`;

/** Miinin-paketti: Pötypuhetta samoin sarakkein */
export const POTY_MIININ = `
Mistä koripallon ensimmäiset korit tehtiin vuonna 1891?|Persikkakoreista|Roskakoreista;Kalaverkoista;Hattulaatikoista
Miten pallo saatiin pois koripallon ensimmäisistä koreista?|Kiipeämällä tikkaille|Ravistamalla seinää;Kalastamalla;Pyytämällä kiltisti
Mikä nisäkäs munii?|Vesinokkaeläin|Majava;Siili;Lepakko
Mitä vesinokkaeläin tekee ultraviolettivalossa?|Hohtaa|Nukahtaa;Piereskelee;Hyppii
Kuka löysi varastetun jalkapallon MM-pokaalin vuonna 1966?|Koira|Postinkantaja;Kuningatar;Koulupoika
Mikä eläin ennusti jalkapallon MM-kisojen tuloksia vuonna 2010?|Mustekala|Marsu;Lehmä;Kultakala
Pikachun nimessä pika on kipinä. Mitä on chu?|Hiiren vikinää|Salaman rätinää;Aivastus;Veturin puhinaa
Mistä harrastuksesta Pokémonin keksijä sai idean peliin?|Hyönteisten keräilystä|Kalastuksesta;Postimerkeistä;Sienestyksestä
Mistä kasvista aspiriinin idea on peräisin?|Pajusta|Sitruunasta;Nokkosesta;Kaktuksesta
Mistä penisilliini löytyi?|Homeesta|Mudasta;Merivedestä;Munankuoresta
Minkä eläimen myrkystä kehitettiin lääke diabetekseen?|Liskon|Hämähäkin;Sammakon;Merisiilin
Millä eläimillä lääkärit ennen imivät verta potilaista?|Iilimadoilla|Lepakoilla;Hyttysillä;Punkeilla
Mitä ihmisen mahahappo pystyy syövyttämään?|Partaterää|Timanttia;Lasia;Kultasormusta
Mikä Lontoossa nimettiin Arsenalin mukaan vuonna 1932?|Metroasema|Silta;Puisto;Hampurilainen
Montako luuta hailla on?|Ei yhtään|Kaksi;Sata;Tuhat
`;
