/**
 * Joulukuun 2026 uusien pelien sisältö riveinä: Kaksoisagentti, Pötypuhetta, Salainen sääntö ja sanapelit
 * (Peiteoperaatio, Ykkösvihje, Kierroksilla). Säännöt ovat samat kuin tiedostossa leiri-lisaa.ts.
 * Rikkinäisen puhelimen aiheet ovat tiedostoissa leiri-lisaa.ts ja oma.ts (PIIRRA_RIVIT).
 */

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
Millaisella tyynyllä muinaiset egyptiläiset nukkuivat?|Kivisellä|Kissankarvaisella;Hiekkaisella;Leivotulla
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
Kuka synnyttää merihevosen poikaset?|Isä|Isoäiti;Kuningatar;Naapuri
Mitä jotkin pingviinit antavat lahjaksi rakkaalleen?|Kiven|Kalan;Sulan;Lumipallon
Mitä maailman ensimmäinen nettikamera kuvasi?|Kahvinkeitintä|Kissaa;Ovikelloa;Liikenneruuhkaa
Mistä hammasharjan harjakset tehtiin ennen nailonia?|Sian karvoista|Heinästä;Kissan viiksistä;Männynneulasista
Millä kirjoitusvirheet pyyhittiin ennen pyyhekumia?|Leivällä|Juustolla;Kielellä;Hiekalla
Kenen kodin takia tietyömaa on Islannissa pysäytetty?|Haltijoiden|Lohikäärmeen;Merirosvojen;Lunnien
Montako kertaa salama iski puistonvartija Roy Sullivaniin?|Seitsemän|Kaksi;Kolme;Kaksitoista
Mitä pientä eläintä norsut väistävät?|Mehiläistä|Perhosta;Kanaa;Etanaa
Mitä vauvalla on enemmän kuin aikuisella?|Luita|Varpaita;Hampaita;Lihaksia
Mitä tutkijat opettivat kimalaisille sokeripalkkiolla vuonna 2017?|Vierittämään palloa maaliin|Soittamaan kelloa;Väistämään autoja;Laskemaan sataan
*Mitä japanilaiset syövät perinteisesti jouluna?|Paistettua kanaa|Sushia;Riisipuuroa;Kalakeittoa
*Mitä Ukrainassa ripustetaan kuuseen tuomaan onnea?|Hämähäkinseittejä|Perunoita;Villasukkia;Sieniä
*Millä Venezuelan Caracasissa mennään jouluaamuna kirkkoon?|Rullaluistimilla|Aasilla;Köysiradalla;Takaperin
*Mitä Norjassa piilotetaan jouluaattona noidilta?|Luudat|Kattilat;Sukset;Villasukat
Mistä syystä oravat istuttavat vahingossa tuhansia puita vuodessa?|Ne unohtavat kätkönsä|Ne riitelevät;Ne pelkäävät pimeää;Ne kompastelevat
Millä amerikkalainen Joey Chestnut on voittanut maailmanmestaruuksia?|Hodarien syömisellä|Leuanvedolla;Kuorsaamisella;Kananmunien heitolla
Mitä norjalainen Rjukan rakensi vuorelle, koska talvella kaupunkiin ei paista aurinko?|Jättipeilejä|Taivashissin;Lasikaton;Tekokuun
Mitä eräs tanskalainen tähtitieteilijä Tyko Brahe menetti kaksintaistelussa?|Nenänsä|Hattunsa;Peruukkinsa;Kaukoputkensa
Mitä Tyko Brahen hirven kerrotaan tehneen illallisilla?|Juoneen liikaa olutta|Nukahtaneen soppaan;Purreen kuningasta;Tanssineen pöydällä
Kuka valittiin Islannissa Reykjavikin pormestariksi vuonna 2010?|Koomikko|Kalastaja;Lammas;Jalkapallotuomari
Mitä Ruotsissa pystytetään Gävlen torille joka joulu ja mitä sille usein käy?|Olkipukki, joka poltetaan|Lumiukko, joka sulaa;Kuusi, joka kaatuu;Juusto, joka syödään
Mitä koirat tekevät useammin, kun ihminen katsoo?|Liikuttavat kulmiaan|Räpyttävät korviaan;Nuolevat nenäänsä;Istuvat suorassa
Mistä varis tunnistaa vielä vuosien päästä ihmisen, joka kiusasi sitä?|Kasvoista|Äänestä;Kengistä;Autosta
Mitä jotkin mustekalat tekevät kaloille välillä ihan ilman näkyvää syytä?|Lyövät niitä|Kutittavat niitä;Vinkkaavat niille;Varastavat niiden suomuja
Mitä simpanssit laittoivat Sambiassa korvaansa ja pian muutkin matkivat?|Ruohonkorren|Banaaninkuoren;Kiven;Kukan
Minkä nimen ruotsalaisvanhemmat yrittivät antaa lapselleen vastalauseeksi vuonna 1996?|43 merkin sekamelskan|Pelkän pisteen;Kuninkaan puhelinnumeron;Nimen Älä
Mitä kaupunki Hollannissa rakensi oraville tien yli?|Oman sillan|Suojatien;Köysiradan;Liikennevalot
Kuka hoiti vaihteita Etelä-Afrikan rautateillä 1880-luvulla ja sai palkaksi muun muassa olutta?|Paviaani|Papukaija;Kameli;Kummitus
Mitä melkein kaikki alaskalaisen Whittierin kaupungin asukkaat tekevät?|Asuvat samassa talossa|Ovat samannimisiä;Nukkuvat veneissä;Soittavat torvea
Mikä ahdisteli naista Saksassa vuonna 2015 niin, että poliisi otti sen kiinni?|Orava|Joutsen;Robotti-imuri;Puhuva papukaija
Mitä 1904 olympiamaratonin ensimmäisenä maaliin tullut oli tehnyt matkalla?|Ajanut autolla|Lainannut hevosta;Nukkunut kolme tuntia;Vaihtanut veljeensä
Mikä keskeytti olympiamaratonin neljänneksi tulleen kuubalaisen matkan vuonna 1904?|Omenat ja päiväunet|Karhu ja joki;Häät ja kakku;Sade ja sateenvarjo
Miksi Lontoon Big Benin kello myöhästyi vuonna 1949?|Kottaraiset istuivat viisarilla|Kellonsoittaja nukahti;Sumu painoi viisareita;Rotta söi vaijerin
Miten Big Benin kelloa säädetään nopeammaksi?|Lisäämällä kolikko|Kaatamalla öljyä;Puhaltamalla;Kiristämällä köyttä
Mitä unohtui Westerosiin Game of Thrones -jaksossa vuonna 2019?|Kahvimuki|Puhelin;Polkupyörä;Aurinkolasit
Mitä Van Halen -yhtye vaati konserttisopimuksessa poistamaan karkkikulhosta?|Ruskeat karkit|Punaiset karkit;Kaikki karkit;Paperit
Mitä NASA oli tehnyt ensimmäisen kuukävelyn alkuperäisille videonauhoille?|Nauhoittanut päälle|Myynyt ne Venäjälle;Unohtanut ne Kuuhun;Unohtanut ne junaan
Mihin NASAn 125 miljoonan dollarin Mars-luotain kompastui vuonna 1999?|Tuumiin ja metreihin|Hiekkamyrskyyn;Puuttuvaan paristoon;Väärään planeettaan
Mitä Kanada ja Tanska jättivät vuorotellen kiistellylle saarelle vuosikymmeniä?|Pullon viinaa|Vihaisen kirjeen;Lumiukon;Hylkeen kuvan
Mitä belgialainen maanviljelijä muutti vahingossa, kun hän siirsi kiven traktorinsa tieltä?|Ranskan rajaa|Joen suuntaa;Kirkon paikkaa;Aikavyöhykettä
Mikä voitti brittiläisen tutkimusaluksen nimiäänestyksen vuonna 2016?|Boaty McBoatface|Uppoava Kuningatar;Kelluva Teekuppi;Sir Splash
Mitä Lontoon vanhalle sillalle tapahtui, kun amerikkalainen osti sen vuonna 1968?|Se siirrettiin Arizonaan|Se katosi mereen;Siitä tuli hotelli;Se myytiin takaisin
Mitä Victor Lustig myi 1925 romukauppiaalle, vaikka ei omistanut sitä?|Eiffel-tornin|Kuun;Louvren;Ranskan armeijan
Mitä rouvat kantoivat selässään Weinsbergin linnasta, kun saivat viedä tärkeimmän omaisuutensa?|Miehensä|Kattilansa;Kultansa;Lehmänsä
*Mitä Islannissa kerrotaan joulukissan tekevän niille, jotka eivät saa uusia vaatteita?|Syövän heidät|Raapivan ovet;Vievän lahjat;Nukkuvan heidän päällään
*Montako joulupukkia Islannissa perinteisesti on?|Kolmetoista|Kaksi;Seitsemän;Sata
Mikä eläinlauma hyökkäsi Napoleonin kimppuun hänen omassa metsästysjuhlassaan, kertoo vanha tarina?|Kanit|Hanhet;Vuohet;Siilit
Minkä lintujen täytyy tarun mukaan pysyä Lontoon Towerissa, ettei valtakunta kaadu?|Korppien|Joutsenten;Pulujen;Riikinkukkojen
Mistä vesinokkaeläimen poikaset juovat maitonsa?|Äidin turkista|Nokasta;Munankuoresta;Lätäköstä
Minkä värisenä vesinokkaeläin hohtaa ultraviolettivalossa?|Sinivihreänä|Kullanvärisenä;Oranssina;Raidallisena
Millä sammakko auttaa ruokaa alas kurkusta?|Silmillään|Varpaillaan;Kielen solmulla;Hyppimällä
Montako kaulanikamaa kirahvilla on?|Seitsemän, kuten ihmisellä|25;Yksi todella pitkä;Sata
Minkä värinen kirahvin kieli on?|Sinimusta|Vaaleanpunainen;Keltainen;Vihreä
Mitä gepardi tekee, koska se ei osaa karjua?|Naukuu|Haukkuu;Ammuu;Taputtaa tassuja
Mitä laiskiaisen turkissa kasvaa?|Levää|Kukkia;Marjoja;Perunoita
Minkä maan lippu ei ole suorakaiteen muotoinen?|Nepalin|Perun;Kenian;Islannin
Mitä Australiassa on enemmän kuin ihmisiä?|Kenguruita|Koaloja;Krokotiileja;Surffilautoja
Missä maassa on eniten saaria maailmassa?|Ruotsissa|Indonesiassa;Kreikassa;Japanissa
Miten delfiini nukkuu?|Puolet aivoista kerrallaan|Pää alaspäin;Kaverin selässä;Vain talvella
Mitä perhosen toukka syö usein ensimmäiseksi?|Oman munansa kuoren|Äitinsä siiven;Hiekanjyvän;Oman häntänsä
Mitä hedelmää ei saa viedä Singaporen metroon hajun takia?|Duriania|Banaania;Ananasta;Sitruunaa
Mitä Singaporessa ei saa myydä kaupassa?|Purukumia|Kumiankkoja;Sateenvarjoja;Jojoja
Minä Coca-Colaa markkinoitiin aluksi?|Päänsärkylääkkeenä|Hajuvetenä;Pesuaineena;Koiran juomana
Mistä tuotteesta luettiin viivakoodi kaupan kassalla ensimmäisen kerran?|Purukumipaketista|Maitopurkista;Hammastahnasta;Appelsiinista
Mistä frisbee on saanut nimensä?|Piirakkaleipomosta|Saturnuksen kuusta;Keksijän koirasta;Kiinalaisesta lautasesta
Mihin muovailuvaha Play-Doh alun perin tehtiin?|Tapettien puhdistamiseen|Ikkunoiden liimaamiseen;Leivän päälle;Korvatulpiksi
Mitä astronautille tapahtuu avaruudessa?|Hän kasvaa pituutta|Hiukset suoristuvat;Ääni madaltuu;Silmät vaihtavat väriä
Mitä astronautti salakuljetti avaruuteen vuonna 1965?|Voileivän|Hamsterin;Suklaakakun;Huuliharpun
Kuinka pitkä on yksi vuorokausi Venuksessa?|Pidempi kuin sen vuosi|Kymmenen minuuttia;Tasan viikko;Puoli tuntia
Mitä tutkijat uskovat satavan Neptunuksessa?|Timantteja|Hiekkaa;Kultaa;Suolaa
Minkä värinen auringonlasku on Marsissa?|Sininen|Vihreä;Tulipunainen;Musta
Mitä pyörtyvät vuohet tekevät, kun ne säikähtävät?|Kaatuvat jäykkinä kumoon|Hyppäävät puuhun;Vaihtavat väriä;Alkavat laulaa
Missä marokkolaiset vuohet kiipeilevät ruoan perässä?|Puissa|Katoilla;Kaktuksissa;Kamelin selässä
Mitä merisaukko säilyttää kainalossaan?|Lempikiveään|Kalanpäitä;Helmiä;Kampaa
Mitä erakkoravut tekevät, kun rannalta löytyy tyhjä iso kuori?|Jonottavat kokojärjestyksessä|Muuttavat siihen kaikki;Kantavat sen mereen;Rakentavat siitä muurin
Miten mehiläinen kertoo muille, missä kukat ovat?|Tanssimalla|Laulamalla;Piirtämällä vahaan;Puremalla
Missä heinäsirkan korvat ovat?|Vatsassa|Siivissä;Tuntosarvissa;Hännässä
Montako silmää mehiläisellä on?|Viisi|Kaksi;Kahdeksan;Sata
Montako silmäluomea kamelilla on yhdessä silmässä?|Kolme|Yksi;Viisi;Kymmenen
Mitä kamelin kyttyrässä on?|Rasvaa|Vettä;Ilmaa;Hiekkaa
Kuinka vanhaksi grönlanninhai voi elää?|Yli 270-vuotiaaksi|Alle kymmenvuotiaaksi;Viisikymppiseksi;Yhdeksänkymppiseksi
Mikä eläin palveli Puolan armeijassa toisessa maailmansodassa?|Karhu|Hirvi;Joutsen;Kilpikonna
Mikä Yhdysvalloissa kiellettiin hetkeksi vuonna 1943?|Viipaloitu leipä|Vihreät sukat;Jäätelö;Viheltäminen
Mille skoteilla on yli 400 sanaa?|Lumelle|Lampaalle;Sateelle;Villasukalle
Mikä on nuorempi kuin Oxfordin yliopisto?|Atsteekkien valtakunta|Kiinan muuri;Rooman valtakunta;Egyptin pyramidit
Kuka eli lähempänä ensimmäistä kuukävelyä kuin suuren pyramidin rakentamista?|Kleopatra|Tutankhamon;Faarao Kheops;Mammuttien metsästäjät
Mikä keksittiin ennen tulitikkua?|Sytytin|Taskulamppu;Puhelin;Pakastin
Kuinka kauan säilyketölkin jälkeen keksittiin purkinavaaja?|Melkein 50 vuotta|Kaksi viikkoa;Yksi vuosi;200 vuotta
Mikä oli ensimmäinen eBayssa myyty esine?|Rikkinäinen laserosoitin|Käytetty sohva;Postimerkki;Koiran hattu
Mitä Volvo antoi muille autotehtaille ilmaiseksi vuonna 1959?|Turvavyön keksintönsä|Punaista maalia;Lumiketjuja;Autoradion ohjeet
Mitä Samsung myi aluksi 1930-luvulla?|Kuivattua kalaa|Sateenvarjoja;Soittorasioita;Tuulettimia
Mitä Lamborghini valmisti ennen urheiluautoja?|Traktoreita|Jäätelökoneita;Moottorisahoja;Kylpyammeita
Mitä Peugeot valmisti ennen autoja?|Pippurimyllyjä|Harmonikkoja;Nukenvaunuja;Viinitynnyreitä
Miksi rengasyhtiö Michelin alkoi jakaa ravintolaoppaita?|Jotta ihmiset ajaisivat enemmän|Johtajalla oli aina nälkä;Renkaat haisivat sipulilta;Yhtiö hävisi vedon
Mistä Guinnessin ennätyskirja sai alkunsa?|Väittelystä metsästysretkellä|Koulun liikuntatunnista;Kahden kokin kisasta;Lapsen läksykirjasta
Mitä Britannia piilotti Monopoly-peleihin toisessa maailmansodassa?|Pakokarttoja vangeille|Suklaata sotilaille;Kuninkaan kirjeitä;Salaisia reseptejä
Millä britit selittivät lentäjiensä tarkkuuden, jotta tutka pysyisi salaisuutena?|Porkkanoiden syömisellä|Kylmillä suihkuilla;Vahvalla teellä;Onnenkoliikoilla
Mitä keisari Caligulan kerrotaan suunnitelleen hevoselleen?|Korkeaa virkaa|Häitä lehmän kanssa;Omaa laivaa;Kultaisia siipiä
Mistä Pietari Suuri keräsi veroa?|Parroista|Kissoista;Kuorsaamisesta;Hatuista
Miksi vanhoissa englantilaisissa taloissa on umpeen muurattuja ikkunoita?|Ikkunoista piti maksaa veroa|Kummitukset piti pitää ulkona;Lasi loppui maasta;Naapurit kurkkivat
Mitä kissa ei pysty maistamaan?|Makeaa|Kalaa;Suolaista;Hapanta
Kenelle aikuiset kissat pääasiassa naukuvat?|Ihmisille|Linnuille;Toisille kissoille;Peilikuvalleen
Mikä on jokaisella koiralla erilainen kuin sormenjälki?|Kuonon pinta|Kieli;Vasen korva;Selän raita
Mitä norsu ei osaa?|Hypätä|Uida;Muistaa kasvoja;Nukkua seisaaltaan
Montako hammasta etanalla voi olla?|Tuhansia|Ei yhtään;Kaksi;Kaksikymmentä
Mitä pöllö ei pysty liikuttamaan?|Silmiään|Varpaitaan;Kieltään;Pyrstöään
Mitä kolibri osaa, vaikka muut linnut eivät?|Lentää takaperin|Uida selällään;Laulaa nokka kiinni;Nukkua lentäessään
Mikä lintu osaa matkia moottorisahan ääntä?|Lyyralintu|Strutsi;Riikinkukko;Flamingo
Minkä testin harakka läpäisi, vaikka useimmat eläimet eivät?|Tunnisti itsensä peilistä|Laski sataan;Avasi munalukon;Löysi tien Ruotsiin
Kuinka paljon sinivalaan kieli painaa?|Saman kuin norsu|Saman kuin kissa;Saman kuin polkupyörä;Saman kuin ihminen
Millä pistoolirapu tainnuttaa saaliinsa?|Paukauttamalla saksiaan|Heittämällä kiviä;Sähköiskulla;Tuijottamalla
Miksi flamingo seisoo yhdellä jalalla?|Se vie vähemmän voimia|Toinen jalka on koriste;Vesi kutittaa;Se on kilpailu
Mitä ruokaa varastetaan tutkimuksen mukaan kaupoista eniten?|Juustoa|Banaaneja;Leipää;Keksejä
Mistä maasta Caesar-salaatti on kotoisin?|Meksikosta|Italiasta;Ranskasta;Kreikasta
Missä maassa ananaspitsa keksittiin?|Kanadassa|Havaijilla;Italiassa;Australiassa
Mistä maasta ruotsalaisten lihapullien resepti on Ruotsin mukaan peräisin?|Turkista|Suomesta;Saksasta;Ranskasta
Kuka keksi mehujään vahingossa vuonna 1905?|11-vuotias poika|Kuninkaan kokki;Jäänmurtajan kapteeni;Väsynyt opettaja
Mikä suli tutkijan taskussa ja johti mikroaaltouunin keksimiseen?|Suklaapatukka|Voinappi;Kynttilä;Jäätelötötterö
Mistä tarranauhan keksijä sai ideansa?|Takiaisista koiran turkissa|Hämähäkin verkosta;Naapurin parrasta;Kuivuneesta puurosta
Minkä mukaan Japanin luotijunan keula muotoiltiin?|Linnun nokan|Hain pään;Samurain kypärän;Banaanin
Mitä Kiinan muurin laastissa on?|Tahmeaa riisiä|Hunajaa;Norsunmaitoa;Nuudeleita
Miksi Australiassa on yli 5 000 kilometriä pitkä aita?|Dingojen takia|Kenguruiden takia;Hiekan takia;Naapuririidan takia
Mitä löytyi jumiin menneen tietokoneen sisältä vuonna 1947?|Yöperhonen|Voileipä;Hiirenpesä;Kihlasormus
Mistä sai olympiamitalin vielä vuonna 1920?|Köydenvedosta|Säkkijuoksusta;Pilkkimisestä;Piilosilla olosta
Mistä taiteesta jaettiin aikoinaan olympiamitaleja?|Maalaamisesta ja runoista|Taikatempuista;Kakkujen koristelusta;Vihellyksestä
Minkä eläimen nappaamisessa Pelkosenniemellä on kilpailtu?|Hyttysen|Hauen;Sopulin;Harakan
Mitä ranskalainen Michel Lotito söi pala kerrallaan kahdessa vuodessa?|Lentokoneen|Kirkonkellon;Sillan;Kirjaston
Mitä meduusalla ei ole?|Aivoja|Suuta;Lonkeroita;Vatsaa
Mitä eräs pieni meduusa osaa tehdä vanhana?|Muuttua takaisin nuoreksi|Kävellä rannalla;Laulaa;Vaihtaa kuorta
Mitä hait ovat vanhempia kuin?|Puut|Meri;Kuu;Kivet
Millä käärme haistaa?|Kielellään|Hännällään;Vatsallaan;Suomuillaan
Mistä kasvista vanilja tulee?|Orkideasta|Banaanista;Kaktuksesta;Koivusta
Miten ananas kasvaa?|Maassa keskellä kasvia|Palmun latvassa;Köynnöksessä;Veden alla
Minkä hedelmän rikkaat vuokrasivat juhliinsa 1700-luvulla?|Ananaksen|Appelsiinin;Melonin;Omenan
Mitä Hollannissa sai vuonna 1637 yhdellä arvokkaalla tulppaanin sipulilla?|Talon|Leivän;Kengät;Yhden kanan
Mitä Britannian kuninkaan väki laskee Thamesilla joka kesä?|Joutsenia|Siltoja;Soutajia;Sateenvarjoja
Kenelle soitettiin maailman ensimmäinen kännykkäpuhelu vuonna 1973?|Kilpailijalle|Äidille;Presidentille;Pitsapaikkaan
Miten puhelimen keksijä Bell olisi halunnut ihmisten vastaavan puhelimeen?|Ahoi|Kukkuu;Kuka siellä;Puhukaa pian
Mistä kertoo ensimmäinen YouTube-video?|Eläintarhan norsuista|Nukkuvasta kissasta;Syntymäpäiväkakusta;Kaatuvasta pyöräilijästä
Mikä oli Mikki Hiiren ensimmäinen nimi?|Mortimer|Mauri;Maxwell;Mickelson
Kenen mukaan Nintendon Super Mario sai nimensä?|Varaston vuokranantajan|Keksijän kissan;Pitsakokin;Italian kuninkaan
Kuinka monta kirjainta on Bangkokin virallisessa nimessä?|168|Kolme;12;40
Kuinka pitkä on erään norjalaisen kylän nimi?|Yksi kirjain|Pelkkä piste;100 kirjainta;Kaksi numeroa
*Mitä Norja lähettää Lontooseen joka vuosi kiitokseksi sota-ajan avusta?|Joulukuusen|Lohen;Villapaidan;Viikinkilaivan
*Minkä laulun astronautit soittivat avaruudessa huuliharpulla ja kulkusilla vuonna 1965?|Jingle Bells|Paljon onnea vaan;Tuiki tuiki tähtönen;Jaakko kulta
*Mitä luki maailman ensimmäisessä tekstiviestissä vuonna 1992?|Hyvää joulua|Missä olet;Testi testi;Osta maitoa
`;

/**
 * Salainen sääntö: laji|kuva|sääntö|esimerkki vastaajalle|helppo (* = lapsikin voi arvata tämän).
 * Säännöt koskevat vain sitä, MITÄ vastataan. Vastauksiin ei liimata eleitä, ääniä eikä sanoja, koska niistä sääntö
 * paljastuu ensimmäisestä vastauksesta. Yhden vastauksen pitää kuulostaa vielä ihan tavalliselta.
 * kenen = kenen suulla puhutaan, totuus = kuinka totta puhutaan, logiikka = mihin ja miten vastataan, maailma = missä tilanteessa ollaan
 */
export const SAANNOT_RIVIT = `
kenen|wooden-chair|Vastaa kuin vasemmalla puolella istuva|Kerro hänen mielipiteensä, älä omaasi.
kenen|armchair|Vastaa kuin oikealla puolella istuva|Mitä hän sanoisi tähän? Sano se.
kenen|mirror-mirror|Vastaa kuin kysyjä itse vastaisi|Kerro, mitä kysyjä itse tästä ajattelee.
kenen|candle-holder|Vastaa kuin porukan vanhin vastaisi|Mieti, mitä vanhin pelaaja sanoisi.
kenen|baby-face|Vastaa kuin porukan nuorin vastaisi|Mieti, mitä nuorin pelaaja sanoisi.
kenen|ladder|Vastaa kuin porukan pisin vastaisi|Kerro pisimmän pelaajan elämästä, älä omastasi.
kenen|conversation|Vastaa kuin se, jolta kysyttiin viimeksi|Vastaa edellisen vastaajan puolesta.
kenen|family-house|Vastaa kuin oma äitisi vastaisi|Kerro äitisi mielipide niin kuin se olisi omasi.
kenen|rocking-chair|Vastaa kuin mummosi tai ukkisi vastaisi|Mitä isovanhempi tähän sanoisi?
kenen|high-five|Vastaa kuin paras ystäväsi vastaisi|Kerro ystäväsi asioista niin kuin omistasi.
kenen|teacher|Vastaa kuin opettajasi vastaisi|Mitä opettaja sanoisi, jos häneltä kysyttäisiin?|*
kenen|present|Vastaa niin kuin uskot kysyjän toivovan|Arvaa, minkä vastauksen kysyjä haluaisi kuulla.
kenen|shaking-hands|Vastaa koko porukan puolesta|Kerro, mitä mieltä me kaikki olemme.
kenen|sitting-dog|Vastaa kuin olisit kysyjän lemmikki|Kerro elämästäsi kysyjän kotona.|*
kenen|cat|Vastaa kuin olisit kissa|Mitä kissa tekisi, söisi tai toivoisi?|*
kenen|doctor-face|Vastaa kuin kysyjä olisi potilaasi|Ole huolissasi hänen voinnistaan.|*
kenen|baby-face|Vastaa kuin kysyjä olisi pieni vauva|Vastaa niin kuin vauvalle vastataan.|*
totuus|breaking-chain|Vastaa päinvastoin kuin oikeasti ajattelet|Jos pidät jostakin, sano, ettet pidä.|*
totuus|puppet|Valehtele aina, mutta uskottavasti|Keksi vastaus, joka voisi olla totta mutta ei ole.
totuus|giant|Liioittele kaikki paljon suuremmaksi|Kolmesta kissasta tulee kolmekymmentä.|*
totuus|ant|Vähättele kaikkea|Isokin asia oli oikeastaan ihan pieni juttu.
totuus|calculator|Valehtele vain luvuista ja määristä|Muu on totta, mutta iät, ajat ja määrät väärin.
totuus|scales|Valehtele joka toisella vastauksella|Ensin totta, sitten valetta, sitten taas totta.
totuus|crown|Puhu totta vain itseäsi vanhemmalle|Nuoremmalle kysyjälle valehtelet.
totuus|think|Väitä aina, ettet tiedä tai muista|Kierrä vastaus: siitä on aikaa, en ole varma.
totuus|pointing|Väitä aina, että se on jonkun toisen syy|Et sinä, vaan joku muu teki tai päätti niin.
totuus|sun|Kerro asiasta vain hyvät puolet|Huonokin asia on sinusta mukava.|*
totuus|raining|Kerro asiasta vain huonot puolet|Hyvässäkin asiassa on aina jotain vikaa.|*
totuus|hidden|Vastaa kuin salaisit jotakin|Väistele ja hermostu, mutta älä kerro mitä salaat.
totuus|spinning-top|Kerro, että olet juuri muuttanut mielesi|Ennen olit toista mieltä kuin nyt.
totuus|medal|Kehu itseäsi, kysyttiin mitä tahansa|Käännä vastaus siihen, miten hyvä olet.|*
totuus|spider-alt|Vastaa kuin pelkäisit asiaa, josta kysytään|Tavallinenkin asia on sinusta vaarallinen.|*
logiikka|trash-can|Vastaa aina kieltävästi|Kiellä kaikki: en, ei ole, en ole koskaan.|*
logiikka|clover|Vastaa aina myöntävästi|Myönnä kaikki, vaikka se ei olisi totta.|*
logiikka|backward-time|Vastaa edelliseen kysymykseen|Vastaa siihen, mitä joltakulta kysyttiin juuri äsken.
logiikka|hourglass|Kerro, miten asia oli lapsena|Vastaa menneestä, vaikka kysytään nykyhetkestä.
logiikka|crystal-ball|Kerro, miten asia on kymmenen vuoden päästä|Vastaa tulevasta, vaikka kysytään nykyhetkestä.
logiikka|fork-knife-spoon|Vastaa kuin olisi kysytty ruoasta|Mitä harrastat? Mieluiten lettuja ja hilloa.|*
logiikka|raining|Vastaa kuin olisi kysytty säästä|Mitä kuuluu? Aamulla sumua, nyt jo kirkkaampaa.|*
logiikka|car-wheel|Vastaa kuin olisi kysytty autostasi|Miten voit? Vähän ruosteessa mutta käynnistyn.|*
logiikka|pointing|Puhu kysyjästä, älä itsestäsi|Käännä vastaus aina kysyjään.
logiikka|megaphone|Anna neuvo, älä vastausta|Kerro, mitä kysyjän kannattaisi tehdä.
logiikka|scales|Älä valitse puolta|Sano jotain kummankin vaihtoehdon puolesta.
logiikka|secret-book|Kerro syy, mutta älä itse vastausta|Perustele, mutta jätä vastaus sanomatta.
logiikka|broom|Kerro, mitä vastaus ei ole|Lempiväri? Ei ainakaan vihreä.
logiikka|rope-coil|Jatka siitä, mihin edellinen vastaus jäi|Liitä vastauksesi edellisen vastaajan juttuun.
logiikka|shaking-hands|Ole samaa mieltä kuin edellinen vastaaja|Kysyttiin mitä tahansa, toista hänen kantansa.
logiikka|boxing-glove|Ole eri mieltä kuin edellinen vastaaja|Kysyttiin mitä tahansa, väitä vastaan.
logiikka|wooden-door|Vastaa oikein, mutta jätä tärkein pois|Kerro kaikki muu paitsi se, mitä kysyttiin.
logiikka|money-stack|Käännä vastaus aina rahaan|Mitä se maksoi, kannattiko se, onko varaa?
logiikka|water-drop|Liitä vastaus jotenkin veteen|Meri, sauna, sade, suihku: keksi yhteys.
logiikka|snowflake-1|Valitse aina kylmin mahdollinen vastaus|Lomalle pohjoiseen, ruoaksi jäätelöä.
logiikka|full-pizza|Vastauksessasi on aina jotain pyöreää|Pallo, pitsa, rengas tai kello käy.
maailma|old-lantern|Vastaa kuin eläisit sata vuotta sitten|Ei puhelimia eikä autoja, mutta hevonen on.
maailma|vintage-robot|Vastaa kuin eläisit sadan vuoden päästä|Robotti hoitaa sen ja lomalla käydään kuussa.
maailma|kid-slide|Vastaa kuin olisit viisivuotias|Mitä viisivuotias tekisi, osaisi tai haluaisi?
maailma|cuckoo-clock|Vastaa kuin olisit satavuotias|Olet nähnyt kaiken ja ennen kaikki oli paremmin.
maailma|sunset|Vastaa kuin nyt olisi keskikesä|On lämmin, uidaan ja syödään mansikoita.|*
maailma|astronaut-helmet|Vastaa kuin olisit avaruudessa|Kaikki leijuu ja maa näkyy ikkunasta.|*
maailma|money-stack|Vastaa kuin olisit upporikas|Hinta ei ole sinulle koskaan ongelma.
maailma|wallet|Vastaa kuin sinulla ei olisi yhtään rahaa|Kaikki pitää tehdä ilmaiseksi tai lainata.
maailma|island|Vastaa kuin asuisit autiolla saarella|Seurana ovat linnut ja ruoka on kalaa.|*
maailma|pirate-hat|Vastaa kuin olisit merirosvo|Asut laivassa ja etsit aarretta.|*
maailma|king|Vastaa kuin olisit kuningas tai kuningatar|Palvelijat tekevät työt linnassasi.|*
maailma|shield|Vastaa kuin olisit supersankari|Pelastat ihmisiä, mutta et saa paljastua.|*
maailma|sunglasses|Vastaa kuin olisit kuuluisa tähti|Fanit ja kuvaajat seuraavat joka paikkaan.
maailma|banging-gavel|Vastaa kuin olisit oikeudessa syytettynä|Puolustaudu: et ollut edes paikalla.
maailma|tie|Vastaa kuin olisit työhaastattelussa|Kaikki todistaa, että olet ahkera ja luotettava.
maailma|ufo|Vastaa kuin olisit toiselta planeetalta|Ihmisten tavat ovat sinulle outoja.
maailma|dinosaur-rex|Vastaa kuin olisit dinosaurus|Olet iso, nälkäinen ja miljoonia vuosia vanha.|*
maailma|bear-head|Vastaa kuin olisit karhu|Nukut talven ja syöt marjoja ja hunajaa.|*
maailma|sleepy|Vastaa kuin olisit nukkunut koko vuoden|Et tiedä mitään siitä, mitä on tapahtunut.
maailma|mouse|Vastaa kuin olisit hiiren kokoinen|Kaikki on valtavaa ja kissa on vaarallinen.|*
maailma|suitcase|Vastaa kuin lähtisit juuri nyt pois|Ei ehdi, juna menee, puhutaan kun palaat.
kenen|cook|Vastaa kuin porukan paras kokki|Mitä keittiön mestari tähän sanoisi?
kenen|trophy|Vastaa kuin porukan kovin kilpailija|Kaikesta tulee kisa ja hän aikoo voittaa.
kenen|megaphone|Vastaa kuin porukan kovaäänisin|Mitä hän sanoisi, kun kukaan ei keskeytä?
kenen|jumping-dog|Vastaa kuin olisit koira|Lenkki, luu ja pallo ovat elämän tärkeimmät asiat.|*
kenen|horse-head|Vastaa kuin olisit hevonen|Ravaat, syöt heinää ja kuljetat muita.|*
kenen|cow|Vastaa kuin olisit lehmä|Päivään kuuluu laidun, ruoho ja lypsy.|*
kenen|ghost|Vastaa kuin olisit talon kummitus|Olet asunut täällä kauan ja kolistelet öisin.|*
kenen|police-badge|Vastaa kuin olisit poliisi työssään|Kaikki kirjataan ylös ja joku on syyllinen.|*
kenen|microphone|Vastaa kuin urheiluselostaja|Arkinenkin asia on sinulle tiukka loppuottelu.
kenen|sherlock-holmes|Vastaa kuin etsivä, joka tutkii rikosta|Epäilet kaikkia ja huomaat pienetkin vihjeet.|*
kenen|shopping-cart|Vastaa kuin kysyjä olisi asiakkaasi|Palvele kohteliaasti ja suosittele jotakin.
kenen|tie|Vastaa kuin kysyjä olisi pomosi|Olet ahkera, nöyrä ja vähän hermostunut.
kenen|king|Vastaa kuin kysyjä olisi kuningas|Olet hovin nöyrin palvelija ja pelkäät tyrmää.
kenen|tree-swing|Vastaa kuin tuntisit kysyjän lapsuudesta|Muistele yhteisiä leikkejä, vaikka keksit ne itse.
kenen|plane-pilot|Vastaa kuin olisit lentokapteeni|Kiinnittäkää vyöt, edessä on pientä heittelyä.
totuus|sofa|Vastaa kuin olisit hirveän väsynyt|Kaikki on raskasta ja sänky houkuttelee.|*
totuus|boxing-glove|Vastaa kuin olisit riidellyt kysyjän kanssa|Olet loukkaantunut, mutta et kerro miksi.
totuus|love-song|Ihaile kysyjää yli kaiken|Kukaan ei ole ikinä kysynyt mitään yhtä viisasta.
totuus|lightning-arc|Loukkaannu jokaisesta kysymyksestä|Miten hän kehtaa edes kysyä tuollaista?|*
totuus|idea|Keksi jokaiselle asialle hurja syy|Myöhästyit, koska hirvi istui auton päällä.|*
totuus|compass|Valehtele vain paikoista|Muu on totta, mutta kaikki tapahtui väärässä paikassa.
totuus|domino-mask|Valehtele vain ihmisistä|Muu on totta, mutta mukana oli ihan väärä ihminen.
totuus|binoculars|Epäile, miksi kysyjä haluaa tietää|Kuka häntä käskee? Mitä hän oikein selvittää?
totuus|slippers|Ole kaikkeen vähän pettynyt|Odotit enemmän, mutta kyllä se menetteli.
totuus|graduate-cap|Vastaa kuin olisit alan huippututkija|Kerro varmasti, vaikka keksit kaiken itse.
totuus|sparkles|Ihmettele aivan kaikkea|Tavallinen tiistaikin on sinusta uskomaton.|*
totuus|feather|Pidä kaikkea aivan helppona|Avaruuslento? Siihen menee yksi iltapäivä.|*
totuus|mountain-climbing|Pidä kaikkea aivan liian vaikeana|Kengännauhatkin vaativat kunnon suunnitelman.|*
totuus|alarm-clock|Väitä, että aloitit sen vasta tänään|Kaikki on sinulle uutta ja vähän jännittävää.
totuus|exit-door|Väitä, että olet juuri lopettanut sen|Ennen kyllä, mutta enää et.
totuus|podium-winner|Kerro, että joku muu on siinä parempi|Sinä vain yrität, mutta naapuri vasta osaa.
totuus|calendar|Väitä, että kaikki tapahtui eilen|Lomat, muutot ja syntymäpäivät: kaikki eilen.|*
logiikka|paw|Vastaa kuin olisi kysytty lemmikistäsi|Miten voit? Turkki kiiltää ja ruoka maistuu.|*
logiikka|hockey|Vastaa kuin olisi kysytty urheilusta|Miten viikko meni? Alku tiukka, lopussa ratkaisu.
logiikka|t-shirt|Vastaa kuin olisi kysytty vaatteista|Mitä toivot? Jotain väljää, joka ei kutita.|*
logiikka|airplane|Vastaa kuin olisi kysytty matkasta|Millainen päivä? Pitkät jonot mutta hienot maisemat.
logiikka|thermometer-hot|Valitse aina kuumin mahdollinen vastaus|Lomalle aavikolle, ruoaksi tulista keittoa.
logiikka|elephant|Valitse aina suurin mahdollinen vastaus|Lemmikiksi valas, kodiksi linna.|*
logiikka|mouse|Valitse aina pienin mahdollinen vastaus|Lemmikiksi muurahainen, ruoaksi yksi herne.|*
logiikka|tomato|Vastauksessasi on aina jotain punaista|Paloauto, tomaatti, mansikka tai puolukka käy.|*
logiikka|frog|Vastauksessasi on aina jotain vihreää|Sammakko, ruoho, kurkku tai kuusi käy.|*
logiikka|dove|Vastauksessasi on aina jotain lentävää|Lintu, lentokone, leija tai ilmapallo käy.|*
logiikka|key|Vastauksessasi on aina jotain metallista|Avain, lusikka, auto tai kolikko käy.
logiikka|fox|Vastauksessasi on aina jokin eläin|Miten kesä meni? Lokki vei jäätelön.|*
logiikka|farmer|Vastauksessasi on aina jokin ammatti|Putkimies, lentäjä tai opettaja tulee mukaan.
logiikka|treasure-map|Vastauksessasi on aina Suomen paikka|Kotka, Lahti tai Rovaniemi: keksi yhteys.
logiikka|nose-side|Vastauksessasi on aina jokin ruumiinosa|Polvi, nenä tai hartiat: keksi yhteys.|*
logiikka|footprint|Kerro, mitä siitä seurasi, älä itse asiaa|Sen jälkeen ostettiinkin uusi matto.
logiikka|wooden-sign|Vastaa aina jollakin paikalla|Kuka? Milloin? Vastaat silti: keittiössä.
logiikka|clock-tower|Vastaa aina jollakin ajalla|Kuka? Missä? Vastaat silti: viime kesänä.
logiikka|drama-masks|Kerro ensin hyvä uutinen, sitten huono|Sain pullan. Se oli kivikova.|*
logiikka|world|Vastaa koko ihmiskunnan puolesta|Et puhu itsestäsi vaan kaikista maailman ihmisistä.
logiikka|magnifying-glass|Vertaa kaikkea johonkin aivan muuhun|Työpäivä oli kuin uimahalli maanantaina.
maailma|bed|Vastaa kuin asuisit hotellissa|Aamiainen kuuluu hintaan ja joku petaa sängyn.
maailma|forest|Vastaa kuin olisit eksynyt metsään|Syöt marjoja ja etsit polkua kotiin.|*
maailma|tv|Vastaa kuin antaisit haastattelun uutisiin|Olit paikalla, näit kaiken ja lähetät terveisiä.
maailma|red-carpet|Vastaa kuin olisit presidentti|Kansa odottaa ja valtiovierailu alkaa pian.
maailma|juggler|Vastaa kuin olisit sirkuksessa töissä|Tiikerit on ruokittu ja trapetsi narisee.|*
maailma|submarine|Vastaa kuin olisit sukellusveneessä|On ahdasta ja ikkunasta näkyy hauki.|*
maailma|penguin|Vastaa kuin asuisit Etelämantereella|Naapurit ovat pingviinejä ja aina tuulee.|*
maailma|spy|Vastaa kuin olisit salainen agentti|Nimesi on peite, eikä tätä keskustelua käyty.|*
maailma|primitive-torch|Vastaa kuin eläisit kivikaudella|Tuli on uusi keksintö ja mammutti ovella.|*
maailma|mounted-knight|Vastaa kuin olisit ritari|Lohikäärme odottaa ja haarniska hiostaa.|*
maailma|backpack|Vastaa kuin olisi ensimmäinen koulupäivä|Reppu on iso, etkä tiedä, missä luokka on.
maailma|elevator|Vastaa kuin olisit jumissa hississä|Kaksi tuntia on mennyt ja eväät loppuivat.
maailma|fairy|Vastaa kuin asuisit satumaassa|Taikapöly on loppu ja yksisarvinen karkasi.|*
maailma|battery-pack|Vastaa kuin olisit robotti|Akku on puolillaan ja päivitys kesken.|*
maailma|snowman|Vastaa kuin olisit lumiukko|Pidät pakkasesta ja pelkäät kevättä.|*
maailma|whistle|Vastaa kuin olisit lätkävalmentaja|Kaveria ei jätetä ja ensi erässä skarpataan.
maailma|seagull|Vastaa kuin olisit lintu|Näet kaiken ylhäältä ja muutat syksyllä etelään.|*
maailma|photo-camera|Vastaa kuin olisit turisti omassa kodissasi|Kaikki on ihmeellistä ja jääkaapistakin otat kuvan.
maailma|sinking-ship|Vastaa kuin veneesi vuotaisi koko ajan|Jutellaan vain, kunhan joku äyskäröi.
`;
