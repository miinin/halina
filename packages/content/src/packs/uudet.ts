/**
 * Joulukuun 2026 uusien pelien sisältö riveinä: Vakooja mökissä, Pötypuhetta, Salainen sääntö ja sanapelit
 * (Peitesanat, Sama vihje, Kolme kierrosta). Säännöt ovat samat kuin tiedostossa leiri-lisaa.ts.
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
Mitä Ruotsissa pystytetään Gävlen torille joka joulu, ja mitä sille usein käy?|Olkipukki, joka poltetaan|Lumiukko, joka sulaa;Kuusi, joka kaatuu;Juusto, joka syödään
Mitä koirat tekevät useammin, kun ihminen katsoo?|Liikuttavat kulmiaan|Räpyttävät korviaan;Nuolevat nenäänsä;Istuvat suorassa
Mistä varis tunnistaa vielä vuosien päästä ihmisen, joka kiusasi sitä?|Kasvoista|Äänestä;Kengistä;Autosta
Mitä jotkin mustekalat tekevät kaloille välillä ihan ilman näkyvää syytä?|Lyövät niitä|Kutittavat niitä;Vinkkaavat niille;Varastavat niiden suomuja
Mitä simpanssit laittoivat Sambiassa korvaansa, ja pian muutkin matkivat?|Ruohonkorren|Banaaninkuoren;Kiven;Kukan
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
maailma|vintage-robot|Vastaa kuin eläisit sadan vuoden päästä|Robotti hoitaa sen, ja lomalla käydään kuussa.
maailma|kid-slide|Vastaa kuin olisit viisivuotias|Mitä viisivuotias tekisi, osaisi tai haluaisi?
maailma|cuckoo-clock|Vastaa kuin olisit satavuotias|Olet nähnyt kaiken, ja ennen kaikki oli paremmin.
maailma|sunset|Vastaa kuin nyt olisi keskikesä|On lämmin, uidaan ja syödään mansikoita.|*
maailma|astronaut-helmet|Vastaa kuin olisit avaruudessa|Kaikki leijuu, ja maa näkyy ikkunasta.|*
maailma|money-stack|Vastaa kuin olisit upporikas|Hinta ei ole sinulle koskaan ongelma.
maailma|wallet|Vastaa kuin sinulla ei olisi yhtään rahaa|Kaikki pitää tehdä ilmaiseksi tai lainata.
maailma|island|Vastaa kuin asuisit autiolla saarella|Seurana ovat linnut, ja ruoka on kalaa.|*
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
maailma|mouse|Vastaa kuin olisit hiiren kokoinen|Kaikki on valtavaa, ja kissa on vaarallinen.|*
maailma|suitcase|Vastaa kuin lähtisit juuri nyt pois|Ei ehdi, juna menee, puhutaan kun palaat.
`;
