/**
 * Leiripelien laaja sisältö riveinä: yksi rivi = yksi tehtävä. Uusia rivejä voi lisätä vapaasti.
 * Tunnus lasketaan tekstistä, joten rivien järjestyksellä ei ole väliä.
 *
 * Sävy: särmää saa olla, mutta naurun kohteena ovat teot ja tavat, eivät ulkonäkö, raha tai suku. Ei kuolemaa,
 * vakavia sairauksia, seksiä eikä vessahuumoria. Vain aikuisille sopivat rivit ovat tiedostossa aikuiset.ts.
 *
 * Säännöt: oikea vastaus ensin, kuvat game-icons-nimiä (tai #väri), ei perheen yksityisiä asioita,
 * Joulupukki on totta. Rivin alussa "*" = jouluteema.
 */

/** aihe | P (5–6 v) tai S (7–9 v) | kysymys | vaihtoehdot | kuvat | V (vanhemmat) tai I (isovanhemmat) | kysymys | vaihtoehdot */
export const VISA_RIVIT = `
Linnut|P|Mikä näistä linnuista ei osaa lentää?|Pingviini;Joutsen;Varis;Pöllö|penguin;swan;raven;owl|V|Mikä on Suomen kansallislintu?|Laulujoutsen;Kurki;Merikotka;Talitiainen
Metsä|P|Missä puussa on neulaset?|Kuusessa;Koivussa;Tammessa;Vaahterassa|pine-tree;birch-trees;oak;maple-leaf|I|Mikä on Suomen yleisin puulaji?|Mänty;Koivu;Haapa;Kuusi
Värit|P|Minkä värin saat, kun sekoitat punaista ja keltaista?|Oranssin;Vihreän;Violetin;Ruskean|#f08a24;#43a860;#8e44ad;#80532f|V|Mitkä värit ovat Ranskan lipussa?|Sininen, valkoinen ja punainen;Vihreä, valkoinen ja punainen;Musta, punainen ja keltainen;Sininen, keltainen ja punainen
Maatila|P|Mistä eläimestä saadaan villaa?|Lampaasta;Lehmästä;Possusta;Hevosesta|sheep;cow;pig;horse-head|I|Mikä aitta on?|Ruoan ja tavaroiden säilytysrakennus;Eläinsuoja;Pesutupa;Paja
Taivas|S|Mikä taivaankappale kiertää Maata?|Kuu;Aurinko;Mars;Venus||V|Montako planeettaa aurinkokunnassa nykyään on?|8;9;7;10
Kirjat|P|Kuka asuu Huvikummussa?|Peppi Pitkätossu;Pikku Myy;Punahilkka;Nalle Puh||I|Kuka kirjoitti Iijoki-sarjan?|Kalle Päätalo;Väinö Linna;Veikko Huovinen;Arto Paasilinna
Muumilaakso|P|Kenellä on Muumilaaksossa aina käsilaukku?|Muumimammalla;Muumipapalla;Niiskuneidillä;Pikku Myyllä||V|Minkä niminen on Muumilaakson kylmä ja pelottava hahmo?|Mörkö;Hemuli;Vilijonkka;Tiuhti
Talvi|S|Missä lajissa hiihdetään ja ammutaan?|Ampumahiihdossa;Yhdistetyssä;Curlingissa;Taitoluistelussa||I|Missä kaupungissa pidetään Salpausselän kisat?|Lahdessa;Kuopiossa;Rovaniemellä;Jyväskylässä
Mäkihyppy|P|Kummat sukset ovat pidemmät?|Mäkihyppysukset;Murtomaasukset||V|Kuka suomalainen voitti Keski-Euroopan mäkiviikon viisi kertaa?|Janne Ahonen;Matti Nykänen;Toni Nieminen;Jani Soininen
Ruokakauppa|P|Mikä näistä kasvaa puussa?|Omena;Porkkana;Peruna;Mansikka|shiny-apple;carrot;potato;strawberry|V|Mistä pavusta tehdään tofua?|Soijapavusta;Kaakaopavusta;Kahvipavusta;Härkäpavusta
Leipominen|P|Mikä saa pullataikinan nousemaan?|Hiiva;Suola;Kaneli;Voi||I|Millä ruisleipätaikina perinteisesti hapatetaan?|Juurella;Hiivalla;Leivinjauheella;Soodalla
Kahvipöytä|P|Kuka on vasikan äiti?|Lehmä;Lammas;Vuohi;Hevonen|cow;sheep;goat;horse-head|V|Mikä kahvijuoma on espresso, jonka päällä on vähän maitovaahtoa?|Macchiato;Latte;Americano;Mocha
Meri|P|Kenellä on kahdeksan lonkeroa?|Mustekalalla;Hailla;Valaalla;Ravulla|octopus;shark-jaws;sperm-whale;crab|V|Mikä on valtamerien syvin kohta?|Mariaanien hauta;Puerto Ricon hauta;Japanin hauta;Tongan hauta
Viidakko|P|Kuka näistä on raidallinen?|Tiikeri;Leijona;Gorilla;Norsu|tiger-head;lion;gorilla;elephant|I|Kuka kirjoitti Tarzan-kirjat?|Edgar Rice Burroughs;Jack London;Rudyard Kipling;Mark Twain
Savanni|S|Kenellä on mustavalkoiset raidat?|Seepralla;Leijonalla;Norsulla;Kirahvilla||V|Missä maassa Serengetin kansallispuisto on?|Tansaniassa;Etelä-Afrikassa;Nigeriassa;Egyptissä
Pääkaupungit|S|Mikä on Ruotsin pääkaupunki?|Tukholma;Oslo;Göteborg;Kööpenhamina||V|Mikä on Puolan pääkaupunki?|Varsova;Krakova;Praha;Budapest
Maat|S|Missä maassa asuvat villit kengurut?|Australiassa;Afrikassa;Etelä-Amerikassa;Intiassa||V|Mikä on maailman väkirikkain maa?|Intia;Kiina;Yhdysvallat;Indonesia
Suomen kaupungit|S|Mikä kaupunki on Helsingin ja Tampereen puolivälissä?|Hämeenlinna;Turku;Lahti;Kotka||I|Mikä oli Suomen pääkaupunki ennen Helsinkiä?|Turku;Porvoo;Hämeenlinna;Viipuri
Johtajat|S|Kuka johtaa kaupunkia?|Pormestari;Kuvernööri;Presidentti;Kuningas||V|Kuka presidentti sai Nobelin rauhanpalkinnon vuonna 2008?|Martti Ahtisaari;Tarja Halonen;Mauno Koivisto;Sauli Niinistö
Laulukilpailut|S|Missä kilpailussa maat laulavat toisiaan vastaan?|Euroviisuissa;Olympialaisissa;Tour de Francessa;Wimbledonissa||I|Kuka edusti Suomea Euroviisuissa 1973 kappaleella Tom Tom Tom?|Marion Rung;Katri Helena;Paula Koivuniemi;Laila Kinnunen
Soittimet|P|Missä soittimessa on mustat ja valkoiset koskettimet?|Pianossa;Kitarassa;Rummussa;Viulussa|grand-piano;guitar;drum;violin|V|Kenen hitti oli Satulinna vuonna 1995?|Jari Sillanpään;Olavi Virran;Kirkan;Topi Sorsakosken
Tanssi|P|Missä tanssissa tanssija nousee varpailleen?|Baletissa;Tangossa;Hip hopissa;Letkajenkassa||I|Kuka teki Satumaa-tangosta jättihitin vuonna 1962?|Reijo Taipale;Danny;Frederik;Tapani Kansa
Äänet|P|Kuka näistä ääntelee hiljaisimmin?|Hiiri;Lehmä;Koira;Kukko|mouse;cow;sitting-dog;rooster|V|Minkä ruotsalaisyhtyeen hitti oli All That She Wants?|Ace of Base;Roxette;Army of Lovers;The Cardigans
Tietokoneet|S|Mikä tietokoneen osa näyttää kuvan?|Näyttö;Näppäimistö;Hiiri;Kaiutin||V|Kuka aloitti Linuxin kehittämisen?|Linus Torvalds;Bill Gates;Steve Jobs;Jorma Ollila
Netti|S|Mikä näistä on viestisovellus?|WhatsApp;YouTube;Netflix;Minecraft||V|Mikä suomalainen virtuaalihotelli oli nuorten suosiossa 2000-luvun alussa?|Habbo Hotel;Club Penguin;Second Life;Sim City
Pelit|P|Mikä on nopan suurin silmäluku?|6;4;10;3||V|Minkä värinen on Super Marion lippis?|Punainen;Vihreä;Sininen;Keltainen
Lautapelit|S|Missä pelissä on kuningas, torni ja ratsu?|Shakissa;Tammessa;Kimblessä;Mahjongissa||I|Mitä etsitään Afrikan tähti -pelissä?|Timanttia;Kultaharkkoa;Leijonaa;Aarrekarttaa
Korttipelit|S|Montako maata on korttipakassa?|4;2;6;3||I|Mikä kortti on Musta Maija?|Patarouva;Herttakuningas;Ristiässä;Ruutusotilas
Elokuvat|P|Mikä Disney-hahmo on hiiri?|Mikki;Aku;Hessu;Pluto||V|Kuka ohjasi Titanicin?|James Cameron;Steven Spielberg;Ridley Scott;Christopher Nolan
Piirretyt|P|Kuka on Mikki Hiiren koira?|Pluto;Hessu;Aku;Roope||V|Minkä elokuvan laulu on Taakse jää?|Frozenin;Vaianan;Tähkäpään;Leijonakuninkaan
Ankkalinna|S|Kuka on Ankkalinnan rikkain ankka?|Roope Ankka;Aku Ankka;Hannu Hanhi;Mummo Ankka||I|Mitkä ovat Aku Ankan veljenpoikien nimet?|Tupu, Hupu ja Lupu;Tiku, Taku ja Tupu;Lilli, Milli ja Tilli;Iines, Liinu ja Tiinu
Supersankarit|P|Kuka sankari kiipeilee seinillä verkon avulla?|Hämähäkkimies;Teräsmies;Batman;Hulk||I|Millä nimellä Teräsmies työskentelee toimittajana?|Clark Kent;Bruce Wayne;Peter Parker;Lex Luthor
Sarjat|S|Millä kanavalla Pikku Kakkonen näkyy?|Yle TV2;MTV3;Nelonen;Sub||I|Mikä sarja kertoi Ewingin öljysuvusta?|Dallas;Dynastia;Falcon Crest;Kauniit ja rohkeat
Lastenohjelmat|P|Kuka Muumilaaksossa soittaa huuliharppua?|Nuuskamuikkunen;Muumipeikko;Pikku Myy;Hemuli||V|Mihin kaupunkiin Pikku Kakkosen posti lähetetään?|Tampereelle;Helsinkiin;Turkuun;Ouluun
Autot|P|Mikä auto tulee, kun talo palaa?|Paloauto;Ambulanssi;Poliisiauto;Roska-auto||V|Mistä maasta Škoda on kotoisin?|Tšekistä;Puolasta;Unkarista;Romaniasta
Kulkuneuvot|P|Mikä näistä kulkee veden alla?|Sukellusvene;Purjevene;Lautta;Kanootti|submarine;sailboat;raft;canoe|I|Missä kaupungissa Saab-autoja koottiin Suomessa?|Uudessakaupungissa;Raumalla;Salossa;Hangossa
Lentäminen|S|Mikä näistä lentää ilman moottoria?|Purjelentokone;Helikopteri;Suihkukone;Raketti||I|Ketkä lensivät ensimmäisen moottorilennon vuonna 1903?|Wrightin veljekset;Montgolfier'n veljekset;Lumièren veljekset;Grimmin veljekset
Sää|P|Mitä tulee, kun sataa ja aurinko paistaa yhtä aikaa?|Sateenkaari;Revontulet;Sumu;Ukkonen||V|Mitä mitataan Richterin asteikolla?|Maanjäristyksiä;Tuulta;Sademäärää;Melua
Luonto|S|Mikä ötökkä muuttuu perhoseksi?|Toukka;Muurahainen;Hämähäkki;Leppäkerttu||I|Mikä on Suomen kansalliskukka?|Kielo;Sinivuokko;Ruiskaunokki;Kanerva
Marjat|P|Mikä marja on punainen ja kasvaa metsässä?|Puolukka;Mustikka;Karviainen;Mustaherukka||I|Mitä marjaa sanotaan Lapin kullaksi?|Lakkaa;Puolukkaa;Karpaloa;Variksenmarjaa
Sienet|S|Mikä sieni on punainen ja valkopilkullinen?|Kärpässieni;Kantarelli;Herkkutatti;Korvasieni||V|Mikä on kantarellin toinen nimi?|Keltavahvero;Suppilovahvero;Herkkutatti;Mustatorvisieni
Koirat ja pennut|P|Mikä koira vetää rekeä lumessa?|Husky;Mäyräkoira;Villakoira;Mopsi||V|Mikä koirarotu on kuuluisa pelastuskoira Alpeilta?|Bernhardinkoira;Newfoundlandinkoira;Dobermanni;Leonberginkoira
Kissat|P|Mitä kissa tekee, kun se pelkää?|Pörhistää karvansa;Kehrää;Heiluttaa häntää iloisesti;Nukahtaa||I|Mistä maasta siamilainen kissa on kotoisin?|Thaimaasta;Kiinasta;Japanista;Intiasta
Hevoset|P|Mikä hevonen on pienin?|Shetlanninponi;Suomenhevonen;Ravihevonen;Työhevonen||I|Mikä oli talon hevosvetoinen talvikulkuneuvo?|Reki;Kärryt;Kiesit;Rattaat
Dinosaurukset|S|Mikä dinosaurus söi lihaa?|T. rex;Triceratops;Brontosaurus;Stegosaurus||V|Mikä tutkijoiden mukaan todennäköisimmin hävitti dinosaurukset?|Asteroidin törmäys;Jääkausi;Tulvat;Tauti
Numerot|P|Mikä luku tulee viiden jälkeen?|6;4;7;9||V|Mikä luku on roomalainen numero L?|50;100;500;10
Laskeminen|S|Paljonko on 7 + 8?|15;14;16;13||V|Paljonko on 12 kertaa 12?|144;124;148;122
Lihapullat|P|Mikä näistä vierii pisimmälle, jos se putoaa lautaselta?|Lihapulla;Lettu;Juustoviipale;Salaatinlehti||V|Mistä maasta Ruotsi myönsi vuonna 2018 lihapulliensa olevan kotoisin?|Turkista;Italiasta;Tanskasta;Saksasta
Jättiläiset|S|Kuka on niin pitkä, että näkee toisen kerroksen ikkunasta sisään?|Kirahvi;Hevonen;Strutsi;Kameli||I|Minkä huipulle King Kong kiipesi vuoden 1933 elokuvassa?|Empire State Buildingin;Eiffel-tornin;Vapaudenpatsaan;Golden Gate -sillan
Sanat|S|Montako kirjainta on sanassa koira?|5;4;6;3||V|Mitä ranskan sana fromage tarkoittaa?|Juustoa;Leipää;Viiniä;Voita
Kielet|S|Mikä on kissa englanniksi?|Cat;Dog;Cow;Bird||I|Mikä on perhonen ruotsiksi?|Fjäril;Fågel;Blomma;Fluga
Sananlaskut|S|Mitä aikainen lintu sananlaskun mukaan nappaa?|Madon;Siemenen;Kärpäsen;Marjan||I|Miten sananlasku jatkuu? Oma tupa, oma…|lupa;rauha;piha;valta
Sanonnat|P|Kuka on sanonnan mukaan ovela?|Kettu;Karhu;Susi;Jänis|fox;bear-head;wolf-head;rabbit|I|Miten sananlasku jatkuu? Ei oppi ojaan…|kaada;vie;jätä;heitä
Kalevala|S|Mikä soitin kuuluu Kalevalaan?|Kantele;Viulu;Haitari;Huilu||I|Minä päivänä vietetään Kalevalan päivää?|28. helmikuuta;5. helmikuuta;10. lokakuuta;6. kesäkuuta
Maalaaminen|P|Mitä tulee, kun sekoittaa punaista ja valkoista?|Vaaleanpunaista;Oranssia;Violettia;Ruskeaa|#f59ab5;#f08a24;#8e44ad;#80532f|V|Kuka maalasi kuuluisat Auringonkukat?|Vincent van Gogh;Claude Monet;Pablo Picasso;Paul Gauguin
Patsaat|P|Millaisesta lumesta lumiukko onnistuu parhaiten?|Kosteasta lumesta;Kuivasta pakkaslumesta;Jäästä;Kuurasta||I|Kuka teki Paavo Nurmen patsaan?|Wäinö Aaltonen;Ville Vallgren;Emil Wikström;Eila Hiltunen
Rakentaminen|P|Millä puulauta sahataan poikki?|Sahalla;Vasaralla;Ruuvimeisselillä;Jakoavaimella|hand-saw;claw-hammer;screwdriver;monkey-wrench|V|Kuka suunnitteli Finlandia-talon?|Alvar Aalto;Eliel Saarinen;Reima Pietilä;Erik Bryggman
Mitalit|S|Minkä mitalin saa kolmanneksi tullut?|Pronssisen;Hopeisen;Kultaisen;Ei mitalia||V|Minkä värinen on olympialipun pohja?|Valkoinen;Sininen;Musta;Keltainen
Jalkapallo|P|Mitä kenttäpelaaja ei saa käyttää jalkapallossa?|Käsiä;Jalkoja;Päätä;Polvia||V|Kuka jalkapalloilija tunnetaan nimellä Litti?|Jari Litmanen;Sami Hyypiä;Teemu Pukki;Mikael Forssell
Moottoriurheilu|P|Minkä lipun heiluttaminen tarkoittaa, että kilpa on ohi?|Ruutulipun;Keltaisen lipun;Punaisen lipun;Sinisen lipun|checkered-flag;#f2c200;#d33a2c;#2b5fd9|V|Kuka voitti Formula 1 -mestaruudet 1998 ja 1999?|Mika Häkkinen;Keke Rosberg;Kimi Räikkönen;Mika Salo
Juoksu|P|Kuka näistä juoksee nopeimmin?|Hevonen;Possu;Lammas;Kana|horse-head;pig;sheep;chicken|I|Mikä oli Paavo Nurmen lempinimi?|Lentävä suomalainen;Turun tuuli;Rautajalka;Suomen nuoli
Keksinnöt|S|Mikä näistä keksittiin ensimmäisenä?|Polkupyörä;Tietokone;Kännykkä;Televisio||I|Kuka sai patentin puhelimelle vuonna 1876?|Alexander Graham Bell;Thomas Edison;Nikola Tesla;Guglielmo Marconi
Oudot hoidot|P|Mitä laitetaan polveen, kun se menee leikissä rikki?|Laastari;Ketsuppia;Hiekkaa;Hilloa||V|Mitä muinaiset egyptiläiset laittoivat haavoihin, ja se oikeasti auttoi?|Hunajaa;Kissankarvoja;Hiekkaa;Kultapölyä
Hampaat|P|Kenellä on suussa eniten hampaita?|Krokotiililla;Kanalla;Vauvalla;Sammakolla|croc-jaws;chicken;baby-face;frog|V|Kenellä on suussaan tuhansia pikkuruisia hampaita?|Etanalla;Kanalla;Kilpikonnalla;Muurahaiskarhulla
Vaatteet|P|Mikä vaate suojaa kaulaa tuulelta?|Kaulahuivi;Lapaset;Villasukat;Pipo||I|Mikä Marimekon kuosi on täynnä isoja kukkia?|Unikko;Räsymatto;Tasaraita;Kivet
Sauna|S|Mikä näistä ei kuulu saunaan?|Jääkaappi;Kiuas;Lauteet;Löylykauha||I|Kumpi sana on käytössä erityisesti Itä-Suomessa?|Vasta;Vihta
Rahat savuna ilmaan|S|Mitä rosvo huutaa pankissa vanhassa elokuvassa?|Kädet ylös;Hyvää syntymäpäivää;Kuka haluaa pullaa;Hyvää yötä||V|Mitä brittibändi The KLF teki miljoonalle punnalle vuonna 1994?|Poltti sen;Hautasi sen;Osti sillä hevosen;Heitti sen yleisölle
Syntymäpäivät|P|Montako kynttilää on viisivuotiaan kakussa?|5;4;6;10||V|Mikä sahti on?|Perinteinen olut;Marjamehu;Hapanleipä;Kalaruoka
Vappu|S|Minkä lakin ylioppilas laittaa vappuna päähän?|Ylioppilaslakin;Tonttulakin;Merimieslakin;Pipon||I|Mikä patsas saa Helsingissä lakin vappuna?|Havis Amanda;Kolme seppää;Mannerheimin patsas;Aleksis Kiven patsas
Pääsiäinen|P|Mitä virpoja ojentaa ovella?|Koristellun oksan;Kananmunan;Kukan;Pullan||V|Mihin mämmi pakattiin perinteisesti?|Tuohisiin tuokkosiin;Puurasioihin;Lasipurkkeihin;Savikulhoihin
Juhannus|S|Mitä puuta tuodaan juhannuksena oven pieliin?|Koivua;Kuusta;Mäntyä;Tammea||I|Montako kukkaa juhannustaiassa laitetaan tyynyn alle?|Seitsemän;Kolme;Kymmenen;Kaksitoista
Retkeily|P|Mikä auttaa löytämään tien metsässä?|Kartta ja kompassi;Kello;Kiikari;Taskulamppu|compass;watch;binoculars;flashlight|V|Mikä kansallispuisto on kuuluisa maisemastaan Pielisen rannalla?|Koli;Nuuksio;Repovesi;Seitseminen
Kalastus|P|Mikä näistä kaloista ui Suomen järvissä?|Ahven;Hai;Kultakala;Miekkakala||I|Mitä kalaa on perinteisessä kalakukossa?|Ahventa tai muikkua;Lohta;Silakkaa;Turskaa
Työkalut|P|Millä ruuvi kiristetään?|Ruuvimeisselillä;Vasaralla;Sahalla;Pihdeillä||V|Mikä suomalainen yritys tunnetaan oranssikahvaisista saksista?|Fiskars;Iittala;Hackman;Arabia
Astiat|P|Missä pullat paistetaan uunissa?|Pellillä;Kattilassa;Kulhossa;Kannussa||I|Kuka suunnitteli Kilta- eli Teema-astiaston?|Kaj Franck;Alvar Aalto;Tapio Wirkkala;Timo Sarpaneva
*Joululaulut|P|Mikä laulu kertoo porosta, jonka nenä loistaa?|Petteri Punakuono;Joulupuu on rakennettu;Tonttujen jouluyö;Kilisee, kilisee kulkunen||I|Kuka sävelsi joululaulun En etsi valtaa, loistoa?|Jean Sibelius;Oskar Merikanto;Toivo Kuula;Fredrik Pacius
*Joulukalenteri|S|Montako luukkua on joulukalenterissa, joka päättyy aattoon?|24;12;31;20||V|Mitä juhlitaan 13. joulukuuta?|Lucian päivää;Nuutinpäivää;Tapaninpäivää;Loppiaista
*Jouluruoka|P|Mikä näistä on jouluruokaa?|Joulukinkku;Mämmi;Laskiaispulla;Sima||V|Mitä joululaatikkoa tehdään imeltämällä?|Perunalaatikkoa;Lanttulaatikkoa;Porkkanalaatikkoa;Maksalaatikkoa
Ötökät|P|Kuka näistä kutoo verkon?|Hämähäkki;Muurahainen;Etana;Perhonen|spider-alt;ant;snail;butterfly|V|Montako jalkaa hyönteisellä on?|Kuusi;Kahdeksan;Neljä;Kymmenen
Valaat|S|Mistä valas puhaltaa vesisuihkun?|Päälaen puhallusreiästä;Suustaan;Hännästään;Evistään||V|Millä valaalla on pitkä kierteinen syöksyhammas?|Sarvivalaalla;Miekkavalaalla;Ryhävalaalla;Maitovalaalla
Hait|P|Kuka näistä on kala?|Hai;Delfiini;Valas;Hylje|shark-jaws;dolphin;sperm-whale;juggling-seal|V|Mikä on maailman suurin kala?|Valashai;Valkohai;Tonnikala;Monni
Karhut|P|Mikä karhu syö bambua?|Panda;Jääkarhu;Ruskea karhu;Mustakarhu||I|Millä nimellä karhua kutsutaan vanhoissa runoissa?|Otso;Repo;Jussi;Hukka
Norsut|P|Kumpi norsu on suurempi?|Afrikannorsu;Intiannorsu||V|Kuka kenraali vei norsuja Alppien yli?|Hannibal;Julius Caesar;Napoleon;Aleksanteri Suuri
Kirahvit|S|Minkä värinen kirahvin kieli on?|Tumma, lähes musta;Punainen;Vaaleanpunainen;Vihreä||V|Montako kaulanikamaa kirahvilla on?|7;14;21;30
Pöllöt|P|Kuinka pitkälle pöllö voi kääntää päätään?|Melkein ympäri;Ei yhtään;Vähän sivulle;Monta kierrosta||I|Mikä on Suomen suurin pöllö?|Huuhkaja;Varpuspöllö;Viirupöllö;Hiiripöllö
Munat|P|Kuka näistä munii suurimman munan?|Strutsi;Kana;Ankka;Hanhi|ostrich;chicken;duck;swan|V|Mistä maasta Fabergén koristemunat ovat kotoisin?|Venäjältä;Ranskasta;Sveitsistä;Itävallasta
Lehmät|P|Montako mahaa lehmällä on?|Neljä;Yksi;Kaksi;Kolme||I|Mikä on Suomen alkuperäinen lehmärotu?|Suomenkarja;Holstein;Hereford;Jersey
Lampaat|P|Mitä lampaalta leikataan?|Villa;Sarvet;Häntä;Kaviot|wool;bull-horns;fox-tail;hoof|V|Mikä oli ensimmäisen kloonatun lampaan nimi?|Dolly;Molly;Polly;Betty
Eläinten poikaset|S|Mikä on hevosen poikanen?|Varsa;Vasikka;Karitsa;Kili||V|Minkä eläimen poikanen on kili?|Vuohen;Lampaan;Poron;Hirven
Porot|P|Mitä poro syö talvella lumen alta?|Jäkälää;Kaislaa;Pähkinöitä;Sieniä||V|Mikä on uroporon nimitys?|Hirvas;Vaadin;Vasa;Sonni
Hirvet|S|Mikä on Suomen metsien suurin eläin?|Hirvi;Karhu;Poro;Susi||V|Mikä auto kaatui kuuluisassa hirvitestissä vuonna 1997?|Mercedes-Benzin A-sarja;Volvo 850;Saab 900;Ford Ka
Majavat|S|Mitä majava rakentaa joen poikki?|Padon;Sillan;Aidan;Lautan||V|Minkä maan kansalliseläin majava on?|Kanadan;Norjan;Venäjän;Sveitsin
Perhoset|P|Mikä perhonen on keltainen?|Sitruunaperhonen;Nokkosperhonen;Amiraali;Neitoperhonen||V|Mikä on Suomen kansallisperhonen?|Paatsamasinisiipi;Nokkosperhonen;Sitruunaperhonen;Ritariperhonen
Kilpikonnat|P|Kumpi elää vanhemmaksi?|Kilpikonna;Koira|turtle;sitting-dog|V|Minkä niminen on ninjakilpikonna, jolla on oranssi naamio?|Michelangelo;Leonardo;Donatello;Rafael
Akvaario|P|Minkä värinen kultakala yleensä on?|Oranssi;Sininen;Vihreä;Musta|#f08a24;#2f6fd0;#43a860;#1c1c22|V|Minkä lajin kala on Nemo?|Vuokkokala;Kultakala;Neontetra;Taistelukala
Suomen kalat|S|Millä kalat hengittävät?|Kiduksilla;Evillä;Pyrstöllä;Suomuilla||I|Mikä on Suomen kansalliskala?|Ahven;Hauki;Lohi;Muikku
Lemmikit|P|Mikä lemmikki asuu akvaariossa?|Kala;Kissa;Marsu;Undulaatti||V|Mikä on Karvinen-kissan lempiruoka?|Lasagne;Pizza;Tonnikala;Hampurilainen
Eläinten äänet|P|Kuka ammuu?|Lehmä;Lammas;Vuohi;Hevonen|cow;sheep;goat;horse-head|I|Minkä linnun kukuntakertoja laskemalla ennustettiin ikävuosia?|Käen;Kyyhkyn;Metson;Huuhkajan
Puut|P|Mistä näistä puista putoaa käpyjä?|Kuusesta;Koivusta;Vaahterasta;Omenapuusta|pine-tree;birch-trees;maple-leaf;fruit-tree|I|Mikä on Suomen kansallispuu?|Rauduskoivu;Mänty;Kuusi;Pihlaja
Kukat|P|Mikä kukka kääntyy aurinkoa kohti?|Auringonkukka;Ruusu;Tulppaani;Voikukka||V|Mistä maasta tulppaanit tulivat Eurooppaan?|Turkista;Hollannista;Ranskasta;Kiinasta
Kasvimaa|P|Mikä näistä kasvaa maan alla?|Porkkana;Kurkku;Tomaatti;Herne||I|Minkä kasvin vartta käytetään piirakassa alkukesällä?|Raparperin;Retiisin;Pinaatin;Selleri
Vuodenajat|S|Mikä vuodenaika on ennen kesää?|Kevät;Syksy;Talvi||I|Mikä on syksyn lämpimän jakson nimi?|Intiaanikesä;Takatalvi;Keskikesä;Kesäkuu
Herätys|P|Kuka herättää maatalon kiekumalla?|Kukko;Kissa;Kultakala;Hiiri|rooster;cat;circling-fish;mouse|I|Miten ammattiherättäjä herätti englantilaiset ennen herätyskelloja?|Koputti ikkunaan kepillä;Kaatoi vettä päälle;Päästi kukon sisään;Soitti trumpettia sängyn vieressä
Kadonneet päivät|S|Mikä päivä on vain noin joka neljäs vuosi?|Karkauspäivä;Vappu;Juhannus;Äitienpäivä||V|Mikä kummallisuus oli Ruotsin ja Suomen kalenterissa vuonna 1712?|Helmikuun 30. päivä;Kolmastoista kuukausi;Kaksi juhannusta;Vuosi ilman maanantaita
Yötaivas|P|Mikä näkyy yötaivaalla suurimpana?|Kuu;Tähti;Planeetta;Lentokone|moon;stars-stack;ringed-planet;airplane|V|Mikä tähtikuvio auttaa löytämään Pohjantähden?|Otava;Orion;Leijona;Skorpioni
Avaruusmatkat|P|Kuka on käynyt Kuussa?|Astronautti;Lentäjä;Merimies;Kapteeni|astronaut-helmet;plane-pilot;anchor;captain-hat-profile|V|Kuka oli ensimmäinen ihminen avaruudessa?|Juri Gagarin;Neil Armstrong;Buzz Aldrin;John Glenn
Planeetat|S|Mikä planeetta on suurin?|Jupiter;Maa;Mars;Merkurius||V|Mikä planeetta pyörii akselinsa ympäri kyljellään?|Uranus;Neptunus;Saturnus;Venus
Sateenkaari|S|Mitä sateenkaari tarvitsee auringon lisäksi?|Sadepisaroita;Tuulta;Lunta;Kuun||I|Montako väriä sateenkaaressa perinteisesti luetellaan?|Seitsemän;Viisi;Kolme;Kymmenen
Ukkonen|S|Kumpi huomataan ensin, kun ukkonen on kaukana?|Salama;Jyrinä||V|Miten ukkosen etäisyyttä voi arvioida?|Laskemalla sekunnit salamasta jyrinään;Katsomalla pilven väriä;Mittaamalla tuulta;Kuuntelemalla lintuja
Lumi|P|Minkä muotoinen lumihiutale on?|Kuusisakarainen tähti;Pyöreä pallo;Neliö;Kolmio|snowflake-1;circle;square;pool-triangle|V|Mistä aineesta lumi on?|Jäätyneestä vedestä;Jäätyneestä ilmasta;Suolasta;Pölystä
Tulipalo|P|Mitä tehdään, kun palovaroitin piippaa?|Mennään ulos ja kerrotaan aikuiselle;Piiloudutaan sängyn alle;Jäädään odottamaan;Laitetaan korvat kiinni|exit-door;bed;hourglass;human-ear|V|Mikä oli Suomen yleinen hätänumero ennen 112:ta?|000;999;911;110
Poliisi|P|Minkä värinen valo vilkkuu poliisiauton katolla?|Sininen;Vihreä;Keltainen;Valkoinen|#2f6fd0;#43a860;#f2c230;#f7f3ea|I|Kuka kirjoitti kirjat komisario Palmusta?|Mika Waltari;Väinö Linna;Veijo Meri;Kalle Päätalo
Salapoliisit|P|Millä salapoliisi tutkii pieniä jälkiä?|Suurennuslasilla;Kiikarilla;Kaukoputkella;Silmälaseilla|magnifying-glass;binoculars;spyglass;spectacles|I|Kuka on Agatha Christien belgialainen etsivä?|Hercule Poirot;Sherlock Holmes;Neiti Marple;Isä Brown
Posti|P|Minkä värinen postilaatikko kadulla on?|Oranssi;Sininen;Punainen;Vihreä|#f08a24;#2f6fd0;#e2483d;#43a860|I|Miksi kutsutaan postimerkkien keräilijää?|Filatelisti;Numismaatikko;Ornitologi;Bibliofiili
Kirjasto|P|Mitä kirjastosta voi lainata kirjojen lisäksi?|Pelejä ja musiikkia;Ruokaa;Eläimiä;Huonekaluja|musical-notes;meal;cow;sofa|V|Mikä on Helsingin keskustakirjaston nimi?|Oodi;Sointu;Runo;Kide
Kirjailijat|S|Kuka kirjoitti Peppi Pitkätossun?|Astrid Lindgren;Tove Jansson;Mauri Kunnas;H. C. Andersen||I|Kuka kirjoitti kirjan Sinuhe egyptiläinen?|Mika Waltari;Väinö Linna;Veijo Meri;Eino Leino
Runot|S|Mikä sana rimmaa sanan talo kanssa?|Valo;Auto;Talvi;Kala||I|Kuka on Suomen kansallisrunoilija?|J. L. Runeberg;Elias Lönnrot;Aleksis Kivi;Zachris Topelius
Riimit|S|Mikä sana rimmaa sanan kukko kanssa?|Lukko;Kana;Kukka;Orsi||V|Monenneksi Käärijä sijoittui Euroviisuissa 2023?|Toiseksi;Ensimmäiseksi;Kolmanneksi;Viidenneksi
Konsertti|P|Mikä soitin on suurin?|Kontrabasso;Viulu;Huilu;Ukulele||V|Millä kappaleella Lordi voitti Euroviisut?|Hard Rock Hallelujah;Would You Love a Monsterman;Devil Is a Loser;Blood Red Sandman
Rokki|P|Missä soittimessa on kielet?|Kitarassa;Rummussa;Trumpetissa;Huilussa|guitar;drum;trumpet;flute|V|Kuka on Nightwishin perustaja ja kosketinsoittaja?|Tuomas Holopainen;Marko Hietala;Emppu Vuorinen;Jukka Nevalainen
Ruotsi|S|Mistä maasta Peppi Pitkätossu on kotoisin?|Ruotsista;Norjasta;Tanskasta;Suomesta||I|Millä kappaleella ABBA voitti Euroviisut vuonna 1974?|Waterloo;Dancing Queen;Mamma Mia;Fernando
Iskelmät|P|Kumpi soi kovempaa?|Rumpu;Huilu|drum;flute|I|Kuka teki tunnetuksi kappaleen Olen suomalainen?|Kari Tapio;Topi Sorsakoski;Reijo Taipale;Eino Grön
Orkesteri|S|Kuka johtaa orkesteria?|Kapellimestari;Konserttimestari;Solisti;Säveltäjä||I|Mikä Sibeliuksen sävellys soi usein itsenäisyyspäivänä?|Finlandia;Valse triste;Tapiola;Kullervo
Taikakoulu|P|Millä noita lentää saduissa?|Luudalla;Lentävällä matolla;Sateenvarjolla;Lohikäärmeellä||V|Mikä on Harry Potterin koulun nimi?|Tylypahka;Viistokuja;Azkaban;Tylyaho
Kotimaiset elokuvat|S|Keitä ovat Heinähattu ja Vilttitossu?|Kaksi siskosta;Kaksi koiraa;Kaksi tonttua;Kaksi robottia||I|Kuka ohjasi Tuntemattoman sotilaan vuonna 1955?|Edvin Laine;Rauni Mollberg;Aku Louhimies;Matti Kassila
Vitsit|S|Mikä on vitsissä tärkein kohta?|Loppu;Alku;Otsikko;Nimi||I|Mikä oli Spede Pasasen oikea etunimi?|Pertti;Pentti;Paavo;Pekka
Koiramäki|P|Mitä eläimiä Koiramäen perhe on?|Koiria;Kissoja;Kanoja;Hiiriä|sitting-dog;cat;chicken;mouse|V|Mikä Mauri Kunnaksen kirja mukailee Aleksis Kiven romaania?|Seitsemän koiraveljestä;Koiramäen talossa;Hui kauhistus;Viikingit
Lastenkirjat|S|Mistä Tatu ja Patu ovat kotoisin?|Outolasta;Muumilaaksosta;Ankkalinnasta;Huvikummusta||V|Kuka on kirjoittanut Ella-kirjat?|Timo Parvela;Mauri Kunnas;Jukka Parkkinen;Markus Majaluoma
Ritarit|P|Millä ritari ratsastaa?|Hevosella;Lohikäärmeellä;Aasilla;Kamelilla|horse-head;dragon-head;donkey;camel|V|Mikä oli kuningas Arthurin miekan nimi?|Excalibur;Durendal;Merlin;Camelot
Merirosvot|P|Mitä merirosvolla on usein toisen silmän päällä?|Silmälappu;Silmälasit;Laastari;Naamari|eyepatch;spectacles;bandage-roll;domino-mask|V|Mikä on Aarresaaren puujalkaisen merirosvon nimi?|Long John Silver;Kapteeni Koukku;Mustaparta;Jack Sparrow
Prinsessat|P|Kuka kadotti lasikenkänsä?|Tuhkimo;Lumikki;Punahilkka;Ruusunen||I|Kuka kirjoitti sadun Pieni merenneito?|H. C. Andersen;Grimmin veljekset;Zachris Topelius;Anni Swan
Satueläimet|P|Kuka puhalsi pikku porsaan talon nurin?|Susi;Karhu;Kettu;Leijona|wolf-head;bear-head;fox;lion|I|Kenen saduista ovat Tuhkimo ja Saapasjalkakissa?|Charles Perrault'n;H. C. Andersenin;Zachris Topeliuksen;Astrid Lindgrenin
Lohikäärmeet|P|Kuka Shrek-elokuvassa rakastuu lohikäärmeeseen?|Aasi;Saapasjalkakissa;Piparkakkuukko;Shrek|donkey;cat;gingerbread-man;ogre|V|Minkä maan lipussa on punainen lohikäärme?|Walesin;Skotlannin;Islannin;Maltan
Viikingit|S|Millä viikingit matkustivat meren yli?|Pitkillä laivoilla;Lautoilla;Kanooteilla;Uimalla||V|Minkä saaren viikingit asuttivat 800-luvulla?|Islannin;Maltan;Kyproksen;Kreetan
Antiikin Rooma|S|Mikä luku on roomalainen numero V?|5;10;1;50||V|Minkä keisarin aikana Rooma paloi vuonna 64?|Neron;Augustuksen;Caligulan;Hadrianuksen
Kivikausi|S|Mistä kivikauden ihmiset tekivät kirveen?|Kivestä;Raudasta;Muovista;Kullasta||V|Mikä ajanjakso tuli kivikauden jälkeen?|Pronssikausi;Rautakausi;Keskiaika;Jääkausi
Vanhat ajat|S|Millä mummolan talo ennen lämmitettiin?|Puilla;Sähköllä;Kaasulla;Aurinkopaneeleilla||I|Mitä pula-aikana tarvittiin ruokaostoksiin rahan lisäksi?|Ostokortti;Passi;Ajokortti;Todistus
Mummola|P|Millä villasukka neulotaan?|Puikoilla;Virkkuukoukulla;Neulalla;Saksilla||I|Mikä pirtti on?|Talon tupa;Navetta;Aitta;Sauna
Käsityöt|S|Mitä neulomiseen tarvitaan?|Puikot ja lankaa;Neula ja kangas;Koukku ja lanka;Sakset ja paperi||I|Mikä käsityö tehdään yhdellä koukulla?|Virkkaus;Neulonta;Kudonta;Ristipistot
Pihaleikit|P|Mikä leikki leikitään silmät sidottuina?|Sokkoleikki;Hippa;Polttopallo;Kirkonrotta||I|Mikä jääpallo on englanniksi?|Bandy;Curling;Ringette;Polo
Pihapelit|S|Montako pistettä mölkyssä tarvitaan voittoon?|50;20;100;30||I|Millä heitetään kyykkäpelissä?|Kartulla;Pallolla;Kiekolla;Renkaalla
Lelut|P|Mikä lelu pyörii kärkensä varassa?|Hyrrä;Jojo;Leija;Pallo||V|Mistä maasta Legot tulevat?|Tanskasta;Ruotsista;Saksasta;Hollannista
Pallot|P|Mikä pallo heitetään korkealla olevaan koriin?|Koripallo;Jalkapallo;Lentopallo;Käsipallo||V|Kuka suomalainen koripalloilija on pelannut Chicagossa ja Utahissa?|Lauri Markkanen;Petteri Koponen;Sasu Salin;Mikael Jantunen
Pesäpallo|S|Montako pesää pesäpallossa on kotipesän lisäksi?|Kolme;Neljä;Kaksi;Viisi||I|Kuka kehitti pesäpallon?|Lauri Pihkala;Hannes Kolehmainen;Ville Ritola;Paavo Nurmi
Yleisurheilu|S|Mikä näistä on yleisurheilulaji?|Seiväshyppy;Uinti;Hiihto;Keilailu||V|Kuka voitti keihäänheiton maailmanmestaruuden vuonna 2007?|Tero Pitkämäki;Aki Parviainen;Seppo Räty;Antti Ruuskanen
Hiihto|P|Mitä hiihtäjä sivelee suksen pohjaan?|Voidetta;Liimaa;Maalia;Saippuaa||I|Kuka voitti kolme hiihdon olympiakultaa Sarajevossa 1984?|Marja-Liisa Hämäläinen;Marjo Matikainen;Helena Takalo;Hilkka Riihivuori
Luistelu|P|Mistä luistimen terä on tehty?|Metallista;Puusta;Muovista;Kumista||V|Kuka voitti taitoluistelun Euroopan mestaruuden vuonna 2009?|Laura Lepistö;Kiira Korpi;Susanna Pöykiö;Jenni Vähämaa
Uinti|S|Kuinka pitkä on olympiauima-allas?|50 metriä;25 metriä;100 metriä;75 metriä||V|Mikä on nopein uintityyli?|Krooli;Rintauinti;Selkäuinti;Perhosuinti
Keilailu|S|Montako keilaa on keilaradan päässä?|10;6;9;12||V|Miksi sanotaan sitä, että kaikki keilat kaatuvat ensimmäisellä heitolla?|Kaato;Paikko;Ränni;Kierre
Olympialaiset|S|Kuinka usein kesäolympialaiset pidetään?|Neljän vuoden välein;Kahden vuoden välein;Kolmen vuoden välein;Viiden vuoden välein||I|Ketkä sytyttivät olympiatulen Helsingissä 1952?|Paavo Nurmi ja Hannes Kolehmainen;Lasse Virén ja Pekka Vasala;Ville Ritola ja Volmari Iso-Hollo;Veikko Hakulinen ja Veli Saarinen
Ralli|S|Kuka istuu rallissa kuljettajan vieressä?|Kartanlukija;Mekaanikko;Tuomari;Valmentaja||V|Kuka voitti rallin maailmanmestaruuden neljä kertaa peräkkäin 1990-luvulla?|Tommi Mäkinen;Juha Kankkunen;Marcus Grönholm;Ari Vatanen
Hedelmät|P|Mikä näistä on tosi hapan?|Sitruuna;Banaani;Mansikka;Päärynä|lemon;banana;strawberry;pear|V|Mikä hedelmä kasvaa kaktuksessa ja on sisältä usein pinkki?|Lohikäärmehedelmä;Kiivi;Mango;Papaija
Vihannekset|P|Mikä näistä on oranssi?|Porkkana;Parsakaali;Peruna;Kurkku||I|Mikä on maa-artisokka?|Juures;Kurkku;Sieni;Kaali
Pizza|S|Pizzassa on 8 palaa, ja syöt niistä 2. Montako jää?|6;4;5;7||V|Mistä kaupungista pizza margherita on kotoisin?|Napolista;Roomasta;Milanosta;Venetsiasta
Jäätelö|P|Mikä jäätelömaku on ruskea?|Suklaa;Mansikka;Vanilja;Pistaasi|#80532f;#f59ab5;#f7f3ea;#9bc26b|V|Mitä sorbetissa ei ole, toisin kuin tavallisessa jäätelössä?|Maitoa tai kermaa;Sokeria;Hedelmää;Vettä
Karkit|S|Jaat 10 karkkia tasan kaverin kanssa. Montako saat?|5;10;4;6||V|Mikä aine antaa salmiakille sen maun?|Ammoniumkloridi;Natriumkloridi;Sitruunahappo;Kofeiini
Leipä|P|Mistä viljasta tumma ruisleipä tehdään?|Rukiista;Vehnästä;Riisistä;Maissista||I|Mikä on Oululaisen tunnetuin ruisleipä?|Reissumies;Jälkiuunileipä;Ruispala;Hapankorppu
Perunat|P|Missä peruna kasvaa?|Maan alla;Puussa;Pensaassa;Vedessä||I|Mistä maanosasta peruna on alun perin kotoisin?|Etelä-Amerikasta;Euroopasta;Aasiasta;Afrikasta
Maut|P|Mikä näistä maistuu tuliselta?|Chili;Kurkku;Tomaatti;Paprika|chili-pepper;pickle;tomato;bell-pepper|V|Mikä mauste on muskottipähkinän punainen kuori?|Muskottikukka;Kaneli;Neilikka;Kardemumma
Murteet|S|Mitä tarkoittaa murresana mie?|Minä;Sinä;Mies;Mikä||I|Mikä kontti on?|Tuohinen selkäreppu;Kenkä;Kattila;Hattu
Presidentit|S|Missä presidentti pitää itsenäisyyspäivän vastaanoton?|Presidentinlinnassa;Eduskuntatalossa;Finlandia-talossa;Kultarannassa||I|Kuka oli Suomen ensimmäinen presidentti?|K. J. Ståhlberg;P. E. Svinhufvud;C. G. E. Mannerheim;Lauri Kristian Relander
Vaalit|S|Kuka saa äänestää eduskuntavaaleissa?|18 vuotta täyttäneet;Kaikki koululaiset;Vain kansanedustajat;Vain presidentti||V|Minä vuonna suomalaiset naiset saivat äänioikeuden?|1906;1917;1920;1945
Järvet ja joet|P|Mikä näistä kelluu vedessä?|Puunpala;Kivi;Avain;Kolikko|log;stone-block;key;coins|I|Mikä on Suomen pisin joki?|Kemijoki;Vuoksi;Kokemäenjoki;Oulujoki
Lappi|P|Mikä Lapin lintu muuttuu talveksi valkoiseksi?|Riekko;Korppi;Kuukkeli;Varis||V|Mikä on Suomen pohjoisin kunta?|Utsjoki;Inari;Enontekiö;Sodankylä
Revontulet|S|Minkä värisiä revontulet useimmiten ovat?|Vihreitä;Sinisiä;Keltaisia;Oransseja|#43a860;#2f6fd0;#f2c230;#f08a24|I|Minkä eläimen mukaan revontulet ovat saaneet nimensä?|Ketun;Poron;Karhun;Suden
Viro|S|Mikä kieli on lähintä sukua suomelle?|Viro;Ruotsi;Venäjä;Norja||V|Mitä viron sana hommik tarkoittaa?|Aamua;Työtä;Iltaa;Kahvia
Englanti|S|Mitä tarkoittaa englannin thank you?|Kiitos;Hei;Anteeksi;Hyvää yötä||V|Mikä on Englannin kansalliskukka?|Ruusu;Ohdake;Narsissi;Apila
Italia|S|Mikä ruoka on kotoisin Italiasta?|Lasagne;Sushi;Tacot;Paella||V|Mikä on Venetsian suurin kanava?|Canal Grande;Rialto;San Marco;Murano
Amerikka|S|Missä talossa Yhdysvaltain presidentti asuu?|Valkoisessa talossa;Kultaisessa talossa;Punaisessa talossa;Sinisessä talossa||V|Montako tähteä on Yhdysvaltain lipussa?|50;48;52;13
Japani|P|Millä japanilaiset usein syövät?|Puikoilla;Haarukalla;Lusikalla;Käsillä|chopsticks;knife-fork;spoon;hand|V|Mikä on Japanin luotijunan nimi?|Shinkansen;Maglev;TGV;Eurostar
Vuoret|S|Mikä on Suomen korkein tunturi?|Halti;Saana;Koli;Ylläs||V|Kuka nousi ensimmäisenä Mount Everestin huipulle Tenzing Norgayn kanssa?|Edmund Hillary;Reinhold Messner;George Mallory;Roald Amundsen
Aavikko|P|Kenellä on kyttyrä selässä?|Kamelilla;Laamalla;Hevosella;Aasilla||V|Montako kyttyrää on dromedaarilla?|Yksi;Kaksi;Kolme;Ei yhtään
Etelänapa|P|Kuka näistä asuu etelänavan lähellä?|Pingviini;Jääkarhu;Mursu;Poro|penguin;polar-bear;walrus-head;deer|I|Kuka johti ensimmäisen retkikunnan etelänavalle?|Roald Amundsen;Robert Scott;Fridtjof Nansen;Ernest Shackleton
Tiede|S|Millä nähdään hyvin pieniä asioita?|Mikroskoopilla;Kiikarilla;Kaukoputkella;Peilillä||V|Kuka sai ensimmäisenä naisena Nobel-palkinnon?|Marie Curie;Rosalind Franklin;Ada Lovelace;Lise Meitner
Sähköiskut|S|Mikä eläin voi antaa oikean sähköiskun?|Sähköankerias;Kultakala;Lehmä;Ankka||V|Mitä Benjamin Franklinin kerrotaan lennättäneen ukkosessa?|Leijaa;Kanaa;Ilmapalloa;Paperilennokkia
Vesi ja jää|S|Missä lämpötilassa vesi jäätyy?|Nollassa asteessa;Kymmenessä asteessa;Sadassa asteessa;Viidessä asteessa||V|Missä lämpötilassa vesi on tiheimmillään?|+4 asteessa;0 asteessa;−4 asteessa;+10 asteessa
Metallit|S|Mihin magneetti tarttuu?|Rautaan;Kultaan;Alumiiniin;Kupariin||V|Mikä metalli on nestettä huoneenlämmössä?|Elohopea;Lyijy;Tina;Gallium
Silmät|P|Kuka näkee pimeässä parhaiten?|Kissa;Ihminen;Kana;Lehmä|cat;baby-face;chicken;cow|V|Mikä silmän osa on värillinen?|Iiris;Pupilli;Verkkokalvo;Mykiö
Nukkuminen|P|Kuka nukkuu päivällä ja valvoo yöllä?|Pöllö;Kana;Lehmä;Orava|owl;chicken;cow;squirrel|V|Mikä hormoni säätelee unirytmiä?|Melatoniini;Insuliini;Adrenaliini;Kortisoli
Korut|S|Minkä värinen safiiri yleensä on?|Sininen;Punainen;Vihreä;Violetti|#2f6fd0;#e2483d;#43a860;#8e44ad|V|Mistä aineesta timantti on?|Hiilestä;Kvartsista;Lasista;Graniitista
Häät|P|Minkä värinen morsiuspuku useimmiten on?|Valkoinen;Punainen;Sininen;Keltainen|#f7f3ea;#e2483d;#2f6fd0;#f2c230|I|Mitkä häät vietetään 60 avioliittovuoden jälkeen?|Timanttihäät;Kultahäät;Rautahäät;Platinahäät
Kengät|P|Mikä kenkä on hyvä sateella?|Kumisaapas;Tohveli;Sandaali;Tanssikenkä|boots;slippers;sandal;ballerina-shoes|I|Mistä virsut tehtiin?|Tuohesta;Nahasta;Kumista;Huovasta
Hatut|P|Kenellä on työssä korkea valkoinen hattu?|Kokilla;Palomiehellä;Poliisilla;Lentäjällä|chef-toque;fire-axe;police-officer-head;plane-pilot|I|Kuka näytteli Pekka Puupäätä?|Esa Pakarinen;Masa Niemi;Reino Helismaa;Tapio Rautavaara
Ystävänpäivä|P|Minkä muotoinen ystävänpäivän kortti usein on?|Sydämen;Tähden;Kuun;Pallon|hearts;round-star;moon;beach-ball|V|Kenen pyhimyksen päivästä ystävänpäivä on peräisin?|Pyhän Valentinuksen;Pyhän Nikolauksen;Pyhän Patrickin;Pyhän Henrikin
Laskiainen|P|Mitä laskiaisena tehdään?|Lasketaan mäkeä;Uidaan järvessä;Poimitaan marjoja;Haravoidaan||I|Mitä laskiaismäessä huudettiin?|Pitkiä pellavia;Suuria silakoita;Makeita marjoja;Lihavia lampaita
Runebergin päivä|S|Mitä Runebergintortun päällä on?|Hilloa ja sokerikuorrutetta;Kermavaahtoa;Suklaata;Mansikoita||I|Mikä laulu on Runebergin sanoittama?|Maamme;Finlandia;Suvivirsi;Karjalan kunnailla
Itsenäisyyspäivä|S|Montako kynttilää ikkunalla on tapana polttaa itsenäisyyspäivänä?|2;1;3;4||V|Montako kertaa Urho Kekkonen valittiin presidentiksi?|Neljä;Kaksi;Kolme;Viisi
Uusivuosi|P|Mitä taivaalla näkyy uudenvuoden yönä?|Ilotulitteita;Revontulia;Tähdenlentoja;Kuumailmapalloja||I|Mitä rosoinen uudenvuodentina perinteisesti ennustaa?|Rahaa;Matkaa;Muuttoa;Riitaa
Polkupyörät|P|Montako pyörää on kolmipyöräisessä?|3;2;4;1||I|Mikä on tuttu suomalainen polkupyörämerkki?|Tunturi;Rosenlew;Upo;Strömberg
Kodinkoneet|P|Missä ruoka pysyy kylmänä?|Jääkaapissa;Uunissa;Pesukoneessa;Mikrossa||I|Mitä mankelilla tehtiin?|Silitettiin liinavaatteita;Pestiin pyykkiä;Kuivattiin pyykkiä;Ommeltiin
Nokia|S|Mitä puhelin tarvitsee, kun akku on tyhjä?|Laturin;Uuden SIM-kortin;Kuulokkeet;Suojakuoren||V|Mistä Nokia tunnettiin jo ennen puhelimia?|Kumisaappaista;Huonekaluista;Kelloista;Leluista
90-luku|S|Mitä kasettisoittimella tehtiin?|Kuunneltiin musiikkia;Katsottiin elokuvia;Pelattiin pelejä;Otettiin valokuvia||V|Mikä oli Nokian ensimmäinen GSM-puhelin vuonna 1992?|Nokia 1011;Nokia 3310;Nokia 2110;Nokia 6110
Rumpalit|S|Montako rumpukapulaa rumpalilla on yleensä käsissään?|2;1;3;4||I|Kuka oli Beatlesin rumpali?|Ringo Starr;Paul McCartney;John Lennon;George Harrison
*Joulukuusi|P|Mitä kuusen alle laitetaan jouluaattona?|Lahjat;Kengät;Lumiukko;Ruoka|present;running-shoe;snowman;meal|V|Missä maassa joulukuusen koristelu sai alkunsa?|Saksassa;Suomessa;Italiassa;Yhdysvalloissa
*Joulukukat|P|Minkä värinen joulutähti-kukka useimmiten on?|Punainen;Sininen;Keltainen;Oranssi|#e2483d;#2f6fd0;#f2c230;#f08a24|I|Mikä voimakkaasti tuoksuva kukka kuuluu jouluun?|Hyasintti;Tulppaani;Amaryllis;Kielo
*Tontut|P|Minkä värinen lakki tontulla yleensä on?|Punainen;Musta;Sininen;Keltainen|#e2483d;#1c1c22;#2f6fd0;#f2c230|I|Mikä laulu alkaa sanoilla: Soihdut sammuu?|Tonttujen jouluyö;Joulumaa;Petteri Punakuono;Varpunen jouluaamuna
*Petteri Punakuono|P|Mikä Petterissä loistaa kirkkaasti?|Nenä;Silmät;Sarvet;Kello|nose-side;brass-eye;deer-head;ringing-bell|V|Monesko poro Petteri on Joulupukin valjakossa?|Yhdeksäs;Kuudes;Kolmas;Kahdestoista
*Joululeivonnaiset|P|Minkä muotoinen joulutorttu yleensä on?|Tähti;Ympyrä;Neliö;Sydän|round-star;circle;square;hearts|I|Mitä hilloa joulutortun keskellä perinteisesti on?|Luumuhilloa;Mustikkahilloa;Mansikkahilloa;Omenahilloa
Pingviinit|P|Mitä pingviini syö?|Kalaa;Heinää;Banaaneja;Pähkinöitä|circling-fish;grass;banana;peanut|V|Mikä on suurin pingviinilaji?|Keisaripingviini;Kuningaspingviini;Adeliepingviini;Pikkupingviini
Kengurut|P|Miten kenguru liikkuu nopeasti?|Hyppimällä;Juoksemalla neljällä jalalla;Kiipeämällä;Laukkaamalla||V|Mikä on kengurunpoikasen nimi englanniksi?|Joey;Cub;Kit;Calf
Pandat|P|Minkä värinen panda on?|Mustavalkoinen;Ruskea;Harmaa;Valkoinen||V|Kuinka suuri osa jättiläispandan ruoasta on bambua?|Lähes kaikki;Puolet;Neljännes;Tuskin mitään
Sudet|S|Kuka sadussa söi Punahilkan isoäidin?|Susi;Karhu;Kettu;Peikko||I|Mikä on suden vanha suomalainen nimi?|Hukka;Otso;Repo;Mesikämmen
Ketut|P|Minkä värinen kettu useimmiten on?|Oranssi;Harmaa;Musta;Valkoinen|#f08a24;#9a9a9a;#1c1c22;#f7f3ea|V|Kuka kirjoitti Pikku prinssin, jossa kettu haluaa tulla kesytetyksi?|Antoine de Saint-Exupéry;Jules Verne;Victor Hugo;Albert Camus
Siilit|P|Mitä siili syö?|Ötököitä;Heinää;Kalaa;Pähkinöitä|scarab-beetle;grass;circling-fish;peanut|I|Mitä siilille ennen tarjottiin kupista, vaikka se on sille huonoa?|Maitoa;Teetä;Kahvia;Mehua
Oravat|P|Missä orava asuu?|Puun kolossa tai risupesässä;Maan alla;Järven rannalla;Luolassa||I|Mitä muinaisessa Suomessa käytettiin maksuvälineenä?|Oravannahkoja;Simpukoita;Kivikiekkoja;Sulkia
Jänikset|S|Minkä värinen metsäjänis on talvella?|Valkoinen;Ruskea;Harmaa;Musta|#f7f3ea;#80532f;#9a9a9a;#1c1c22|V|Miten jäniksenpoikaset eroavat kaninpoikasista syntyessään?|Ne syntyvät karvaisina;Ne syntyvät munista;Ne ovat sokeita;Ne ovat valkoisia
Ponit|P|Mikä hevonen on aikuisenakin pieni?|Poni;Varsa;Aasi;Muuli||I|Mikä on islanninhevosen erikoinen askellaji?|Töltti;Laukka;Ravi;Käynti
Aasit|P|Kuka on Nalle Puhin surullinen aasiystävä?|Ihaa;Tikru;Nasu;Kani||V|Missä elokuvassa seikkailee puhelias Aasi?|Shrekissä;Madagascarissa;Jääkaudessa;Kung Fu Pandassa
Gorillat|P|Mitä gorilla rummuttaa?|Rintaansa;Rumpua;Kattilaa;Puuta||V|Mikä apina on ihmisen lähimpiä sukulaisia?|Simpanssi;Gorilla;Oranki;Gibboni
Leijonakuningas|P|Kuka leijonista metsästää yleensä?|Naaras;Uros||V|Kuka sävelsi Leijonakuninkaan laulut yhdessä Hans Zimmerin kanssa?|Elton John;Phil Collins;Sting;Paul McCartney
Tiikerit|S|Missä maanosassa tiikerit elävät luonnossa?|Aasiassa;Afrikassa;Etelä-Amerikassa;Australiassa||V|Mikä on maailman suurin kissaeläin?|Tiikeri;Leijona;Jaguaari;Puuma
Krokotiilit|S|Mikä krokotiili on?|Matelija;Kala;Nisäkäs;Sammakkoeläin||I|Mistä krokotiilin erottaa alligaattorista?|Hampaat näkyvät suu kiinni;Se on pienempi;Se on keltainen;Sillä on pidempi häntä
Käärmeet|S|Mitä käärme tekee kielellään?|Haistaa;Syö;Juo;Pesee itseään||V|Mikä on maailman pisin käärme?|Verkkopyton;Anakonda;Kuningaskobra;Mustamamba
Sammakot|P|Mikä sammakko on pienenä?|Nuijapää;Toukka;Kotelo;Pentu||V|Mikä on maailman myrkyllisin sammakko?|Kultainen nuolimyrkkysammakko;Rupikonna;Härkäsammakko;Viitasammakko
Pihalinnut|P|Mikä lintu on pieni, sininen ja keltainen?|Sinitiainen;Talitiainen;Varpunen;Peippo||I|Mikä lintu saapuu Suomeen keväällä ensimmäisten joukossa?|Kiuru;Haarapääsky;Käki;Tervapääsky
Muuttolinnut|S|Mikä näistä linnuista ei muuta talveksi etelään?|Talitiainen;Haarapääsky;Kurki;Käki||V|Minkä muotoisessa parvessa kurjet lentävät?|V-muodossa;Ympyrässä;Neliössä;Pystyssä jonossa
Metsälinnut|P|Mikä lintu sanoo kuku?|Käki;Varis;Pöllö;Tikka||I|Mikä iso metsäkanalintu kokoontuu soitimelle keväällä?|Metso;Riekko;Pyy;Peltopyy
Kotkat|S|Mitä kotka syö?|Kaloja ja pieniä eläimiä;Siemeniä;Marjoja;Ruohoa||V|Mikä on Suomen suurin petolintu?|Merikotka;Maakotka;Huuhkaja;Kanahaukka
Papukaijat|P|Mikä lintu osaa matkia puhetta?|Papukaija;Kana;Pingviini;Strutsi|parrot-head;chicken;penguin;ostrich|V|Mikä pieni lemmikkipapukaija tunnetaan myös aaltopapukaijana?|Undulaatti;Ara;Kakadu;Lori
Mehiläispesä|P|Mitä mehiläinen kerää kukista?|Mettä;Siemeniä;Lehtiä;Hiekkaa||V|Miten mehiläinen kertoo muille, missä kukat ovat?|Tanssimalla;Laulamalla;Tuoksulla;Surisemalla
Muurahaiset|S|Mikä on muurahaisten pesän nimi?|Keko;Kolo;Kaivo;Torni||V|Kuinka painavaa taakkaa muurahainen jaksaa kantaa?|Monta kertaa oman painonsa;Puolet omasta painostaan;Vain oman painonsa;Ei mitään
Hämähäkkieläimet|P|Montako jalkaa hämähäkillä on?|8;6;4;10||V|Mikä punkki levittää borrelioosia?|Puutiainen;Pölypunkki;Kirppu;Täi
Etanat|P|Mitä etana jättää jälkeensä?|Limavanan;Jalanjäljet;Höyheniä;Muruja||V|Mikä ranskalainen herkku tehdään etanoista?|Escargot;Paella;Risotto;Moussaka
Delfiinit|S|Mikä delfiini on?|Nisäkäs;Kala;Lintu;Matelija||V|Millä delfiinit löytävät tiensä pimeässä vedessä?|Kaikuluotauksella;Valolla;Viiksillä;Hajuaistilla
Ravut|P|Montako saksea ravulla on?|Kaksi;Yksi;Neljä;Kahdeksan||I|Missä kuussa Suomen rapukausi perinteisesti alkaa?|Heinäkuussa;Toukokuussa;Kesäkuussa;Syyskuussa
Simpukat|S|Mikä simpukka syödään usein ravintolassa?|Sinisimpukka;Jokihelmisimpukka;Liejusimpukka;Hietasimpukka||V|Mikä Suomessa rauhoitettu simpukka voi tehdä helmiä?|Jokihelmisimpukka;Sinisimpukka;Liejusimpukka;Hietasimpukka
Meduusat|S|Mitä meduusalla ei ole?|Aivoja;Lonkeroita;Suuta;Vartaloa||V|Kuinka suuri osa meduusasta on vettä?|Noin 95 %;Noin 50 %;Noin 70 %;Noin 20 %
Koirarodut|P|Mikä koira on pitkä ja matala?|Mäyräkoira;Tanskandoggi;Bernhardinkoira;Husky||V|Mikä on maailman pienin koirarotu?|Chihuahua;Mopsi;Yorkshirenterrieri;Papillon
Kissarodut|S|Montako tuntia kissa nukkuu vuorokaudessa?|12–16;2–4;6–8;20–24||V|Mikä kissarotu on lähes karvaton?|Sfinksi;Persialainen;Maine coon;Norjalainen metsäkissa
Jyrsijät|P|Mikä näistä on jyrsijä?|Orava;Siili;Kissa;Jänis|squirrel;hedgehog;cat;rabbit|V|Mikä on maailman suurin jyrsijä?|Kapybara;Majava;Piikkisika;Rotta
Dinot|S|Mikä dinosaurus tunnetaan pitkästä kaulastaan?|Brontosaurus;T. rex;Triceratops;Stegosaurus||V|Kuka ohjasi Jurassic Parkin?|Steven Spielberg;James Cameron;George Lucas;Ridley Scott
Fossiilit|S|Mitä fossiilista voi päätellä?|Millainen eläin eli kauan sitten;Huomisen sään;Kellonajan;Kiven painon||V|Kuka kirjoitti teoksen Lajien synty?|Charles Darwin;Carl von Linné;Gregor Mendel;Alfred Wallace
Pilvet|P|Mikä pilvi tuo sadetta?|Tumma pilvi;Valkoinen pilvi;Pieni pilvi;Pörröinen pilvi||V|Mitä nopeasti laskeva ilmanpaine yleensä ennustaa?|Huonompaa säätä;Hellettä;Pakkasta;Tyyntä
Tuuli|S|Mitä tuulivoimala tuottaa?|Sähköä;Lämpöä;Vettä;Kaasua||V|Millä asteikolla tuulen voimakkuutta on perinteisesti kuvattu?|Beaufortin;Richterin;Celsiuksen;Kelvinin
Lämpötila|S|Mihin kieli jää kiinni kovalla pakkasella?|Metalliin;Lumipalloon;Villalapaseen;Pipoon||I|Mikä on Suomen kylmin mitattu lämpötila?|−51,5 astetta;−41,5 astetta;−61,5 astetta;−45 astetta
Kuu|S|Miksi Kuu loistaa?|Aurinko valaisee sen;Siellä on valoja;Se palaa;Tähdet valaisevat sen||V|Kuka oli toinen ihminen Kuun pinnalla?|Buzz Aldrin;Michael Collins;Pete Conrad;Jim Lovell
Aurinko|S|Mikä Aurinko on?|Tähti;Planeetta;Kuu;Komeetta||V|Kauanko Auringon valolla kestää tulla Maahan?|Noin 8 minuuttia;Noin 8 sekuntia;Noin 8 tuntia;Noin 8 päivää
Tähdet|S|Mikä tähti näyttää aina pohjoisen suunnan?|Pohjantähti;Iltatähti;Aamutähti;Joulutähti||V|Mikä iltatähdeksi kutsuttu kirkas valo oikeasti on?|Venus;Mars;Sirius;Jupiter
Maapallo|S|Kauanko Maalta kestää kiertää Aurinko?|Vuoden;Päivän;Viikon;Kuukauden||V|Mikä kaasu on ilmakehässä yleisin?|Typpi;Happi;Hiilidioksidi;Argon
Valtameret|S|Minkä makuista merivesi on?|Suolaista;Makeaa;Hapanta;Kitkerää||V|Mikä on maailman suurin valtameri?|Tyynimeri;Atlantti;Intian valtameri;Pohjoinen jäämeri
Joet|S|Mikä joki virtaa Helsingin läpi?|Vantaanjoki;Aurajoki;Kemijoki;Vuoksi||V|Mikä joki virtaa Lontoon halki?|Thames;Seine;Tonava;Rein
Ranska|S|Miten ranskalaiset tervehtivät?|Bonjour;Hola;Hello;Ciao||V|Mikä joki virtaa Pariisin halki?|Seine;Loire;Rein;Rhône
Lontoo|S|Kenen palatsi on Lontoon Buckinghamin palatsi?|Britannian kuninkaan;Ruotsin kuninkaan;Paavin;Norjan kuninkaan||V|Mikä on Lontoon kuuluisan kellotornin suuren kellon nimi?|Big Ben;Tower Bell;London Eye;Westminster
Espanja|S|Mitä tarkoittaa espanjan hola?|Hei;Kiitos;Hyvää yötä;Anteeksi||V|Mikä tanssi on kotoisin Espanjasta?|Flamenco;Tango;Samba;Polkka
Kreikka|S|Missä maassa olympialaiset järjestettiin jo muinoin?|Kreikassa;Italiassa;Egyptissä;Turkissa||V|Mikä on Ateenan kuuluisa kukkulalle rakennettu temppelialue?|Akropolis;Olympos;Delfoi;Knossos
Norja|S|Minkä maan lipussa on punainen pohja ja valkoreunainen sininen risti?|Norjan;Ruotsin;Tanskan;Islannin||V|Mikä laivareitti kulkee Norjan rannikkoa vuonojen ohi?|Hurtigruten;Viking Line;Silja Line;Tallink
Tanska|S|Mikä patsas istuu Kööpenhaminan rannalla?|Pieni merenneito;Vapaudenpatsas;Havis Amanda;Ajattelija||V|Mikä on Kööpenhaminan vanha huvipuisto?|Tivoli;Liseberg;Gröna Lund;Linnanmäki
Islanti|S|Mikä on Islannin kuuluisa kuumana purskahteleva lähde?|Geysir;Etna;Vesuvius;Niagara||V|Mikä tulivuori pysäytti Euroopan lentoliikenteen 2010?|Eyjafjallajökull;Hekla;Katla;Etna
Kiina|S|Mikä näistä on keksitty Kiinassa?|Paperi;Pizza;Sauna;Kantele||V|Mikä eläin on kiinalaisen horoskoopin viimeinen?|Sika;Lohikäärme;Rotta;Tiikeri
Intia|S|Mikä kuuluisa valkoinen rakennus on Intiassa?|Taj Mahal;Eiffel-torni;Big Ben;Colosseum||V|Mikä on Intian pääkaupunki?|New Delhi;Mumbai;Kalkutta;Bangalore
Australia|P|Mikä eläin asuu Australiassa?|Koala;Panda;Jääkarhu;Kirahvi||V|Mikä on Australian pääkaupunki?|Canberra;Sydney;Melbourne;Perth
Afrikka|S|Mikä on maailman nopein maaeläin?|Gepardi;Leijona;Antilooppi;Seepra||V|Mikä on Afrikan korkein vuori?|Kilimanjaro;Kenianvuori;Atlasvuoret;Drakensberg
Brasilia|S|Mikä on Brasilian suosituin urheilulaji?|Jalkapallo;Jääkiekko;Hiihto;Pesäpallo||V|Mikä on Brasilian virallinen kieli?|Portugali;Espanja;Brasilia;Englanti
Meksiko|S|Mikä leveälierinen hattu tunnetaan Meksikosta?|Sombrero;Baskeri;Lippis;Silinteri||V|Ketkä rakensivat pyramideja nykyisen Meksikon alueelle?|Mayat ja atsteekit;Inkat;Roomalaiset;Egyptiläiset
Kanada|S|Minkä puun lehti on Kanadan lipussa?|Vaahteran;Koivun;Kuusen;Tammen||V|Mikä on Kanadan pääkaupunki?|Ottawa;Toronto;Vancouver;Montreal
New York|S|Mikä patsas pitää soihtua New Yorkissa?|Vapaudenpatsas;Havis Amanda;Pieni merenneito;Ajattelija||V|Mikä New Yorkin rakennus oli valmistuessaan 1931 maailman korkein?|Empire State Building;Chrysler Building;World Trade Center;Rockefeller Center
Liput|P|Montako väriä Suomen lipussa on?|2;3;4;1||V|Minkä maan lipussa on keskellä sininen pyörä?|Intian;Pakistanin;Bangladeshin;Sri Lankan
Ilmansuunnat|S|Mistä suunnasta aurinko nousee?|Idästä;Lännestä;Pohjoisesta;Etelästä||V|Missä Lontoon kaupunginosassa nollameridiaani kulkee?|Greenwichissä;Sohossa;Camdenissa;Chelseassa
Huvipuistot|S|Missä kaupungissa Linnanmäki on?|Helsingissä;Tampereella;Oulussa;Turussa||V|Mikä on Suomen toiseksi suurin kaupunki asukasluvultaan?|Espoo;Tampere;Turku;Oulu
Turku|S|Mikä on Suomen vanhin kaupunki?|Turku;Helsinki;Tampere;Oulu||I|Mikä joki virtaa Turun keskustan läpi?|Aurajoki;Vantaanjoki;Kokemäenjoki;Porvoonjoki
Tampere|S|Mikä makkara tunnetaan Tampereelta?|Mustamakkara;Lenkkimakkara;Nakki;Grillimakkara||V|Mikä koski virtaa Tampereen keskustan läpi?|Tammerkoski;Imatrankoski;Merikoski;Kuusinkijoki
Oulu|S|Mitä soitinta soitetaan Oulun MM-kisoissa olemattomana?|Ilmakitaraa;Pianoa;Rumpuja;Viulua||V|Missä kaupungissa on Tietomaa-tiedekeskus?|Oulussa;Kuopiossa;Lahdessa;Porissa
Kuopio|S|Mikä kuopiolainen ruoka on leipä, jonka sisällä on kalaa?|Kalakukko;Karjalanpiirakka;Rössypottu;Leipäjuusto||I|Mikä torni seisoo Kuopiossa mäen päällä?|Puijon torni;Näsinneula;Pyynikin näkötorni;Aulangon näkötorni
Maakuntaruoat|S|Mikä on narskuva juusto, joka syödään usein lakkahillon kanssa?|Leipäjuusto;Emmental;Mozzarella;Fetajuusto||I|Mitä on oululaisessa rössypotussa?|Verileipää ja perunaa;Kalaa ja riisiä;Marjoja ja kermaa;Kaalia ja omenaa
Puurot|P|Mitä Kultakutri söi karhujen talossa lupaa kysymättä?|Puuroa;Pizzaa;Kalakeittoa;Kakkua|bowl-of-rice;pizza-slice;camp-cooking-pot;cake-slice|V|Mikä puuro vatkataan mannasuurimoista ja puolukoista?|Vispipuuro;Riisipuuro;Kaurapuuro;Ohrapuuro
Mansikat|P|Minkä värinen kypsä mansikka on?|Punainen;Sininen;Valkoinen;Musta|#e2483d;#2f6fd0;#f7f3ea;#1c1c22|I|Mitä marjaa poimitaan syksyllä soilta, usein vasta pakkasen jälkeen?|Karpaloa;Mustaherukkaa;Vadelmaa;Karviaista
Sitrushedelmät|S|Mikä pieni oranssi hedelmä kuuluu jouluun?|Mandariini;Persikka;Aprikoosi;Kumkvatti||V|Missä maassa kasvatetaan eniten appelsiineja?|Brasiliassa;Espanjassa;Italiassa;Kreikassa
Kaalit|S|Mikä vihannes näyttää pieneltä puulta?|Parsakaali;Kurkku;Tomaatti;Peruna||I|Mistä kaalista hapankaali perinteisesti tehdään?|Valkokaalista;Kukkakaalista;Ruusukaalista;Lehtikaalista
Juustot|S|Missä juustossa on isoja reikiä?|Emmentalissa;Fetassa;Mozzarellassa;Briessä||V|Mistä maasta parmesaani on kotoisin?|Italiasta;Ranskasta;Kreikasta;Sveitsistä
Kahvi|S|Mistä kahvi keitetään?|Kahvipavuista;Kaakaopavuista;Teelehdistä;Vaniljatangoista||V|Mikä maa tuottaa eniten kahvia?|Brasilia;Kolumbia;Etiopia;Vietnam
Tee|P|Mikä juoma tehdään kuivatuista lehdistä?|Tee;Mehu;Maito;Limsa|teapot;orange-slice;milk-carton;soda-can|V|Mistä maasta vihreä matcha-tee tunnetaan?|Japanista;Intiasta;Kiinasta;Sri Lankasta
Ravintolat|P|Kuka tuo ruoan pöytään ravintolassa?|Tarjoilija;Lentäjä;Postinkantaja;Kapteeni||V|Mikä opas jakaa ravintoloille kuuluisia tähtiä?|Michelin;Nobel;Oscar;Grammy
Leivän kummat|S|Mitä leivänpaahdin tekee, kun leipä on valmis?|Ponnauttaa sen ylös;Syö sen itse;Soittaa mummolle;Voitelee sen||I|Miksi reikäleivässä oli reikä?|Jotta leivät sai ripustettua orteen;Jotta voi valuisi läpi;Jotta leipä olisi halvempi;Jotta hiiri mahtuisi pakoon
Kokkaus|S|Missä pannukakku paistetaan?|Uunissa;Mikrossa;Leivänpaahtimessa;Grillissä||V|Mitä ruokaohjeen al dente tarkoittaa?|Että pastaan jää purutuntumaa;Että ruoka on ylikypsää;Että ruoka on raakaa;Että ruoka uppopaistetaan
Koulukuri|P|Mitä koulureppuun ei kannata laittaa?|Avattua jogurttia;Kynää;Kirjaa;Pipoa||I|Minne tuhma oppilas komennettiin ennen seisomaan?|Nurkkaan;Katolle;Pulpetin alle;Pihan kaivolle
Huono matikka|S|Sinulla on kolme karkkia, ja joku vie niistä kaksi. Mitä jää?|Yksi karkki ja riita;Viisi karkkia;Kaksi karkkia;Kolme karkkia||V|Miksi kolmasosapaunan hampurilaisen kerrotaan floppaavan Amerikassa 1980-luvulla?|Neljäsosaa luultiin isommaksi;Se ei mahtunut suuhun;Se maistui kalalta;Se oli liian halpa
Riidan ratkaisu|P|Mikä voittaa sakset, kun pelataan kiveä, paperia ja saksia?|Kivi;Paperi;Toiset sakset;Kynä|stone-pile;notebook;scissors;pencil|V|Millä kaksi huutokauppajättiä ratkaisi vuonna 2005, kumpi saa myydä miljoonien taulut?|Kivi, paperi, sakset -pelillä;Shakilla;Miekkailulla;Tikanheitolla
Viikonpäivät|S|Mitä päivää Karvinen-kissa inhoaa?|Maanantaita;Lauantaita;Sunnuntaita;Perjantaita||V|Minkä jumalan mukaan englannin torstai, Thursday, on saanut nimensä?|Thorin;Odinin;Zeuksen;Poseidonin
Nimijutut|S|Kuka Frankenstein oikeastaan oli?|Hirviön tekijä;Hirviö itse;Hirviön koira;Hirviön naapuri||I|Kenen mukaan juhannus on saanut nimensä?|Johannes Kastajan;Pyhän Henrikin;Mikkelin;Pyhän Annan
Kansalliskirjailijat|P|Kuka sadun tyttö kulki metsän läpi mummon luo?|Punahilkka;Tuhkimo;Lumikki;Ruusunen||I|Kuka kirjoitti romaanin Rautatie?|Juhani Aho;Aleksis Kivi;Väinö Linna;Joel Lehtonen
Näytelmät|S|Mikä eläin on Mauri Kunnaksen Herra Hakkarainen?|Pukki;Koira;Kissa;Lammas||V|Kuka kirjoitti näytelmän Työmiehen vaimo?|Minna Canth;Maria Jotuni;Hella Wuolijoki;Aino Kallas
Sarjakuvat|S|Kenellä on sininen merimiespaita?|Aku Ankalla;Mikki Hiirellä;Hessu Hopolla;Roope Ankalla||V|Kuka on Asterixin vahva ystävä?|Obelix;Idefix;Getafix;Majestix
Tintti|S|Mikä on Tintin koiran nimi?|Milou;Idefix;Pluto;Ressu||V|Mikä on Tintin ystävän kapteenin nimi?|Haddock;Koukku;Nemo;Ahab
Pikku Kakkonen|P|Mitä Ryhmä Haun koirat tekevät?|Pelastavat muita;Leipovat kakkuja;Soittavat bändissä;Käyvät koulua||V|Mikä on Pipsa Possun pikkuveljen nimi?|Yrjö;Pekka;Tommi;Ville
Animaatiot|P|Mikä on Frozenin lumiukon nimi?|Olaf;Sven;Kristoff;Hans||V|Mikä studio teki Toy Storyn, ensimmäisen tietokoneella animoidun elokuvan?|Pixar;DreamWorks;Studio Ghibli;Warner Bros
Angry Birds|S|Mitä Angry Birdsissä ammutaan ritsalla?|Lintuja;Possuja;Kiviä;Palloja||V|Mikä suomalainen yritys teki Angry Birdsin?|Rovio;Supercell;Remedy;Nokia
Rakennuspelit|S|Mistä Minecraftissa rakennetaan?|Kuutioista;Palloista;Tikuista;Ilmapalloista||V|Minkä suomalaisen yrityksen peli on Clash of Clans?|Supercellin;Rovion;Remedyn;Nokian
Tetris|S|Mitä Tetriksessä pudotellaan?|Palikoita;Palloja;Kolikoita;Kirjaimia||V|Mistä maasta Tetris on alun perin kotoisin?|Neuvostoliitosta;Japanista;Yhdysvalloista;Suomesta
Palapelit|P|Mitkä palapelin palat kannattaa koota ensin?|Reunapalat;Keskipalat;Siniset palat;Pienimmät palat||V|Missä pelissä kirjainpaloista muodostetaan sanoja ruudukolle?|Scrabblessa;Monopolissa;Kimblessä;Afrikan tähdessä
Kimble|S|Mitä Kimblessä painetaan, jotta noppa pomppaa?|Kuplaa;Vipua;Kampea;Pilliä||V|Mikä vanha lautapeli on Kimblen esikuva?|Ludo;Shakki;Mahjong;Go
Monopoli|S|Mitä Monopolissa saa, kun kulkee lähtöruudun ohi?|Rahaa;Talon;Vankilakortin;Uuden nappulan||V|Mihin Monopolissa joutuu kolmannesta tuplasta peräkkäin?|Vankilaan;Lähtöruutuun;Vapaalle pysäköinnille;Pankkiin
Pasianssi|S|Mikä korttipeli pelataan yksin?|Pasianssi;Kasino;Ristiseiska;Musta Maija||V|Montako korttia jokainen saa Uno-pelin alussa?|7;5;10;3
Arvoitukset|P|Mikä menee ylös, mutta ei koskaan alas?|Ikä;Pallo;Hissi;Aurinko|stairs-cake;beach-ball;elevator;sun|V|Mitä enemmän otat, sitä enemmän jätät jälkeesi. Mitä?|Askeleita;Kakkuja;Rahaa;Valokuvia
Sanaleikit|S|Mikä sana on sama takaperin luettuna?|Saippuakauppias;Kissa;Talo;Auto||V|Miksi kutsutaan sanaa, joka tarkoittaa samaa kuin toinen sana?|Synonyymi;Antonyymi;Homonyymi;Palindromi
Englannin sanat|S|Mikä on koira englanniksi?|Dog;Cat;Duck;Frog||V|Mitä englannin pineapple tarkoittaa?|Ananasta;Männynkäpyä;Omenaa;Päärynää
Ruotsin sanat|S|Mikä on kiitos ruotsiksi?|Tack;Hej;Ja;Snälla||I|Mitä ruotsin rolig tarkoittaa?|Hauska;Rauhallinen;Pyöreä;Rullaava
Saksan sanat|S|Mikä luku on saksaksi eins?|1;2;3;10||V|Mitä saksan Gift tarkoittaa?|Myrkkyä;Lahjaa;Kultaa;Juhlaa
Japanin sanat|S|Mikä ruoka on kotoisin Japanista?|Sushi;Pizza;Karjalanpiirakka;Hodari||V|Mitä japanin arigatō tarkoittaa?|Kiitos;Hei;Anteeksi;Hyvää yötä
Merenkulku|S|Mitä majakka näyttää laivoille?|Valoa;Lippuja;Karttoja;Numeroita||V|Mitä merimiesten sana styyrpuuri tarkoittaa?|Oikeaa puolta;Vasenta puolta;Peräpäätä;Keulaa
Raitiovaunut|S|Mikä ratikka on?|Raitiovaunu;Polkupyörä;Laiva;Lentokone||V|Mikä kaupunki sai raitiotien vuonna 2021?|Tampere;Turku;Oulu;Espoo
Sakot|S|Mitä poliisi antaa, kun joku ajaa liian lujaa?|Sakon;Mitalin;Jäätelön;Uuden auton||V|Mistä Nokian johtaja sai vuonna 2002 yli 100 000 euron sakon?|Ylinopeudesta moottoripyörällä;Väärin pysäköinnistä;Soittamisesta elokuvissa;Punaisia päin kävelemisestä
Väärä bussi|P|Mitä huudetaan, kun bussi lähtee ilman sinua?|Odota;Hyvää yötä;Hyvää ruokahalua;Kiitos samoin||I|Mikä oli linja-auton työntekijä, joka myi liput matkustajille?|Rahastaja;Lukkari;Renki;Talonmies
Polttoaine|S|Mistä sähköauto ladataan?|Latauspistokkeesta;Bensapumpusta;Vesiletkusta;Kaasupullosta||V|Kenen mukaan dieselmoottori on nimetty?|Rudolf Dieselin;Karl Benzin;Gottlieb Daimlerin;Henry Fordin
Talot|P|Mikä on lumesta tehty talo?|Iglu;Mökki;Linna;Teltta|igloo;wood-cabin;castle;camping-tent|V|Mikä on maailman korkein rakennus?|Burj Khalifa;Empire State Building;Eiffel-torni;Shanghai Tower
Sillat|S|Mikä silta nostetaan auki laivojen tieltä?|Läppäsilta;Riippusilta;Kaarisilta;Holvisilta||V|Minkä värinen Golden Gate -silta on?|Punaoranssi;Valkoinen;Harmaa;Sininen
Museot|S|Missä museossa voi nähdä dinosauruksen luurangon?|Luonnontieteellisessä museossa;Taidemuseossa;Automuseossa;Postimuseossa||V|Missä museossa Mona Lisa on?|Louvressa;Ermitaasissa;Pradossa;British Museumissa
Maalarit|S|Mihin taiteilija sekoittaa värit?|Palettiin;Ämpäriin;Kuppiin;Kehykseen||V|Kuka maalasi Huudon?|Edvard Munch;Vincent van Gogh;Salvador Dalí;Gustav Klimt
Suomalainen taide|S|Mikä Ateneum on?|Taidemuseo;Uimahalli;Kirjasto;Eläintarha||I|Kuka maalasi Haavoittuneen enkelin?|Hugo Simberg;Akseli Gallen-Kallela;Albert Edelfelt;Helene Schjerfbeck
Sampo|S|Mikä Sampo on Kalevalassa?|Taikamylly;Laiva;Hevonen;Miekka||I|Kuka maalasi Sammon puolustuksen?|Akseli Gallen-Kallela;Hugo Simberg;Pekka Halonen;Eero Järnefelt
Valokuvat|S|Mitä kameran salama tekee?|Valaisee kuvattavan;Kuivaa kuvan;Soittaa äänen;Mittaa lämmön||V|Millä nimellä tunnetaan kamera, josta kuva tulee heti paperilla ulos?|Polaroid;Walkman;Gramofoni;Super 8
Oscarit|S|Mikä palkinto annetaan parhaille elokuville?|Oscar;Nobel;Finlandia;Pulitzer||V|Kenen elokuva Mies vailla menneisyyttä oli Oscar-ehdokkaana?|Aki Kaurismäen;Renny Harlinin;Aku Louhimiehen;Klaus Härön
Teatteri|S|Mikä esirippu on?|Verho näyttämön edessä;Lavan valo;Lipunmyyntikoju;Puvustamo||I|Kuka kirjoitti näytelmän Nummisuutarit?|Aleksis Kivi;Minna Canth;Maria Jotuni;Juhani Aho
Sirkus|P|Kuka sirkuksessa naurattaa ihmisiä?|Klovni;Leijona;Lipunmyyjä;Hevonen|clown;lion;ticket;horse-head|V|Mikä on sirkuksen pyöreä esiintymisareena?|Maneesi;Telttakatto;Lippukassa;Eläintalli
Taikurit|S|Minkä eläimen taikuri vetää usein hatusta?|Kanin;Hiiren;Kissan;Koiran||I|Kuka oli kuuluisa kahleista vapautuva taikuri?|Harry Houdini;David Copperfield;Merlin;Robert-Houdin
Rantavaatteet|S|Mitä iholle laitetaan auringolta suojaksi?|Aurinkorasvaa;Kosteusvoidetta;Hammastahnaa;Hiustenhoitoainetta||V|Minkä kaupungin mukaan denim-kangas on nimetty?|Nîmesin;Genovan;Dublinin;Denverin
Materiaalit|S|Mistä lasi tehdään?|Hiekasta;Jäästä;Muovista;Suolasta||V|Mikä eläin tuottaa silkkiä?|Silkkiperhosen toukka;Hämähäkki;Lammas;Kameli
Metsätyöt|S|Mikä kone kaataa ja karsii puita metsässä?|Harvesteri;Kaivinkone;Puskutraktori;Leikkuupuimuri||I|Millä tukkilainen ohjasi tukkeja vedessä?|Keksillä;Kangella;Kuokalla;Kirveellä
Mökkeily|P|Mitä mökillä tehdään usein kesällä?|Uidaan ja saunotaan;Hiihdetään;Lasketaan pulkalla;Luistellaan||V|Montako kesämökkiä Suomessa suunnilleen on?|Puoli miljoonaa;50 000;5 miljoonaa;5 000
Kesäpäivät|P|Mitä syödään kesällä viilentäväksi herkuksi?|Jäätelöä;Kuumaa keittoa;Glögiä;Puuroa|ice-cream-cone;camp-cooking-pot;coffee-mug;bowl-of-rice|V|Kuinka pitkään yötön yö kestää Utsjoella?|Yli kaksi kuukautta;Viikon;Kaksi päivää;Puoli vuotta
Syksy|S|Miksi lehdet putoavat syksyllä?|Puut valmistautuvat talveen;Linnut syövät ne;Ne sulavat;Tuuli on liian kova||V|Mitkä aineet antavat syksyn lehdille keltaisen värin?|Karotenoidit;Lehtivihreä;Hemoglobiini;Melaniini
Kevät|S|Mikä keltainen kukka nousee keväällä ensimmäisten joukossa?|Leskenlehti;Voikukka;Kielo;Päivänkakkara||I|Missä kuussa on kevätpäiväntasaus?|Maaliskuussa;Huhtikuussa;Toukokuussa;Helmikuussa
Talviurheilu|P|Mikä talviurheilulaji tehdään jäällä?|Luistelu;Hiihto;Mäkihyppy;Laskettelu||V|Missä kaupungissa pidettiin talviolympialaiset 1952?|Oslossa;Helsingissä;Tukholmassa;Lahdessa
Lumiukot|P|Mikä lumiukolle laitetaan usein nenäksi?|Porkkana;Banaani;Peruna;Lusikka|carrot;banana;potato;spoon|V|Kuka kirjoitti sadun Lumikuningatar?|H. C. Andersen;Grimmin veljekset;Charles Perrault;Astrid Lindgren
Pakkanen|S|Mikä paleltuu pakkasella helpoimmin?|Nenä ja korvat;Vatsa;Selkä;Polvet||V|Mikä on pakkasen ja tuulen yhteisvaikutuksen nimi?|Tuulen hyytävyys;Pakkaskerroin;Kylmäindeksi;Viima-aste
Hiihtolajit|S|Kumpi on vanhempi hiihtotapa?|Perinteinen;Vapaa||V|Kuka voitti miesten 15 km perinteisen hiihdon olympiakultaa 2022?|Iivo Niskanen;Ristomatti Hakola;Joni Mäki;Perttu Hyvärinen
Nyrkkeily|S|Missä nyrkkeillään?|Kehässä;Kaukalossa;Altaassa;Radalla||I|Kuka sanoi: Leijailen kuin perhonen, pistän kuin mehiläinen?|Muhammad Ali;Mike Tyson;George Foreman;Joe Frazier
Tennis|S|Minkä värinen tennispallo yleensä on?|Keltainen;Valkoinen;Punainen;Sininen|#f2c230;#f7f3ea;#e2483d;#2f6fd0|V|Mikä on maailman vanhin tennisturnaus?|Wimbledon;US Open;Roland Garros;Australian Open
Golf|S|Mihin golfpallo pitää saada?|Reikään;Verkkoon;Koriin;Taskuun||V|Miksi golfissa kutsutaan yhden lyönnin alle parin tulosta?|Birdie;Eagle;Bogey;Albatross
Kuntoilu|S|Kuka näistä makaa mieluiten koko päivän?|Laiskiainen;Muurahainen;Mehiläinen;Gepardi||V|Mistä 10 000 askeleen päivätavoite alun perin tuli?|Japanilaisen askelmittarin nimestä;Lääkärien tutkimuksesta;Rooman armeijasta;Olympiakomitealta
Ratsastus|S|Mikä laitetaan hevosen selkään ratsastusta varten?|Satula;Loimi;Riimu;Kuolaimet||V|Missä ratsastuksen olympialajissa hevonen tekee tarkkoja liikesarjoja?|Kouluratsastuksessa;Esteratsastuksessa;Kenttäratsastuksessa;Raviurheilussa
Ravit|S|Mitä ravihevonen vetää perässään?|Sulkyä;Rekeä;Vaunuja;Auraa||I|Mitä ravikielessä tarkoittaa laukka?|Askellajin rikkomista;Voittoa;Lähtöä;Maalia
Purjehdus|S|Mikä vie purjevenettä eteenpäin?|Tuuli;Moottori;Airot;Virta||V|Mikä kuuluisa purjehduskilpailu kantaa pokaalin nimeä?|America's Cup;Stanley Cup;Davis Cup;Ryder Cup
Piilosta|P|Mitä etsijä huutaa piilosilla laskettuaan?|Valmis tai en, täältä tullaan;Hyvää yötä;Kaikki kotiin;Seis||I|Mitä kirkonrotassa tehdään?|Piiloudutaan ja juostaan pesälle;Hypitään narua;Heitetään palloa;Lauletaan piirissä
Pehmolelut|P|Mistä nalle on tehty?|Kankaasta ja täytteestä;Puusta;Muovista;Metallista||V|Kenen mukaan teddykarhu sai nimensä?|Yhdysvaltain presidentin;Englannin kuninkaan;Kirjailijan;Lelutehtailijan
Robotit|S|Mikä robotti siivoaa lattioita?|Robotti-imuri;Robottiruohonleikkuri;Tehdasrobotti;Leikkirobotti||V|Mistä kielestä sana robotti on peräisin?|Tšekistä;Venäjästä;Japanista;Englannista
Keksijät|S|Kuka tunnetaan hehkulampun kehittäjänä?|Thomas Edison;Albert Einstein;Isaac Newton;Leonardo da Vinci||V|Kuka kehitti World Wide Webin?|Tim Berners-Lee;Bill Gates;Steve Jobs;Linus Torvalds
Salasanat|S|Kenelle salasanan voi kertoa?|Omalle vanhemmalle;Pelikaverille netissä;Koko luokalle;Papukaijalle||V|Mikä salasana on ollut vuodesta toiseen maailman käytetyimpiä?|123456;Banaani;Sesam aukene;James007
Tv-illat|S|Mitä televisiossa tapahtuu aina juuri, kun on jännintä?|Tulee mainos;Kuva kääntyy;Kaikki nukahtavat;Ääni muuttuu ruotsiksi||I|Mitä televisiossa näkyi ennen, kun ohjelmat olivat loppuneet?|Testikuva;Takkatuli;Mainoksia;Akvaario
Kolikot|S|Montako senttiä on yhdessä eurossa?|100;10;50;1000||V|Mihin asti markoilla sai maksaa kaupassa?|Helmikuun 2002 loppuun;Vuoden 2001 loppuun;Kesään 2002;Vuoden 2003 loppuun
Pankkirosvot|S|Mitä pankkirosvo vetää päähänsä elokuvassa?|Sukan;Kakun;Ämpärin;Kukkaseppeleen||V|Millä eräs pankkirosvo luuli vuonna 1995 muuttuvansa näkymättömäksi kameroille?|Sitruunamehulla;Jauhoilla;Hajuvedellä;Hammastahnalla
Kaupat|P|Mitä kaupan kassa sanoo, kun ostos viedään sen ohi?|Piip;Muu;Hau;Pum||I|Mitä maitokaupasta haettiin omaan kannuun?|Maitoa irtotavarana;Kahvia;Jauhoja;Siirappia
Torit|S|Mitä torilta ostetaan kesällä?|Mansikoita ja herneitä;Joulukuusia;Suksia;Pipareita||V|Mikä vanha halli on Helsingin Kauppatorin laidalla?|Vanha kauppahalli;Hakaniemen halli;Kaapelitehdas;Kampin keskus
Kummat työt|S|Kuka menee töihin iso punainen nenä naamassa?|Klovni;Lentäjä;Hammaslääkäri;Kalastaja||V|Kenet Japanissa voi oikeasti vuokrata omiin häihin?|Näyttelijän esittämään sukulaista;Ninjan vartioimaan kakkua;Kummituksen puhumaan;Karhun kantamaan sormukset
Lääkärin luona|S|Mitä kaverit kirjoittavat kipsiin?|Nimensä;Kauppalistan;Läksynsä;Osoitteensa||V|Mistä maailman ensimmäinen stetoskooppi tehtiin vuonna 1816?|Paperirullasta;Lehmän sarvesta;Viulusta;Kumisaappaasta
Kuninkaat|S|Mikä Suomen naapurimaa on kuningaskunta?|Ruotsi;Viro;Venäjä;Latvia||V|Kuka on Ruotsin kuningas?|Kaarle XVI Kustaa;Kustaa V;Kaarle XII;Olavi V
Itsenäisyys|S|Minkä ikäinen Suomi täytti vuonna 2017?|100;50;200;75||I|Kuka johti senaattia, joka antoi itsenäisyysjulistuksen 1917?|P. E. Svinhufvud;K. J. Ståhlberg;C. G. E. Mannerheim;J. K. Paasikivi
Raketit|P|Mistä raketti lähtee avaruuteen?|Laukaisualustalta;Lentokentältä;Satamasta;Rautatieasemalta|rocket;airplane;harbor-dock;subway-train|V|Mikä on Euroopan avaruusjärjestön lyhenne?|ESA;NASA;EAS;EUA
Kemia|S|Mitä vedelle tapahtuu, kun se kiehuu?|Se muuttuu höyryksi;Se jäätyy;Se muuttuu suolaksi;Se värjäytyy||V|Mikä on kullan kemiallinen merkki?|Au;Ag;Go;Kl
Fysiikka|S|Kumpi putoaa ilmassa nopeammin, höyhen vai kivi?|Kivi;Höyhen;Yhtä nopeasti||V|Mikä on putoamiskiihtyvyys maan pinnalla suunnilleen?|9,8 m/s²;1 m/s²;98 m/s²;0,5 m/s²
Kasvit|S|Mitä kasvit tuottavat ilmaan?|Happea;Hiilidioksidia;Typpeä;Savua||V|Mikä on kasvien yhteyttämisen tieteellinen nimi?|Fotosynteesi;Osmoosi;Mitoosi;Fermentaatio
Luut|S|Mikä suojaa aivoja?|Kallo;Polvi;Kylkiluut;Selkäranka||V|Mikä on ihmisen pisin luu?|Reisiluu;Sääriluu;Olkaluu;Solisluu
Aistit|P|Millä kissa tunnustelee pimeässä?|Viiksillä;Hännällä;Tassuilla;Korvilla||V|Mikä elin vastaa tasapainosta?|Sisäkorva;Silmä;Iho;Kieli
Vitamiinit|S|Mistä saa paljon C-vitamiinia?|Appelsiineista;Leivästä;Riisistä;Juustosta||V|Minkä vitamiinin puute aiheutti merimiehille keripukkia?|C-vitamiinin;A-vitamiinin;D-vitamiinin;K-vitamiinin
Pimeässä|P|Kuka näkee parhaiten pimeässä?|Pöllö;Kana;Possu;Lehmä|owl;chicken;pig;cow|V|Minkä eläimen silmistä keksittiin idea tien heijastimiin?|Kissan;Pöllön;Ketun;Lepakon
Kodit|P|Kuka asuu keossa?|Muurahainen;Lehmä;Kala;Hevonen|ant;cow;double-fish;horse-head|I|Mikä porstua oli?|Eteinen;Ullakko;Kellari;Aitta
Huonekalut|P|Mitä sohvatyynyjen välistä löytyy?|Muruja ja kolikoita;Krokotiili;Lumiukko;Lentokone|coins;croc-jaws;snowman;airplane|V|Miksi Ikean perustaja antoi huonekaluille nimiä eikä numeroita?|Hänellä oli lukihäiriö;Numerot loppuivat;Kuningas käski;Hän hävisi vedon
Muotoilu|S|Mistä Iittalan Toikan linnut on tehty?|Lasista;Puusta;Posliinista;Paperista||V|Kuka suunnitteli Pallotuolin?|Eero Aarnio;Alvar Aalto;Ilmari Tapiovaara;Yrjö Kukkapuro
Kansallislaulu|S|Mikä laulu on Suomen kansallislaulu?|Maamme;Finlandia;Suvivirsi;Karjalan kunnailla||V|Kuka sävelsi Maamme-laulun?|Fredrik Pacius;Jean Sibelius;Oskar Merikanto;Toivo Kuula
Urut|S|Mikä on kirkon suurin soitin?|Urut;Piano;Kitara;Rumpu||I|Mitä kanttori tekee kirkossa?|Johtaa laulua ja soittaa urkuja;Saarnaa;Kastaa lapsia;Myy kynttilöitä
Hiphop|S|Mitä DJ tekee juhlissa?|Soittaa levyjä;Laulaa;Soittaa rumpuja;Tanssii lavalla||V|Mistä kaupungista hiphop on lähtöisin?|New Yorkista;Lontoosta;Pariisista;Helsingistä
Klassinen musiikki|S|Mitä soittimia sinfoniaorkesterissa on eniten?|Viuluja;Kitaroita;Pianoja;Harppuja||V|Kuka sävelsi Kuutamosonaatin?|Ludwig van Beethoven;Wolfgang Amadeus Mozart;Johann Sebastian Bach;Frédéric Chopin
Ooppera|S|Mikä on naislaulajan korkein äänialue?|Sopraano;Altto;Tenori;Basso||I|Kuka sävelsi oopperan Taikahuilu?|Wolfgang Amadeus Mozart;Giuseppe Verdi;Richard Wagner;Giacomo Puccini
Tanssit|S|Mikä parin kanssa tanssittava tanssi on Suomessa hyvin rakastettu?|Tango;Breikki;Hip hop;Baletti||I|Missä kaupungissa Tangomarkkinat järjestetään?|Seinäjoella;Kotkassa;Porissa;Kuopiossa
Puhallinsoittimet|S|Mitä huiluun tehdään soitettaessa?|Puhalletaan;Lyödään;Näppäillään;Vedetään jousella||V|Mikä metallinen soitin luetaan puupuhaltimiin?|Saksofoni;Trumpetti;Tuuba;Pasuuna
Rummut|P|Mikä näistä on lyömäsoitin?|Rumpu;Viulu;Huilu;Kitara|drum;violin;flute;guitar|V|Mikä afrikkalainen rumpu soitetaan käsin?|Djembe;Timpani;Virvelirumpu;Bassorumpu
Suomirock|S|Mikä soitin on kitaraa matalaääninen?|Bassokitara;Ukulele;Viulu;Huilu||V|Kuka on Eppu Normaalin laulaja?|Martti Syrjä;Ismo Alanko;Jussi Hakulinen;J. Karjalainen
Karaoke|S|Mistä maasta karaoke on kotoisin?|Japanista;Suomesta;Amerikasta;Italiasta||V|Mikä oli Elvis Presleyn kodin nimi?|Graceland;Neverland;Memphis;Hollywood
Lastenlaulut|P|Mikä laulu kertoo hämähäkistä, joka kiipesi ylös?|Hämä-hämähäkki;Ukko Nooa;Jänis istui maassa;Lennä, lennä leppäkerttu||I|Mistä maasta Ukko Nooan sävelmä on alun perin kotoisin?|Ranskasta;Suomesta;Saksasta;Venäjältä
Kotityöt|P|Kuka katoaa, kun joku sanoo: nyt siivotaan?|Lapset;Imuri;Lattia;Katto||I|Mitä matoille tehtiin pihan telineellä?|Hakattiin pölyt pois;Paistettiin pannulla;Kuivattiin savussa;Leikattiin tilkuiksi
Tiskaus|S|Mitä tapahtuu, jos tiskikoneeseen laittaa käsitiskiainetta?|Keittiö täyttyy vaahdosta;Lautaset sulavat;Kone alkaa laulaa;Vesi jäätyy||V|Miksi rouva Cochrane kyllästyi 1880-luvulla ja keksi tiskikoneen?|Palvelijat kolhivat hänen astioitaan;Hänen miehensä lauloi tiskatessaan;Vesi maksoi liikaa;Kissa nuoli lautaset
Koirien temput|P|Mitä koira tekee, kun se on iloinen?|Heiluttaa häntää;Murisee;Pörhistää karvansa;Piiloutuu||V|Mikä koira lensi avaruuteen vuonna 1957?|Laika;Belka;Strelka;Lassie
Leppäkertut|P|Montako pistettä seitsenpistepirkolla on?|7;3;10;12||V|Mitä leppäkertut syövät mielellään?|Kirvoja;Lehtiä;Hunajaa;Hyttysiä
Hyttyset|S|Milloin hyttysiä on eniten?|Kesäiltaisin;Talviaamuina;Syksyllä;Keväällä||V|Kumpi hyttynen pistää?|Naaras;Koiras
Pilkki|S|Mikä kala nappaa pilkkiin useimmin?|Ahven;Silakka;Lohi;Ankerias||I|Mikä on pilkkijän punamato?|Surviaissääsken toukka;Jauhomato;Kastemato;Perhosentoukka
Veneily|S|Millä soutuvenettä liikutetaan?|Airoilla;Purjeilla;Potkurilla;Melalla||V|Mitä merellä tarkoittaa nopeusyksikkö solmu?|Meripeninkulmaa tunnissa;Kilometriä tunnissa;Metriä sekunnissa;Mailia minuutissa
Kirjeystävät|S|Mitä kirjekuoreen liimataan ennen postitusta?|Postimerkki;Leima;Tarra;Kuitti||I|Mikä oli sähkösanoman eli sähkeen tunnetuin piirre?|Lyhyet viestit, maksu sanoittain;Värikuvat;Tuoksuvat kirjeet;Äänitallenteet
Hymyt|P|Mikä saa useimmat nauramaan?|Kutittaminen;Nukkuminen;Syöminen;Lukeminen||V|Kuka piirsi keltaisen hymynaaman vuonna 1963?|Harvey Ball;Walt Disney;Andy Warhol;Charles Schulz
Janoiset kasvit|P|Mitä kukalle käy, jos sitä ei kastella ikinä?|Se nuupahtaa;Se karkaa;Se huutaa apua;Siitä tulee kissa||V|Mitä tutkijat huomasivat janoisten tomaattien tekevän vuonna 2023?|Naksuvan;Kuorsaavan;Hohtavan;Pomppivan
Kaivot|S|Mikä kaivo on?|Maahan kaivettu vesireikä;Lampi;Joki;Uima-allas||I|Mikä oli kaivovintti?|Pitkä vipu kaivoveden nostamiseen;Kaivon kansi;Vesiputki;Kaivon kattila
Maitohampaat|P|Montako maitohammasta lapsella on?|20;10;32;50||V|Mikä on hampaan kovin aine?|Kiille;Hammasluu;Juurisementti;Ien
Peilit|S|Mikä peilikuvassa on toisin päin?|Oikea ja vasen;Ylä ja ala;Värit;Ei mikään||V|Mikä on Versaillesin linnan kuuluisa sali?|Peilisali;Kristallisali;Lasisali;Valosali
Tikkarit|P|Mikä karkki on musta?|Lakritsi;Mansikkakarkki;Sitruunakarkki;Valkosuklaa|#1c1c1f;#d33a2c;#f2c200;#f3ead0|V|Mikä suomalainen makeinen tunnetaan nimellä Pantteri?|Salmiakki;Suklaa;Purukumi;Karamelli
Pullat|S|Mikä mauste on tavallisessa pullataikinassa?|Kardemumma;Inkivääri;Kurkuma;Oregano||V|Mitä laskiaispullan täytteenä oli alun perin?|Mantelimassaa;Hilloa;Suklaata;Vaniljakreemiä
Munkit|P|Minkä muotoinen rinkelimunkki on?|Rengas;Neliö;Kolmio;Tähti|ring;square;pool-triangle;round-star|V|Mitä vappuna syödään munkkien lisäksi?|Tippaleipiä;Pipareita;Mämmiä;Runebergintorttuja
Kalaruoat|S|Mikä kala on punainen ja syödään usein sushissa?|Lohi;Hauki;Ahven;Kampela||I|Mistä kalasta lipeäkala perinteisesti tehdään?|Turskasta;Silakasta;Hauesta;Lohesta
Retkiruoka|P|Mitä vaahtokarkille tapahtuu nuotiolla?|Se pehmenee ja ruskistuu;Se jäätyy;Se kutistuu kiveksi;Se muuttuu siniseksi||V|Mikä on nuotiolla tehty herkku vaahtokarkista, keksistä ja suklaasta?|S'mores;Brownie;Cookie;Muffinssi
Lumilinnat|S|Missä kaupungissa rakennetaan joka talvi lumilinna meren rannalle?|Kemissä;Turussa;Porissa;Lahdessa||V|Mikä maa tunnetaan Jäähotellistaan Jukkasjärvellä?|Ruotsi;Norja;Kanada;Islanti
*Joulupukin posti|P|Kuka auttaa Joulupukkia paketoinnissa?|Tontut;Peikot;Keijut;Menninkäiset|elf-helmet;troll;fairy;bad-gnome|V|Mikä on Joulupukin postitoimisto Rovaniemellä?|Joulupukin Pääposti;Pohjoisnavan posti;Tonttuposti;Lapin posti
*Joulupuuro|P|Mitä joulupuuron joukosta voi löytyä?|Manteli;Rusina;Pähkinä;Kirsikka|almond;grapes;peanut;cherry|I|Mitä mantelin löytäjälle perinteisesti luvataan?|Onnea tulevaan vuoteen;Rahaa;Uusi lahja heti;Lisää puuroa
*Joulun eläimet|P|Kuka vetää Joulupukin rekeä?|Porot;Hevoset;Koirat;Hirvet||V|Mikä oljista tehty eläin on vanha joulukoriste?|Olkipukki;Kultapossu;Riikinkukko;Hevonen
*Joulupöytä|S|Mikä joulupöydän ruoka on punainen?|Rosolli;Lanttulaatikko;Perunalaatikko;Riisipuuro||I|Mitä joulukinkun pintaan perinteisesti laitetaan?|Sinappia ja korppujauhoja;Hilloa;Kermaa;Suolaa
*Pikkujoulut|S|Milloin pikkujouluja vietetään?|Ennen joulua;Juhannuksena;Pääsiäisenä;Vappuna||V|Mistä kielestä sana glögi tulee?|Ruotsista;Saksasta;Venäjästä;Englannista
*Jouluyö|P|Mitä jouluyönä lauletaan kirkossa?|Joululauluja;Vappulauluja;Kesälauluja;Juhannuslauluja||V|Mistä maasta joululaulu Jouluyö, juhlayö on kotoisin?|Itävallasta;Ruotsista;Suomesta;Italiasta
Mursut|S|Mitä mursulla on suussa pitkänä?|Syöksyhampaat;Viikset;Sarvet;Piikit||V|Mihin mursu käyttää syöksyhampaitaan?|Jäälle nousemiseen;Pureskeluun;Uimiseen;Kalastukseen
Norpat|S|Mikä hylje asuu Saimaassa?|Saimaannorppa;Mursu;Merileijona;Delfiini||V|Montako saimaannorppaa on nykyään suunnilleen?|Noin 500;Noin 50;Noin 5 000;Noin 50 000
Vuohet|P|Mikä vuohella on leuan alla?|Parta;Sarvi;Harja;Kärsä|beard;bull-horns;comb;elephant-head|V|Mistä maidosta feta perinteisesti tehdään?|Lampaan- ja vuohenmaidosta;Lehmänmaidosta;Kamelinmaidosta;Soijamaidosta
Hanhet|S|Mikä lintu on hanhen sukulainen?|Joutsen;Varis;Pöllö;Tikka||I|Kuka kirjoitti kirjan pojasta, joka matkusti hanhen selässä Ruotsin halki?|Selma Lagerlöf;Astrid Lindgren;H. C. Andersen;Zachris Topelius
Joutsenet|P|Minkä värinen laulujoutsen on?|Valkoinen;Punainen;Sininen;Oranssi|#f7f3ea;#e2483d;#2f6fd0;#f08a24|V|Kuka sävelsi baletin Joutsenlampi?|Pjotr Tšaikovski;Wolfgang Amadeus Mozart;Jean Sibelius;Frédéric Chopin
Majakat|S|Miksi majakka on korkea?|Valo näkyy kauas;Se on kaunis;Linnut tarvitsevat sitä;Se kestää tuulta||V|Mikä majakka oli yksi antiikin seitsemästä ihmeestä?|Aleksandrian majakka;Rhodoksen majakka;Ateenan majakka;Rooman majakka
Maailman ihmeet|S|Mikä kuuluisa nähtävyys on Egyptissä?|Pyramidit;Eiffel-torni;Colosseum;Taj Mahal||V|Mikä antiikin seitsemästä ihmeestä on yhä pystyssä?|Gizan suuri pyramidi;Rhodoksen kolossi;Babylonin riippuvat puutarhat;Aleksandrian majakka
Kaivokset|S|Mitä Lapin joista on huuhdottu?|Kultaa;Hopeaa;Timantteja;Öljyä||V|Mitä Kittilän kaivoksesta louhitaan?|Kultaa;Timantteja;Hiiltä;Suolaa
Jalokivet|S|Minkä värinen rubiini on?|Punainen;Sininen;Vihreä;Keltainen|#e2483d;#2f6fd0;#43a860;#f2c230|V|Mikä jalokivi on violettia kvartsia?|Ametisti;Topaasi;Akvamariini;Granaatti
Kivet|S|Mistä kivestä tehdään kiukaita ja takkoja?|Vuolukivestä;Marmorista;Liidusta;Hohkakivestä||V|Mikä on Suomen kansalliskivi?|Graniitti;Marmori;Liuskekivi;Vuolukivi
Mars|S|Minkä värinen Mars on?|Punainen;Sininen;Vihreä;Valkoinen|#e2483d;#2f6fd0;#43a860;#f7f3ea|V|Mikä mönkijä laskeutui Marsiin 2021 pieni helikopteri mukanaan?|Perseverance;Curiosity;Spirit;Opportunity
Lentäjät|S|Mitkä pitävät lentokoneen ilmassa?|Siivet;Pyörät;Ikkunat;Penkit||V|Kuka lensi ensimmäisenä yksin Atlantin yli vuonna 1927?|Charles Lindbergh;Amelia Earhart;Wrightin veljekset;Louis Blériot
Sukellus|S|Mitä sukeltaja laittaa jalkoihinsa?|Räpylät;Saappaat;Sukset;Luistimet||V|Kuka ranskalainen teki laitesukelluksen tunnetuksi?|Jacques Cousteau;Jules Verne;Louis Pasteur;Gustave Eiffel
Arktis|S|Mikä eläin asuu pohjoisnavan jäillä?|Jääkarhu;Pingviini;Lumileopardi;Panda||V|Kuinka paksu merijää pohjoisnavalla yleensä on?|Muutaman metrin;Kilometrin;Muutaman sentin;Sata metriä
Tunturit|S|Mikä tunturi on Kilpisjärven vieressä?|Saana;Ylläs;Levi;Ruka||V|Mikä on Pohjoismaiden korkein vuori?|Galdhøpiggen;Kebnekaise;Halti;Snøhetta
Laskettelu|S|Miksi kutsutaan rinteessä laskijaa, jolla on yksi leveä lauta?|Lumilautailija;Pujottelija;Pulkkailija;Telemarkkaaja||V|Missä kunnassa Ylläs on?|Kolarissa;Kittilässä;Kuusamossa;Pelkosenniemellä
Kirjat|P|Mitä kirjalle ei saa tehdä?|Syödä sitä;Lukea sitä;Katsoa sen kuvia;Lainata sitä||V|Kuka kehitti kirjapainotaidon Euroopassa?|Johannes Gutenberg;Martin Luther;Leonardo da Vinci;Galileo Galilei
Seikkailukirjat|S|Ketkä seikkailevat Narniassa?|Neljä sisarusta;Peppi ja apina;Muumipeikko;Tatu ja Patu||V|Kuka kirjoitti Robinson Crusoen?|Daniel Defoe;Jonathan Swift;Robert Louis Stevenson;Mark Twain
Aarresaari|S|Mitä aarrekartassa merkitään ristillä?|Aarretta;Kotia;Kauppaa;Koulua||V|Kuka kirjoitti Aarresaaren?|Robert Louis Stevenson;Daniel Defoe;Jules Verne;Charles Dickens
Jules Verne|S|Millä kapteeni Nemo seikkaili?|Sukellusveneellä;Ilmalaivalla;Junalla;Kuumailmapallolla||V|Mikä oli kapteeni Nemon sukellusveneen nimi?|Nautilus;Titanic;Argo;Endurance
Robin Hood|S|Millä Robin Hood ampuu?|Jousella;Vesipyssyllä;Ritsalla;Pallolla||V|Missä metsässä Robin Hood asui?|Sherwoodin;Nuuksion;Schwarzwaldin;Ardennien
Kameleontit|S|Mitä kameleontti osaa?|Vaihtaa väriä;Juosta veden päällä;Liitää;Puhua||V|Millä kameleontti nappaa saaliinsa?|Kielellään;Hännällään;Etujaloillaan;Sarvellaan
Virtahevot|S|Mikä virtahevolla on valtava?|Suu;Häntä;Korvat;Kaula||V|Mikä eläin on virtahevon lähin elävä sukulainen?|Valas;Sika;Norsu;Sarvikuono
Sarvikuonot|P|Montako sarvea sarvikuonolla voi olla?|Yksi tai kaksi;Kymmenen;Ei yhtään;Kuusi||V|Mistä aineesta sarvikuonon sarvi on?|Keratiinista;Luusta;Norsunluusta;Kalkkikivestä
Koalat|S|Mitä koala syö?|Eukalyptuksen lehtiä;Bambua;Hedelmiä;Hyönteisiä||V|Kuinka monta tuntia koala nukkuu vuorokaudessa?|Jopa 20;Noin 8;Noin 12;Noin 2
Tikat|P|Miksi tikka hakkaa puuta?|Se etsii ötököitä;Se leikkii;Se laulaa;Se rakentaa siltaa|scarab-beetle;beach-ball;musical-notes;claw-hammer|I|Mikä on Suomen suurin tikka?|Palokärki;Käpytikka;Pikkutikka;Valkoselkätikka
Lohet|S|Minkä värinen lohen liha on?|Oranssinpunainen;Valkoinen;Vihreä;Harmaa||V|Mikä kuuluisa lohijoki virtaa Suomen ja Norjan rajalla?|Tenojoki;Kemijoki;Vuoksi;Oulujoki
Kärpäset|P|Montako siipeä kärpäsellä on?|2;4;6;8||V|Mikä hyönteinen levittää malariaa?|Hyttynen;Kärpänen;Mehiläinen;Muurahainen
Strutsit|S|Osaako strutsi lentää?|Ei osaa;Osaa||V|Kuinka nopeasti strutsi juoksee parhaimmillaan?|Noin 70 km/h;Noin 20 km/h;Noin 120 km/h;Noin 40 km/h
Männyt|P|Kuka pudottelee käpyjä puusta päähäsi?|Orava;Hauki;Lehmä;Etana|squirrel;double-fish;cow;snail|V|Kuinka vanhaksi mänty voi Suomessa elää?|Yli 700-vuotiaaksi;50-vuotiaaksi;100-vuotiaaksi;20-vuotiaaksi
Kaktukset|S|Mitä kaktuksella on lehtien sijaan?|Piikit;Kukat;Siivet;Karvat||V|Mihin kaktus varastoi vettä?|Paksuun varteensa;Piikkeihinsä;Kukkiinsa;Siemeniinsä
Sumu|S|Mitä kummituselokuvan pihalla on aina?|Sumua;Trampoliini;Jäätelöauto;Auringonkukkia||V|Mitä sumu oikeastaan on?|Maanpinnan lähellä olevaa pilveä;Savua;Pölyä;Lunta
Salamat|S|Mitä ukonilmalla ei kannata tehdä?|Uida;Lukea sisällä;Syödä;Nukkua||V|Kumpi on kuumempi, salama vai Auringon pinta?|Salama;Auringon pinta
Kuut|S|Montako kuuta Maalla on?|1;2;0;10||V|Mikä on Jupiterin suurin kuu?|Ganymedes;Io;Europa;Titan
Avaruusasema|S|Missä astronautit asuvat Maan kiertoradalla?|Avaruusasemalla;Kuussa;Lentokoneessa;Marsissa||V|Kuinka korkealla avaruusasema kiertää Maata?|Noin 400 km;Noin 40 km;Noin 4 000 km;Noin 40 000 km
Väinämöinen|S|Mistä Väinämöinen teki kanteleen?|Hauen leukaluusta;Kuusesta;Kivestä;Jäästä||I|Kuka seppä takoi Sammon?|Ilmarinen;Väinämöinen;Lemminkäinen;Joukahainen
Sananparret|S|Mitä tarkoittaa olla pihalla kuin lumiukko?|Ei ymmärtää mitään;Olla ulkona talvella;Olla kylmissään;Olla iloinen||I|Miten sananlasku jatkuu: Ei savua ilman…|tulta;nuotiota;saunaa;piippua
Suomalaiset keksinnöt|S|Mikä näistä on suomalainen keksintö?|Sykemittari;Pizza;Polkupyörä;Hehkulamppu||V|Mikä Linus Torvaldsin aloittama ohjelmisto on?|Käyttöjärjestelmä;Puhelin;Peli;Selain
Kuumailmapallot|S|Mikä nostaa kuumailmapalloa?|Lämmin ilma;Siivet;Potkuri;Magneetti||V|Ketkä lennättivät ensimmäisen kuumailmapallon vuonna 1783?|Montgolfier'n veljekset;Wrightin veljekset;Grimmin veljekset;Lumièren veljekset
Pyöräilykisat|S|Montako pyörää on tandempyörässä?|2;3;4;1||V|Minkä värisen paidan Tour de Francen kokonaiskilpailun johtaja saa?|Keltaisen;Vihreän;Pilkullisen;Valkoisen
Jäänmurtajat|S|Missä jäänmurtajia tarvitaan talvella?|Itämerellä;Välimerellä;Karibianmerellä;Punaisellamerellä||V|Missä maassa on rakennettu suurin osa maailman jäänmurtajista?|Suomessa;Norjassa;Kanadassa;Japanissa
Leijat|S|Mitä leijan lennättämiseen tarvitaan?|Tuulta;Sadetta;Lunta;Sähköä||V|Missä maassa leija on keksitty?|Kiinassa;Suomessa;Brasiliassa;Kanadassa
Letut|P|Millä letut paistetaan?|Lettupannulla;Kattilassa;Uunipellillä;Leivänpaahtimessa||V|Mikä on ohut ranskalainen lettu?|Crêpe;Croissant;Baguette;Brioche
Pastat|S|Mikä näistä on pastaa?|Spagetti;Riisi;Peruna;Leipä||V|Mikä pasta on putkimainen ja päistään vino?|Penne;Spagetti;Farfalle;Lasagne
Suola|S|Mihin suolaa levitetään talvella?|Liukkaille teille;Lumiukkoihin;Kukkapenkkeihin;Jäätelöön||V|Mikä on ruokasuolan kemiallinen nimi?|Natriumkloridi;Kaliumkloridi;Ammoniumkloridi;Kalsiumkarbonaatti
Hampurilaiset|S|Mikä hampurilaiskastike on punainen?|Ketsuppi;Majoneesi;Sinappi;Bearnaise||V|Minkä maan kaupungin mukaan hampurilainen on nimetty?|Saksan;Ruotsin;Italian;Ranskan
Rumat sanat|S|Mitä voi huutaa ruman sanan sijaan?|Voi vanukas;Hyvää iltaa;Kiitos;Kolme ja puoli||V|Kenen sarjakuvahahmon haukkumasanoista on tehty suomeksi kokonainen kirja?|Kapteeni Haddockin;Aku Ankan;Karvisen;Asterixin
Ahvenanmaa|S|Millä Ahvenanmaalle yleensä mennään?|Laivalla;Metrolla;Hiihtäen;Raitiovaunulla||V|Mitä 170 vuotta vanhaa sukeltajat löysivät ja maistoivat Ahvenanmaalla vuonna 2010?|Samppanjaa;Limsaa;Hapankaalia;Lakritsia
Saamelaiset|S|Mikä on saamelaisten perinteinen asumus?|Kota;Teltta;Mökki;Iglu||V|Milloin vietetään saamelaisten kansallispäivää?|6. helmikuuta;6. joulukuuta;24. kesäkuuta;1. toukokuuta
Euroopan pääkaupungit|S|Mikä on Viron pääkaupunki?|Tallinna;Riika;Tarto;Vilna||V|Mikä on Unkarin pääkaupunki?|Budapest;Bukarest;Praha;Wien
Alpit|S|Missä maissa Alpit ovat?|Sveitsissä ja Itävallassa;Suomessa ja Ruotsissa;Espanjassa ja Portugalissa;Norjassa ja Islannissa||V|Mikä on Alppien korkein vuori?|Mont Blanc;Matterhorn;Zugspitze;Eiger
Aavikolla|S|Kuka jaksaa kävellä aavikolla viikon juomatta?|Kameli;Lehmä;Koira;Ankka|camel;cow;sitting-dog;duck|V|Mitä Saharan hiekalle satoi tammikuussa 2018?|Lunta;Sammakoita;Tuhkaa;Heinäsirkkoja
Grönlanti|S|Mikä on maailman suurin saari?|Grönlanti;Islanti;Ahvenanmaa;Kreeta||V|Minkä maan alueeseen Grönlanti kuuluu?|Tanskan;Norjan;Kanadan;Islannin
Kotiapteekki|S|Mikä on ihmisen normaali ruumiinlämpö?|Noin 37 astetta;Noin 30 astetta;Noin 42 astetta;Noin 20 astetta||V|Mistä kasvista aspiriinin esikuva salisyylihappo alun perin löydettiin?|Pajusta;Kuusesta;Koivusta;Unikosta
Shakkinappulat|S|Mikä nappula liikkuu shakissa vinottain?|Lähetti;Torni;Ratsu;Sotilas||V|Mikä shakkisiirto vaihtaa kuninkaan ja tornin paikkaa?|Linnoittautuminen;Ohestalyönti;Korotus;Matti
Mäkihyppääjät|S|Missä asennossa mäkihyppääjä pitää suksiaan ilmassa?|V-asennossa;Ristissä;Rinnakkain;Pystyssä||I|Kuka oli Suomen ensimmäinen mäkihypyn olympiavoittaja?|Antti Hyvärinen;Veikko Kankkonen;Matti Nykänen;Janne Ahonen
Tähtien sota|S|Kuka on Tähtien sodan karvainen iso soturi?|Chewbacca;Yoda;R2-D2;Darth Vader||V|Kuka on Luke Skywalkerin isä?|Darth Vader;Obi-Wan Kenobi;Han Solo;Yoda
Lepakot|S|Miten lepakko nukkuu?|Pää alaspäin roikkuen;Selällään;Seisten;Kerällä maassa||V|Mikä on ainoa nisäkäs, joka osaa oikeasti lentää?|Lepakko;Liito-orava;Lentokala;Kolibri
Avaruus|S|Mikä planeetta on lähimpänä Aurinkoa?|Merkurius;Venus;Mars;Maa||I|Kuka oli Suomen presidentti, kun ihminen käveli ensimmäisen kerran Kuussa?|Urho Kekkonen;J. K. Paasikivi;Mauno Koivisto;Risto Ryti
Eläimet|P|Kuka näistä nukkuu talviunta?|Karhu;Kettu;Poro;Jänis|bear-head;fox;deer;rabbit|V|Mikä on Suomen ainoa luonnonvarainen kissaeläin?|Ilves;Ahma;Näätä;Supikoira
Puhelimet|S|Mikä puhelinkoppi oli?|Kadulla oleva koppi, josta soitettiin;Postilaatikko;Bussipysäkki;Lippuautomaatti||V|Mikä peli tuli monelle tutuksi Nokian 6110:stä?|Matopeli;Tetris;Miinaharava;Pac-Man
Raha|S|Mitä taikuri löytää korvasi takaa?|Kolikon;Vasaran;Mummon;Lompakkosi||I|Mitä Suomen markalle tapahtui vuoden 1963 alussa?|Siitä poistettiin kaksi nollaa;Se sidottiin kultaan;Se vaihdettiin ruplaan;Se sai uuden nimen
Vesi|P|Kuka näistä asuu suolaisessa meressä?|Meritähti;Sammakko;Majava;Kultakala|sea-star;frog;beaver;circling-fish|V|Mikä on Suomen suurin järvi?|Saimaa;Päijänne;Inarijärvi;Oulujärvi
Liikenne|P|Mitä keltainen liikennevalo tarkoittaa?|Valmistaudu;Mene;Odota tunti;Saa juosta||I|Mikä muuttui Ruotsin liikenteessä syyskuussa 1967?|Siirryttiin oikealle puolelle;Turvavyöstä tuli pakollinen;Raitiovaunut kiellettiin;Ajokortti-ikä nousi
Musiikki|P|Mitä näistä soitetaan puhaltamalla?|Trumpetti;Rumpu;Kitara;Piano|trumpet;drum;guitar;grand-piano|I|Minkä yhtyeen kappale on Satisfaction?|The Rolling Stones;The Beatles;The Who;The Kinks
Ruoka|P|Kuka tekee hunajaa?|Mehiläinen;Ampiainen;Perhonen;Muurahainen|bee;wasp-sting;butterfly;ant|V|Mikä on painoonsa nähden maailman kallein mauste?|Sahrami;Vanilja;Kardemumma;Kaneli
Televisio|S|Mitä kaukosäätimellä ei voi tehdä?|Ottaa kuvia;Vaihtaa kanavaa;Säätää ääntä;Sammuttaa television||I|Mitä televisiosta piti Suomessa maksaa vuoteen 2012 asti?|Lupamaksua;Kanavaveroa;Antennivuokraa;Kaukosäädinmaksua
Koulu|S|Mitä kuuluu heti, kun kello soi välitunnille?|Tuolien kolinaa ja huutoa;Kuorsausta;Lehmän ammuntaa;Ei yhtään mitään||V|Mitä virtuaalilemmikkiä hoidettiin 1990-luvulla avaimenperässä?|Tamagotchia;Furbya;Pokémonia;Neopetsiä
Keho|S|Mikä elin pumppaa verta?|Sydän;Keuhkot;Maksa;Munuaiset||V|Mikä on ihmisen suurin elin?|Iho;Maksa;Aivot;Keuhkot
Suomi|P|Minkä värinen on Suomen lipun pohja?|Valkoinen;Sininen;Keltainen;Punainen|#f7f3ea;#2f6fd0;#f2c230;#e2483d|I|Minkä kilpailun Armi Kuusela voitti vuonna 1952?|Miss Universum;Euroviisut;Olympiakultaa hiihdossa;Syksyn Sävelen
Mitat ja painot|S|Kumpi painaa enemmän: kilo höyheniä vai kilo kiviä?|Yhtä paljon;Kivet;Höyhenet||V|Montako senttiä on yksi tuuma?|Noin 2,5;Noin 1;Noin 5;Noin 10
Urheilu|P|Millä jääkiekkoa pelataan?|Mailalla ja kiekolla;Mailalla ja pallolla;Kepillä ja renkaalla;Käsillä ja pallolla||I|Kuka voitti Münchenin olympialaisissa 1972 sekä 5 000 että 10 000 metriä?|Lasse Virén;Paavo Nurmi;Pekka Vasala;Juha Väätäinen
Sadut|P|Montako pientä porsasta sadussa rakensi talon?|Kolme;Kaksi;Viisi;Seitsemän||V|Mikä on Peppi Pitkätossun apinan nimi?|Herra Tossavainen;Herra Hakkarainen;Pikku-Ukko;Tommi
Rakennukset|S|Missä kaupungissa on Eiffel-torni?|Pariisissa;Roomassa;Lontoossa;Berliinissä||V|Kuinka korkea Eiffel-torni on antenneineen?|Noin 330 m;Noin 130 m;Noin 530 m;Noin 230 m
Keittiö|P|Millä kerma vatkataan?|Vispilällä;Kauhalla;Kaulimella;Lastalla||I|Mihin separaattoria käytettiin maatilalla?|Erottamaan kerma maidosta;Puimaan viljaa;Keräämään perunoita;Keritsemään lampaita
Koirat|P|Montako jalkaa on kahdella koiralla yhteensä?|8;4;6;10||V|Mikä on Suomen kansalliskoira?|Suomenpystykorva;Lapinporokoira;Suomenajokoira;Karjalankarhukoira
*Joulu|P|Missä tunturissa Joulupukki asuu?|Korvatunturilla;Saanalla;Haltilla;Pallaksella||V|Missä kaupungissa joulurauha julistetaan aattona kello 12?|Turussa;Porvoossa;Helsingissä;Rovaniemellä
*Jouluperinteet|S|On 18. joulukuuta. Montako yötä on jouluaattoon?|6;4;7;8||I|Minkä päivän jälkeen joulu on perinteen mukaan ohi?|Nuutinpäivän;Tapaninpäivän;Loppiaisen;Kynttilänpäivän
Topelius|P|Mitä kuningatar pitää päässään?|Kruunua;Silinterihattua;Pipoa;Sombreroa|queen-crown;top-hat;winter-hat;sombrero|I|Mikä Sakari Topeliuksen kirja oli vuosikymmeniä koulujen lukukirja?|Maamme-kirja;Lukemisia lapsille;Välskärin kertomuksia;Talvi-iltain tarinoita
Helsinki|P|Mikä näistä rakennuksista on kirkko?|Kirkko;Linna;Majakka;Tuulimylly|church;castle;lighthouse;windmill|I|Mikä Helsingin tori on Tuomiokirkon edessä?|Senaatintori;Kauppatori;Hakaniemen tori;Narinkkatori
Ompelu|P|Millä nappi ommellaan kiinni?|Neulalla;Hakaneulalla;Paperiliittimellä;Saksilla|sewing-needle;safety-pin;paper-clip;scissors|I|Mitä tarkoittaa harsiminen?|Väliaikaista ompelemista pitkin pistoin;Sauman silittämistä auki;Kankaan leikkaamista vinoon;Vanhan sauman purkamista
Muumilaakso|S|Kuka on Muumipeikon paras ystävä, joka lähtee syksyllä etelään?|Nuuskamuikkunen;Haisuli;Hemuli;Mörkö||V|Missä kaupungissa on Muumimuseo?|Tampereella;Naantalissa;Helsingissä;Turussa
Ruotsi|S|Mitä kieltä Ruotsissa puhutaan?|Ruotsia;Ranskaa;Japania;Espanjaa||V|Ruotsin sana smultron tarkoittaa suomeksi ____.|metsämansikkaa;mustikkaa;voileipää;pientä kahvikuppia
Puhelimet|S|Millä lähetetään tekstiviesti?|Puhelimella;Kynällä;Postikortilla;Radiolla||V|Maailman ensimmäinen tekstiviesti lähetettiin vuonna 1992, ja se kuului: ____.|Merry Christmas;Hello world;Testi testi;Can you hear me
Outoja lemmikkejä|P|Mikä näistä ei sovi kerrostaloon?|Norsu;Kissa;Kultakala;Hamsteri|elephant;cat;clownfish;mouse|V|Mitä eläintä taiteilija Salvador Dalí ulkoilutti Pariisissa?|Muurahaiskarhua;Krokotiilia;Kenguruja;Riikinkukkoa
Oudot lait|S|Mitä kirjastossa ei saa tehdä?|Huutaa;Lukea;Istua;Kuiskata||V|Mitä Singaporessa kiellettiin myymästä vuonna 1992?|Purukumia;Sateenvarjoja;Ilmapalloja;Aurinkolaseja
Varkaat|P|Kuka varastaa jäätelön kädestä torilla?|Lokki;Etana;Lehmä;Siili|seagull;snail;cow;hedgehog|V|Mikä maalaus varastettiin Louvresta vuonna 1911 yksinkertaisesti takin alla?|Mona Lisa;Huuto;Yövartio;Auringonkukat
Kuka voittaisi?|S|Kumpi voittaisi juoksukisan: norsu vai aikuinen ihminen?|Norsu;Ihminen;Aina tasapeli;Kumpikaan ei osaa juosta||V|Mikä on Afrikan vaarallisimpia suuria eläimiä ihmiselle, vaikka se syö ruohoa?|Virtahepo;Kirahvi;Seepra;Gnu
Naamiot|P|Kenellä on luonnostaan rosvon naamio?|Pesukarhulla;Possulla;Lehmällä;Kanilla|raccoon-head;pig;cow;rabbit|V|Mitä ruttolääkärien nokkanaamion nokassa pidettiin?|Yrttejä;Kolikoita;Vettä;Kynttilää
Epäonnistujat|S|Kuka sanoi, ettei keisarilla ole vaatteita?|Lapsi;Koira;Kuningatar;Räätäli||V|Mikä oli Post-it-lapun liiman alkuperäinen ongelma?|Se ei tarttunut kunnolla;Se haisi;Se syttyi;Se värjäsi sormet
Vahinkokeksinnöt|S|Mistä pillimehupurkkiin kuuluu juoda?|Pillillä;Haarukalla;Lapiolla;Korvalla||V|Mikä suli tutkijan taskussa, kun mikroaaltouuni keksittiin?|Suklaapatukka;Kynä;Kello;Purukumi
Karkumatkat|P|Kuka karkasi sadussa uunista?|Piparkakkupoika;Porkkana;Leijona;Lumiukko|gingerbread-man;carrot;lion;snowman|V|Mikä vankila tunnetaan vuoden 1962 paosta, jossa käytettiin paperimassapäitä?|Alcatraz;Sing Sing;Robbeninsaari;Bastilji
Kummat kisat|S|Missä suomalaisessa kisassa vaimoa kannetaan?|Eukonkannossa;Saappaanheitossa;Hiihdossa;Sulkapallossa||V|Mikä palkinto eukonkannon voittajalle annetaan perinteisesti?|Vaimon painon verran olutta;Hevonen;Mökkiviikko;Kultainen saapas
Kummat kisat 2|S|Mitä suolla pelataan Hyrynsalmella?|Jalkapalloa;Shakkia;Keilausta;Tennistä||I|Mitä Suomessa on heitetty kilpaa jo ennen kännyköitä?|Saapasta;Hellaa;Radiota;Porkkanaa
Kuninkaan oikut|P|Kuka kulki sadussa ilman vaatteita, vaikka luuli olevansa hieno?|Keisari;Poliisi;Opettaja;Kokki|crown;police-officer-head;teacher;chef-toque|V|Mitä Ranskan kuningas Kaarle VI luuli olevansa tehty?|Lasista;Kullasta;Puusta;Juustosta
Merirosvojen salat|S|Mitä merirosvon olkapäällä istuu tarinoissa?|Papukaija;Kana;Pöllö;Hamsteri|parrot-head;chicken;owl;mouse|V|Miksi merirosvo ehkä piti silmälappua, vaikka silmä oli terve?|Pimeänäön takia;Auringon takia;Flunssan takia;Se oli kruunu
Viikinkihuhut|S|Mitä viikingeillä ei oikeasti ollut kypärässä?|Sarvia;Rautaa;Nahkaa;Nenäsuojaa||V|Mitä viikinki Harald Sinihammas antoi nykyajalle?|Nimen Bluetoothille;Hammastahnan;Legot;Lakritsin
Rooman kummat|S|Mitä gladiaattorit tekivät?|Taistelivat areenalla;Leipoivat;Soittivat rumpuja;Rakensivat laivoja||V|Mille eläimelle Rooman keisari Caligulan kerrotaan suunnitelleen konsulin virkaa?|Hevoselleen;Kissalleen;Kotkalleen;Leijonalleen
Kissojen valta|P|Mitä kissa tekee pöydällä olevalle lasille?|Pudottaa sen;Pesee sen;Täyttää sen;Piilottaa sen||V|Mitä muinaisessa Egyptissä palvottiin kissan hahmossa?|Bastetia;Anubista;Zeusta;Horusta
Virallinen kissa|P|Mikä sanoo miau?|Kissa;Koira;Lehmä;Kana|cat;sitting-dog;cow;chicken|V|Mikä on Larry-kissan virallinen työ Britannian pääministerin talossa?|Päähiirestäjä;Ovimies;Tiedottaja;Puutarhuri
Koiran elämää|S|Millä koira kertoo olevansa iloinen?|Hännällä;Kynsillä;Puhelimella;Nenäliinalla||V|Mitä koirat eivät erota yhtä hyvin kuin ihmiset?|Punaista ja vihreää;Hajuja;Ääniä;Kylmää ja kuumaa
Rohkeat ruoat|S|Mitä näistä oikeasti syödään jossain päin maailmaa?|Sirkkoja;Lasia;Kiviä;Paperia||V|Mikä ruotsalainen herkku avataan mieluiten ulkona hajun takia?|Hapansilakka;Kaviaari;Mesijuusto;Kebabpizza
Haisevat herkut|P|Mikä näistä haisee pahimmalta?|Vanhat sukat;Ruusu;Pulla;Mansikka|socks;rose;croissant;strawberry|V|Mikä hedelmä on kielletty monissa Aasian hotelleissa hajun takia?|Durian;Mango;Papaija;Ananas
Islannin pöytä|S|Missä maassa on geysirejä?|Islannissa;Tanskassa;Virossa;Suomessa||V|Mikä islantilainen herkku haisee ammoniakille?|Hain liha;Lohi;Lampaanvilla;Leipä
Väärin nimetty 2|S|Onko kultakala kultaa?|Ei, se on tavallinen kala;On, ihan kokonaan;Vain häntä;Vain silmät||V|Mistä maasta marsut ovat alun perin?|Etelä-Amerikasta;Marsista;Guineasta;Kiinasta
Mustekalan temput|S|Mitä mustekala ruiskuttaa pakoon lähtiessään?|Mustetta;Ketsuppia;Maitoa;Vettä||V|Mikä Uudessa-Seelannissa akvaariosta viemäriä pitkin karannut Inky oli?|Mustekala;Krokotiili;Pingviini;Hylje
Eläinten uni|S|Kuka nukkuu seisaaltaan?|Hevonen;Kissa;Etana;Karhu||V|Miten delfiini nukkuu?|Puolet aivoista kerrallaan;Pää alaspäin;Ei koskaan;Rannalla
Hidas elämä|P|Kuka on hitain?|Etana;Gepardi;Hevonen;Koira|snail;tiger-head;horse-head;sitting-dog|V|Mitä laiskiaisen turkissa kasvaa?|Levää;Karpaloita;Kukkia;Purukumia
Pelottavat ötökät|S|Mitä hyttynen haluaa sinusta?|Verta;Kynsiä;Hiuksia;Kyyneliä||V|Mikä naaras syö joskus puolisonsa päivälliseksi?|Rukoilijasirkka;Leppäkerttu;Perhonen;Muurahainen
Kasvit iskevät takaisin|S|Mikä kasvi polttaa, jos siihen koskee?|Nokkonen;Voikukka;Apila;Ruoho||V|Mikä kasvi napsauttaa lehtensä kiinni kärpäsen ympärille?|Kärpäsloukku;Orkidea;Palmu;Nokkonen
Avaruuden arki|S|Mitä lusikalle tapahtuu avaruusasemalla, jos sen päästää irti?|Se jää leijumaan;Se putoaa;Se sulaa;Se katoaa||V|Mitä ruokaa ei viedä avaruusasemalle murujen takia?|Tavallista leipää;Tortilloja;Keittoa;Pähkinöitä
Avaruuden pyykit|S|Kuka on ollut avaruudessa?|Koira;Lehmä;Kirahvi;Virtahepo||V|Mitä avaruusaseman likaisille vaatteille tehdään?|Ne palavat ilmakehässä;Ne pestään suihkussa;Ne lähetetään Marsiin;Ne syödään
Kuun roskat|S|Mitä ihmisiltä on yhä Kuussa?|Jalanjälkiä;Kaupunki;Uimahalli;Lehmä||V|Montako golfpalloa Alan Shepard löi Kuussa vuonna 1971?|Kaksi;Kymmenen;Viisikymmentä;Sata
Planeettojen kamaluudet|S|Millä planeetalla sinä asut?|Maalla;Marsissa;Venuksella;Jupiterissa||V|Millä planeetalla vuorokausi on pidempi kuin vuosi?|Venuksella;Marsilla;Saturnuksella;Neptunuksella
Ihmiskehon oudot|S|Miksi iho menee kananlihalle?|Kylmästä tai pelosta;Kanan syömisestä;Liiasta unesta;Laulamisesta||V|Mikä kehon osa ei saa verta vaan hapen suoraan ilmasta?|Sarveiskalvo;Korvalehti;Kieli;Nenänpää
Kielen koukerot|S|Mikä suomen sana on sama takaperin?|Saippuakauppias;Lauantaipulla;Jääkaappi;Polkupyörä||V|Mitä ruotsin sana semester tarkoittaa?|Lomaa;Lukukautta;Viikkoa;Koetta
Kielen ansat|S|Mitä tarkoittaa, kun joku nukkuu kuin tukki?|Hän nukkuu sikeästi;Hän on metsässä;Hän on märkä;Hän kelluu||V|Mitä viron sana hallitus tarkoittaa?|Hometta;Hallia;Kuningasta;Valtaa
Sanonnat maailmalta|S|Mitä sanonnan mukaan sataa Englannissa?|Kissoja ja koiria;Lehmiä ja sikoja;Kenkiä;Kaloja||V|Mitä ruotsalaisen sanonnan mukaan ei ole jäällä, kun kaikki on kunnossa?|Lehmää;Poroa;Pappia;Autoa
Eläinsanonnat|S|Mitä kissa vei, kun joku ei saa sanaa suustaan?|Kielen;Kengän;Kynän;Hatun||V|Mitä eläintä puolalainen käyttää sanonnassa: ei minun sirkukseni, eivät minun…?|Apinani;Karhuni;Kissani;Norsuni
Nimien nolot|S|Mikä on Aku Ankan etunimi suomeksi?|Aku;Roope;Mikki;Hessu||V|Mikä oli Googlen ensimmäinen nimi?|BackRub;FindIt;Big Search;WebDog
Hassut paikannimet|S|Mikä on oikea kunta Suomessa?|Ii;Oo;Uu;Yy||V|Mikä maailman lyhyistä paikannimistä on kylä Norjassa ja Ruotsissa?|Å;X;Q;Ö-Ö
Huijarit 2|S|Mitä taikuri oikeasti käyttää?|Nopeita sormia ja harhautusta;Robottia;Avaruusvoimia;Peikkoja||V|Millä 1700-luvun shakkikone Turkki oikeasti toimi?|Sisällä oli ihminen;Höyryllä;Sähköllä;Kellokoneistolla
Lyhyimmät sodat|S|Mitä tarkoittaa valkoinen lippu?|Antautumista;Maalia;Lounasta;Kilpailun alkua||V|Mitä lintuja vastaan Australia lähetti konekivääreitä 1932?|Emuja;Strutseja;Papukaijoja;Haikaroita
Yllättäjät|S|Kumpi on sukua dinosauruksille?|Kana;Kissa;Hevonen;Lehmä|chicken;cat;horse-head;cow|V|Kumpi eli lähempänä meidän aikaamme kuin pyramidien rakentamista?|Kleopatra;Kheops;Tutankhamon;Nefertiti
Aikajanan yllätykset|S|Kumpi keksittiin ensin?|Pyörä;Puhelin;Televisio;Auto||V|Kumpi on vanhempi: Oxfordin yliopisto vai atsteekkien valtakunta?|Oxfordin yliopisto;Atsteekkien valtakunta;Samana vuonna;Kumpaakaan ei ollut
Vanha kauneus|S|Kuka kertoi äitipuolelle totuuden Lumikin sadussa?|Taikapeili;Hevonen;Kissa;Metsästäjä||V|Mitä myrkyllistä käytettiin 1700-luvun valkoisessa kasvopuuterissa?|Lyijyä;Kuparia;Hiekkaa;Sokeria
Vanhat vaatteet|S|Mitä haarniskan alla oli?|Ritari;Lohikäärme;Toinen linna;Peruna||V|Mitä korkokenkiä 1600-luvun hovissa käyttivät ylpeimmin?|Miehet;Lapset;Hevoset;Palvelijat
Taiteen temput|S|Mitä puuttuu Mona Lisalta?|Kulmakarvat;Nenä;Suu;Kädet||V|Mitä Banksyn maalaukselle tapahtui heti, kun se oli myyty huutokaupassa 2018?|Se silppuuntui;Se katosi;Se syttyi;Se vaihtoi väriä
Taidetta vai roskaa|S|Millä maalaaja maalaa?|Siveltimellä;Haarukalla;Imurilla;Hammastahnalla|paint-brush;fork-knife-spoon;vacuum-cleaner;toothbrush|V|Mikä teipattiin seinään ja myytiin taiteena 120 000 dollarilla 2019?|Banaani;Kenkä;Makkara;Kala
Pelien roistot|S|Kuka vie prinsessan Super Mariossa?|Bowser;Luigi;Yoshi;Toad||V|Mikä oli Mario ennen kuin hän sai nimensä?|Jumpman;Pipeboy;Plumber Joe;Redhat
Riitaisat pelit|S|Mitä Musta Maija -pelin häviäjälle jää käteen?|Musta Maija;Kruunu;Kakku;Avain||V|Mikä oli Monopoli-pelin edeltäjän alkuperäinen tarkoitus?|Näyttää monopolien haitat;Myydä taloja;Opettaa laskemaan;Mainostaa junia
Suomalaisten tavat|S|Miksi suomalainen kurkistaa ovisilmästä ennen kuin lähtee?|Ettei naapuri ole käytävässä;Nähdäkseen sään;Laskeakseen portaat;Hyvästelläkseen oven||V|Montako metriä suomalainen jättää vitsin mukaan väliä bussipysäkillä?|Pari metriä;Kymmenen senttiä;Ei yhtään;Sata metriä
Suomi maailman kärjessä|S|Mitä suomalaiset juovat ihan hirveästi?|Kahvia;Merivettä;Oliiviöljyä;Mustetta|coffee-cup;waves;olive;quill-ink|V|Missä lajissa Suomi järjestää MM-kisat, joissa ei ole soitinta?|Ilmakitarassa;Karaokessa;Joikaamisessa;Oopperassa
Sauna-asiaa|S|Kuka suomalaisen tarinan mukaan asuu saunassa?|Saunatonttu;Hai;Zombi;Ritari||I|Mitä saunassa ei vanhan kansan mukaan saanut tehdä?|Riidellä tai mekastaa;Istua ylälauteella;Heittää löylyä;Olla hiljaa
Vanhan kansan uskomukset|S|Mikä eläin ei saa juosta tien yli edestäsi uskomuksen mukaan?|Musta kissa;Valkoinen kana;Ruskea koira;Lammas||I|Mitä tapahtuu uskomuksen mukaan, jos rikkoo peilin?|Seitsemän vuoden epäonni;Tulee sade;Saa lahjan;Vieraita tulee
Vanhan kansan uskomukset 2|S|Mitä neliapila tuo?|Onnea;Sadetta;Läksyjä;Etanoita||I|Mitä tarkoittaa, kun haarukka putoaa lattialle?|Vieraita tulee;Tulee riita naapurin kanssa;Lehmä karkaa;Kahvi loppuu
Taiat|S|Mitä taikasauvalla tehdään?|Loihditaan;Sekoitetaan puuroa;Pestään hampaat;Mitataan kuume||I|Mistä kurkistettiin juhannusyönä, että näkisi tulevan puolison?|Kaivosta;Uunista;Avaimenreiästä;Saappaasta
Ruokasodat|S|Mikä jakaa ihmiset kahtia pizzalla?|Ananas;Juusto;Tomaatti;Taikina|pineapple;cheese-wedge;tomato;bread-slice|V|Missä maassa Hawaii-pizza keksittiin?|Kanadassa;Hawaijilla;Italiassa;Saksassa
Limsat|S|Mistä kuplat limsassa tulevat?|Hiilihaposta;Kaloista;Saippuasta;Tuulesta||V|Mitä juomaa keksittiin Saksassa sodan aikana, kun Coca-Colan siirappi loppui?|Fantaa;Pepsiä;Spriteä;Jaffaa
Kahvin kiellot|S|Kuka ei saa vielä juoda kahvia?|Vauva;Mummo;Vaari;Naapuri|baby-face;rocking-chair;beard;house|V|Mitä kuningas Kustaa III:n kerrotaan yrittäneen todistaa vangeilla?|Että kahvi on vaarallista;Että suklaa on terveellistä;Että peruna on myrkkyä;Että tee parantaa
Perunan maine|S|Mitä perunasta ei saa?|Maitoa;Muusia;Lastuja;Ranskalaisia||V|Miten Ranskan kansa kerrotaan huijatun pitämään perunasta?|Pelto vartioitiin kuin aarre;Perunat maalattiin;Kuningas maksoi syömisestä;Ne nimettiin omenoiksi
Suklaan salat|S|Mitä suklaalle tapahtuu taskussa kesällä?|Se sulaa;Se kasvaa;Se jäätyy;Se katoaa muistista||V|Mitä atsteekit käyttivät rahana?|Kaakaopapuja;Papukaijoja;Tomaatteja;Suolaa
Rahan kummat|S|Mitä säästöpossun sisällä on?|Kolikoita;Kinkkua;Maitoa;Leluja||V|Mitä Yapin saarella käytettiin rahana?|Valtavia kivikiekkoja;Kookospähkinöitä;Vuohia;Hain hampaita
Kalliita kämmejä|S|Mikä näistä on kallein?|Lentokone;Polkupyörä;Kello;Auto|airplane;dutch-bike;watch;race-car|V|Minkä bändin Decca-levy-yhtiö torjui vuonna 1962?|The Beatlesin;ABBAn;Queenin;The Doorsin
Hylätyt nerot|S|Mitä opettaja sanoo, kun vastaus on väärin?|Yritä uudelleen;Hurraa;Hyvää yötä;Mjäy||V|Kenen fantasiakirjan monta kustantajaa hylkäsi ennen maailmanmenestystä?|J. K. Rowlingin;Tove Janssonin;Mauri Kunnaksen;Astrid Lindgrenin
Tekniikan kämmit|S|Mitä tehdään ensin, kun laite ei toimi?|Sammutetaan ja käynnistetään;Halataan;Kastellaan;Lauletaan||V|Mikä eläin löytyi tietokoneen sisältä vuonna 1947 ja päätyi lokikirjaan?|Yöperhonen;Hiiri;Hämähäkki;Lisko
Netin alku|S|Mitä videoita netistä löytyy eniten nauramiseen?|Kissavideoita;Kivivideoita;Veroilmoituksia;Sääkarttoja||V|Missä ensimmäinen YouTube-video kuvattiin?|Eläintarhassa;Rannalla;Autotallissa;Koulussa
Ensimmäiset|S|Mikä oli ensin, uni vai herätyskello?|Uni;Herätyskello;Molemmat maanantaina;Kahvi||V|Mitä myytiin eBayn edeltäjän ensimmäisessä kaupassa?|Rikkinäinen laserosoitin;Kissan juoma-astia;Vanha auto;Kahvikuppi
Turhat ennätykset|S|Kuka on koulun hitain juoksija, jos kilpailijoina ovat etana ja gepardi?|Etana;Gepardi;Opettaja;Tasapeli||V|Mikä juomayhtiö alkoi julkaista Guinnessin ennätysten kirjaa?|Olutpanimo;Limsatehdas;Maitobaari;Teehuone
Olympiamokat|S|Mitä voittaja tekee palkintopallilla?|Hymyilee;Nukkuu;Pesee ikkunat;Piiloutuu||V|Mikä oli kerran olympialaji?|Köydenveto;Piilonen;Tikanheitto;Kinkunsyönti
Olympiamokat 2|S|Montako jalkaa on hevosella, joka hyppää esteen yli?|4;2;6;8||V|Mistä vuosina 1912–1948 sai olympiamitalin urheilun lisäksi?|Taiteesta;Kokkaamisesta;Shakista;Laulamisesta puussa
Jalkapallon draamat|S|Mitä maalivahti saa käyttää, mutta muut eivät?|Käsiään;Mailaa;Autoa;Verkkoa||V|Kenen jumalan käsi teki maalin vuoden 1986 MM-kisoissa?|Diego Maradonan;Pelén;Zinedine Zidanen;Gary Linekerin
Jääkiekon draamat|S|Mihin jääkiekkoilija istutetaan, kun hän tekee tuhmuuksia?|Jäähyaitioon;Vaihtopenkin alle;Bussiin;Kattoon||V|Minkä tempun Mikael Granlund teki maaliksi MM-kisoissa 2011?|Ilmaveivin;Voltin;Kuperkeikan;Läpsyn
Pahat sadut|S|Mistä noidan talo oli tehty Hannun ja Kertun sadussa?|Piparkakusta;Tiilestä;Jäästä;Juustosta|gingerbread-man;brick-wall;ice-cube;cheese-wedge|V|Mitä Tuhkimon sisarpuolet leikkaavat Grimmin versiossa, jotta kenkä mahtuisi?|Jalkaansa;Kengän kärjen;Hiuksensa;Helmansa
Pahat sadut 2|S|Kuka oli mummon vaatteissa Punahilkassa?|Susi;Karhu;Metsästäjä;Kettu|wolf-head;bear-head;bow-arrow;fox|V|Kuka herätti Prinsessa Ruususen tutuimmassa sadussa?|Prinssi;Herätyskello;Kukko;Äitipuoli
Muumien pimeä puoli|S|Kuka jäädyttää maan, jolla istuu?|Mörkö;Nipsu;Niiskuneiti;Muumimamma||V|Mitkä muumihahmot kerääntyvät ukonilmalla ja saavat sähköiskuja kosketettaessa?|Hattivatit;Hemulit;Vilijonkat;Mymmelit
Zombitietoa|S|Miten zombi kävelee elokuvissa?|Kädet ojossa ja hitaasti;Pyörällä;Kuperkeikkaa;Hiihtäen||V|Mikä saa muurahaisen käyttäytymään kuin zombi?|Loissieni;Täysikuu;Kahvi;Magneetti
Vampyyritietoa|S|Mitä vampyyri inhoaa?|Valkosipulia;Tomaattia;Kurkkua;Riisiä|garlic;tomato;pickle;bowl-of-rice|V|Missä maassa Transilvania on?|Romaniassa;Unkarissa;Itävallassa;Bulgariassa
Hirviöitä|S|Missä järvessä Nessie-hirviö muka asuu?|Loch Nessissä;Saimaassa;Päijänteessä;Kylpyammeessa||V|Mitä kuuluisin kuva Nessiestä vuodelta 1934 oikeasti esitti?|Leikkisukellusvenettä;Norsua;Joutsenta;Tukkia
Avaruusolennot|S|Mitä avaruusolento sanoo elokuvassa: E.T. soittaa…?|Kotiin;Kouluun;Pizzeriaan;Mummolle||V|Mitä Roswellista löytynyt lentävä lautanen armeijan mukaan oli?|Tarkkailupallo;Lentokone;Satelliitti;Piirakkavuoka
Salaisuudet|S|Mitä sanotaan, kun salaisuus lipsahtaa?|Hups;Hurraa;Hyvää huomenta;Kiitos||V|Minkä juoman resepti on lukittu Atlantassa holviin?|Coca-Colan;Guinnessin;Red Bullin;Jaffan
Vakoojan työkalut|S|Mihin vakooja piiloutuu näytelmässä?|Verhon taakse;Kakkuun;Kattilaan;Televisioon||V|Mitä CIA yritti 1960-luvulla kouluttaa vakoilijaksi mikrofonin kanssa?|Kissaa;Lehmää;Papukaijaa;Kultakalaa
Eläimet töissä|S|Mikä eläin auttaa poliisia?|Koira;Kana;Etana;Kultakala|sitting-dog;chicken;snail;clownfish|V|Mitä isot pussirotat on koulutettu haistamaan Kambodžassa?|Miinoja;Tryffeleitä;Timantteja;Vesivuotoja
Eläimet töissä 2|S|Kuka vahti ennen pihaa kovalla äänellä?|Koira;Kissa;Kani;Etana||V|Mitkä linnut tarun mukaan pelastivat Rooman kaakatuksellaan?|Hanhet;Kotkat;Varikset;Kanat
Eläimet oikeudessa|S|Kuka päättää oikeudessa?|Tuomari;Kokki;Klovni;Kapteeni||V|Mitä keskiajalla saatettiin haastaa oikeuteen ihmisten lisäksi?|Eläimiä;Pilviä;Taloja;Tähtiä
Uudenvuoden tavat|S|Mitä luvataan uutenavuotena ja unohdetaan tammikuussa?|Uudenvuodenlupaus;Läksyt;Nimi;Osoite||V|Montako viinirypälettä espanjalaiset syövät keskiyöllä uutenavuotena?|Kaksitoista;Kolme;Sata;Yhden
Uudenvuoden tavat 2|S|Mihin aikaan uusivuosi alkaa?|Keskiyöllä;Aamupalalla;Koulun jälkeen;Kahvitauolla||V|Mitä tanskalaiset rikkovat ystäviensä ovia vasten uutenavuotena?|Lautasia;Ikkunoita;Kananmunia;Tuoleja
Kuka keksi tämänkin?|S|Mitä pyörätuolilla, rullaluistimilla ja autolla on yhteistä?|Pyörät;Moottori;Siivet;Hattu||V|Mikä keksittiin yli 40 vuotta purkin jälkeen, vaikka sitä olisi tarvittu heti?|Purkinavaaja;Kansi;Etiketti;Hylly
Kuka keksi tämänkin 2|S|Mitä tarvitset, jos sataa?|Sateenvarjon;Aurinkolasit;Sukset;Uimapatjan|umbrella;sunglasses;skis;air-balloon|V|Mitä tulitikkuja aikaisemmin keksittiin?|Sytytin;Jääkaappi;Hehkulamppu;Leivänpaahdin
Tahattomat nerot|S|Kuka huusi: keksin sen! kylvyssä?|Arkhimedes;Batman;Mozart;Nalle Puh||V|Mikä syntyi, kun poika unohti limsansa ja tikun pakkaseen vuonna 1905?|Mehujää;Tikkari;Jäätelötuutti;Jäähile
Numerot huijaavat|S|Kumpi on enemmän: tusina munia vai kymmenen munaa?|Tusina;Kymmenen;Yhtä paljon;Riippuu kanasta||V|Montako ihmistä huoneessa pitää olla, että kahdella on todennäköisesti sama syntymäpäivä?|23;183;366;100
Hain maine|S|Kumpaa ihmisen kannattaa varoa kotona enemmän?|Liukasta kylpyhuonetta;Haita;Lohikäärmettä;Leijonaa||V|Montako luuta hailla on?|Ei yhtään;206;52;1000
Eläinten supervoimat|S|Kuka pystyy kävelemään katossa?|Kärpänen;Kana;Koira;Siili||V|Mikä mikroskooppinen eläin selviää jopa avaruuden tyhjiössä?|Karhukainen;Torakka;Rotta;Etana
Huijarit|S|Kenen nenä kasvaa, kun hän valehtelee?|Pinokkion;Peter Panin;Punahilkan;Nalle Puhin||V|Millä huijari Ponzin nimi on jäänyt kieleen?|Pyramidihuijauksesta;Korttitempusta;Pizzasta;Peruukista
Tekosyyt|S|Kuka söi läksyt vanhassa tekosyyssä?|Koira;Opettaja;Mummo;Hai|sitting-dog;teacher;rocking-chair;shark-jaws|V|Kuka nukkui pommiin kesken legendaarisen kilpailun, kun kilpikonna voitti?|Jänis;Kettu;Hiiri;Karhu
Suurin ja kaunein|S|Mikä näistä on oikeasti suurin?|Sinivalas;Norsu;Hirvi;T. rex|sperm-whale;elephant;deer;dinosaur-rex|V|Minkä kokoinen sinivalaan sydän on suunnilleen?|Golfauton;Jalkapallon;Bussin;Kahvikupin
Kadonneet|S|Mikä katoaa aina pyykkikoneeseen?|Toinen sukka;Koko kone;Naapuri;Ovi||V|Mitä Lontoon metron löytötavaroista on oikeasti löytynyt?|Tekohampaita;Elävä norsu;Kokonainen talo;Kuninkaan kruunu
Nimien nolot 2|S|Mikä näistä on oikea paikannimi Suomessa?|Äteritsiputeritsipuolilautatsijänkä;Pikku-Marsinkylä;Nakkivuori-Jokilaakso;Voivoivoila||V|Minkä nimiseen norjalaiseen kylään turistit matkustavat ottamaan kuvan asemakyltistä?|Hell;Ice;Oops;Troll
Leffamokat|S|Kuka jäi vahingossa jouluna yksin kotiin elokuvassa?|Kevin;Shrek;Nalle Puh;Harry Potter||V|Millä pieni poika houkuttelee E.T.:n esiin elokuvassa?|Karkeilla;Juustolla;Porkkanalla;Radiolla
Hovin elämää|S|Kuka nauratti kuningasta?|Narri;Kokki;Seppä;Vartija||V|Mikä hovin muoti alkoi, kun kuninkaan tukka harveni 1600-luvulla?|Peruukit;Silinterit;Huivit;Kypärät
Ämpärisota ja muut|S|Mitä tarvitaan lumisotaan?|Lumipalloja;Kananmunia;Tomaatteja;Haarniska||V|Mikä kapine jäi muistoksi kahden italialaisen kaupungin sodasta vuonna 1325?|Ämpäri;Lusikka;Hattu;Luuta
Sanat, jotka pettävät|S|Mitä keittiössä vatkain vatkaa?|Kermaa;Lattiaa;Kissaa;Uutisia||V|Mitä espanjan sana embarazada tarkoittaa, vaikka se kuulostaa nololta?|Raskaana;Nolostunut;Hukassa;Myöhässä
Turhat vempaimet|S|Mitä sateenvarjolla tehdään?|Pysytään kuivana;Keitetään puuroa;Soitetaan mummolle;Kalastetaan||V|Mitä lemmikkiä yhdysvaltalaiset ostivat yli miljoona kappaletta vuonna 1975?|Kiveä laatikossa;Muovista kanaa;Paristokissaa;Kuivattua kalaa
Kuuluisat viimeiset|S|Kuka jää piilosessa viimeiseksi?|Paras piiloutuja;Etsijä;Kukaan ei koskaan;Se, joka huutaa||V|Mikä kisa jäi kesken 54 vuodeksi, kunnes japanilainen palasi juoksemaan sen loppuun?|Olympiamaraton;Tour de France;Vasaloppet;Finlandia-hiihto
Hitaat ennätykset|S|Kumpi on hitaampi, etana vai kilpikonna?|Etana;Kilpikonna;Täsmälleen yhtä hitaat;Kumpikin lentää||V|Mitä australialaisessa kokeessa on odotettu tippuvaksi vuodesta 1927?|Pikeä;Hunajaa;Lyijyä;Karamellia
Varo, puree|S|Kumpi puree, jos sitä kiusaa?|Käärme;Tyyny;Omena;Sateenkaari|snake;bed;shiny-apple;rainbow-star|V|Mikä maa kieltää marsun pitämisen yksin, koska se käy yksinäiseksi?|Sveitsi;Ruotsi;Peru;Kanada
Kotitaikoja|S|Mitä tapahtuu, jos jätät jään lämpimään?|Se sulaa;Se kasvaa;Se lentää;Se muuttuu maidoksi||V|Miksi sipuli itkettää?|Siitä vapautuu ärsyttävää kaasua;Se on liian kylmä;Se on surullinen;Siinä on pippuria
Rohkeat temput|S|Mitä nuorallatanssija kävelee pitkin?|Köyttä;Kaidetta;Jokea;Kattilaa||V|Minkä kahden tornin välissä Philippe Petit käveli köydellä vuonna 1974?|World Trade Centerin;Petronas-tornien;Tower Bridgen;Kölnin tuomiokirkon
Pilailijat|S|Mitä huudetaan aprillipäivänä huijatulle?|Aprillia, syö silliä;Hyvää joulua;Pulla uunissa;Kiitos ja anteeksi||V|Mitä BBC väitti aprillipilassaan 1957 kasvavan puissa?|Spagettia;Juustoa;Setelirahaa;Sardiineja
`;

/** kuva Nimi; viisi harhaa */
export const SUURENNUS_RIVIT = `
octopus Mustekala;spider-alt Hämähäkki;crab Rapu;palm-tree Palmu;shrimp Katkarapu;ant Muurahainen
camel Kameli;horse-head Hevonen;cow Lehmä;kangaroo Kenguru;deer Peura;goat Vuohi
dragon-head Lohikäärme;dinosaur-rex Dinosaurus;croc-jaws Krokotiili;wolf-head Susi;horse-head Hevonen;parrot-head Papukaija
fox Kettu;squirrel Orava;wolf-head Susi;rabbit Jänis;mouse Hiiri;kangaroo Kenguru
grand-piano Piano;piano-keys Koskettimet;violin Viulu;drum Rumpu;sofa Sohva;farm-tractor Traktori
violin Viulu;guitar Kitara;spoon Lusikka;feather Sulka;umbrella Sateenvarjo;anchor Ankkuri
compass Kompassi;alarm-clock Herätyskello;car-wheel Rengas;sun Aurinko;dice-six-faces-five Noppa;full-pizza Pizza
alarm-clock Herätyskello;compass Kompassi;watch Rannekello;ladybug Leppäkerttu;ringing-bell Kello;photo-camera Kamera
photo-camera Kamera;tv Televisio;padlock Lukko;backpack Reppu;truck Kuorma-auto;microphone Mikrofoni
backpack Reppu;locked-chest Aarrearkku;house Talo;boots Saappaat;basket Kori;tv Televisio
locked-chest Aarrearkku;backpack Reppu;wooden-door Ovi;basket Kori;bread-slice Leipä;book-pile Kirjat
castle Linna;wood-cabin Mökki;lighthouse Majakka;modern-city Kaupunki;crown Kruunu;stairs-cake Kerroskakku
lighthouse Majakka;castle Linna;rocket Raketti;candle-light Kynttilä;flashlight Taskulamppu;camping-tent Teltta
stairs-cake Kerroskakku;castle Linna;drum Rumpu;present Paketti;cake-slice Kakkupala;crown Kruunu
ice-cream-cone Jäätelö;mushroom Sieni;balloons Ilmapallot;microphone Mikrofoni;carrot Porkkana;candle-light Kynttilä
mushroom Sieni;umbrella Sateenvarjo;palm-tree Palmu;acorn Terho;broccoli Parsakaali;snowman Lumiukko
butterfly Perhonen;bee Mehiläinen;bat Lepakko;sunflower Auringonkukka;feather Sulka;kite Leija
bee Mehiläinen;ant Muurahainen;ladybug Leppäkerttu;spider-alt Hämähäkki;butterfly Perhonen;bat Lepakko
rooster Kukko;chicken Kana;duck Ankka;parrot-head Papukaija;raven Korppi;swan Joutsen
gorilla Gorilla;monkey Apina;bear-head Karhu;lion Leijona;elephant Norsu;vintage-robot Robotti
lion Leijona;tiger-head Tiikeri;sunflower Auringonkukka;wolf-head Susi;bear-head Karhu;horse-head Hevonen
vintage-robot Robotti;tv Televisio;retro-controller Peliohjain;baby-face Vauva;house Talo;padlock Lukko
rocket Raketti;carrot Porkkana;lighthouse Majakka;pencil Kynä;feather Sulka;shark-jaws Hai
dutch-bike Polkupyörä;scooter Skootteri;sunglasses Aurinkolasit;farm-tractor Traktori;skateboard Rullalauta;cycling Pyöräilijä
teapot Teepannu;watering-can Kastelukannu;cooking-pot Kattila;snail Etana;duck Ankka;elephant Norsu
treasure-map Kartta;book-pile Kirjat;bread-slice Leipä;jigsaw-piece Palapelin pala;chocolate-bar Suklaa;window Ikkuna
jigsaw-piece Palapelin pala;turtle Kilpikonna;cookie Keksi;treasure-map Kartta;dice-six-faces-five Noppa;key Avain
campfire Nuotio;palm-tree Palmu;lion Leijona;wood-cabin Mökki;pine-tree Kuusi;sun Aurinko
crab Rapu;spider-alt Hämähäkki;scissors Sakset;turtle Kilpikonna;frog Sammakko;octopus Mustekala
turtle Kilpikonna;snail Etana;frog Sammakko;crab Rapu;mushroom Sieni;hedgehog Siili
snake Käärme;snail Etana;spring Jousi;banana Banaani;elephant Norsu;jumping-rope Hyppynaru
penguin Pingviini;raven Korppi;duck Ankka;owl Pöllö;dolphin Delfiini;panda Panda
monkey Apina;gorilla Gorilla;bear-head Karhu;kangaroo Kenguru;squirrel Orava;mouse Hiiri
cow Lehmä;pig Possu;horse-head Hevonen;goat Vuohi;panda Panda;sheep Lammas
pig Possu;cow Lehmä;mouse Hiiri;elephant Norsu;plug Pistoke;potato Peruna
rabbit Jänis;kangaroo Kenguru;squirrel Orava;mouse Hiiri;goat Vuohi;sheep Lammas
squirrel Orava;fox Kettu;rabbit Jänis;mouse Hiiri;feather Sulka;hedgehog Siili
kangaroo Kenguru;rabbit Jänis;deer Peura;dinosaur-rex Dinosaurus;horse-head Hevonen;mouse Hiiri
dolphin Delfiini;shark-jaws Hai;sperm-whale Valas;penguin Pingviini;banana Banaani;canoe Kanootti
polar-bear Jääkarhu;sheep Lammas;bear-head Karhu;wolf-head Susi;pig Possu;snowman Lumiukko
duck Ankka;swan Joutsen;chicken Kana;flamingo Flamingo;teapot Teepannu;boots Saappaat
spider-alt Hämähäkki;ant Muurahainen;crab Rapu;octopus Mustekala;snowflake-1 Lumihiutale;sun Aurinko
ladybug Leppäkerttu;mushroom Sieni;strawberry Mansikka;bee Mehiläinen;dice-six-faces-five Noppa;turtle Kilpikonna
bat Lepakko;raven Korppi;butterfly Perhonen;umbrella Sateenvarjo;mouse Hiiri;dragon-head Lohikäärme
swan Joutsen;flamingo Flamingo;duck Ankka;feather Sulka;sailboat Purjevene;snake Käärme
parrot-head Papukaija;owl Pöllö;rooster Kukko;eagle-head Kotka;dragon-head Lohikäärme;tiger-head Tiikeri
deer Peura;goat Vuohi;horse-head Hevonen;kangaroo Kenguru;pine-tree Kuusi;cow Lehmä
sheep Lammas;goat Vuohi;polar-bear Jääkarhu;rabbit Jänis;broccoli Parsakaali;pig Possu
shiny-apple Omena;tomato Tomaatti;cherry Kirsikat;potato Peruna;balloons Ilmapallot;lemon Sitruuna
banana Banaani;moon Kuu;corn Maissi;feather Sulka;lemon Sitruuna;canoe Kanootti
carrot Porkkana;ice-cream-cone Jäätelö;pencil Kynä;corn Maissi;rocket Raketti;pine-tree Kuusi
cactus Kaktus;broccoli Parsakaali;hedgehog Siili;pine-tree Kuusi;winter-gloves Lapaset;corn Maissi
sunflower Auringonkukka;sun Aurinko;lion Leijona;full-pizza Pizza;car-wheel Rengas;bee Mehiläinen
cherry Kirsikat;shiny-apple Omena;tomato Tomaatti;balloons Ilmapallot;ladybug Leppäkerttu;microphone Mikrofoni
palm-tree Palmu;pine-tree Kuusi;umbrella Sateenvarjo;feather Sulka;sunflower Auringonkukka;mushroom Sieni
bus Bussi;truck Kuorma-auto;steam-locomotive Höyryveturi;race-car Kilpa-auto;house Talo;tv Televisio
truck Kuorma-auto;bus Bussi;farm-tractor Traktori;steam-locomotive Höyryveturi;shopping-cart Ostoskärry;sofa Sohva
race-car Kilpa-auto;rocket Raketti;scooter Skootteri;truck Kuorma-auto;skateboard Rullalauta;sailboat Purjevene
scooter Skootteri;dutch-bike Polkupyörä;skateboard Rullalauta;farm-tractor Traktori;horse-head Hevonen;vacuum-cleaner Imuri
sailboat Purjevene;shark-jaws Hai;canoe Kanootti;camping-tent Teltta;kite Leija;swan Joutsen
drum Rumpu;stairs-cake Kerroskakku;cooking-pot Kattila;full-metal-bucket Ämpäri;basket Kori;crown Kruunu
trumpet Trumpetti;microphone Mikrofoni;violin Viulu;ice-cream-cone Jäätelö;whistle Pilli;watering-can Kastelukannu
retro-controller Peliohjain;tv-remote Kaukosäädin;phone Puhelin;photo-camera Kamera;sunglasses Aurinkolasit;dice-six-faces-five Noppa
umbrella Sateenvarjo;mushroom Sieni;bat Lepakko;kite Leija;camping-tent Teltta;flower-hat Hattu
scissors Sakset;key Avain;crab Rapu;sunglasses Aurinkolasit;comb Kampa;bowie-knife Veitsi
key Avain;padlock Lukko;spoon Lusikka;guitar Kitara;whistle Pilli;comb Kampa
hourglass Tiimalasi;drum Rumpu;light-bulb Lamppu;snowman Lumiukko;alarm-clock Herätyskello;trophy Pokaali
light-bulb Lamppu;balloons Ilmapallot;pear Päärynä;hourglass Tiimalasi;candle-light Kynttilä;ice-cream-cone Jäätelö
sunglasses Aurinkolasit;dutch-bike Polkupyörä;butterfly Perhonen;spyglass Kaukoputki;retro-controller Peliohjain;bat Lepakko
boots Saappaat;socks Sukat;ice-skate Luistin;winter-gloves Lapaset;teapot Teepannu;duck Ankka
bathtub Amme;sofa Sohva;canoe Kanootti;bed Sänky;cooking-pot Kattila;watering-can Kastelukannu
sofa Sohva;bed Sänky;bathtub Amme;bus Bussi;bread-slice Leipä;sheep Lammas
tooth Hammas;crown Kruunu;ghost Kummitus;octopus Mustekala;popcorn Popcorn;snowman Lumiukko
helicopter Helikopteri;rocket Raketti;bee Mehiläinen;dolphin Delfiini;farm-tractor Traktori;whisk Vispilä
hamburger Hampurilainen;stairs-cake Kerroskakku;drum Rumpu;turtle Kilpikonna;bread-slice Leipä;beehive Mehiläispesä
pineapple Ananas;palm-tree Palmu;acorn Terho;hedgehog Siili;corn Maissi;cactus Kaktus
unicorn Yksisarvinen;horse-head Hevonen;deer Peura;goat Vuohi;dragon-head Lohikäärme;kangaroo Kenguru
windmill Tuulimylly;lighthouse Majakka;castle Linna;helicopter Helikopteri;butterfly Perhonen;wood-cabin Mökki
accordion Haitari;piano-keys Koskettimet;book-pile Kirjat;sofa Sohva;drum Rumpu;comb Kampa
roller-skate Rullaluistin;ice-skate Luistin;boots Saappaat;skateboard Rullalauta;scooter Skootteri;race-car Kilpa-auto
jellyfish Meduusa;octopus Mustekala;umbrella Sateenvarjo;mushroom Sieni;ghost Kummitus;light-bulb Lamppu
seahorse Merihevonen;dragon-head Lohikäärme;horse-head Hevonen;snake Käärme;shrimp Katkarapu;double-fish Kalat
koala Koala;bear-face Karhu;panda Panda;monkey Apina;mouse Hiiri;sloth Laiskiainen
sloth Laiskiainen;monkey Apina;koala Koala;bear-head Karhu;gorilla Gorilla;squirrel Orava
capybara Kapybara;pig Possu;bear-face Karhu;mouse Hiiri;beaver Majava;hedgehog Siili
beaver Majava;squirrel Orava;capybara Kapybara;mouse Hiiri;rabbit Jänis;fox Kettu
bison Biisoni;cow Lehmä;bull Härkä;goat Vuohi;camel Kameli;horse-head Hevonen
bull Härkä;cow Lehmä;bison Biisoni;deer Peura;goat Vuohi;sheep Lammas
donkey Aasi;horse-head Hevonen;kangaroo Kenguru;rabbit Jänis;deer Peura;goat Vuohi
armadillo Vyötiäinen;turtle Kilpikonna;hedgehog Siili;snail Etana;crab Rapu;flying-beetle Kovakuoriainen
anteater Muurahaiskarhu;elephant Norsu;pig Possu;fox Kettu;bear-head Karhu;mouse Hiiri
axolotl Aksolotli;frog Sammakko;gecko Gekko;double-fish Kala;salamander Salamanteri;snake Käärme
gecko Gekko;salamander Salamanteri;frog Sammakko;croc-jaws Krokotiili;snake Käärme;turtle Kilpikonna
hummingbird Kolibri;butterfly Perhonen;bee Mehiläinen;dragonfly Sudenkorento;raven Korppi;owl Pöllö
toucan Tukaani;parrot-head Papukaija;raven Korppi;owl Pöllö;eagle-head Kotka;duck Ankka
ostrich Strutsi;flamingo Flamingo;swan Joutsen;camel Kameli;chicken Kana;kangaroo Kenguru
seagull Lokki;swan Joutsen;duck Ankka;raven Korppi;dove Kyyhky;penguin Pingviini
dove Kyyhky;seagull Lokki;chicken Kana;raven Korppi;owl Pöllö;parrot-head Papukaija
heron Haikara;flamingo Flamingo;swan Joutsen;ostrich Strutsi;duck Ankka;rooster Kukko
kiwi-bird Kiivilintu;chicken Kana;hedgehog Siili;mouse Hiiri;duck Ankka;penguin Pingviini
vulture Korppikotka;eagle-head Kotka;raven Korppi;owl Pöllö;parrot-head Papukaija;rooster Kalkkuna
walrus-head Mursu;polar-bear Jääkarhu;sperm-whale Valas;dolphin Delfiini;walrus-head Hylje;penguin Pingviini
sea-turtle Merikilpikonna;turtle Kilpikonna;crab Rapu;octopus Mustekala;dolphin Delfiini;jellyfish Meduusa
clownfish Vuokkokala;double-fish Kala;shark-jaws Hai;dolphin Delfiini;seahorse Merihevonen;octopus Mustekala
manta-ray Rausku;shark-jaws Hai;sperm-whale Valas;dolphin Delfiini;butterfly Perhonen;bat Lepakko
eel Ankerias;snake Käärme;double-fish Kala;earth-worm Mato;octopus Mustekala;shrimp Katkarapu
piranha Piraija;shark-jaws Hai;double-fish Kala;croc-jaws Krokotiili;dolphin Delfiini;eel Ankerias
angler-fish Merikrotti;double-fish Kala;shark-jaws Hai;octopus Mustekala;jellyfish Meduusa;frog Sammakko
giant-squid Jättiläiskalmari;octopus Mustekala;jellyfish Meduusa;shrimp Katkarapu;crab Rapu;spider-alt Hämähäkki
scorpion Skorpioni;crab Rapu;spider-alt Hämähäkki;ant Muurahainen;shrimp Katkarapu;flying-beetle Kovakuoriainen
centipede Tuhatjalkainen;caterpillar Toukka;snake Käärme;ant Muurahainen;earth-worm Mato;spider-alt Hämähäkki
praying-mantis Rukoilijasirkka;ant Muurahainen;dragonfly Sudenkorento;spider-alt Hämähäkki;bee Mehiläinen;cricket Heinäsirkka
dragonfly Sudenkorento;butterfly Perhonen;bee Mehiläinen;hummingbird Kolibri;airplane Lentokone;helicopter Helikopteri
caterpillar Toukka;centipede Tuhatjalkainen;snail Etana;earth-worm Mato;snake Käärme;ladybug Leppäkerttu
triceratops-head Triceratops;dinosaur-rex T. rex;dragon-head Lohikäärme;croc-jaws Krokotiili;elephant Norsu;goat Vuohi
pterodactylus Lentolisko;bat Lepakko;dragon-head Lohikäärme;eagle-head Kotka;raven Korppi;butterfly Perhonen
diplodocus Pitkäkaula;dinosaur-rex T. rex;camel Kameli;elephant Norsu;snake Käärme;croc-jaws Krokotiili
velociraptor Velociraptor;dinosaur-rex T. rex;chicken Kana;kangaroo Kenguru;croc-jaws Krokotiili;ostrich Strutsi
banjo Banjo;guitar Kitara;violin Viulu;tennis-racket Tennismaila;saucepan Paistinpannu;drum Rumpu
saxophone Saksofoni;trumpet Trumpetti;flute Huilu;tuba Tuuba;umbrella Sateenvarjo;microphone Mikrofoni
harp Harppu;violin Viulu;guitar Kitara;grand-piano Piano;sailboat Purjevene;comb Kampa
tuba Tuuba;trumpet Trumpetti;saxophone Saksofoni;teapot Teepannu;hunting-horn Torvi;full-metal-bucket Ämpäri
drum-kit Rumpusetti;drum Rumpu;grand-piano Piano;cooking-pot Kattila;full-metal-bucket Ämpäri;car-wheel Rengas
maracas Marakassit;ice-cream-cone Jäätelö;spoon Lusikka;balloons Ilmapallot;bowling-pin Keila;tennis-racket Tennismaila
headphones Kuulokkeet;spectacles Silmälasit;umbrella Sateenvarjo;horseshoe Hevosenkenkä;magnet Magneetti;stethoscope Stetoskooppi
rotary-phone Puhelin;alarm-clock Herätyskello;pocket-radio Radio;tv Televisio;teapot Teepannu;calculator Kassakone
laptop Läppäri;tv Televisio;book-pile Kirjat;suitcase Matkalaukku;window Ikkuna;keyboard Näppäimistö
joystick Ohjaussauva;retro-controller Peliohjain kahvoilla;lever Vipu;microphone Mikrofoni;spiral-lollipop Tikkari;plunger Imukuppi
washing-machine Pesukone;tv Televisio;fridge Jääkaappi;toaster Leivänpaahdin;drum Rumpu;gas-stove Uuni
fridge Jääkaappi;wooden-door Ovi;washing-machine Pesukone;lockers Vaatekaappi;locked-chest Arkku;tv Televisio
toaster Leivänpaahdin;washing-machine Pesukone;pocket-radio Radio;suitcase Matkalaukku;mailbox Postilaatikko;bread-slice Leipä
blender Tehosekoitin;watering-can Kastelukannu;teapot Teepannu;vacuum-cleaner Imuri;lighthouse Majakka;coffee-mug Muki
whisk Vispilä;fork-knife-spoon Haarukka;broom Luuta;air-balloon Kuumailmapallo;tennis-racket Tennismaila;light-bulb Lamppu
ladle Kauha;spoon Lusikka;guitar Kitara;tennis-racket Tennismaila;umbrella Sateenvarjo;golf-flag Golfmaila
dough-roller Kaulin;baseball-bat Pesäpallomaila;candle-light Kynttilä;flashlight Taskulamppu;pencil Kynä;carrot Porkkana
corkscrew Korkkiruuvi;key Avain;scissors Sakset;screwdriver Ruuvimeisseli;spring Jousi;fishing-hook Ongenkoukku
stapler Nitoja;scissors Sakset;croc-jaws Krokotiili;mouse Hiiri;measure-tape Mittanauha;claw-hammer Vasara
paper-clip Klemmari;key Avain;safety-pin Hakaneula;snake Käärme;spring Jousi;fishing-hook Ongenkoukku
fountain-pen Mustekynä;pencil Kynä;rocket Raketti;screwdriver Ruuvimeisseli;carrot Porkkana;candle-light Kynttilä
paint-roller Maalitela;claw-hammer Vasara;broom Luuta;dough-roller Kaulin;toothbrush Hammasharja;comb Kampa
ladder Tikkaat;stairs Portaat;wooden-fence Aita;bookshelf Kirjahylly;rake Harava;comb Kampa
hand-saw Saha;comb Kampa;bowie-knife Veitsi;scissors Sakset;key Avain;shark-jaws Hai
chainsaw Moottorisaha;guitar Kitara;hand-saw Saha;farm-tractor Ruohonleikkuri;vacuum-cleaner Imuri;shark-jaws Hai
rake Harava;comb Kampa;broom Luuta;fork-knife-spoon Haarukka;trench-spade Lapio;tennis-racket Tennismaila
trench-spade Lapio;spoon Lusikka;tennis-racket Tennismaila;broom Luuta;rake Harava;paddles Mela
air-balloon Kuumailmapallo;balloons Ilmapallot;light-bulb Lamppu;ice-cream-cone Jäätelö;parachute Laskuvarjo;umbrella Sateenvarjo
zeppelin Ilmalaiva;submarine Sukellusvene;rocket Raketti;airplane Lentokone;banana Banaani;sperm-whale Valas
submarine Sukellusvene;zeppelin Ilmalaiva;sperm-whale Valas;double-fish Kalat;canoe Kanootti;rocket Raketti
speed-boat Moottorivene;sailboat Purjevene;canoe Kanootti;race-car Kilpa-auto;shark-jaws Hai;sperm-whale Valas
ambulance Ambulanssi;bus Bussi;truck Kuorma-auto;police-car Poliisiauto;race-car Kilpa-auto;farm-tractor Traktori
police-car Poliisiauto;race-car Kilpa-auto;ambulance Ambulanssi;bus Bussi;truck Kuorma-auto;scooter Skootteri
tow-truck Hinausauto;truck Kuorma-auto;farm-tractor Traktori;bulldozer Puskutraktori;bus Bussi;steam-locomotive Juna
bulldozer Puskutraktori;farm-tractor Traktori;truck Kuorma-auto;tow-truck Hinausauto;forklift Trukki;steamroller Panssarivaunu
forklift Trukki;farm-tractor Traktori;bulldozer Puskutraktori;shopping-cart Ostoskärry;scooter Skootteri;truck Kuorma-auto
kick-scooter Potkulauta;dutch-bike Polkupyörä;skateboard Rullalauta;scooter Skootteri;unicycle Yksipyöräinen;roller-skate Rullaluistin
unicycle Yksipyöräinen;dutch-bike Polkupyörä;kick-scooter Potkulauta;juggler Jonglööri;car-wheel Rengas;clown Klovni
caravan Asuntovaunu;bus Bussi;truck Kuorma-auto;wood-cabin Mökki;house Talo;tow-truck Hinausauto
space-shuttle Avaruussukkula;airplane Lentokone;rocket Raketti;ufo Ufo;helicopter Helikopteri;sperm-whale Valas
satellite Satelliitti;rocket Raketti;ufo Ufo;windmill Tuulimylly;radio-tower Radiomasto;butterfly Perhonen
igloo Iglu;camping-tent Teltta;house Talo;mushroom Sieni;snowman Lumiukko;castle Linna
tipi Kota;camping-tent Teltta;pine-tree Kuusi;igloo Iglu;house Talo;lighthouse Majakka
pagoda Pagodi;castle Linna;house Talo;lighthouse Majakka;stairs-cake Kerroskakku;pine-tree Kuusi
barn Lato;house Talo;wood-cabin Mökki;castle Linna;church Kirkko;igloo Iglu
treehouse Puumaja;pine-tree Kuusi;wood-cabin Mökki;house Talo;castle Linna;palm-tree Palmu
church Kirkko;castle Linna;lighthouse Majakka;house Talo;barn Lato;windmill Tuulimylly
greenhouse Kasvihuone;house Talo;barn Lato;wood-cabin Mökki;igloo Iglu;window Ikkuna
factory Tehdas;house Talo;castle Linna;church Kirkko;barn Lato;modern-city Kaupunki
observatory Tähtitorni;igloo Iglu;lighthouse Majakka;castle Linna;church Kirkko;mushroom Sieni
well Kaivo;full-metal-bucket Ämpäri;wood-cabin Mökki;house Talo;castle Linna;camping-tent Teltta
hot-dog Hodari;hamburger Hampurilainen;banana Banaani;corn Maissi;carrot Porkkana;bread-slice Leipä
french-fries Ranskalaiset;popcorn Popcorn;cake-slice Kakkupala;ice-cream-cone Jäätelö;candle-light Kynttilät;pencil Kynät
croissant Voisarvi;banana Banaani;moon Kuu;cheese-wedge Juusto;bread-slice Leipä;pretzel Rinkeli
pretzel Rinkeli;croissant Voisarvi;donut Donitsi;cookie Keksi;hearts Sydän;bread-slice Leipä
cupcake Kuppikakku;ice-cream-cone Jäätelö;cake-slice Kakkupala;mushroom Sieni;cupcake Muffinssi;donut Donitsi
ice-pop Mehujää;ice-cream-cone Jäätelö;spiral-lollipop Tikkari;candle-light Kynttilä;ice-pop Puikko;carrot Porkkana
watermelon Vesimeloni;orange Appelsiini;shiny-apple Omena;beach-ball Rantapallo;full-pizza Pizza;tomato Tomaatti
grapes Viinirypäleet;cherry Kirsikat;balloons Ilmapallot;strawberry Mansikka;raspberry Vadelma;pineapple Ananas
pear Päärynä;shiny-apple Omena;avocado Avokado;light-bulb Lamppu;lemon Sitruuna;guitar Kitara
orange Appelsiini;shiny-apple Omena;tomato Tomaatti;lemon Sitruuna;beach-ball Rantapallo;sun Aurinko
avocado Avokado;pear Päärynä;big-egg Kananmuna;shiny-apple Omena;potato Peruna;guitar Kitara
pumpkin Kurpitsa;orange Appelsiini;tomato Tomaatti;shiny-apple Omena;beach-ball Rantapallo;full-pizza Pizza
garlic Valkosipuli;leek Sipuli;mushroom Sieni;ghost Kummitus;candle-light Kynttilä;fluffy-cloud Pilvi
chili-pepper Chili;carrot Porkkana;banana Banaani;strawberry Mansikka;candle-light Kynttilä;cherry Kirsikka
peanut Maapähkinä;potato Peruna;acorn Terho;cookie Keksi;footprint Jalanjälki;snail Etana
sushis Sushi;donut Donitsi;cake-slice Kakkupala;cookie Keksi;bread-slice Leipä;car-wheel Rengas
tacos Taco;pizza-slice Pizzapala;cheese-wedge Juusto;sandwich Patonki;moon Kuu;bread-slice Leipä
bell-pepper Paprika;tomato Tomaatti;shiny-apple Omena;strawberry Mansikka;hearts Sydän;cherry Kirsikka
aubergine Munakoiso;banana Banaani;pickle Kurkku;carrot Porkkana;avocado Avokado;pear Päärynä
cabbage Kaali;broccoli Parsakaali;flower-pot Kukkaruukku;brain Aivot;sunflower Auringonkukka;shiny-apple Omena
leek Purjo;carrot Porkkana;broccoli Parsakaali;corn Maissi;banana Banaani;palm-tree Palmu
coconuts Kookospähkinä;beach-ball Rantapallo;shiny-apple Omena;potato Peruna;tennis-ball Keilapallo;acorn Terho
high-heel Korkokenkä;boots Saappaat;running-shoe Lenkkari;slippers Tohvelit;ice-skate Luistin;flip-flops Varvastossut
cowboy-boot Cowboysaapas;boots Saappaat;ice-skate Luistin;high-heel Korkokenkä;running-shoe Lenkkari;socks Sukat
sombrero Sombrero;flower-hat Kukkahattu;top-hat Silinteri;crown Kruunu;umbrella Sateenvarjo;party-hat Juhlahattu
top-hat Silinteri;crown Kruunu;sombrero Sombrero;full-metal-bucket Ämpäri;cupcake Kuppikakku;magic-hat Taikurin hattu
winter-hat Pipo;flower-hat Kukkahattu;crown Kruunu;cupcake Kuppikakku;ice-cream-cone Jäätelö;ringing-bell Kello
tiara Tiara;crown Kruunu;comb Kampa;necklace Kaulakoru;big-diamond-ring Sormus;flower-hat Kukkahattu
bow-tie Rusetti;butterfly Perhonen;tie Solmio;spiral-lollipop Karkki;sunglasses Aurinkolasit;bat Lepakko
`;

/** kuvat | aihe */
export const PIIRRA_RIVIT = `
elevator cow|Lehmä jumissa hississä
clown sleepy|Väsynyt klovni
baby-face steering-wheel|Vauva ajaa rekkaa
sheep comb|Lammas kampaajalla
donut flashlight|Donitsi pimeässä
vintage-robot heart-organ|Rakastunut robotti
ant weight|Muurahainen kantaa pianoa
kangaroo backpack|Kengurulla on liikaa tavaraa
crab scissors|Rapu parturina
*penguin santa-hat|Pingviini joulupukin apulaisena
*pine-tree run|Karannut joulukuusi
elephant ballerina-shoes|Norsu balettitunnilla
shark-jaws sunglasses|Hai lomamatkalla
hedgehog pillow|Siili etsii tyynyä
octopus boots|Mustekala kenkäkaupassa
lion socks|Leijona ja kutittavat sukat
snail rocket|Etana avaruusraketissa
mouse cheese-wedge|Hiiri asuu juustossa
fox chicken|Kettu ja kana parhaina kavereina
crab soccer-ball|Rapu maalivahtina
dragon-head ice-cube|Lohikäärme palelee
croc-jaws tooth|Krokotiilin irtohammas
swan mirror-mirror|Joutsen ihailee itseään peilistä
turtle parachute|Kilpikonna hyppää laskuvarjolla
gorilla baby-face|Gorilla hoitaa vauvaa
bat flashlight|Lepakko pelkää pimeää
spider-alt socks|Hämähäkki pukee sukkia
rooster alarm-clock|Kukko unohti herättää
rabbit magic-hat|Jänis ei mahdu taikahattuun
wolf-head sheep|Susi lampaan puvussa
cow violin|Lehmä soittaa viulua
snake winter-hat|Käärmeellä on pipo
clown dutch-bike|Klovni pienellä pyörällä
sun snowing|Aurinko palelee
banana monkey|Banaani pakenee apinaa
tomato race-car|Tomaatti kilpa-ajajana
cookie bathtub|Keksi ui maidossa
donut car-wheel|Auton renkaina donitsit
cheese-wedge moon|Kuu on tehty juustosta
potato sofa|Peruna makaa sohvalla
socks feathered-wing|Lentävä sukka
tv popcorn|Televisio syö popcornia
bus swimfins|Bussi uimassa
farm-tractor bathtub|Traktori kylvyssä
volcano ice-cream-cone|Tulivuori purkaa jäätelöä
rocket banana|Banaaniraketti
tooth toothbrush|Hammas harjaa itseään
mouse elephant|Hiiri kantaa norsua
*cookie run|Karannut piparkakku
*deer sunglasses|Poro etelänmatkalla
*snowman sofa|Lumiukko mummon sohvalla
sitting-dog bathtub|Koira ei halua kylpyyn
duck umbrella|Ankka ei halua kastua
deer bandana|Kirahvin pitkä kaulahuivi
elephant mouse|Norsu pelkää hiirtä
octopus juggler|Mustekala jongleeraa
rocket pizza-slice|Pizzalähetti avaruudessa
snowman hot-surface|Lumiukko saunassa
pine-tree sunglasses|Kuusi lomalla
shiny-apple earth-worm|Omenassa asuu mato
banana canoe|Banaanivene
ice-cream-cone run|Juokseva jäätelö
hamburger stairs-cake|Liian korkea hampurilainen
sofa canoe|Sohva soutuveneenä
alarm-clock run|Kello juoksee
phone banana|Banaanipuhelin
unicycle elephant|Norsu yksipyöräisellä
steam-locomotive stairs-cake|Kakkujuna
bus sheep|Lammasbussi
helicopter cow|Lehmä helikopterissa
submarine double-fish|Sukellusvene kalakoulussa
lighthouse cat|Kissa majakanvartijana
snowboard sitting-dog|Koira lumilaudalla
vintage-robot chef-toque|Robottikokki
beard skateboard|Vaari skeittaa
baby-face crown|Vauvakuningas
witch-flight vacuum-cleaner|Noita imurin kyydissä
mounted-knight snail|Ritari etanan selässä
ninja-head banana|Banaaniniinja
viking-head canoe|Viikinki kanootissa
clown bathtub|Klovni kylvyssä
mermaid surf-board|Merenneito surffaa
teacher dinosaur-rex|Dinosaurus opettajana
doctor-face bear-face|Nalle lääkärissä
chef-toque noodles|Spagettivuori
police-car duck|Ankkapoliisi
ballerina-shoes pig|Tanssiva virtahepo
skier penguin|Pingviini hyppää mäkeä
pool-dive duck|Ankka uimakoulussa
soccer-ball elephant|Norsu maalivahtina
jumping-rope earth-worm|Mato hyppää narua
bouncing-spring elephant|Norsu trampoliinilla
kid-slide deer|Kirahvi liukumäessä
sunglasses shark-jaws|Hai aurinkorasvalla
hot-surface deer|Hirvi saunassa
alien-stare cow|Avaruusolento lypsää lehmää
bridge troll|Peikko sillan alla
tiara frog|Prinsessa suutelee sammakkoa
wolf-head flower-hat|Susi mummon yöpaidassa
pumpkin pumpkin|Kurpitsavaunut
*gingerbread-man gas-stove|Piparkakkuukko karkaa uunista
cat yarn|Kissa ja lankakerä
volcano hot-dog|Makkaranpaisto tulivuorella
fishing-pole boots|Kalastaja saa saappaan
monkey banana-peel|Apina liukastuu banaaninkuoreen
ufo cow|Ufo vie lehmän
turtle rocket|Kilpikonna rakettireppu selässä
treasure-map pirate-hat|Aarrekartta
island palm-tree|Autio saari
ladder cat|Kissa puussa
djinn djinn|Taikalampun henki
kite tree-branch|Leija jäi puuhun
cow surf-board|Lehmä surffaa
camel skis|Kameli hiihtää
pizza-slice surf-board|Pizza surffaa
carrot boxing-glove|Vihainen porkkana
snowman sun|Lumiukko ja liian kuuma päivä
pencil run|Kynä karkaa koulusta
moon sleepy|Kuu ei saa unta
tooth key|Hammas lukitsi itsensä ulos
double-fish umbrella|Kala pelkää vettä
potato bed|Peruna nukkuu päiväunia
sperm-whale bathtub|Valas liian pienessä ammeessa
raven key|Korppi hukkasi avaimet
goat stairs-cake|Vuohi syö hääkakun
money-stack|Mummo ryöstää pankin rollaattorilla
cat|Kissa erottaa isännän töistä
shark-jaws|Hai myöhästyy bussista
vampire-dracula|Vampyyri hammaslääkärissä
dragon-head|Lohikäärme polttaa vahingossa kakun
horse-head|Hevonen ratsastaa ihmisellä
duck|Ankka pidättää poliisin
seagull|Lokki ryöstää jäätelökioskin
cow|Lehmät äänestävät maanviljelijän ulos
sheep|Lammas leikkaa kampaajan hiukset
goat|Vuohi söi morsiamen hunnun
bear-head|Karhu varasti teltan ja nukkuu siinä
hedgehog|Siili ilmapallotehtaan johtajana
elephant|Norsu piiloutuu lampun taakse
snail|Etana saa ylinopeussakon
octopus|Mustekala häviää kivi, paperi, sakset
sitting-dog|Koira vie isäntää remmissä
penguin|Pingviini tilaa kylmää keittoa
pig|Possu syö ravintolassa kasvisruokaa
wolf-head|Susi pyytää mummolta anteeksi
ghost|Kummitus pelästyy omaa pyykkiään
mummy-head|Muumio jäi kiinni oveen ja purkautuu
skeleton|Luuranko odottaa jonossa liian kauan
werewolf|Ihmissusi kampaamossa täysikuun aikaan
witch-flight|Noita saa parkkisakon luudasta
wizard-face|Velho muutti itsensä nakiksi
djinn|Lampunhenki soittaa asiakaspalveluun
giant|Jättiläinen istuu vahingossa kylän päälle
queen-crown|Kuningatar voittaa mutapainin
mounted-knight|Ritari taistelee pesukonetta vastaan
viking-head|Viikinki aurinkorasvassa hotellilla
pirate-hat|Merirosvo joutuu toimistotöihin
ninja-head|Ninja kompastuu omaan jalkaansa
astronaut-helmet|Astronautti unohti avaimet Kuuhun
alien-stare|Avaruusolennot kaappaavat väärän mummon
ufo|Ufo saa parkkisakon torilla
vintage-robot|Robotti itkee sipulia pilkkoessaan
clown|Klovni kiusaantuu omista kengistään
teacher|Opettaja jää kiinni lunttaamisesta
doctor-face|Lääkäri pelkää piikkejä
police-badge|Poliisi juoksee donitsin perässä
fire-extinguisher|Palomies sytyttää kakun liekinheittimellä
chef-toque|Kokki piiloutuu nälkäisiltä asiakkailta
baby-face|Vauva johtaa kokousta
baby-face|Vauva laittaa isän jäähylle
beard|Vaari jäi jumiin liukumäkeen
beard|Vaari voittaa breikkikisan
rocking-chair|Mummo ajaa moottorikelkkaa korkokengissä
mirror-mirror|Peilikuva kieltäytyy yhteistyöstä
toaster|Leivänpaahdin hyökkää aamiaisella
washing-machine|Pesukone syö isän housut jalasta
vacuum-cleaner|Imuri karkasi matto suussa
fridge|Jääkaappi vartioi viimeistä kakkupalaa
sofa|Sohva nieli serkun
alarm-clock|Herätyskello juoksee vihaista miestä karkuun
elevator|Neljä painijaa ja viulisti hississä
bathtub|Kylpyamme lähtee merelle isä kyydissä
toothbrush|Hammasharja näkee painajaista
socks|Sukkapari riitelee kuivaustelineellä
umbrella|Sateenvarjo nostaa tädin ilmaan
smartphone|Mies kävelee järveen puhelinta katsoen
tv|Televisio katsoo perhettä ja nauraa
full-pizza|Pizza jakaa itsensä epäreilusti
banana|Banaani liukastuu ihmiseen
carrot|Porkkana ottaa lumiukolta nenän takaisin
potato|Peruna salilla ennen ranskalaisia
broccoli|Parsakaali jahtaa lapsia
fried-eggs|Muna pelästyy paistinpannua
hot-dog|Nakkisämpylä pakenee koiraa
ice-cream-cone|Jäätelö rantalomalla, huono idea
cheese-wedge|Hiiret kantavat juustoa kultatuolissa
garlic|Valkosipuli yrittää saada ystäviä
cake-slice|Kakusta hyppää väärä ihminen
bee|Mehiläinen on allerginen kukille
spider-alt|Hämähäkki kiljuu nähdessään ihmisen
ant|Muurahaiset varastavat piknikin ja mummon
snake|Käärme solmussa jumppatunnilla
deer|Kirahvi matalassa saunassa
crab|Rapu yrittää kävellä suoraan
turtle|Kilpikonna myöhästyy omilta synttäreiltään
sloth|Laiskiainen palotarkastajana
flamingo|Flamingo horjahtaa ryhmäkuvassa
ostrich|Strutsi pää väärässä reiässä
rooster|Kukko nukkui pommiin, koko kylä myöhässä
owl|Pöllö saa sakon metelöinnistä
bat|Lepakko nukkuu hotellissa oikein päin
rabbit|Kani vetää taikurin hatusta
squirrel|Orava unohti, mihin piilotti auton
mole|Myyrä nousee golfkentälle väärään aikaan
beaver|Majava söi laiturin sinun altasi
walrus-head|Mursu partaveitsen kanssa
polar-bear|Jääkarhu osti villapaidan alennuksesta
gorilla|Gorilla balettikengissä, kukaan ei naura
lion|Leijona on kasvissyöjä mutta ei kerro
tiger-head|Tiikeri piiloutuu seeprojen sekaan
wolf-howl|Susi ulvoo karaokessa
bull|Härkä posliinikaupan kassalla
donkey|Aasi kieltäytyy, ja koko kylä odottaa
parrot-head|Papukaija paljastaa salaisuuden vieraille
vulture|Korppikotka odottaa pizzalähettiä
chicken|Kana munii neliskanttisen munan
swan|Joutsen tappelee polkuveneen kanssa
double-fish|Kala onkii ihmistä
fishing-pole|Kalastaja sai saaliiksi vaimonsa hatun
sperm-whale|Valas jäi jumiin uimahallin putkeen
mermaid|Merenneito ostaa kenkiä
submarine|Sukellusveneessä on auki ikkuna
sinking-ship|Kapteeni unohti laivan laituriin
airplane|Lentäjä kysyy matkustajilta tietä
helicopter|Helikopteri kampaa kaikkien tukat pystyyn
bus|Bussikuski jäi itse pysäkille
steam-locomotive|Juna väistää mummoa eikä toisinpäin
farm-tractor|Traktori drive-in-kaistalla
race-car|Kilpa-ajaja jumissa liikennevaloissa
tow-truck|Hinausauto hinaa hinausautoa
hand-truck|Kolme miestä ja piano portaissa
ladder|Mies maalasi itsensä kattoon
hand-saw|Mies sahaa oksaa, jolla istuu
claw-hammer|Vasara osui peukaloon, koko talo hyppää
paint-roller|Koira maalattiin vahingossa siniseksi
screwdriver|Tuoli koottiin väärin ja nyt se kävelee
treehouse|Puumajassa asuu nyt pomo
camping-tent|Teltta pystytettiin karhun päälle
campfire|Nuotio, johon satoi vain yhden pilven verran
canoe|Kanootti, jossa kumpikin meloo eri suuntaan
igloo|Iglussa liian kova sauna
snowman|Lumiukko kilpajuoksussa kevättä vastaan
snowing|Mummo voittaa lumisodan yksin
skis|Hiihtäjä halaa puuta vauhdissa
sun|Aurinko polttaa itse itsensä
moon|Kuu pyytää hiljaisuutta kello kaksi
fluffy-cloud|Pilvi sataa vain yhden miehen päälle
lightning-arc|Salama osuu uuteen kampaukseen
tornado|Tornado siivosi lastenhuoneen
volcano|Tulivuori yskäisee pahimmalla hetkellä
desert|Mies ryömii aavikolla jäätelöauton perässä
island|Autiolla saarella on jono
treasure-map|Aarrekartta vie omalle takapihalle
open-treasure-chest|Aarrearkussa on lappu: olin täällä ensin
castle|Linnan vallihaudassa vesijumppa
throne-king|Valtaistuimella istuu kana
crown|Kruunu jäi korviin kiinni
catapult|Katapultti lähettää postia
cannon|Ihmistykki tähtäsi väärään telttaan
magic-hat|Taikuri kadotti oman vatsansa
drama-masks|Näytelmässä puu unohti vuorosanansa
microphone|Rokkitähti kiittää väärää kaupunkia
violin|Viulisti sahaa viulun kahtia
grand-piano|Piano putoaa, soittaja soittaa yhä
drum-kit|Rumpali kirjaston hiljaisessa salissa
ballerina-shoes|Balettitanssija ja banaaninkuori
boxing-glove|Nyrkkeilijät halaavat liian pitkään
soccer-ball|Maalivahti nukahti riippumattoon maalissa
goal-keeper|Maalissa on norsu, eikä kukaan valita
weight-lifting-up|Painonnostaja ei saa hillopurkkia auki
golf-flag|Golfpallo putosi vaarin kahviin
podium-winner|Voittaja jäi ainoana maaliin saamatta mitalia
juggler|Jonglööri heitti liian monta kissaa
unicycle|Yksipyöräinen kuljettaa muuttokuormaa
parachute|Laskuvarjohyppääjä laskeutuu häihin
ring|Sulhanen pudottaa sormuksen kakkuun
stairs-cake|Hääkakku kaatuu hidastettuna
photo-camera|Ryhmäkuva, jossa kaikki räpäyttivät
envelope|Postinkantaja ja kolme vihaista hanhea
sherlock-holmes|Etsivä etsii suurennuslasiaan
handcuffs|Varas jäi kiinni omaan ansaansa
prisoner|Vanki kaivoi tunnelin vartijan olohuoneeseen
spy|Vakooja valepartoineen lastenjuhlissa
hidden|Mies piiloutui verhon taakse, kengät näkyvät
time-bomb|Pommiryhmä purkaa munakelloa
unlit-bomb|Roisto painoi väärää nappia
bunker|Salainen tukikohta, jossa on ovikello
matryoshka-dolls|Isoäidin sisällä on pienempi isoäiti
dinosaur-rex|T. rex yrittää taputtaa käsiään
dinosaur-rex|Dinosaurus löytää väärän vuosisadan
triceratops-head|Dinosaurus parturissa sarvien kanssa
dinosaur-egg|Muna kuoriutui, ja sisällä oli setä
moai|Kivipatsas saa hihityskohtauksen
stone-bust|Patsas karkaa jalustaltaan kahville
stone-sphere|Mies pakenee jättimäistä lihapullaa
egyptian-pyramids|Pyramidi rakennettiin väärinpäin
greek-temple|Temppelin pylväs lähti lounaalle
factory|Tehdas, joka valmistaa pelkkiä vasempia kenkiä
cactus|Kaktus haluaa halata, kukaan ei halua
flower-pot|Kukka kastelee mummoa
sunflower|Auringonkukka kääntyi väärän miehen puoleen
tree-branch|Puu halaa halaajaa liian lujaa
pumpkin|Kurpitsa pukeutui ihmiseksi
mushroom|Sieni juoksee sienestäjää karkuun
well|Kaivosta kuuluu: varattu
exit-door|Mies vetää ovea, jossa lukee TYÖNNÄ
elevator|Hissi vie aina naapurin olohuoneeseen
bed|Sängyn alla hirviö pyytää hiljaisuutta
haunting|Kummitustalo myydään, kummitus esittelee
sleepy|Uneliain vartija ikinä
sleeping-bag|Makuupussikisa ylämäkeen
bathtub|Kolme lehmää samassa kylpyammeessa
scales|Hiiri ja norsu keinulaudalla
tree-swing|Pomo jäi vauvakeinuun jumiin
kid-slide|Koko hallitus liukumäessä
carousel|Karusellihevonen karkasi kesken kyydin
popcorn|Popcornkone täytti koko elokuvateatterin
film-projector|Hirviö itkee rakkauselokuvassa
gingerbread-man|Piparkakku-ukko söi leipurin
marshmallows|Vaahtokarkit pakenevat nuotiota
honey-jar|Karhu jäi pää edellä hunajapurkkiin
milk-carton|Lehmä juo kahvinsa mustana
coffee-cup|Kahvikuppi, joka huutaa: herätys
teapot|Teekutsut, joista tuli ruokasota
ketchup|Ketsuppipullo räjähti hääpukuun
noodles|Spagetti solmi syöjän kengät yhteen
chili-pepper|Mies söi chilin ja syöksyy avaruuteen
pineapple|Ananas eksyi pizzan päälle ja häpeää
backpack|Koululainen repun sisällä, reppu selässä
book-pile|Kirjastonhoitaja huutaa: hiljaa
calculator|Laskin ei suostu laskemaan enää
pencil|Kynä piirtää viikset johtajalle
world|Maapallo vei itse itsensä lomalle
rocket|Raketti lähti ilman ketään
satellite|Satelliitti kuvaa vain yhtä kissaa
space-suit|Astronautti yrittää niistää nenänsä kypärässä
comet-spark|Komeetta myöhästyi maailmanlopusta
*santa-hat|Joulupukki jäi jumiin savupiippuun
*deer|Poro ajaa rekeä, Pukki vetää
*pine-tree|Joulukuusi pakenee perhettä
*present|Paketti avaa lapsen
*pointy-hat|Tonttu lahjoo toista tonttua piparilla
*gingerbread-man|Piparkakkutalo saa homeongelman
monkey|Apina leikkii lääkäriä ja lääkäri pelkää
troll|Peikko perii tietullia liian isolta autolta
baby-face|Vauva kiipeää pilvenpiirtäjään
watermelon|Vesimeloni pyörii alamäkeen torin läpi
deer|Kirahvi kurkistaa ylimmän kerroksen ikkunasta
*snowman|Lumiukko joutui joulusaunaan
*santa-hat|Joulupukki väärässä talossa keskellä kesää
`;

export const SUTKAUS_RIVIT = `
Mitä dinosaurus sanoisi hammaslääkärille?
Huonoin aihe synttärijuhlille
Mitä karhu ajattelee, kun se herää talviunilta?
Huonoin paikka piilosille
Hassuin syy myöhästyä koulusta tai töistä
Mikä oikeasti asuu sängyn alla?
Mitä avaruusolento kysyisi ensimmäisenä?
Huonoin neuvo, jonka voi antaa
Mitä hevonen tekisi kännykällä?
Maailman surkein supervoima
Huonoin lause aloittaa puhe häissä
Asia, jota ei koskaan pitäisi heittää mummolan ikkunasta
Miksi kana oikeasti ylitti tien?
Mitä hyttynen kirjoittaisi päiväkirjaansa?
Mitä koira kertoo muille koirille meistä?
Salasana, jolla pääsee salaseuraan
Maailman turhin museo
Mitä taikuri sanoo, kun temppu menee pieleen?
Mitä lentokoneen kapteeni ajattelee, kun kaikki taputtavat?
Huonoin mainoslause kahvilalle
Miksi lehmät oikeasti tuijottavat?
Mitä löytyy merirosvon pesukoneesta?
Outo harrastus, josta tulee ensi vuoden villitys
Mitä hammaskeiju tekee kaikilla hampailla?
Huonoin hetki alkaa laulaa
Mitä kummitus kirjoittaisi mökin vieraskirjaan?
Mitä pingviini pyytää hotellin vastaanotosta?
Asia, jonka vaari väittää keksineensä
Mitä lumiukko tekee kesällä?
Huonoin elokuvan nimi ikinä
*Mitä tontut tekevät tammikuussa?
*Huonoin joululaulun nimi
*Mitä porot juttelevat matkalla?
*Mitä löytyy joulukalenterin 25. luukusta?
Miksi opettaja kutsuttiin rehtorin puhutteluun?
Huonoin aika soittaa trumpettia
Uusi liikennemerkki: mistä se varoittaa?
Huonoin syy herättää koko perhe
Maailman lyhin kauhutarina
Miltä maailman oudoin hajuvesi tuoksuu?
Mitä etana huutaa, kun sillä on kiire?
Asia, jota ei saa sanoa kampaajalle
Uusi ominaisuus, joka puhelimesta vielä puuttuu
Vuoden turhin uutinen
Mitä tyyny kuulee joka yö?
Huonoin mahdollinen opas viidakkoretkelle
Mitä mummi vastaisi, jos avaruusolento soittaisi ovikelloa?
Mitä sanoisit karhulle, joka istuu sohvallasi?
Hissin kolmas nappi: mihin se vie?
Huonoin harrastus kerrostalossa
Mitä koulun ruokajonossa ei koskaan kuulla?
Uusi sana, joka tarkoittaa makaronin putoamista lattialle
Mitä pesukone laulaa, kun kukaan ei kuule?
Huonoin paikka avata sateenvarjo
Outo löytö mummon käsilaukusta
Huonoin mahdollinen joukkueen nimi
Mitä et halua löytää keitostasi?
Lause, joka pelastaa tylsät juhlat
Huonoin idea kesämökillä
Uusi huvipuistolaite, johon kukaan ei jonota
Huonoin viesti pullopostissa
Mitä kello ajattelee maanantaiaamuna?
Mitä hiiri kertoo kissasta kavereilleen?
Huonoin mahdollinen salainen agentti
Miten saat torakan lähtemään kohteliaasti?
*Huonoin paikka piilottaa joululahja
*Mitä Joulupukki tekee juhannuksena?
Mitä kissa kirjoittaisi ruokapalautteeseen?
Huonoin mahdollinen nimi veneelle
Mitä jäätelö pelkää eniten?
Uusi olympialaji mummoille
Huonoin asia sanoa ensimmäisenä päivänä uudessa työssä
Huonoin hetki aivastaa
Uusi sana kutiaville sukille
Mitä kaukosäädin tekee, kun se katoaa?
Mitä papukaija oppi mummolta?
Huonoin mahdollinen synttärilahja opettajalle
Mitä vaarin taskusta löytyy aina?
Mitä sanotaan, kun hissi pysähtyy kerrosten väliin?
Uusi peli, jota pelataan sukilla
Mitä naapurin kissa ajattelee meistä?
Huonoin lause, jolla aloittaa satu
Mitä juusto sanoo valokuvassa?
Huonoin paikka pitää kesäjuhlat
Mitä vauva oikeasti sanoo itkiessään?
Mitä postinkantaja ei uskalla jakaa?
Huonoin ennustus horoskoopissa
Mitä tapahtui sukalle, joka katosi pesukoneeseen?
Uusi sääntö kotiin, jonka keksisi lemmikki
*Huonoin mahdollinen lahja Joulupukille
Mitä merirosvo sanoo, kun hän eksyy kauppakeskukseen?
Maailman hassuin käyntikortti
Huonoin syy olla tulematta juhliin
Mitä kärpänen ajattelee ikkunasta?
Mitä sinä myisit kioskissa Kuussa?
Kirjastonhoitaja menetti viimein hermonsa. Mitä hän huusi?
Huonoin neuvo uudelle pyöräilijälle
Mitä avaruusolento luulee saunasta?
Mitä kana sanoo, kun se löytää kultamunan?
Mitä lempilelusi sanoisi sinulle?
Uusi keksintö laiskoille
Maailman lyhin uutinen
Huonoin asu häihin
*Huonoin paikka piilottaa joulukinkku
*Mitä joulukuusi ajattelee tammikuussa?
Mitä vaari sanoo tietokoneelle?
Keksi nimi sammakon ravintolalle
Mitä sinä myisit kirpputorilla avaruusolennoille?
Mitä mummo tekee, kun kukaan ei katso?
Merirosvon ostoslista: mikä siinä on outoa?
Huonoin hetki soittaa ovikelloa
Mitä tapahtuu, jos puhut lehmälle englantia?
Huonoin mahdollinen kotitehtävä
Mitä ankka sanoo lääkärissä?
Mitä vaarin vanha auto kertoisi, jos osaisi puhua?
Mitä kissa sanoisi omistajalleen, jos se saisi sanoa yhden lauseen?
Hääpuhe, joka loppui ensimmäiseen lauseeseen. Mikä se oli?
Uusi talviolympialaji, jota kukaan ei vielä harrasta
Lehmät alkoivat supista, kun tulit paikalle. Mistä ne puhuivat?
Mitä sanoisit, jos tapaisit dinosauruksen bussipysäkillä?
Supervoima, joka toimii vain anopin luona
Huonoin paikka nukkua yönsä
Huonoin asia sanoa uimahallissa
Uusi laji, jota kesämökillä kilpaillaan
Huonoin asia, jonka voi löytää taskustaan
Mitä vanha sohva kertoisi, jos osaisi puhua?
Mitä sanoisit, jos lehmä tulisi koulun ovelle?
Mitä vauva ajattelisi aikuisista, jos osaisi puhua?
Huonoin asia tuoda näytä ja kerro -tunnille
Kakku, jota kukaan ei suostunut leikkaamaan. Miltä se näytti?
Vihainen ankka seuraa sinua kotiin. Mitä se vaatii?
Laulu, joka sai hääparin perumaan häät
Huonoin idea perheen yhteiseksi harrastukseksi
Huonoin mahdollinen lahja isovanhemmalle
Saunan seinällä on varoituskyltti. Mitä siinä lukee?
Mitä hirvi sanoo, kun se näkee auton?
Mitä kaupan kassakone sanoisi, jos se osaisi puhua?
Uusi sana, jonka pitäisi olla suomen kielessä
Mitä avaruusolento ihmettelisi Suomessa eniten?
Kala kertoo kavereilleen siitä yhdestä, joka pääsi karkuun: ihmisestä. Mitä se liioittelee?
Mitä sukka sanoo, kun sen pari katoaa?
Mökin ainoa sääntö
Mitä aivastus sanoisi, jos se osaisi puhua?
Myöhästymisen syy, joka on niin outo, että sen on pakko olla totta
Oikea syy siihen, että kissa pudottaa tavaroita pöydältä
Mitä Kuussa myydään matkamuistoksi?
Uusi juhlapäivä, jota vietetään vain meidän suvussa
*Mitä joulukinkku ajattelee aattoaamuna?
Mitä et halua kuulla lentokapteenin kuulutuksessa kesken lennon?
Mitä et halua kuulla kampaajalta kesken leikkauksen?
Mitä et halua kuulla hammaslääkäriltä, kun suusi on auki?
Mitä et halua kuulla vuoristoradan käyttäjältä?
Mitä et halua kuulla oppaalta keskellä viidakkoa?
Mitä et halua kuulla kokilta, kun olet jo syönyt?
Mitä et halua kuulla taikurilta, kun olet laatikossa?
Mitä et halua lukea naapurin lapusta?
Mitä et halua löytää hotellihuoneen kaapista?
Mitä et halua nähdä oman kotisi ikkunassa, kun tulet kotiin?
Huonoin lause heti sen jälkeen, kun joku sanoo ”minä rakastan sinua”
Huonoin tapa aloittaa anteeksipyyntö
Huonoin selitys, kun jäät kiinni jääkaapilta kolmelta yöllä
Huonoin selitys, kun naamassasi on suklaata ja suklaa on kadonnut
Huonoin selitys poliisille, miksi autossa on kolmetoista hanhea
Huonoin selitys, miksi kylvit pyykkikoneessa
Jäit kiinni naapurin omenapuusta. Mitä sanot?
Herätys! Olet yön aikana vaihtunut koiraksi. Mitä teet ensin?
Kissa jätti sinusta yhden tähden arvostelun. Mitä siinä lukee?
Koira jätti sinusta viiden tähden arvostelun. Mitä siinä lukee?
Jääkaappi antaa sinulle potkut. Mikä on syy?
Robotti-imuri otti lopputilin. Mitä erokirjeessä luki?
Navigaattori suuttui. Mitä se sanoo?
Hissin ääni kyllästyi työhönsä. Mitä se sanoo ovien sulkeutuessa?
Zombi soittaa ovikelloa ja on kohtelias. Mitä se pyytää?
Lohikäärme sai parkkisakon. Mitä se kirjoittaa valitukseen?
Vampyyri käy verenluovutuksessa. Mitä hoitaja sanoo?
Kummitustalon omistaja saa valituksen. Mikä kummituksessa ärsyttää?
Ryöstit pankin, mutta säkissä olikin…
Pankkiryöstäjien porukkaan etsitään uutta jäsentä. Mitä ilmoituksessa vaaditaan?
Maailman säälittävin ryöstösaalis
Maailman huonoin naamio ryöstäjälle
Roiston pahin suunnitelma, joka on oikeastaan aika mukava
Rikos, josta ei rangaista mutta pitäisi
Asia, josta pitäisi saada välitön porttikielto kauppaan
Asia, jonka pitäisi olla laitonta aamuisin
Uusi laki, jonka säätäisit pelkästä ärtymyksestä
Naapuri rakensi pihalleen jotain kauheaa. Mitä?
Mitä naapuri huutaa aidan yli kello kuudelta aamulla?
Vihainen lappu rapussa. Mitä siinä lukee?
Taloyhtiön kummallisin sääntö
Mökin vieraskirjasta revittiin sivu. Mitä siinä luki?
Mökkivieras viipyi kolme viikkoa. Mistä hän viimein ymmärsi lähteä?
Miten häädät vieraan, joka ei ymmärrä lähteä?
Hienovarainen tapa kertoa, että ruoka oli kamalaa
Kohtelias tapa sanoa, että paita on hirveä
Törkein mahdollinen kiitoskortti
Lahjakortti, jota kukaan ei uskalla käyttää
Lahja, josta tietää heti, ettei antaja pidä sinusta
Mitä sanot, kun saat lahjaksi saman villapaidan kolmatta kertaa?
Hääkuvassa takana tapahtuu jotain. Mitä?
Häät keskeytyivät. Kuka tuli ovesta?
Sukujuhlissa kukaan ei saa mainita sanaa…
Sukukokouksen virallinen riidanaihe
Suvun vaakunassa pitäisi rehellisesti olla…
Meidän perheen motto, jos oltaisiin rehellisiä
Mitä meistä kerrotaan naapurin kahvipöydässä?
Dokumentti meidän perheestä. Mikä on sen nimi?
Meidän perheen vankilapako epäonnistui, koska…
Meidän perhe pääsi uutisiin. Mikä oli otsikko?
Maailman huonoin iskulause leirikoululle
Maailman huonoin iskulause lentoyhtiölle
Maailman huonoin iskulause hammastahnalle
Maailman huonoin iskulause kampaamolle
Maailman huonoin iskulause sushiravintolalle
Maailman huonoin iskulause Suomelle
Turisti kysyy, miksi suomalaiset istuvat saunassa. Paras väärä vastaus?
Turistioppaan rehellisin kuvaus Suomesta
Uusi teksti Tervetuloa Suomeen -kylttiin
Mitä avaruusolento kirjoittaa raporttiinsa meistä?
Avaruusolennot veivät naapurin ja palauttivat hänet tunnin päästä. Miksi?
Lampunhenki väsyi toiveisiin. Mitä se sanoo?
Lampunhenki toteutti toiveesi väärin. Mitä kävi?
Taikuri sahasi avustajansa kahtia. Mitä avustaja sanoi?
Taikurin kani lopetti työt. Mitä se tekee nyt?
Supersankari, jonka voimasta on vain haittaa. Mikä voima?
Supersankarin apuri, jota kukaan ei halua mukaan
Supersankarin asu jäi pesukoneeseen. Missä hän lähtee töihin?
Punahilkka teki lastensuojeluilmoituksen. Kenestä?
Kolme porsasta kirjoitti vakuutusyhtiölle. Mitä kirjeessä lukee?
Mitä susi sanoo puolustuksekseen oikeudessa?
Tuhkimon sisarpuoli kertoo oman puolensa. Mitä hän sanoo?
Prinssi suuteli sammakkoa, ja sammakko sanoi…
Lumikin seitsemän kääpiötä sai kahdeksannen. Mikä sen nimi on?
Peikko antaa haastattelun sillan alta. Mikä sitä suututtaa?
Hammaskeiju lopetti. Mikä meni liian pitkälle?
Nukkumatti myöhästyi töistä. Mikä on selitys?
Mitä sängyn alla asuva hirviö pelkää?
Sängynalushirviö kirjoitti valituksen. Mitä siinä lukee?
Mitä hai sanoo, kun ihminen huutaa: hai?
Lokki varasti jäätelösi. Mitä se huusi mennessään?
Lokin vaalilupaus
Hyttysen puolustuspuhe
Muurahaiset menivät lakkoon. Mitä ne vaativat?
Lehmät kapinoivat. Mikä on niiden vaatimus?
Etana sai ylinopeussakon. Missä se tapahtui?
Kultakala muisti yhtäkkiä kaiken. Mitä se sanoi?
Hanhi pääsi pomoksi. Mikä on ensimmäinen muutos?
Papukaija paljasti perheen salaisuuden. Mitä se sanoi vieraille?
Kissa perusti yrityksen. Mitä se myy?
Koira pitää kokouksen muille koirille. Mikä on ainoa aihe?
Mitä kissa oikeasti tekee, kun se lähtee yöllä ulos?
Eläin, joka selvästi suunnittelee jotain. Mitä se suunnittelee?
Sinut valittiin kuninkaaksi vahingossa. Ensimmäinen käskysi?
Huonoin syy julistaa sota
Huonoin syy soittaa hätänumeroon
Huonoin hetki nauraa ääneen
Huonoin hetki huomata, että mikrofoni on päällä
Huonoin hetki kysyä: mikä tämä nappi on?
Huonoin hetki alkaa etsiä housuja
Huonoin paikka tavata opettajansa
Huonoin paikka kuulla takaa: hups
Huonoin asia, jonka voi vahingossa lähettää koko luokan viestiryhmään
Huonoin mahdollinen soittoääni kirjastossa
Huonoin nimi vauvauintiryhmälle
Huonoin nimi kampaamolle
Huonoin nimi laskuvarjokoululle
Huonoin nimi autokoululle
Huonoin nimi hienolle hajuvedelle
Huonoin nimi kissalle, joka pitää kutsua ovelta kovaan ääneen
Huonoin tatuointi, jonka mummo voi ottaa
Huonoin idea, joka alkaa sanoilla ”katso mitä mä osaan”
Huonoin vinkki matkailijalle Suomessa
Huonoin neuvo ensimmäiseen työpäivään
Huonoin neuvo karhun kohtaamiseen
Huonoin neuvo hiljaisuuden rikkomiseen
Huonoin elämänohje, joka kuulostaa viisaalta
Viisas sananlasku, jonka keksit juuri nyt
Vanha sananlasku loppuu väärin: ei oppi ojaan kaada, mutta…
Vanha sananlasku loppuu väärin: aikainen lintu…
Vanha sananlasku loppuu väärin: joka kuuseen kurkottaa…
Kuka muita lapioon käskee, se…
Horoskooppisi huomiselle, mutta liian tarkka
Onnenkeksissä luki jotain pelottavaa. Mitä?
Ennustaja katsoo palloon ja alkaa nauraa. Mitä hän näki?
Aikamatkustaja tulee vuodesta 2090 ja kysyy ensimmäisenä…
Aikamatkustaja varoittaa sinua yhdestä asiasta. Mistä?
Palasit dinosaurusten aikaan. Mikä oli ensimmäinen virheesi?
Autiolla saarella on yksi kyltti. Mitä siinä lukee?
Pullopostissa oli vain kolme sanaa. Mitkä?
Merirosvo joutuu toimistotöihin. Mitä hän sanoo ensimmäisessä palaverissa?
Viikinki käy ensimmäistä kertaa kylpylässä. Mitä hän kysyy?
Ritari jäi jumiin haarniskaansa. Mitä sieltä kuuluu?
Vauvan ensimmäinen sana järkytti kaikkia. Mikä se oli?
Vauva kirjoittaa vanhemmilleen palautetta. Mitä siinä lukee?
Mitä isä sanoo, kun hän ei tiedä vastausta?
Mitä äiti tarkoittaa, kun hän sanoo: tee niin kuin haluat?
Mitä mummo oikeasti ajattelee tuomastasi lahjasta?
Mitä vaari tekee autotallissa neljä tuntia?
Teini kuvailee päiväänsä kolmella sanalla. Mitkä?
Miten tunnistaa aikuisen, joka ei tiedä, mitä tekee?
Asia, jonka jokainen aikuinen vain esittää osaavansa
Asia, jonka lapset osaavat paremmin mutta eivät kehtaa sanoa
Valhe, jonka jokainen vanhempi on kertonut
Valhe, jonka jokainen lapsi on kertonut
Todistukseesi lisättiin yksi rivi. Mitä siinä lukee?
Opettaja luki lappusi ääneen. Mitä siinä luki?
Rehtori puhuu väärään mikrofoniin. Mitä koko koulu kuulee?
Uusi oppiaine, josta olisi oikeasti hyötyä
Mikä puuttuu jokaisesta käyttöohjeesta?
Ikean uusi tuote. Mikä sen nimi on, ja mitä se tekee väärin?
Hyllyn kokoamisesta jäi yli yksi osa. Mikä se oli?
Pakettiauto toi väärän paketin. Mitä siinä oli?
Tekoäly alkoi vastata liian rehellisesti. Mitä se sanoi sinulle?
Puhelimesi puhuu sinusta selkäsi takana. Mitä se kertoo?
Robotit ottivat vallan. Mikä on niiden ensimmäinen sääntö?
Miksi robotit eivät huoli sinua töihin?
Kaupan kassa kieltäytyi myymästä sinulle. Mitä yritit ostaa?
Mistä kylän kahvilassa vielä puhutaan sata vuotta?
Patsaasi paljastettiin torilla. Mitä laatassa lukee?
Sinusta tehdään leluhahmo. Mitä se sanoo, kun nappia painaa?
Sinusta tehdään Muumi-hahmo. Mikä sinussa on vikana?
Elämäsi näytelmänä. Mikä kohtaus leikataan pois?
Maailman huonoin tietokilpailun palkinto
Maailman surullisin sirkusnumero
Maailman lyhin rakkausruno
Maailman turhin ennätys, jonka voisit tehdä jo tänään
Maailman vaarallisin mummo tunnetaan nimellä…
Maailman rauhallisin rockbändi. Mikä on heidän hittinsä?
Uusi emoji, jota kaikki tarvitsevat mutta kukaan ei myönnä
Uusi saunasääntö, joka syntyi pahasta tapauksesta
Uusi urheilulaji, jossa suomalaiset ovat epäreilun hyviä
Olympialaji, jossa voittaisit jopa ammattilaisen
Juhlat loppuivat, kun joku toi…
Synttäriklovni sai porttikiellon. Miksi?
Ravintolan arvostelu: yksi tähti. Mitä tapahtui?
Ravintolassa on tänään vain yksi annos. Mikä?
Ruokalistan rehellisin annoksen kuvaus
Kakkuun kirjoitettiin väärä teksti. Mitä siinä lukee?
Keitossa on jotain. Tarjoilijan paras selitys?
Lääkärisi kirjoitti reseptin, mutta se on outo. Mitä siinä määrätään?
Ensimmäinen asia, jonka teet, kun kaikki muut lähtevät kotoa
Mitä teet, kun olet yksin hississä?
Asia, jota jokainen on tehnyt mutta kukaan ei tunnusta
Asia, jota ei voi sanoa kuulostamatta epäilyttävältä
Kolme sanaa, joilla saa huoneen hiljaiseksi
Kolme sanaa, joilla riita loppuu heti
Tämän pelin häviäjän pitäisi…
Tämän illan otsikko huomisen lehdessä
*Tontut menivät lakkoon. Mitä kyltissä lukee?
*Poro antaa Joulupukille palautetta. Mitä se sanoo?
*Tuhmien lista vuoti julki. Mikä oli sen yllättävin rikos?
*Jouluaaton hätäkeskus, mikä on hätänne?
*Joulukuusi kaatui. Kissan virallinen lausunto?
*Joulupöydässä kuultiin lause, joka hiljensi kaikki. Mikä?
`;
/** kartta | kuva | nimi | leveysaste | pituusaste | vihje */
export const KARTTA_RIVIT = `
suomi|control-tower|Tampere|61.50|23.76|Kahden ison järven välissä, vähän Helsingistä ylöspäin.
suomi|skis|Lahti|60.98|25.66|Vähän Helsingistä ylöspäin. Siellä hypätään mäkeä.
suomi|double-fish|Kuopio|62.89|27.68|Järvien keskellä idässä, kalakukon kotikaupunki.
suomi|race-car|Jyväskylä|62.24|25.75|Keskellä Suomen alaosaa, järvien luona.
suomi|beach-ball|Pori|61.49|21.80|Lännessä meren rannalla. Lähellä on pitkä hiekkaranta.
suomi|old-lantern|Kajaani|64.23|27.73|Suomen vyötärön korkeudella, oikealla puolella.
suomi|campfire|Inari|68.91|27.03|Aivan ylhäällä, ison järven rannalla.
suomi|mountains|Kilpisjärvi|69.05|20.79|Suomen käsivarren päässä.
suomi|sun|Hanko|59.82|22.97|Suomen eteläisin kaupunki, niemen kärjessä.
suomi|sailboat|Maarianhamina|60.10|19.94|Ahvenanmaan saarella, kaukana vasemmalla alhaalla.
suomi|sand-castle|Lappeenranta|61.06|28.19|Kaakossa, lähellä itärajaa.
suomi|bear-head|Kuusamo|65.97|29.19|Itärajalla, vähän napapiirin alapuolella. Karhujen seutua.
suomi|fishing|Utsjoki|69.91|27.03|Suomen pohjoisin kunta, aivan ylhäällä.
suomi|mountaintop|Koli|63.09|29.81|Korkea mäki ison järven rannalla idässä.
suomi|house|Porvoo|60.39|25.66|Etelässä, Helsingistä vähän oikealle. Siellä on punaisia rantataloja.
suomi|family-house|Naantali|60.47|22.02|Aivan Turun vieressä. Siellä on Muumimaailma.
suomi|skier|Levi|67.80|24.81|Lapin laskettelukeskus, napapiirin yläpuolella.
suomi|anchor|Kotka|60.47|26.95|Etelärannikolla, oikealla puolella.
suomi|castle-ruins|Hämeenlinna|60.99|24.46|Helsingin ja Tampereen välissä.
suomi|wolf-howl|Kuhmo|64.13|29.52|Aivan itärajalla, Suomen vyötärön korkeudella.
maailma|clock-tower|Lontoo|51.50|-0.12|Saarella Euroopan vasemmassa reunassa.
maailma|greek-temple|Rooma|41.89|12.49|Saappaan muotoisessa maassa Euroopassa.
maailma|polar-bear|Moskova|55.75|37.62|Suomesta vähän oikealle ja alaspäin.
maailma|elephant|Taj Mahal|27.17|78.04|Intiassa, Aasian alareunan kolmiossa.
maailma|mountain-climbing|Mount Everest|27.99|86.93|Maailman korkein vuori, Intian yläpuolella.
maailma|noodles|Tokio|35.68|139.69|Saarilla aivan Aasian oikeassa reunassa.
maailma|palm-tree|Rio de Janeiro|-22.95|-43.21|Etelä-Amerikan oikeassa reunassa, rannalla.
maailma|stone-pile|Machu Picchu|-13.16|-72.54|Vuorilla Etelä-Amerikan vasemmassa reunassa.
maailma|eagle-head|Grand Canyon|36.10|-112.10|Valtava rotko Yhdysvaltojen vasemmalla puolella.
maailma|clapperboard|Hollywood|34.10|-118.33|Elokuvien kaupunki Amerikan vasemmalla rannalla.
maailma|volcano|Reykjavik|64.15|-21.94|Saarella Suomesta vasemmalle, tulivuorten maassa.
maailma|penguin|Kapkaupunki|-33.92|18.42|Aivan Afrikan alakärjessä.
maailma|jungle|Madagaskar|-19.00|46.70|Iso saari Afrikan oikealla puolella.
maailma|sheep|Wellington|-41.29|174.78|Uudessa-Seelannissa, kartan oikeassa alakulmassa.
maailma|surf-board|Havaiji|21.30|-157.86|Saaria keskellä Tyyntämerta, kaukana vasemmalla.
maailma|snowing|Grönlanti|72.00|-40.00|Maailman suurin saari, jäinen maa ylhäällä.
maailma|camel|Saharan aavikko|23.00|12.00|Hiekkaa Afrikan yläosassa.
maailma|waterfall|Niagara|43.08|-79.07|Vesiputous Kanadan ja Yhdysvaltojen rajalla.
maailma|bowl-of-rice|Bangkok|13.76|100.50|Thaimaassa, Kiinan alapuolella.
maailma|bear-head|Alaska|64.00|-150.00|Amerikan vasen yläkulma.
maailma|sunflower|Madrid|40.42|-3.70|Espanjassa, Euroopan vasemmassa alakulmassa.
maailma|gorilla|Kongon sademetsä|-1.00|23.00|Aivan Afrikan keskellä.
maailma|snowflake-1|Etelä-Amerikan eteläkärki|-54.80|-68.30|Niin alhaalla kuin Amerikassa pääsee.
suomi|lighthouse|Rauma|61.13|21.51|Länsirannikolla Porin alapuolella. Siellä on vanha puukaupunki.
suomi|microphone|Seinäjoki|62.79|22.84|Pohjanmaan lakeuksilla, vähän Vaasasta oikealle.
suomi|snowman|Kemi|65.74|24.56|Meren pohjukassa Oulun yläpuolella. Siellä rakennetaan lumilinna.
suomi|wooden-sign|Tornio|65.85|24.15|Aivan Ruotsin rajalla meren yläpäässä.
suomi|pine-tree|Mikkeli|61.69|27.27|Järvien keskellä, Lahdesta ylös ja oikealle.
suomi|waterfall|Imatra|61.19|28.77|Kaakossa itärajalla. Siellä on kuohuva koski.
suomi|steam-locomotive|Kouvola|60.87|26.70|Alhaalla Lahden oikealla puolella. Monta junarataa kohtaa siellä.
suomi|sailboat|Kokkola|63.84|23.13|Länsirannikolla Vaasan yläpuolella.
suomi|beach-ball|Kalajoki|64.26|23.95|Länsirannikolla Oulun alapuolella. Siellä on suuret hiekkarannat.
suomi|anchor|Raahe|64.68|24.48|Meren rannalla heti Oulun alapuolella.
suomi|bear-face|Ähtäri|62.55|24.07|Keskellä Suomen alaosaa. Siellä on iso eläinpuisto.
suomi|violin|Kaustinen|63.55|23.69|Lännessä Kokkolan lähellä. Siellä soitetaan kansanmusiikkia.
suomi|snowing|Saariselkä|68.42|27.41|Lapissa Inarin alapuolella, tuntureiden juurella.
suomi|skis|Ylläs|67.57|24.20|Lapissa lähellä Levin laskettelurinteitä, vähän vasemmalle.
suomi|skier|Ruka|66.17|29.15|Laskettelurinne idässä, napapiirin korkeudella.
suomi|clapperboard|Sodankylä|67.42|26.59|Keskellä Lappia, Rovaniemestä ylöspäin.
suomi|wolf-howl|Enontekiö|68.38|23.63|Suomen käsivarren olkapäässä.
suomi|sunrise|Ilomantsi|62.67|30.93|Niin idässä kuin Suomessa pääsee.
suomi|deer|Hossa|65.44|29.55|Itärajalla Kuusamon alapuolella. Siellä on vanhoja kalliomaalauksia.
suomi|butterfly|Nuuksio|60.29|24.56|Kansallispuisto aivan Helsingin vieressä.
suomi|old-lantern|Utö|59.78|21.37|Pieni majakkasaari kaukana Turun alapuolella.
suomi|sunset|Hailuoto|65.01|24.72|Iso saari meressä aivan Oulun edessä.
suomi|scissors|Fiskars|60.13|23.54|Etelässä Helsingin ja Hangon välissä. Sieltä ovat kotoisin kuuluisat sakset.
suomi|squirrel|Punkaharju|61.76|29.39|Kapea harju järvien keskellä idässä.
suomi|golf-flag|Tahko|63.28|28.00|Laskettelupaikka Kuopion yläpuolella.
suomi|wood-cabin|Iisalmi|63.56|27.19|Kuopiosta ylöspäin, matkalla Kajaaniin.
suomi|smartphone|Salo|60.38|23.13|Turun ja Helsingin puolivälissä. Siellä tehtiin paljon puhelimia.
suomi|family-house|Loviisa|60.46|26.23|Etelärannikolla Porvoon ja Kotkan välissä.
maailma|bear-head|Berliini|52.52|13.40|Saksassa, keskellä Eurooppaa.
maailma|clock-tower|Praha|50.08|14.44|Tšekissä, keskellä Eurooppaa Saksan vieressä.
maailma|olive|Ateena|37.97|23.73|Kreikassa, Suomesta suoraan alaspäin meren rannalla.
maailma|teapot|Istanbul|41.01|28.98|Turkissa, missä Eurooppa ja Aasia kohtaavat.
maailma|canoe|Venetsia|45.44|12.32|Italian saappaan yläosassa. Siellä kuljetaan veneillä.
maailma|crown|Tukholma|59.33|18.07|Suomen vieressä, meren toisella puolella vasemmalla.
maailma|jigsaw-piece|Legoland Tanskassa|55.73|9.13|Pienessä maassa Ruotsin alapuolella.
maailma|shamrock|Dublin|53.35|-6.26|Irlannissa, saarella Englannin vasemmalla puolella.
maailma|sperm-whale|Loch Nessin järvi|57.32|-4.42|Skotlannissa, Britannian saaren yläosassa. Asuuko siellä hirviö?
maailma|compass|Nordkapp|71.17|25.78|Norjan yläreunassa, vielä Suomea ylempänä.
maailma|polar-bear|Huippuvuoret|78.22|15.65|Saaria kaukana jäämerellä Norjan yläpuolella.
maailma|sailboat|Lissabon|38.72|-9.14|Portugalissa, Euroopan vasemmassa reunassa.
maailma|double-fish|Baikaljärvi|53.50|108.20|Siperiassa, Mongolian yläpuolella. Maailman syvin järvi.
maailma|modern-city|Dubai|25.20|55.27|Arabian niemimaalla, aavikon ja meren reunalla.
maailma|lion|Singapore|1.35|103.82|Pieni kaupunkivaltio Thaimaan alapuolella.
maailma|monkey|Bali|-8.41|115.19|Lomasaari Aasian ja Australian välissä.
maailma|dragon-head|Hongkong|22.32|114.17|Kiinan alareunassa meren rannalla.
maailma|retro-controller|Soul|37.57|126.98|Etelä-Koreassa, Kiinan ja Japanin välissä.
maailma|sunset|Uluru|-25.34|131.04|Iso punainen kallio keskellä Australiaa.
maailma|octopus|Suuri valliriutta|-18.29|147.70|Meressä Australian oikeassa yläkulmassa.
maailma|cactus|México|19.43|-99.13|Yhdysvaltojen alapuolella, kaktusten maassa.
maailma|anchor|Panaman kanava|9.08|-79.68|Kapealla kohdalla Pohjois- ja Etelä-Amerikan välissä.
maailma|race-car|Havanna|23.11|-82.37|Kuuban saarella, Yhdysvaltojen alapuolella.
maailma|turtle|Galápagossaaret|-0.70|-90.50|Meressä Etelä-Amerikan vasemmalla puolella. Jättiläiskilpikonnien koti.
maailma|moai|Pääsiäissaari|-27.12|-109.35|Saari kaukana Etelä-Amerikasta vasemmalle. Siellä on isoja kivipatsaita.
maailma|soccer-ball|Buenos Aires|-34.60|-58.38|Argentiinassa, Etelä-Amerikan alaosassa oikealla.
maailma|suspension-bridge|San Francisco|37.77|-122.42|Yhdysvaltojen vasemmalla rannalla. Siellä on punainen silta.
maailma|mouse|Disney World Floridassa|28.39|-81.56|Yhdysvaltojen oikeassa alakulmassa, niemimaalla.
maailma|hot-surface|Yellowstone|44.46|-110.83|Yhdysvaltojen vasemmassa yläosassa. Siellä suihkuaa kuuma vesi maasta.
maailma|waterfall|Victorian putoukset|-17.92|25.86|Valtava vesiputous Afrikan alaosassa.
maailma|palm-tree|Malediivit|3.20|73.20|Pieniä saaria Intian alapuolella.
maailma|elephant|Sri Lanka|7.90|80.80|Pisaran muotoinen saari aivan Intian alapuolella.
maailma|sinking-ship|Titanicin hylky|41.73|-49.95|Atlantin pohjassa, Amerikan ja Euroopan välissä. Lähempänä Amerikkaa.
maailma|volcano|Kamtšatka|56.00|159.00|Niemimaa Venäjän oikeassa reunassa, Japanin yläpuolella.
suomi|airplane|Helsinki-Vantaan lentoasema|60.32|24.95|Helsingin yläpuolella, lähellä etelärannikkoa.
suomi|cherry|Lohja|60.25|24.07|Etelässä Helsingistä vasemmalle, järven rannalla.
suomi|sailboat|Tammisaari|59.97|23.43|Etelärannikolla Hangon ja Helsingin välissä.
suomi|castle-ruins|Hamina|60.57|27.20|Etelärannikolla aivan Venäjän rajan lähellä.
suomi|paper|Valkeakoski|61.26|24.03|Tampereen alapuolella, järvien välissä.
suomi|steam-locomotive|Hyvinkää|60.63|24.86|Helsingistä ylöspäin. Siellä on rautatiemuseo.
suomi|tree-swing|Heinola|61.20|26.03|Lahdesta vähän ylös ja oikealle.
suomi|scales|Forssa|60.81|23.62|Turun ja Hämeenlinnan välissä.
suomi|sailboat|Uusikaupunki|60.80|21.41|Länsirannikolla Turun yläpuolella.
suomi|anchor|Kustavi|60.55|21.36|Saaristossa Turun yläpuolella, vasemmalla.
suomi|bridge|Parainen|60.30|22.30|Turun alapuolella saaristossa.
suomi|paint-brush|Mänttä|62.03|24.62|Tampereesta ylös ja oikealle.
suomi|canoe|Virrat|62.24|23.77|Tampereesta suoraan ylöspäin.
suomi|smartphone|Nokia|61.48|23.51|Aivan Tampereen vasemmalla puolella.
suomi|sun|Ikaalinen|61.77|23.07|Tampereesta ylös ja vasemmalle.
suomi|wooden-door|Kristiinankaupunki|62.27|21.38|Länsirannikolla Porin ja Vaasan välissä.
suomi|tomato|Närpiö|62.47|21.34|Länsirannikolla Vaasan alapuolella.
suomi|lighthouse|Pietarsaari|63.67|22.70|Länsirannikolla Kokkolan vieressä.
suomi|house|Ylivieska|64.07|24.55|Oulun alapuolella, vähän sisämaassa.
suomi|bridge|Kemijärvi|66.71|27.43|Lapissa napapiirin yläpuolella, Rovaniemestä oikealle.
suomi|bear-head|Salla|66.83|28.67|Lapissa aivan itärajalla.
suomi|bowl-of-rice|Pello|66.77|23.97|Lapissa Ruotsin rajalla Rovaniemestä vasemmalle.
suomi|mountaintop|Pyhätunturi|67.02|27.22|Lapissa Rovaniemestä ylös ja oikealle.
suomi|skier|Pallastunturi|68.06|24.04|Lapissa Levin yläpuolella, vasemmalla.
suomi|compass|Nuorgam|70.08|27.87|Suomen pohjoisin kylä, aivan ylimpänä.
suomi|fishing|Karigasniemi|69.40|25.84|Ylhäällä Norjan rajalla Inarista vasemmalle.
suomi|airplane|Ivalo|68.66|27.54|Lapissa Inarijärven alapuolella.
suomi|polar-bear|Ranua|65.93|26.52|Rovaniemen alapuolella. Siellä on eläinpuisto.
suomi|wood-cabin|Pudasjärvi|65.36|26.99|Oulusta oikealle, matkalla Kuusamoon.
suomi|wolf-howl|Suomussalmi|64.89|28.91|Itärajan lähellä Kajaanin yläpuolella.
suomi|skis|Vuokatti|64.13|28.28|Kajaanin oikealla puolella.
suomi|swan|Nurmes|63.54|29.14|Idässä Pielisen yläpäässä.
suomi|mountains|Lieksa|63.32|30.02|Idässä Pielisen oikealla rannalla, lähellä rajaa.
suomi|stone-pile|Outokumpu|62.73|29.02|Joensuusta vähän vasemmalle.
suomi|factory|Varkaus|62.32|27.87|Järvien keskellä Kuopion alapuolella.
suomi|steam-locomotive|Pieksämäki|62.30|27.13|Mikkelin yläpuolella, järvien keskellä.
suomi|church|Kerimäki|61.91|29.29|Savonlinnan vieressä. Siellä on suuri puukirkko.
suomi|rope-bridge|Repovesi|61.18|26.88|Kouvolasta ylöspäin. Siellä on riippusilta.
suomi|skier|Himos|61.88|25.15|Jyväskylän alapuolella, järvien välissä.
suomi|canoe|Viitasaari|63.07|25.86|Jyväskylästä ylöspäin.
suomi|sailboat|Merenkurkun saaristo|63.30|21.10|Vaasan vasemmalla puolella merellä.
suomi|farm-tractor|Lapua|62.97|23.01|Seinäjoen yläpuolella lakeuksilla.
suomi|waterfall|Oulanka|66.37|29.33|Kuusamon yläpuolella aivan itärajalla.
suomi|castle|Kastelholma|60.23|20.08|Ahvenanmaalla, kaukana vasemmalla alhaalla.
suomi|lighthouse|Bengtskär|59.72|22.50|Pieni majakkasaari meressä Hangon alapuolella.
suomi|castle|Suomenlinna|60.15|24.99|Merilinnoitus aivan Helsingin edessä.
suomi|flag-objective|Kolmen valtakunnan rajapyykki|69.06|20.55|Suomen käsivarren kärjessä.
suomi|deer|Sevettijärvi|69.52|28.63|Lapin yläosassa Inarijärven oikealla puolella.
suomi|grand-piano|Ainola|60.46|25.09|Helsingin yläpuolella. Siellä asui Jean Sibelius.
suomi|walrus-head|Linnansaari|62.11|28.50|Saimaalla Savonlinnasta ylöspäin. Siellä asuu norppa.
suomi|beach-ball|Rokua|64.56|26.51|Oulusta oikealle ja alas, harjumaisemissa.
suomi|waves|Päijänne|61.60|25.50|Iso pitkä järvi Lahden ja Jyväskylän välissä.
suomi|tree-swing|Hattula|61.06|24.37|Hämeenlinnan vieressä yläpuolella.
*suomi|santa-hat|Joulupukin pajakylä|66.54|25.85|Napapiirillä aivan Rovaniemen vieressä.
maailma|flower-pot|Amsterdam|52.37|4.90|Hollannissa, Saksasta vasemmalle meren rannalla.
maailma|chocolate-bar|Bryssel|50.85|4.35|Belgiassa, Ranskan yläpuolella.
maailma|violin|Wien|48.21|16.37|Itävallassa, keskellä Eurooppaa.
maailma|mountaintop|Matterhorn|45.98|7.66|Sveitsin Alpeilla, Italian yläpuolella.
maailma|bridge|Budapest|47.50|19.04|Unkarissa, Itävallasta oikealle.
maailma|castle|Varsova|52.23|21.01|Puolassa, Saksasta oikealle.
maailma|dutch-bike|Kööpenhamina|55.68|12.57|Tanskassa, Ruotsin alapuolella.
maailma|skis|Oslo|59.91|10.75|Norjassa, Tukholmasta vasemmalle.
maailma|anchor|Tallinna|59.44|24.75|Virossa, aivan Helsingin alapuolella meren toisella puolella.
maailma|church|Riika|56.95|24.11|Latviassa, Viron alapuolella.
maailma|bridge|Pietari|59.94|30.31|Venäjällä Suomenlahden perukassa, Suomen oikealla puolella.
maailma|castle|Edinburgh|55.95|-3.19|Skotlannissa, Britannian saaren yläosassa.
maailma|stone-pile|Stonehenge|51.18|-1.83|Englannin eteläosassa, Lontoosta vasemmalle.
maailma|soccer-ball|Barcelona|41.39|2.17|Espanjan oikeassa yläkulmassa meren rannalla.
maailma|pizza-slice|Napoli|40.85|14.27|Italian saappaan keskivaiheilla meren rannalla.
maailma|volcano|Etna|37.75|14.99|Sisilian saarella saappaan kärjen edessä.
maailma|olive|Kreeta|35.24|24.81|Iso saari Kreikan alapuolella meressä.
maailma|crown|Monaco|43.74|7.42|Pieni maa Ranskan ja Italian välissä meren rannalla.
maailma|monkey|Gibraltar|36.14|-5.35|Espanjan alakärjessä, aivan Afrikan lähellä.
maailma|volcano|Teneriffa|28.29|-16.63|Kanariansaarilla, Afrikan vasemmalla puolella meressä.
maailma|flower-pot|Madeira|32.65|-16.91|Saari meressä Marokon vasemmalla puolella.
maailma|teapot|Marrakech|31.63|-7.99|Marokossa, Afrikan vasemmassa yläkulmassa.
maailma|stone-pile|Petra|30.33|35.44|Jordaniassa, Egyptin oikealla puolella.
maailma|swimfins|Kuollutmeri|31.50|35.50|Suolainen järvi Egyptistä oikealle. Siinä kelluu itsestään.
maailma|clapperboard|Mumbai|19.08|72.88|Intian vasemmalla rannikolla.
maailma|modern-city|Shanghai|31.23|121.47|Kiinan rannikolla keskivaiheilla.
maailma|control-tower|Taipei|25.03|121.57|Taiwanin saarella Kiinan oikealla puolella.
maailma|snowman|Sapporo|43.06|141.35|Japanin pohjoisimmalla isolla saarella.
maailma|steam-locomotive|Vladivostok|43.12|131.89|Venäjän oikeassa alanurkassa meren rannalla.
maailma|horse-head|Ulan Bator|47.89|106.91|Mongoliassa, Kiinan yläpuolella.
maailma|camel|Gobin autiomaa|42.50|103.00|Aavikko Mongolian ja Kiinan välissä.
maailma|greek-temple|Angkor Wat|13.41|103.87|Kambodžassa, Thaimaan oikealla puolella.
maailma|sailboat|Ha Longin lahti|20.91|107.18|Vietnamin yläosassa meren rannalla.
maailma|palm-tree|Manila|14.60|120.98|Filippiineillä, saarilla Kiinan alapuolella.
maailma|mountaintop|Kinabalu-vuori|6.07|116.56|Borneon saarella Indonesian yläpuolella.
maailma|croc-jaws|Komodo|-8.55|119.49|Pieni saari Indonesiassa, jossa asuvat jättiläisliskot.
maailma|race-car|Melbourne|-37.81|144.96|Australian alakulmassa oikealla.
maailma|sun|Perth|-31.95|115.86|Australian vasemmalla rannikolla.
maailma|wolf-head|Tasmania|-42.00|146.60|Saari Australian alapuolella.
maailma|sailboat|Auckland|-36.85|174.76|Uuden-Seelannin pohjoisella saarella.
maailma|palm-tree|Fidži|-17.71|178.07|Saaria Australian oikealla puolella, kaukana meressä.
maailma|flower-pot|Tahiti|-17.65|-149.43|Saari keskellä Tyyntämerta, Australiasta kaukana oikealle.
maailma|mountains|Vancouver|49.28|-123.12|Kanadan vasemmalla rannikolla.
maailma|maple-leaf|Montreal|45.50|-73.57|Kanadassa, Yhdysvaltojen oikean yläkulman lähellä.
maailma|polar-bear|Churchill|58.77|-94.17|Kanadassa ison lahden rannalla. Siellä kulkee jääkarhuja.
maailma|deer|Banff|51.18|-115.57|Kanadan Kalliovuorilla, vasemmalla.
maailma|modern-city|Chicago|41.88|-87.63|Yhdysvalloissa ison järven rannalla, keskellä yläosaa.
maailma|greek-temple|Washington|38.90|-77.04|Yhdysvaltojen oikealla rannikolla, New Yorkin alapuolella.
maailma|stone-bust|Mount Rushmore|43.88|-103.46|Keskellä Yhdysvaltoja, yläosassa. Kallioon on veistetty kasvot.
maailma|saxophone|New Orleans|29.95|-90.07|Yhdysvaltojen alareunassa, ison joen suulla.
maailma|stone-pile|Chichén Itzá|20.68|-88.57|Meksikon niemimaalla oikealla.
maailma|guitar|Jamaika|18.00|-76.79|Saari Kuuban alapuolella.
maailma|waterfall|Angelin putous|5.97|-62.54|Venezuelassa, Etelä-Amerikan yläosassa.
maailma|waterfall|Iguaçun putoukset|-25.69|-54.44|Brasilian ja Argentiinan rajalla.
maailma|cactus|Atacaman autiomaa|-24.50|-69.25|Chilessä Etelä-Amerikan vasemmalla rannalla.
maailma|mountains|Santiago|-33.45|-70.67|Chilessä, Andien vuorten juurella.
maailma|ice-cube|Perito Morenon jäätikkö|-50.50|-73.05|Etelä-Amerikan alaosassa, Argentiinan vuoristossa.
maailma|soccer-ball|Lagos|6.52|3.38|Nigeriassa, Afrikan vasemman reunan mutkassa.
maailma|double-fish|Victoriajärvi|-1.00|33.00|Afrikan suurin järvi keskellä itäosaa.
maailma|palm-tree|Sansibar|-6.16|39.20|Saari Afrikan oikealla rannikolla.
maailma|coffee-cup|Addis Abeba|9.03|38.74|Etiopiassa, Afrikan sarvessa.
maailma|sun|Sossusvlei|-24.73|15.29|Punaiset hiekkadyynit Namibiassa, Afrikan alaosassa vasemmalla.
maailma|elephant|Okavangon suisto|-19.30|22.90|Botswanassa, Afrikan alaosassa.
maailma|sea-turtle|Seychellit|-4.68|55.49|Saaria Intian valtameressä Afrikan oikealla puolella.
maailma|drum|Dakar|14.72|-17.47|Afrikan läntisimmässä kärjessä.
maailma|camel|Timbuktu|16.77|-3.01|Malissa, Saharan eteläreunalla.
maailma|snowing|Nuuk|64.18|-51.72|Grönlannin vasemmalla rannikolla.
`;

/** kysymys | yksikkö | vastaus | liukusäätimen yläraja */
export const LAHIN_RIVIT = `
Montako kilometriä Kuuhun on keskimäärin?|km|384400|1000000
Montako kilometriä pitkä Suomi on etelästä pohjoiseen?|km|1157|4000
Montako metriä pitkä oli Titanic?|m|269|1000
Montako metriä korkea on Lontoon Big Benin torni?|m|96|400
Montako metriä korkea on Vapaudenpatsas jalustoineen?|m|93|400
Montako grammaa painaa miesten keihäs?|g|800|3000
Montako metriä korkea on Tampereen Näsinneula?|m|168|600
Montako metriä korkea on Pisan kalteva torni?|m|56|200
Montako kerrosta on New Yorkin Empire State Buildingissa?|kerrosta|102|300
Montako kilometriä pitkä on Niili?|km|6650|15000
Montako astetta kuuma Auringon pinta suunnilleen on?|astetta|5500|20000
Montako päivää kana hautoo muniaan ennen kuin tiput kuoriutuvat?|päivää|21|90
Montako grammaa painoi puhelin Nokia 3310?|g|133|500
Montako kilometriä on Maan läpimitta?|km|12742|40000
Montako päivää kissa suunnilleen odottaa poikasiaan?|päivää|65|200
Montako kilometriä on Helsingistä Tallinnaan linnuntietä suunnilleen?|km|80|300
Montako saarta Suomessa virallisesti on?|saarta|178947|600000
Montako metriä syvä on Itämeri syvimmillään?|m|459|2000
Montako huonetta on Buckinghamin palatsissa?|huonetta|775|3000
Montako minuuttia avaruusasemalla kestää kiertää Maa suunnilleen?|minuuttia|90|300
Montako kirjainta on sanassa lentokone­suihku­turbiini­moottori­apu­mekaanikko­ali­upseeri­oppilas?|kirjainta|61|200
Montako munaa kana munii vuodessa suunnilleen?|munaa|300|1000
Montako metriä pitkäksi sinivalas voi kasvaa suunnilleen?|m|30|100
Montako hiusta ihmisen päässä on suunnilleen?|hiusta|100000|500000
Montako asukasta Islannissa on suunnilleen?|asukasta|390000|1000000
Montako asukasta Helsingissä on suunnilleen?|asukasta|680000|2000000
Montako kilometriä on linnuntietä Helsingistä Pariisiin suunnilleen?|km|1900|6000
Montako kiloa kahvia suomalainen juo vuodessa suunnilleen?|kg|10|50
Montako kilometriä tunnissa Pendolino ajaa Suomessa enimmillään?|km/h|220|600
Montako metriä korkea on Dubain Burj Khalifa?|m|828|2500
Montako metriä korkea on Suomen korkein tunturi Halti Suomen puolella?|m|1324|4000
Montako miljoonaa kilometriä on Maasta Aurinkoon keskimäärin?|miljoonaa km|150|500
Montako kertaa aikuisen sydän lyö minuutissa levossa suunnilleen?|kertaa|70|200
Montako kiloa aikuinen afrikannorsu-uros painaa suunnilleen?|kg|6000|20000
Montako kilometriä tunnissa gepardi juoksee enimmillään suunnilleen?|km/h|110|300
Montako silmää mehiläisellä on?|silmää|5|20
Montako hammasta aikuisella koiralla on?|hammasta|42|120
Montako tuntia koala nukkuu vuorokaudessa suunnilleen?|tuntia|20|24
Montako poroa Suomessa on suunnilleen?|poroa|200000|600000
Montako astetta pakkasta on Suomen kylmin mitattu lämpötila?|astetta|51|100
Montako senttiä on Suomen lumensyvyysennätys?|cm|190|600
Montako tuntia aurinko on taivaalla Helsingissä juhannuksena suunnilleen?|tuntia|19|24
Montako asukasta Tampereella on suunnilleen?|asukasta|260000|800000
Montako kilometriä on Helsingistä Rovaniemelle maanteitse suunnilleen?|km|830|3000
Montako kilometriä on Helsingistä Turkuun maanteitse suunnilleen?|km|165|600
Montako kilometriä on Helsingistä Tukholmaan linnuntietä suunnilleen?|km|400|1500
Montako tuntia yölaiva kulkee Helsingistä Tukholmaan suunnilleen?|tuntia|17|50
Montako kilometriä tunnissa matkustajalentokone lentää suunnilleen?|km/h|900|3000
Montako metriä korkealla matkustajalentokone lentää suunnilleen?|m|11000|30000
Montako kilometriä on Maasta Kansainväliselle avaruusasemalle suunnilleen?|km|400|1500
Montako vuorokautta Apollo 11:n kuulento kesti suunnilleen?|vuorokautta|8|30
Montako Maapalloa pitäisi laittaa rinnakkain, jotta ne yltäisivät Auringon läpi?|maapalloa|109|400
Montako astetta kuuma Venuksen pinta on suunnilleen?|astetta|465|1500
Montako tuntia vuorokausi kestää Jupiterissa suunnilleen?|tuntia|10|40
Montako kilokaloria yhdessä banaanissa on suunnilleen?|kcal|100|400
Montako astetta pakkasta pakastimessa tavallisesti on?|astetta|18|60
Montako kiloa aikuinen hirvisonni painaa suunnilleen?|kg|500|1500
Montako vuotta kotikissa elää suunnilleen?|vuotta|15|50
Montako litraa maitoa suomalainen lehmä lypsää päivässä suunnilleen?|litraa|30|100
Montako litraa maitoa tarvitaan yhteen kiloon juustoa suunnilleen?|litraa|10|40
Montako metriä korkea on Rio de Janeiron Kristus-patsas ilman jalustaa?|m|30|100
Montako vuotta vanha Gizan suuri pyramidi on suunnilleen?|vuotta|4500|10000
Montako kilometriä pitkä on Englannin kanaalin alittava junatunneli?|km|50|200
Montako grammaa jalkapallo painaa suunnilleen?|g|430|1500
Montako grammaa jääkiekko painaa suunnilleen?|g|165|500
Montako grammaa painaa yksi tavallinen A4-paperiarkki?|g|5|30
Montako metriä pitkä on aikuisen ohutsuoli suunnilleen?|m|6|20
Montako senttiä hius kasvaa kuukaudessa suunnilleen?|cm|1|10
Montako grammaa aikuisen aivot painavat suunnilleen?|g|1400|5000
Montako prosenttia ihmisen kehosta on vettä suunnilleen?|%|60|100
Montako prosenttia Maan pinnasta on vettä suunnilleen?|%|71|100
Montako prosenttia Suomen pinta-alasta on metsää suunnilleen?|%|75|100
*Montako kilometriä on Rovaniemen keskustasta napapiirille suunnilleen?|km|8|50
Montako senttiä pitkä on tavallinen vastasyntynyt vauva suunnilleen?|cm|50|150
Montako grammaa tavallinen vastasyntynyt vauva painaa suunnilleen?|g|3500|10000
Montako metriä sekunnissa nopein ihminen juoksee suunnilleen?|m/s|12|50
Montako grammaa tavallinen kananmuna painaa suunnilleen?|g|60|300
Montako tuntia vastasyntynyt vauva nukkuu vuorokaudessa suunnilleen?|tuntia|16|24
Montako kuukautta norsun tiineys kestää suunnilleen?|kuukautta|22|60
Montako kiloa painaa tavallinen henkilöauto suunnilleen?|kg|1500|5000
Montako litraa vettä mahtuu tavalliseen kylpyammeeseen suunnilleen?|litraa|200|1000
Montako litraa vettä kuluu kymmenen minuutin suihkussa suunnilleen?|litraa|120|500
Montako senttiä korkea on kerrostalon yksi kerros suunnilleen?|cm|300|1000
Montako kiloa painaa aikuinen jääkarhu-uros suunnilleen?|kg|500|2000
Montako kiloa painaa aikuinen karhu-uros Suomessa suunnilleen?|kg|200|1000
Montako kertaa aikuisen sydän lyö vuorokaudessa suunnilleen?|kertaa|100000|500000
Montako litraa ilmaa aikuinen hengittää vuorokaudessa suunnilleen?|litraa|11000|50000
Montako metriä pitkä on tavallinen kaupunkibussi suunnilleen?|m|12|50
Montako matkustajaa mahtuu Airbus A380 -lentokoneeseen enimmillään?|matkustajaa|853|2000
Montako kiloa painaa sinivalaan sydän suunnilleen?|kg|180|1000
Montako metriä korkea on maailman korkein elävä puu?|m|116|300
Montako kiloa painaa aikuinen strutsi suunnilleen?|kg|120|500
Montako litraa vettä janoinen kameli voi juoda kerralla suunnilleen?|litraa|100|400
Montako vuotta grönlanninhai voi elää suunnilleen?|vuotta|400|1000
Montako grammaa sokeria on 0,33 litran tavallisessa kolatölkissä?|g|35|200
Montako kilokaloria kuluu tunnin reippaalla kävelyllä suunnilleen?|kcal|300|1000
Montako metriä kenguru voi loikata yhdellä hypyllä enimmillään?|m|9|30
Montako senttiä korkealle kirppu voi hypätä suunnilleen?|cm|20|100
Montako litraa on tavallisen henkilöauton polttoainetankki suunnilleen?|litraa|50|200
Montako kilometriä tavallinen sähköauto kulkee yhdellä latauksella suunnilleen?|km|400|1500
Montako grammaa painaa tavallinen kännykkä suunnilleen?|g|200|1000
Montako askelta aikuinen ottaa kilometrin matkalla suunnilleen?|askelta|1300|5000
Montako kertaa ihminen räpäyttää silmiään minuutissa suunnilleen?|kertaa|15|100
Montako kilometriä verisuonia aikuisella ihmisellä on yhteensä suunnilleen?|km|100000|500000
Montako päivää yksi punasolu elää suunnilleen?|päivää|120|500
Montako porrasta on Eiffel-tornin huipulle?|porrasta|1665|5000
Montako ikkunaa on New Yorkin Empire State Buildingissa?|ikkunaa|6514|20000
Montako litraa vettä on olympiauima-altaassa suunnilleen?|litraa|2500000|10000000
Montako tonnia painaa Eiffel-torni suunnilleen?|tonnia|10000|50000
Montako litraa jäätelöä suomalainen syö vuodessa suunnilleen?|litraa|12|50
Montako kiloa painaa aikuinen kotikissa suunnilleen?|kg|4|20
Montako minuuttia muna keitetään kovaksi suunnilleen?|minuuttia|9|30
Montako kiloa painaa vastasyntynyt norsuvauva suunnilleen?|kg|100|400
Montako kiloa painaa sinivalaan kieli suunnilleen?|kg|2700|10000
Montako metriä pitkä on sinivalaan vastasyntynyt vauva suunnilleen?|m|7|40
Montako senttiä pitkä on kirahvin kieli suunnilleen?|cm|45|200
Montako senttiä pitkä kirahvi on heti synnyttyään suunnilleen?|cm|180|600
Montako grammaa painaa vastasyntynyt panda suunnilleen?|g|100|1500
Montako grammaa painaa vastasyntynyt karhunpentu suunnilleen?|g|350|4000
Montako senttiä pitkä on vastasyntynyt kenguru suunnilleen?|cm|2|40
Montako kiloa painaa vastasyntynyt hevosenvarsa suunnilleen?|kg|50|200
Montako grammaa painaa yksi strutsinmuna suunnilleen?|g|1400|6000
Montako minuuttia strutsinmunaa pitää keittää, että se on kova?|minuuttia|90|300
Montako kilometriä tunnissa karhu juoksee perässäsi enimmillään suunnilleen?|km/h|50|150
Montako kilometriä tunnissa virtahepo juoksee maalla suunnilleen?|km/h|30|120
Montako kilometriä tunnissa strutsi juoksee enimmillään suunnilleen?|km/h|70|200
Kuinka monen kilometrin päähän leijonan karjunta kuuluu enimmillään suunnilleen?|km|8|50
Montako litraa vettä norsu juo päivässä suunnilleen?|litraa|150|800
Montako kiloa ruokaa norsu syö päivässä suunnilleen?|kg|150|800
Montako litraa vettä lehmä juo päivässä suunnilleen?|litraa|100|500
Montako astetta pöllö pystyy kääntämään päätään?|astetta|270|360
Montako piikkiä siilillä on suunnilleen?|piikkiä|6000|30000
Montako mehiläistä yhdessä pesässä asuu kesällä suunnilleen?|mehiläistä|50000|200000
Montako mehiläistä tekee koko elämänsä työtä yhden hunajateelusikallisen eteen suunnilleen?|mehiläistä|12|200
Montako kertaa sekunnissa kolibri räpyttää siipiään suunnilleen?|kertaa|70|300
Montako kertaa minuutissa lentävän kolibrin sydän voi lyödä enimmillään suunnilleen?|kertaa|1200|5000
Montako imukuppia on isolla tyynenmerenmustekalalla suunnilleen?|imukuppia|2000|10000
Montako senttiä leveä on jättiläiskalmarin silmä suunnilleen?|cm|27|120
Montako senttiä pitkäksi sarvivalaan syöksyhammas kasvaa enimmillään suunnilleen?|cm|300|1000
Montako metriä pitkä on valashai suunnilleen?|m|12|60
Montako metriä pitkä on maailman pisin majavan rakentama pato suunnilleen?|m|850|3000
Montako kiloa painoi maailman painavin linnunpesä suunnilleen?|kg|2700|10000
Montako senttiä pitkä oli maailman pisin kissa kuonosta hännänpäähän?|cm|123|400
Montako senttiä korkea oli maailman korkein koira selästä mitattuna?|cm|112|300
Minkä ikäiseksi eli maailman vanhin kissa?|vuotta|38|100
Montako tennispalloa ennätyskoira mahdutti kerralla suuhunsa?|palloa|6|40
Montako senttiä pitkä oli suurin vankeudessa elänyt krokotiili?|cm|617|2000
Montako kiloa painaa Suomen suurin virallinen ennätyshauki suunnilleen?|kg|19|100
Montako senttiä pitkä on tavallinen kyykäärme suunnilleen?|cm|65|300
Montako sekuntia kesti kanan pisin mitattu lento?|sekuntia|13|120
Montako kiloa painaa tavallinen kesän poutapilvi suunnilleen?|kg|500000|2000000
Montako senttiä leveä oli maailman suurin mitattu rae suunnilleen?|cm|20|100
Montako senttiä leveä oli maailman suurin lumihiutale, jos vanhaan ennätykseen on uskominen?|cm|38|200
Montako metriä korkea oli maailman korkein lumiukko suunnilleen?|m|37|200
Montako metriä korkea oli maailman korkein hiekkalinna suunnilleen?|m|21|100
Montako metriä korkea oli maailman korkein Lego-palikoista tehty torni suunnilleen?|m|35|200
Montako kiloa painoi maailman raskain kurpitsa suunnilleen?|kg|1430|5000
Montako senttiä pitkä oli kaikkien aikojen pisin ihminen?|cm|272|500
Montako senttiä pitkät olivat maailman pisimmät viikset?|cm|429|1500
Montako senttiä pitkät olivat maailman pisimmät mitatut hiukset suunnilleen?|cm|560|2000
Montako senttiä pitkät olivat ennätysnaisen kaikki kymmenen kynttä yhteensä suunnilleen?|cm|1300|5000
Montako vuotta kesti maailman pisin hikka?|vuotta|68|100
Montako vuorokautta pisimpään valvonut koululainen oli hereillä?|vuorokautta|11|50
Montako T-paitaa maailmanennätysmies puki päällekkäin?|paitaa|260|1000
Montako lusikkaa ennätysmies sai pysymään ihollaan yhtä aikaa suunnilleen?|lusikkaa|96|400
Montako hodaria maailmanmestari söi kymmenessä minuutissa ennätyskisassaan vuonna 2021?|hodaria|76|200
Montako kertaa paperin on saanut taitettua puoliksi ennätysyrityksessä?|kertaa|12|100
Montako vuorokautta kesti maailman pisin Monopoli-peli?|vuorokautta|70|365
Montako tuntia kesti maailman pisin tennisottelu, joka pelattiin Wimbledonissa?|tuntia|11|60
Montako sekuntia Rubikin kuution ratkaisuun kuluu maailman nopeimmalta suunnilleen?|sekuntia|3|90
Montako piin desimaalia muistiennätyksen tekijä osasi ulkoa?|desimaalia|70000|250000
Montako minuuttia maailman kestävin mies pysyi lankutusasennossa?|minuuttia|578|1500
Montako metriä kännykkä on lentänyt kännykänheiton ennätyksessä suunnilleen?|m|110|300
Montako metriä saapas on lentänyt saappaanheiton ennätyksessä suunnilleen?|m|68|200
Montako metriä kirsikankivi on lentänyt sylkemisen ennätyksessä suunnilleen?|m|28|150
Montako metriä pitkä on eukonkannon MM-kisojen rata Sonkajärvellä suunnilleen?|m|253|1000
Montako metriä pitkän mäen englantilaiset juoksevat alas juuston perässä suunnilleen?|m|180|1000
Montako minuuttia kesti maailman lyhin sota suunnilleen?|minuuttia|38|300
Montako kiloa tomaatteja heitellään Espanjan tomaattisodassa suunnilleen?|kg|150000|500000
Montako kiloa maalia Eiffel-torniin kuluu yhdellä maalauskerralla suunnilleen?|kg|60000|200000
Montako senttiä korkea on Mona Lisa -maalaus?|cm|77|400
Montako senttiä korkea on Kööpenhaminan Pieni merenneito -patsas?|cm|125|600
Montako senttiä pitkä on Vapaudenpatsaan etusormi suunnilleen?|cm|244|1000
Montako senttiä pitkä on Vapaudenpatsaan nenä suunnilleen?|cm|137|800
Montako senttiä pitkä on Big Benin kellotaulun minuuttiviisari suunnilleen?|cm|420|1500
Montako metriä sivussa Pisan tornin huippu on suorasta tornista suunnilleen?|m|4|40
Montako kiloa painaa yksi Kheopsin pyramidin kivi keskimäärin?|kg|2500|20000
Montako senttiä korkea on Oscar-patsas suunnilleen?|cm|34|150
Montako senttiä korkea on jääkiekon Stanley Cup -pokaali?|cm|89|300
Montako kiloa painoi ritarin täysi haarniska suunnilleen?|kg|25|150
Montako senttiä pitkä Napoleon oli suunnilleen?|cm|168|250
Montako corgi-koiraa kuningatar Elisabet omisti elämänsä aikana suunnilleen?|koiraa|30|200
Montako metriä Ruotsin ylpeys Vaasa-laiva ehti purjehtia ennen kuin upposi suunnilleen?|m|1300|10000
Montako ihmistä on kävellyt Kuussa?|ihmistä|12|100
Montako kiloa kiviä Kuusta on tuotu ihmisten matkoilla Maahan suunnilleen?|kg|382|3000
Montako kiloa painaa Maassa avaruuskävelypuku suunnilleen?|kg|127|500
Montako kiloa painoi vuoden 1982 autopuhelin Mobira Senator suunnilleen?|kg|10|60
Montako grammaa painoi maailman ensimmäinen kaupan kännykkä suunnilleen?|g|800|5000
Montako dollaria maksoi maailman ensimmäinen kaupan kännykkä vuonna 1983 suunnilleen?|dollaria|4000|20000
Montako kiloa painoi ensimmäinen kovalevy, johon mahtui yhden valokuvan verran tietoa, suunnilleen?|kg|900|5000
Montako kiloa painoi ensimmäinen myyty mikroaaltouuni suunnilleen?|kg|340|1500
Montako kiloa painoi 1940-luvun tietokone ENIAC suunnilleen?|kg|27000|100000
Montako kiloa painaa miljoona euroa viidenkymmenen euron seteleinä suunnilleen?|kg|18|200
Montako senttiä korkea on miljoonan euron pino sadan euron seteleitä suunnilleen?|cm|110|1000
Montako kiloa painaa elokuvista tuttu iso kultaharkko suunnilleen?|kg|12|60
Montako Lego-palikkaa voi pinota päällekkäin ennen kuin alin murtuu suunnilleen?|palikkaa|375000|1500000
Montako kiloa painaa täyteen lastattu jumbojetti lähtiessään suunnilleen?|kg|400000|1500000
Montako sekuntia Formula 1 -tallilta kuluu neljän renkaan vaihtoon suunnilleen?|sekuntia|2|60
Montako kiloa Formula 1 -kuljettaja voi laihtua yhden kisan aikana suunnilleen?|kg|3|25
Montako kilometriä tunnissa kiekko lentää NHL:n taitokisojen kovimmassa laukauksessa suunnilleen?|km/h|175|500
Montako kilometriä tunnissa pallo lentää tenniksen kovimmassa syötössä suunnilleen?|km/h|263|700
Montako metriä pitkä on lentomäen virallinen maailmanennätys suunnilleen?|m|254|600
Montako kiloa painaa huippusumopainija suunnilleen?|kg|160|500
Montako vuotta ihminen nukkuu koko elämänsä aikana suunnilleen?|vuotta|26|80
Montako hiusta irtoaa päästäsi päivässä suunnilleen?|hiusta|75|500
Montako millimetriä sormenkynsi kasvaa vuodessa suunnilleen?|mm|42|300
Montako kiloa painaa aikuisen pää suunnilleen?|kg|5|40
Montako saunaa Suomessa on suunnilleen?|saunaa|3000000|10000000
Montako asukasta on Sottungassa, Suomen pienimmässä kunnassa, suunnilleen?|asukasta|100|2000
*Montako metriä korkea on New Yorkin Rockefeller Centerin kuuluisa joulukuusi suunnilleen?|m|23|120
*Montako kiloa painaa tavallinen joulukinkku suunnilleen?|kg|7|40
`;

/** kasi | sormet | osoita | ilme  — kuva — tehtävä */
export const HUIJARI_RIVIT = `
kasi|night-sleep|Nosta käsi, jos olet nukahtanut elokuvan aikana
kasi|key|Nosta käsi, jos olet hukannut avaimen
kasi|present|Nosta käsi, jos olet saanut saman lahjan kahdesti
kasi|mirror-mirror|Nosta käsi, jos puhut joskus itseksesi
kasi|pizza-slice|Nosta käsi, jos söisit pizzaa aamiaiseksi
osoita|spider-alt|Osoita sitä, joka uskaltaisi ottaa hämähäkin käteen
osoita|alarm-clock|Osoita sitä, joka heräsi tänään ensimmäisenä
ilme|soccer-ball|Tee ilme, kun oma joukkue häviää
ilme|broccoli|Tee ilme, kun suklaakakku olikin tehty parsakaalista
*ilme|socks|Tee ilme, kun saat lahjaksi sukat
kasi|soap|Nosta käsi, jos olet syönyt vahingossa saippuaa
kasi|window|Nosta käsi, jos olet rikkonut ikkunan tai lasin
kasi|elevator|Nosta käsi, jos olet jäänyt jumiin hissiin tai vessaan
kasi|microphone|Nosta käsi, jos olet laulanut karaokea
kasi|canoe|Nosta käsi, jos olet pudonnut veteen vaatteet päällä
kasi|run|Nosta käsi, jos olet juossut karkuun lintua
kasi|alarm-clock|Nosta käsi, jos olet nukkunut pommiin
kasi|pencil|Nosta käsi, jos olet piirtänyt seinään
kasi|scissors|Nosta käsi, jos olet leikannut nuken, sisaruksen tai lemmikin tukkaa
kasi|tv|Nosta käsi, jos olet itkenyt elokuvan takia
kasi|retro-controller|Nosta käsi, jos olet suuttunut hävitystä pelistä
kasi|cookie|Nosta käsi, jos olet syönyt lattialle pudonnutta ruokaa
kasi|shopping-cart|Nosta käsi, jos olet eksynyt kaupassa
sormet|chocolate-bar|Näytä sormilla, montako karkkia ottaisit, jos kukaan ei näe
osoita|sleepy|Osoita sitä, jota on vaikein saada hereille
osoita|phone|Osoita sitä, joka puhuu pisimpiä puheluita
osoita|dice-six-faces-five|Osoita sitä, joka voittaa useimmiten lautapeleissä
osoita|magic-hat|Osoita sitä, joka osaisi pitää salaisuuden
ilme|snake|Tee ilme, kun sängyssä on käärme
ilme|chocolate-bar|Tee ilme, kun syöt maailman parasta suklaata
ilme|clown|Tee ilme, kun yrität olla nauramatta
ilme|cheese-wedge|Tee ilme, kun haistat pahaa hajua
ilme|photo-camera|Tee ilme, jolla olet passikuvassa
*kasi|present|Nosta käsi, jos olet ravistellut lahjaa etukäteen
*ilme|santa-hat|Tee ilme, kun Joulupukki koputtaa oveen
kasi|bed|Nosta käsi, jos olet joskus nukkunut lattialla
kasi|tooth|Nosta käsi, jos sinulta puuttuu nyt hammas
kasi|cat|Nosta käsi, jos sinua on raapinut kissa
kasi|tv|Nosta käsi, jos olet katsonut saman elokuvan yli viisi kertaa
kasi|phone|Nosta käsi, jos olet soittanut väärään numeroon
kasi|key|Nosta käsi, jos olet lukinnut itsesi ulos
kasi|socks|Nosta käsi, jos sinulla on nyt eriparisukat
kasi|cake-slice|Nosta käsi, jos olet syönyt kakkua aamupalaksi
osoita|dice-six-faces-five|Osoita sitä, joka keksii sääntöjä kesken pelin
osoita|rocket|Osoita sitä, joka keksii hulluimmat ideat
osoita|treasure-map|Osoita sitä, joka lähtisi aarteen perään ilman eväitä
osoita|tooth|Osoita sitä, jolla on hauskin hymy
osoita|crown|Osoita sitä, joka päättää kaikesta
osoita|clown|Osoita sitä, joka saa kaikki nauramaan
ilme|clown|Tee ilme, kun kuulet huonon vitsin
ilme|crown|Tee ilme, kun sinut kruunataan
ilme|broccoli|Tee ilme, kun lautaselle tulee lisää kasviksia
*kasi|santa-hat|Nosta käsi, jos olet nähnyt tontun ikkunan takana
kasi|phone|Nosta käsi, jos olet nauranut niin, että vatsaan sattui
kasi|present|Nosta käsi, jos olet unohtanut jonkun syntymäpäivän
kasi|ghost|Nosta käsi, jos olet säikähtänyt omaa peilikuvaasi
kasi|cat|Nosta käsi, jos olet joskus puhunut eläimelle kuin ihmiselle
osoita|ghost|Osoita sitä, joka säikähtää helpoimmin
ilme|present|Tee ilme, kun avaat lahjan, josta et pidä
ilme|trophy|Tee ilme, kun tulet toiseksi
ilme|cake-slice|Tee ilme, kun joku ottaa viimeisen kakkupalan
ilme|mirror-mirror|Tee ilme, kun herätessä hiukset ovat pystyssä
kasi|tooth|Nosta käsi, jos olet jännittänyt hammaslääkäriä
kasi|pizza-slice|Nosta käsi, jos tykkäät ananaksesta pizzassa
kasi|cookie|Nosta käsi, jos olet syönyt toisen herkun ja antanut syyttömän kärsiä
kasi|chocolate-bar|Nosta käsi, jos sinulla on juuri nyt karkkikätkö
kasi|book-pile|Nosta käsi, jos olet kehunut kirjaa, jota et ole lukenut
kasi|present|Nosta käsi, jos olet antanut eteenpäin lahjan, jonka sait itse
kasi|present|Nosta käsi, jos olet valehdellut pitäväsi lahjasta
kasi|smartphone|Nosta käsi, jos olet esittänyt puhuvasi puhelimessa
kasi|smartphone|Nosta käsi, jos olet pudottanut puhelimen naamallesi
kasi|smartphone|Nosta käsi, jos olet lähettänyt viestin väärälle ihmiselle
kasi|smartphone|Nosta käsi, jos olet jättänyt viestiin vastaamatta tahallasi
kasi|wooden-door|Nosta käsi, jos olet piiloutunut, kun ovikello soi
kasi|wooden-door|Nosta käsi, jos olet työntänyt ovea, jossa lukee VEDÄ
kasi|window|Nosta käsi, jos olet kävellyt päin lasiovea
kasi|dice-six-faces-five|Nosta käsi, jos olet huijannut lautapelissä
kasi|dice-six-faces-five|Nosta käsi, jos olet huijannut tänään
kasi|dice-six-faces-five|Nosta käsi, jos olet hävinnyt lapselle ja ollut oikeasti vihainen
kasi|broom|Nosta käsi, jos olet työntänyt sotkun kaappiin ennen vieraita
kasi|broom|Nosta käsi, jos olet lakaissut roskat maton alle
kasi|key|Nosta käsi, jos olet etsinyt avaimia, jotka olivat kädessäsi
kasi|spectacles|Nosta käsi, jos olet etsinyt laseja omasta päästäsi
kasi|cake-slice|Nosta käsi, jos olet syönyt kakusta vain koristeet
kasi|cake-slice|Nosta käsi, jos olet väittänyt, ettet tiedä, kuka söi kakun
kasi|sitting-dog|Nosta käsi, jos olet syyttänyt koiraa omasta teostasi
kasi|cat|Nosta käsi, jos olet pyytänyt eläimeltä anteeksi
kasi|cat|Nosta käsi, jos eläin on voittanut sinut väittelyssä
kasi|shopping-cart|Nosta käsi, jos olet piiloutunut tutulta kaupassa
kasi|shopping-cart|Nosta käsi, jos olet halannut kaupassa väärää ihmistä
kasi|shopping-cart|Nosta käsi, jos olet syönyt jotain jo ennen kassaa
kasi|bus|Nosta käsi, jos olet ajanut pysäkin ohi, koska et kehdannut painaa nappia
kasi|bus|Nosta käsi, jos olet noussut väärään bussiin
kasi|car-wheel|Nosta käsi, jos olet yrittänyt mennä väärään autoon
kasi|car-key|Nosta käsi, jos olet kadottanut auton parkkipaikalle
kasi|speed-boat|Nosta käsi, jos olet väittänyt osaavasi jotain, mitä et osannut
kasi|think|Nosta käsi, jos olet unohtanut jonkun nimen kesken esittelyn
kasi|think|Nosta käsi, jos et muista jonkun täällä syntymäpäivää
kasi|conversation|Nosta käsi, jos olet nauranut vitsille, jota et ymmärtänyt
kasi|conversation|Nosta käsi, jos olet nyökytellyt, vaikka et kuunnellut yhtään
kasi|conversation|Nosta käsi, jos olet kertonut tänään eteenpäin juorun
kasi|conversation|Nosta käsi, jos olet paljastanut toisen salaisuuden
kasi|conversation|Nosta käsi, jos tiedät täältä jonkun salaisuuden
kasi|hidden|Nosta käsi, jos sinulla on salaisuus, jota kukaan täällä ei tiedä
kasi|hidden|Nosta käsi, jos olet salakuunnellut oven takana
kasi|open-book|Nosta käsi, jos olet lukenut jonkun päiväkirjaa tai viestejä
kasi|teacher|Nosta käsi, jos olet kutsunut opettajaa vahingossa äidiksi
kasi|teacher|Nosta käsi, jos olet joutunut rehtorin puheille
kasi|pencil|Nosta käsi, jos olet lunttannut kokeessa
kasi|medical-thermometer|Nosta käsi, jos olet esittänyt kipeää päästäksesi pois koulusta tai töistä
kasi|alarm-clock|Nosta käsi, jos olet väittänyt olevasi matkalla, vaikka olit vielä kotona
kasi|alarm-clock|Nosta käsi, jos myöhästyit johonkin tällä viikolla
kasi|bed|Nosta käsi, jos olet esittänyt nukkuvaa
kasi|sleepy|Nosta käsi, jos olet nukahtanut kesken jonkun puheen
kasi|cooking-pot|Nosta käsi, jos olet kehunut kamalaa ruokaa
kasi|cooking-pot|Nosta käsi, jos olet saanut palohälyttimen soimaan ruoanlaitolla
kasi|full-pizza|Nosta käsi, jos olet ottanut viimeisen palan ja esittänyt, ettet huomannut
kasi|milk-carton|Nosta käsi, jos olet juonut suoraan maitopurkista
kasi|fridge|Nosta käsi, jos olet syönyt kaapilla seisten keskellä yötä
kasi|scissors|Nosta käsi, jos olet leikannut hiuksesi itse ja katunut heti
kasi|mirror-mirror|Nosta käsi, jos olet harjoitellut riitaa peilin edessä
kasi|shower|Nosta käsi, jos olet keksinyt suihkussa loistavan vastauksen liian myöhään
kasi|microphone|Nosta käsi, jos olet laulanut vuosia väärät sanat johonkin lauluun
kasi|tv|Nosta käsi, jos olet itkenyt piirretyn takia
kasi|tv|Nosta käsi, jos olet katsonut yhteistä sarjaa salaa edelle
kasi|photo-camera|Nosta käsi, jos olet ottanut tänään kuvan itsestäsi
kasi|photo-camera|Nosta käsi, jos olet poistanut kuvan, jossa näytät perunalta
kasi|spider-alt|Nosta käsi, jos olet kiljunut ötökän takia tänä vuonna
kasi|snail|Nosta käsi, jos olet astunut paljain jaloin etanan päälle
kasi|snowing|Nosta käsi, jos olet nuollut metallia pakkasella
kasi|canoe|Nosta käsi, jos olet työntänyt jonkun veteen
kasi|umbrella|Nosta käsi, jos olet vienyt vahingossa toisen sateenvarjon tai takin
kasi|spoon|Nosta käsi, jos kotonasi on jotain, mikä on oikeasti jonkun toisen
kasi|hand|Nosta käsi, jos olet moikannut ihmistä, joka ei moikannut sinua
kasi|run|Nosta käsi, jos olet juossut bussiin ja esittänyt sitten lenkkeilijää
kasi|megaphone|Nosta käsi, jos olet huutanut väärälle joukkueelle hurraa
kasi|megaphone|Nosta käsi, jos olet riidellyt tällä viikolla
kasi|megaphone|Nosta käsi, jos olet riidellyt koneen tai laitteen kanssa
kasi|crown|Nosta käsi, jos olet mielestäsi porukan paras autonkuljettaja, nyt tai isona
kasi|crown|Nosta käsi, jos uskot olevasi fiksumpi kuin vieressäsi istuva
kasi|trophy|Nosta käsi, jos aiot voittaa tämän pelin hinnalla millä hyvänsä
kasi|spy|Nosta käsi, jos olet joskus seurannut jotakuta salaa leikilläsi
kasi|house|Nosta käsi, jos olisit juuri nyt mieluummin omassa sängyssä
kasi|ghost|Nosta käsi, jos olet juossut valokatkaisijalta sänkyyn, ettei mikään nappaa
kasi|balloons|Nosta käsi, jos olet lähtenyt juhlista hyvästelemättä
kasi|scales|Nosta käsi, jos olet syyttänyt sisarusta tai kaveria jostain, minkä teit itse
kasi|socks|Nosta käsi, jos sinulla on juuri nyt reikä sukassa
kasi|t-shirt|Nosta käsi, jos olet pitänyt samaa paitaa kolme päivää putkeen
kasi|t-shirt|Nosta käsi, jos olet kulkenut koko päivän paita väärin päin
kasi|toothbrush|Nosta käsi, jos olet väittänyt pesseesi hampaat, vaikka et pessyt
kasi|toothbrush|Nosta käsi, jos olet käyttänyt vahingossa toisen hammasharjaa
kasi|bone-gnawer|Nosta käsi, jos olet maistanut koiran tai kissan ruokaa
kasi|bubbles|Nosta käsi, jos olet nielaissut purukumin
kasi|money-stack|Nosta käsi, jos olet ”unohtanut” olevasi velkaa
kasi|wallet|Nosta käsi, jos ostit viimeksi jotain, mitä et tarvinnut
kasi|vote|Nosta käsi, jos olet joskus äänestänyt itseäsi
sormet|chocolate-bar|Näytä sormilla, montako karkkia olet syönyt tänään oikeasti
sormet|socks|Näytä sormilla, montako päivää samat sukat vielä menisivät
sormet|alarm-clock|Näytä sormilla, montako kertaa torkutat herätyskelloa
sormet|smartphone|Näytä sormilla, montako tuntia kestäisit ilman puhelinta tai tablettia
sormet|hidden|Näytä sormilla, montako valhetta olet kertonut tällä viikolla
sormet|megaphone|Näytä sormilla, kuinka helposti suutut
sormet|megaphone|Näytä sormilla, kuinka rasittava osaat olla
sormet|megaphone|Näytä sormilla, kuinka kovaa kuorsaat, jos olet rehellinen
sormet|dice-six-faces-five|Näytä sormilla, kuinka huono häviäjä olet
sormet|crown|Näytä sormilla, kuinka usein olet oikeassa
sormet|crown|Näytä sormilla, kuinka monta päivää selviäisit maan johtajana
sormet|campfire|Näytä sormilla, montako päivää selviäisit yksin metsässä
sormet|castle|Näytä sormilla, montako päivää selviäisit keskiajalla
sormet|werewolf|Näytä sormilla, montako zombia kaataisit ennen kuin väsyisit
sormet|prisoner|Näytä sormilla, montako tuntia pysyisit kuulustelussa hiljaa
sormet|money-stack|Näytä sormilla, montako tuhatta pyytäisit siitä, että söisit madon
sormet|money-stack|Näytä sormilla, montako tuhatta pyytäisit, että pitäisit kasvomaalausta viikon
sormet|earth-worm|Näytä sormilla, montako matoa söisit miljoonasta eurosta
sormet|scissors|Näytä sormilla, kuinka paljon luotat vieressäsi istuvaan kampaajana
sormet|race-car|Näytä sormilla, kuinka paljon pelottaisi vieressäsi istuvan kyydissä
sormet|secret-book|Näytä sormilla, kuinka hyvin pidät salaisuuden
sormet|broom|Näytä sormilla, kuinka sotkuinen huoneesi on juuri nyt
sormet|microphone|Näytä sormilla, kuinka kamalasti laulat
sormet|think|Näytä sormilla, montako kertaa olet unohtanut jotain tänään
sormet|sleepy|Näytä sormilla, kuinka mielelläsi menisit nyt nukkumaan
sormet|sofa|Näytä sormilla, montako tuntia pystyt makaamaan sohvalla liikkumatta
sormet|shopping-bag|Näytä sormilla, montako turhaa tavaraa ostit tänä vuonna
sormet|full-pizza|Näytä sormilla, montako pizzapalaa söisit, jos kukaan ei laskisi
sormet|snake|Näytä sormilla, kuinka lähelle käärmettä menisit, metreinä
sormet|clown|Näytä sormilla, kuinka hauska olet omasta mielestäsi
sormet|mirror-mirror|Näytä sormilla, montako kertaa katsoit tänään peiliin
sormet|bathtub|Näytä sormilla, montako päivää pärjäisit ilman suihkua
sormet|conversation|Näytä sormilla, montako minuuttia pystyt olemaan hiljaa
sormet|exit-door|Näytä sormilla, montako tuntia vieraat jaksavat olla kivoja
sormet|cat|Näytä sormilla, montako kissaa on jo liikaa
sormet|spider-alt|Näytä sormilla, montako hämähäkkiä saa asua kotonasi
sormet|raining|Näytä sormilla, kuinka paljon ärsyttää, kun joku syö äänekkäästi
sormet|tv|Näytä sormilla, montako jaksoa on ”ihan vain yksi jakso”
sormet|pointing|Näytä sormilla, kuinka monta riitaa oli viimeksi sinun syytäsi kymmenestä
sormet|trophy|Näytä sormilla, kuinka varma olet, että voitat tämän pelin
osoita|microphone|Osoita sitä, jonka laulua kuuntelisit vain maksusta
osoita|dice-six-faces-five|Osoita sitä, joka huijaa peleissä
osoita|dice-six-faces-five|Osoita sitä, joka suuttuu, jos häviää tänään
osoita|chocolate-bar|Osoita sitä, jolle et uskaltaisi jättää karkkipussia vartioitavaksi
osoita|run|Osoita sitä, joka juoksisi ensimmäisenä karkuun
osoita|werewolf|Osoita sitä, joka jäisi ensimmäisenä zombien kiinni
osoita|shield|Osoita sitä, jonka taakse menisit piiloon
osoita|prisoner|Osoita sitä, joka joutuisi ensimmäisenä vankilaan
osoita|prisoner|Osoita sitä, joka auttaisi sinut pakoon vankilasta
osoita|money-stack|Osoita sitä, jolle et lainaisi rahaa
osoita|money-stack|Osoita sitä, joka hassaisi lottovoiton viikossa
osoita|secret-book|Osoita sitä, jolle et kerro salaisuuksia
osoita|secret-book|Osoita sitä, joka tietää sinusta liikaa
osoita|megaphone|Osoita sitä, joka puhuu eniten
osoita|megaphone|Osoita sitä, jonka ääni kuuluu naapuriin
osoita|boxing-glove|Osoita sitä, jota vastaan et ikinä väittelisi
osoita|boxing-glove|Osoita sitä, jonka voittaisit painissa
osoita|sleepy|Osoita sitä, joka kuorsaa
osoita|alarm-clock|Osoita sitä, joka on aina myöhässä
osoita|car-wheel|Osoita sitä, jonka kyytiin et uskaltaisi
osoita|scissors|Osoita sitä, jonka et antaisi leikata hiuksiasi
osoita|cooking-pot|Osoita sitä, joka polttaisi veden pohjaan
osoita|treasure-map|Osoita sitä, joka eksyisi omalla pihallaan
osoita|treasure-map|Osoita sitä, joka löytäisi aarteen ja pitäisi sen itse
osoita|smartphone|Osoita sitä, joka näpyttää puhelinta eniten
osoita|clown|Osoita sitä, jonka vitsit ovat huonoimpia
osoita|clown|Osoita sitä, joka nauraa omille jutuilleen
osoita|drama-masks|Osoita sitä, joka liioittelee eniten
osoita|drama-masks|Osoita sitä, joka valehtelee parhaiten
osoita|drama-masks|Osoita sitä, jonka valheen huomaa heti
osoita|crown|Osoita sitä, joka luulee olevansa pomo
osoita|crown|Osoita sitä, joka oikeasti on pomo
osoita|island|Osoita sitä, jonka kanssa et haluaisi autiolle saarelle
osoita|island|Osoita sitä, joka söisi autiolla saarella kaikki eväät
osoita|broom|Osoita sitä, joka katoaa aina, kun pitää siivota
osoita|spy|Osoita sitä, joka olisi surkein vakooja
osoita|spy|Osoita sitä, jota epäilet huijariksi jo valmiiksi
osoita|ghost|Osoita sitä, joka kiljuisi kovimmin kummitustalossa
osoita|baby-face|Osoita sitä, joka on eniten lapsi
osoita|cat|Osoita sitä, joka on muuttumassa kissaksi
osoita|laurels-trophy|Osoita sitä, joka muistuttaa voitostaan vielä ensi vuonna
osoita|fridge|Osoita sitä, joka söi viimeisen herkun
osoita|vintage-robot|Osoita sitä, joka voisi oikeasti olla robotti
osoita|ufo|Osoita sitä, jonka avaruusolennot palauttaisivat takaisin
osoita|banging-gavel|Osoita sitä, joka on aina muka oikeassa
osoita|conversation|Osoita sitä, joka keskeyttää muut
osoita|full-pizza|Osoita sitä, joka vie viimeisen palan
osoita|cactus|Osoita sitä, jolle ei kannata puhua aamulla
osoita|run|Osoita sitä, jonka vuoksi olet joskus odottanut
ilme|cooking-pot|Tee ilme, kun ruoka on kamalaa, mutta kokki katsoo sinua
ilme|present|Tee ilme, kun saat hirveän lahjan ja antaja katsoo
ilme|chocolate-bar|Tee ilme, kun jäät kiinni suu täynnä karkkia
ilme|clown|Tee ilme, kun kukaan ei nauranut vitsillesi
ilme|clown|Tee ilme, kun joku selittää vitsin, jonka jo ymmärsit
ilme|smartphone|Tee ilme, kun lähetit viestin väärälle ihmiselle
ilme|smartphone|Tee ilme, kun äiti löysi puhelimesi
ilme|spider-alt|Tee ilme, kun hämähäkki oli seinällä eikä ole siinä enää
ilme|hidden|Tee ilme, kun tiedät, kuka sen teki, mutta et kerro
ilme|hidden|Tee ilme, kun sinua epäillään ja olet syyllinen
ilme|hidden|Tee ilme, kun sinua epäillään ja olet syytön
ilme|dice-six-faces-five|Tee ilme, kun häviät mutta esität iloista
ilme|trophy|Tee ilme, kun voitat mutta esität vaatimatonta
ilme|teacher|Tee ilme, kun opettaja kysyy sinulta etkä kuunnellut
ilme|mirror-mirror|Tee ilme, kun olet mielestäsi todella hyvännäköinen
ilme|photo-camera|Tee ilme, kun valokuvaaja sanoo: ole ihan luonnollinen
ilme|microphone|Tee ilme, kun joku laulaa vieressäsi ihan pieleen
ilme|socks|Tee ilme, kun astut sukalla märkään
ilme|clay-brick|Tee ilme, kun astut legon päälle ja vauva nukkuu
ilme|elevator|Tee ilme, kun hissi pysähtyy ja vieruskaveri alkaa laulaa
ilme|car-wheel|Tee ilme, kun kuski sanoo: tästä pääsee oikaisemaan
ilme|shopping-cart|Tee ilme, kun jono ei liiku ja kassalla kaivetaan kolikoita
ilme|fork-knife-spoon|Tee ilme, kun naapuri syö suu auki
ilme|cat|Tee ilme, jolla kissa katsoo sinua maanantaina
ilme|sitting-dog|Tee ilme, jolla koira katsoo makkaraa
ilme|horse-head|Tee ilme, jolla hevonen katsoo veroilmoitusta
ilme|cow|Tee ilme, jolla lehmä katsoo ohi ajavaa junaa
ilme|vampire-dracula|Tee ilme, kun vampyyri puree vahingossa valkosipulia
ilme|crown|Tee ilme, kun kuningas huomaa olevansa pyjamassa
ilme|pool-dive|Tee ilme, kun olet jo ilmassa ja vesi näyttääkin jääkylmältä
ilme|chili-pepper|Tee ilme, kun sanoit, ettei chili ole tulista, ja nyt se on
ilme|bed|Tee ilme, kun joku avaa verhot kello seitsemän lauantaina
ilme|toothbrush|Tee ilme, kun huomaat käyttäneesi väärää hammasharjaa
ilme|gorilla|Tee ilme, kun gorilla ottaa sinua kädestä
ilme|exit-door|Tee ilme, kun vieraat sanovat jäävänsä vielä yöksi
ilme|phone|Tee ilme, kun puhelinmyyjä kysyy, onko nyt hyvä hetki
ilme|calendar|Tee ilme, kun muistat, että huomenna on maanantai
ilme|haunting|Tee ilme, jolla pelästyttäisit kummituksen
ilme|cake-slice|Tee ilme, kun joku puhaltaa sinun kynttiläsi
*kasi|present|Nosta käsi, jos olet kurkistanut lahjapakettiin etukäteen
*kasi|present|Nosta käsi, jos olet ostanut lahjoja vasta aattona
*osoita|santa-hat|Osoita sitä, joka on tänä vuonna tuhmien listalla
*osoita|present|Osoita sitä, joka ravistelee paketteja salaa
*sormet|santa-hat|Näytä sormilla, kuinka kiltti olet ollut tänä vuonna
*ilme|present|Tee ilme, kun paketista tulee taas sukkia
`;

/** Kuka meistä… Vain kilttejä väitteitä: kenenkään ulkonäköä, rahoja tai virheitä ei kommentoida. */
export const ENITEN_RIVIT = `
söisi viimeisen pullan kysymättä?
puhuisi avaruusolennon ympäri?
lukisi ohjeet viimeiseksi?
kertoisi salaisuuden vahingossa?
nauraisi ensimmäisenä, kun pitäisi olla hiljaa?
voittaisi tuijotuskilpailun?
puhuisi unissaan?
söisi oudoimman voileivän?
myöhästyisi omilta synttäreiltään?
adoptoisi kymmenen koiraa?
väittäisi, ettei ole väsynyt?
kaatuisi luistinradalla tyylikkäimmin?
huomaisi, jos joku vaihtaisi kampausta?
nauraisi omalle vitsilleen?
jäisi suustaan kiinni naapurin kanssa?
kompastuisi omiin kengännauhoihinsa?
söisi jälkiruoan ennen ruokaa?
keksisi parhaan tekosyyn?
huomaisi, jos taulu olisi vinossa?
jättäisi sukat lattialle?
valitsisi ravintolassa saman annoksen joka kerta?
hukkaisi lapasensa?
osaisi nukkua seisaaltaan?
säikähtäisi omaa varjoaan?
paljastaisi yllätysjuhlat vahingossa?
laittaisi ketsuppia kaikkeen?
pukisi paidan väärin päin?
puhuisi hassuimmalla äänellä?
järjestäisi sukat värin mukaan?
pyytäisi anteeksi tuolilta, johon törmäsi?
hiipisi yöllä jääkaapille?
jättäisi puhelimen jääkaappiin?
hyppäisi vesilätäkköön aikuisenakin?
jäisi kiinni karkkikaapilta?
ottaisi kuvan kaikesta?
kuuntelisi samaa laulua kymmenen kertaa?
eksyisi ostoskeskuksessa?
päättäisi aina, mitä syödään?
pystyisi olemaan hiljaa minuutin?
kertoisi saman vitsin kolmesti?
hymyilisi kuvassa silmät kiinni?
pukeutuisi juhliin verkkareissa?
pitäisi taskussaan aina karkkia?
nukahtaisi saunan lauteille?
kantaisi eniten kauppakasseja kerralla?
puhuisi aamulla eniten?
saisi mykänkin nauramaan?
olisi paras kummitus?
juttelisi huonekasveille?
osaisi hassuimman irvistyksen?
vetäisi kaikki mukaan letkajenkkaan?
kertoisi kummitustarinan pelottavimmin?
*söisi eniten pipareita?
*heräisi jouluaamuna ensimmäisenä?
*laulaisi joululauluja jo lokakuussa?
*arvaisi paketin sisällön ravistamalla?
*laittaisi eniten jouluvaloja?
söisi toisen eväät ja auttaisi vielä etsimään syyllistä?
myisi meidät muut, jos hinta olisi kohdallaan?
häviäisi riidan leivänpaahtimelle?
katoaisi kauhuelokuvassa ensimmäisenä, koska meni katsomaan, mikä kolisi?
on väärässä useimmin mutta kovimmalla äänellä?
jäisi kiinni jo ennen kuin ehtisi tehdä mitään?
soittaisi hätänumeroon, koska netti ei toimi?
unohtaisi jonkun meistä huoltoasemalle?
huomaisi unohtaneensa jonkun vasta kotona?
väittäisi tuntevansa jonkun kuuluisan, vaikka näki hänet kerran bussissa?
antaisi neuvoja asiassa, josta ei tiedä mitään?
lukitsisi avaimet autoon ja syyttäisi autoa?
eksyisi navigaattorin kanssa?
riitelisi navigaattorin kanssa ääneen?
paljastaisi ryöstösuunnitelman poliisille ihan vahingossa?
olisi ryöstöporukan johtaja?
ajaisi pakoautoa, ja pysähtyisi silti keltaisiin valoihin?
kertoisi poliisille kaiken jo ennen kuin kysytään?
kestäisi kuulustelussa pisimpään?
keksisi alibin, joka kaatuu ensimmäiseen kysymykseen?
päätyisi iltapäivälehden etusivulle, ja mistä syystä?
voittaisi miljoonan ja hukkaisi kupongin?
voittaisi lotossa eikä kertoisi meille?
käyttäisi lottovoiton viikossa?
sanoisi ”minähän sanoin” kesken maailmanlopun?
sanoisi ”en minä suutu” ja suuttuisi heti?
mököttäisi pisimpään lautapelin takia?
muuttaisi sääntöjä juuri silloin, kun on häviämässä?
kaataisi pelilaudan vahingossa, juuri kun häviää?
laskisi muidenkin pisteet, ihan vain varmuuden vuoksi?
muistaa vielä riidan, jonka kaikki muut ovat unohtaneet?
sanoisi ”viisi minuuttia” ja tarkoittaisi tuntia?
myöhästyisi, vaikka juhlat olisivat hänen omassa kodissaan?
on aina valmis ensimmäisenä ja huokailee eteisessä?
olisi jo autossa ja tööttäisi?
väittäisi olevansa jo matkalla, vaikka on vielä suihkussa?
sammuttaisi herätyskellon ja uskottelisi, ettei se soinut?
nukkuisi maanjäristyksen yli?
heräisi viideltä ja kolistelisi, jotta muutkin heräävät?
kiistäisi kuorsaavansa, vaikka siitä olisi nauhoite?
varaisi parhaan sängyn mökillä jo pihalta huutaen?
veisi koko peiton ja väittäisi, että se vain lähti?
jättäisi maitopurkkiin yhden tipan ja panisi purkin takaisin?
panisi tyhjän karkkipussin takaisin kaappiin?
söisi kakusta koristeet ja jättäisi pohjan muille?
leikkaisi itselleen ”ihan pienen palan” kuusi kertaa?
tilaisi ravintolassa vain salaatin ja söisi sitten muiden ranskalaiset?
haukkuisi ruoan ja ottaisi silti lisää?
kehuisi ruokaa ja antaisi sen salaa koiralle?
polttaisi veden pohjaan?
saisi palohälyttimen soimaan paahtoleivällä?
väittäisi, että sen kuuluukin olla mustaa?
seuraisi reseptiä muuten, mutta vaihtaisi kaikki ainekset?
kokkaisi neljälle hengelle niin, että ruokaa riittää viikoksi?
söisi vanhentunutta jogurttia ja sanoisi, että hyvää se vielä on?
tunnistaisi kaupan karkkihyllyn silmät kiinni?
ostaisi mainoksesta porakoneen, vaikka kotona on jo kolme?
menisi ostamaan maitoa ja palaisi grillin kanssa?
kokoaisi hyllyn ilman ohjeita, ja kolme ruuvia jäisi yli?
korjaisi vesihanan niin hyvin, että putkimies pitäisi kutsua kahdesti?
korjaisi kaiken ilmastointiteipillä?
sanoisi ”ei siihen putkimiestä tarvita” juuri ennen tulvaa?
lukisi käyttöohjeen vasta, kun laite savuaa?
painaisi punaista nappia, jossa lukee ÄLÄ PAINA?
kysyisi viidennen kerran, mikä wifin salasana on?
käyttäisi salasanana omaa nimeään ja numeroa yksi?
lähettäisi viestin väärälle ihmiselle, ja juuri siitä ihmisestä?
vastaisi viestiin kolmen viikon päästä kuin mitään ei olisi tapahtunut?
soittaisi puhelun, jonka olisi voinut hoitaa yhdellä viestillä?
puhuisi puhelimessa niin kovaa, ettei puhelinta tarvittaisi?
jättäisi mikrofonin päälle juuri väärällä hetkellä?
unohtaisi kameran päälle ja menisi hakemaan voileivän?
ottaisi ryhmäkuvasta kuusi versiota ja kelpuuttaisi sen, jossa itse näyttää hyvältä?
pilaisi ryhmäkuvan ilmeellään?
kuvaisi videon, jossa näkyy vain oma peukalo?
saisi miljoona katselua videolla, jossa kaatuu?
katsoisi seuraavan jakson salaa ja esittäisi yllättynyttä?
paljastaisi elokuvan lopun kesken alkutekstien?
kysyisi koko elokuvan ajan, kuka tuo on?
nukahtaisi elokuvaan, jonka on itse valinnut?
väittäisi, että kirja oli parempi, vaikka ei ole lukenut sitä?
vaihtaisi kanavaa kesken jännittävimmän kohdan?
vahtisi kaukosäädintä kuin kruununjalokiveä?
puhuisi televisiolle kuin se kuulisi?
huutaisi tuomarille kotisohvalta?
tietäisi paremmin kuin valmentaja, tuomari ja pelaajat yhteensä?
harmistuisi, jos hävisi viisivuotiaalle Mustassa Maijassa?
voittaisi viisivuotiaan armotta ja tuulettaisi päälle?
antaisi lapsen voittaa, mutta mainitsisi siitä kaikille?
huijaisi piilosilla kurkkimalla sormien välistä?
piiloutuisi niin hyvin, että kaikki lähtisivät jo kotiin?
jäisi jumiin leikkipuiston liukumäkeen?
pudottaisi puhelimensa järveen laiturilta?
kaatuisi kanootilla jo laiturissa?
soutaisi ympyrää puoli tuntia ja kehuisi maisemia?
saisi virvelin koukun kiinni omaan lakkiinsa?
kertoisi kalasta, joka kasvaa joka kerta vähän isommaksi?
juoksisi karkuun ampiaista ja kaataisi samalla pöydän?
kiljuisi hämähäkille niin, että hämähäkkikin pelästyisi?
nimeäisi hämähäkin ja antaisi sen jäädä asumaan?
yrittäisi silittää jotain, mitä ei pitäisi silittää?
neuvottelisi karhun kanssa?
juoksisi karhua karkuun niin, että muut jäävät taakse?
työntäisi muut edeltä pimeään kellariin?
sanoisi ”siellä ei ole mitään” ja lähtisi itse juoksemaan?
saisi rotan pelästymään?
selviäisi zombeista vain siksi, että zombit kyllästyisivät kuuntelemaan?
liittyisi zombeihin vapaaehtoisesti, koska niillä on paremmat eväät?
unohtaisi oven auki, kun zombit tulevat?
yrittäisi järjestää zombeille aikataulun?
söisi autiolla saarella koko ruokavaraston ensimmäisenä iltana?
nimittäisi itsensä autiosaaren päälliköksi?
alkaisi puhua kookospähkinälle jo toisena päivänä?
ei huomaisi, että laiva uppoaa, koska bufetti on auki?
neuvoisi kapteenia ohjaamaan laivaa?
painaisi hissin nappia kymmenen kertaa, jotta se tulisi nopeammin?
aloittaisi hississä keskustelun, josta kukaan ei pääse pois?
juttelisi kassalla niin pitkään, että jono kääntyisi kapinaan?
valitsisi kaupassa aina sen hitaimman jonon?
kiilaisi jonossa ja esittäisi, ettei huomannut?
antaisi muiden kiilata ja kiehuisi hiljaa koko illan?
tinkisi hinnasta tavallisessa ruokakaupassa?
pyytäisi kaupassa nähdä johtajan?
kirjoittaisi naapurille vihaisen lapun?
kirjoittaisi vihaisen lapun ja signeeraisi sen ”eräs asukas”?
kyttäisi naapureita verhon raosta?
tietää kaikki kylän juorut, mutta ei tietenkään juorua?
aloittaisi lauseen ”en halua puhua pahaa, mutta”?
lupaisi olla kertomatta ja kertoisi vain kolmelle?
keksisi juorun ja uskoisi siihen lopulta itsekin?
kertoisi saman tarinan kolmatta kertaa, ja joka kerralla eri lopulla?
keskeyttäisi tarinan kertoakseen paremman?
korjaisi muiden kielioppia kesken tunteikkaan puheen?
nauraisi vitsille kohteliaasti ja kysyisi, mikä siinä oli hauskaa?
ymmärtäisi vitsin vasta seuraavana aamuna?
kertoisi vitsin ja unohtaisi lopun?
selittäisi vitsin puhki?
loukkaantuisi vitsistä, joka ei edes koskenut häntä?
pyytäisi anteeksi niin, että toinen joutuu lohduttamaan?
sanoisi ”anteeksi, mutta sinä kyllä aloitit”?
häviäisi väittelyn ja keksisi parhaan vastauksen vasta suihkussa?
väittelisi asiasta, josta kaikki ovat samaa mieltä?
jatkaisi väittelyä vielä sen jälkeen, kun on tarkistettu, kuka oli oikeassa?
tarkistaisi netistä kesken riidan ja hiljenisi?
sanoisi ”tuo on fakta” ja olisi juuri keksinyt sen?
uskoisi mainosta, joka lupaa vatsalihakset viikossa?
ostaisi kuntolaitteen ja kuivattaisi sillä pyykkiä?
maksaisi kuntosalista vuoden ja kävisi kaksi kertaa?
aloittaisi uuden elämän joka maanantai?
sanoisi ”enää yksi keksi” kahdeksan kertaa?
juoksisi vain, jos joku jahtaisi?
voittaisi laiskuuskilpailun mutta ei viitsisi hakea palkintoa?
lykkäisi hommaa niin pitkään, että joku muu tekisi sen?
esittäisi osaamatonta, jotta ei tarvitsisi tiskata?
tyhjentäisi tiskikoneen vain, jos joku katsoo?
järjestäisi tiskikoneen uudelleen toisen jäljiltä?
piilottaisi sotkun kaappiin, kun ovikello soi?
siivoaisi ennen kuin siivooja tulee?
löytäisi oman huoneensa lattialta kolme vuotta kadoksissa olleen esineen?
säästäisi rikkinäisen laitteen, koska siitä voi saada vielä osia?
heittäisi toisen tavaran pois ja esittäisi tietämätöntä?
omistaa eniten tavaraa, jota ei ole koskaan käyttänyt?
lainaisi jotain ja väittäisi vuoden päästä, että se on hänen?
muistaa tasan, kuka on hänelle kaksi euroa velkaa?
unohtaisi lompakon aina, kun lasku tulee?
taistelisi siitä, kuka saa maksaa laskun?
laskisi ravintolalaskun sentin tarkkuudella jokaiselle erikseen?
jättäisi tippiä yhden pastillin?
ottaisi hotellista mukaan kaiken, mikä ei ole ruuvattu kiinni?
varaisi rantatuolin pyyhkeellä kello kuudelta aamulla?
ottaisi hotelliaamiaiselta eväät koko päiväksi?
palaisi etelästä punaisena kuin rapu ja sanoisi, ettei polttanut?
pakkaisi viikonlopuksi kuudet kengät?
pakkaisi viikoksi pelkän hammasharjan, ja sekin unohtuisi?
olisi lentokentällä neljä tuntia etuajassa?
juoksisi lentokoneeseen viimeisenä, ja vielä väärään?
taputtaisi lentokoneen laskeutuessa?
veisi molemmat käsinojat lentokoneessa?
pyytäisi viisi kertaa pysähtymään vessaan, eikä vielä ole päästy pihasta?
kysyisi ”ollaanko jo perillä” aikuisenakin?
valitsisi autossa musiikin, jota kukaan muu ei kestä?
laulaisi autossa väärät sanat täydellä varmuudella?
ajaisi harhaan mieluummin kuin kysyisi neuvoa?
parkkeeraisi kahden ruudun päälle ja sanoisi, että hyvin meni?
neuvoisi kuskia takapenkiltä?
painaisi kuvitteellista jarrua pelkääjän paikalla?
saisi parkkisakon paikasta, jossa ei edes voi pysäköidä?
kilpailisi salaa vieraan kanssa kadulla kävellessään?
moikkaisi takaisin, vaikka moikkaus oli takana tulevalle?
törmäisi lasioveen ja katsoisi heti, näkikö kukaan?
kompastuisi tasaisella ja katsoisi maahan syyttävästi?
työntäisi ovea, jossa lukee VEDÄ?
halaisi väärää ihmistä kaupassa takaapäin?
menisi vieraan auton kyytiin luullen sitä omaksi?
unohtaisi nimen kesken esittelyn?
esittäisi tuntevansa ihmisen, jota ei muista ollenkaan?
kutsuisi opettajaa tai pomoa vahingossa äidiksi?
sanoisi tarjoilijalle ”kiitos samoin”, kun toivotetaan hyvää ruokahalua?
katsoisi kelloa juuri, kun joku pitää liikuttavaa puhetta?
saisi hihityskohtauksen kesken virallisen tilaisuuden?
pitäisi juhlapuheen, joka loppuisi vasta, kun sähköt katkaistaan?
itkisi puheen aikana, vaikka ei tunne juhlittavaa?
tulisi juhliin väärällä päivällä ja jäisi silti kahville?
tulisi naamiaisiin ainoana ilman asua, tai ainoana asussa?
lähtisi juhlista sanomatta kenellekään mitään?
sanoisi ”nyt pitää lähteä” ja lähtisi kahden tunnin päästä?
jäisi juhliin viimeisenä ja alkaisi etsiä lisää syötävää?
sulkisi musiikin kello kymmenen ja sanoisi, että nyt nukkumaan?
veisi karaokemikrofonin eikä antaisi takaisin?
laulaisi karaokessa niin, että ravintola tyhjenisi?
uskoisi voittavansa laulukilpailun, vaikka kukaan muu ei uskoisi?
tanssisi niin, että siitä tehtäisiin varoitusvideo?
keksisi oman tanssiliikkeen ja satuttaisi selkänsä?
antaisi lahjaksi jotain, minkä haluaa itse?
antaisi lahjan, jonka on itse saanut sinulta?
sanoisi ”ihana lahja” ja vaihtaisi sen seuraavana päivänä?
unohtaisi lahjan kotiin, joka ikinen kerta?
unohtaisi omat synttärinsä?
muistuttaisi omista synttäreistään kuukausia etukäteen?
valehtelisi ikänsä, ja kumpaan suuntaan?
kestäisi yllätysjuhlat ilman sydämentykytyksiä?
pettyisi, ellei yllätysjuhlia tulisikaan?
hurmaisi kaikki ja unohtaisi, miksi tuli?
saisi mummon paljastamaan salaisen reseptin?
myisi jäätä jääkarhulle ja saisi vielä hyvät arvostelut?
perustaisi salaseuran ja kertoisi siitä heti kaikille?
perustaisi yrityksen, jonka ideaa kukaan ei ymmärrä?
johtaisi maata viikon ajan ilman, että mikään palaa?
saisi maan sekaisin jo ensimmäisenä päivänä presidenttinä?
kieltäisi kuninkaana maanantait?
määräisi kuninkaana kaikki nukkumaan yhdeksältä?
rakennuttaisi itsestään patsaan?
nimeäisi planeetan itsensä mukaan?
painaisi avaruusaluksessa nappia nähdäkseen, mitä se tekee?
jäisi avaruusolentojen luo, koska siellä on parempi palvelu?
pyytäisi avaruusolentoa ottamaan kengät pois eteisessä?
tarjoaisi avaruusolennolle kahvia ennen kuin kysyisi mitään?
aloittaisi sodan avaruusolentojen kanssa väärällä eleellä?
suututtaisi noidan ja muuttuisi sammakoksi?
viihtyisi sammakkona ihan hyvin?
myisi taikalampun kirpputorilla kahdella eurolla?
käyttäisi lampunhengen kolme toivetta ruokaan?
toivoisi lampunhengeltä lisää toiveita?
nukkuisi sadan vuoden unen ja pyytäisi vielä viisi minuuttia?
söisi noidan piparkakkutalon eikä jättäisi muille?
päästäisi suden sisään, koska se kysyi kohteliaasti?
kesyttäisi lohikäärmeen pullalla?
palkattaisiin kummitustaloon ilman maskia?
kummittelisi mieluiten jääkaapilla?
käyttäisi näkymättömyyttä vain karkkien varastamiseen?
käyttäisi aikakonetta vain korjatakseen yhden nolon jutun?
palaisi ajassa taaksepäin sanomaan yhden riidan viimeisen sanan?
paljastaisi tulevansa tulevaisuudesta heti ensimmäisessä lauseessa?
pärjäisi keskiajalla noin kymmenen minuuttia?
olisi keskiajalla hovinarri?
häviäisi miekkailun omalle viitalleen?
hukkaisi aarrekartan aarresaarella?
hautaisi aarteen ja unohtaisi paikan?
löytäisi aarteen ja veisi sen löytötavaroihin?
löytäisi aarteen eikä kertoisi meille?
lahjottaisiin yhdellä suklaalevyllä?
lahjoisi tuomarin mustikkapiirakalla?
olisi roisto, joka paljastaa suunnitelmansa liian aikaisin?
olisi supersankari, jonka voima toimii vain sunnuntaisin?
saisi supersankarin viittansa kiinni auton oveen?
pelastaisi maailman ja mainitsisi siitä joka päivä?
adoptoisi pesukarhun ja katuisi samana iltana?
puhuisi koiralle kauniimmin kuin meille?
saisi viestejä vain, koska hänellä on koira?
väittäisi, ettei kissa ole lihava vaan tukevakarvainen?
antaisi periksi koiran katseelle joka kerta?
ottaisi ”vain viikoksi” hoitoon eläimen, joka on siellä vieläkin?
opettaisi papukaijalle ruman sanan ja syyttäisi muita?
häviäisi tuijotuskilpailun kultakalalle?
juttelisi robotti-imurille ja kehuisi sitä?
antaisi robotti-imurille nimen ja puolustaisi sitä?
kiittäisi tekoälyä varmuuden vuoksi, jos robotit joskus ottavat vallan?
yhtyisi robottien puolelle ensimmäisenä?
saisi robotinkin menettämään hermonsa?
suuttuisi, jos joku istuisi hänen paikalleen?
tietää täsmälleen, kuka söi viimeisen jäätelön, ja vaikenee?
piilottaisi hyvät karkit pakastepussiin, jossa lukee parsakaali?
nuolisi kakkukapulan ennen kuin muut ehtivät edes kysyä?
sekoittaisi sokerin ja suolan ja tarjoilisi silti?
haistaisi maidon ja pyytäisi muitakin haistamaan?
maistaisi jotain tietämättä, mitä se on?
söisi jotain, mikä olikin koiran?
hörppisi keittoa niin, että naapuripöytä kääntyisi?
puhuisi suu täynnä juuri tärkeimmän asian?
raapisi lattian ja syyttäisi tuolia?
rikkoisi maljakon ja liimaisi sen kasaan väärinpäin?
kaataisi maalipurkin ja keksisi, että se on taidetta?
maalaisi itsensä nurkkaan?
sahaisi oksaa, jolla itse istuu?
kiipeäisi puuhun hakemaan kissaa, ja molemmat pitäisi hakea alas?
soittaisi palokunnan hakemaan itseään?
jäisi kiinni pulkkamäessä lapsen pulkan varastamisesta?
lähtisi pulkkamäkeen aikuisena ilman lasta tekosyyksi?
laskisi mäen niin, että lakki tulisi perille ennen häntä?
nuolisi metallia pakkasella, vaikka kaikki varoittivat?
heittäisi lumipallon ja menisi toisen taakse piiloon?
osuisi lumipallolla ikkunaan ja alkaisi viheltää?
sytyttäisi grillin niin, että kulmakarvat lähtisivät?
grillaisi lumisateessa, koska niin oli suunniteltu?
heittäisi löylyä niin, että muut pakenisivat?
lähtisi saunasta ensimmäisenä ja väittäisi, että vain käy juomassa?
uskottelisi, ettei vesi ole yhtään kylmää?
seisoisi laiturilla puoli tuntia ja kastaisi varpaan?
työntäisi jonkun laiturilta järveen?
eksyisi omalla mökkitiellä?
kuulisi yöllä mökillä karhun, joka on siili?
nukkuisi teltassa keskellä muurahaispolkua?
pystyttäisi teltan väärinpäin ja nukkuisi siinä silti?
söisi kaikki retkieväät jo parkkipaikalla?
sanoisi ”oikotie” ja oltaisiin perillä pimeällä?
juoksisi maratonin, jos maalissa olisi pullaa?
liioittelisi, montako kilometriä käveli?
sairastaisi nuhaa kuin viimeistä näytöstä?
pyytäisi laastarin haavaan, jota ei näy?
puhuisi flunssastaan pidempään kuin flunssa kesti?
tuijottaisi peiliin jokaisen näyteikkunan kohdalla?
leikkaisi oman otsatukkansa ja pitäisi viikon pipoa?
värjäisi vahingossa koko koneellisen vaaleanpunaiseksi?
pitäisi samaa paitaa, kunnes se kävelisi itse pesuun?
omistaisi villapaidan, joka on kieltolistalla?
puhuisi itsestään kolmannessa persoonassa?
tilaisi itselleen fanipaitoja, joissa on oma kuva?
kävisi nimikirjoituksen kimppuun vaikka väärältä julkkikselta?
soittaisi suoraan radioon ja päätyisi lähetykseen?
kirjoittaisi mielipidekirjoituksen lokeista?
antaisi yhden tähden arvostelun auringonlaskulle?
antaisi luonnolle palautetta liian kovasta linnunlaulusta?
väittäisi nähneensä Loch Nessin hirviön Saimaalla?
uskoisi ihan mitä tahansa, jos sen sanoo tarpeeksi vakavasti?
keksisi sanan ja väittäisi, että se löytyy sanakirjasta?
puhuisi englantia vain kovemmalla suomella?
tilaisi ulkomailla vahingossa jotain, millä on silmät?
menisi väärään häihin ja pääsisi kuviin?
ottaisi kunnian ryhmätyöstä, jota ei tehnyt?
tekisi koko ryhmätyön yksin ja muistuttaisi siitä ikuisesti?
katoaisi aina juuri, kun pitää kantaa jotain painavaa?
kantaisi kaikki kassit kerralla, vaikka sormet irtoaisivat?
johtaisi muuttoa sohvalta käsin?
unohtaisi, miksi tuli tähän huoneeseen?
etsisi silmälaseja, jotka ovat hänen päässään?
etsisi puhelinta puhelimen taskulampulla?
menisi takaisin tarkistamaan, jäikö hella päälle, kolme kertaa?
äänestäisi tässäkin kysymyksessä itseään?
suuttuu, jos tähän kysymykseen äänestetään häntä?
on juuri nyt sitä mieltä, että voittaa tämän pelin?
yrittää parhaillaan nähdä, mitä muut äänestävät?
on valittanut tänään eniten?
on tänään ollut oikeassa useimmin, ainakin omasta mielestään?
syö tänään vielä jotain, mitä lupasi olla syömättä?
*lahjoisi tontun kertomaan, mitä paketeissa on?
*avaisi paketin salaa ja teippaisi sen takaisin?
*söisi joulukalenterin tyhjäksi ensimmäisenä päivänä?
*ostaisi kaikki lahjat aattona huoltoasemalta?
*paketoisi lahjan niin, että siihen menee koko teippirulla?
*riitelisi kuusen suoruudesta puoli tuntia?
*kaataisi joulukuusen kissaa syyttäen?
*joutuisi tuhmien listalle, ja miksi?
*löytäisi riisipuurosta mantelin ja nielaisisi sen vahingossa?
*vetäisi joululaulussa korkeimman kohdan täysillä ohi?
`;

/** alapää | yläpää */
export const MITTARI_RIVIT = `
Tylsä|Jännittävä
Kiltti eläin|Pelottava eläin|-
Kaunis|Ruma
Turvallinen|Vaarallinen
Huono lemmikki|Hyvä lemmikki
Huono supervoima|Hyvä supervoima|-
Tavallinen|Outo
Hyödytön taito|Hyödyllinen taito|-
Huono pizzatäyte|Hyvä pizzatäyte
Ei pelota yhtään|Pelottaa kovasti
Laiska|Ahkera
Huono tekosyy|Hyvä tekosyy|-
Tyhmä idea|Nerokas idea
Hyvä asu kouluun|Hyvä asu naamiaisiin
Ei naurata|Naurattaa vedet silmiin
Huono nimi koiralle|Hyvä nimi koiralle
Nolo|Tyylikäs
Huono kulkuneuvo|Hyvä kulkuneuvo
Huono piilopaikka|Hyvä piilopaikka
Ei saa koskea|Saa halata
Sopii arkeen|Sopii linnan juhliin
Kerran elämässä|Jokapäiväinen
Harmiton|Vaatii kypärän
Ilmainen|Maksaa omaisuuden
Ei sotke yhtään|Sotkee koko keittiön
Ei ärsytä|Ärsyttää kovasti
Menee ohi hetkessä|Jää päähän soimaan
Ei naapuriin kuulu|Koko kylä kuulee
*Huono joululahja|Täydellinen joululahja
*Huono kuusenkoriste|Hyvä kuusenkoriste
*Joulupukin reessä|Ei Joulupukin reessä
Huono lahja mummolle|Hyvä lahja mummolle
Kesyä|Villiä
Suloinen|Karmiva
Kuiskaus|Huuto
Sopii merirosvolle|Sopii prinsessalle
Huono asia pudota|Hyvä asia pudota
Tavallinen|Taianomainen
Huono tanssipari|Hyvä tanssipari
Kuuluu satuihin|Kuuluu uutisiin
Huono jäätelömaku|Paras jäätelömaku|-
Huono synttäriohjelma|Paras synttäriohjelma|-
Pahis|Hyvis|-
Huono nimi lohikäärmeelle|Hyvä nimi lohikäärmeelle|-
Huono nimi laivalle|Hyvä nimi laivalle|-
Huono bändin nimi|Hyvä bändin nimi|-
Huono hetki nauraa|Hyvä hetki nauraa|-
Ärsyttävä tapa|Suloinen tapa|-
Huono salasana|Hyvä salasana|-
Huono taikasana|Hyvä taikasana|-
Huono uusivuosilupaus|Hyvä uusivuosilupaus|-
Pikkulapsen pelko|Aikuisen pelko|-
Ei naurata|Hysteerisen hauska|-
Yliarvostettu|Aliarvostettu
Huono naapuri|Hyvä naapuri
Ei kuulu mummon käsilaukkuun|Kuuluu mummon käsilaukkuun
Kuuluu dinosaurusten aikaan|Kuuluu robottien aikaan
Rehellinen|Ovela
Kiltti|Tuhma
Viisas|Hupsu
Luotettava|Arvaamaton
Ei meidän juttu|Tosi meidän juttu
Mummojen juttu|Teinien juttu
Helppo käyttää|Tarvitsee ohjekirjan
Turvallinen lapselle|Ei lasten käsiin
Kissa rakastaa|Kissa vihaa
Sopii hääkakun päälle|Ei sovi hääkakun päälle
Halvempi kuin pulla|Kalliimpi kuin auto
Vanhempi kuin vaari|Uudempi kuin puhelin
Sopii kuninkaalle|Sopii kerjäläiselle
Sopii supersankarille|Sopii roistolle
Selviää ilman|Ei voi elää ilman
Turha|Korvaamaton
Mukava muisto|Nolo muisto|-
Pieni harmi|Iso harmi|-
Muistuttaa lomaa|Muistuttaa maanantaita
Kylmä|Kuuma
Hiljainen|Äänekäs
Hidas|Nopea
Paha haju|Hyvä haju
Lapsellinen|Aikuismainen
Vanha|Uusi
Mössö|Rapea
Liukas|Tahmea
Huono lohduttaja|Hyvä lohduttaja
Kutittaa|Ei kutita
Satua|Totta|-
Kuuluu viidakkoon|Kuuluu napapiirille
Kuuluu rockkonserttiin|Kuuluu oopperaan
Kuuluu kirkkoon|Kuuluu kauppakeskukseen
Sopii pingviinille|Sopii kamelille
Sopii avaruusolennolle|Sopii mummolle
Tosi suomalainen|Ei yhtään suomalainen
Ruotsalainen juttu|Italialainen juttu
Romanttinen|Käytännöllinen
Paranee vanhetessaan|Huononee vanhetessaan
Vauvojen juttu|Vaarien juttu
Ujo|Rohkea
Ahne|Antelias
Lempeä|Ankara
Huono matkamuisto|Hyvä matkamuisto
Huono naamio|Hyvä naamio
Huono vartija|Hyvä vartija
Helppo piilottaa|Vaikea piilottaa
Sopii kirjastoon|Sopii diskoon
Kuuluu 1980-luvulle|Kuuluu 2020-luvulle
Huono lahja opettajalle|Hyvä lahja opettajalle
Herättää ihailua|Herättää naurua
Kylmä paikka|Kuuma paikka|-
Hyvä naurunaihe|Tälle ei saa nauraa|-
Pikkumoka|Muistutetaan vielä eläkkeellä|-
Ihan normaalia|Soittakaa joku apua|-
Saa anteeksi heti|Ei saa anteeksi koskaan|-
Kehtaan tehdä julkisesti|Kiellän tehneeni|-
Lievä haju|Talo pitää polttaa
Laskee puolustukseksi oikeudessa|Tuomari nauraa ääneen|-
Kerrotaan äidille|Ei ikinä kerrota äidille|-
Kohtelias valhe|Törkeä valhe|-
Kukaan ei huomaa|Naapuri soittaa lehteen|-
Sopiva puheenaihe pöydässä|Pöytäseurue hiljenee|-
Hyvä syy myöhästyä|Tuosta saa potkut|-
Selviän ilman|Itken, jos tämä otetaan pois
Laillista|Tästä joutuu vankilaan|-
Vähän rasittava|Karkotetaan maasta|-
Hyvä idea selvin päin|Hyvä vain kello kolme yöllä|-
Pärjää viisivuotiaskin|Ammattilainenkin itkee|-
Ei zombeja vastaan mistään hyötyä|Zombit juoksevat karkuun
Ryöstöön turha|Näillä ryöstetään pankki
Vaaraton vauvan kädessä|Vauva valtaa tällä maan
Vieraat eivät huomaa|Vieraat lähtevät heti
Saa jättää esille|Piiloon ennen vieraita
Tuomari ei välitä|Todiste numero yksi
Mummo hyväksyy|Mummo ristii kätensä
Poliisi ajaa ohi|Poliisi haluaa jutella
Tullissa ei kysytä mitään|Tullissa menee koko päivä
Tällä ei pääse uutisiin|Pääuutinen kello puoli yhdeksän
En maksaisi senttiäkään|Ostan heti kaksi
Lahjana loukkaus|Lahjana itkettää onnesta
Eteisen lattialla ihan ok|Eteisen lattialla katastrofi
Hississä huomaamaton|Hississä kiusallinen
Hylätään autiolle saarelle|Ainoa asia, jonka otan mukaan
Koira ohittaa|Koira syö ja katuu
Kissa ei välitä|Kissa pudottaa tämän pöydältä
Tästä ei tapella|Tästä sisarukset tappelevat
Kirpparilla 20 senttiä|Kirpparilla syntyy käsirysy
Myydään heti|Peritään lapsenlapsille
Karhu kävelee ohi|Karhu haluaa tämän
Avaruusolento ymmärtää heti|Avaruusolento luulee aseeksi
Tuo onnea|Tämä on kirottu
Tavallinen näky saunassa|Saunassa hätätilanne
Saunan jälkeen paras|Saunan jälkeen järkytys
Sopii ensitreffeille|Treffit päättyvät tähän
Tätä lainaan vaikka vieraalle|Tähän ei koske kukaan
Heitän pois kylmästi|Säilytän, vaikka on rikki
Ei kaipaa vartijaa|Vaatii laserit ja vartijat
Tällä ei tee vaikutusta kehenkään|Tällä pääsee kuninkaan pöytään
Osuma varpaisiin ei tunnu|Osuma varpaisiin kuuluu Ruotsiin
Hyvä tyyny|Niska jumissa viikon
Unohdan bussiin|Käännytän bussin tämän takia
Opettaja ei huomaa|Opettaja takavarikoi
Tylsin pokaali ikinä|Tästä kilpailisin tosissani
Huono päähine|Tästä tulee ensi kevään muotia
Ei mahdu housuihin|On jo housuissani
Löytyy joka laatikosta|Miksi sinulla on tuollainen?
Hiljainen varas|Herättää koko talon
Tällä ei pelota ketään|Tämän kanssa kukaan ei väittele
Huono ase tyynysotaan|Kielletty tyynysodassa
Tekee juhlista tylsät|Tekee juhlista legendaariset
Tästä en puhu treffeillä|Tästä puhun tunnin putkeen
Uppoaa ämpäriin|Upottaa laivan
Tästä en maksaisi euroa|Ryöstöhintakin käy
Kestää junan alla|Hajoaa pahasta katseesta
Käy nenäliinasta|Ei missään nimessä nenään
Hyvä hammastikku|Hammaslääkäri rikastuu
Selittyy itsestään|Vaatii pitkän selityksen
Sopii presidentille|Sopii pellelle
Sopii kuninkaan kruunajaisiin|Sopii roskalavan reunalle
Rauhoittaa mielen|Nostaa verenpaineen
Kerää pölyä|Käytän tätä nukkuessanikin
Katoaa omia aikojaan|Tästä ei pääse eroon
Voi antaa apinalle|Ei ikinä apinalle
Ei lennä|Lentää naapurin ikkunasta sisään
Vaarilla on näitä viisi|Vaari ei tiedä, mikä tämä on
Aikuinen saa pitää|Lapsi pärjää tällä paremmin
Tutkijat eivät kiinnostu|Nobel-palkinto
Syön, jos on pakko|Syön, vaikka kielletään
Kukaan ei varasta|Varastettu jo kahdesti
Löytäjä saa pitää|Kadonneesta tehdään etsintäkuulutus
Hyvä kaveri autiolla saarella|Riita ensimmäisenä päivänä
Menee kaupaksi mainoksella|Ei mene kaupaksi edes ilmaiseksi
Tämän yli voi hypätä|Tätä pitää kiertää kaukaa
Tästä ei tehdä elokuvaa|Tästä tulee kauhuelokuva
Lasten elokuva|Lapset nukkuvat viikon valot päällä|-
Turha varoitustarra|Miksei tässä ole varoitustarraa?
Käytän päivittäin|Ostin alennuksesta enkä tiedä miksi
Kiva löytö taskusta|Hirveä löytö taskusta
Kiva löytö sängystä|Hirveä löytö sängystä
Kiva löytö keitosta|Hirveä löytö keitosta
Hyvä lisä pannukakkuun|Pannukakku soittaa poliisit
Sopii pizzan päälle|Italia katkaisee välit
Toimii kahvikuppina|Kahvi on nyt lattialla
Sopii hattuhyllylle|Hattuhylly antaa periksi
Paras yöllinen heräte|Pahin yöllinen heräte
Voi pestä koneessa|Kone ei enää käynnisty
Tätä osaan käyttää|Tätä vain esitän osaavani
Halvempi kuin kahvikuppi|Pitää myydä munuainen
Tästä saa kehuja|Tästä saa huolestuneita katseita
Kantaisin tätä ylpeänä kaupungilla|Kantaisin tätä kassissa piilossa
Tätä voi antaa kiitokseksi|Tällä alkaa sukuriita
Lapsikin osaa korjata|Huoltomies pyörittää päätään
Sopii mummon matolle|Mummo ajaa ulos luudalla
Tästä syntyy ystävyys|Tästä syntyy vihollinen
Mukava askel paljain jaloin|Pahempi kuin lego jalan alla
Keskikokoinen ongelma|Koko kylän ongelma|-
Pieni tylsistyminen|Aivot sulavat korvista|-
Tylsempi kuin kuivuva maali|Jännempi kuin arvonta|-
Reilu voitto|Huijaus, ja kaikki näkivät|-
Hyvä häviäjä|Laudan kaataja|-
Rohkeaa|Typerää|-
Hyvä neuvo|Neuvo, jonka seuraaja löytyy puusta|-
Tykkään salaa|Kerron kaikille|-
Tästä valitan hiljaa|Tästä kirjoitan lehteen|-
Kestän tunnin|Kestän kolme sekuntia|-
Vähän noloa|Muutan toiseen kaupunkiin|-
Nolompaa isälle|Nolompaa lapselle|-
Hyvä tapa|Tapa, josta ei puhuta|-
Kaikki tekevät tätä|Vain minä teen tätä|-
Teen, kun joku katsoo|Teen, kun kukaan ei katso|-
Lupa pitää kysyä|Parempi pyytää anteeksi|-
Hyvä salaisuus|Salaisuus, joka räjähtää|-
Pieni liioittelu|Kalamiehen totuus|-
Hyvä puolustus|Teki tilanteesta pahemman|-
Hauska yhden kerran|Hauska vielä sadannen kerran|-
Isän vitsi|Oikeasti hauska|-
Hiljainen kiukku|Ovet paukkuvat|-
Tästä suutun|Tästä muut suuttuvat minulle|-
Järkevä pelko|Pelkään silti|-
Pelottaa päivällä|Pelottaa vain yöllä|-
Lievästi ärsyttävää|Räjähdän|-
Ärsyttää, kun muut tekevät|Teen itsekin koko ajan|-
Ihan ok junassa|Koko vaunu vaihtaa paikkaa|-
Ihan ok hississä|Hissi tyhjenee|-
Ihan ok hotellissa|Musta lista koko ketjussa|-
Ihan ok häissä|Morsian heittää kakulla|-
Ihan ok kirjastossa|Kirjastonhoitaja soittaa apua|-
Ihan ok työpaikalla|Tästä tehdään uusi sääntö|-
Ihan ok koulussa|Rehtori soittaa kotiin|-
Kuiskaan tämän|Huudan tämän katolta|-
Hyvä lause aloittaa päivä|Pahin lause aamulla|-
Hyvä lause lentokoneessa|Pahin lause lentokoneessa|-
Hyvä lause hammaslääkäriltä|Pahin lause hammaslääkäriltä|-
Hyvä lause kampaajalta|Pahin lause kampaajalta|-
Hyvä lause kokilta|Pahin lause kokilta|-
Hyvä lause naapurilta|Pahin lause naapurilta|-
Hyvä lause taikurilta|Pahin lause taikurilta|-
Hyvä sana rauhoittamaan|Sana, joka räjäyttää riidan|-
Hyvä nimi hamsterille|Hyvä nimi hirmuhallitsijalle|-
Hyvä nimi kahvilalle|Hyvä nimi vankilalle|-
Hyvä nimi vauvalle|Hyvä nimi vain koiralle|-
Hyvä nimi merirosvolle|Hyvä nimi kirjanpitäjälle|-
Hyvä yllätys|Yllätys, jolle soitetaan palokunta|-
Hyvä vieras|Vieras, joka jää kolmeksi viikoksi|-
Hyvä matkaseura|Jätän huoltoasemalle|-
Hyvä pomo|Vaihdan alaa|-
Hyvä kämppäkaveri|Nukun mieluummin ulkona|-
Hyvä opettaja oikeasti|Hyvä opettaja vain elokuvissa|-
Hyvä autonkuljettaja|Kävelen mieluummin|-
Hyvä vankikarkuri|Eksyy vankilan pihalle|-
Hyvä roisto|Surkein roisto ikinä|-
Hyvä vakooja|Paljastuu ensimmäisenä päivänä|-
Hyvä supersankarin voima|Häpeän tätä voimaa|-
Pärjää viidakossa|Pärjää vain ostoskeskuksessa|-
Pärjäisi karhua vastaan|Häviäisi hanhelle|-
Pärjäisi keskiajalla|Viisi minuuttia keskiajalla|-
Pärjäisi presidenttinä|Sota viikon päästä|-
Kuuluisin syystä|Kuuluisa vahingossa|-
Ansaitsee patsaan|Ansaitsee parkkisakon|-
Ansaitsee mitalin|Ansaitsee jäähyn|-
Ansaitsee oman lipputangon|Ansaitsee nurkassa istumisen|-
Yliarvostettua hölynpölyä|Maailman paras asia|-
Maailma pärjäisi ilman|Maailma loppuisi ilman
Turhin keksintö|Pelasti ihmiskunnan
Tätä ei pitäisi olla olemassa|Tätä pitäisi olla joka kadulla
Pitäisi kieltää lailla|Pitäisi olla pakollinen
Vanhoille kävyille|Liian villiä nuorillekin|-
Hyvä sunnuntaina|Pilaa koko sunnuntain|-
Parempi yksin salaa|Parempi yhdessä kovaan ääneen|-
Hyvä heti|Hyvä vasta kymmenennellä yrityksellä|-
Kannattaa aina|Ei kannata ikinä|-
Oppii kerrasta|En opi ikinä|-
Unohdan viidessä minuutissa|Muistan tämän aina|-
Lomalla ihanaa|Lomallakin kamalaa|-
Mökillä luksusta|Mökillä painajainen|-
Mökin säännöissä sallittu|Mökin säännöissä kielletty
Autossa mukavaa|Auto käännetään ympäri|-
Hyvä ruoka laivalla|Hyvä ruoka vain maissa|-
Söisin joka päivä|Söisin vain vedonlyönnistä|-
Kokki on ylpeä|Kokki pakenee takaovesta|-
Lapset hakevat lisää|Lapset piilottavat lautasliinaan|-
Tuoksuu pyhäpäivältä|Tuoksuu jumppakassilta
Hajuvedeksi kelpaa|Tästä tyhjennetään rakennus
Kuulostaa enkelikuorolta|Kuulostaa kissan ja imurin riidalta
Tuutulaulu|Vie yöunet
Herätyskellon korvike|Tähän ei herää karhukaan
Hidas kuin etana tervassa|Sakko ylinopeudesta
Laiskin laji|Hikoilen jo ajatuksesta|-
Olympialaji heti|Olympialaji, jos kukaan ei katso|-
Suomi voittaisi kultaa|Suomi jäisi alkueriin|-
Harrastus, josta ylpeillään|Harrastus, joka salataan|-
Hyvä työ|Hyvä työ vain perjantaisin|-
Pakenisin tätä juosten|Halaisin tätä|-
Ottaisin selfien|Ottaisin jalat alleni|-
Söpö pienenä ja isona|Söpö vain kuvissa|-
Söpö hirviö|Hirviö, ihan oikeasti|-
Asuu mielellään meillä|Valtaa koko talon
Paikka, jossa kuiskataan|Paikka, jossa huudetaan|-
Paikka, johon eksyn mielelläni|Paikka, josta pakenen ikkunasta|-
Paikka, jossa viihdyn tunnin|Paikka, johon muuttaisin|-
Vain hullu menisi sinne|Vain hullu jättäisi väliin|-
Ostan heti|Karkaan myyjää
Vakuutus korvaa|Vakuutusyhtiö nauraa
Hyvä alibi|Epäilyttävin mahdollinen alibi|-
Hyvä aarre merirosvolle|Merirosvokin heittää mereen
Noidan padassa parasta|Noitakin nyrpistää nenäänsä
Lohikäärme vartioi tätä|Lohikäärme niistää tähän
Kummitus tykkää|Kummitus pelästyy
Vampyyrille arkea|Vampyyrin pahin painajainen
Peikko syö tämän|Peikko antaa tämän kosiessaan
Robotti pärjää tällä|Robotti savuaa
Prinsessa hyväksyy|Prinsessa muuttaa pois linnasta
Avaruusaseman tärkein esine|Tästä tulee hätälasku
Dinosaurus söisi tämän|Tämä söisi dinosauruksen
Pomppii sängyllä huomaamatta|Sänky ja lattia menevät
Hyvä naamiaisasu|Kukaan ei tunnista miksikään
Tästä ei synny jonoa|Ihmiset telttailevat jonossa
Kannattaa lahjoa tällä|Tällä lahjomalla joutuu vankilaan
Tämän kun rikkoo, ei haittaa|Tämän kun rikkoo, muutetaan
Hyvä mela|Näin jäädään järvelle
Hyvä vasara|Itku ja laastari
Hyvä astia keitolle|Keitto on sylissäsi
Näyttää kalliilta|Näyttää varastetulta
Lapsi pyytää tätä vuoden|Lapsi antaa tämän sinulle
Museossa tuhannen vuoden päästä|Hajoaa ennen iltaruokaa
Seuraavan sadan vuoden muotia|Oli noloa jo silloin
Omistaja on hurmaava|Omistajaa kannattaa varoa
Omistaja asuu kerrostalossa|Omistaja asuu luolassa
Omistaja on viisivuotias|Omistaja on viisisataavuotias
Tämä kaapissa on tavallista|Tämä kaapissa vaatii lakimiehen
Tähän kompastutaan kerran|Tähän kompastutaan joka aamu
Voisin syntyä uudelleen tänä|Kamala kohtalo olla tämä
Olisin tästä kiitollinen|Kiittäisin hampaat irvessä
Lapsuuden paras muisto|Lapsuuden trauma|-
Hyvä palkkio|Hyvä rangaistus|-
Rangaistus aikuiselle|Rangaistus lapselle|-
Riittää viesti|Pitää kertoa kasvokkain|-
Tämän teen kännykällä|Tähän tarvitaan traktori|-
Kiinnostaa minua|Kiinnostaa vain sitä, joka kertoo|-
Kuivakka juttu|Haluan kuulla lisää heti|-
Pieni ihme|Todistakaa tai en usko|-
Totta varmasti|Joku on keksinyt tämän juuri|-
Uskon heti|Uskon, kun näen|-
Valkoinen valhe|Tästä jää kiinni varmasti|-
Teen tämän kympistä|En tee tätä edes miljoonasta|-
Tekisin tämän huvikseni|Tekisin vain hävityn vedon takia|-
Lyhyt jono|Jonotan tätä pakkasessakin|-
Aamulla kamalaa|Illalla kamalaa|-
Maanantaimeininki|Perjantaimeininki|-
Ajattelen kerran vuodessa|Ajattelen tätä kesken muiden jutun|-
Suomalainen kestää tämän hiljaa|Suomalainenkin alkaa puhua|-
Hyvä keskustelunavaus bussissa|Bussi pysähtyy ja jäät pois|-
Ruotsalainen tekisi paremmin|Suomalainen tekisi paremmin|-
Turisti maksaa tästä maltaita|Turisti pakenee lentokentälle
Osaan silmät kiinni|Osaan vain ohjevideon kanssa|-
Hyvä tapa tuhlata tunti|Hyvä tapa tuhlata elämä|-
Lapsen mielestä paha|Aikuisen mielestä paha|-
Annan viimeisen palan pois|Taistelen viimeisestä palasta|-
Jaan muille|Syön kaapissa salaa|-
Kohtelias tapa lähteä juhlista|Törkein tapa lähteä juhlista|-
Hyvä lahja viholliselle|Hyvä lahja parhaalle ystävälle
Käy rahasta|Kauppias soittaa vartijan
Selviää sateesta|Sateella katastrofi
Sopii taideteokseksi|Siivooja vei roskiin
Kuuluu hienoon museoon|Kuuluu maailman turhimpaan museoon
Pidän tästä kiinni myrskyssä|Lentäköön
*Tontutkin haluavat tämän|Tontut palauttavat tämän
*Kuusen latvaan|Kuusi kaatuu tästä
*Lahjana kiltille|Lahjana tuhmalle
*Joulurauha säilyy|Joulurauha päättyy tähän
*Hyvä lause joulupöydässä|Pahin lause joulupöydässä|-
*Mahtuu savupiipusta|Savupiippu halkeaa
Lintu tekisi tästä pesän|Lintu muuttaisi etelään heti
Apina käyttäisi oikein|Apina käyttäisi paremmin kuin minä
Lehmä kiinnostuu|Lehmä lähtee laitumelta
Hiirelle kattokruunu|Norsulle hammastikku
Kestää teinin|Kestää korkeintaan aamuun
Kestää taaperon|Taapero ehti jo
Taapero nukahtaa|Taapero ei nuku enää ikinä
Äiti antaa luvan|Äiti saa kohtauksen
Isä osaa korjata|Isä sanoo osaavansa korjata
Isä sanoo, että kysy äidiltä|Äiti sanoo, että kysy isältä|-
Mummon mielestä hieno|Mummo sanoo: onpa erikoinen
Vaari kertoo tästä tarinan|Vaari kertoo tästä kolme tuntia
Serkku lainaa ja palauttaa|Serkku lainaa ikuisesti
Naapuri kadehtii|Naapuri myy talonsa
Tällä voittaa ystäviä|Tällä jää yksin
Opettaja ylpeä|Opettaja jää virkavapaalle|-
Hammaslääkäri iloitsee|Hammaslääkäri pyörtyy
Palomies hymyilee|Palomies vetää henkeä
Kapteeni sallii laivalle|Heitetään yli laidan
Matkalaukussa ihan ok|Matkalaukku pysäytetään
Kerrossängyn alla sopivasti|Kerrossängyn alla hirviö
Tylsä aarre kellarista|Kellarin ovi naulataan kiinni
Löytyy sohvan alta|Asuu sohvan alla
Tuttu ja turvallinen|Katsoo minua oudosti
Hiljainen vieressä istuja|Pahin vieressä istuja
Kaverina puolustaisi|Kaverina juoksisi karkuun
Voittaisi minut painissa|Häviäisi minulle painissa
Kertoisi salaisuuteni|Veisi salaisuuteni mukanaan
Fiksumpi kuin minä|Tyhmempi kuin saapas
Sopii rokkitähdelle|Sopii kirjanpitäjälle
Sopii ninjalle|Paljastaa ninjan heti
Sopii ritarille turnajaisiin|Ritaria hävettää
Sopii sirkuksen tirehtöörille|Leijonatkin lähtevät
Ei kelpaa edes variksenpelättimelle|Mallinuken unelma
Tällä kuningas kukistetaan|Tällä kuningas nukahtaa
Vaihtaisin tähän repun|Vaihtaisin tähän veljen
Tästä tehdään laulu|Tästä tehdään valitus
Hyvä nimi rokkibändille|Hyvä nimi tilitoimistolle|-
Hyvä nimi avaruusalukselle|Hyvä nimi pesuaineelle|-
Hyvä nimi roistolle|Hyvä nimi pehmolelulle|-
Hyvä nimi ravintolalle|Hyvä nimi sateenvarjoliikkeelle|-
Hyvä kirosana lapsille|Tästä soitetaan vanhemmille|-
Hyvä tapa herätä|Näin herää vain painajaisessa|-
Hyvä tapa voittaa riita|Näin riita kestää viikon|-
Hyvä tapa pyytää anteeksi|Tämän jälkeen pitää pyytää uudelleen|-
Hyvä tapa tervehtiä|Tästä tulee porttikielto|-
Hyvä tapa mennä nukkumaan|Tämän jälkeen ei nukuta|-
Hyvä tapa piristää surkeaa päivää|Tästä päivä vain huononee|-
Hyvä tapa esitellä itsensä|Hyvä tapa jäädä yksin|-
Paikka treffeille|Paikka, jossa treffit loppuvat|-
Paikka synttäreille|Paikka, johon lapset jäävät jumiin|-
Paikka, johon unohtaisin serkun|Paikka, josta serkku pitää hakea|-
Hyvä syy kiljua|Turha kiljua|-
Hyvä syy juosta|Kävely riittää|-
Hyvä syy herättää kaikki|Anna muiden nukkua|-
Hyvä syy pysäyttää juna|Tämän takia ei pysähdytä|-
Hyvä syy itkeä kakkukahveilla|Hyvä syy nauraa kakkukahveilla|-
Pikkuasia lapselle|Lapselle maailmanloppu|-
Aikuiselle ongelma, lapselle ei|Lapselle ongelma, aikuiselle ei|-
Asia, joka paranee huutamalla|Asia, joka pahenee huutamalla|-
Asia, jonka oppii isoäidiltä|Asia, jota ei kerrota isoäidille|-
Kukaan ei usko, että tein tämän|Kaikki arvaavat heti, kuka sen teki|-
Tyypillinen perjantai|Tätä ei ole tapahtunut ikinä|-
Tästä on jo tehty elokuva|Tästä olisi pakko tehdä elokuva|-
Menisi läpi koulun näytelmässä|Yleisö heittää tomaatteja|-
Tyytyväinen hymy|Pakotettu passikuvahymy|-
Kaveri naureskelee|Kaveri vaihtaa puhelinnumeroa|-
Hyvin suunniteltu|Kaikki meni pieleen heti|-
Hallinnassa|Täysi kaaos|-
Vähän liikaa|Aivan liian vähän|-
Tekisin selvästi paremmin|Nostan hattua|-
Arvaan heti|En arvaisi sadassa vuodessa|-
Näkyy avaruuteen asti|Mahtuu muurahaisen reppuun
Tämä voittaa kivi, paperi, sakset|Häviää kaikille kolmelle
Kävisi rahasta merirosvolle|Merirosvo antaa takaisin
Mahtuu suuhun|Pitää syödä haarukalla
Tästä jää muisto|Tästä jää tahra
Tahra lähtee vedellä|Tahra muuttaa meille asumaan
Löytyy jokaisesta mökistä|Tästä mökki myydään
Lainaisin naapurille|En lainaisi edes äidille
Kestää lapset|Hajoaa jo katseesta
Mummo hyväksyy|Mummo soittaa kaikille
Kannattaa ostaa kirpputorilta|Kannattaa jättää kirpputorille
Tästä ei tarvitse kertoa|Tästä puhutaan vielä 20 vuotta
Sopii ensitapaamiseen|Säilytä kymmenenteen
Ansaitsee kiitoskortin|Ansaitsee valituksen
Selviää ohjeitta|Ohjekirjassa 400 sivua
Kissa ei välitä|Kissa suunnittelee kostoa
Unohtuu jo ovella|Kummittelee vielä yöllä
Hyvä tekosyy|Kukaan ei usko tätä
Kelpaa lahjaksi viholliselle|Kelpaa lahjaksi itselle
Tekisin tämän ilmaiseksi|En tekisi tätä miljoonasta
Saa koko suvun paikalle|Saa koko suvun lähtemään|-
Rauhoittaa automatkalla|Aiheuttaa kapinan takapenkillä
Vaatii taitoa|Vaatii vain huonon idean
Voi tehdä silmät kiinni|Pitäisi tehdä kypärä päässä|-
Lentää hyvin|Putoaa kuin kivi
Hyvä ase tyynysotaan|Surkea ase tyynysotaan
Hyvä salasana|Kaikki arvaavat heti
Kelpaa kuninkaalle|Ei kelpaa edes lokille
Paranee vanhetessaan|Pilaantuu jo kotimatkalla
Turha varoittaa|Pitäisi olla varoitustarra
Kuiskataan korvaan|Huudetaan torilla
Tätä kadehditaan|Tätä säälitään
Vaari korjaisi teipillä|Edes teippi ei auta
Selittyy järjellä|Vain avaruusolennot selittävät
Hyvä keskustelunaihe hississä|Hississä tulee hiljaista
`;

export const ESINEET_LISAA = `
bathtub Amme
bed Sänky
sofa Sohva
tv Televisio
phone Puhelin
microphone Mikrofoni
violin Viulu
skis Sukset
ice-skate Luistin
skateboard Rullalauta
rocket Raketti
camping-tent Teltta
campfire Nuotio
treasure-map Kartta
magnifying-glass Suurennuslasi
broom Luuta
comb Kampa
paint-brush Sivellin
light-bulb Lamppu
plug Pistoke
cooking-pot Kattila
fork-knife-spoon Ruokailuvälineet
bread-slice Leipä
cake-slice Kakkupala
pizza-slice Pizzapala
chocolate-bar Suklaa
lemon Sitruuna
cherry Kirsikat
corn Maissi
palm-tree Palmu
cactus Kaktus
sunflower Auringonkukka
snowman Lumiukko
fishing-pole Onki
retro-controller Peliohjain
tennis-racket Tennismaila
hockey Jääkiekkomaila
spyglass Kaukoputki
locked-chest Arkku
old-lantern Lyhty
quill-ink Sulkakynä
wood-cabin Mökki
pillow Tyyny
sleeping-bag Makuupussi
desk-lamp Pöytälamppu
rocking-chair Keinutuoli
armchair Nojatuoli
wooden-chair Puutuoli
mailbox Postilaatikko
envelope Kirjekuori
newspaper Sanomalehti
calendar Kalenteri
calculator Laskin
notebook Vihko
stapler Nitoja
paper-clip Klemmari
safety-pin Hakaneula
yarn Lanka
sewing-machine Ompelukone
zipper Vetoketju
shirt-button Nappi
clothespin Pyykkipoika
washing-machine Pesukone
toaster Leivänpaahdin
fridge Jääkaappi
whisk Vispilä
ladle Kauha
dough-roller Kaulin
pizza-cutter Pizzaleikkuri
corkscrew Korkkiruuvi
salt-shaker Suolasirotin
milk-carton Maitotölkki
water-bottle Vesipullo
honey-jar Hunajapurkki
ketchup Ketsuppi
sandwich Täytetty patonki
hamburger Hampurilainen
hot-dog Hodari
french-fries Ranskalaiset
croissant Voisarvi
pretzel Rinkeli
cupcake Kuppikakku
pineapple Ananas
grapes Viinirypäleet
watermelon Vesimeloni
pear Päärynä
orange Appelsiini
avocado Avokado
pumpkin Kurpitsa
garlic Valkosipuli
chili-pepper Chili
peanut Maapähkinä
popcorn Popcorn
fried-eggs Paistetut munat
rose Ruusu
maple-leaf Vaahteranlehti
sea-star Meritähti
horseshoe Hevosenkenkä
fishing-hook Ongenkoukku
life-buoy Pelastusrengas
binoculars Kiikarit
ladder Tikkaat
hand-saw Saha
monkey-wrench Jakoavain
toolbox Työkalupakki
measure-tape Mittanauha
paint-roller Maalitela
rake Harava
trench-spade Lapio
traffic-cone Liikennekartio
top-hat Silinterihattu
bow-tie Rusetti
wallet Lompakko
piggy-bank Säästöpossu
hand-bag Laukku
suitcase Matkalaukku
passport Passi
running-shoe Lenkkari
high-heel Korkokenkä
slippers Tohvelit
flip-flops Varvastossut
skirt Hame
trousers Housut
hoodie Huppari
belt Vyö
lipstick Huulipuna
towel Pyyhe
trash-can Roskakori
compact-disc CD-levy
audio-cassette Kasetti
headphones Kuulokkeet
keyboard Näppäimistö
laptop Läppäri
video-camera Videokamera
pocket-radio Radio
megaphone Megafoni
accordion Haitari
xylophone Ksylofoni
flute Huilu
saxophone Saksofoni
maracas Marakassit
tambourine Tamburiini
harp Harppu
spinning-top Hyrrä
balloon-dog Ilmapallokoira
matryoshka-dolls Maatuska
roller-skate Rullaluistin
snowboard Lumilauta
tennis-ball Tennispallo
ping-pong-bat Pingismaila
boomerang Bumerangi
stopwatch Sekuntikello
cuckoo-clock Käkikello
microscope Mikroskooppi
crystal-ball Kristallipallo
pirate-hat Merirosvohattu
wooden-clogs Puukengät
water-drop Vesipisara
`;

export const PALAT_LISAA = `
Kolme lokkia ja lompakko;Mummon moottorisaha;Sammakko hatussa;Väärä vessa;Tonni lihapullia;Kissa, joka osaa ajaa;Salainen nappi;Puhuva puuro;Liian pieni uimapuku;Naapurin vuohi
Kuminen kana;Hiihtävä mummo;Sata vuotta vanha juusto;Näkymätön hevonen;Sinappi kengässä;Viisi vihaista hanhea;Karkuun juokseva pizza;Taikasauva, joka ei toimi;Vaarin hammasproteesi;Kuukausi pelkkää kaalia
Laulava lohi;Maailman isoin tekosyy;Ilmapallo täynnä hernekeittoa;Vauva, jolla on parta;Villasukka takkatulessa;Dinosauruksen parkkisakko;Rikkinäinen lentokone;Opettaja pyjamassa;Suklaakastike;Hyppivä hammaslääkäri
Kutittava kaktus;Lumiukko sohvalla;Robotti, joka itkee;Krokotiili vessassa;Litra ketsuppia;Haiseva aarrearkku;Karhu hississä;Kolmetoista kissanpentua;Nukkuva poliisi;Pomon salainen peruukki
Siili tyynyn alla;Kaikki maailman nakit;Ninjojen ompelukerho;Avaruusolennon villapaita;Yllätys, joka murisee;Puoli kiloa hiekkaa;Laiska supersankari;Pesukone, joka syö ihmisiä
Laulava lehmä;Kaksi vasenta kenkää;Vaarin vanhat kalsarit;Ikuinen hikka;Kuplamuovi;Lentävä puuro;Sukat korvissa;Kissan karvat keitossa;Pöllö pyjamassa;Kostonhimoinen kumipallo
Liian pitkä nenä;Pullaa paperipussissa;Possu prinsessana;Maailman pisin makkara;Sukka keitossa;Peruna kypärässä;Ankka avaruudessa;Kana kampaajalla;Vesipyssy;Lumiukko saunassa
Kolme kiukkuista kissaa;Pyörivä mummo;Käärme kukkaruukussa;Hampaaton hai;Ilmapallo nenässä;Liian iso hattu;Tanssiva peruna;Vaarin salainen Tiktok-tili;Kalakeitto kengässä;Lohikäärmeen aivastus
Naapurin viulunsoitto;Hyppivä juusto;Piilossa oleva vauva;Robotin kiukkukohtaus;Laulava kala;Jäätelöä joka paikassa;Väärä pää;Nukkuva norsu;Vaimon kadonnut kärsivällisyys;Kummituksen kalsarit
Kutittava sulka;Ketsuppisade;Mummon hammasproteesi;Pupun porkkanavarasto;Kakku katossa;Banaaninkuori lattialla;Superpossu;Jättimäinen kiitoskortti;Taikurin kani;Peikon pyjama
Pullon henki;Sammakko taskussa;Vihainen ankka;Kuplakylpy;Kolme väärää vastausta;Robottikoira;Pikkuveljen kiristyskirje;Lumipallosota;Kirottu tiskiharja
Märkä koira sohvalla;Tanssiva tiskikone;Muki täynnä matoja;Siivekäs possu;Puhuva kaktus;Pöllö kypärässä
`;
