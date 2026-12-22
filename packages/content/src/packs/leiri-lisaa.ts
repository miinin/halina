/**
 * Leiripelien laaja sisältö riveinä: yksi rivi = yksi tehtävä. Uusia rivejä voi lisätä vapaasti.
 * Tunnus lasketaan tekstistä, joten rivien järjestyksellä ei ole väliä.
 *
 * Säännöt: oikea vastaus ensin, kuvat game-icons-nimiä (tai #väri), ei perheen yksityisiä asioita,
 * Joulupukki on totta. Rivin alussa "*" = jouluteema.
 */

/** aihe | P (5–6 v) tai S (7–9 v) | kysymys | vaihtoehdot | kuvat | V (vanhemmat) tai I (isovanhemmat) | kysymys | vaihtoehdot */
export const VISA_RIVIT = `
Linnut|P|Mikä näistä linnuista ei osaa lentää?|Pingviini;Joutsen;Varis;Pöllö|penguin;swan;raven;owl|V|Mikä on Suomen kansallislintu?|Laulujoutsen;Kurki;Merikotka;Talitiainen
Metsä|P|Missä puussa on neulaset?|Kuusessa;Koivussa;Tammessa;Vaahterassa||I|Mikä on Suomen yleisin puulaji?|Mänty;Koivu;Haapa;Kuusi
Kello|S|Pieni viisari on kolmosessa ja iso viisari kahdessatoista. Paljonko kello on?|Kolme;Kaksitoista;Puoli kolme;Vartin yli kaksitoista||I|Minä vuonna kesäaika otettiin Suomessa pysyvästi käyttöön?|1981;1965;1990;1973
Kuukaudet|S|Missä kuussa on juhannus?|Kesäkuussa;Heinäkuussa;Toukokuussa;Elokuussa||V|Minä päivänä senaatti antoi itsenäisyysjulistuksen eduskunnalle?|4. joulukuuta 1917;6. joulukuuta 1917;31. joulukuuta 1917;6. joulukuuta 1918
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
Kulkuneuvot|P|Mikä näistä kulkee veden alla?|Sukellusvene;Purjevene;Lautta;Kanootti||I|Missä kaupungissa Saab-autoja koottiin Suomessa?|Uudessakaupungissa;Raumalla;Salossa;Hangossa
Lentäminen|S|Mikä näistä lentää ilman moottoria?|Purjelentokone;Helikopteri;Suihkukone;Raketti||I|Ketkä lensivät ensimmäisen moottorilennon vuonna 1903?|Wrightin veljekset;Montgolfier'n veljekset;Lumièren veljekset;Grimmin veljekset
Laivat|P|Mikä pitää laivan paikallaan?|Ankkuri;Purje;Potkuri;Peräsin||I|Minä vuonna Suomenlinnan rakentaminen aloitettiin?|1748;1648;1848;1918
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
Muodot|P|Montako kulmaa on kolmiossa?|3;4;2;5||V|Mikä on ympyrän kehän ja halkaisijan suhde?|Pii;Neliöjuuri kahdesta;Kultainen leikkaus;Neperin luku
Pituudet|S|Montako senttiä on yhdessä metrissä?|100;10;1 000;50||I|Kuinka pitkä on vanha mitta syli suunnilleen?|1,8 metriä;30 senttiä;5 metriä;10 metriä
Sanat|S|Montako kirjainta on sanassa koira?|5;4;6;3||V|Mitä ranskan sana fromage tarkoittaa?|Juustoa;Leipää;Viiniä;Voita
Kielet|S|Mikä on kissa englanniksi?|Cat;Dog;Cow;Bird||I|Mikä on perhonen ruotsiksi?|Fjäril;Fågel;Blomma;Fluga
Sananlaskut|S|Mitä aikainen lintu sananlaskun mukaan nappaa?|Madon;Siemenen;Kärpäsen;Marjan||I|Miten sananlasku jatkuu? Oma tupa, oma…|lupa;rauha;piha;valta
Sanonnat|P|Kuka on sanonnan mukaan ovela?|Kettu;Karhu;Susi;Jänis|fox;bear-head;wolf-head;rabbit|I|Miten sananlasku jatkuu? Ei oppi ojaan…|kaada;vie;jätä;heitä
Kalevala|S|Mikä soitin kuuluu Kalevalaan?|Kantele;Viulu;Haitari;Huilu||I|Minä päivänä vietetään Kalevalan päivää?|28. helmikuuta;5. helmikuuta;10. lokakuuta;6. kesäkuuta
Maalaaminen|P|Mitä tulee, kun sekoittaa punaista ja valkoista?|Vaaleanpunaista;Oranssia;Violettia;Ruskeaa|#f59ab5;#f08a24;#8e44ad;#80532f|V|Kuka maalasi kuuluisat Auringonkukat?|Vincent van Gogh;Claude Monet;Pablo Picasso;Paul Gauguin
Patsaat|P|Millaisesta lumesta lumiukko onnistuu parhaiten?|Kosteasta lumesta;Kuivasta pakkaslumesta;Jäästä;Kuurasta||I|Kuka teki Paavo Nurmen patsaan?|Wäinö Aaltonen;Ville Vallgren;Emil Wikström;Eila Hiltunen
Rakentaminen|P|Millä puulauta sahataan poikki?|Sahalla;Vasaralla;Ruuvimeisselillä;Jakoavaimella|hand-saw;claw-hammer;screwdriver;monkey-wrench|V|Kuka suunnitteli Finlandia-talon?|Alvar Aalto;Eliel Saarinen;Reima Pietilä;Erik Bryggman
Mitalit|S|Minkä mitalin saa kolmanneksi tullut?|Pronssisen;Hopeisen;Kultaisen;Ei mitalia||V|Minkä värinen on olympialipun pohja?|Valkoinen;Sininen;Musta;Keltainen
Jääkiekko|S|Montako maalivahtia joukkueella on yleensä jäällä?|1;2;3;0||V|Minä vuonna Suomi voitti ensimmäisen jääkiekon maailmanmestaruutensa?|1995;1988;1998;2001
Jalkapallo|P|Mitä kenttäpelaaja ei saa käyttää jalkapallossa?|Käsiä;Jalkoja;Päätä;Polvia||V|Kuka jalkapalloilija tunnetaan nimellä Litti?|Jari Litmanen;Sami Hyypiä;Teemu Pukki;Mikael Forssell
Moottoriurheilu|P|Minkä lipun heiluttaminen tarkoittaa, että kilpa on ohi?|Ruutulipun;Keltaisen lipun;Punaisen lipun;Sinisen lipun||V|Kuka voitti Formula 1 -mestaruudet 1998 ja 1999?|Mika Häkkinen;Keke Rosberg;Kimi Räikkönen;Mika Salo
Juoksu|P|Kuka näistä juoksee nopeimmin?|Hevonen;Possu;Lammas;Kana|horse-head;pig;sheep;chicken|I|Mikä oli Paavo Nurmen lempinimi?|Lentävä suomalainen;Turun tuuli;Rautajalka;Suomen nuoli
Keksinnöt|S|Mikä näistä keksittiin ensimmäisenä?|Polkupyörä;Tietokone;Kännykkä;Televisio||I|Kuka sai patentin puhelimelle vuonna 1876?|Alexander Graham Bell;Thomas Edison;Nikola Tesla;Guglielmo Marconi
Terveys|P|Kuka tutkii lapsen kasvua neuvolassa?|Terveydenhoitaja;Hammaslääkäri;Eläinlääkäri;Apteekkari||V|Montako lokeroa on ihmisen sydämessä?|4;2;3;6
Hampaat|P|Montako kertaa päivässä hampaat pestään?|Kaksi;Yksi;Viisi;Ei kertaakaan||V|Mikä koivusta tunnettu makeutusaine on hyväksi hampaille?|Ksylitoli;Aspartaami;Sakariini;Sorbitoli
Vaatteet|P|Mikä vaate suojaa kaulaa tuulelta?|Kaulahuivi;Lapaset;Villasukat;Pipo||I|Mikä Marimekon kuosi on täynnä isoja kukkia?|Unikko;Räsymatto;Tasaraita;Kivet
Sauna|S|Mikä näistä ei kuulu saunaan?|Jääkaappi;Kiuas;Lauteet;Löylykauha||I|Kumpi sana on käytössä erityisesti Itä-Suomessa?|Vasta;Vihta
Säästäminen|S|Sinulla on 3 euroa ja saat 4 lisää. Paljonko sinulla on?|7 euroa;6 euroa;8 euroa;12 euroa||V|Mikä on Japanin raha?|Jeni;Won;Juan;Rupia
Syntymäpäivät|P|Montako kynttilää on viisivuotiaan kakussa?|5;4;6;10||V|Mikä sahti on?|Perinteinen olut;Marjamehu;Hapanleipä;Kalaruoka
Vappu|S|Minkä lakin ylioppilas laittaa vappuna päähän?|Ylioppilaslakin;Tonttulakin;Merimieslakin;Pipon||I|Mikä patsas saa Helsingissä lakin vappuna?|Havis Amanda;Kolme seppää;Mannerheimin patsas;Aleksis Kiven patsas
Pääsiäinen|P|Mitä virpoja ojentaa ovella?|Koristellun oksan;Kananmunan;Kukan;Pullan||V|Mihin mämmi pakattiin perinteisesti?|Tuohisiin tuokkosiin;Puurasioihin;Lasipurkkeihin;Savikulhoihin
Juhannus|S|Mitä puuta tuodaan juhannuksena oven pieliin?|Koivua;Kuusta;Mäntyä;Tammea||I|Montako kukkaa juhannustaiassa laitetaan tyynyn alle?|Seitsemän;Kolme;Kymmenen;Kaksitoista
Retkeily|P|Mikä auttaa löytämään tien metsässä?|Kartta ja kompassi;Kello;Kiikari;Taskulamppu||V|Mikä kansallispuisto on kuuluisa maisemastaan Pielisen rannalla?|Koli;Nuuksio;Repovesi;Seitseminen
Kalastus|P|Mikä näistä kaloista ui Suomen järvissä?|Ahven;Hai;Kultakala;Miekkakala||I|Mitä kalaa on perinteisessä kalakukossa?|Ahventa tai muikkua;Lohta;Silakkaa;Turskaa
Työkalut|P|Millä ruuvi kiristetään?|Ruuvimeisselillä;Vasaralla;Sahalla;Pihdeillä||V|Mikä suomalainen yritys tunnetaan oranssikahvaisista saksista?|Fiskars;Iittala;Hackman;Arabia
Astiat|P|Missä pullat paistetaan uunissa?|Pellillä;Kattilassa;Kulhossa;Kannussa||I|Kuka suunnitteli Kilta- eli Teema-astiaston?|Kaj Franck;Alvar Aalto;Tapio Wirkkala;Timo Sarpaneva
*Joululaulut|P|Mikä laulu kertoo porosta, jonka nenä loistaa?|Petteri Punakuono;Joulupuu on rakennettu;Tonttujen jouluyö;Kilisee, kilisee kulkunen||I|Kuka sävelsi joululaulun En etsi valtaa, loistoa?|Jean Sibelius;Oskar Merikanto;Toivo Kuula;Fredrik Pacius
*Joulukalenteri|S|Montako luukkua on joulukalenterissa, joka päättyy aattoon?|24;12;31;20||V|Mitä juhlitaan 13. joulukuuta?|Lucian päivää;Nuutinpäivää;Tapaninpäivää;Loppiaista
*Jouluruoka|P|Mikä näistä on jouluruokaa?|Joulukinkku;Mämmi;Laskiaispulla;Sima||V|Mitä joululaatikkoa tehdään imeltämällä?|Perunalaatikkoa;Lanttulaatikkoa;Porkkanalaatikkoa;Maksalaatikkoa
Ötökät|P|Kuka näistä kutoo verkon?|Hämähäkki;Muurahainen;Etana;Perhonen|spider-alt;ant;snail;butterfly|V|Montako jalkaa hyönteisellä on?|Kuusi;Kahdeksan;Neljä;Kymmenen
Valaat|S|Mistä valas puhaltaa vesisuihkun?|Päälaen puhallusreiästä;Suustaan;Hännästään;Evistään||V|Millä valaalla on pitkä kierteinen syöksyhammas?|Sarvivalaalla;Miekkavalaalla;Ryhävalaalla;Maitovalaalla
Hait|P|Kuka näistä on kala?|Hai;Delfiini;Valas;Hylje||V|Mikä on maailman suurin kala?|Valashai;Valkohai;Tonnikala;Monni
Karhut|P|Mikä karhu syö bambua?|Panda;Jääkarhu;Ruskea karhu;Mustakarhu||I|Millä nimellä karhua kutsutaan vanhoissa runoissa?|Otso;Repo;Jussi;Hukka
Norsut|P|Kumpi norsu on suurempi?|Afrikannorsu;Intiannorsu||V|Kuka kenraali vei norsuja Alppien yli?|Hannibal;Julius Caesar;Napoleon;Aleksanteri Suuri
Kirahvit|S|Minkä värinen kirahvin kieli on?|Tumma, lähes musta;Punainen;Vaaleanpunainen;Vihreä||V|Montako kaulanikamaa kirahvilla on?|7;14;21;30
Pöllöt|P|Kuinka pitkälle pöllö voi kääntää päätään?|Melkein ympäri;Ei yhtään;Vähän sivulle;Monta kierrosta||I|Mikä on Suomen suurin pöllö?|Huuhkaja;Varpuspöllö;Viirupöllö;Hiiripöllö
Munat|P|Kuka näistä munii suurimman munan?|Strutsi;Kana;Ankka;Hanhi|ostrich;chicken;duck;swan|V|Mistä maasta Fabergén koristemunat ovat kotoisin?|Venäjältä;Ranskasta;Sveitsistä;Itävallasta
Lehmät|P|Montako mahaa lehmällä on?|Neljä;Yksi;Kaksi;Kolme||I|Mikä on Suomen alkuperäinen lehmärotu?|Suomenkarja;Holstein;Hereford;Jersey
Lampaat|P|Mitä lampaalta leikataan?|Villa;Sarvet;Häntä;Kaviot||V|Mikä oli ensimmäisen kloonatun lampaan nimi?|Dolly;Molly;Polly;Betty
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
Puut|P|Mistä näistä puista putoaa käpyjä?|Kuusesta;Koivusta;Vaahterasta;Omenapuusta||I|Mikä on Suomen kansallispuu?|Rauduskoivu;Mänty;Kuusi;Pihlaja
Kukat|P|Mikä kukka kääntyy aurinkoa kohti?|Auringonkukka;Ruusu;Tulppaani;Voikukka||V|Mistä maasta tulppaanit tulivat Eurooppaan?|Turkista;Hollannista;Ranskasta;Kiinasta
Kasvimaa|P|Mikä näistä kasvaa maan alla?|Porkkana;Kurkku;Tomaatti;Herne||I|Minkä kasvin vartta käytetään piirakassa alkukesällä?|Raparperin;Retiisin;Pinaatin;Selleri
Vuodenajat|S|Mikä vuodenaika on ennen kesää?|Kevät;Syksy;Talvi||I|Mikä on syksyn lämpimän jakson nimi?|Intiaanikesä;Takatalvi;Keskikesä;Kesäkuu
Viikko|P|Montako päivää on viikossa?|7;5;10;6||I|Mikä lintu kuuluu perinteisesti martinpäivän ruokapöytään?|Hanhi;Kalkkuna;Kana;Sorsa
Vuosi|S|Montako kuukautta on vuodessa?|12;10;11;14||V|Moniko kuukausi on tasan 30 päivää pitkä?|4;5;6;7
Yötaivas|P|Mikä näkyy yötaivaalla suurimpana?|Kuu;Tähti;Planeetta;Lentokone||V|Mikä tähtikuvio auttaa löytämään Pohjantähden?|Otava;Orion;Leijona;Skorpioni
Avaruusmatkat|P|Kuka on käynyt Kuussa?|Astronautti;Lentäjä;Merimies;Kapteeni||V|Kuka oli ensimmäinen ihminen avaruudessa?|Juri Gagarin;Neil Armstrong;Buzz Aldrin;John Glenn
Planeetat|S|Mikä planeetta on suurin?|Jupiter;Maa;Mars;Merkurius||V|Mikä planeetta pyörii akselinsa ympäri kyljellään?|Uranus;Neptunus;Saturnus;Venus
Sateenkaari|S|Mitä sateenkaari tarvitsee auringon lisäksi?|Sadepisaroita;Tuulta;Lunta;Kuun||I|Montako väriä sateenkaaressa perinteisesti luetellaan?|Seitsemän;Viisi;Kolme;Kymmenen
Ukkonen|S|Kumpi huomataan ensin, kun ukkonen on kaukana?|Salama;Jyrinä||V|Miten ukkosen etäisyyttä voi arvioida?|Laskemalla sekunnit salamasta jyrinään;Katsomalla pilven väriä;Mittaamalla tuulta;Kuuntelemalla lintuja
Lumi|P|Minkä muotoinen lumihiutale on?|Kuusisakarainen tähti;Pyöreä pallo;Neliö;Kolmio||V|Mistä aineesta lumi on?|Jäätyneestä vedestä;Jäätyneestä ilmasta;Suolasta;Pölystä
Tulipalo|P|Mitä tehdään, kun palovaroitin piippaa?|Mennään ulos ja kerrotaan aikuiselle;Piiloudutaan sängyn alle;Jäädään odottamaan;Laitetaan korvat kiinni||V|Mikä oli Suomen yleinen hätänumero ennen 112:ta?|000;999;911;110
Ammatit|P|Kuka korjaa vuotavan vesihanan?|Putkimies;Sähkömies;Kokki;Postinkantaja||I|Mitä lukkari teki?|Johti laulua kirkossa;Korjasi lukkoja;Vartioi vankilaa;Kantoi postia
Poliisi|P|Minkä värinen valo vilkkuu poliisiauton katolla?|Sininen;Vihreä;Keltainen;Valkoinen|#2f6fd0;#43a860;#f2c230;#f7f3ea|I|Kuka kirjoitti kirjat komisario Palmusta?|Mika Waltari;Väinö Linna;Veijo Meri;Kalle Päätalo
Salapoliisit|P|Millä salapoliisi tutkii pieniä jälkiä?|Suurennuslasilla;Kiikarilla;Kaukoputkella;Silmälaseilla||I|Kuka on Agatha Christien belgialainen etsivä?|Hercule Poirot;Sherlock Holmes;Neiti Marple;Isä Brown
Posti|P|Minkä värinen postilaatikko kadulla on?|Oranssi;Sininen;Punainen;Vihreä|#f08a24;#2f6fd0;#e2483d;#43a860|I|Miksi kutsutaan postimerkkien keräilijää?|Filatelisti;Numismaatikko;Ornitologi;Bibliofiili
Kirjasto|P|Mitä kirjastosta voi lainata kirjojen lisäksi?|Pelejä ja musiikkia;Ruokaa;Eläimiä;Huonekaluja||V|Mikä on Helsingin keskustakirjaston nimi?|Oodi;Sointu;Runo;Kide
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
Muumit|P|Minkä värinen Muumipeikko on?|Valkoinen;Vihreä;Harmaa;Sininen|#f7f3ea;#43a860;#9a9a9a;#2f6fd0|I|Minä vuonna ensimmäinen Muumi-kirja ilmestyi?|1945;1965;1925;1955
Koiramäki|P|Mitä eläimiä Koiramäen perhe on?|Koiria;Kissoja;Kanoja;Hiiriä||V|Mikä Mauri Kunnaksen kirja mukailee Aleksis Kiven romaania?|Seitsemän koiraveljestä;Koiramäen talossa;Hui kauhistus;Viikingit
Lastenkirjat|S|Mistä Tatu ja Patu ovat kotoisin?|Outolasta;Muumilaaksosta;Ankkalinnasta;Huvikummusta||V|Kuka on kirjoittanut Ella-kirjat?|Timo Parvela;Mauri Kunnas;Jukka Parkkinen;Markus Majaluoma
Ritarit|P|Millä ritari ratsastaa?|Hevosella;Lohikäärmeellä;Aasilla;Kamelilla||V|Mikä oli kuningas Arthurin miekan nimi?|Excalibur;Durendal;Merlin;Camelot
Merirosvot|P|Mitä merirosvolla on usein toisen silmän päällä?|Silmälappu;Silmälasit;Laastari;Naamari||V|Mikä on Aarresaaren puujalkaisen merirosvon nimi?|Long John Silver;Kapteeni Koukku;Mustaparta;Jack Sparrow
Prinsessat|P|Kuka kadotti lasikenkänsä?|Tuhkimo;Lumikki;Punahilkka;Ruusunen||I|Kuka kirjoitti sadun Pieni merenneito?|H. C. Andersen;Grimmin veljekset;Zachris Topelius;Anni Swan
Satueläimet|P|Kuka puhalsi pikku porsaan talon nurin?|Susi;Karhu;Kettu;Leijona|wolf-head;bear-head;fox;lion|I|Kenen saduista ovat Tuhkimo ja Saapasjalkakissa?|Charles Perrault'n;H. C. Andersenin;Zachris Topeliuksen;Astrid Lindgrenin
Lohikäärmeet|P|Kuka Shrek-elokuvassa rakastuu lohikäärmeeseen?|Aasi;Saapasjalkakissa;Piparkakkuukko;Shrek||V|Minkä maan lipussa on punainen lohikäärme?|Walesin;Skotlannin;Islannin;Maltan
Linnat|S|Mikä linnan ympärillä suojasi vihollisilta?|Vallihauta;Puutarha;Tori;Kaivo||V|Minä vuonna Olavinlinna perustettiin?|1475;1675;1275;1875
Viikingit|S|Millä viikingit matkustivat meren yli?|Pitkillä laivoilla;Lautoilla;Kanooteilla;Uimalla||V|Minkä saaren viikingit asuttivat 800-luvulla?|Islannin;Maltan;Kyproksen;Kreetan
Egypti|S|Mitä faaraoille rakennettiin haudoiksi?|Pyramideja;Linnoja;Kirkkoja;Torneja||V|Mikä on Egyptin pääkaupunki?|Kairo;Aleksandria;Luxor;Giza
Antiikin Rooma|S|Mikä luku on roomalainen numero V?|5;10;1;50||V|Minkä keisarin aikana Rooma paloi vuonna 64?|Neron;Augustuksen;Caligulan;Hadrianuksen
Kivikausi|S|Mistä kivikauden ihmiset tekivät kirveen?|Kivestä;Raudasta;Muovista;Kullasta||V|Mikä ajanjakso tuli kivikauden jälkeen?|Pronssikausi;Rautakausi;Keskiaika;Jääkausi
Vanhat ajat|S|Millä mummolan talo ennen lämmitettiin?|Puilla;Sähköllä;Kaasulla;Aurinkopaneeleilla||I|Mitä pula-aikana tarvittiin ruokaostoksiin rahan lisäksi?|Ostokortti;Passi;Ajokortti;Todistus
Mummola|P|Millä villasukka neulotaan?|Puikoilla;Virkkuukoukulla;Neulalla;Saksilla||I|Mikä pirtti on?|Talon tupa;Navetta;Aitta;Sauna
Käsityöt|S|Mitä neulomiseen tarvitaan?|Puikot ja lankaa;Neula ja kangas;Koukku ja lanka;Sakset ja paperi||I|Mikä käsityö tehdään yhdellä koukulla?|Virkkaus;Neulonta;Kudonta;Ristipistot
Pihaleikit|P|Mikä leikki leikitään silmät sidottuina?|Sokkoleikki;Hippa;Polttopallo;Kirkonrotta||I|Mikä jääpallo on englanniksi?|Bandy;Curling;Ringette;Polo
Pihapelit|S|Montako pistettä mölkyssä tarvitaan voittoon?|50;20;100;30||I|Millä heitetään kyykkäpelissä?|Kartulla;Pallolla;Kiekolla;Renkaalla
Huvipuisto|P|Mikä laite pyörii ympäri puuhevosten kanssa?|Karuselli;Vuoristorata;Maailmanpyörä;Kummitusjuna||V|Minä vuonna Linnanmäki avattiin?|1950;1930;1970;1990
Lelut|P|Mikä lelu pyörii kärkensä varassa?|Hyrrä;Jojo;Leija;Pallo||V|Mistä maasta Legot tulevat?|Tanskasta;Ruotsista;Saksasta;Hollannista
Nuket|S|Mistä maasta maatuskanuket tulevat?|Venäjältä;Japanista;Ruotsista;Italiasta||V|Minä vuonna Barbie tuli markkinoille?|1959;1979;1939;1989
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
Maito|S|Mitä näistä tehdään maidosta?|Juustoa;Majoneesia;Margariinia;Tofua||I|Minä vuonna Valio perustettiin?|1905;1925;1945;1885
Perunat|P|Missä peruna kasvaa?|Maan alla;Puussa;Pensaassa;Vedessä||I|Mistä maanosasta peruna on alun perin kotoisin?|Etelä-Amerikasta;Euroopasta;Aasiasta;Afrikasta
Maut|P|Mikä näistä maistuu tuliselta?|Chili;Kurkku;Tomaatti;Paprika|chili-pepper;pickle;tomato;bell-pepper|V|Mikä mauste on muskottipähkinän punainen kuori?|Muskottikukka;Kaneli;Neilikka;Kardemumma
Murteet|S|Mitä tarkoittaa murresana mie?|Minä;Sinä;Mies;Mikä||I|Mikä kontti on?|Tuohinen selkäreppu;Kenkä;Kattila;Hattu
Presidentit|S|Missä presidentti pitää itsenäisyyspäivän vastaanoton?|Presidentinlinnassa;Eduskuntatalossa;Finlandia-talossa;Kultarannassa||I|Kuka oli Suomen ensimmäinen presidentti?|K. J. Ståhlberg;P. E. Svinhufvud;C. G. E. Mannerheim;Lauri Kristian Relander
Vaalit|S|Kuka saa äänestää eduskuntavaaleissa?|18 vuotta täyttäneet;Kaikki koululaiset;Vain kansanedustajat;Vain presidentti||V|Minä vuonna suomalaiset naiset saivat äänioikeuden?|1906;1917;1920;1945
Saaret|S|Mikä on Suomen suurin saari?|Ahvenanmaan pääsaari;Hailuoto;Kemiönsaari;Soisalo||V|Mikä on Raippaluodon ruotsinkielinen nimi?|Replot;Vallgrund;Björkö;Bergö
Järvet ja joet|P|Mikä näistä kelluu vedessä?|Puunpala;Kivi;Avain;Kolikko||I|Mikä on Suomen pisin joki?|Kemijoki;Vuoksi;Kokemäenjoki;Oulujoki
Lappi|P|Mikä Lapin lintu muuttuu talveksi valkoiseksi?|Riekko;Korppi;Kuukkeli;Varis||V|Mikä on Suomen pohjoisin kunta?|Utsjoki;Inari;Enontekiö;Sodankylä
Revontulet|S|Minkä värisiä revontulet useimmiten ovat?|Vihreitä;Sinisiä;Keltaisia;Oransseja|#43a860;#2f6fd0;#f2c230;#f08a24|I|Minkä eläimen mukaan revontulet ovat saaneet nimensä?|Ketun;Poron;Karhun;Suden
Naapurimaat|S|Mikä maa ei ole Suomen naapuri?|Tanska;Ruotsi;Norja;Venäjä||V|Mikä on Norjan toiseksi suurin kaupunki?|Bergen;Trondheim;Stavanger;Tromssa
Viro|S|Mikä kieli on lähintä sukua suomelle?|Viro;Ruotsi;Venäjä;Norja||V|Mitä viron sana hommik tarkoittaa?|Aamua;Työtä;Iltaa;Kahvia
Englanti|S|Mitä tarkoittaa englannin thank you?|Kiitos;Hei;Anteeksi;Hyvää yötä||V|Mikä on Englannin kansalliskukka?|Ruusu;Ohdake;Narsissi;Apila
Italia|S|Mikä ruoka on kotoisin Italiasta?|Lasagne;Sushi;Tacot;Paella||V|Mikä on Venetsian suurin kanava?|Canal Grande;Rialto;San Marco;Murano
Amerikka|S|Missä talossa Yhdysvaltain presidentti asuu?|Valkoisessa talossa;Kultaisessa talossa;Punaisessa talossa;Sinisessä talossa||V|Montako tähteä on Yhdysvaltain lipussa?|50;48;52;13
Japani|P|Millä japanilaiset usein syövät?|Puikoilla;Haarukalla;Lusikalla;Käsillä||V|Mikä on Japanin luotijunan nimi?|Shinkansen;Maglev;TGV;Eurostar
Vuoret|S|Mikä on Suomen korkein tunturi?|Halti;Saana;Koli;Ylläs||V|Kuka nousi ensimmäisenä Mount Everestin huipulle Tenzing Norgayn kanssa?|Edmund Hillary;Reinhold Messner;George Mallory;Roald Amundsen
Aavikko|P|Kenellä on kyttyrä selässä?|Kamelilla;Laamalla;Hevosella;Aasilla||V|Montako kyttyrää on dromedaarilla?|Yksi;Kaksi;Kolme;Ei yhtään
Tulivuoret|S|Missä Pohjolan maassa on paljon tulivuoria?|Islannissa;Suomessa;Ruotsissa;Tanskassa||V|Mikä kaupunki hautautui Vesuviuksen tuhkaan vuonna 79?|Pompeji;Rooma;Ateena;Troija
Etelänapa|P|Kuka näistä asuu etelänavan lähellä?|Pingviini;Jääkarhu;Mursu;Poro|penguin;polar-bear;walrus-head;deer|I|Kuka johti ensimmäisen retkikunnan etelänavalle?|Roald Amundsen;Robert Scott;Fridtjof Nansen;Ernest Shackleton
Löytöretket|S|Mikä väline näyttää, missä on pohjoinen?|Kompassi;Kello;Lämpömittari;Kiikari||V|Minä vuonna Kolumbus saapui Amerikkaan?|1492;1592;1392;1692
Tiede|S|Millä nähdään hyvin pieniä asioita?|Mikroskoopilla;Kiikarilla;Kaukoputkella;Peilillä||V|Kuka sai ensimmäisenä naisena Nobel-palkinnon?|Marie Curie;Rosalind Franklin;Ada Lovelace;Lise Meitner
Sähkö|S|Mikä on vaarallista sähkölaitteen kanssa?|Märät kädet;Kumisaappaat;Kuivat kädet;Muovihanskat||V|Mitä mitataan volteilla?|Jännitettä;Virtaa;Tehoa;Vastusta
Vesi ja jää|S|Missä lämpötilassa vesi jäätyy?|Nollassa asteessa;Kymmenessä asteessa;Sadassa asteessa;Viidessä asteessa||V|Missä lämpötilassa vesi on tiheimmillään?|+4 asteessa;0 asteessa;−4 asteessa;+10 asteessa
Metallit|S|Mihin magneetti tarttuu?|Rautaan;Kultaan;Alumiiniin;Kupariin||V|Mikä metalli on nestettä huoneenlämmössä?|Elohopea;Lyijy;Tina;Gallium
Silmät|P|Kuka näkee pimeässä parhaiten?|Kissa;Ihminen;Kana;Lehmä|cat;baby-face;chicken;cow|V|Mikä silmän osa on värillinen?|Iiris;Pupilli;Verkkokalvo;Mykiö
Nukkuminen|P|Kuka nukkuu päivällä ja valvoo yöllä?|Pöllö;Kana;Lehmä;Orava|owl;chicken;cow;squirrel|V|Mikä hormoni säätelee unirytmiä?|Melatoniini;Insuliini;Adrenaliini;Kortisoli
Korut|S|Minkä värinen safiiri yleensä on?|Sininen;Punainen;Vihreä;Violetti|#2f6fd0;#e2483d;#43a860;#8e44ad|V|Mistä aineesta timantti on?|Hiilestä;Kvartsista;Lasista;Graniitista
Häät|P|Minkä värinen morsiuspuku useimmiten on?|Valkoinen;Punainen;Sininen;Keltainen|#f7f3ea;#e2483d;#2f6fd0;#f2c230|I|Mitkä häät vietetään 60 avioliittovuoden jälkeen?|Timanttihäät;Kultahäät;Rautahäät;Platinahäät
Kengät|P|Mikä kenkä on hyvä sateella?|Kumisaapas;Tohveli;Sandaali;Tanssikenkä||I|Mistä virsut tehtiin?|Tuohesta;Nahasta;Kumista;Huovasta
Hatut|P|Kenellä on työssä korkea valkoinen hattu?|Kokilla;Palomiehellä;Poliisilla;Lentäjällä||I|Kuka näytteli Pekka Puupäätä?|Esa Pakarinen;Masa Niemi;Reino Helismaa;Tapio Rautavaara
Merkkipäivät|P|Missä kuussa on äitienpäivä?|Toukokuussa;Joulukuussa;Heinäkuussa;Lokakuussa||I|Minä vuonna isänpäivästä tuli Suomessa virallinen liputuspäivä?|1987;1957;1937;2007
Ystävänpäivä|P|Minkä muotoinen ystävänpäivän kortti usein on?|Sydämen;Tähden;Kuun;Pallon||V|Kenen pyhimyksen päivästä ystävänpäivä on peräisin?|Pyhän Valentinuksen;Pyhän Nikolauksen;Pyhän Patrickin;Pyhän Henrikin
Laskiainen|P|Mitä laskiaisena tehdään?|Lasketaan mäkeä;Uidaan järvessä;Poimitaan marjoja;Haravoidaan||I|Mitä laskiaismäessä huudettiin?|Pitkiä pellavia;Suuria silakoita;Makeita marjoja;Lihavia lampaita
Runebergin päivä|S|Mitä Runebergintortun päällä on?|Hilloa ja sokerikuorrutetta;Kermavaahtoa;Suklaata;Mansikoita||I|Mikä laulu on Runebergin sanoittama?|Maamme;Finlandia;Suvivirsi;Karjalan kunnailla
Itsenäisyyspäivä|S|Montako kynttilää ikkunalla on tapana polttaa itsenäisyyspäivänä?|2;1;3;4||V|Montako kertaa Urho Kekkonen valittiin presidentiksi?|Neljä;Kaksi;Kolme;Viisi
Uusivuosi|P|Mitä taivaalla näkyy uudenvuoden yönä?|Ilotulitteita;Revontulia;Tähdenlentoja;Kuumailmapalloja||I|Mitä rosoinen uudenvuodentina perinteisesti ennustaa?|Rahaa;Matkaa;Muuttoa;Riitaa
Junat|P|Missä juna ottaa matkustajat kyytiin?|Asemalla;Satamassa;Lentokentällä;Taksitolpalla||I|Minkä kaupunkien välille Suomen ensimmäinen rautatie avattiin 1862?|Helsingin ja Hämeenlinnan;Turun ja Tampereen;Helsingin ja Pietarin;Oulun ja Kemin
Polkupyörät|P|Montako pyörää on kolmipyöräisessä?|3;2;4;1||I|Mikä on tuttu suomalainen polkupyörämerkki?|Tunturi;Rosenlew;Upo;Strömberg
Kodinkoneet|P|Missä ruoka pysyy kylmänä?|Jääkaapissa;Uunissa;Pesukoneessa;Mikrossa||I|Mitä mankelilla tehtiin?|Silitettiin liinavaatteita;Pestiin pyykkiä;Kuivattiin pyykkiä;Ommeltiin
Nokia|S|Mitä puhelin tarvitsee, kun akku on tyhjä?|Laturin;Uuden SIM-kortin;Kuulokkeet;Suojakuoren||V|Mistä Nokia tunnettiin jo ennen puhelimia?|Kumisaappaista;Huonekaluista;Kelloista;Leluista
90-luku|S|Mitä kasettisoittimella tehtiin?|Kuunneltiin musiikkia;Katsottiin elokuvia;Pelattiin pelejä;Otettiin valokuvia||V|Mikä oli Nokian ensimmäinen GSM-puhelin vuonna 1992?|Nokia 1011;Nokia 3310;Nokia 2110;Nokia 6110
Rumpalit|S|Montako rumpukapulaa rumpalilla on yleensä käsissään?|2;1;3;4||I|Kuka oli Beatlesin rumpali?|Ringo Starr;Paul McCartney;John Lennon;George Harrison
*Joulukuusi|P|Mitä kuusen alle laitetaan jouluaattona?|Lahjat;Kengät;Lumiukko;Ruoka||V|Missä maassa joulukuusen koristelu sai alkunsa?|Saksassa;Suomessa;Italiassa;Yhdysvalloissa
*Joulukukat|P|Minkä värinen joulutähti-kukka useimmiten on?|Punainen;Sininen;Keltainen;Oranssi|#e2483d;#2f6fd0;#f2c230;#f08a24|I|Mikä voimakkaasti tuoksuva kukka kuuluu jouluun?|Hyasintti;Tulppaani;Amaryllis;Kielo
*Tontut|P|Minkä värinen lakki tontulla yleensä on?|Punainen;Musta;Sininen;Keltainen|#e2483d;#1c1c22;#2f6fd0;#f2c230|I|Mikä laulu alkaa sanoilla: Soihdut sammuu?|Tonttujen jouluyö;Joulumaa;Petteri Punakuono;Varpunen jouluaamuna
*Petteri Punakuono|P|Mikä Petterissä loistaa kirkkaasti?|Nenä;Silmät;Sarvet;Kello||V|Monesko poro Petteri on Joulupukin valjakossa?|Yhdeksäs;Kuudes;Kolmas;Kahdestoista
*Joululeivonnaiset|P|Minkä muotoinen joulutorttu yleensä on?|Tähti;Ympyrä;Neliö;Sydän||I|Mitä hilloa joulutortun keskellä perinteisesti on?|Luumuhilloa;Mustikkahilloa;Mansikkahilloa;Omenahilloa
Pingviinit|P|Mitä pingviini syö?|Kalaa;Heinää;Banaaneja;Pähkinöitä||V|Mikä on suurin pingviinilaji?|Keisaripingviini;Kuningaspingviini;Adeliepingviini;Pikkupingviini
Kengurut|P|Miten kenguru liikkuu nopeasti?|Hyppimällä;Juoksemalla neljällä jalalla;Kiipeämällä;Laukkaamalla||V|Mikä on kengurunpoikasen nimi englanniksi?|Joey;Cub;Kit;Calf
Pandat|P|Minkä värinen panda on?|Mustavalkoinen;Ruskea;Harmaa;Valkoinen||V|Kuinka suuri osa jättiläispandan ruoasta on bambua?|Lähes kaikki;Puolet;Neljännes;Tuskin mitään
Sudet|S|Kuka sadussa söi Punahilkan isoäidin?|Susi;Karhu;Kettu;Peikko||I|Mikä on suden vanha suomalainen nimi?|Hukka;Otso;Repo;Mesikämmen
Ketut|P|Minkä värinen kettu useimmiten on?|Oranssi;Harmaa;Musta;Valkoinen|#f08a24;#9a9a9a;#1c1c22;#f7f3ea|V|Kuka kirjoitti Pikku prinssin, jossa kettu haluaa tulla kesytetyksi?|Antoine de Saint-Exupéry;Jules Verne;Victor Hugo;Albert Camus
Siilit|P|Mitä siili syö?|Ötököitä;Heinää;Kalaa;Pähkinöitä||I|Mitä siilille ennen tarjottiin kupista, vaikka se on sille huonoa?|Maitoa;Teetä;Kahvia;Mehua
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
Jyrsijät|P|Mikä näistä on jyrsijä?|Orava;Siili;Kissa;Jänis||V|Mikä on maailman suurin jyrsijä?|Kapybara;Majava;Piikkisika;Rotta
Dinot|S|Mikä dinosaurus tunnetaan pitkästä kaulastaan?|Brontosaurus;T. rex;Triceratops;Stegosaurus||V|Kuka ohjasi Jurassic Parkin?|Steven Spielberg;James Cameron;George Lucas;Ridley Scott
Fossiilit|S|Mitä fossiilista voi päätellä?|Millainen eläin eli kauan sitten;Huomisen sään;Kellonajan;Kiven painon||V|Kuka kirjoitti teoksen Lajien synty?|Charles Darwin;Carl von Linné;Gregor Mendel;Alfred Wallace
Pilvet|P|Mikä pilvi tuo sadetta?|Tumma pilvi;Valkoinen pilvi;Pieni pilvi;Pörröinen pilvi||V|Mitä nopeasti laskeva ilmanpaine yleensä ennustaa?|Huonompaa säätä;Hellettä;Pakkasta;Tyyntä
Tuuli|S|Mitä tuulivoimala tuottaa?|Sähköä;Lämpöä;Vettä;Kaasua||V|Millä asteikolla tuulen voimakkuutta on perinteisesti kuvattu?|Beaufortin;Richterin;Celsiuksen;Kelvinin
Lämpötila|S|Millä mitataan lämpötilaa?|Lämpömittarilla;Vaa'alla;Ilmapuntarilla;Viivaimella||I|Mikä on Suomen kylmin mitattu lämpötila?|−51,5 astetta;−41,5 astetta;−61,5 astetta;−45 astetta
Kuu|S|Miksi Kuu loistaa?|Aurinko valaisee sen;Siellä on valoja;Se palaa;Tähdet valaisevat sen||V|Kuka oli toinen ihminen Kuun pinnalla?|Buzz Aldrin;Michael Collins;Pete Conrad;Jim Lovell
Aurinko|S|Mikä Aurinko on?|Tähti;Planeetta;Kuu;Komeetta||V|Kauanko Auringon valolla kestää tulla Maahan?|Noin 8 minuuttia;Noin 8 sekuntia;Noin 8 tuntia;Noin 8 päivää
Tähdet|S|Mikä tähti näyttää aina pohjoisen suunnan?|Pohjantähti;Iltatähti;Aamutähti;Joulutähti||V|Mikä iltatähdeksi kutsuttu kirkas valo oikeasti on?|Venus;Mars;Sirius;Jupiter
Maapallo|S|Kauanko Maalta kestää kiertää Aurinko?|Vuoden;Päivän;Viikon;Kuukauden||V|Mikä kaasu on ilmakehässä yleisin?|Typpi;Happi;Hiilidioksidi;Argon
Valtameret|S|Minkä makuista merivesi on?|Suolaista;Makeaa;Hapanta;Kitkerää||V|Mikä on maailman suurin valtameri?|Tyynimeri;Atlantti;Intian valtameri;Pohjoinen jäämeri
Joet|S|Mikä joki virtaa Helsingin läpi?|Vantaanjoki;Aurajoki;Kemijoki;Vuoksi||V|Mikä joki virtaa Lontoon halki?|Thames;Seine;Tonava;Rein
Ranska|S|Miten ranskalaiset tervehtivät?|Bonjour;Hola;Hello;Ciao||V|Mikä joki virtaa Pariisin halki?|Seine;Loire;Rein;Rhône
Lontoo|S|Kuka asuu Buckinghamin palatsissa?|Britannian kuningas;Ruotsin kuningas;Paavi;Norjan kuningas||V|Mikä on Lontoon kuuluisan kellotornin suuren kellon nimi?|Big Ben;Tower Bell;London Eye;Westminster
Saksa|S|Mikä ruoka tunnetaan Saksasta?|Makkarat ja hapankaali;Sushi;Tacot;Paella||V|Minä vuonna Berliinin muuri murtui?|1989;1979;1991;1985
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
Puurot|P|Mistä kaurapuuro keitetään?|Kaurahiutaleista;Riisistä;Mannasuurimoista;Ohrasta||V|Mikä puuro vatkataan mannasuurimoista ja puolukoista?|Vispipuuro;Riisipuuro;Kauraputro;Ohrapuuro
Mansikat|P|Minkä värinen kypsä mansikka on?|Punainen;Sininen;Valkoinen;Musta|#e2483d;#2f6fd0;#f7f3ea;#1c1c22|I|Mitä marjaa poimitaan syksyllä soilta, usein vasta pakkasen jälkeen?|Karpaloa;Mustaherukkaa;Vadelmaa;Karviaista
Sitrushedelmät|S|Mikä pieni oranssi hedelmä kuuluu jouluun?|Mandariini;Persikka;Aprikoosi;Kumkvatti||V|Missä maassa kasvatetaan eniten appelsiineja?|Brasiliassa;Espanjassa;Italiassa;Kreikassa
Kaalit|S|Mikä vihannes näyttää pieneltä puulta?|Parsakaali;Kurkku;Tomaatti;Peruna||I|Mistä kaalista hapankaali perinteisesti tehdään?|Valkokaalista;Kukkakaalista;Ruusukaalista;Lehtikaalista
Juustot|S|Missä juustossa on isoja reikiä?|Emmentalissa;Fetassa;Mozzarellassa;Briessä||V|Mistä maasta parmesaani on kotoisin?|Italiasta;Ranskasta;Kreikasta;Sveitsistä
Suklaa|P|Mistä suklaa tehdään?|Kaakaopavuista;Kahvipavuista;Pähkinöistä;Sokerijuurikkaasta||V|Minä vuonna Fazerin Sininen tuli kauppoihin?|1922;1952;1902;1972
Kahvi|S|Mistä kahvi keitetään?|Kahvipavuista;Kaakaopavuista;Teelehdistä;Vaniljatangoista||V|Mikä maa tuottaa eniten kahvia?|Brasilia;Kolumbia;Etiopia;Vietnam
Tee|P|Mikä juoma tehdään kuivatuista lehdistä?|Tee;Mehu;Maito;Limsa||V|Mistä maasta vihreä matcha-tee tunnetaan?|Japanista;Intiasta;Kiinasta;Sri Lankasta
Ravintolat|P|Kuka tuo ruoan pöytään ravintolassa?|Tarjoilija;Lentäjä;Postinkantaja;Kapteeni||V|Mikä opas jakaa ravintoloille kuuluisia tähtiä?|Michelin;Nobel;Oscar;Grammy
Leipurit|S|Milloin leipuri leipoo usein?|Aikaisin aamulla;Keskellä iltapäivää;Vain sunnuntaisin;Ei koskaan||I|Mihin taikinatiinua käytettiin?|Leipätaikinan hapattamiseen;Pyykinpesuun;Kalojen säilytykseen;Kukkien kasvatukseen
Kokkaus|S|Missä pannukakku paistetaan?|Uunissa;Mikrossa;Leivänpaahtimessa;Grillissä||V|Mitä ruokaohjeen al dente tarkoittaa?|Että pastaan jää purutuntumaa;Että ruoka on ylikypsää;Että ruoka on raakaa;Että ruoka uppopaistetaan
Juhlat|P|Mitä synttäreillä usein lauletaan?|Paljon onnea vaan;Maamme;Joulupuu on rakennettu;Suvivirsi||V|Minkä ikäisenä Suomessa saa äänestää kuntavaaleissa?|18;16;20;17
Penaali|P|Millä lyijykynän jälki pyyhitään pois?|Pyyhekumilla;Teroittimella;Viivaimella;Liimalla||I|Montako luokkaa kansakoulussa yleensä käytiin?|Kuusi;Yhdeksän;Kolme;Kaksitoista
Laskut|S|Paljonko on 6 kertaa 3?|18;15;21;12||V|Mikä on seuraava alkuluku seitsemän jälkeen?|11;9;8;13
Kuviot|P|Montako kulmaa on neliöllä?|4;3;5;6||V|Montako astetta on kolmion kulmien summa?|180;90;360;270
Vuosituhannet|S|Montako sekuntia on minuutissa?|60;100;30;10||V|Minä vuonna kolmas vuosituhat virallisesti alkoi?|2001;2000;1999;2010
Kalenteri|S|Mikä päivä tulee maanantain jälkeen?|Tiistai;Sunnuntai;Keskiviikko;Torstai||V|Mikä näistä vuosista ei ollut karkausvuosi?|1900;2000;2024;1996
Nimipäivät|S|Mitä nimipäivänä juhlitaan?|Omaa nimeä;Syntymää;Koulun alkua;Kesän tuloa||I|Kenen mukaan juhannus on saanut nimensä?|Johannes Kastajan;Pyhän Henrikin;Mikkelin;Pyhän Annan
Kirjoittaminen|S|Mitä kirjeen loppuun kirjoitetaan usein?|Terveisin;Tervetuloa;Aloitetaan;Hyvää huomenta||V|Mikä on suomen kielen yleisin kirjain?|A;E;I;N
Aakkoset|P|Mikä kirjain on aakkosten ensimmäinen?|A;Ö;M;K||V|Montako kirjainta suomen aakkosissa on?|29;26;28;31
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
Arvoitukset|P|Mikä menee ylös, mutta ei koskaan alas?|Ikä;Pallo;Hissi;Aurinko||V|Mitä enemmän otat, sitä enemmän jätät jälkeesi. Mitä?|Askeleita;Kakkuja;Rahaa;Valokuvia
Sanaleikit|S|Mikä sana on sama takaperin luettuna?|Saippuakauppias;Kissa;Talo;Auto||V|Miksi kutsutaan sanaa, joka tarkoittaa samaa kuin toinen sana?|Synonyymi;Antonyymi;Homonyymi;Palindromi
Englannin sanat|S|Mikä on koira englanniksi?|Dog;Cat;Duck;Frog||V|Mitä englannin pineapple tarkoittaa?|Ananasta;Männynkäpyä;Omenaa;Päärynää
Ruotsin sanat|S|Mikä on kiitos ruotsiksi?|Tack;Hej;Ja;Snälla||I|Mitä ruotsin rolig tarkoittaa?|Hauska;Rauhallinen;Pyöreä;Rullaava
Saksan sanat|S|Mikä luku on saksaksi eins?|1;2;3;10||V|Mitä saksan Gift tarkoittaa?|Myrkkyä;Lahjaa;Kultaa;Juhlaa
Japanin sanat|S|Mikä ruoka on kotoisin Japanista?|Sushi;Pizza;Karjalanpiirakka;Hodari||V|Mitä japanin arigatō tarkoittaa?|Kiitos;Hei;Anteeksi;Hyvää yötä
Merenkulku|S|Mitä majakka näyttää laivoille?|Valoa;Lippuja;Karttoja;Numeroita||V|Mitä merimiesten sana styyrpuuri tarkoittaa?|Oikeaa puolta;Vasenta puolta;Peräpäätä;Keulaa
Lentokoneet|P|Kuka ohjaa lentokonetta?|Lentäjä;Lentoemäntä;Matkustaja;Lennonjohtaja||V|Minä vuonna Finnairin edeltäjä Aero Oy perustettiin?|1923;1953;1983;1903
Raitiovaunut|S|Mikä ratikka on?|Raitiovaunu;Polkupyörä;Laiva;Lentokone||V|Mikä kaupunki sai raitiotien vuonna 2021?|Tampere;Turku;Oulu;Espoo
Liikennesäännöt|S|Minkä värinen liikennevalo tarkoittaa, että pitää odottaa?|Punainen;Vihreä;Sininen;Valkoinen|#e2483d;#43a860;#2f6fd0;#f7f3ea|V|Mikä on moottoritien suurin sallittu nopeus Suomessa kesällä?|120 km/h;100 km/h;130 km/h;110 km/h
Ajokortti|S|Minkä ikäisenä Suomessa saa ajaa mopolla?|15;12;18;10||V|Minkä ikäisenä B-ajokortin voi saada poikkeusluvalla?|17;16;15;14
Linja-autot|P|Mitä bussissa painetaan, kun haluaa jäädä pois?|Pysähdysnappia;Torvea;Ovea;Kelloa||I|Mikä oli linja-auton työntekijä, joka myi liput matkustajille?|Rahastaja;Lukkari;Renki;Talonmies
Polttoaine|S|Mistä sähköauto ladataan?|Latauspistokkeesta;Bensapumpusta;Vesiletkusta;Kaasupullosta||V|Kenen mukaan dieselmoottori on nimetty?|Rudolf Dieselin;Karl Benzin;Gottlieb Daimlerin;Henry Fordin
Talot|P|Mikä on lumesta tehty talo?|Iglu;Mökki;Linna;Teltta|igloo;wood-cabin;castle;camping-tent|V|Mikä on maailman korkein rakennus?|Burj Khalifa;Empire State Building;Eiffel-torni;Shanghai Tower
Sillat|S|Mikä silta nostetaan auki laivojen tieltä?|Läppäsilta;Riippusilta;Kaarisilta;Holvisilta||V|Minkä värinen Golden Gate -silta on?|Punaoranssi;Valkoinen;Harmaa;Sininen
Kirkonkellot|S|Missä kirkonkellot ovat?|Kellotapulissa;Kellarissa;Alttarilla;Sakastissa||V|Minä vuonna Notre-Damen katedraali paloi?|2019;2009;2015;2021
Museot|S|Missä museossa voi nähdä dinosauruksen luurangon?|Luonnontieteellisessä museossa;Taidemuseossa;Automuseossa;Postimuseossa||V|Missä museossa Mona Lisa on?|Louvressa;Ermitaasissa;Pradossa;British Museumissa
Maalarit|S|Mihin taiteilija sekoittaa värit?|Palettiin;Ämpäriin;Kuppiin;Kehykseen||V|Kuka maalasi Huudon?|Edvard Munch;Vincent van Gogh;Salvador Dalí;Gustav Klimt
Suomalainen taide|S|Mikä Ateneum on?|Taidemuseo;Uimahalli;Kirjasto;Eläintarha||I|Kuka maalasi Haavoittuneen enkelin?|Hugo Simberg;Akseli Gallen-Kallela;Albert Edelfelt;Helene Schjerfbeck
Sampo|S|Mikä Sampo on Kalevalassa?|Taikamylly;Laiva;Hevonen;Miekka||I|Kuka maalasi Sammon puolustuksen?|Akseli Gallen-Kallela;Hugo Simberg;Pekka Halonen;Eero Järnefelt
Valokuvat|S|Mitä kameran salama tekee?|Valaisee kuvattavan;Kuivaa kuvan;Soittaa äänen;Mittaa lämmön||V|Millä nimellä tunnetaan kamera, josta kuva tulee heti paperilla ulos?|Polaroid;Walkman;Gramofoni;Super 8
Oscarit|S|Mikä palkinto annetaan parhaille elokuville?|Oscar;Nobel;Finlandia;Pulitzer||V|Kenen elokuva Mies vailla menneisyyttä oli Oscar-ehdokkaana?|Aki Kaurismäen;Renny Harlinin;Aku Louhimiehen;Klaus Härön
Teatteri|S|Mikä esirippu on?|Verho näyttämön edessä;Lavan valo;Lipunmyyntikoju;Puvustamo||I|Kuka kirjoitti näytelmän Nummisuutarit?|Aleksis Kivi;Minna Canth;Maria Jotuni;Juhani Aho
Sirkus|P|Kuka sirkuksessa naurattaa ihmisiä?|Klovni;Leijona;Lipunmyyjä;Hevonen||V|Mikä on sirkuksen pyöreä esiintymisareena?|Maneesi;Telttakatto;Lippukassa;Eläintalli
Taikurit|S|Minkä eläimen taikuri vetää usein hatusta?|Kanin;Hiiren;Kissan;Koiran||I|Kuka oli kuuluisa kahleista vapautuva taikuri?|Harry Houdini;David Copperfield;Merlin;Robert-Houdin
Rantavaatteet|S|Mitä iholle laitetaan auringolta suojaksi?|Aurinkorasvaa;Kosteusvoidetta;Hammastahnaa;Hiustenhoitoainetta||V|Minkä kaupungin mukaan denim-kangas on nimetty?|Nîmesin;Genovan;Dublinin;Denverin
Materiaalit|S|Mistä lasi tehdään?|Hiekasta;Jäästä;Muovista;Suolasta||V|Mikä eläin tuottaa silkkiä?|Silkkiperhosen toukka;Hämähäkki;Lammas;Kameli
Metsätyöt|S|Mikä kone kaataa ja karsii puita metsässä?|Harvesteri;Kaivinkone;Puskutraktori;Leikkuupuimuri||I|Millä tukkilainen ohjasi tukkeja vedessä?|Keksillä;Kangella;Kuokalla;Kirveellä
Mökkeily|P|Mitä mökillä tehdään usein kesällä?|Uidaan ja saunotaan;Hiihdetään;Lasketaan pulkalla;Luistellaan||V|Montako kesämökkiä Suomessa suunnilleen on?|Puoli miljoonaa;50 000;5 miljoonaa;5 000
Saunakulttuuri|S|Mitä kesällä tehdään usein saunan jälkeen?|Uidaan järvessä;Lasketaan mäkeä;Hiihdetään;Luistellaan||V|Minä vuonna suomalainen sauna pääsi Unescon kulttuuriperintöluetteloon?|2020;2010;2000;2015
Kesäpäivät|P|Mitä syödään kesällä viilentäväksi herkuksi?|Jäätelöä;Kuumaa keittoa;Glögiä;Puuroa||V|Kuinka pitkään yötön yö kestää Utsjoella?|Yli kaksi kuukautta;Viikon;Kaksi päivää;Puoli vuotta
Syksy|S|Miksi lehdet putoavat syksyllä?|Puut valmistautuvat talveen;Linnut syövät ne;Ne sulavat;Tuuli on liian kova||V|Mitkä aineet antavat syksyn lehdille keltaisen värin?|Karotenoidit;Lehtivihreä;Hemoglobiini;Melaniini
Kevät|S|Mikä keltainen kukka nousee keväällä ensimmäisten joukossa?|Leskenlehti;Voikukka;Kielo;Päivänkakkara||I|Missä kuussa on kevätpäiväntasaus?|Maaliskuussa;Huhtikuussa;Toukokuussa;Helmikuussa
Talviurheilu|P|Mikä talviurheilulaji tehdään jäällä?|Luistelu;Hiihto;Mäkihyppy;Laskettelu||V|Missä kaupungissa pidettiin talviolympialaiset 1952?|Oslossa;Helsingissä;Tukholmassa;Lahdessa
Lumiukot|P|Mikä lumiukolle laitetaan usein nenäksi?|Porkkana;Banaani;Peruna;Lusikka|carrot;banana;potato;spoon|V|Kuka kirjoitti sadun Lumikuningatar?|H. C. Andersen;Grimmin veljekset;Charles Perrault;Astrid Lindgren
Pakkanen|S|Mikä paleltuu pakkasella helpoimmin?|Nenä ja korvat;Vatsa;Selkä;Polvet||V|Mikä on pakkasen ja tuulen yhteisvaikutuksen nimi?|Tuulen hyytävyys;Pakkaskerroin;Kylmäindeksi;Viima-aste
Leijonat|S|Mikä on Suomen jääkiekkomaajoukkueen lempinimi?|Leijonat;Karhut;Sudet;Ilvekset||V|Minä vuonna Suomen miehet voittivat jääkiekon ensimmäisen olympiakultansa?|2022;2014;2006;1998
Huuhkajat|S|Mikä on miesten jalkapallomaajoukkueen lempinimi?|Huuhkajat;Leijonat;Pöllöt;Kotkat||V|Minä vuonna Suomen miehet pelasivat ensimmäistä kertaa jalkapallon EM-kisoissa?|2021;2016;2008;1996
Kimi|S|Mitä varikolla tehdään formulakisan aikana?|Vaihdetaan renkaat;Tankataan aina täyteen;Pestään auto;Vaihdetaan kuljettaja||V|Minä vuonna Kimi Räikkönen voitti F1-maailmanmestaruuden?|2007;2003;2012;1999
Hiihtolajit|S|Kumpi on vanhempi hiihtotapa?|Perinteinen;Vapaa||V|Kuka voitti miesten 15 km perinteisen hiihdon olympiakultaa 2022?|Iivo Niskanen;Ristomatti Hakola;Joni Mäki;Perttu Hyvärinen
Nyrkkeily|S|Missä nyrkkeillään?|Kehässä;Kaukalossa;Altaassa;Radalla||I|Kuka sanoi: Leijailen kuin perhonen, pistän kuin mehiläinen?|Muhammad Ali;Mike Tyson;George Foreman;Joe Frazier
Tennis|S|Minkä värinen tennispallo yleensä on?|Keltainen;Valkoinen;Punainen;Sininen|#f2c230;#f7f3ea;#e2483d;#2f6fd0|V|Mikä on maailman vanhin tennisturnaus?|Wimbledon;US Open;Roland Garros;Australian Open
Golf|S|Mihin golfpallo pitää saada?|Reikään;Verkkoon;Koriin;Taskuun||V|Miksi golfissa kutsutaan yhden lyönnin alle parin tulosta?|Birdie;Eagle;Bogey;Albatross
Kuntoilu|S|Missä liikkeessä vedetään itsensä tangolle?|Leuanveto;Kyykky;Vatsarutistus;Punnerrus||V|Montako askelta päivässä suositellaan usein terveyden vuoksi?|10 000;1 000;50 000;500
Ratsastus|S|Mikä laitetaan hevosen selkään ratsastusta varten?|Satula;Loimi;Riimu;Kuolaimet||V|Missä ratsastuksen olympialajissa hevonen tekee tarkkoja liikesarjoja?|Kouluratsastuksessa;Esteratsastuksessa;Kenttäratsastuksessa;Raviurheilussa
Ravit|S|Mitä ravihevonen vetää perässään?|Sulkyä;Rekeä;Vaunuja;Auraa||I|Mitä ravikielessä tarkoittaa laukka?|Askellajin rikkomista;Voittoa;Lähtöä;Maalia
Purjehdus|S|Mikä vie purjevenettä eteenpäin?|Tuuli;Moottori;Airot;Virta||V|Mikä kuuluisa purjehduskilpailu kantaa pokaalin nimeä?|America's Cup;Stanley Cup;Davis Cup;Ryder Cup
Kylpylät|P|Missä kylpylässä on lämpimintä?|Saunassa;Uima-altaassa;Suihkussa;Kahvilassa||V|Missä kaupungissa Flamingo-kylpylä on?|Vantaalla;Turussa;Tampereella;Oulussa
Piilosta|P|Mitä etsijä huutaa piilosilla laskettuaan?|Valmis tai en, täältä tullaan;Hyvää yötä;Kaikki kotiin;Seis||I|Mitä kirkonrotassa tehdään?|Piiloudutaan ja juostaan pesälle;Hypitään narua;Heitetään palloa;Lauletaan piirissä
Pehmolelut|P|Mistä nalle on tehty?|Kankaasta ja täytteestä;Puusta;Muovista;Metallista||V|Kenen mukaan teddykarhu sai nimensä?|Yhdysvaltain presidentin;Englannin kuninkaan;Kirjailijan;Lelutehtailijan
Robotit|S|Mikä robotti siivoaa lattioita?|Robotti-imuri;Robottiruohonleikkuri;Tehdasrobotti;Leikkirobotti||V|Mistä kielestä sana robotti on peräisin?|Tšekistä;Venäjästä;Japanista;Englannista
Keksijät|S|Kuka tunnetaan hehkulampun kehittäjänä?|Thomas Edison;Albert Einstein;Isaac Newton;Leonardo da Vinci||V|Kuka kehitti World Wide Webin?|Tim Berners-Lee;Bill Gates;Steve Jobs;Linus Torvalds
Internet|S|Mikä näistä on nettiselain?|Chrome;Excel;WhatsApp;Minecraft||V|Mitä tarkoittaa USB-lyhenteen U?|Universal;United;Ultra;User
Kännykät|S|Mitä puhelimella ei voi tehdä?|Lämmittää ruokaa;Ottaa kuvia;Soittaa;Kuunnella musiikkia||V|Minä vuonna Applen ensimmäinen iPhone esiteltiin?|2007;2001;2010;1998
Tv-ohjelmat|S|Missä ohjelmassa kerrotaan huomisen sää?|Uutisissa;Piirretyissä;Mainoksissa;Elokuvissa||I|Mikä oli Suomen ensimmäinen televisiokanava vuonna 1957?|Tesvisio;MTV3;Yle TV2;Nelonen
Radio|S|Mikä on Ylen nuorille suunnattu radiokanava?|YleX;Yle Puhe;Radio Suomi;Yle Klassinen||I|Minä vuonna Yleisradio aloitti?|1926;1946;1906;1966
Sanomalehdet|S|Mihin aikaan sanomalehti yleensä jaetaan?|Aamuyöllä;Iltapäivällä;Illalla;Keskipäivällä||V|Minä vuonna Päivälehti sai nimen Helsingin Sanomat?|1904;1924;1884;1944
Kolikot|S|Montako senttiä on yhdessä eurossa?|100;10;50;1000||V|Mihin asti markoilla sai maksaa kaupassa?|Helmikuun 2002 loppuun;Vuoden 2001 loppuun;Kesään 2002;Vuoden 2003 loppuun
Pankki|S|Paljonko on 50 euroa ja 20 euroa yhteensä?|70 euroa;60 euroa;80 euroa;75 euroa||V|Mitä korkoa korolle tarkoittaa?|Korkoa maksetaan myös aiemmille koroille;Korko kaksinkertaistuu;Laina maksetaan heti;Korkoa ei makseta
Kaupat|P|Mistä kaupasta ostetaan tuoretta leipää?|Leipomosta;Apteekista;Kukkakaupasta;Kenkäkaupasta||I|Mitä maitokaupasta haettiin omaan kannuun?|Maitoa irtotavarana;Kahvia;Jauhoja;Siirappia
Torit|S|Mitä torilta ostetaan kesällä?|Mansikoita ja herneitä;Joulukuusia;Suksia;Pipareita||V|Mikä vanha halli on Helsingin Kauppatorin laidalla?|Vanha kauppahalli;Hakaniemen halli;Kaapelitehdas;Kampin keskus
Työt|S|Kuka hoitaa sairaita eläimiä?|Eläinlääkäri;Lääkäri;Hammaslääkäri;Sairaanhoitaja||V|Mitä sommelier tekee?|Suosittelee viinejä;Leipoo kakkuja;Korjaa autoja;Opettaa uintia
Lääkärit|P|Mitä lääkäri katsoo pienellä lampulla?|Korvia ja kurkkua;Varpaita;Hiuksia;Kynsiä||V|Kuka löysi penisilliinin?|Alexander Fleming;Louis Pasteur;Marie Curie;Robert Koch
Sairaalat|S|Mikä auto vie sairaan sairaalaan?|Ambulanssi;Taksi;Paloauto;Poliisiauto||V|Kuka perusti Punaisen Ristin?|Henri Dunant;Florence Nightingale;Alfred Nobel;Louis Pasteur
Kuninkaat|S|Mikä Suomen naapurimaa on kuningaskunta?|Ruotsi;Viro;Venäjä;Latvia||V|Kuka on Ruotsin kuningas?|Kaarle XVI Kustaa;Kustaa V;Kaarle XII;Olavi V
Itsenäisyys|S|Minkä ikäinen Suomi täytti vuonna 2017?|100;50;200;75||I|Kuka johti senaattia, joka antoi itsenäisyysjulistuksen 1917?|P. E. Svinhufvud;K. J. Ståhlberg;C. G. E. Mannerheim;J. K. Paasikivi
Talvisota|S|Minkä värinen vaate auttaa piiloutumaan lumeen?|Valkoinen;Punainen;Musta;Oranssi||I|Mikä rauhansopimus päätti talvisodan?|Moskovan rauha;Tarton rauha;Pariisin rauha;Turun rauha
Raketit|P|Mistä raketti lähtee avaruuteen?|Laukaisualustalta;Lentokentältä;Satamasta;Rautatieasemalta||V|Mikä on Euroopan avaruusjärjestön lyhenne?|ESA;NASA;EAS;EUA
Kemia|S|Mitä vedelle tapahtuu, kun se kiehuu?|Se muuttuu höyryksi;Se jäätyy;Se muuttuu suolaksi;Se värjäytyy||V|Mikä on kullan kemiallinen merkki?|Au;Ag;Go;Kl
Fysiikka|S|Kumpi putoaa ilmassa nopeammin, höyhen vai kivi?|Kivi;Höyhen;Yhtä nopeasti||V|Mikä on putoamiskiihtyvyys maan pinnalla suunnilleen?|9,8 m/s²;1 m/s²;98 m/s²;0,5 m/s²
Kasvit|S|Mitä kasvit tuottavat ilmaan?|Happea;Hiilidioksidia;Typpeä;Savua||V|Mikä on kasvien yhteyttämisen tieteellinen nimi?|Fotosynteesi;Osmoosi;Mitoosi;Fermentaatio
Luut|S|Mikä suojaa aivoja?|Kallo;Polvi;Kylkiluut;Selkäranka||V|Mikä on ihmisen pisin luu?|Reisiluu;Sääriluu;Olkaluu;Solisluu
Aistit|P|Millä kissa tunnustelee pimeässä?|Viiksillä;Hännällä;Tassuilla;Korvilla||V|Mikä elin vastaa tasapainosta?|Sisäkorva;Silmä;Iho;Kieli
Vitamiinit|S|Mistä saa paljon C-vitamiinia?|Appelsiineista;Leivästä;Riisistä;Juustosta||V|Minkä vitamiinin puute aiheutti merimiehille keripukkia?|C-vitamiinin;A-vitamiinin;D-vitamiinin;K-vitamiinin
Ensiapu|S|Mitä tehdään, jos sormi palaa kuumassa?|Laitetaan kylmän veden alle;Puhalletaan tuleen;Laitetaan voita;Ei mitään||V|Mikä on aikuisen elvytyksen rytmi?|30 painallusta ja 2 puhallusta;15 painallusta ja 1 puhallus;10 ja 10;50 ja 5
Heijastimet|P|Missä heijastin kannattaa pitää?|Polven korkeudella;Hatun päällä;Repun sisällä;Taskussa||V|Kuinka kaukaa auton lähivaloissa heijastimen näkee?|Noin 125 metrin päästä;Noin 10 metrin päästä;Noin kilometrin päästä;Noin 30 metrin päästä
Kodit|P|Missä huoneessa on liesi?|Keittiössä;Olohuoneessa;Makuuhuoneessa;Kylpyhuoneessa||I|Mikä porstua oli?|Eteinen;Ullakko;Kellari;Aitta
Huonekalut|P|Missä istuu monta ihmistä vierekkäin?|Sohvalla;Jakkaralla;Nojatuolissa;Keinutuolissa||V|Kuka perusti Ikean?|Ingvar Kamprad;Ingmar Bergman;Björn Borg;Benny Andersson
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
Kotityöt|P|Mitä pölynimuri imee?|Pölyä ja roskia;Vettä;Lumia;Tuulta||I|Mihin karstoja käytettiin?|Villan karstaamiseen;Leivän leikkaamiseen;Kalastukseen;Kirjoittamiseen
Tiskaus|S|Mitä tiskiaine tekee?|Irrottaa rasvaa;Värjää astiat;Jäähdyttää;Kuivattaa||V|Mikä aine tekee vedestä kovaa ja kalkkista?|Kalsium;Natrium;Kalium;Rauta
Arkeologia|S|Millä arkeologi kaivaa varovasti?|Pensselillä ja lastalla;Kaivinkoneella;Räjähteillä;Lapiolla nopeasti||V|Kenen faaraon hauta löydettiin aarteineen vuonna 1922?|Tutankhamonin;Ramses II:n;Kleopatran;Kheopsin
Koirien temput|P|Mitä koira tekee, kun se on iloinen?|Heiluttaa häntää;Murisee;Pörhistää karvansa;Piiloutuu||V|Mikä koira lensi avaruuteen vuonna 1957?|Laika;Belka;Strelka;Lassie
Leppäkertut|P|Montako pistettä seitsenpistepirkolla on?|7;3;10;12||V|Mitä leppäkertut syövät mielellään?|Kirvoja;Lehtiä;Hunajaa;Hyttysiä
Hyttyset|S|Milloin hyttysiä on eniten?|Kesäiltaisin;Talviaamuina;Syksyllä;Keväällä||V|Kumpi hyttynen pistää?|Naaras;Koiras
Pilkki|S|Mikä kala nappaa pilkkiin useimmin?|Ahven;Silakka;Lohi;Ankerias||I|Mikä on pilkkijän punamato?|Surviaissääsken toukka;Jauhomato;Kastemato;Perhosentoukka
Veneily|S|Millä soutuvenettä liikutetaan?|Airoilla;Purjeilla;Potkurilla;Melalla||V|Mitä merellä tarkoittaa nopeusyksikkö solmu?|Meripeninkulmaa tunnissa;Kilometriä tunnissa;Metriä sekunnissa;Mailia minuutissa
Kirjeystävät|S|Mitä kirjekuoreen liimataan ennen postitusta?|Postimerkki;Leima;Tarra;Kuitti||I|Mikä oli sähkösanoman eli sähkeen tunnetuin piirre?|Lyhyet viestit, maksu sanoittain;Värikuvat;Tuoksuvat kirjeet;Äänitallenteet
Hymyt|P|Mikä saa useimmat nauramaan?|Kutittaminen;Nukkuminen;Syöminen;Lukeminen||V|Kuka piirsi keltaisen hymynaaman vuonna 1963?|Harvey Ball;Walt Disney;Andy Warhol;Charles Schulz
Valot|S|Mikä valo palaa autossa jarrutettaessa?|Punainen jarruvalo;Sininen vilkku;Vihreä merkkivalo;Keltainen kattovalo||V|Mitä mitataan luumeneina?|Valon määrää;Äänen voimakkuutta;Painoa;Lämpöä
Kastelu|P|Milloin huonekasvia kastellaan?|Kun multa on kuivaa;Joka tunti;Ei koskaan;Vain talvella||V|Kuinka suuri osa Maan pinnasta on veden peitossa?|Noin 71 %;Noin 50 %;Noin 30 %;Noin 90 %
Kaivot|S|Mikä kaivo on?|Maahan kaivettu vesireikä;Lampi;Joki;Uima-allas||I|Mikä oli kaivovintti?|Pitkä vipu kaivoveden nostamiseen;Kaivon kansi;Vesiputki;Kaivon kattila
Maitohampaat|P|Montako maitohammasta lapsella on?|20;10;32;50||V|Mikä on hampaan kovin aine?|Kiille;Hammasluu;Juurisementti;Ien
Peilit|S|Mikä peilikuvassa on toisin päin?|Oikea ja vasen;Ylä ja ala;Värit;Ei mikään||V|Mikä on Versaillesin linnan kuuluisa sali?|Peilisali;Kristallisali;Lasisali;Valosali
Tikkarit|P|Mikä karkki on musta?|Lakritsi;Mansikkakarkki;Sitruunakarkki;Valkosuklaa||V|Mikä suomalainen makeinen tunnetaan nimellä Pantteri?|Salmiakki;Suklaa;Purukumi;Karamelli
Pullat|S|Mikä mauste on tavallisessa pullataikinassa?|Kardemumma;Inkivääri;Kurkuma;Oregano||V|Mitä laskiaispullan täytteenä oli alun perin?|Mantelimassaa;Hilloa;Suklaata;Vaniljakreemiä
Munkit|P|Minkä muotoinen rinkelimunkki on?|Rengas;Neliö;Kolmio;Tähti||V|Mitä vappuna syödään munkkien lisäksi?|Tippaleipiä;Pipareita;Mämmiä;Runebergintorttuja
Kalaruoat|S|Mikä kala on punainen ja syödään usein sushissa?|Lohi;Hauki;Ahven;Kampela||I|Mistä kalasta lipeäkala perinteisesti tehdään?|Turskasta;Silakasta;Hauesta;Lohesta
Sienestys|S|Mikä sieni on keltainen ja herkullinen?|Kantarelli;Kärpässieni;Valkokärpässieni;Kangasrousku||V|Mikä tappavan myrkyllinen sieni muistuttaa herkkusieniä?|Valkokärpässieni;Kantarelli;Herkkutatti;Suppilovahvero
Retkiruoka|P|Mitä vaahtokarkille tapahtuu nuotiolla?|Se pehmenee ja ruskistuu;Se jäätyy;Se kutistuu kiveksi;Se muuttuu siniseksi||V|Mikä on nuotiolla tehty herkku vaahtokarkista, keksistä ja suklaasta?|S'mores;Brownie;Cookie;Muffinssi
Lumilinnat|S|Missä kaupungissa rakennetaan joka talvi lumilinna meren rannalle?|Kemissä;Turussa;Porissa;Lahdessa||V|Mikä maa tunnetaan Jäähotellistaan Jukkasjärvellä?|Ruotsi;Norja;Kanada;Islanti
*Joulupukin posti|P|Kuka auttaa Joulupukkia paketoinnissa?|Tontut;Peikot;Keijut;Menninkäiset||V|Mikä on Joulupukin postitoimisto Rovaniemellä?|Joulupukin Pääposti;Pohjoisnavan posti;Tonttuposti;Lapin posti
*Joulupuuro|P|Mitä joulupuuron joukosta voi löytyä?|Manteli;Rusina;Pähkinä;Kirsikka||I|Mitä mantelin löytäjälle perinteisesti luvataan?|Onnea tulevaan vuoteen;Rahaa;Uusi lahja heti;Lisää puuroa
*Joulun eläimet|P|Kuka vetää Joulupukin rekeä?|Porot;Hevoset;Koirat;Hirvet||V|Mikä oljista tehty eläin on vanha joulukoriste?|Olkipukki;Kultapossu;Riikinkukko;Hevonen
*Joulupöytä|S|Mikä joulupöydän ruoka on punainen?|Rosolli;Lanttulaatikko;Perunalaatikko;Riisipuuro||I|Mitä joulukinkun pintaan perinteisesti laitetaan?|Sinappia ja korppujauhoja;Hilloa;Kermaa;Suolaa
*Pikkujoulut|S|Milloin pikkujouluja vietetään?|Ennen joulua;Juhannuksena;Pääsiäisenä;Vappuna||V|Mistä kielestä sana glögi tulee?|Ruotsista;Saksasta;Venäjästä;Englannista
*Jouluyö|P|Mitä jouluyönä lauletaan kirkossa?|Joululauluja;Vappulauluja;Kesälauluja;Juhannuslauluja||V|Mistä maasta joululaulu Jouluyö, juhlayö on kotoisin?|Itävallasta;Ruotsista;Suomesta;Italiasta
Mursut|S|Mitä mursulla on suussa pitkänä?|Syöksyhampaat;Viikset;Sarvet;Piikit||V|Mihin mursu käyttää syöksyhampaitaan?|Jäälle nousemiseen;Pureskeluun;Uimiseen;Kalastukseen
Norpat|S|Mikä hylje asuu Saimaassa?|Saimaannorppa;Mursu;Merileijona;Delfiini||V|Montako saimaannorppaa on nykyään suunnilleen?|Noin 500;Noin 50;Noin 5 000;Noin 50 000
Vuohet|P|Mikä vuohella on leuan alla?|Parta;Sarvi;Harja;Kärsä||V|Mistä maidosta feta perinteisesti tehdään?|Lampaan- ja vuohenmaidosta;Lehmänmaidosta;Kamelinmaidosta;Soijamaidosta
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
Kirjapainot|P|Mitä kirjan kannessa yleensä on?|Kirjan nimi;Kirjan loppu;Sisällysluettelo;Sivunumerot||V|Kuka kehitti kirjapainotaidon Euroopassa?|Johannes Gutenberg;Martin Luther;Leonardo da Vinci;Galileo Galilei
Seikkailukirjat|S|Ketkä seikkailevat Narniassa?|Neljä sisarusta;Peppi ja apina;Muumipeikko;Tatu ja Patu||V|Kuka kirjoitti Robinson Crusoen?|Daniel Defoe;Jonathan Swift;Robert Louis Stevenson;Mark Twain
Aarresaari|S|Mitä aarrekartassa merkitään ristillä?|Aarretta;Kotia;Kauppaa;Koulua||V|Kuka kirjoitti Aarresaaren?|Robert Louis Stevenson;Daniel Defoe;Jules Verne;Charles Dickens
Jules Verne|S|Millä kapteeni Nemo seikkaili?|Sukellusveneellä;Ilmalaivalla;Junalla;Kuumailmapallolla||V|Mikä oli kapteeni Nemon sukellusveneen nimi?|Nautilus;Titanic;Argo;Endurance
Robin Hood|S|Millä Robin Hood ampuu?|Jousella;Vesipyssyllä;Ritsalla;Pallolla||V|Missä metsässä Robin Hood asui?|Sherwoodin;Nuuksion;Schwarzwaldin;Ardennien
Kameleontit|S|Mitä kameleontti osaa?|Vaihtaa väriä;Juosta veden päällä;Liitää;Puhua||V|Millä kameleontti nappaa saaliinsa?|Kielellään;Hännällään;Etujaloillaan;Sarvellaan
Virtahevot|S|Mikä virtahevolla on valtava?|Suu;Häntä;Korvat;Kaula||V|Mikä eläin on virtahevon lähin elävä sukulainen?|Valas;Sika;Norsu;Sarvikuono
Sarvikuonot|P|Montako sarvea sarvikuonolla voi olla?|Yksi tai kaksi;Kymmenen;Ei yhtään;Kuusi||V|Mistä aineesta sarvikuonon sarvi on?|Keratiinista;Luusta;Norsunluusta;Kalkkikivestä
Koalat|S|Mitä koala syö?|Eukalyptuksen lehtiä;Bambua;Hedelmiä;Hyönteisiä||V|Kuinka monta tuntia koala nukkuu vuorokaudessa?|Jopa 20;Noin 8;Noin 12;Noin 2
Tikat|P|Miksi tikka hakkaa puuta?|Se etsii ötököitä;Se leikkii;Se laulaa;Se rakentaa siltaa||I|Mikä on Suomen suurin tikka?|Palokärki;Käpytikka;Pikkutikka;Valkoselkätikka
Lohet|S|Minkä värinen lohen liha on?|Oranssinpunainen;Valkoinen;Vihreä;Harmaa||V|Mikä kuuluisa lohijoki virtaa Suomen ja Norjan rajalla?|Tenojoki;Kemijoki;Vuoksi;Oulujoki
Kärpäset|P|Montako siipeä kärpäsellä on?|2;4;6;8||V|Mikä hyönteinen levittää malariaa?|Hyttynen;Kärpänen;Mehiläinen;Muurahainen
Strutsit|S|Osaako strutsi lentää?|Ei osaa;Osaa||V|Kuinka nopeasti strutsi juoksee parhaimmillaan?|Noin 70 km/h;Noin 20 km/h;Noin 120 km/h;Noin 40 km/h
Männyt|P|Mikä puu tuodaan jouluksi sisälle?|Kuusi;Koivu;Tammi;Vaahtera||V|Kuinka vanhaksi mänty voi Suomessa elää?|Yli 700-vuotiaaksi;50-vuotiaaksi;100-vuotiaaksi;20-vuotiaaksi
Kaktukset|S|Mitä kaktuksella on lehtien sijaan?|Piikit;Kukat;Siivet;Karvat||V|Mihin kaktus varastoi vettä?|Paksuun varteensa;Piikkeihinsä;Kukkiinsa;Siemeniinsä
Sumu|S|Mitä sumussa on vaikea tehdä?|Nähdä kauas;Kuulla;Syödä;Nukkua||V|Mitä sumu oikeastaan on?|Maanpinnan lähellä olevaa pilveä;Savua;Pölyä;Lunta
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
Sanakirjat|S|Mistä kirjasta etsitään sanojen merkityksiä?|Sanakirjasta;Keittokirjasta;Satukirjasta;Kartastosta||V|Kuka julkaisee Kielitoimiston sanakirjaa?|Kotimaisten kielten keskus;Yleisradio;Opetushallitus;Suomalaisen Kirjallisuuden Seura
Ahvenanmaa|S|Mikä on Ahvenanmaan pääkaupunki?|Maarianhamina;Turku;Tukholma;Hanko||V|Mikä erityisasema Ahvenanmaalla on?|Itsehallinto ja demilitarisointi;Oma raha;Oma kuningas;Oma presidentti
Saamelaiset|S|Mikä on saamelaisten perinteinen asumus?|Kota;Teltta;Mökki;Iglu||V|Milloin vietetään saamelaisten kansallispäivää?|6. helmikuuta;6. joulukuuta;24. kesäkuuta;1. toukokuuta
Euroopan pääkaupungit|S|Mikä on Viron pääkaupunki?|Tallinna;Riika;Tarto;Vilna||V|Mikä on Unkarin pääkaupunki?|Budapest;Bukarest;Praha;Wien
Maailman pääkaupungit|S|Mikä on Ranskan pääkaupunki?|Pariisi;Lontoo;Rooma;Berliini||V|Mikä on Argentiinan pääkaupunki?|Buenos Aires;Santiago;Lima;Montevideo
Alpit|S|Missä maissa Alpit ovat?|Sveitsissä ja Itävallassa;Suomessa ja Ruotsissa;Espanjassa ja Portugalissa;Norjassa ja Islannissa||V|Mikä on Alppien korkein vuori?|Mont Blanc;Matterhorn;Zugspitze;Eiger
Keitaat|S|Mitä keitaalla kasvaa usein?|Taatelipalmuja;Kuusia;Koivuja;Mäntyjä||V|Mikä on maailman suurin kuuma autiomaa?|Sahara;Gobi;Kalahari;Atacama
Grönlanti|S|Mikä on maailman suurin saari?|Grönlanti;Islanti;Ahvenanmaa;Kreeta||V|Minkä maan alueeseen Grönlanti kuuluu?|Tanskan;Norjan;Kanadan;Islannin
Kotiapteekki|S|Mikä on ihmisen normaali ruumiinlämpö?|Noin 37 astetta;Noin 30 astetta;Noin 42 astetta;Noin 20 astetta||V|Mistä kasvista aspiriinin esikuva salisyylihappo alun perin löydettiin?|Pajusta;Kuusesta;Koivusta;Unikosta
Shakkinappulat|S|Mikä nappula liikkuu shakissa vinottain?|Lähetti;Torni;Ratsu;Sotilas||V|Mikä shakkisiirto vaihtaa kuninkaan ja tornin paikkaa?|Linnoittautuminen;Ohestalyönti;Korotus;Matti
Mäkihyppääjät|S|Missä asennossa mäkihyppääjä pitää suksiaan ilmassa?|V-asennossa;Ristissä;Rinnakkain;Pystyssä||I|Kuka oli Suomen ensimmäinen mäkihypyn olympiavoittaja?|Antti Hyvärinen;Veikko Kankkonen;Matti Nykänen;Janne Ahonen
Lumilautailu|S|Montako lautaa lumilautailijalla on jaloissa?|1;2;3;4||V|Minä vuonna lumilautailu tuli olympialajiksi?|1998;1988;2006;1976
Tähtien sota|S|Kuka on Tähtien sodan karvainen iso soturi?|Chewbacca;Yoda;R2-D2;Darth Vader||V|Kuka on Luke Skywalkerin isä?|Darth Vader;Obi-Wan Kenobi;Han Solo;Yoda
Lepakot|S|Miten lepakko nukkuu?|Pää alaspäin roikkuen;Selällään;Seisten;Kerällä maassa||V|Mikä on ainoa nisäkäs, joka osaa oikeasti lentää?|Lepakko;Liito-orava;Lentokala;Kolibri
Avaruus|S|Mikä planeetta on lähimpänä Aurinkoa?|Merkurius;Venus;Mars;Maa||I|Kuka oli Suomen presidentti, kun ihminen käveli ensimmäisen kerran Kuussa?|Urho Kekkonen;J. K. Paasikivi;Mauno Koivisto;Risto Ryti
Eläimet|P|Kuka näistä nukkuu talviunta?|Karhu;Kettu;Poro;Jänis|bear-head;fox;deer;rabbit|V|Mikä on Suomen ainoa luonnonvarainen kissaeläin?|Ilves;Ahma;Näätä;Supikoira
Puhelimet|S|Mikä puhelinkoppi oli?|Kadulla oleva koppi, josta soitettiin;Postilaatikko;Bussipysäkki;Lippuautomaatti||V|Mikä peli tuli monelle tutuksi Nokian 6110:stä?|Matopeli;Tetris;Miinaharava;Pac-Man
Raha|S|Jäätelö maksaa 2 euroa. Montako jäätelöä saat 10 eurolla?|5;4;6;8||I|Mitä Suomen markalle tapahtui vuoden 1963 alussa?|Siitä poistettiin kaksi nollaa;Se sidottiin kultaan;Se vaihdettiin ruplaan;Se sai uuden nimen
Vesi|P|Kuka näistä asuu suolaisessa meressä?|Meritähti;Sammakko;Majava;Kultakala||V|Mikä on Suomen suurin järvi?|Saimaa;Päijänne;Inarijärvi;Oulujärvi
Liikenne|P|Mitä keltainen liikennevalo tarkoittaa?|Valmistaudu;Mene;Odota tunti;Saa juosta||I|Mikä muuttui Ruotsin liikenteessä syyskuussa 1967?|Siirryttiin oikealle puolelle;Turvavyöstä tuli pakollinen;Raitiovaunut kiellettiin;Ajokortti-ikä nousi
Musiikki|P|Mitä näistä soitetaan puhaltamalla?|Trumpetti;Rumpu;Kitara;Piano|trumpet;drum;guitar;grand-piano|I|Minkä yhtyeen kappale on Satisfaction?|The Rolling Stones;The Beatles;The Who;The Kinks
Ruoka|P|Kuka tekee hunajaa?|Mehiläinen;Ampiainen;Perhonen;Muurahainen||V|Mikä on painoonsa nähden maailman kallein mauste?|Sahrami;Vanilja;Kardemumma;Kaneli
Televisio|S|Mitä kaukosäätimellä ei voi tehdä?|Ottaa kuvia;Vaihtaa kanavaa;Säätää ääntä;Sammuttaa television||I|Mikä näkyi televisiossa ennen, kun ohjelmat olivat päättyneet?|Virityskuva;Uutiset uusintana;Mainoskatko;Ohjelmatiedot
Koulu|S|Minkä värin saat, kun sekoitat sinistä ja keltaista?|Vihreän;Violetin;Ruskean;Oranssin|#43a860;#8e44ad;#80532f;#f08a24|V|Mitä virtuaalilemmikkiä hoidettiin 1990-luvulla avaimenperässä?|Tamagotchia;Furbya;Pokémonia;Neopetsiä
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
Markat|P|Minkä eläimen muotoinen on tavallinen säästölipas?|Possun;Lampaan;Lehmän;Koiran|pig;sheep;cow;sitting-dog|I|Kenen kuva oli viimeisessä tuhannen markan setelissä?|Anders Chydenius;Elias Lönnrot;Paavo Nurmi;Jean Sibelius
Tanssilavat|P|Mitä näistä soittimista soitetaan puhaltamalla?|Huilua;Rumpua;Kitaraa;Viulua|flute;drum;guitar;violin|I|Mistä maasta tango on alun perin kotoisin?|Argentiinasta;Espanjasta;Italiasta;Brasiliasta
Heinänteko|P|Mikä näistä on maatilan kone?|Traktori;Lentokone;Purjevene;Juna|farm-tractor;airplane;sailboat;steam-locomotive|I|Mihin kuivattu heinä perinteisesti varastoitiin talveksi?|Latoon;Riiheen;Aittaan;Kellariin
Kansakoulu|P|Mikä näistä kuuluu penaaliin?|Kynä;Lusikka;Kampa;Avain|pencil;spoon;comb;key|I|Montako vuotta tavallinen kansakoulu kesti ennen jatkoluokkia?|Kuusi;Neljä;Yhdeksän;Kahdeksan
Navetta|P|Mikä näistä eläimistä munii munia?|Kana;Lehmä;Possu;Lammas|chicken;cow;pig;sheep|I|Millä laitteella kerma erotettiin maidosta?|Separaattorilla;Kirnulla;Siivilällä;Mankelilla
Riihi|P|Mikä näistä kasvaa pellolla tähkässä?|Ruis;Peruna;Porkkana;Mansikka||I|Mitä riihessä tehtiin?|Kuivattiin ja puitiin viljaa;Savustettiin kalaa;Säilytettiin perunoita;Kehrättiin lankaa
Savotta|P|Millä isot puut kaadetaan?|Moottorisahalla;Vasaralla;Ruuvimeisselillä;Saksilla|chainsaw;claw-hammer;screwdriver;scissors|I|Mitä tarkoitti uitto?|Tukkien kuljettamista vesitse;Puiden kaatamista talvella;Tukkien kuorimista;Hirsitalon salvamista
Suomifilmit|P|Millä elokuvaa kuvataan?|Videokameralla;Kiikareilla;Mikroskoopilla;Kaukoputkella|video-camera;binoculars;microscope;spyglass|I|Kuka näytteli Pekka Puupäätä elokuvissa?|Esa Pakarinen;Spede Pasanen;Masa Niemi;Tapio Rautavaara
Hevosajot|P|Mitä hevonen vetää talvella lumessa?|Rekeä;Venettä;Polkupyörää;Rattaita||I|Mikä on luokki?|Valjaiden kaari hevosen kaulalla;Reen jalas;Hevosen ruokakaukalo;Ajomiehen piiska
Pyykkipäivä|P|Millä pyykit kiinnitetään narulle?|Pyykkipojilla;Paperiliittimillä;Hakaneuloilla;Neuloilla|clothespin;paper-clip;safety-pin;sewing-needle|I|Mitä mankelilla tehtiin?|Silitettiin liinavaatteita telojen välissä;Pestiin villavaatteita;Värjättiin lankaa;Kehrättiin villaa
Topelius|P|Mitä kuningatar pitää päässään?|Kruunua;Silinterihattua;Pipoa;Sombreroa|queen-crown;top-hat;winter-hat;sombrero|I|Mikä Sakari Topeliuksen kirja oli vuosikymmeniä koulujen lukukirja?|Maamme-kirja;Lukemisia lapsille;Välskärin kertomuksia;Talvi-iltain tarinoita
Helsinki|P|Mikä näistä rakennuksista on kirkko?|Kirkko;Linna;Majakka;Tuulimylly|church;castle;lighthouse;windmill|I|Mikä Helsingin tori on Tuomiokirkon edessä?|Senaatintori;Kauppatori;Hakaniemen tori;Narinkkatori
Helsingin olympialaiset|P|Minkä mitalin voittaja saa?|Kultamitalin;Hopeamitalin;Pronssimitalin;Rautamitalin||I|Kuka sytytti olympiatulen stadionilla Helsingin kisoissa 1952?|Paavo Nurmi;Lasse Virén;Urho Kekkonen;Ville Ritola
Lumityöt|P|Millä lunta luodaan?|Lapiolla;Haravalla;Luudalla;Kauhalla|trench-spade;rake;broom;ladle|I|Millä maanteitä aurattiin ennen moottoriajoneuvoja?|Hevosen vetämällä puuauralla;Höyryjyrällä;Lapioilla käsin;Lumilingolla
Puhelinkeskus|P|Mikä näistä on puhelin?|Puhelin;Radio;Televisio;Laskin|rotary-phone;pocket-radio;tv;calculator|I|Mitä puhelinkeskuksen sentraalisantra teki?|Yhdisti puhelut käsin;Korjasi puhelinlinjoja;Kirjoitti sähkösanomia;Jakoi puhelinluetteloita
Fazer|P|Mikä näistä herkuista on suklaata?|Suklaalevy;Keksi;Munkki;Croissant|chocolate-bar;cookie;donut;croissant|I|Minä vuonna Fazerin Sininen tuli kauppoihin?|1922;1952;1902;1972
Vanhat huonekalut|P|Missä nukutaan yöllä?|Sängyssä;Kaapissa;Kirjahyllyssä;Tuolilla|bed;lockers;bookshelf;wooden-chair|I|Mikä on piironki?|Lipasto;Ruokapöytä;Kaappikello;Kiikkutuoli
Kontit ja kassit|P|Mikä näistä kannetaan selässä?|Reppu;Matkalaukku;Käsilaukku;Ostoskassi|backpack;suitcase;hand-bag;shopping-bag|I|Mikä oli kontti?|Tuohinen selkäreppu;Puinen sanko;Leipäkori;Kalanpyydys
Martat|P|Millä keittoa annostellaan lautaselle?|Kauhalla;Vispilällä;Teelusikalla;Pizzaleikkurilla|ladle;whisk;spoon;pizza-cutter|I|Kuka perusti Martta-yhdistyksen vuonna 1899?|Lucina Hagman;Minna Canth;Fredrika Runeberg;Aino Ackté
Seurakunta|P|Mikä soi kirkon tornissa?|Kello;Rumpu;Piano;Kitara|ringing-bell;drum;grand-piano;guitar|I|Mikä on kanttori?|Seurakunnan muusikko;Kirkon vahtimestari;Seurakunnan kirjanpitäjä;Hautausmaan hoitaja
Ompelu|P|Millä nappi ommellaan kiinni?|Neulalla;Hakaneulalla;Paperiliittimellä;Saksilla|sewing-needle;safety-pin;paper-clip;scissors|I|Mitä tarkoittaa harsiminen?|Väliaikaista ompelemista pitkin pistoin;Sauman silittämistä auki;Kankaan leikkaamista vinoon;Vanhan sauman purkamista
Avaruus|S|Mikä planeetta on lähimpänä Aurinkoa?|Merkurius;Venus;Mars;Maa||V|Kuka käveli ensimmäisenä Kuun pinnalla?|Neil Armstrong;Buzz Aldrin;Juri Gagarin;Michael Collins
Eläinten talvi|P|Mikä näistä eläimistä nukkuu talviunta?|Karhu;Orava;Jänis;Kettu|bear-face;squirrel;rabbit;fox|I|Mikä näistä linnuista jää Suomeen talveksi?|Talitiainen;Pääskynen;Kurki;Käki
Kalastus|S|Mikä kala on Suomen kansalliskala?|Ahven;Hauki;Lohi;Muikku||I|Mikä on katiska?|Kalanpyydys, johon kala ui sisään;Kalastusvene;Perkausveitsi;Uistin
Pakkanen|P|Mitä taivaalta sataa talvella?|Lunta;Hiekkaa;Lehtiä;Kiviä||V|Mikä on Suomen kylmin koskaan mitattu lämpötila?|−51,5 °C;−45,2 °C;−58,1 °C;−39,8 °C
Soittimet|S|Montako kieltä viulussa on?|Neljä;Kolme;Kuusi;Viisi||V|Minkä yhtyeen kappale on Hard Rock Hallelujah?|Lordi;Nightwish;HIM;The Rasmus
Jääkiekko|P|Mitä tarvitaan jääkiekossa?|Luistimet;Sukset;Räpylät;Polkupyörä|ice-skate;skis;swimfins;dutch-bike|I|Kuka voitti Suomelle viisi kultamitalia Pariisin olympialaisissa 1924?|Paavo Nurmi;Ville Ritola;Hannes Kolehmainen;Lasse Virén
Muumilaakso|S|Kuka on Muumipeikon paras ystävä, joka lähtee syksyllä etelään?|Nuuskamuikkunen;Haisuli;Hemuli;Mörkö||V|Missä kaupungissa on Muumimuseo?|Tampereella;Naantalissa;Helsingissä;Turussa
Leipominen|P|Mitä pullataikinaan laitetaan, jotta se kohoaa?|Hiivaa;Suolaa;Sokeria;Voita||I|Mitä ruisleivän taikinaan perinteisesti lisättiin, jotta se happanee?|Edellisen leivän taikinaa;Hiivaa;Leivinjauhetta;Sitruunamehua
Liikenne|P|Minkä värinen valo tarkoittaa, että saa mennä?|Vihreä;Punainen;Keltainen;Sininen||V|Mikä on taajamassa yleinen nopeusrajoitus, jos muuta ei ole merkitty?|50 km/h;40 km/h;60 km/h;30 km/h
Metsän puut|S|Mikä näistä on havupuu?|Kuusi;Koivu;Vaahtera;Tammi||I|Mikä on Suomen kansalliskukka?|Kielo;Ruusu;Päivänkakkara;Sinivuokko
Eurot|S|Montako senttiä yhdessä eurossa on?|Sata;Kymmenen;Tuhat;Viisikymmentä||V|Mikä oli Suomen raha ennen euroa?|Markka;Kruunu;Taaleri;Rupla
Talvirieha|P|Mistä lumiukon nenä tehdään perinteisesti?|Porkkanasta;Banaanista;Kurkusta;Omenasta|carrot;banana;pickle;shiny-apple|I|Mikä on potkukelkka?|Kelkka, jota työnnetään seisten;Hevosen vetämä reki;Lasten liukurikelkka;Moottorikelkka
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
lion comb|Leijona kampaa harjaansa
penguin hot-surface|Pingviini saunassa
snake socks|Käärme ostaa sukkia
octopus drum|Mustekala soittaa rumpuja
cow rocket|Lehmä lentää Kuuhun
owl sunglasses|Pöllö rannalla
hedgehog balloons|Siili ilmapallokaupassa
turtle checkered-flag|Kilpikonna kilpa-ajossa
dragon-head candle-light|Lohikäärme puhaltaa kynttilät
monkey steering-wheel|Apina ajaa bussia
elephant teapot|Norsu teekutsuilla
shark-jaws toothbrush|Hai pesee hampaita
vintage-robot flower-pot|Robotti kastelee kukkia
ghost bathtub|Kummitus kylvyssä
pig crown|Possu kuninkaana
horse-head piano-keys|Hevonen soittaa pianoa
frog umbrella|Sammakko sateessa
bear-head ice-cream-cone|Karhu jäätelöjonossa
rabbit boxing-glove|Jänis nyrkkeilee
chicken photo-camera|Kana ottaa selfien
snail scooter|Etana skootterilla
wolf-head socks|Susi neuloo villasukkaa
camel skis|Kameli hiihtää
potato bed|Peruna nukkuu päiväunia
banana run|Banaani lenkillä
spider-alt balloons|Hämähäkin syntymäpäivät
sperm-whale bathtub|Valas liian pienessä ammeessa
duck sunglasses|Ankka elokuvatähtenä
raven key|Korppi hukkasi avaimet
squirrel shopping-cart|Orava kaupassa
goat stairs-cake|Vuohi syö hääkakun
pizza-slice surf-board|Pizza surffaa
carrot boxing-glove|Vihainen porkkana
snowman sun|Lumiukko ja liian kuuma päivä
pencil run|Kynä karkaa koulusta
moon sleepy|Kuu ei saa unta
sun sunglasses|Aurinko lomalla
cactus balloons|Kaktus ilmapallokaupassa
tooth key|Hammas lukitsi itsensä ulos
dinosaur-rex skateboard|Dinosaurus skeittaa
double-fish umbrella|Kala pelkää vettä
tiger-head socks|Tiikeri raitasukissa
panda cooking-pot|Panda kokkaa
mouse weight-lifting-up|Hiiri nostaa painoja
elevator cow|Lehmä jumissa hississä
clown sleepy|Väsynyt klovni
baby-face steering-wheel|Vauva ajaa rekkaa
bee broom|Mehiläinen siivoaa
sheep comb|Lammas kampaajalla
donut flashlight|Donitsi pimeässä
vintage-robot heart-organ|Rakastunut robotti
ant weight|Muurahainen kantaa pianoa
swan ice-skate|Joutsen luistelee
kangaroo backpack|Kengurulla on liikaa tavaraa
crab scissors|Rapu parturina
*deer rocket|Poro raketin kyydissä
*snowman present|Lumiukko avaa lahjan
*penguin santa-hat|Pingviini joulupukin apulaisena
*pine-tree run|Karannut joulukuusi
cat microphone|Kissa laulaa karaokea
penguin ice-cream-cone|Pingviini myy jäätelöä
bear-head camping-tent|Karhu retkeilee teltassa
elephant ballerina-shoes|Norsu balettitunnilla
frog crown|Sammakkoprinssi
shark-jaws sunglasses|Hai lomamatkalla
pig pool-dive|Possu hyppää uima-altaaseen
sheep jumping-rope|Lammas hyppää narua
hedgehog pillow|Siili etsii tyynyä
horse-head dutch-bike|Hevonen polkee pyörää
octopus boots|Mustekala kenkäkaupassa
monkey phone|Apina puhuu puhelimessa
lion socks|Leijona ja kutittavat sukat
snail rocket|Etana avaruusraketissa
owl alarm-clock|Pöllö nukkui pommiin
mouse cheese-wedge|Hiiri asuu juustossa
fox chicken|Kettu ja kana parhaina kavereina
duck drum|Ankka rumpalina
tiger-head broom|Tiikeri lakaisee lattiaa
crab soccer-ball|Rapu maalivahtina
dinosaur-rex teapot|Dinosaurus juo teetä
dragon-head ice-cube|Lohikäärme palelee
croc-jaws tooth|Krokotiilin irtohammas
kangaroo soccer-ball|Kenguru pelaa jalkapalloa
swan mirror-mirror|Joutsen ihailee itseään peilistä
turtle parachute|Kilpikonna hyppää laskuvarjolla
goat mountaintop|Vuohi vuoren huipulla
camel ice-cream-cone|Kameli syö jäätelöä
panda tv|Panda katsoo televisiota
gorilla baby-face|Gorilla hoitaa vauvaa
bat flashlight|Lepakko pelkää pimeää
bee coffee-cup|Mehiläinen kahvilla
ant elephant|Muurahainen ja norsu kaveruksina
spider-alt socks|Hämähäkki pukee sukkia
flamingo boots|Flamingon kumisaappaat
rooster alarm-clock|Kukko unohti herättää
sperm-whale umbrella|Valas sateenvarjon alla
rabbit magic-hat|Jänis ei mahdu taikahattuun
wolf-head sheep|Susi lampaan puvussa
cow violin|Lehmä soittaa viulua
snake winter-hat|Käärmeellä on pipo
vintage-robot umbrella|Robotti sateessa
ghost mirror-mirror|Kummitus peilin edessä
clown dutch-bike|Klovni pienellä pyörällä
moon night-sleep|Kuu menee nukkumaan
sun snowing|Aurinko palelee
cactus hand|Kaktus haluaa halata
carrot skis|Porkkana hiihtää
banana monkey|Banaani pakenee apinaa
strawberry crown|Mansikka kuninkaallisena
broccoli weight-lifting-up|Parsakaali kuntosalilla
tomato race-car|Tomaatti kilpa-ajajana
cookie bathtub|Keksi ui maidossa
donut car-wheel|Auton renkaina donitsit
cheese-wedge moon|Kuu on tehty juustosta
potato sofa|Peruna makaa sohvalla
mushroom umbrella|Sieni sateessa
pencil sleepy|Väsynyt kynä koulussa
socks feathered-wing|Lentävä sukka
boots run|Karkaavat saappaat
tv popcorn|Televisio syö popcornia
house feathered-wing|Lentävä talo
bus swimfins|Bussi uimassa
farm-tractor bathtub|Traktori kylvyssä
steam-locomotive sleepy|Väsynyt juna
castle sand-castle|Linna hiekkalaatikolla
volcano ice-cream-cone|Tulivuori purkaa jäätelöä
rocket banana|Banaaniraketti
baby-face weight|Maailman vahvin vauva
guitar run|Karkaava kitara
tooth toothbrush|Hammas harjaa itseään
alarm-clock sleepy|Herätyskello nukkuu
mouse elephant|Hiiri kantaa norsua
unicorn surf-board|Yksisarvinen surffaa
sheep t-shirt|Lammas villapaidassa
*santa-hat scooter|Joulupukki skootterilla
*cookie run|Karannut piparkakku
*deer sunglasses|Poro etelänmatkalla
*snowman sofa|Lumiukko mummon sohvalla
cow moon|Lehmä hyppää kuun yli
cat piano-keys|Kissa soittaa pianoa
sitting-dog bathtub|Koira ei halua kylpyyn
fox sunglasses|Viileä kettu
owl book-pile|Pöllö kirjastossa
pig skis|Possu laskettelee
horse-head sofa|Hevonen sohvalla
duck umbrella|Ankka ei halua kastua
deer bandana|Kirahvin pitkä kaulahuivi
elephant mouse|Norsu pelkää hiirtä
bear-head honey-jar|Karhu löysi hunajan
rabbit carrot|Jäniksen valtava porkkana
squirrel acorn|Orava piilottaa pähkinän
penguin surf-board|Pingviini surffaa
frog crown|Sammakko kuninkaana
snail race-car|Etana kilpa-autossa
octopus juggler|Mustekala jongleeraa
crab trumpet|Rapu soittaa trumpettia
shark-jaws stairs-cake|Hain syntymäpäivät
sperm-whale bathtub|Valas kylpyammeessa
dolphin beach-ball|Delfiini pomputtaa palloa
bee sunflower|Mehiläinen kukkakaupassa
ladybug umbrella|Leppäkerttu sateessa
spider-alt guitar|Hämähäkki soittaa kitaraa
butterfly balloons|Perhonen ilmapallojen kanssa
dragon-head stairs-cake|Lohikäärme sytyttää kynttilät
unicorn rainbow-star|Yksisarvinen sateenkaarella
ghost broom|Kummitus siivoaa
vintage-robot sitting-dog|Robottikoira
alien-stare ufo|Avaruusolento eksyi
rocket pizza-slice|Pizzalähetti avaruudessa
moon sunglasses|Kuu aurinkolaseissa
sun umbrella|Aurinko pitää sadetta
fluffy-cloud bathtub|Pilvi ottaa suihkun
snowman hot-surface|Lumiukko saunassa
pine-tree sunglasses|Kuusi lomalla
cactus balloons|Kaktus ja ilmapallot
mushroom house|Sienitalo
shiny-apple earth-worm|Omenassa asuu mato
banana canoe|Banaanivene
carrot rocket|Porkkanaraketti
potato crown|Perunakuningas
big-egg wooden-chair|Muna istuu tuolilla
cheese-wedge mouse|Juustotalo hiirelle
pizza-slice surf-board|Pizza aallokossa
donut car-wheel|Donitsiauto
ice-cream-cone run|Juokseva jäätelö
cupcake crown|Kuppikakku kruunupäinen
hamburger stairs-cake|Liian korkea hampurilainen
teapot sailboat|Teepannulaiva
bed rocket|Lentävä sänky
sofa canoe|Sohva soutuveneenä
umbrella flower-hat|Sateenvarjohattu
socks puppet|Sukkanukke
running-shoe house|Kenkätalo
boots sunflower|Kumisaappaat kukkaruukkuna
open-book feathered-wing|Lentävä kirja
pencil quill-ink|Kynämiekka
desk-lamp djinn|Henki pullosta
key castle|Linnan iso avain
alarm-clock run|Kello juoksee
tv dinosaur-rex|Dinosaurus televisiossa
phone banana|Banaanipuhelin
unicycle elephant|Norsu yksipyöräisellä
farm-tractor rainbow-star|Sateenkaaritraktori
steam-locomotive stairs-cake|Kakkujuna
bus sheep|Lammasbussi
helicopter cow|Lehmä helikopterissa
submarine double-fish|Sukellusvene kalakoulussa
castle fluffy-cloud|Pilvilinna
lighthouse cat|Kissa majakanvartijana
igloo penguin|Pingviinin iglu
camping-tent bear-head|Karhu telttaretkellä
campfire marshmallows|Vaahtokarkkinuotio
snowboard sitting-dog|Koira lumilaudalla
kite sperm-whale|Valasleija
balloons house|Ilmapallotalo
vintage-robot chef-toque|Robottikokki
beard skateboard|Vaari skeittaa
baby-face crown|Vauvakuningas
pirate-hat parrot-head|Merirosvon papukaija
witch-flight vacuum-cleaner|Noita imurin kyydissä
mounted-knight snail|Ritari etanan selässä
ninja-head banana|Banaaniniinja
mummy-head tied-scroll|Muumio vessapaperista
viking-head canoe|Viikinki kanootissa
clown bathtub|Klovni kylvyssä
space-suit flag-objective|Lippu Kuussa
cowboy-boot horse-head|Lännenratsastaja
mermaid surf-board|Merenneito surffaa
fairy toothbrush|Keiju pesee hampaita
giant mouse|Jättiläinen ja hiiri
king sandwich|Kuninkaan eväät
queen-crown unicycle|Kuningatar pyöräilee
teacher dinosaur-rex|Dinosaurus opettajana
doctor-face bear-face|Nalle lääkärissä
chef-toque noodles|Spagettivuori
ladder cat|Kissa puussa
police-car duck|Ankkapoliisi
farmer chicken|Kanatila
watering-can carrot|Jättiporkkana kasvimaalla
palette rainbow-star|Taiteilija maalaa sateenkaarta
microphone microphone|Laulava pöllö
drum octopus|Mustekalarumpali
ballerina-shoes pig|Tanssiva virtahepo
scuba-mask open-treasure-chest|Sukeltaja löytää aarteen
mountain-climbing snowman|Lumiukko kiipeää vuorelle
skier penguin|Pingviini hyppää mäkeä
pool-dive duck|Ankka uimakoulussa
soccer-ball elephant|Norsu maalivahtina
tennis-racket cat|Kissa pelaa tennistä
golf-flag mole|Myyrä golfreiässä
bowling-pin sheep|Lammaskeilailu
boxing-glove kangaroo|Kenguru ja nyrkkeilysäkki
jumping-rope earth-worm|Mato hyppää narua
bouncing-spring elephant|Norsu trampoliinilla
kid-slide deer|Kirahvi liukumäessä
tree-swing monkey|Apina keinuu
sand-castle crab|Rapu hiekkalaatikolla
snow-bottle village|Lumisadepallo
umbrella sun|Rantapäivä
beach-ball walrus-head|Hylje ja pallo
sunglasses shark-jaws|Hai aurinkorasvalla
ice-cube penguin|Pingviini jääpalojen keskellä
hot-surface deer|Hirvi saunassa
waves swan|Joutsenlampi
forest owl|Yöllinen metsä
night-sky moon|Kuu nukkuu
polar-star falling-star|Tähdenlento
comet-spark sitting-dog|Komeettakoira
ringed-planet ring|Planeetan rengas
rocket cat|Kissa raketissa
alien-stare cow|Avaruusolento lypsää lehmää
volcano marshmallows|Tulivuori paahtaa vaahtokarkin
dinosaur-egg big-egg|Dinosauruksen muna kuoriutuu
fossil sitting-dog|Koira kaivaa luun
treasure-map pirate-hat|Aarrekartta
island palm-tree|Autio saari
ship-wreck octopus|Mustekala hylyssä
submarine submarine|Keltainen sukellusvene
steam-locomotive mountains|Juna vuoren läpi
bridge troll|Peikko sillan alla
castle dragon-head|Lohikäärme vartioi linnaa
tiara frog|Prinsessa suutelee sammakkoa
wolf-head flower-hat|Susi mummon yöpaidassa
pig brick-wall|Tiilitalo
bear-face bear-head|Kolme puurokulhoa
djinn djinn|Taikalampun henki
broom witch-flight|Noita lentää kuun ohi
pumpkin pumpkin|Kurpitsavaunut
*deer skis|Porot ja reki
*gingerbread-man gas-stove|Piparkakkuukko karkaa uunista
*present mountains|Lahjavuori kuusen alla
*pointy-hat claw-hammer|Tonttu pajassa
bear-face bathtub|Karhu kylpyammeessa
snail rocket|Etana avaruudessa
elephant umbrella|Norsu sateenvarjon alla
penguin ice-cream-cone|Pingviini syö jäätelöä
owl open-book|Pöllö lukee kirjaa
sitting-dog skateboard|Koira rullalaudalla
fox guitar|Kettu soittaa kitaraa
cow surf-board|Lehmä surffaa
monkey dutch-bike|Apina polkupyörällä
duck umbrella|Ankka sateessa
lion stairs-cake|Leijonan synttärit
rabbit magic-hat|Jänis taikurin hatussa
turtle race-car|Kilpikonna kilpa-autossa
octopus cooking-pot|Mustekala kokkaa
deer bandana|Poro kaulahuivissa
croc-jaws toothbrush|Krokotiili pesee hampaita
hedgehog balloons|Siili ja ilmapallot
sperm-whale submarine|Valas ja sukellusvene
dinosaur-rex stairs-cake|Dinosauruksen syntymäpäivä
snowman sunglasses|Lumiukko aurinkolaseissa
ghost sleeping-bag|Kummitus makuupussissa
pirate-hat parrot-head|Merirosvo ja papukaija
witch-flight broom|Noita lentää luudalla
king sandwich|Kuningas syö voileipää
mermaid island|Merenneito saarella
space-suit moon|Astronautti Kuussa
*santa-hat deer|Tonttu ja poro
viking-head sailboat|Viikinki purjehtii
ufo cow|Ufo vie lehmän
alien-stare hamburger|Avaruusolento syö hampurilaista
unicorn rainbow-star|Yksisarvinen ja sateenkaari
treehouse ladder|Puumaja
sand-castle crab|Rapu hiekkalinnassa
snowman campfire|Lumiukko nuotiolla
igloo penguin|Pingviini iglussa
volcano hot-dog|Makkaranpaisto tulivuorella
beard rocking-chair|Pappa keinutuolissa
camping-tent raining|Teltta sateessa
fishing-pole boots|Kalastaja saa saappaan
kite tree-branch|Leija jäi puuhun
bee honey-jar|Mehiläinen ja hunajapurkki
spider-alt bathtub|Hämähäkki kylpyammeessa
mouse cheese-wedge|Hiiri löytää juuston
squirrel acorn|Orava piilottaa tammenterhon
cat yarn|Kissa ja lankakerä
elephant skateboard|Norsu skeittaa
snail race-car|Etana ajaa kilpa-autoa
bear-face honey-jar|Karhu löytää hunajapurkin
frog crown|Sammakko kruunataan kuninkaaksi
owl spectacles|Pöllö lukee silmälasit päässä
dinosaur-rex cake-slice|Dinosauruksen syntymäpäivät
octopus umbrella|Mustekala ja neljä sateenvarjoa
pig bathtub|Possu kylpyammeessa
monkey banana-peel|Apina liukastuu banaaninkuoreen
ghost vacuum-cleaner|Kummitus imuroi
rabbit magic-hat|Jänis hyppää hatusta
dragon-head hot-dog|Lohikäärme paistaa makkaraa
polar-bear ice-skate|Jääkarhu luistelee
horse-head roller-skate|Hevonen rullaluistimilla
shark-jaws full-pizza|Hai syö pizzaa
vintage-robot broom|Robotti lakaisee lattiaa
alien-stare farm-tractor|Avaruusolento ajaa traktoria
sheep yarn|Lammas neuloo villasukkia
tiger-head skis|Tiikeri hiihtää
turtle rocket|Kilpikonna rakettireppu selässä
kangaroo backpack|Kenguru kantaa reppua
mouse cheese-wedge|Hiiri jättimäisen juuston päällä
bee guitar|Mehiläinen soittaa kitaraa
crab scissors|Rapu leikkaa hiuksia
penguin snowboard|Pingviini lumilautailee
owl night-sky|Pöllö katsoo tähtiä
sitting-dog mailbox|Koira odottaa postia
giant teapot|Jättiläinen juo teetä
witch-flight vacuum-cleaner|Noita lentää imurilla
mounted-knight dutch-bike|Ritari polkupyörällä
*cat santa-hat|Kissa tonttulakissa
*gingerbread-man skis|Piparkakkuukko hiihtää
`;

/** K (lapset), A (aikuiset) tai M (molemmat) | kuva | näyteltävä | i = voi esittää istuen */
export const NAYTTELE_RIVIT = `
K|lion|Leijona
K|rabbit|Jänis
K|duck|Ankka
K|crab|Rapu
K|snail|Etana
K|butterfly|Perhonen
K|dinosaur-rex|Dinosaurus
K|horse-head|Hevonen
K|pig|Possu
K|owl|Pöllö
K|bear-head|Karhu
K|gorilla|Gorilla
K|rocket|Raketti
K|steam-locomotive|Juna
K|skateboard|Rullalautailu
K|ice-cream-cone|Jäätelön syöminen|i
K|soccer-ball|Jalkapallon pelaaminen
K|drum|Rumpujen soittaminen|i
K|baby-face|Itkevä vauva|i
K|crown|Kuningas|i
K|bee|Mehiläinen
K|clown|Klovni
K|toothbrush|Hammaslääkäri
K|snowing|Lumisota
A|coffee-cup|Kahvin juominen|i
A|bowling-pin|Keilaaminen
A|golf-flag|Golf
A|canoe|Melominen|i
A|cooking-pot|Kokki
A|broom|Lattian lakaisu
A|paint-brush|Seinän maalaaminen
A|guitar|Kitaran soittaminen|i
A|trumpet|Trumpetin soittaminen|i
A|microphone|Karaoke
A|scissors|Parturi
A|phone|Puhelimessa puhuminen|i
A|claw-hammer|Naulaaminen
A|sewing-needle|Ompeleminen|i
A|book-pile|Lukeminen|i
A|shopping-cart|Ruokakaupassa
A|fishing-pole|Pilkkiminen|i
A|watering-can|Kukkien kastelu
A|boxing-glove|Nyrkkeilijä
A|weight-scale|Vaaka
A|archery-target|Jousiammunta
A|razor|Parran ajaminen|i
A|sleepy|Herääminen aamulla|i
M|ice-skate|Luisteleminen
M|basketball-ball|Koripallo
M|tennis-racket|Tennis
M|mountain-climbing|Vuorikiipeily
M|horse-head|Ratsastaminen
M|swan|Balettitanssija
M|magnifying-glass|Salapoliisi
M|photo-camera|Selfien ottaminen|i
M|umbrella|Tuulinen päivä
M|spider-alt|Hämähäkin pelkääminen
M|water-drop|Sipulin pilkkominen|i
M|lemon|Sitruunan maistaminen|i
M|jumping-rope|Hyppynaru
M|hockey|Jääkiekko
M|magic-hat|Taikuri
M|tightrope|Nuorallakävelijä
M|sun|Auringonotto|i
M|socks|Sukkien pukeminen|i
M|present|Yllätyslahja|i
M|pizza-slice|Pizzan syöminen|i
M|surf-board|Surffaaminen
M|vintage-robot|Robotti tanssii
M|mouse|Hiiren näkeminen
M|campfire|Makkaranpaisto|i
M|snowman|Lumityöt
*M|pine-tree|Kuusen koristelu
*M|cookie|Pipareiden leipominen
*M|deer|Poro
K|cat|Kissa
K|sitting-dog|Koira
K|cow|Lehmä
K|croc-jaws|Krokotiili
K|parrot-head|Papukaija
K|spider-alt|Hämähäkki
K|squirrel|Orava
K|turtle|Kilpikonna
K|rooster|Kukko
K|hedgehog|Siili
K|shark-jaws|Hai
K|wolf-head|Susi
K|dragon-head|Lohikäärme
K|swan|Joutsen
K|mouse|Hiiri
K|octopus|Mustekala
K|eagle-head|Lentävä kotka
K|airplane|Lentokone
K|helicopter|Helikopteri
K|farm-tractor|Traktorin ajaminen|i
K|pirate-hat|Merirosvo
K|tiara|Prinsessa
K|ninja-head|Ninja
K|witch-flight|Noita
K|giant|Jättiläinen
K|bubbles|Saippuakuplien puhaltaminen|i
K|tree-swing|Keinuminen|i
K|sand-castle|Hiekkalinnan rakentaminen
K|snowflake-1|Lumipallosota
K|hidden|Piilosilla oleminen
K|baby-face|Konttaava vauva
K|sunflower|Kasvava kukka
K|puppet|Sätkynukke
K|shower|Hiusten pesu|i
K|ice-cube|Palelu|i
K|water-drop|Aivastaminen|i
A|clothesline|Pyykin ripustaminen
A|window|Ikkunan peseminen
A|grass|Ruohonleikkuu
A|rake|Haravoiminen
A|wood-pile|Halonhakkuu
A|chainsaw|Moottorisahaus
A|paint-roller|Tapetointi
A|car-wheel|Renkaan vaihtaminen
A|bus|Bussikuski|i
A|whistle|Erotuomari
A|traffic-lights-green|Liikenteen ohjaaminen
A|musical-notes|Orkesterin johtaminen|i
A|rose|Tangon tanssiminen
A|meditation|Jooga
A|muscle-up|Punnertaminen
A|paddles|Soutaminen|i
A|dart|Tikanheitto
A|curling-stone|Curling
A|pool-triangle|Biljardi
A|shuttlecock|Sulkapallo
A|sunglasses|Silmälasien etsiminen
A|dough-roller|Pullan leipominen
A|tie|Solmion solmiminen|i
A|lipstick|Meikkaaminen|i
A|keyboard|Tietokoneella kirjoittaminen|i
A|accordion|Haitarin soittaminen|i
A|saxophone|Saksofonin soittaminen|i
A|suitcase|Painava matkalaukku
A|jigsaw-piece|Palapelin kokoaminen|i
A|treasure-map|Eksynyt kartanlukija
A|tooth|Hammaslääkärissä|i
A|parachute|Laskuvarjohyppääjä
A|teacher|Opettaja
A|hot-meal|Tarjoilija
A|bow-tie|Juontaja
A|coffee-pot|Kahvinkeitto
M|snowboard|Lumilautailu
M|skier|Laskettelu
M|roller-skate|Rullaluistelu
M|spears|Keihäänheitto
M|jump-across|Pituushyppy
M|weight|Kuulantyöntö
M|high-kick|Karate
M|muscle-up|Sumopaini
M|rope-coil|Köydenveto
M|frisbee|Frisbeen heittäminen
M|baseball-bat|Pesäpallo
M|tree-branch|Puuhun kiipeäminen
M|ladder|Tikkailla kiipeäminen
M|guitar|Ilmakitara|i
M|flute|Huilun soittaminen|i
M|compact-disc|Diskojuontaja
M|mummy-head|Muumio
M|shambling-zombie|Zombi
M|stone-bust|Patsas
M|soda-can|Pillillä juominen|i
M|bubbles|Purkkapallon puhaltaminen|i
M|chili-pepper|Tulisen chilin syöminen|i
M|hot-meal|Liian kuuma keitto|i
M|popcorn|Jännittävä elokuva|i
M|converse-shoe|Kengännauhojen solmiminen|i
M|fly|Kärpäsen jahtaaminen
M|banana-peel|Banaaninkuoreen liukastuminen
M|cat|Kissan silittäminen|i
M|sitting-dog|Koiran ulkoiluttaminen
M|mirror-mirror|Peilin edessä
M|hand|Kutina|i
M|sleepy|Haukottelu|i
M|thermometer-hot|Kuumeinen potilas|i
M|arm|Kädenvääntö|i
M|eye-target|Tuijotuskilpailu|i
M|ghost|Pimeän pelkääminen
M|hamburger|Hampurilaisen syöminen|i
M|ring|Hiulahula
M|waves|Kylmään veteen meneminen
*M|calendar|Joulukalenterin avaaminen|i
*M|light-bulb|Jouluvalojen ripustaminen
*M|snowing|Pulkkamäki
K|monkey|Apina syö banaania
K|penguin|Kävelevä pingviini
K|elephant|Norsu suihkuttaa vettä
K|frog|Hyppivä sammakko
K|bee|Pörräävä mehiläinen
K|chicken|Kana munii
K|horse-head|Laukkaava hevonen
K|bat|Lepakko
K|crab|Rapu sivuttain
K|fox|Hiipivä kettu
K|ghost|Pelottava kummitus
K|vintage-robot|Robotti kävelee
K|dragon-head|Tulta syöksevä lohikäärme
K|ice-skate|Luistelija
K|snowman|Sulava lumiukko
K|soccer-ball|Maalivahti
K|basketball-ball|Koripallon heitto
K|kite|Leijan lennätys
K|bubbles|Kuplat
K|campfire|Nuotio
K|sand-castle|Hiekkalaatikolla
K|ice-cream-cone|Sulava jäätelö
K|bathtub|Kylpy
K|toothbrush|Hampaiden harjaus
K|bed|Iltasatu|i
K|sleepy|Venyttely aamulla
K|crown|Kuningatar
K|magic-hat|Taikasauva
K|pirate-hat|Aarteen kaivaminen
K|treasure-map|Aarrekartta
K|airplane|Lentäjä
K|race-car|Kilpa-auto
K|dutch-bike|Pyöräretki
K|scooter|Potkulauta
K|steam-locomotive|Junan kuljettaja
K|ambulance|Ambulanssi
K|police-car|Poliisiauto
K|snowflake-1|Lumihiutale
K|umbrella|Sadetanssi
K|sunflower|Kukkien poiminta
K|butterfly|Perhosen jahtaaminen
K|ladybug|Ötökän tutkiminen
K|cat|Kissa pesee itseään
K|sitting-dog|Koira kerjää
K|hedgehog|Siili kerällä
K|rabbit|Pupu pomppii
K|cow|Lehmän lypsäminen
K|sheep|Lampaan keritseminen
K|pig|Possu kurassa
K|duck|Ankka uimassa
K|owl|Pöllö kääntää päätä
K|snake|Kiemurteleva käärme
K|octopus|Mustekalan lonkerot
K|shark-jaws|Hai lähestyy
K|dinosaur-rex|T. rex syö
K|unicorn|Yksisarvinen
K|mermaid|Merenneito
K|fairy|Keiju
K|giant|Kiipeävä jättiläinen
K|baby-face|Vauva kävelee
K|balloons|Ilmapallon karkaaminen
K|present|Paketin paketoiminen
K|cake-slice|Kakun syöminen|i
K|popcorn|Popcornin poksuminen
K|drum|Rumpali
K|microphone|Laulaja
K|guitar|Rokkitähti
A|coffee-pot|Aamukahvi|i
A|newspaper|Lehden lukeminen|i
A|laptop|Etäkokous|i
A|smartphone|Selfie-tikku
A|car-wheel|Auton pesu
A|steering-wheel|Ruuhka|i
A|key|Avainten etsiminen
A|shopping-cart|Kauppareissu
A|cooking-pot|Keiton maistaminen|i
A|dough-roller|Taikinan kaulinta
A|toaster|Leivän paahtaminen
A|washing-machine|Pyykinpesu
A|vacuum-cleaner|Imurin johto
A|shirt|Silittäminen
A|sewing-machine|Ompelukone|i
A|yarn|Neulominen|i
A|hand-saw|Sahaaminen
A|drill|Poraaminen
A|ladder|Lampun vaihto
A|paint-roller|Katon maalaus
A|toolbox|Remontti
A|rake|Lehtien haravointi
A|trench-spade|Lumen luominen
A|wood-pile|Puiden pinoaminen
A|fishing-pole|Heittokalastus
A|canoe|Kanoottiretki|i
A|golf-flag|Golflyönti
A|tennis-racket|Tennissyöttö
A|weight-lifting-up|Nojapunnerrus
A|meditation|Meditointi|i
A|running-shoe|Lenkkeily
A|cycling|Kuntopyörä|i
A|skier|Murtomaahiihto
A|hot-surface|Löylyn heitto|i
A|towel|Pyyhkeellä kuivaaminen
A|razor|Säärien ajaminen
A|lipstick|Huulipunan laitto|i
A|comb|Hiusten kampaaminen|i
A|tie|Työhaastattelu|i
A|teacher|Luennoitsija
A|public-speaker|Juhlapuhe
A|microphone|Uutistenlukija|i
A|clapperboard|Elokuvaohjaaja
A|photo-camera|Hääkuvaaja
A|stethoscope|Lääkärintarkastus
A|police-officer-head|Liikennepoliisi
A|chef-toque|Huippukokki
A|meal|Hovimestari
A|scissors|Kampaamossa|i
A|piggy-bank|Säästäminen|i
A|wallet|Lompakon hukkaaminen
A|suitcase|Lentokentällä
A|passport|Passintarkastus
A|tv-remote|Kaukosäätimen etsintä
A|sofa|Sohvaperuna|i
A|night-sleep|Kuorsaaminen|i
A|alarm-clock|Torkkunappi|i
A|baby-bottle|Vauvan syöttäminen|i
A|shopping-bag|Ostoskassit
A|rose|Valssi
A|wine-glass|Malja|i
A|cheese-wedge|Juustokauppias
A|envelope|Kirjeen kirjoittaminen|i
M|snowing|Lumienkeli
M|ice-cube|Liukas jää
M|sun|Hiekkaranta
M|surf-board|Vesihiihto
M|swimfins|Snorklaus
M|pool-dive|Pommi altaaseen
M|jumping-rope|Narunhyppy
M|tightrope|Tasapainoilu
M|bouncing-spring|Trampoliini
M|boxing-glove|Varjonyrkkeily
M|soccer-ball|Pallon pomputtelu
M|hockey|Jääkiekkomaali
M|volleyball-ball|Lentopallo
M|bowling-pin|Keilan kaatuminen
M|frisbee|Koira ja frisbee
M|kite|Tuulinen leija
M|mountain-climbing|Kalliokiipeily
M|horse-head|Ravikuski|i
M|camel|Kamelin selässä
M|elephant|Norsun kärsä
M|kangaroo|Kenguruhyppy
M|penguin|Pingviini liukuu
M|gorilla|Gorilla rummuttaa
M|lion|Leijonan karjaisu
M|croc-jaws|Krokotiilin kidat
M|spider-alt|Hämähäkinverkko
M|fly|Hyttysen inina
M|snail|Etanan vauhti
M|turtle|Kilpikonna piiloutuu
M|tiger-head|Hiipivä tiikeri
M|vintage-robot|Rikkinäinen robotti
M|ghost|Kummitus pelästyy
M|mummy-head|Muumio herää
M|witch-flight|Noidan luuta
M|crystal-ball|Ennustaja|i
M|magic-hat|Kani hatusta
M|juggler|Jongleeraus
M|clown|Klovnin auto
M|ninja-head|Hiipivä ninja
M|cowboy-boot|Lännensankari
M|pirate-hat|Puujalka
M|crown|Kuninkaan tervehdys
M|mounted-knight|Ritari
M|space-suit|Avaruuskävely
M|rocket|Laskeutuminen Kuuhun
M|ufo|Avaruusolento
M|volcano|Tulivuorenpurkaus
M|tornado|Pyörremyrsky
M|lightning-tree|Ukkonen
M|rainbow-star|Sateenkaari
M|tree-branch|Puu tuulessa
M|sunflower|Kukka kääntyy aurinkoon
M|balloon-dog|Ilmapalloeläin
M|soda-can|Ravistettu limsa
M|banana|Banaanin kuoriminen|i
M|lemon|Hapan karkki|i
M|chili-pepper|Liian tulista|i
M|ice-cream-cone|Aivojäätyminen|i
M|noodles|Pitkä nuudeli|i
M|corn|Maissintähkä|i
M|watermelon|Vesimelonin syönti|i
M|carrot|Porkkanan rouskutus|i
M|pizza-slice|Venyvä juusto|i
M|hot-dog|Hodarin syöminen|i
M|toothbrush|Hammaslanka|i
M|spectacles|Huono näkö
M|human-ear|Huonokuuloinen|i
M|phone|Huono kenttä|i
M|tv-remote|Kanavasurffailu|i
M|retro-controller|Pelaaminen|i
M|headphones|Kuulokkeet päässä|i
M|photo-camera|Ryhmäkuva
M|clapperboard|Hidastettu elokuva
M|stopwatch|Pikakelaus
M|mirror-mirror|Peilikuva
M|stone-bust|Liikkumaton patsas
M|windsock|Vastatuuli
M|umbrella|Nurin kääntynyt sateenvarjo
M|raining|Lätäkköön hyppääminen
M|boots|Jumissa mudassa
M|locked-door|Lukossa oleva ovi
M|elevator|Täysi hissi
M|stairs|Raput ylös
M|escalator|Liukuportaat
M|shopping-cart|Kärryralli
M|snowboard|Lumilautatemppu
M|skateboard|Rullalautatemppu
M|skis|Pulkkailu
M|campfire|Kummitustarina|i
M|camping-tent|Teltan pystytys
M|fishing-hook|Iso saalis
M|binoculars|Lintubongari
M|treasure-map|Eksyminen
M|compass|Suunnistus
M|sleeping-bag|Makuupussi|i
*M|gingerbread-man|Piparkakkuukko
*M|snowman|Lumiukon rakentaminen yhdessä
*M|present|Lahjan ravistelu|i
K|ladybug|Leppäkerttu lentää
K|crab|Rapu nipistää
K|penguin|Pingviini ui
K|monkey|Apina kiipeää
K|elephant|Norsu kävelee
K|lion|Leijona nukkuu
K|frog|Sammakko nappaa kärpäsen
K|sheep|Lammas määkii
K|rabbit|Pupu syö porkkanaa
K|cat|Kissa venyttelee
K|sitting-dog|Koira heiluttaa häntää
K|chicken|Kana nokkii
K|bear-head|Karhu herää talviunilta
K|squirrel|Orava kerää käpyjä
K|duck|Ankkajono
K|owl|Pöllö huhuilee
K|snake|Käärme sihisee
K|fox|Kettu ja kana
K|kangaroo|Kenguru ja poikanen
K|rocket|Raketti nousee
K|steam-locomotive|Juna tunneliin
K|airplane|Lentokone laskeutuu
K|snowman|Lumiukko kävelee
K|ice-skate|Kaatuva luistelija
K|bubbles|Kuplavesi
K|balloons|Ilmapallo puhkeaa
K|toothbrush|Hampaiden pesu vauhdilla
K|sleepy|Väsynyt karhu
K|crown|Prinssi tanssii
K|ghost|Pikkukummitus
A|steering-wheel|Parkkipaikan etsiminen|i
A|smartphone|Videopuhelu|i
A|laptop|Tietokone jumittaa|i
A|coffee-cup|Liian kuuma kahvi|i
A|newspaper|Ristikko|i
A|shopping-cart|Kaupan jono
A|cooking-pot|Ylikiehuva kattila
A|broom|Imurin kanssa tanssi
A|car-wheel|Auton työntäminen
A|key|Lukossa oleva auto
A|hand-saw|Laudan sahaaminen
A|paint-brush|Taulun maalaaminen
A|fishing-pole|Kalan karkaaminen
A|golf-flag|Golfpallon etsiminen
A|weight-lifting-up|Kuntosalilla|i
A|wood-pile|Puiden kantaminen
A|sewing-needle|Langan pujottaminen|i
A|scissors|Hiusten leikkaus
A|baby-face|Vaipanvaihto
A|alarm-clock|Myöhässä töistä
M|soccer-ball|Maalin tuuletus
M|hockey|Salibandy
M|tennis-racket|Pöytätennis
M|bowling-pin|Kaato keilauksessa
M|jumping-rope|Narun pyöritys
M|skis|Mäkihyppy
M|ice-skate|Pirueetti
M|horse-head|Esteratsastus
M|swimfins|Sukeltaminen
M|surf-board|Aallon odotus
M|camping-tent|Telttaretki|i
M|campfire|Tulen sytytys|i
M|mountain-climbing|Kiipeilyseinä
M|magic-hat|Katoamistemppu
M|clown|Banaanin päällä liukastuminen
M|juggler|Kolme palloa ilmassa
M|vintage-robot|Robotti juhlissa
M|ghost|Kummitustalo
M|dinosaur-rex|Dinosauruksen karjaisu
M|sunflower|Kukan kasvaminen
M|snowing|Ensilumi
M|umbrella|Sateessa juoksu
M|ice-cream-cone|Jäätelö putoaa
M|pizza-slice|Pizzan heittely
M|popcorn|Romanttinen elokuva|i
M|microphone|Laulukilpailu
M|drum|Marssiorkesteri
M|guitar|Serenadi
M|photo-camera|Muotokuva|i
M|mirror-mirror|Hiusten laitto|i
K|frog|Sammakko hyppää
K|snail|Etana kiirehtii
K|monkey|Apina kiipeää puuhun
K|owl|Pöllö kääntää päätään|i
K|crab|Rapu kävelee sivuttain
K|kangaroo|Kenguru hyppii
K|penguin|Pingviini liukuu jäällä
K|snowman|Lumiukko sulaa|i
K|ice-cream-cone|Jäätelö sulaa käteen|i
K|rocket|Raketti lähtee avaruuteen
K|dinosaur-rex|Dinosaurus karjuu
K|ghost|Kummitus säikäyttää
K|fishing-pole|Kalastaja saa hauen
K|balloons|Ilmapallo karkaa
A|steering-wheel|Taskuparkkeeraus ahtaaseen ruutuun|i
A|smartphone|Puhelin hukassa laukussa|i
A|alarm-clock|Herätyskello soi aamuviideltä|i
A|vacuum-cleaner|Imurin johto loppuu
A|shopping-cart|Ostoskärryn pyörä jumittaa
A|umbrella|Sateenvarjo kääntyy tuulessa
A|weight-lifting-up|Kuntosalin ensimmäinen kerta
A|tv-remote|Kaukosäädin on hukassa|i
A|suitcase|Liian täysi matkalaukku
A|hot-surface|Liian kova löyly|i
*A|ladder|Jouluvalojen ripustaminen tikkailla
A|laptop|Mykistetty etäpalaveri|i
A|saucepan|Letun kääntäminen ilmassa
M|skis|Hiihtäminen ylämäkeen
M|ice-skate|Luistelija kaatuu
M|canoe|Melominen kovassa tuulessa|i
M|sleeping-bag|Makuupussiin pujahtaminen
M|camping-tent|Teltan pystytys tuulessa
M|fly|Hyttynen surisee korvassa|i
M|guitar|Rokkitähti konsertissa
M|microphone|Karaokelaulaja
M|bowling-pin|Keilaaja saa kaadon
M|magic-hat|Kani taikurin hatusta
M|stairs-cake|Kakun kantaminen portaita
`;

export const SUTKAUS_RIVIT = `
Mitä dinosaurus sanoisi hammaslääkärille?
Huonoin aihe synttärijuhlille
Mitä löytyy robotin eväsrasiasta?
Uusi koulun oppiaine, jota kukaan ei halua
Mitä karhu ajattelee, kun se herää talviunilta?
Huonoin paikka piilosille
Mitä jääkaappi sanoisi, jos se osaisi puhua?
Hassuin syy myöhästyä koulusta tai töistä
Mikä oikeasti asuu sängyn alla?
Outo maku, jota jäätelökioskilla ei vielä ole
Mitä avaruusolento kysyisi ensimmäisenä?
Huonoin neuvo, jonka voi antaa
Mitä kuuluu lohikäärmeen aamurutiineihin?
Nimi kirjalle, jota kukaan ei osta
Mitä hevonen tekisi kännykällä?
Maailman surkein supervoima
Mitä vessapaperi ajattelee elämästään?
Uusi tapa tervehtiä naapuria
Mitä kuninkaan taskusta löytyy?
Huonoin lause aloittaa puhe häissä
Mitä peruna haluaa isona olla?
Asia, jota ei koskaan pitäisi heittää mummolan ikkunasta
Miksi kana oikeasti ylitti tien?
Mitä hyttynen kirjoittaisi päiväkirjaansa?
Uusi sääntö, jonka lapset keksisivät eduskuntaan
Mitä löysit sohvatyynyjen välistä?
Huonoin mahdollinen pizzatäyte
Mitä koira kertoo muille koirille meistä?
Salasana, jolla pääsee salaseuraan
Mitä patsas tekee yöllä, kun kukaan ei katso?
Maailman turhin museo
Mitä taikuri sanoo, kun temppu menee pieleen?
Mitä et halua kuulla lentokoneen kapteenilta?
Nimi uudelle planeetalle
Mitä viemärissä asuva krokotiili syö aamiaiseksi?
Huonoin mainoslause kahvilalle
Miksi lehmät oikeasti tuijottavat?
Mitä löytyy merirosvon pesukoneesta?
Outo harrastus, josta tulee ensi vuoden villitys
Mitä hammaskeiju tekee kaikilla hampailla?
Huonoin hetki alkaa laulaa
Mitä kummitus kirjoittaisi mökin vieraskirjaan?
Uusi nimi maanantaille
Mitä pingviini pyytää hotellin vastaanotosta?
Asia, jonka vaari väittää keksineensä
Mitä lumiukko tekee kesällä?
Huonoin elokuvan nimi ikinä
Mitä tapahtuu, jos painat punaista nappia?
*Mitä tontut tekevät tammikuussa?
*Huonoin joululaulun nimi
*Mitä porot juttelevat matkalla?
*Mitä löytyy joulukalenterin 25. luukusta?
Mitä kummitus tekee vapaapäivänään?
Huonoin nimi ravintolalle
Mitä sanoisi puhuva vessanpönttö?
Uusi karkkimaku, jota kukaan ei uskalla maistaa
Mihin jättiläinen käyttää meidän autoa?
Miksi opettaja kutsuttiin rehtorin puhutteluun?
Mitä kana kirjoittaisi lomakorttiin?
Huonoin aika soittaa trumpettia
Mitä merirosvo toivoo syntymäpäivälahjaksi?
Uusi liikennemerkki: mistä se varoittaa?
Mitä tapahtuu suljetun jääkaapin sisällä?
Huonoin syy herättää koko perhe
Mitä apina tekisi ensimmäisenä työpäivänään?
Maailman lyhin kauhutarina
Mitä hammasharja sanoisi illan päätteeksi?
Miltä maailman oudoin hajuvesi tuoksuu?
Mitä etana huutaa, kun sillä on kiire?
Asia, jota ei saa sanoa kampaajalle
Mitä salaseura tekee meidän kellarissa?
Huonoin paikka torkahtaa
Mitä siili toivoo tähdenlennolta?
Uusi ominaisuus, joka puhelimesta vielä puuttuu
Mitä vaari tekisi, jos hänestä tulisi supersankari?
Huonoin asia, jonka voi unohtaa kotiin
Mitä lohikäärmeen hammaslääkäri sanoo?
Vuoden turhin uutinen
Mitä tyyny kuulee joka yö?
Huonoin mahdollinen opas viidakkoretkelle
Mitä mummi vastaisi, jos avaruusolento soittaisi ovikelloa?
Uusi ennätys, jonka meidän perhe voisi tehdä
Mitä sanoisit karhulle, joka istuu sohvallasi?
Hissin kolmas nappi: mihin se vie?
Mitä leijona pyytää kampaajalta?
Huonoin harrastus kerrostalossa
Mitä koulun ruokajonossa ei koskaan kuulla?
Maailman laiskimman supersankarin nimi
Mitä löytyi vanhasta aarrearkusta?
Uusi sana, joka tarkoittaa makaronin putoamista lattialle
Mitä pesukone laulaa, kun kukaan ei kuule?
Huonoin paikka avata sateenvarjo
Mitä dinosaurukset sanoivat viimeiseksi?
Outo löytö mummon käsilaukusta
Mitä robotti tekee, kun sillä on tylsää?
Huonoin mahdollinen joukkueen nimi
Miksi sammakko nauroi?
Mitä et halua löytää keitostasi?
Lause, joka pelastaa tylsät juhlat
Mitä kultakala muistaa eilisestä?
Huonoin idea kesämökillä
Mitä pilvet juttelevat keskenään?
Asia, jota naapurin koira osaa paremmin kuin me
Uusi huvipuistolaite, johon kukaan ei jonota
Mitä tapahtuu, jos syöt kymmenen pullaa peräkkäin?
Huonoin viesti pullopostissa
Mitä peikko tekee hammastahnalla?
Maailman hankalin tapa tehdä voileipä
Mitä kello ajattelee maanantaiaamuna?
Nimi elokuvalle, jonka pääosassa on peruna
Mitä hiiri kertoo kissasta kavereilleen?
Uusi sääntö, joka tekisi jalkapallosta hauskempaa
Mitä kummaa löytyi koulun katolta?
Huonoin mahdollinen salainen agentti
Mitä puu ajattelee, kun sitä halataan?
Miten saat torakan lähtemään kohteliaasti?
*Mitä kuusi sanoo, kun se tuodaan sisälle?
*Huonoin paikka piilottaa joululahja
*Mitä Joulupukki tekee juhannuksena?
*Uusi joululaatikko, jota kukaan ei syö
Mitä kissa kirjoittaisi ruokapalautteeseen?
Huonoin mahdollinen nimi veneelle
Mitä jäätelö pelkää eniten?
Mikä on robotin lempiruoka?
Mitä tapahtuu, jos sanot taikasanan väärin?
Hassuin asia, jonka voi löytää uima-altaasta
Mitä tonttu tekee kesälomalla?
Uusi olympialaji mummoille
Mitä peikko pakkaa matkalaukkuunsa?
Huonoin asia sanoa ensimmäisenä päivänä uudessa työssä
Mitä tuuli kuiskaa puille?
Mitä hai syö syntymäpäivänään?
Huonoin hetki aivastaa
Mitä kummitus ostaa kaupasta?
Uusi sana kutiaville sukille
Mitä kaukosäädin tekee, kun se katoaa?
Maailman tylsin supersankari
*Mitä lumiukko toivoo joululahjaksi?
Mitä tapahtui, kun leijona meni kouluun?
Huonoin mahdollinen piilopaikka aarteelle
Mitä kenkä sanoo sukalle?
Uusi tapa sanoa hyvää huomenta
Mitä papukaija oppi mummolta?
Mitä löytyy kuun takapuolelta?
Huonoin mahdollinen synttärilahja opettajalle
Mitä pingviini haluaisi kokeilla kerran elämässään?
Mitä vaarin taskusta löytyy aina?
Maailman huonoin ruokaresepti
Mitä lehmät tekevät yöllä?
Mitä sanotaan, kun hissi pysähtyy kerrosten väliin?
Uusi peli, jota pelataan sukilla
Mitä tapahtuu, jos maistat sadun taikaomenaa?
Huonoin mahdollinen kotieläin kerrostaloon
Mitä haamut tekevät saunassa?
Mitä naapurin kissa ajattelee meistä?
Mitä tekisit, jos olisit päivän ajan pyykkikone?
Huonoin lause, jolla aloittaa satu
Mitä etana sanoo, kun se ohittaa kilpikonnan?
Mitä keksii robotti, joka on keksijä?
Uusi lempinimi Kuulle
Mitä tapahtuu, kun painat hissin kaikkia nappeja?
Huonoin vaate hiihtoretkelle
Mitä pöllö kysyy aina?
Mitä merenneito tekisi, jos saisi jalat päiväksi?
Mitä juusto sanoo valokuvassa?
Uusi tapa matkustaa kouluun
Mitä kuu ajattelee, kun aurinko nousee?
Mitä dinosaurus tekisi supermarketissa?
Huonoin paikka pitää kesäjuhlat
Mitä hampurilainen pelkää?
Mitä lohikäärme laittaa leivän päälle?
Keksi laji, jossa tarvitaan pallo, kolme kanaa ja trampoliini
Mitä vauva oikeasti sanoo itkiessään?
Huonoin mahdollinen nimi pizzeriaksi
Mitä maanantai tekee viikonloppuna?
Mitä postinkantaja ei uskalla jakaa?
Mitä tapahtuu, jos joku keksii kuplivan maidon?
Huonoin ennustus horoskoopissa
Mitä supersankari tekee, kun ei tarvitse pelastaa ketään?
Mitä tapahtui sukalle, joka katosi pesukoneeseen?
Uusi sääntö kotiin, jonka keksisi lemmikki
Mitä kirahvi sanoo hississä?
Mitä tapahtuu, kun lumiukko muuttaa Afrikkaan?
*Huonoin mahdollinen lahja Joulupukille
Mitä merirosvo sanoo, kun hän eksyy kauppakeskukseen?
Mitä kuuluu muurahaisen aamuun?
Maailman hassuin käyntikortti
Mitä nalle tekee, kun lapset ovat koulussa?
Mitä hevonen pyytää kampaajalta?
Uusi laulu, jota kukaan ei halua kuulla
Mitä jääkarhu tekee helteellä?
Huonoin syy olla tulematta juhliin
Mitä kärpänen ajattelee ikkunasta?
Mitä vuoristorata kirjoittaa päiväkirjaansa?
Mitä sinä myisit kioskissa Kuussa?
Uusi nimi kurahousuille
Mitä tapahtui, kun avasit vanhan kirjan?
Huonoin harrastus kirjastossa
Mitä lammas laskee, kun ei saa unta?
Mitä löytyy ninjan reppusta?
Mitä vessanpönttö toivoo syntymäpäivälahjaksi?
Uusi juhlapäivä, jota kaikki odottavat
Mitä mustekala tekee kahdeksalla kädellään?
Huonoin paikka avata jäätelökioski
Mitä peruna sanoo uunissa?
Mitä kissa tekee, kun omistajat lähtevät lomalle?
Huonoin neuvo uudelle pyöräilijälle
Mitä on maailman pienimmässä museossa?
Uusi ammatti, jota ei vielä ole
Mitä avaruusolento luulee saunasta?
Mitä kuuluu, kun televisio puhuu itsekseen?
Huonoin ruoka hääpäivänä
Mitä kana sanoo, kun se löytää kultamunan?
Mitä pyykkipoika tekee vapaa-ajallaan?
Maailman pisin jono: mitä siellä jonotetaan?
Mitä possu toivoo saunaan?
Uusi nimi pullalle
Mitä tapahtuu, kun koira oppii puhumaan?
Huonoin asia, jonka voi pudottaa järveen
Mitä hämähäkki kutoo verkkoonsa?
Mitä keittiön vaaka ajattelee jouluna?
Mitä lempilelusi sanoisi sinulle?
Huonoin mahdollinen talon väri
Mitä kotka näkee ylhäältä?
Mitä tapahtuu, jos kaikki puhuvat vain laulaen?
Uusi keksintö laiskoille
Mitä nukkumatti tekee aamulla?
Mitä löytyy lohikäärmeen tavaravarastosta?
Huonoin nimi hevoselle
Mitä uuni sanoo pullalle?
Mitä ankka sanoo, kun se oppii hiihtämään?
Mitä vaari keksi nuorena?
Maailman lyhin uutinen
Mitä kana näkee unessa?
Huonoin mahdollinen joululaulu
Mitä tapahtuu metsässä, kun kaikki nukkuvat?
Uusi nimi auringolle
Mitä karhu kirjoittaa kauppalistaan?
Mitä kummitus sanoo, kun se pelästyy?
Huonoin asu häihin
Mitä löytyy mummon kellarista?
Mitä kuuluu jänikselle, kun se myöhästyy?
Uusi urheilulaji saunassa
Mitä kenguru pitää taskussaan?
*Mitä porot puuhaavat joulun jälkeen?
*Mitä tontut syövät aamupalaksi?
*Huonoin paikka piilottaa joulukinkku
*Mitä joulukuusi ajattelee tammikuussa?
Mitä tapahtuu, kun kaikki lelut heräävät yöllä?
Huonoin mahdollinen nimi kissalle
Mitä vaari sanoo tietokoneelle?
Mitä löytyy lumiukon taskusta?
Keksi nimi sammakon ravintolalle
Mistä hiekkalaatikon ämpäri haaveilee?
Mitä tapahtuu, kun koira saa puhelimen?
Huonoin mahdollinen nimi ravintolalle Kuussa
Mitä vaari tekisi, jos hän olisi robotti?
Mitä löytyy maailman sotkuisimmasta laatikosta?
Mitä lohikäärme ostaa apteekista?
Uusi nimi suklaalevylle, jota ei kukaan halua
Mitä kummitus pyytää joululahjaksi?
Mitä kaukosäädin näkee sohvan alla?
Mitä tapahtuu, jos pingviini lähtee lomalle Afrikkaan?
Huonoin mahdollinen jäätelön nimi
Mitä peikot leikkivät?
Mitä possu kirjoittaa päiväkirjaansa?
Mitä hiiri sanoo, kun se löytää juustovuoren?
Uusi taito, jonka haluaisit robotille opettaa
Mitä tapahtuu, jos kaikki kengät katoavat yhtä aikaa?
Mitä sinä myisit kirpputorilla avaruusolennoille?
Huonoin nimi koululle
Mitä jänis näkee unessaan?
Mitä kirahvi syö aamupalaksi?
Mitä lumiukko kertoo lapsilleen?
Mitä tapahtuu, jos kissa saa supervoiman?
Uusi sääntö jalkapalloon
Mitä mummo tekee, kun kukaan ei katso?
Mitä löytyy merirosvon jääkaapista?
Mitä kenguru pakkaa pussiinsa lomalle?
Mitä tapahtuu, kun kana munii kultamunan kaupassa?
Huonoin hetki soittaa ovikelloa
Mitä vuohi tekee kirjastossa?
Mitä jättiläinen kirjoittaa ostoslistaan?
Uusi juoma, jota myydään vain sateella
Mitä tapahtuu, jos puhut lehmälle englantia?
Mitä tonttu tekee, kun se eksyy?
Mitä löytyy maailman suurimmasta sukasta?
Mitä etana tekee lomalla?
Mitä hevonen ajattelee, kun se katsoo televisiota?
Huonoin mahdollinen koriste kakkuun
Mitä tapahtuu, kun pöllö menee aamuvuoroon?
Uusi nimi metsälle
Mitä hammasharja haaveilee?
Mitä tapahtuu, kun lattia muuttuu laavaksi?
Mitä lohikäärme laulaa suihkussa?
Huonoin mahdollinen kotitehtävä
Mitä ankka sanoo lääkärissä?
Mitä vaarin vanha auto kertoisi, jos osaisi puhua?
Uusi keksintö, joka ratkaisee sotkuisen huoneen
Mitä tapahtuu, jos kaikki sanat vaihtuvat lauluksi?
Mitä nalle tekee yöllä?
Mitä susi sanoo, kun se on kohtelias?
Huonoin paikka säilyttää jäätelöä
Mitä robotti haluaa olla isona?
Mitä löytyy kuun kellarista?
Mitä tapahtuu, jos puut alkavat kävellä?
Uusi nimi juhannukselle
Mitä mustekala tekee kahdeksalla sukalla?
Mitä kissa sanoisi omistajalleen, jos se saisi sanoa yhden lauseen?
Huonoin asia sanoa hääpuheessa
Mitä lammas laulaa?
Mitä tapahtuu, jos sataa karkkia?
Mitä pyykkikori ajattelee?
Mitä prinsessa tekee arkipäivänä?
*Mitä Joulupukin porot tekevät kesällä?
*Mitä tonttu laittaa omaan joulusukkaansa?
*Mitä pingviini toivoisi joululahjaksi?
Uusi talviolympialaji, jota kukaan ei vielä harrasta
Mitä hiiri kirjoittaa päiväkirjaansa?
Mitä lehmät juttelevat keskenään laitumella?
Mitä sanoisit, jos tapaisit dinosauruksen bussipysäkillä?
Uusi jäätelömaku, jota kukaan ei osta
Mitä kirahvi pelkää?
Huonoin asia, jonka voi pakata retkelle
Maailman tylsin supervoima
Mitä merirosvo pitää taskussaan?
Huonoin paikka nukkua yönsä
Uusi sääntö kouluun, jota kaikki rakastaisivat
Huonoin lahja opettajalle
Mitä lohikäärme syö aamupalaksi?
Nimi uudelle karkille
Huonoin asia sanoa uimahallissa
Uusi laji, jota kesämökillä kilpaillaan
Mitä mummon kissa tekee, kun kukaan ei katso?
Mitä hevonen tilaa kahvilasta?
Huonoin asia, jonka voi löytää taskustaan
Mitä vanha sohva kertoisi, jos osaisi puhua?
Mitä sanoisit, jos lehmä tulisi koulun ovelle?
Mitä apina tekee kirjastossa?
Mitä peikko pitää aarteenaan?
Nimi uudelle tanssille
Mitä vauva ajattelisi aikuisista, jos osaisi puhua?
Huonoin asia tuoda näytä ja kerro -tunnille
*Mitä tonttu tekee, kun pakkasta on 30 astetta?
Huonoin syy myöhästyä koulusta
Mitä sanoisit, jos koirasi alkaisi puhua?
Huonoin kakku synttäreille
Huonoin asia keksiä keskellä yötä
Mitä ankka sanoo, kun se on vihainen?
Uusi lelu, jota kukaan ei tarvitse
Mitä sanoisit, jos kuu putoaisi takapihalle?
Mitä karhu ostaisi kaupasta?
Mitä löytyy jättiläisen taskusta?
Mitä varpunen kertoo muille varpusille?
Huonoin asia laulaa häissä
Mitä kirjahylly ajattelee kirjoista?
Mitä noita tekee, kun luuta hajoaa?
Huonoin idea perheen yhteiseksi harrastukseksi
Mitä siili sanoo, kun se halaa?
Uusi vuodenaika neljän muun lisäksi
Huonoin mahdollinen lahja isovanhemmalle
Mitä tonttu tekee, kun kukaan ei katso?
Mitä pingviini pakkaa lomalle?
Huonoin mahdollinen nimi saunalle
Mitä robotti toivoo lahjaksi?
Uusi urheilulaji talviolympialaisiin
Mitä hirvi sanoo, kun se näkee auton?
Mitä kaupan kassakone sanoisi, jos se osaisi puhua?
Mitä mummolan jääkaapista löytyy aina?
Uusi sana, jonka pitäisi olla suomen kielessä
Mitä koira kirjoittaisi päiväkirjaansa?
Huonoin neuvo uudelle koululaiselle
Mitä avaruusolento ihmettelisi Suomessa eniten?
Mitä kuusi ajattelee, kun se kannetaan sisälle?
Uusi nimi karjalanpiirakalle
Mitä kala sanoo, kun se näkee madon koukussa?
Mitä tapahtuu, jos kiuas alkaa laulaa?
Mitä sukka sanoo, kun sen pari katoaa?
Uusi supersankari, joka asuu Suomessa
Mökin ainoa sääntö
Huonoin mahdollinen nimi kaupungille
Mitä aivastus sanoisi, jos se osaisi puhua?
Mitä kahvinkeitin tekee, kun kaikki nukkuvat?
Mitä muurahainen sanoisi norsulle?
Uusi syy myöhästyä koulusta
Oikea syy siihen, että kissa pudottaa tavaroita pöydältä
Mitä Kuussa myydään matkamuistoksi?
Uusi lautapeli, jota kukaan ei ymmärrä
Mitä lumi sanoo, kun se sulaa?
Mitä kurkku haaveilee?
Uusi juhlapäivä, jota vietetään vain meidän suvussa
Mitä peruna tekee viikonloppuna?
*Mitä joulukinkku ajattelee aattoaamuna?
`;

export const LAUSE_RIVIT = `
Lempivuodenaikani on ____
Jos saisin olla päivän joku muu, olisin ____
Salaa tykkään ____
Paras ruoka maailmassa on ____
Viimeksi nauroin, kun ____
Jos löytäisin aarteen, siinä olisi ____
Kesällä parasta on ____
Minun mielestäni kaikilla pitäisi olla ____
Pahin haju, jonka tiedän, on ____
Lapsena luulin, että ____
Isona haluan tai halusin olla ____
En osaa yhtään ____
Jos keksisin uuden juhlapäivän, silloin ____
Minun on vaikea vastustaa ____
Lempivärini tuo mieleen ____
Taskustani löytyy usein ____
Jos saisin yhden taikaesineen, se olisi ____
Olen hyvä piilottamaan ____
Maailman kaunein paikka on ____
Aamulla ensimmäiseksi ajattelen ____
Jos menisin avaruuteen, ottaisin mukaan ____
Minua jännittää ____
Paras elokuva on ____
Jos olisin opettaja, opettaisin ____
Lempieläimeni on ____
Viimeksi pelästyin, kun ____
Jos minulla olisi robotti, se saisi ____
En ole koskaan ____
Saunassa parasta on ____
Olen ylpeä siitä, että ____
Pyöräretkelle ottaisin evääksi ____
Outo tapani on ____
Jos saisin syödä vain yhtä ruokaa, se olisi ____
Minulla olisi aina aikaa ____
Haluaisin tavata ____
Jos kirjoittaisin kirjan, se kertoisi ____
Hauskin sana on ____
Vihaan, kun joku ____
Jos minulla olisi siivet, lentäisin ____
Paras tapa viettää sunnuntai on ____
Lempileluni on tai oli ____
Jos puhuisin eläinten kieltä, juttelisin ____
Suurin saavutukseni on ____
Kaupasta ostan aina ____
Jos saisin vaihtaa nimeni, se olisi ____
Minulta kysytään usein ____
Jos saisin rakentaa mitä vain, rakentaisin ____
Huonoin ostokseni on ollut ____
Minua rauhoittaa ____
Jos olisin ruoka, olisin ____
Kotona parasta on ____
Jos saisin jäädä yhteen ikään, se olisi ____
Minusta tuntuu hassulta ____
Osaisinpa ____
Jos olisin kuuluisa, se johtuisi siitä, että ____
Lempilauluni on ____
En lähde matkalle ilman ____
Jos saisin lopettaa yhden asian, se olisi ____
*Joulun paras ruoka on ____
*Paras joulumuistoni on ____
*Jos olisin tonttu, tehtäväni olisi ____
Maailman paras ääni on ____
Jos saisin lentää minne vain, lentäisin ____
Sadepäivänä parasta on ____
Jos olisin supersankari, nimeni olisi ____
Minusta on ihanaa, kun joku ____
Jos voisin puhua yhden huonekalun kanssa, se olisi ____
Ennen nukkumaanmenoa ____
Jos perustaisin yhtyeen, sen nimi olisi ____
Parhaat eväät retkellä ovat ____
Jos löytäisin satasen maasta, ____
Minut tunnistaa siitä, että ____
Jos saisin yhden toivomuksen, toivoisin ____
Lumessa parasta on ____
Pienenä pelkäsin ____
Jos olisin opettaja, antaisin läksyksi ____
Minun mielestäni turhin keksintö on ____
Unissani olen usein ____
Jos saisin keksiä uuden jäätelömaun, se olisi ____
Minun huoneessani on aina ____
Haluaisin nähdä joskus omin silmin ____
Jos olisin merirosvo, ryöstäisin ____
Kun kukaan ei näe, ____
Jos olisin sää, olisin ____
Vaikein asia aamulla on ____
Jos olisin kulkuneuvo, olisin ____
Hauskin nimi lehmälle olisi ____
Minua harmittaa, jos ____
Jos saisin opettaa koiralle yhden tempun, se olisi ____
Paras paikka piiloutua on ____
Jos minulla olisi aikakone, matkustaisin ____
Minusta parasta saunan jälkeen on ____
Jos saisin valita tämän illan ruoan, se olisi ____
Olen joskus rikkonut ____
Jos olisin kirja, nimeni olisi ____
Minulle tulee nälkä, kun näen ____
En ymmärrä, miksi ihmiset ____
Jos saisin keksiä uuden lain, kaikkien pitäisi ____
Lempiherkkuni elokuvan aikana on ____
Jos saisin vieraaksi kenet tahansa, kutsuisin ____
Olen kerran eksynyt ____
Jos olisin soitin, olisin ____
Paras vitsi kertoo ____
Jos muuttaisin toiseen maahan, se olisi ____
Minulla on kotona liian monta ____
Jos meille tulisi uusi lemmikki, haluaisin ____
Huonoin paikka nukkua on ____
Jos voittaisin kultamitalin, lajini olisi ____
Kaikkein mukavin vaate on ____
Jos minusta tehtäisiin patsas, se pitäisi kädessään ____
Viimeksi opin ____
Jos minulla olisi häntä, se olisi ____
Minun superherkkuni leivän päällä on ____
Jos talossani olisi salainen huone, siellä olisi ____
Tylsässä jonossa minä ____
Jos saisin maalata kotitaloni uudelleen, siitä tulisi ____
Parasta viikonlopussa on ____
Jos voisin pysäyttää ajan, ____
Ennen kuin täytän sata vuotta, haluan ____
Lempikirjani tai lempisatuni on ____
Jos minut kutsuttaisiin kuninkaan luo, pukisin päälleni ____
Yllättävän hyvää on ____
Jos jäisin hissiin, haluaisin seurakseni ____
Minun ikioma taikasanani olisi ____
Syksyssä parasta on ____
Jos olisin kasvi, olisin ____
Minulta puuttuu vielä ____
Jos saisin suunnitella koulupäivän, ____
Maailman oudoin ääni on ____
Jos olisin mauste, olisin ____
Pahinta, mitä pyykkikoneesta voi löytyä, on ____
Jos kirjoittaisin laulun, se kertoisi ____
Kun soitetaan lempimusiikkiani, ____
Vahvin muistoni kesälomalta on ____
Jos olisin merenpohjassa asuva otus, söisin ____
Hienoin asia, jonka olen itse tehnyt, on ____
Jos tulisin kouluun tai töihin eläimen selässä, se olisi ____
Mielestäni kaikkien pitäisi kerran elämässä ____
Jos keksisin uuden urheilulajin, siinä heitettäisiin ____
Kylmin paikka, jossa olen ollut, on ____
Jos kotini seinät osaisivat puhua, ne sanoisivat ____
Iltapalaksi sopii parhaiten ____
Jos olisin noita, muuttaisin ____
Minulle sopisi parhaiten työ, jossa ____
Salainen reseptini on ____
*Jouluaattona odotan eniten ____
*Jos saisin koristella kuusen miten vain, laittaisin siihen ____
*Outo asia, joka sopisi joulupöytään, on ____
Maailman paras välipala on ____
Jos saisin keksiä uuden eläimen, se olisi ____
Paras paikka lukea on ____
Pihalla tykkään eniten ____
Jos minulla olisi oma laiva, sen nimi olisi ____
Jos saisin olla päivän ajan näkymätön, menisin ____
Kauppareissulla otan aina ____
Lempiharrastukseni on ____
Jos voisin muuttaa yhden asian kotonani, ____
Minulle tärkein asia aamulla on ____
Kun on tylsää, minä ____
Jos saisin uuden huoneen, siellä olisi ____
Jos saisin valita kaikkien illallisen, söisimme ____
Paras kesäleikki on ____
Lempisanani on ____
Minua hävettää vähän, kun ____
Kun olen iloinen, minä ____
Jos keksisin uuden pelin, siinä pitäisi ____
Paras paikka nukahtaa on ____
Jos voisin vaihtaa paikkaa jonkun kanssa päiväksi, se olisi ____
Kaikkein mukavinta on, kun ____
Pahimmasta päivästäni muistan, että ____
Ylpein olen ____
Jos menisin sirkukseen, esitykseni olisi ____
Maailman paras haju on ____
Lempivuorokaudenaikani on ____
Jos saisin rakentaa puistoon jotain, se olisi ____
Jos olisin keksijä, keksisin ____
Inhokkiruokani on ____
Minusta on hauska nähdä, kun ____
Jos saisin oman jäätelöauton, myisin ____
Haluaisin joskus matkustaa ____
Lempiviikonpäiväni on ____
Paras retki, jolla olen ollut, oli ____
Jos voisin puhua yhden kuuluisan ihmisen kanssa, kysyisin ____
Joulun jälkeen odotan ____
Jos olisin taikuri, temppuni olisi ____
Minulla ei ole koskaan tarpeeksi ____
Jos saisin olla elokuvassa, roolini olisi ____
Kun sataa, haluan ____
Jos saisin uuden lempinimen, se olisi ____
Pidän eniten äänestä, joka ____
Jos minulla olisi lohikäärme, se ____
Tänään haluaisin ____
Jos saisin olla yhden päivän opettaja, tunnilla ____
Minua jännittää, kun ____
Kun olin pieni, halusin aina ____
Paras lahja, jonka olen antanut, on ____
Jos rakentaisin majan, se olisi ____
En jaksa koskaan ____
Lempiruoka-aineeni on ____
Paras urheilulaji on ____
Jos keksisin superhahmon, sen voima olisi ____
Paras temppu, jonka osaan, on ____
Jos voisin hengittää veden alla, ____
Jos saisin päättää perheen lomasta, menisimme ____
Lempikarkkini on ____
Rauhoittavin ääni on ____
Jos saisin vaihtaa yhden ruoan väriä, ____
Paras tapa juhlia on ____
Jos olisin lintu, laulaisin ____
Jos kotimme olisi laiva, minä olisin ____
Isona minulla on oma ____
Kalleinta, mitä olen rikkonut, oli ____
Jos olisin vuodenaika, olisin ____
Jos saisin valita, kaikki kulkisivat ____
Viimeksi tein jotain uutta, kun ____
Jos saisin valita tämän illan musiikin, kuuntelisimme ____
Jos saisin uuden taidon heti, se olisi ____
Hassuin asia, jonka olen nähnyt, on ____
Paras kirjan tai elokuvan hahmo on ____
Talvessa parasta on ____
Jos keksisin uuden juoman, siinä olisi ____
Paras tapa herätä on ____
Pelaan mieluiten ____
Jos asuisin metsässä, tekisin päivisin ____
Jos voisin muuttaa tämän päivän säätä, ____
Jos minulla olisi vapaa päivä, ____
Kotimme hauskin esine on ____
Jos olisin ruokakaupan omistaja, myisin ____
Jos voisin kutsua yhden eläimen kylään, kutsuisin ____
Paras paikka Suomessa on ____
Jos minulla olisi kaksi tuntia lisää, ____
Haluaisin olla hyvä ____
Jos keksisin uuden juhlapäivän nimen, se olisi ____
Minulle sanotaan usein, että ____
Jos maailmassa olisi vain yksi väri, toivoisin sen olevan ____
Kun joku on surullinen, minä ____
Jos tulisin kuuluisaksi, haluaisin, että ____
Paras keksintö on ____
Jos osaisin taikoa, taikoisin ____
Viimeksi tein jotain rohkeaa, kun ____
Jos olisin huonekalu, olisin ____
Jos saisin syödä jäätelöä milloin vain, söisin sitä ____
Jos asuisin Kuussa, ikävöisin eniten ____
Mieluiten istun ____
Jos minusta kirjoitettaisiin satu, sen nimi olisi ____
Jos saisin opettaa kaikille yhden asian, se olisi ____
Paras tapa viettää sadepäivää on ____
Jos voisin herätä minne vain, heräisin ____
Ikävin kotityö on ____
Jos lemmikkini voisi puhua, se valittaisi ____
Kun kuulen sanan kesä, ajattelen ____
Jos olisin kasvi puutarhassa, olisin ____
Lempiasuni on ____
Jos voisin keksiä uuden karkin, se maistuisi ____
Paras paikka piknikille on ____
Haluaisin tietää, miksi ____
Minua naurattaa, kun joku ____
Jos minun pitäisi esiintyä nyt, esittäisin ____
Jos olisin rakennus, olisin ____
Jos saisin valita, asuisin ____
Kesällä haluan aina ____
Jos voisin muuttua eläimeksi päiväksi, menisin ____
Jos maailmassa ei olisi sähköä, tekisin ____
Mieluiten syön aamupalaksi ____
Jos saisin uuden harrastuksen, se olisi ____
Jos olisin sääennustaja, lupaisin ____
Paras piirrettävä asia on ____
Jos voisin keksiä uuden koulun säännön, ____
Unelmieni mökillä olisi ____
Jos olisin tähti, loistaisin ____
Jos voisin palata yhteen päivään, se olisi ____
Jos rakentaisin robotin, sen nimi olisi ____
Paras herkku saunan jälkeen on ____
Minulla menee aina kauan ____
Jos olisin muusikko, soittaisin ____
Jos saisin olla eläintarhan hoitaja, hoitaisin ____
Paras talvipäivä on, kun ____
Jos voisin valita lempparikirjaimen, se olisi ____
Jos saisin nimetä tähden, nimeäisin sen ____
Jos olisin sirkustaiteilija, osaisin ____
Mukavin ääni on ____
Jos voisin keksiä uuden sään, se olisi ____
Paras paikka kotona on ____
Jos maailmassa olisi vielä yksi vuodenaika, se olisi ____
Jos minulla olisi oma kauppa, se olisi täynnä ____
Jos voisin tehdä yhden asian paremmin, se olisi ____
Jos menisin aarteenetsintään, ottaisin mukaan ____
Kun pääsen kotiin, ensimmäisenä ____
Jos saisin uuden lelun, se olisi ____
Jos voisin lopettaa yhden äänen maailmasta, se olisi ____
Jos asuisin linnassa, minulla olisi ____
Jos keksisin uuden urheilulajin, se pelattaisiin ____
Lempilauluni sanat kertovat ____
Jos olisin keittiöväline, olisin ____
Paras pelikaveri on ____
Jos voisin osata yhtä kieltä heti, se olisi ____
Jos saisin uuden lempileikin, siinä ____
Hauskin juttu, joka meille on tapahtunut, on ____
Jos saisin oman saaren, sinne tulisi ____
Jos olisin dinosaurus, olisin ____
Jos voisin keksiä uuden värin, se olisi ____
Jos saisin olla kirjan päähenkilö, minä ____
Paras tapa saada hyvä mieli on ____
Jos voisin nukkua missä vain, nukkuisin ____
Jos voisin syödä vain yhtä hedelmää, se olisi ____
Jos olisin pilvi, näyttäisin ____
Minusta on ihanaa, kun on ____
Jos saisin valita kaikille saman pipon, siinä olisi ____
Jos voisin keksiä uuden huvipuistolaitteen, se ____
Jos isovanhemmat olisivat lapsia, he tekisivät ____
Paras muisto tältä vuodelta on ____
Jos voisin kutsua juhliin kenet tahansa, juhlissa olisi ____
*Jouluna tärkeintä on ____
*Jos saisin olla tonttu päivän, ____
*Paras jouluherkku on ____
Jos saisin keksiä uuden lelun, se ____
Paras hetki päivässä on ____
Jos saisin valita, menisimme huomenna ____
Jos osaisin puhua kasveille, kysyisin ____
Pidän eniten vaatteista, joissa on ____
Jos voisin muuttaa yhden säännön lempipelissäni, ____
Jos saisin oman tv-ohjelman, siinä ____
Jos minulla olisi oma vuori, sen nimi olisi ____
Paras ääni aamulla on ____
Jos eläimet osaisivat puhua, kysyisin ensin ____
Jos saisin viedä kouluun tai töihin yhden eläimen, se olisi ____
Iltaisin tykkään ____
Jos olisin keksijä, ensimmäinen keksintöni olisi ____
Jos saisin muuttaa yhden laulun sanat, ____
Paras paikka katsella tähtiä on ____
Jos voisin valita oman supervoiman, se olisi ____
Jos saisin rakentaa oman huvipuiston, siellä olisi ____
Jos olisin kirjailija, kirjoittaisin kirjan ____
Jos olisin lumiukko, toivoisin ____
Paras tapa kuluttaa lauantaiaamu on ____
Jos voisin puhua tulevaisuuden itselleni, sanoisin ____
Jos saisin maalata minkä tahansa, maalaisin ____
Jos voisin keksiä uuden eläimen, sillä olisi ____
Tykkään kuunnella, kun joku ____
Jos minulla olisi rajattomasti aikaa, ____
Jos kodissamme olisi liukumäki, se menisi ____
Kesäloman paras hetki on ____
Paras ruoka retkellä on ____
Jos voisin oppia soittamaan heti, soittaisin ____
Jos olisin säätiedottaja, ennustaisin huomiseksi ____
Jos saisin keksiä uuden leikin, sen nimi olisi ____
Jos voisin muuttaa yhden eläimen värin, ____
Jos saisin olla kapteeni, laivani nimi olisi ____
Jos minulla olisi taikasauva, ____
Hauskin asia talvessa on ____
Jos saisin valita kaikille saman harrastuksen, se olisi ____
Paras tapa saada toinen nauramaan on ____
Jos voisin asua missä tahansa kirjassa, asuisin ____
Jos voisin vaihtaa yhden asian koulussa tai töissä, ____
Jos olisin eläintarhan johtaja, ____
Jos saisin pitää yhden kesäpäivän ikuisesti, ____
Jos minusta tulisi kuningas tai kuningatar, ensimmäiseksi ____
Kun tulen kotiin, haluan nähdä ____
Jos voisin muuttaa yhden asian maailmassa, ____
Jos olisin taikuri, kadottaisin ____
Lempipaikkani mummolassa on ____
Jos saisin valita koko perheelle lemmikin, se olisi ____
Jos voisin muuttua yhdeksi päiväksi esineeksi, olisin ____
Jos saisin uuden huoneen, sen väri olisi ____
Paras tapa juhlia kevättä on ____
Jos keksisin uuden pullan, sen täyte olisi ____
Jos saisin olla puoli tuntia näkymätön, ____
Jos voisin lähettää postikortin kenelle tahansa, lähettäisin ____
Paras metsäretken eväs on ____
Jos joutuisin autiolle saarelle, rakentaisin ensin ____
Jos saisin keksiä uuden joukkueen nimen, se olisi ____
Jos voisin asua eläimen kodissa, valitsisin ____
Jos voisin herätä huomenna taitavana jossain, se olisi ____
Paras asia sateessa on ____
Jos olisin puu, olisin ____
Jos saisin keksiä uuden sanan, se tarkoittaisi ____
Jos saisin valita, joka päivä olisi ____
Jos voisin ottaa kuvan mistä tahansa, kuvaisin ____
Lempipaikkani kodissamme on ____
Jos saisin pitää yhden asian salaisuutena ikuisesti, se olisi ____
Jos voisin keksiä uuden juhlaperinteen, ____
Jos saisin valita tämän illan pelin, valitsisin ____
*Jos saisin keksiä uuden joululaulun, se kertoisi ____
*Joulusukkaan toivoisin ____
Lapsena pelkäsin ____
Lempiherkkuni on ____
Kesällä odotan eniten ____
Jos voittaisin lotossa, ostaisin ensin ____
Paras ääni maailmassa on ____
Täydellinen sunnuntai alkaa ____
Jos voisin lentää, lentäisin ____
Pahin kotityö on ____
Jos saisin taikasauvan, taikoisin ____
Mukavinta talvessa on ____
Lempivärini on ____
Hassuin asia, jonka olen tehnyt, on ____
Paras tapa rentoutua on ____
Jos saisin matkustaa minne vain, menisin ____
Jos saisin yhden supervoiman, se olisi ____
Hauskin muisto mökiltä on ____
Paras jäätelömaku on ____
Jos pitäisin kauppaa, myisin ____
Jos saisin vaihtaa paikkaa jonkun kanssa päiväksi, valitsisin ____
Unelmatyöni on ____
Paras leikki on ____
Kaunein paikka, jossa olen käynyt, on ____
Aamulla ensimmäiseksi teen ____
Jos voisin puhua yhden eläimen kanssa, se olisi ____
Paras lautapeli on ____
Jos järjestäisin juhlat, niissä olisi ____
*Pikkujoulujen paras ohjelma on ____
Jos saisin uuden lemmikin, se olisi ____
Lempieväsretken eväs on ____
Jos olisin satuhahmo, olisin ____
Paras talviurheilulaji on ____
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
Montako minuuttia on yhdessä vuorokaudessa?|minuuttia|1440|5000
Montako tuntia on yhdessä viikossa?|tuntia|168|500
Montako pelaajaa on jalkapallo-ottelussa kentällä yhtä aikaa?|pelaajaa|22|60
Montako senttiä korkealla koripallokori on?|cm|305|1000
Montako kirjainta on suomen aakkosissa, kun å, ä ja ö lasketaan?|kirjainta|29|80
Montako kilometriä on Maapallon ympäri päiväntasaajaa pitkin?|km|40075|100000
Montako kilometriä Kuuhun on keskimäärin?|km|384400|1000000
Montako metriä korkea on Mount Everest?|m|8849|20000
Montako kilometriä pitkä Suomi on etelästä pohjoiseen?|km|1157|4000
Montako kilometriä pitkä on Kemijoki?|km|550|2000
Montako metriä pitkä oli Titanic?|m|269|1000
Montako metriä korkea on Lontoon Big Benin torni?|m|96|400
Montako metriä korkea on Vapaudenpatsas jalustoineen?|m|93|400
Montako palaa on tavallisessa dominopelissä?|palaa|28|100
Montako lonkeroa on yhteensä kolmella mustekalalla?|lonkeroa|24|80
Montako värillistä ruutua on Rubikin kuutiossa?|ruutua|54|200
Montako senttiä leveä on jalkapallomaali?|cm|732|2000
Montako senttiä leveä on jääkiekkomaali?|cm|183|600
Montako grammaa painaa miesten keihäs?|g|800|3000
Montako maitohammasta lapsella on, kun kaikki ovat puhjenneet?|hammasta|20|60
Montako ruutua on Monopoly-laudan reunalla?|ruutua|40|120
Montako vuotta kesti satavuotinen sota?|vuotta|116|300
Minkä ikäisenä Mozart kuoli?|vuotiaana|35|100
Montako sekuntia on yhdessä vuorokaudessa?|sekuntia|86400|300000
Montako tuntia on tavallisessa vuodessa, jossa on 365 päivää?|tuntia|8760|20000
Montako kieltä on suuressa konserttiharpussa?|kieltä|47|150
Paljonko ovat yhden nopan kaikki silmäluvut yhteensä?|silmää|21|60
Mikä on suurin pistemäärä, jonka kolmella tikalla voi saada dartsissa?|pistettä|180|600
Mikä on paras mahdollinen tulos yhdessä keilasarjassa?|pistettä|300|1000
Montako jäsenmaata YK:ssa on?|maata|193|500
Montako itsenäistä valtiota on Afrikassa?|valtiota|54|150
Montako jäsenmaata Euroopan unionissa on?|maata|27|80
Montako maakuntaa Suomessa on?|maakuntaa|19|60
Montako metriä korkea on Tampereen Näsinneula?|m|168|600
Montako metriä korkea on Pisan kalteva torni?|m|56|200
Montako kerrosta on New Yorkin Empire State Buildingissa?|kerrosta|102|300
Montako metriä pitkä on San Franciscon Golden Gate -silta?|m|2737|8000
Montako metriä pitkä on Raippaluodon silta Vaasan lähellä?|m|1045|4000
Montako kilometriä pitkä on Tonava?|km|2850|8000
Montako kilometriä pitkä on Niili?|km|6650|15000
Montako metriä syvä on Suomen syvin järvi Päijänne?|m|95|400
Montako astetta kuuma Auringon pinta suunnilleen on?|astetta|5500|20000
Montako kilometriä valo kulkee yhdessä sekunnissa?|km|299792|1000000
Montako metriä ääni kulkee ilmassa yhdessä sekunnissa?|m|343|1000
Montako jalkaa on yhteensä seitsemällä hämähäkillä?|jalkaa|56|200
Montako päivää kana hautoo muniaan ennen kuin tiput kuoriutuvat?|päivää|21|90
Paljonko on, kun laskee yhteen kaikki luvut yhdestä sataan?|yhteensä|5050|15000
Montako runoa on Kalevalassa?|runoa|50|150
Montako säettä on Kalevalassa?|säettä|22795|60000
Montako kirjaa on Raamatussa yhteensä?|kirjaa|66|200
Montako minuuttia Titanicilla kesti upota?|minuuttia|160|600
Minkä ikäinen Elvis Presley oli kuollessaan?|vuotta|42|100
Minkä ikäiseksi eli maailman vanhin ihminen, jonka ikä on varmistettu?|vuotta|122|200
Montako vuotta Elisabet II ehti hallita Britanniaa?|vuotta|70|200
Montako vuotta Suomi kuului Venäjään ennen itsenäistymistään?|vuotta|108|300
Montako järveä ja lampea Suomessa virallisesti on?|järveä|187888|600000
Montako grammaa painaa miesten kuula kuulantyönnössä?|g|7260|20000
Montako senttiä on miesten korkeushypyn maailmanennätys?|cm|245|600
Montako senttiä on miesten pituushypyn maailmanennätys?|cm|895|2500
Montako metriä pitkä on jääkiekkokaukalo?|m|60|200
Montako metriä pitkä on koripallokenttä?|m|28|100
Montako palloa lottokoneessa on arvonnan alussa?|palloa|40|100
Montako grammaa painoi puhelin Nokia 3310?|g|133|500
Montako metriä on yksi merimaili?|m|1852|5000
Montako metriä korkea on Japanin Fuji-vuori?|m|3776|10000
Montako Maan vuorokautta kestää vuosi Marsissa?|vuorokautta|687|2000
Montako sekuntia Auringon valolta kestää tulla Maahan?|sekuntia|499|2000
Montako korttia on Uno-pakassa?|korttia|108|300
Montako minuuttia on yhdessä viikossa?|minuuttia|10080|30000
Montako särmää kuutiolla on?|särmää|12|40
Montako ruutua sudokussa on?|ruutua|81|250
Montako nappulaa tammilaudalla on pelin alussa?|nappulaa|24|80
Montako pistettä yatzy-pelissä saa yatzysta?|pistettä|50|150
Montako numeroitua keilaa mölkyssä on?|keilaa|12|40
Montako pelaajaa joukkueesta on lentopallokentällä yhtä aikaa?|pelaajaa|6|20
Montako pelaajaa joukkueesta on rugbykentällä yhtä aikaa?|pelaajaa|15|40
Montako metriä maratonin koko matka on?|m|42195|100000
Montako metriä on juoksuradan yksi kierros?|m|400|1000
Montako aitaa on 110 metrin aitajuoksussa?|aitaa|10|30
Montako mustaa kosketinta pianossa on?|kosketinta|36|100
Montako kieltä on yhteensä kitarassa, viulussa ja bassokitarassa?|kieltä|14|40
Montako kieltä on perinteisessä pienessä kanteleessa?|kieltä|5|20
Minkä ikäinen Harry Potter on aloittaessaan Tylypahkassa?|vuotta|11|50
Montako tähteä on EU:n lipussa?|tähteä|12|50
Montako tähteä Otavassa on?|tähteä|7|30
Montako kilometriä on Maan läpimitta?|km|12742|40000
Missä lämpötilassa vesi kiehuu fahrenheitasteina?|°F|212|500
Montako luuta on yhdessä kädessä ranne mukaan lukien?|luuta|27|80
Montako litraa verta aikuisella suunnilleen on?|litraa|5|20
Montako kromosomia ihmisellä on?|kromosomia|46|150
Montako silmää useimmilla hämähäkeillä on?|silmää|8|30
Montako päivää kissa suunnilleen odottaa poikasiaan?|päivää|65|200
Montako kilometriä on Helsingistä Tallinnaan linnuntietä suunnilleen?|km|80|300
Montako kilometriä pitkä on Suomen ja Venäjän raja suunnilleen?|km|1340|4000
Montako saarta Suomessa virallisesti on?|saarta|178947|600000
Montako itsenäistä valtiota Etelä-Amerikassa on?|valtiota|12|50
Montako aikavyöhykettä Venäjällä on?|aikavyöhykettä|11|40
Montako metriä syvä on Itämeri syvimmillään?|m|459|2000
Montako huonetta on Buckinghamin palatsissa?|huonetta|775|3000
Montako päivää talvisota kesti?|päivää|105|400
Monesko presidentti Alexander Stubb on?|presidentti|13|50
Minkä ikäisenä Jean Sibelius kuoli?|vuotiaana|91|150
Minkä ikäisenä Tove Jansson kuoli?|vuotiaana|86|150
Minkä ikäisenä Aleksis Kivi kuoli?|vuotiaana|38|100
Minkä ikäisenä Albert Einstein kuoli?|vuotiaana|76|150
Minkä ikäisenä kuningatar Elisabet II kuoli?|vuotiaana|96|150
Minkä ikäinen Neil Armstrong oli kävellessään Kuussa?|vuotta|38|100
Montako ihmistä on kävellyt Kuussa?|ihmistä|12|50
Montako teelusikallista on yhdessä ruokalusikallisessa?|teelusikallista|3|10
Montako millilitraa on yksi ruokalusikallinen?|ml|15|50
Montako erilaista eurokolikkoa on?|kolikkoa|8|30
Montako vokaalia suomen kielessä on?|vokaalia|8|20
Montako sijamuotoa suomen kielessä tavallisesti lasketaan olevan?|sijamuotoa|15|50
Montako numeroitua sinfoniaa Sibelius sävelsi?|sinfoniaa|7|20
Montako sinfoniaa Beethoven sävelsi?|sinfoniaa|9|30
Montako erilaista palikkaa Tetriksessä on?|palikkaa|7|20
Montako haamua jahtaa Pac-Mania?|haamua|4|20
Montako Pokémonia oli ensimmäisissä Pokémon-peleissä?|Pokémonia|151|500
Montako sakaraa meritähdellä yleensä on?|sakaraa|5|20
Montako sydäntä mustekalalla on?|sydäntä|3|10
Montako mahaa lehmällä on?|mahaa|4|10
Montako vuotta Halleyn komeetan käyntien välillä suunnilleen on?|vuotta|76|200
Montako minuuttia avaruusasemalla kestää kiertää Maa suunnilleen?|minuuttia|90|300
Montako kirjainta on sanassa lentokone­suihku­turbiini­moottori­apu­mekaanikko­ali­upseeri­oppilas?|kirjainta|61|200
Paljonko on 2 potenssiin 10?|tulos|1024|3000
*Montako poroa vetää Joulupukin rekeä ilman Petteriä?|poroa|8|30
Montako itsenäistä valtiota Pohjoismaihin kuuluu?|valtiota|5|20
Montako osavaltiota Saksassa on?|osavaltiota|16|60
Montako kantonia Sveitsissä on?|kantonia|26|80
Montako tähteä Kiinan lipussa on?|tähteä|5|20
Montako raitaa Yhdysvaltain lipussa on?|raitaa|13|50
Montako numeroitua lohkoa tikkataulun kehällä on?|lohkoa|20|60
Montako vuotta oli Titanicin uppoamisesta Suomen itsenäistymiseen?|vuotta|5|30
Montako vuotta vanha Suomi oli Helsingin olympialaisissa 1952?|vuotta|35|100
Montako vuotta oli talvisodan alusta ensimmäiseen kuukävelyyn?|vuotta|30|100
Montako vuotta oli Berliinin muurin murtumisesta euron tuloon Suomeen?|vuotta|13|50
Montako pistettä on nopan vastakkaisilla sivuilla aina yhteensä?|pistettä|7|20
Montako asukasta Ahvenanmaalla on suunnilleen?|asukasta|30000|100000
Montako kilometriä on Finlandia-hiihdon perinteinen matka?|km|62|200
Montako vuotta Mauno Koivisto oli presidenttinä?|vuotta|12|50
Montako munaa kana munii vuodessa suunnilleen?|munaa|300|1000
Montako metriä pitkäksi sinivalas voi kasvaa suunnilleen?|m|30|100
Montako hiusta ihmisen päässä on suunnilleen?|hiusta|100000|500000
Montako kuntaa Ahvenanmaalla on?|kuntaa|16|60
Montako osavaltiota Australiassa on?|osavaltiota|6|30
Montako provinssia Kanadassa on?|provinssia|10|40
Montako tähteä Australian lipussa on?|tähteä|6|30
Montako pelaajaa pesäpallojoukkueesta on kentällä ulkovuorossa?|pelaajaa|9|30
Montako erää miesten Grand Slam -tennisottelussa voidaan enintään pelata?|erää|5|20
Montako senttiä on naisten pituushypyn maailmanennätys?|cm|752|2000
Montako täyttä metriä on miesten keihäänheiton maailmanennätys?|m|98|300
Montako kilometriä Tour de Francessa ajetaan suunnilleen?|km|3500|10000
Montako kilometriä on Ruotsin Vasaloppet-hiihto?|km|90|300
Montako asukasta Islannissa on suunnilleen?|asukasta|390000|1000000
Montako asukasta Lapissa on suunnilleen?|asukasta|177000|500000
Montako asukasta Helsingissä on suunnilleen?|asukasta|680000|2000000
Montako asukasta Suomessa on suunnilleen?|asukasta|5600000|20000000
Montako kilometriä on linnuntietä Helsingistä Pariisiin suunnilleen?|km|1900|6000
Montako astetta on Suomen lämpimin mitattu lämpötila?|astetta|37|80
Montako päivää kaamos kestää Utsjoella suunnilleen?|päivää|50|200
Montako saunaa Suomessa on suunnilleen?|saunaa|3000000|10000000
Montako kiloa kahvia suomalainen juo vuodessa suunnilleen?|kg|10|50
Montako kilometriä tunnissa Pendolino ajaa Suomessa enimmillään?|km/h|220|600
Montako minuuttia elokuva Titanic kestää?|minuuttia|195|500
Montako jaksoa 1990-luvun Muumi-animaatiosarjassa on?|jaksoa|104|300
Montako Harry Potter -elokuvaa on tehty?|elokuvaa|8|30
Montako merkkiä suomalaisessa henkilötunnuksessa on?|merkkiä|11|40
Montako numeroa suomalaisessa postinumerossa on?|numeroa|5|20
Montako merkkiä tavallisessa suomalaisessa rekisterikilvessä on?|merkkiä|6|20
Montako kertaa Suomi on voittanut miesten jääkiekon maailmanmestaruuden vuoteen 2025 mennessä?|kertaa|4|20
Montako ottelua on jalkapallon MM-kisoissa 2026?|ottelua|104|300
Montako maata osallistuu jalkapallon MM-kisoihin 2026?|maata|48|150
Montako kilometriä on Suomen ja Ruotsin raja suunnilleen?|km|600|2000
Montako kilometriä on Suomen ja Norjan raja suunnilleen?|km|730|2000
Montako asukasta on Utsjoen kunnassa suunnilleen?|asukasta|1200|5000
Montako metriä korkea on Pariisin Eiffel-torni antenneineen?|m|330|1000
Montako metriä korkea on Dubain Burj Khalifa?|m|828|2500
Montako metriä korkea on Suomen korkein tunturi Halti Suomen puolella?|m|1324|4000
Montako miljoonaa kilometriä on Maasta Aurinkoon keskimäärin?|miljoonaa km|150|500
Montako kuuta Marsilla on?|kuuta|2|10
Montako luuta aikuisella ihmisellä on?|luuta|206|600
Montako hammasta aikuisella on, kun viisaudenhampaat lasketaan mukaan?|hammasta|32|100
Montako kertaa aikuisen sydän lyö minuutissa levossa suunnilleen?|kertaa|70|200
Montako kiloa aikuinen afrikannorsu-uros painaa suunnilleen?|kg|6000|20000
Montako kilometriä tunnissa gepardi juoksee enimmillään suunnilleen?|km/h|110|300
Montako päivää norsu on tiineenä suunnilleen?|päivää|650|2000
Montako silmää mehiläisellä on?|silmää|5|20
Montako hammasta aikuisella koiralla on?|hammasta|42|120
Montako tuntia koala nukkuu vuorokaudessa suunnilleen?|tuntia|20|24
Montako poroa Suomessa on suunnilleen?|poroa|200000|600000
Montako vuotta Urho Kekkonen oli presidenttinä suunnilleen?|vuotta|26|100
Montako merkkiä yhteen tekstiviestiin mahtuu?|merkkiä|160|500
Montako kosketinta tavallisessa pianossa on?|kosketinta|88|300
Montako astetta pakkasta on Suomen kylmin mitattu lämpötila?|astetta|51|100
Montako senttiä on Suomen lumensyvyysennätys?|cm|190|600
Montako tuntia aurinko on taivaalla Helsingissä juhannuksena suunnilleen?|tuntia|19|24
Montako asukasta Tampereella on suunnilleen?|asukasta|260000|800000
Montako asukasta Oulussa on suunnilleen?|asukasta|215000|700000
Montako asukasta Ruotsissa on suunnilleen?|asukasta|10500000|30000000
Montako asukasta Virossa on suunnilleen?|asukasta|1370000|5000000
Montako asukasta Norjassa on suunnilleen?|asukasta|5500000|20000000
Montako miljardia ihmistä maailmassa on suunnilleen?|miljardia|8|30
Montako jäsenmaata Natossa on?|maata|32|100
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
Montako kilokaloria on sadassa grammassa maitosuklaata suunnilleen?|kcal|530|1500
Montako astetta pakkasta pakastimessa tavallisesti on?|astetta|18|60
Montako katsojaa mahtuu Helsingin Olympiastadionille urheilukilpailuun suunnilleen?|katsojaa|36000|100000
Montako maalia Teemu Selänne teki NHL-urallaan?|maalia|684|2000
Montako maalia Teemu Selänne teki ensimmäisellä NHL-kaudellaan?|maalia|76|200
Montako olympiamitalia Paavo Nurmi voitti?|mitalia|12|40
Montako olympiakultaa Lasse Virén voitti?|kultaa|4|20
Montako F1-osakilpailua Kimi Räikkönen voitti urallaan?|voittoa|21|80
Montako maailmancupin osakilpailua Matti Nykänen voitti?|voittoa|46|150
Montako minuuttia koripallo-ottelussa on peliaikaa Euroopan säännöillä?|minuuttia|40|150
Montako kilometriä Ironman-triathlonissa pyöräillään?|km|180|600
Montako kirjaa Harry Potter -sarjassa on?|kirjaa|7|30
Montako kertaa Tuntematon sotilas on filmattu elokuvaksi?|kertaa|3|10
Montako noppaa Yatzyssa heitetään?|noppaa|5|20
Montako korttia jokainen saa käteensä Unon alussa?|korttia|7|30
Montako nappulaa jokaisella pelaajalla on Kimblessä?|nappulaa|4|20
Montako nappulaa shakkilaudalla on yhteensä pelin alussa?|nappulaa|32|100
Montako jalkaa on yhteensä kolmella muurahaisella ja kahdella koiralla?|jalkaa|26|100
Montako siipeä on yhteensä kolmella perhosella?|siipeä|12|40
Montako varvasta on yhteensä viidellä ihmisellä?|varvasta|50|200
Montako kiloa aikuinen hirvisonni painaa suunnilleen?|kg|500|1500
Montako vuotta kotikissa elää suunnilleen?|vuotta|15|50
Montako litraa maitoa suomalainen lehmä lypsää päivässä suunnilleen?|litraa|30|100
Montako litraa maitoa tarvitaan yhteen kiloon juustoa suunnilleen?|litraa|10|40
Montako kansanedustajaa eduskunnassa on?|kansanedustajaa|200|600
Montako metriä korkea on Pariisin Riemukaari?|m|50|200
Montako metriä korkea on Rio de Janeiron Kristus-patsas ilman jalustaa?|m|30|100
Montako metriä korkea on Gizan suuri pyramidi nykyään?|m|139|500
Montako vuotta vanha Gizan suuri pyramidi on suunnilleen?|vuotta|4500|10000
Montako kilometriä pitkä on Englannin kanaalin alittava junatunneli?|km|50|200
Montako metriä korkea on Lontoon pilvenpiirtäjä The Shard?|m|310|1000
Montako metriä korkea on Tokion Skytree-torni?|m|634|2000
Montako metriä pitkä on jalkapallokenttä kansainvälisissä otteluissa?|m|105|300
Montako senttiä korkealla on miesten lentopalloverkko?|cm|243|600
Montako grammaa jalkapallo painaa suunnilleen?|g|430|1500
Montako grammaa jääkiekko painaa suunnilleen?|g|165|500
Montako grammaa golfpallo painaa suunnilleen?|g|46|200
Montako grammaa painaa yksi tavallinen A4-paperiarkki?|g|5|30
Montako paperiarkkia on yhdessä tavallisessa kopiopaperipaketissa?|arkkia|500|2000
Montako metriä pitkä on aikuisen ohutsuoli suunnilleen?|m|6|20
Montako senttiä hius kasvaa kuukaudessa suunnilleen?|cm|1|10
Montako grammaa aikuisen aivot painavat suunnilleen?|g|1400|5000
Montako prosenttia ihmisen kehosta on vettä suunnilleen?|%|60|100
Montako prosenttia Maan pinnasta on vettä suunnilleen?|%|71|100
Montako prosenttia Suomen pinta-alasta on metsää suunnilleen?|%|75|100
Montako prosenttia Suomen pinta-alasta on järviä ja jokia suunnilleen?|%|10|100
Montako neliökilometriä on Suomen pinta-ala suunnilleen?|km²|338000|1000000
Montako asukasta Suomessa asuu neliökilometriä kohden suunnilleen?|asukasta|18|100
*Montako kilometriä on Rovaniemen keskustasta napapiirille suunnilleen?|km|8|50
Montako kilometriä tunnissa Suomen nopein sallittu nopeus moottoritiellä on?|km/h|120|300
Montako senttiä pitkä on tavallinen vastasyntynyt vauva suunnilleen?|cm|50|150
Montako grammaa tavallinen vastasyntynyt vauva painaa suunnilleen?|g|3500|10000
Montako metriä sekunnissa nopein ihminen juoksee suunnilleen?|m/s|12|50
Montako jalkaa hyönteisellä on?|jalkaa|6|30
Montako sakaraa lumihiutaleessa yleensä on?|sakaraa|6|20
Montako luuta aikuisen ihmisen kehossa on?|luuta|206|600
Montako astetta on suorassa kulmassa?|astetta|90|360
Montako astetta vesi kiehuu merenpinnan tasolla?|astetta|100|300
Montako minuuttia jalkapallo-ottelu kestää ilman lisäaikoja?|minuuttia|90|200
Montako minuuttia jääkiekko-ottelun varsinainen peliaika on?|minuuttia|60|200
Montako jääkiekkoilijaa joukkueella on kentällä yhtä aikaa maalivahti mukaan lukien?|pelaajaa|6|20
Montako ruutua shakkilaudalla on?|ruutua|64|200
Montako nappulaa kummallakin pelaajalla on shakin alussa?|nappulaa|16|50
Montako korttia tavallisessa korttipakassa on ilman jokereita?|korttia|52|150
Montako silmää nopan kaikissa tahkoissa on yhteensä?|silmää|21|60
Montako planeettaa aurinkokunnassa on?|planeettaa|8|20
Montako minuuttia auringonvalo kulkee Maahan suunnilleen?|minuuttia|8|60
Montako yli viiden aarin järveä Suomessa on suunnilleen?|järveä|188000|500000
Montako poroa Suomessa on talvella suunnilleen?|poroa|200000|1000000
Montako metriä syvä Päijänne on syvimmästä kohdasta suunnilleen?|m|95|300
Montako kilometriä pitkä maraton on?|km|42|100
Montako metriä pitkä olympiauima-allas on?|m|50|200
Minä vuonna ihminen kävi ensimmäisen kerran Kuussa?|vuonna|1969|2100
Minä vuonna Helsingissä pidettiin kesäolympialaiset?|vuonna|1952|2100
Minä vuonna Suomi voitti ensimmäisen jääkiekon maailmanmestaruutensa?|vuonna|1995|2100
Minä vuonna Lordi voitti Euroviisut?|vuonna|2006|2100
Minä vuonna euro tuli Suomessa käteisrahaksi?|vuonna|2002|2100
Minä vuonna Titanic upposi?|vuonna|1912|2100
Minä vuonna Berliinin muuri murtui?|vuonna|1989|2100
Minä vuonna Kalevala ilmestyi ensimmäisen kerran?|vuonna|1835|2100
Montako millimetriä pitkä A4-paperin pitkä sivu on?|mm|297|1000
Montako grammaa tavallinen kananmuna painaa suunnilleen?|g|60|300
Montako tuntia vastasyntynyt vauva nukkuu vuorokaudessa suunnilleen?|tuntia|16|24
Montako kuukautta norsun tiineys kestää suunnilleen?|kuukautta|22|60
Montako tuntia yhdessä vuodessa on?|tuntia|8760|20000
Montako kilometriä Helsingistä on Tampereelle maanteitse suunnilleen?|km|175|1000
Montako tähteä Yhdysvaltain lipussa on?|tähteä|50|150
Montako väriä sateenkaaressa perinteisesti sanotaan olevan?|väriä|7|20
Montako sormea ja varvasta ihmisellä on yhteensä?|kpl|20|60
Montako päivää on helmikuussa, kun ei ole karkausvuosi?|päivää|28|60
`;

/** kasi | sormet | osoita | ilme  — kuva — tehtävä */
export const HUIJARI_RIVIT = `
kasi|bathtub|Nosta käsi, jos olet laulanut suihkussa
kasi|night-sleep|Nosta käsi, jos olet nukahtanut elokuvan aikana
kasi|boots|Nosta käsi, jos olet laittanut kengät vääriin jalkoihin
kasi|ice-cream-cone|Nosta käsi, jos olet pudottanut jäätelön
kasi|skis|Nosta käsi, jos olet kaatunut hiihtäessä
kasi|fishing|Nosta käsi, jos olet saanut kalan
kasi|ghost|Nosta käsi, jos pelkäät pimeää edes vähän
kasi|carrot|Nosta käsi, jos tykkäät raa'asta porkkanasta
kasi|key|Nosta käsi, jos olet hukannut avaimen
kasi|horse-head|Nosta käsi, jos olet ratsastanut hevosella
kasi|present|Nosta käsi, jos olet saanut saman lahjan kahdesti
kasi|mirror-mirror|Nosta käsi, jos puhut joskus itseksesi
kasi|bee|Nosta käsi, jos ampiainen on pistänyt sinua
kasi|pizza-slice|Nosta käsi, jos söisit pizzaa aamiaiseksi
sormet|cookie|Näytä sormilla, montako keksiä söisit kerralla
sormet|bed|Näytä sormilla, montako tyynyä haluat sänkyyn
sormet|pizza-slice|Näytä sormilla, montako palaa pizzaa jaksat
sormet|sun|Näytä sormilla, kuinka hyvä päivä tänään on ollut
sormet|muscle-up|Näytä sormilla, kuinka vahva olet
sormet|alarm-clock|Näytä sormilla, moneltako heräisit lomalla
sormet|spoon|Näytä sormilla, montako lusikallista sokeria laittaisit teehen
sormet|balloons|Näytä sormilla, montako lasta olisi sopiva määrä synttäreille
osoita|clown|Osoita sitä, joka keksii hassuimmat jutut
osoita|cooking-pot|Osoita sitä, joka tekee parasta ruokaa
osoita|magnifying-glass|Osoita sitä, joka löytää aina kadonneet tavarat
osoita|run|Osoita sitä, joka voittaisi juoksukilpailun
osoita|spider-alt|Osoita sitä, joka uskaltaisi ottaa hämähäkin käteen
osoita|crown|Osoita sitä, joka olisi hyvä kuningas tai kuningatar
osoita|alarm-clock|Osoita sitä, joka heräsi tänään ensimmäisenä
osoita|drama-masks|Osoita sitä, joka olisi paras näyttelijä
ilme|spider-alt|Tee ilme, kun näet ison hämähäkin
ilme|trophy|Tee ilme, kun voitat miljoonan
ilme|ice-cube|Tee ilme, kun hyppäät jääkylmään veteen
ilme|soccer-ball|Tee ilme, kun oma joukkue häviää
ilme|night-sleep|Tee ilme, kun herätyskello soi liian aikaisin
ilme|broccoli|Tee ilme, kun maistat pahinta ruokaa
ilme|ghost|Tee ilme, kun kuulet kummituksen
ilme|baby-face|Tee ilme, kun näet suloisen vauvan
*ilme|socks|Tee ilme, kun saat lahjaksi sukat
*sormet|cookie|Näytä sormilla, montako piparia söit tänään
kasi|dutch-bike|Nosta käsi, jos olet kaatunut pyörällä
kasi|sand-castle|Nosta käsi, jos olet peittänyt jonkun hiekkaan rannalla
kasi|soap|Nosta käsi, jos olet syönyt vahingossa saippuaa
kasi|window|Nosta käsi, jos olet rikkonut ikkunan tai lasin
kasi|elevator|Nosta käsi, jos olet jäänyt jumiin hissiin tai vessaan
kasi|mushroom|Nosta käsi, jos tykkäät sienistä
kasi|microphone|Nosta käsi, jos olet laulanut karaokea
kasi|canoe|Nosta käsi, jos olet pudonnut veteen vaatteet päällä
kasi|tooth|Nosta käsi, jos hammaslääkäri jännittää sinua
kasi|run|Nosta käsi, jos olet juossut karkuun lintua
kasi|alarm-clock|Nosta käsi, jos olet nukkunut pommiin
kasi|pencil|Nosta käsi, jos olet piirtänyt seinään
kasi|scissors|Nosta käsi, jos olet leikannut itse omia hiuksiasi
kasi|cheese-wedge|Nosta käsi, jos tykkäät haisevasta juustosta
kasi|tv|Nosta käsi, jos olet itkenyt elokuvan takia
kasi|wolf-howl|Nosta käsi, jos olet joskus nukkunut teltassa
kasi|retro-controller|Nosta käsi, jos olet suuttunut hävitystä pelistä
kasi|socks|Nosta käsi, jos sinulla on juuri nyt sukat jalassa
kasi|cookie|Nosta käsi, jos olet syönyt lattialle pudonnutta ruokaa
kasi|shopping-cart|Nosta käsi, jos olet eksynyt kaupassa
sormet|coffee-cup|Näytä sormilla, montako lasillista vettä juot päivässä
sormet|book-pile|Näytä sormilla, montako kirjaa luit viime kesänä
sormet|balloons|Näytä sormilla, montako tuntia jaksaisit olla juhlissa
sormet|fork-knife-spoon|Näytä sormilla, montako lihapullaa laitat lautaselle
sormet|snake|Näytä sormilla, kuinka paljon pelkäät käärmeitä
sormet|microphone|Näytä sormilla, kuinka hyvin osaat laulaa
sormet|light-bulb|Näytä sormilla, montako päivää selviäisit ilman sähköä
sormet|smartphone|Näytä sormilla, montako kertaa päivässä etsit jotain kadonnutta
sormet|chocolate-bar|Näytä sormilla, montako karkkia ottaisit, jos kukaan ei näe
sormet|snowing|Näytä sormilla, kuinka paljon tykkäät talvesta
sormet|shiny-apple|Näytä sormilla, montako hedelmää syöt viikossa
osoita|guitar|Osoita sitä, josta tulisi rokkitähti
osoita|ice-cream-cone|Osoita sitä, joka söisi jäätelöä vaikka aamupalaksi
osoita|sleepy|Osoita sitä, jota on vaikein saada hereille
osoita|paint-brush|Osoita sitä, joka piirtää hienoimmin
osoita|rocket|Osoita sitä, joka lähtisi ensimmäisenä avaruuteen
osoita|phone|Osoita sitä, joka puhuu pisimpiä puheluita
osoita|campfire|Osoita sitä, joka saisi nuotion syttymään sateella
osoita|dice-six-faces-five|Osoita sitä, joka voittaa useimmiten lautapeleissä
osoita|magic-hat|Osoita sitä, joka osaisi pitää salaisuuden
osoita|horse-head|Osoita sitä, joka pärjäisi parhaiten maatilalla
ilme|pizza-slice|Tee ilme, kun pizza putoaa lattialle
ilme|snake|Tee ilme, kun sängyssä on käärme
ilme|chocolate-bar|Tee ilme, kun syöt maailman parasta suklaata
ilme|clown|Tee ilme, kun yrität olla nauramatta
ilme|cheese-wedge|Tee ilme, kun haistat pahaa hajua
ilme|photo-camera|Tee ilme, jolla olet passikuvassa
ilme|rocket|Tee ilme, kun raketti lähtee lentoon
ilme|magic-hat|Tee ilme, kun taikuri katoaa
ilme|dice-six-faces-five|Tee ilme, kun sinulla on salaisuus
ilme|coffee-cup|Tee ilme, kun juot vahingossa kylmää kahvia tai kaakaota
*kasi|present|Nosta käsi, jos olet ravistellut lahjaa etukäteen
*ilme|santa-hat|Tee ilme, kun Joulupukki koputtaa oveen
kasi|bed|Nosta käsi, jos olet joskus nukkunut lattialla
kasi|tree-branch|Nosta käsi, jos olet kiivennyt puuhun
kasi|snowing|Nosta käsi, jos olet tehnyt lumienkelin
kasi|airplane|Nosta käsi, jos olet lentänyt lentokoneella
kasi|sailboat|Nosta käsi, jos olet ollut purjeveneessä
kasi|horse-head|Nosta käsi, jos olet syöttänyt hevosta
kasi|fishing-pole|Nosta käsi, jos olet onkinut
kasi|mushroom|Nosta käsi, jos olet poiminut sieniä
kasi|strawberry|Nosta käsi, jos olet poiminut mansikoita
kasi|campfire|Nosta käsi, jos olet paistanut makkaraa nuotiolla
kasi|ice-skate|Nosta käsi, jos osaat luistella takaperin
kasi|skis|Nosta käsi, jos olet hiihtänyt jäällä
kasi|soccer-ball|Nosta käsi, jos olet tehnyt maalin
kasi|microphone|Nosta käsi, jos olet esiintynyt lavalla
kasi|book-pile|Nosta käsi, jos olet lukenut kirjan yhdessä päivässä
kasi|tooth|Nosta käsi, jos sinulta puuttuu nyt hammas
kasi|night-sleep|Nosta käsi, jos olet nähnyt pelottavaa unta
kasi|cookie|Nosta käsi, jos olet leiponut pipareita
kasi|present|Nosta käsi, jos olet antanut itse tehdyn lahjan
kasi|cat|Nosta käsi, jos sinua on raapinut kissa
kasi|sitting-dog|Nosta käsi, jos olet ulkoiluttanut koiraa
kasi|snake|Nosta käsi, jos olet nähnyt käärmeen luonnossa
kasi|frog|Nosta käsi, jos olet pitänyt sammakkoa kädessä
kasi|sun|Nosta käsi, jos olet polttanut nenäsi auringossa
kasi|ice-cream-cone|Nosta käsi, jos olet syönyt kaksi jäätelöä peräkkäin
kasi|tv|Nosta käsi, jos olet katsonut saman elokuvan yli viisi kertaa
kasi|alarm-clock|Nosta käsi, jos heräsit tänään ennen seitsemää
kasi|pencil|Nosta käsi, jos olet kirjoittanut kirjeen
kasi|phone|Nosta käsi, jos olet soittanut väärään numeroon
kasi|key|Nosta käsi, jos olet lukinnut itsesi ulos
kasi|socks|Nosta käsi, jos sinulla on nyt eriparisukat
kasi|ghost|Nosta käsi, jos olet pukeutunut kummitukseksi
kasi|crown|Nosta käsi, jos olet ollut prinssi tai prinsessa naamiaisissa
kasi|guitar|Nosta käsi, jos osaat soittaa jotain soitinta
kasi|dutch-bike|Nosta käsi, jos osaat ajaa pyörällä ilman käsiä
kasi|cake-slice|Nosta käsi, jos olet syönyt kakkua aamupalaksi
kasi|broom|Nosta käsi, jos siivosit tänään
kasi|ice-cube|Nosta käsi, jos olet uinut avannossa
kasi|rocket|Nosta käsi, jos haluaisit lähteä avaruuteen
kasi|vintage-robot|Nosta käsi, jos olet rakentanut jotain legoista tänä vuonna
sormet|bed|Näytä sormilla, montako tuntia nukuit viime yönä
sormet|book-pile|Näytä sormilla, montako kirjaa sinulla on kesken
sormet|ice-cream-cone|Näytä sormilla, montako jäätelöpalloa haluaisit
sormet|coffee-cup|Näytä sormilla, montako kuppia juot päivässä
sormet|tooth|Näytä sormilla, montako kertaa päivässä peset hampaat
sormet|shopping-cart|Näytä sormilla, kuinka paljon pidät kaupassa käymisestä
sormet|ghost|Näytä sormilla, kuinka rohkea olet pimeässä
sormet|snowing|Näytä sormilla, kuinka monta lumiukkoa teit viime talvena
sormet|cat|Näytä sormilla, kuinka paljon pidät kissoista
sormet|sitting-dog|Näytä sormilla, kuinka paljon pidät koirista
sormet|sun|Näytä sormilla, kuinka monta kesälomaviikkoa haluaisit
sormet|alarm-clock|Näytä sormilla, monelta menisit nukkumaan lomalla
sormet|microphone|Näytä sormilla, kuinka mielelläsi esiinnyt
sormet|cookie|Näytä sormilla, montako pullaa jaksaisit syödä
sormet|dutch-bike|Näytä sormilla, kuinka monta kilometriä jaksaisit pyöräillä
sormet|rocket|Näytä sormilla, kuinka monta päivää viipyisit Kuussa
sormet|pizza-slice|Näytä sormilla, kuinka nälkäinen olet nyt
sormet|tv|Näytä sormilla, kuinka monta jaksoa katsoisit putkeen
sormet|spider-alt|Näytä sormilla, kuinka paljon pidät hämähäkeistä
sormet|soccer-ball|Näytä sormilla, kuinka hyvä olet pallopeleissä
sormet|guitar|Näytä sormilla, kuinka paljon pidät musiikista
sormet|smartphone|Näytä sormilla, montako tuntia päivässä katsot ruutua
sormet|present|Näytä sormilla, montako lahjaa toivoisit synttäreille
sormet|chocolate-bar|Näytä sormilla, kuinka paljon pidät suklaasta
sormet|campfire|Näytä sormilla, montako makkaraa söisit nuotiolla
osoita|ghost|Osoita sitä, joka pelkäisi eniten kummitustaloa
osoita|book-pile|Osoita sitä, joka lukee eniten
osoita|microphone|Osoita sitä, joka laulaa kauneimmin
osoita|dice-six-faces-five|Osoita sitä, joka ei kestä hävitä
osoita|broom|Osoita sitä, joka siivoaa mieluiten
osoita|cookie|Osoita sitä, joka leipoo parhaat leivonnaiset
osoita|rocket|Osoita sitä, joka keksii hulluimmat ideat
osoita|sun|Osoita sitä, joka on aina hyvällä tuulella
osoita|treasure-map|Osoita sitä, joka eksyisi helpoimmin
osoita|hand|Osoita sitä, joka halaa eniten
osoita|tooth|Osoita sitä, jolla on hauskin hymy
osoita|cat|Osoita sitä, joka on kuin kissa
osoita|sitting-dog|Osoita sitä, joka on kuin koira
osoita|crown|Osoita sitä, joka päättää kaikesta
osoita|soccer-ball|Osoita sitä, joka on paras urheilussa
osoita|phone|Osoita sitä, joka vastaa aina puhelimeen
osoita|clown|Osoita sitä, joka saa kaikki nauramaan
osoita|campfire|Osoita sitä, joka pärjäisi metsässä
osoita|ice-cream-cone|Osoita sitä, joka jaksaisi kävellä pisimmälle
ilme|ghost|Tee ilme, kun kuulet oudon äänen yöllä
ilme|present|Tee ilme, kun avaat ihanan lahjan
ilme|lemon|Tee ilme, kun juot liian hapanta mehua
ilme|ice-cube|Tee ilme, kun jäätelö jäädyttää aivot
ilme|snake|Tee ilme, kun näet käärmeen polulla
ilme|trophy|Tee ilme, kun voitat pelin
ilme|dice-six-faces-five|Tee ilme, kun häviät pelin
ilme|sleepy|Tee ilme, kun olet tosi väsynyt
ilme|cake-slice|Tee ilme, kun näet herkullisen kakun
ilme|alarm-clock|Tee ilme, kun huomaat myöhästyväsi
ilme|baby-face|Tee ilme, kun haistat vauvan vaipan
ilme|clown|Tee ilme, kun kuulet huonon vitsin
ilme|rocket|Tee ilme, kun lennät avaruuteen
ilme|soap|Tee ilme, kun saat saippuaa silmään
ilme|microphone|Tee ilme, kun laulat tunteella
ilme|sun|Tee ilme, kun aurinko paistaa silmiin
ilme|crown|Tee ilme, kun sinut kruunataan
ilme|broccoli|Tee ilme, kun lautaselle tulee lisää kasviksia
*kasi|santa-hat|Nosta käsi, jos olet nähnyt tontun ikkunan takana
*sormet|pine-tree|Näytä sormilla, kuinka paljon odotat joulua
kasi|mountains|Nosta käsi, jos olet käynyt tunturin huipulla
kasi|canoe|Nosta käsi, jos olet melonut kanootilla
kasi|book-pile|Nosta käsi, jos luet nyt jotain kirjaa
kasi|ice-cream-cone|Nosta käsi, jos söit tänään jotain makeaa
kasi|alarm-clock|Nosta käsi, jos nukahdit eilen ennen kymmentä
kasi|guitar|Nosta käsi, jos olet tanssinut tänään
kasi|horse-head|Nosta käsi, jos olet pelännyt isoa eläintä
kasi|steam-locomotive|Nosta käsi, jos olet matkustanut yöjunalla
kasi|rocket|Nosta käsi, jos olet nähnyt tähdenlennon
kasi|snowman|Nosta käsi, jos olet tehnyt lumilyhdyn
kasi|cookie|Nosta käsi, jos olet syönyt keksin keskeltä ensin
kasi|phone|Nosta käsi, jos olet nauranut niin, että vatsaan sattui
kasi|present|Nosta käsi, jos olet unohtanut jonkun syntymäpäivän
kasi|sun|Nosta käsi, jos olet nähnyt auringonnousun tänä vuonna
kasi|fishing-pole|Nosta käsi, jos olet pilkkinyt
kasi|ghost|Nosta käsi, jos olet säikähtänyt omaa peilikuvaasi
kasi|tooth|Nosta käsi, jos olet käynyt hammaslääkärissä tänä vuonna
kasi|dutch-bike|Nosta käsi, jos olet kaatunut potkulaudalla tai pyörällä tänä vuonna
sormet|book-pile|Näytä sormilla, montako satua osaat ulkoa
sormet|pizza-slice|Näytä sormilla, kuinka paljon pidät pizzasta
sormet|snowing|Näytä sormilla, kuinka paljon pidät lumesta
sormet|sun|Näytä sormilla, kuinka paljon pidät helteestä
sormet|ghost|Näytä sormilla, kuinka paljon pidät kauhutarinoista
sormet|microphone|Näytä sormilla, kuinka monta laulua osaat ulkoa
sormet|horse-head|Näytä sormilla, montako eläintä haluaisit kotiin
sormet|cooking-pot|Näytä sormilla, kuinka hyvä kokki olet
sormet|dice-six-faces-five|Näytä sormilla, kuinka paljon pidät lautapeleistä
sormet|alarm-clock|Näytä sormilla, monelta heräsit tänään
osoita|guitar|Osoita sitä, joka tanssii parhaiten
osoita|book-pile|Osoita sitä, joka tietää eniten
osoita|sitting-dog|Osoita sitä, joka saisi koiran tottelemaan
osoita|cookie|Osoita sitä, joka syö eniten karkkia
osoita|rocket|Osoita sitä, josta tulee kuuluisa
osoita|snowman|Osoita sitä, joka tykkää talvesta eniten
osoita|sun|Osoita sitä, joka tykkää kesästä eniten
ilme|chocolate-bar|Tee ilme, kun huomaat, että suklaa on loppu
ilme|snowing|Tee ilme, kun lumipallo osuu niskaan
ilme|tv|Tee ilme, kun elokuvan jännittävin kohta alkaa
ilme|present|Tee ilme, kun saat lahjaksi jotain outoa
ilme|dice-six-faces-five|Tee ilme, kun heität kuutosen
kasi|snowman|Nosta käsi, jos olet tehnyt lumiukon tänä talvena
kasi|canoe|Nosta käsi, jos olet meloen kaatunut veteen
kasi|whistle|Nosta käsi, jos osaat viheltää sormilla
kasi|cat|Nosta käsi, jos olet joskus puhunut eläimelle kuin ihmiselle
kasi|cupcake|Nosta käsi, jos olet leiponut jotain ihan itse
kasi|roller-skate|Nosta käsi, jos olet kokeillut rullaluistimia
kasi|airplane|Nosta käsi, jos olet nukkunut lentokoneessa
kasi|guitar|Nosta käsi, jos olet soittanut jotain soitinta yleisölle
kasi|raspberry|Nosta käsi, jos olet syönyt marjoja suoraan pensaasta
kasi|bubbles|Nosta käsi, jos osaat tehdä purukumista kuplan
kasi|slippers|Nosta käsi, jos sinulla on nyt villasukat tai tossut jalassa
kasi|pool-dive|Nosta käsi, jos uskallat hypätä ponnistuslaudalta
kasi|kick-scooter|Nosta käsi, jos olet ajanut potkulaudalla
sormet|snowflake-1|Näytä sormilla, montako astetta pakkasta on sinusta mukava sää
sormet|book-pile|Näytä sormilla, montako kirjaa olet lukenut tänä vuonna
sormet|shower|Näytä sormilla, montako minuuttia käyt suihkussa
sormet|sun|Näytä sormilla, montako kertaa kävit uimassa viime kesänä
sormet|night-sleep|Näytä sormilla, montako tuntia haluaisit nukkua yöllä
sormet|cookie|Näytä sormilla, montako piparia voisit syödä kerralla
sormet|backpack|Näytä sormilla, kuinka paljon pidät retkeilystä
sormet|full-pizza|Näytä sormilla, montako täytettä pizzassa pitää olla
sormet|stopwatch|Näytä sormilla, montako minuuttia jaksat odottaa jonossa
osoita|alarm-clock|Osoita sitä, joka herää aamulla ensimmäisenä
osoita|chef-toque|Osoita sitä, jonka kanssa haluaisit leipoa
osoita|treasure-map|Osoita sitä, jonka kanssa lähtisit aarteenetsintään
osoita|microphone|Osoita sitä, joka laulaa suihkussa kovimmin
osoita|compass|Osoita sitä, joka löytää aina perille
osoita|joystick|Osoita sitä, joka voittaisi videopelissä
osoita|idea|Osoita sitä, jolla on aina hyviä ideoita
osoita|hearts|Osoita sitä, joka antaa parhaat halaukset
osoita|crown|Osoita sitä, josta tulisi hyvä kuningas tai kuningatar
osoita|ghost|Osoita sitä, joka säikähtää helpoimmin
ilme|lemon|Tee ilme, kun haukkaat sitruunaa
ilme|present|Tee ilme, kun avaat lahjan, josta et pidä
ilme|ice-pop|Tee ilme, kun jäätelö putoaa maahan
ilme|trophy|Tee ilme, kun tulet toiseksi
ilme|chili-pepper|Tee ilme, kun syöt liian tulista ruokaa
ilme|raining|Tee ilme, kun huomaat, että sateenvarjo jäi kotiin
ilme|cake-slice|Tee ilme, kun joku ottaa viimeisen kakkupalan
ilme|alarm-clock|Tee ilme, kun herätyskello soi lomapäivänä
ilme|magic-hat|Tee ilme, kun taikuri vetää hatusta kanin
ilme|spider-alt|Tee ilme, kun hämähäkki laskeutuu eteesi
ilme|mirror-mirror|Tee ilme, kun herätessä hiukset ovat pystyssä
kasi|cookie|Nosta käsi, jos olet syönyt keksejä salaa
kasi|dutch-bike|Nosta käsi, jos olet pyöräillyt ilman käsiä
kasi|swimfins|Nosta käsi, jos osaat uida selällään
kasi|hot-surface|Nosta käsi, jos olet hypännyt saunasta lumeen
kasi|tooth|Nosta käsi, jos olet jännittänyt hammaslääkäriä
kasi|pizza-slice|Nosta käsi, jos tykkäät ananaksesta pizzassa
kasi|night-sky|Nosta käsi, jos olet nähnyt revontulet
kasi|fishing-pole|Nosta käsi, jos olet pilkkinyt jäällä
sormet|hot-surface|Näytä sormilla, montako kertaa kävisit saunassa viikossa
sormet|stairs-cake|Näytä sormilla, montako kerrosta tekisit kakkuun
sormet|sitting-dog|Näytä sormilla, montako koiraa haluaisit
sormet|soccer-ball|Näytä sormilla, kuinka hyvin osaat pelata jalkapalloa
sormet|candle-light|Näytä sormilla, montako kynttilää sytyttäisit pöydälle
osoita|chef-toque|Osoita sitä, joka tekee parhaat ruoat
osoita|drama-masks|Osoita sitä, joka nauraa kovimmin
osoita|chocolate-bar|Osoita sitä, joka pitää eniten suklaasta
osoita|skis|Osoita sitä, joka hiihtää kovimmin
osoita|idea|Osoita sitä, jolla on hauskimmat ideat
osoita|open-book|Osoita sitä, joka kertoo parhaat tarinat
ilme|present|Tee ilme, kun saat juuri toivomasi lahjan
ilme|ghost|Tee ilme, kun kuulet ullakolta kolinaa
ilme|trophy|Tee ilme, kun voitat kilpailun
ilme|cat|Tee ilme, kun kissa tulee syliin
ilme|waves|Tee ilme, kun hyppäät kylmään järveen
`;

/** Kuka meistä… Vain kilttejä väitteitä: kenenkään ulkonäköä, rahoja tai virheitä ei kommentoida. */
export const ENITEN_RIVIT = `
nukahtaisi ensimmäisenä elokuvaan?
söisi viimeisen pullan kysymättä?
pärjäisi parhaiten autiolla saarella?
eksyisi varmimmin metsään?
keksisi parhaan vitsin?
nauraisi ensimmäisenä, kun pitäisi olla hiljaa?
voittaisi tuijotuskilpailun?
uskaltaisi koskea käärmeeseen?
puhuisi avaruusolennon ympäri?
olisi paras salainen agentti?
unohtaisi, mihin laittoi puhelimen?
heräisi lomallakin aikaisin?
tanssisi ensimmäisenä juhlissa?
rakentaisi hienoimman lumilinnan?
pelästyisi kummitusta eniten?
ystävystyisi lohikäärmeen kanssa?
söisi eniten jäätelöä?
laulaisi suihkussa kovimmin?
olisi paras kapteeni merirosvolaivalle?
lukisi ohjeet viimeiseksi?
voittaisi piilosilla?
saisi kissan tottelemaan?
pitäisi salaisuuden parhaiten?
kertoisi salaisuuden vahingossa?
selviäisi viikon ilman puhelinta?
puhuisi unissaan?
pukeutuisi hassuimpaan naamiaisasuun?
keksisi uuden eläinlajin nimen?
joutuisi nauramaan väärässä paikassa?
löytäisi kadonneet avaimet?
olisi paras opettaja?
jaksaisi kävellä pisimpään?
ottaisi päiväunet missä vain?
söisi oudoimman voileivän?
voittaisi tietokilpailun yksin?
itkisi surullisessa elokuvassa?
pakkaisi matkalle liikaa tavaraa?
myöhästyisi omilta synttäreiltään?
adoptoisi kymmenen koiraa?
keksisi robotin, joka siivoaa?
lähtisi ensimmäisenä avaruuteen?
huijaisi lautapelissä?
antaisi parhaan halauksen?
pelastaisi siilin tien yli?
saisi kukat kasvamaan?
kuulisi oudon äänen yöllä?
väittäisi, ettei ole väsynyt?
löytäisi eniten mustikoita?
tekisi parhaat letut?
kaatuisi luistinradalla tyylikkäimmin?
puhuisi eniten eläimille?
olisi hyvä presidentti?
pelaisi vielä yhden erän?
söisi aamupalaksi kakkua?
saisi vauvan nauramaan?
muistaisi kaikkien syntymäpäivät?
uisi kylmimmässä vedessä?
piirtäisi parhaan hevosen?
sanoisi ”vielä viisi minuuttia”?
löytäisi aarteen?
voittaisi kädenväännön?
huomaisi, jos joku vaihtaisi kampausta?
keksisi parhaan piilopaikan karkeille?
pärjäisi keskiajalla?
soittaisi ilmakitaraa hienoimmin?
lähtisi yöretkelle metsään?
pitäisi pisimmän puheen?
nauraisi omalle vitsilleen?
ryhtyisi kuuluisaksi laulajaksi?
voittaisi syömiskilpailun?
*kuulisi kulkuset ensimmäisenä?
*söisi eniten pipareita?
*paketoisi lahjat kauneimmin?
*heräisi jouluaamuna ensimmäisenä?
jäisi suustaan kiinni naapurin kanssa?
osaisi kesyttää villihevosen?
kompastuisi omiin kengännauhoihinsa?
söisi jälkiruoan ennen ruokaa?
keksisi parhaan tekosyyn?
lähtisi ensimmäisenä uimaan?
saisi nuotion syttymään sateessa?
huomaisi, jos taulu olisi vinossa?
jättäisi sukat lattialle?
rakentaisi majan olohuoneeseen?
osaisi reitin ilman karttaa?
nauraisi niin, että kaikki muutkin nauravat?
puhuisi robotin kanssa tuntikausia?
valitsisi ravintolassa saman annoksen joka kerta?
maistaisi tuntematonta ruokaa ensimmäisenä?
pärjäisi parhaiten sirkuksessa?
pelastaisi muut zombeilta?
hukkaisi lapasensa?
osaisi nukkua seisaaltaan?
voittaisi tanssikilpailun?
tekisi maailman isoimman voileivän?
lukisi kirjan yhdessä päivässä?
kertoisi parhaan iltasadun?
säikähtäisi omaa varjoaan?
auttaisi ensimmäisenä eksynyttä turistia?
saisi naapurin koiran parhaaksi kaverikseen?
muistaisi, missä kaikki on?
ostaisi jotain, mitä ei tarvitse?
olisi paras salapoliisi?
olisi paras yllätysjuhlien järjestäjä?
paljastaisi yllätysjuhlat vahingossa?
laittaisi ketsuppia kaikkeen?
kävisi juttelemaan kenelle tahansa?
ehtisi bussiin viime sekunnilla?
pukisi paidan väärin päin?
osaisi korjata rikkinäisen pyörän?
pudottaisi leivän voipuoli alaspäin?
puhuisi hassuimmalla äänellä?
jäisi katsomaan vielä yhden jakson?
voittaisi kivi, paperi, sakset -turnauksen?
kiipeäisi korkeimmalle puuhun?
viihtyisi mökillä pisimpään?
keksisi parhaan nimen lemmikille?
tunnistaisi laulun ensimmäisestä sävelestä?
söisi sitruunan irvistämättä?
järjestäisi sukat värin mukaan?
halaisi puuta?
juttelisi huonekasveille?
pitäisi valoja päällä koko yön?
olisi hyvä eläintenhoitaja?
jäisi koukkuun palapeliin?
saisi mykänkin nauramaan?
kirjoittaisi oman kirjan?
pyytäisi anteeksi tuolilta, johon törmäsi?
olisi paras radiojuontaja?
rakentaisi aikakoneen?
hiipisi yöllä jääkaapille?
pysyisi rauhallisena, vaikka talossa olisi lohikäärme?
osaisi hassuimman irvistyksen?
ehdottaisi vielä yhtä retkeä?
vetäisi kaikki mukaan letkajenkkaan?
tekisi parhaan lumienkelin?
jättäisi puhelimen jääkaappiin?
lähtisi maailmanympärysmatkalle huomenna?
tuntisi eniten lintuja nimeltä?
paistaisi täydelliset makkarat?
hyppäisi vesilätäkköön aikuisenakin?
näkisi yöllä hassuimmat unet?
osaisi viheltää kovimmin?
olisi tarkin hiekkalinnan rakentaja?
jaksaisi selittää säännöt kaikille?
kuuntelisi parhaiten, kun jollain on murhe?
keksisi sateisellekin päivälle tekemistä?
ilahtuisi eniten yllätysvieraista?
saisi kaikki syömään parsakaalia?
*laulaisi joululauluja jo lokakuussa?
*arvaisi paketin sisällön ravistamalla?
*olisi ahkerin tonttu pajalla?
saisi kaikki nauramaan tylsässä jonossa?
osaisi rakentaa majan metsään?
pärjäisi parhaiten jäätelötehtaan johtajana?
osaisi lukea karttaa ilman puhelinta?
jäisi kiinni karkkikaapilta?
tietäisi kaikkien lempiruoat?
voittaisi kilpajuoksun hiekkarannalla?
voittaisi lumisodan?
pärjäisi parhaiten sirkuksen akrobaattina?
olisi hyvä sääennustaja?
tekisi parhaan hiekkalinnan?
tanssisi keittiössä yksin?
hukkaisi pipon ensimmäisenä?
laskisi rohkeimmin pulkkamäkeä?
kertoisi kummitustarinan pelottavimmin?
tietäisi kaikki laulujen sanat?
osaisi puhua eläimille?
lukisi koko illan?
tekisi kaikista paperilennokeista pisimmälle lentävät?
uskaltaisi laulaa yksin lavalla?
syöttäisi sorsia rannalla?
olisi paras kapteeni avaruusalukselle?
voittaisi rauhallisuuskilpailun?
löytäisi neljäapilan?
keksisi parhaan nimen bändille?
kokoaisi palapelin nopeimmin?
jäisi lumeen leikkimään viimeiseksi?
rakastaisi asua majakassa?
tekisi suurimman kakun?
muistaisi pakata hammasharjan?
nauraisi omille vitseilleen eniten?
olisi paras kummitusjahdissa?
syöttäisi lemmikille herkkuja salaa?
voittaisi vesisotakisan?
istuisi pisimpään saunassa?
osaisi tehdä taikatempun?
kävisi kalassa aamuviideltä?
lähtisi vaeltamaan Lappiin?
nukahtaisi automatkalla ensimmäisenä?
olisi paras museo-oppaana?
tietäisi eniten dinosauruksista?
keksisi uuden jäätelömaun?
olisi aina valmis seikkailuun?
voittaisi muistipelin?
olisi hyvä ritari?
tekisi parhaat voileivät?
pukeutuisi aina värikkäimmin?
jättäisi viimeisen palan muille?
rakastaisi hevosia eniten?
puhuisi kasveille?
pitäisi parhaan juhlapuheen?
juoksisi maratonin?
ottaisi kuvan kaikesta?
olisi paras kokki autiolla saarella?
osaisi soittaa jotain soitinta?
tulisi kuuluisaksi?
pitäisi parhaan huolen kotieläimistä?
olisi rohkein ottamaan sammakon käteen?
jaksaisi rakentaa legoja pisimpään?
säikähtäisi pimeässä huoneessa?
keksisi parhaan tarinan nukkumaanmenoon?
ostaisi kaikki kaupan suklaat?
lähtisi ensimmäisenä uimaan avantoon?
löytäisi tiensä labyrintista?
olisi paras kuvaaja?
sanoisi ensimmäisenä hyvää huomenta?
voittaisi piirustuskilpailun?
pärjäisi ilman sähköä viikon?
ystävystyisi kaikkien kanssa?
osaisi tehdä kärrynpyörän?
rakentaisi lumiukon katolle?
olisi hyvä Kuun ensimmäisenä asukkaana?
suuttuisi lautapelissä?
nauraisi kutitettaessa eniten?
hymyilisi valokuvissa aina?
osaisi selittää vaikean asian helposti?
pitäisi kiinni säännöistä?
olisi hauskin tv-juontaja?
lähtisi mukaan mihin tahansa?
söisi eniten jäätelöä talvella?
tietäisi parhaiten, mitä tehdä hädässä?
voittaisi tietovisan Suomesta?
tunnistaisi eniten tähtikuvioita?
osaisi parhaiten ottaa rennosti?
istuttaisi eniten kukkia?
olisi paras keksijä?
keräisi eniten kiviä rannalta?
kuuntelisi samaa laulua kymmenen kertaa?
laittaisi kaikkeen kanelia?
hyppäisi korkeimmalta laiturilta?
olisi paras puhumaan puhelimessa?
jäisi juttelemaan kaupan kassalle?
keksisi parhaan vitsin dinosauruksesta?
osaisi viheltää laulun?
rakentaisi linnunpöntön?
pärjäisi viidakossa?
syöttäisi hevoselle porkkanan?
tekisi pisimmän lumitunnelin?
osaisi taittaa paperilinnun?
ottaisi päiväunet keskellä päivää?
istuisi junassa ikkunapaikalla?
heittäisi kiven pisimmälle veteen?
löytäisi kadonneen kaukosäätimen?
tietäisi kellonajan katsomatta?
voittaisi tanssikilpailun ilman musiikkia?
olisi hyvä kuningas tai kuningatar?
kertoisi parhaat kuulumiset?
lähtisi ensimmäisenä tanssimaan häissä?
ymmärtäisi kissan ajatukset?
selviäisi parhaiten lumimyrskystä?
osaisi kesyttää lohikäärmeen?
söisi eniten pullaa kahvipöydässä?
osaisi laskea päässään nopeimmin?
olisi paras eläinlääkäri?
huomaisi ensimmäisenä sateenkaaren?
löytäisi parhaat sienipaikat?
ryntäisi ensimmäisenä ulos lumisateeseen?
pitäisi pisimmät yöunet?
voittaisi hiihtokilpailun?
osaisi parhaiten piiloutua?
tekisi oudoimman pizzan?
kirjoittaisi kauneimman kortin?
olisi hyvä uutistenlukija?
osaisi tehdä parhaan ilmeen?
sanoisi aina kyllä seikkailulle?
voittaisi pallonheittokisan?
kertoisi salaisuuden ensimmäisenä isovanhemmille?
viettäisi päivän mieluiten pihalla?
löytäisi tiensä kotiin pimeässä?
pakkaisi eväät retkelle?
olisi paras kummitus?
osaisi jonglöörata?
saisi kaikki laulamaan mukana?
tekisi kauneimman jäälyhdyn?
olisi hyvä maanviljelijä?
ehtisi joka paikkaan ajoissa?
osaisi parhaiten lohduttaa?
tietäisi eniten avaruudesta?
nauraisi vielä huomennakin tämän päivän jutuille?
olisi paras isäntä tai emäntä juhlissa?
*tekisi kauneimman piparkakkutalon?
*laulaisi joululauluja koko joulukuun?
*kirjoittaisi pisimmän joulutoivelistan?
olisi paras kirjailija?
saisi oravan syömään kädestä?
tekisi pisimmän paperiketjun?
olisi parhaiten pukeutunut juhlissa?
muistaisi parhaiten vanhat jutut?
lähtisi kuumailmapallolentoon?
osaisi ennustaa sään pilvistä?
löytäisi aina parhaan istumapaikan?
saisi vauvan nukahtamaan?
nauraisi kovimmin elokuvateatterissa?
kantaisi eniten kauppakasseja kerralla?
rakentaisi korkeimman korttitalon?
olisi paras aarteenetsijä?
kertoisi parhaan tarinan omasta lapsuudestaan?
olisi hyvä opettaja dinosauruksille?
saisi pandan nauramaan?
osaisi parhaiten matkia eläimiä?
lähtisi ensimmäisenä seikkailuun aarrekartan perässä?
osaisi sytyttää saunan parhaiten?
olisi paras kartanpiirtäjä?
istuisi pisimpään pilkillä?
syöttäisi kaikki naapurin linnut?
pukeutuisi juhliin verkkareissa?
tietäisi kaikki tähtikuviot?
olisi paras kertomaan kummitusjuttuja?
saisi kaikki tanssimaan?
keksisi parhaan salakielen?
olisi paras vahtimaan vauvaa?
osaisi vaihtaa rengasta?
löytäisi aina tien mummolaan?
keksisi uuden lautapelin?
ottaisi kotiin löytökissan?
pitäisi kiinni aikataulusta?
ottaisi aina toisen annoksen?
lukisi ääneen hassuimmalla äänellä?
olisi paras ajamaan bussia?
osaisi laittaa letit?
istuisi ensimmäisenä aamupalapöydässä?
oppisi uuden kielen nopeimmin?
voittaisi minigolfissa?
olisi hyvä uutisten sääennustaja?
juoksisi kesällä paljain jaloin?
keräisi kaikki kävyt metsästä?
löytäisi taskustaan jotain yllättävää?
huomaisi ensimmäisenä, jos kakku puuttuu?
jaksaisi kuunnella pisimpään?
päättäisi aina, mitä syödään?
saisi kissan tulemaan syliin?
tekisi parhaat kesäjuomat?
olisi hyvä metsänvartija?
heittäisi parhaan lumipallon?
olisi paras lohikäärmeen kouluttaja?
uskaltaisi koskea mustekalaan?
olisi tarkin palapelin kokoaja?
löytäisi neljäapilan ensimmäisenä?
puhuisi aamulla eniten?
puhuisi illalla eniten?
olisi rauhallisin hätätilanteessa?
osaisi neuloa sukan?
osaisi rakentaa kanakopin?
olisi paras karaokessa?
nauraisi kovimmin sarjakuville?
ottaisi mieluiten päiväunet sohvalla?
olisi hyvä kapteeni purjeveneelle?
pelastaisi kaikki ötökät ikkunasta ulos?
tekisi suurimman lumipallon?
olisi hyvä maatilan isäntä tai emäntä?
saisi kaikki syömään pinaattia?
pystyisi olemaan hiljaa minuutin?
kertoisi saman vitsin kolmesti?
voittaisi pullan syöntikilpailun?
istuttaisi suurimman kasvimaan?
selviäisi parhaiten keskiaikaisessa linnassa?
osaisi lypsää lehmän?
pitäisi parhaan puheen synttäreillä?
ottaisi hauskimman selfien?
löytäisi kaupasta aina parhaat tarjoukset?
saisi aina parhaan paikan jonossa?
muistaisi kaikkien lempivärit?
hymyilisi kuvassa silmät kiinni?
nukkuisi teltassa mieluiten?
olisi paras robottien rakentaja?
olisi hyvä kirjastonhoitaja?
löytäisi kadonneen sukan?
osaisi pelata shakkia parhaiten?
lähtisi mukaan kuumailmapalloon?
arvaisi elokuvan lopun etukäteen?
näyttäisi kuvissa aina yllättyneeltä?
hyppäisi ensimmäisenä trampoliinille?
olisi paras eläinten nimeäjä?
laulaisi kovimmin onnittelulaulun?
pitäisi taskussaan aina karkkia?
olisi paras parturi?
osaisi kertoa, mitä pilvissä näkyy?
keksisi parhaan juhlateeman?
olisi hyvä avaruusaseman komentaja?
tietäisi parhaiten, mikä on totta ja mikä tarua?
keksisi lautapeliin omat säännöt?
eksyisi ostoskeskuksessa?
tekisi pisimmän lumiukon?
olisi paras pitkän matkan uimari?
viettäisi päivän mieluiten kirjastossa?
olisi hauskin sarjakuvahahmo?
tunnistaisi linnut laulusta?
tietäisi eniten autoista?
tietäisi eniten eläimistä?
pärjäisi parhaiten viikinkiretkellä?
ratsastaisi kamelilla?
voittaisi kärrynpyöräkilpailun?
asuisi mielellään puumajassa?
nukahtaisi saunan lauteille?
*arvaisi kaikki joululahjansa etukäteen?
*laittaisi eniten jouluvaloja?
osaisi rakentaa parhaan lumilinnan?
keksisi hauskimman nimen koiralle?
jaksaisi leikkiä pisimpään?
osaisi parhaiten opettaa uuden leikin?
pärjäisi parhaiten avaruusmatkalla?
keksisi parhaan iltasadun?
*olisi paras tonttu joulupukin pajassa?
osaisi parhaiten rauhoittaa itkevän vauvan?
löytäisi ensimmäisenä piilotetun suklaan?
olisi paras eläintenhoitaja?
olisi paras tanssija häissä?
olisi paras retkikumppani metsässä?
osaisi parhaiten pakata auton?
olisi paras uutistenlukija?
keksisi parhaan joukkueen nimen?
olisi paras jalkapallomaalivahti?
pärjäisi parhaiten tietovisassa?
osaisi parhaiten rakentaa legoista?
*tekisi parhaan piparkakkutalon?
olisi paras taikuri?
osaisi parhaiten tehdä lumienkelin?
lauleskelisi eniten päivän aikana?
olisi paras sirkustaiteilija?
olisi paras karaokelaulaja?
olisi paras kalastaja?
osaisi parhaiten tehdä paperilennokin?
olisi paras ohjaaja elokuvalle?
voittaisi ratsastuskilpailun?
olisi paras puutarhuri?
löytäisi parhaan piilopaikan?
olisi paras kokki leirinuotiolla?
tekisi hienoimman hiekkalinnan?
osaisi parhaiten keksiä uuden pelin?
olisi paras talonmies satulinnassa?
jaksaisi kävellä pisimmälle?
osaisi parhaiten piirtää hevosen?
olisi paras kirjastonhoitaja?
keksisi hauskimman tanssiliikkeen?
olisi rohkein vuoristoradassa?
voittaisi syömäpuikkokilpailun?
olisi paras uintiopettaja?
huomaisi ensimmäisenä revontulet?
olisi paras tähtitieteilijä?
`;

/** alapää | yläpää */
export const MITTARI_RIVIT = `
Kylmä|Kuuma
Hiljainen|Äänekäs
Hidas|Nopea
Pehmeä|Kova
Pieni|Suuri
Tylsä|Jännittävä
Helppo|Vaikea
Halpa|Kallis
Paha haju|Hyvä haju
Surullinen|Iloinen
Kiltti eläin|Pelottava eläin|-
Arki|Juhla
Kevyt|Painava
Vanha|Uusi
Kuiva|Märkä
Epäterveellinen|Terveellinen
Tarpeeton|Välttämätön
Ruma|Kaunis
Lapsellinen|Aikuismainen
Turvallinen|Vaarallinen
Mauton|Voimakas maku
Rauhallinen paikka|Vilkas paikka
Huono lemmikki|Hyvä lemmikki
Huono supervoima|Hyvä supervoima|-
Huono lahja|Hyvä lahja
Likainen|Puhdas
Lyhyt|Pitkä
Tavallinen|Outo
Hyödytön taito|Hyödyllinen taito|-
Huono pizzatäyte|Hyvä pizzatäyte
Aamun juttu|Illan juttu
Talven juttu|Kesän juttu
Sisällä|Ulkona
Suolainen|Makea
Pehmoinen|Piikikäs
Harvinainen|Yleinen
Ei pelota yhtään|Pelottaa kovasti
Huono eväs|Hyvä eväs
Helppo piirtää|Vaikea piirtää
Laiska|Ahkera
Matala|Korkea
Huono tekosyy|Hyvä tekosyy|-
Ei sovi saunaan|Sopii saunaan
Väsyttää|Piristää
Tyhmä idea|Nerokas idea
Huono ääni|Ihana ääni
Pimeä|Valoisa
Sopii yhdelle|Sopii isolle porukalle
Unohtuu helposti|Muistaa aina
Hyvä asu kouluun|Hyvä asu naamiaisiin
Ei naurata|Naurattaa vedet silmiin
Maan alla|Taivaalla
Huono nimi koiralle|Hyvä nimi koiralle
Vauvan ruoka|Aikuisten ruoka
Sileä|Karhea
Kestää hetken|Kestää ikuisesti
Nolo|Tyylikäs
Huono kulkuneuvo|Hyvä kulkuneuvo
Luonnossa|Kaupungissa
Ei ehdi ikinä|Aina aikaa|-
*Ei jouluinen|Hyvin jouluinen
*Huono joululahja|Täydellinen joululahja
Hapan|Makea
Rento|Juhlallinen
Huono piilopaikka|Hyvä piilopaikka
Helppo unohtaa kotiin|Aina mukana
Heikko|Vahva
Tyhjä|Täynnä
Ohut|Paksu
Huono retkikohde|Hyvä retkikohde
Tuoksuu metsältä|Tuoksuu pullalta
Vettä hylkivä|Imee vettä
Huono herätysääni|Hyvä herätysääni
Pyöreä|Kulmikas
Ei saa koskea|Saa halata
Menee helposti rikki|Ei mene ikinä rikki
Huono aarre|Hyvä aarre
Sopii arkeen|Sopii linnan juhliin
Huono välipala|Hyvä välipala
Lapset rakastavat|Aikuiset rakastavat
Vanhanaikainen|Tulevaisuuden juttu
Huono harrastus sisälle|Hyvä harrastus sisälle
Tarvitsee hiljaisuutta|Tarvitsee kovaa meteliä
Liukas|Tahmea
Joustava|Jäykkä
Väritön|Värikäs
Helppo opetella|Vaatii vuosien harjoittelun
Huono nimi kissalle|Hyvä nimi kissalle
Jokapäiväinen|Kerran elämässä
Ei mahdu taskuun mitenkään|Mahtuu hyvin taskuun
Hyvä yksin|Parempi yhdessä
Tavallinen ammatti|Ihmeellinen ammatti|-
Huono työkalu|Hyvä työkalu
Hidas eläin|Nopea eläin|-
Pieni eläin|Valtava eläin|-
Harmiton|Vaatii kypärän
Huono tuoksukynttilä|Hyvä tuoksukynttilä
Ei kuulu jääkaappiin|Kuuluu jääkaappiin
Ilmainen|Maksaa omaisuuden
Huono aihe tarinaan|Hyvä aihe tarinaan
Ei kaivata takaisin|Kaivataan takaisin
Ei sotke yhtään|Sotkee koko keittiön
Heti valmis|Kestää ikuisuuden
Rapea|Mössö
Huono leivän päällä|Hyvä leivän päällä
Lähellä|Kaukana|-
Vähän|Paljon
Järkevä|Hassu
Huono paikka torkuille|Hyvä paikka torkuille
Tosi vakava|Tosi hauska
Tuttu kaikille|Melkein kukaan ei tunne
Tehty käsin|Tehty koneella
Ei saa hikeä pintaan|Hiki virtaa
Huono uutinen|Hyvä uutinen|-
Haalea|Räikeä
Kuuluu kaappiin|Kuuluu seinälle
Huono vene|Hyvä vene
Ei ärsytä|Ärsyttää kovasti
Huono lumiukon nenä|Hyvä lumiukon nenä
Ihmisen tekemä|Luonnon tekemä
Huono lohduttaja|Hyvä lohduttaja
Ei kannata kerätä|Kannattaa kerätä
Menee ohi hetkessä|Jää päähän soimaan
Huono ensivaikutelma|Hyvä ensivaikutelma
Ei naapuriin kuulu|Koko kylä kuulee
*Huono kuusenkoriste|Hyvä kuusenkoriste
*Ei sovi joulupöytään|Sopii joulupöytään
Kylmä ruoka|Kuuma ruoka
Hiljainen leikki|Meluisa leikki
Lapsille tylsä|Lapsille hauska
Aikuisille tylsä|Aikuisille hauska
Helppo kantaa|Mahdoton kantaa
Huono tyyny|Hyvä tyyny
Huono hattu|Hyvä hattu
Ruma ääni|Kaunis ääni
Huono kotiin|Hyvä kotiin
Huono retkeen|Hyvä retkeen
Huono lahja mummolle|Hyvä lahja mummolle
Huono lahja vaarille|Hyvä lahja vaarille
Huono museoesine|Hyvä museoesine
Kesyä|Villiä
Pehmeä halata|Kova halata
Sopii juhannukseen|Sopii pääsiäiseen
Kuuluu keittiöön|Kuuluu autotalliin
Kuuluu kylpyhuoneeseen|Kuuluu makuuhuoneeseen
Kuuluu metsään|Kuuluu kaupunkiin
Kuuluu menneisyyteen|Kuuluu tulevaisuuteen
Ruoka|Ei ruokaa
Vaarallinen syödä|Turvallinen syödä
Kevyt nostaa|Painava nostaa
Mahtuu taskuun|Ei mahdu taloon
Elävä|Eloton
Pyöreä|Litteä
Kesäkuuma|Talvikylmä
Koristeellinen|Käytännöllinen
Tuoksuton|Voimakkaan tuoksuinen
Ystävällinen|Pelottava
Rauhoittava|Kiihdyttävä
Arkinen|Juhlava
Lasten juttu|Aikuisten juttu
Huono soitin|Hyvä soitin
Huono kypärä|Hyvä kypärä
Ei kellu|Kelluu
Ei sovi kouluun|Sopii kouluun
Sopii junamatkalle|Ei sovi junamatkalle
Huono paikka tanssia|Hyvä paikka tanssia
Kiusallinen|Ihana
Tylsä esine|Hauska esine
Pitkäikäinen|Lyhytikäinen
Kuuluu lattialle|Kuuluu kattoon
Märkänä huono|Märkänä hyvä
Hyvä pienenä|Hyvä isona
Suloinen|Karmiva
Herkkä|Kestävä
Kotimainen|Ulkomainen
Tuttu|Vieras
Kuiskaus|Huuto
Laiskottaa|Innostaa
Ei kastu|Kastuu heti
Pehmoinen|Kovakuorinen
Halpa joululahja|Kallis joululahja
Sopii vauvalle|Sopii vaarille
Sopii merirosvolle|Sopii prinsessalle
Sopii ritarille|Sopii robotille
Sopii mökille|Sopii kaupunkiin
Sopii joulupöytään|Sopii grillijuhliin
Huono maskotti|Hyvä maskotti
Huono lumiukon hattu|Hyvä lumiukon hattu
Huono lahja opettajalle|Hyvä lahja opettajalle
Huono asia pudota|Hyvä asia pudota
Hyvä haistaa|Paha haistaa
Hyvä kuulla|Paha kuulla
Hauska sana|Tylsä sana
Muistuttaa kesää|Muistuttaa talvea
Muistuttaa lapsuutta|Muistuttaa nykyaikaa
Aamupäivä|Iltapäivä
Kevät|Syksy
Joka koti|Ei kukaan kotona
Sopii yksin|Sopii yhdessä
Helppo selittää|Vaikea selittää
Helppo näytellä|Vaikea näytellä
Tylsää odottaa|Kiva odottaa
Huono sohvalla|Hyvä sohvalla
Matala ääni|Korkea ääni
Raskas|Leijuva
Vanhanaikainen|Moderni
Ihmisille|Eläimille
Tylsä tuoksu|Herkullinen tuoksu
Pysyy paikallaan|Liikkuu koko ajan
Kaupassa|Kotona
Tavallinen|Taianomainen
Huono pukeutua|Hyvä pukeutua
Ei sovi kuuhun|Sopii kuuhun
Ei sovi sirkukseen|Sopii sirkukseen
Ei sovi ritarin linnaan|Sopii ritarin linnaan
Ei hymyilytä|Hymyilyttää
Viilentää|Lämmittää
Huono tanssipari|Hyvä tanssipari
Hyvä yöllä|Hyvä päivällä
Huono naamiaisasu|Hyvä naamiaisasu
Hiljentää|Kovaäänistää
Väriltään tylsä|Väriltään iloinen
Vähän ääntä|Kova meteli
Muistuttaa merta|Muistuttaa metsää
Vesillä|Maalla
Hyvä lahja vauvalle|Huono lahja vauvalle
Ei mahdu autoon|Mahtuu autoon
Huono matkamuisto|Hyvä matkamuisto
Huono sadepäivän juttu|Hyvä sadepäivän juttu
Hyvä tuoksu talossa|Paha tuoksu talossa
Pikkuruinen|Jättimäinen
Yksinkertainen|Monimutkainen
Huono ensimmäinen sana|Hyvä ensimmäinen sana
Sopii kesämökille|Ei sovi kesämökille
Rentouttava|Stressaava
Kirkas|Himmeä
Pieni ilo|Suuri ilo
Ei herätä tunteita|Herättää paljon tunteita
*Joulun alla|Juhannuksena
*Tontun juttu|Joulupukin juttu
Hyvä tyynynä|Huono tyynynä
Herättää ihailua|Herättää naurua
Hyvä uima-altaassa|Huono uima-altaassa
Hyvä lumessa|Huono lumessa
Sopii kirjastoon|Sopii diskoon
Arvokas|Arvoton
Kaipaa huoltoa|Ei tarvitse huoltoa
Vanha keksintö|Uusi keksintö
Kotoisa|Kolkko
Sopii mummolaan|Sopii avaruusasemalle
Hyvä naamio|Huono naamio
Herättää muistoja|Ei herätä muistoja
Vaatii kärsivällisyyttä|Hoituu hetkessä
Kuuluu satuihin|Kuuluu uutisiin
Kotimaan matkalle|Ulkomaanmatkalle
Hyvä ystävä|Huono ystävä
Huono elokuva|Hyvä elokuva|-
Huono laulu|Hyvä laulu|-
Huono kirja|Hyvä kirja|-
Huono lautapeli|Hyvä lautapeli|-
Tylsä urheilulaji|Hauska urheilulaji|-
Helppo urheilulaji|Vaikea urheilulaji|-
Huono ammatti|Unelma-ammatti|-
Huono lomakohde|Unelmien lomakohde|-
Huono paikka asua|Hyvä paikka asua|-
Ruma väri|Kaunis väri|-
Huono jäätelömaku|Paras jäätelömaku|-
Huono karkki|Paras karkki|-
Huono aamupala|Paras aamupala|-
Huono synttäriohjelma|Paras synttäriohjelma|-
Huono piirretty|Paras piirretty|-
Huono satuhahmo|Paras satuhahmo|-
Pahis|Hyvis|-
Pelottava hahmo|Suloinen hahmo|-
Heikko supersankari|Vahva supersankari|-
Huono lauantai-ilta|Täydellinen lauantai-ilta|-
Huono kesäpäivä|Täydellinen kesäpäivä|-
Huono talvipäivä|Täydellinen talvipäivä|-
Huono nimi lohikäärmeelle|Hyvä nimi lohikäärmeelle|-
Huono nimi robotille|Hyvä nimi robotille|-
Huono nimi hevoselle|Hyvä nimi hevoselle|-
Huono nimi laivalle|Hyvä nimi laivalle|-
Huono bändin nimi|Hyvä bändin nimi|-
Tylsä sana sanoa|Hauska sana sanoa|-
Huono neuvo|Hyvä neuvo|-
Huono vitsi|Hyvä vitsi|-
Huono tapa herätä|Ihana tapa herätä|-
Huono syy myöhästyä|Hyvä syy myöhästyä|-
Huono hetki nauraa|Hyvä hetki nauraa|-
Tylsä juhlapäivä|Paras juhlapäivä|-
Ärsyttävä tapa|Suloinen tapa|-
Pieni murhe|Iso murhe|-
Pieni kommellus|Iso kommellus|-
Fiksu eläin|Hölmö eläin|-
Huono uimari|Hyvä uimari|-
Tylsä harrastus|Hauska harrastus|-
Helppo harrastus|Vaikea harrastus|-
Halpa harrastus|Kallis harrastus|-
Vanhanaikainen nimi|Moderni nimi|-
Lyhyt sana|Pitkä sana|-
Helppo sana|Vaikea sana|-
Kaunis sana|Ruma sana|-
Hauska eläin|Vakava eläin|-
Pieni ongelma|Iso ongelma|-
Vaatii rohkeutta|Ei vaadi rohkeutta|-
Satua|Totta|-
Myytti|Fakta|-
Huono kahvileipä|Paras kahvileipä|-
Lähellä Suomea|Kaukana Suomesta|-
Kylmä maa|Lämmin maa|-
Iso kaupunki|Pieni kylä|-
Nopea tehdä|Hidas tehdä|-
Helppo resepti|Vaikea resepti|-
Arkiruoka|Juhlaruoka|-
Lasten herkku|Aikuisten herkku|-
Kesäruoka|Talviruoka|-
Rauhallinen eläin|Villi eläin|-
Helppo laulaa|Vaikea laulaa|-
Helppo lausua|Vaikea lausua|-
Huono taito hätätilanteessa|Hyvä taito hätätilanteessa|-
Tylsä tehtävä|Mieluisa tehtävä|-
Huono pelinimi|Hyvä pelinimi|-
Huono tv-ohjelma|Hyvä tv-ohjelma|-
Huono vuodenaika|Paras vuodenaika|-
Huono viikonpäivä|Paras viikonpäivä|-
Huono kellonaika|Paras kellonaika|-
Huono kotityö|Paras kotityö|-
Tylsä kouluaine|Paras kouluaine|-
Helppo kouluaine|Vaikea kouluaine|-
Huono tapa matkustaa|Paras tapa matkustaa|-
Huono pihaleikki|Paras pihaleikki|-
Huono lempinimi|Ihana lempinimi|-
Huono tervehdys|Hyvä tervehdys|-
Huono taikasana|Hyvä taikasana|-
Huono salasana|Hyvä salasana|-
Huono uusivuosilupaus|Hyvä uusivuosilupaus|-
Huono iltasatu|Paras iltasatu|-
Huono nukkumaanmenoaika|Hyvä nukkumaanmenoaika|-
Ei kiinnosta ketään|Kiinnostaa kaikkia|-
Pikkulapsen pelko|Aikuisen pelko|-
Pieni ilo|Valtava ilo|-
Huono yllätys|Ihana yllätys|-
Tylsä tarina|Jännittävä tarina|-
Ei naurata|Hysteerisen hauska|-
Ei koskaan muodissa|Aina muodissa
Yliarvostettu|Aliarvostettu
Nolo lahja|Siisti lahja
Nykyään harvinainen|Nykyään kaikilla
Toimii ilman sähköä|Vaatii sähköä
Kuka tahansa osaa|Vaatii taitoa
Kerran vuodessa|Joka päivä
Huono naapuri|Hyvä naapuri
Huono vartija|Hyvä vartija
Helppo valokuvata|Vaikea valokuvata
Huono heittää|Hyvä heittää
Huono potkaista|Hyvä potkaista
Huono istua|Hyvä istua
Mahdoton pinota|Helppo pinota
Helppo jakaa|Vaikea jakaa
Tuoksuu kesältä|Tuoksuu talvelta
Huono pelinappula|Hyvä pelinappula
Huono palkinto|Upea palkinto
Huono rumpu|Hyvä rumpu
Huono lelu|Paras lelu
Kuuluu Lappiin|Kuuluu Helsinkiin
Kuuluu 1980-luvulle|Kuuluu 2020-luvulle
Ei kuulu mummon käsilaukkuun|Kuuluu mummon käsilaukkuun
Ei kuulu taikurin hattuun|Kuuluu taikurin hattuun
Kuuluu sairaalaan|Kuuluu sirkukseen
Kuuluu satamaan|Kuuluu lentokentälle
Kuuluu maatilalle|Kuuluu kerrostaloon
Kuuluu kirkkoon|Kuuluu kauppakeskukseen
Kuuluu leikkipuistoon|Kuuluu toimistoon
Kuuluu uimarannalle|Kuuluu laskettelurinteeseen
Kuuluu aamupalaan|Kuuluu iltapalaan
Kuuluu teatteriin|Kuuluu stadionille
Kuuluu rockkonserttiin|Kuuluu oopperaan
Kuuluu vaellukselle|Kuuluu kylpylään
Kuuluu eläintarhaan|Kuuluu olohuoneeseen
Kuuluu dinosaurusten aikaan|Kuuluu robottien aikaan
Kuuluu satuun|Kuuluu tieteeseen
Kuuluu viidakkoon|Kuuluu napapiirille
Kuuluu mereen|Kuuluu aavikolle
Pieni ja söpö|Iso ja pelottava
Pitkä ja kapea|Lyhyt ja leveä
Liikkuu itse|Pitää liikuttaa
Kasvaa|Ei kasva
Parempi lämpimänä|Parempi kylmänä
Paranee vanhetessaan|Huononee vanhetessaan
Helppo korjata|Mahdoton korjata
Helppo löytää|Helppo hukata
Helppo piilottaa|Vaikea piilottaa
Helppo tunnistaa|Vaikea tunnistaa
Lempeä|Ankara
Rehellinen|Ovela
Ahne|Antelias
Tarkka|Huoleton
Kärsivällinen|Kärsimätön
Kiltti|Tuhma
Viisas|Hupsu
Ylpeä|Vaatimaton
Utelias|Välinpitämätön
Ujo|Rohkea
Nuorekas|Vanhahtava
Romanttinen|Käytännöllinen
Luotettava|Arvaamaton
Tosi suomalainen|Ei yhtään suomalainen
Ruotsalainen juttu|Italialainen juttu
Pääsiäisen juttu|Halloweenin juttu
Vapun juttu|Uudenvuoden juttu
Kesälomalle|Talvilomalle
Sopii kahvin kanssa|Ei sovi kahvin kanssa
Sopii puuroon|Ei todellakaan sovi puuroon
Pilaantuu nopeasti|Säilyy vuosia
Huono lahja pikkusisarukselle|Hyvä lahja pikkusisarukselle
Laiskan valinta|Ahkeran valinta
Ei koskaan mummolassa|Aina mummolassa
Ei meidän juttu|Tosi meidän juttu
Mummojen juttu|Teinien juttu
Vauvojen juttu|Vaarien juttu
Huono runon aihe|Hyvä runon aihe
Huono ystävänpäivälahja|Hyvä ystävänpäivälahja
Huono valokuvan kohde|Hyvä valokuvan kohde
Huono koriste|Hieno koriste
Sopii kerrostaloon|Ei sovi kerrostaloon
Tavallinen kotona|Outo kotona
Huono vaihtokauppa|Hyvä vaihtokauppa
Huono asia lainata|Hyvä asia lainata
Huono kantaa kotiin|Hyvä kantaa kotiin
Harvoin käytössä|Jatkuvasti käytössä
Helppo käyttää|Tarvitsee ohjekirjan
Hiljainen käyttää|Meluisa käyttää
Ei pala|Palaa hyvin
Ei uppoa|Uppoaa heti
Huono heittää veteen|Hyvä heittää veteen
Turvallinen lapselle|Ei lasten käsiin
Kestää koiran|Koira syö sen heti
Kissa rakastaa|Kissa vihaa
Sopii vaarin taskuun|Ei mahdu vaarin taskuun
Sopii kesäteatteriin|Sopii avaruuselokuvaan
Sopii ritarin kilpeen|Ei sovi ritarin kilpeen
Sopii lippuun|Ei sovi lippuun
Sopii hääkakun päälle|Ei sovi hääkakun päälle
Sopii postimerkkiin|Ei sovi postimerkkiin
Sopii taikurin temppuun|Ei sovi taikurin temppuun
Sopii merirosvon arkkuun|Ei sovi merirosvon arkkuun
Sopii maalaukseen|Ei sovi maalaukseen
Sopii lauluun|Ei sovi lauluun
Sopii pilkille|Ei sovi pilkille
Sopii junaan|Ei sovi junaan
Hyvä joululahja vaarille|Huono joululahja vaarille
Hyvä mummolle|Hyvä teinille
Söpö|Karu
Kalliin näköinen|Halvan näköinen
Ihana kosketus|Inhottava kosketus
Kutittaa|Ei kutita
Pöllyää|Ei pölyä
Haisee hyvältä märkänä|Haisee pahalta märkänä
Tuoksuu mummolalta|Ei tuoksu mummolalta
Kuulostaa kesältä|Kuulostaa syksyltä
Muistuttaa lomaa|Muistuttaa maanantaita
Muistuttaa koulua|Muistuttaa kesälomaa
Rauhallinen ääni|Hermostuttava ääni
Kiiltää|Ei kiillä
Painava taskussa|Kevyt taskussa
Huono pyykkikoneessa|Kestää pyykkikoneen
Mahtuu postilaatikkoon|Ei mahdu postilaatikkoon
Kantaa yksin|Tarvitaan neljä kantajaa
Halvempi kuin pulla|Kalliimpi kuin auto
Vanhempi kuin vaari|Uudempi kuin puhelin
Jokaisessa kodissa|Melkein missään kodissa
Lapsi osaa käyttää|Vain aikuinen osaa
Ei saa viedä kouluun|Pitää viedä kouluun
Ei saa koskea|Pitää koskea
Sopii lumisotaan|Ei sovi lumisotaan
Sopii suihkuun|Ei sovi suihkuun
Sopii sänkyyn|Ei sovi sänkyyn
Sopii hissiin|Ei sovi hissiin
Sopii veneeseen|Ei sovi veneeseen
Sopii laskiaismäkeen|Ei sovi laskiaismäkeen
Sopii syntymäpäivälle|Ei sovi syntymäpäivälle
Sopii kuninkaalle|Sopii kerjäläiselle
Sopii supersankarille|Sopii roistolle
Sopii dinosaurukselle|Sopii hiirelle
Sopii jättiläiselle|Sopii tontulle
Sopii hiirelle|Sopii norsulle
Sopii etanalle|Sopii gepardille
Sopii pingviinille|Sopii kamelille
Sopii avaruusolennolle|Sopii mummolle
Huono naamiaisasuksi|Täydellinen naamiaisasu
Huono koru|Hieno koru
Huono hattu sateella|Hyvä hattu sateella
Huono lahja talolle|Hyvä lahja talolle
Huono veneen nimi|Hyvä veneen nimi
Tylsä katsella|Lumoava katsella
Paljon erilaisia|Vain yksi laatuaan
Hyvä pihalle|Huono pihalle
Helppo piirtää muistista|Vaikea piirtää muistista
Helppo näytellä ilman sanoja|Mahdoton näytellä
Helppo selittää lapselle|Vaikea selittää lapselle
Selviää ilman|Ei voi elää ilman
Turha|Korvaamaton
Vanha juttu|Uutuus
Kaikkien kotona|Museossa
Vihreä|Punainen
Sininen|Keltainen
Musta|Valkoinen
Pyöreäkulmainen|Teräväkulmainen
Hento|Jykevä
Hidas lämpenemään|Nopea lämpenemään
Helppo puhdistaa|Vaikea puhdistaa
*Sopii joulukuuseen|Ei sovi joulukuuseen
*Tonttu tykkää|Tonttu ei tykkää
*Joulupukin reessä|Ei Joulupukin reessä
Kuuluu aamuun|Kuuluu iltaan
Sopii taskuun|Ei mahdu taskuun
Kevyt kantaa|Raskas kantaa
Pelottaa lapsia|Ei pelota ketään
Tylsä lahja|Ihana lahja
Löytyy mummolasta|Ei löydy mummolasta
Kuuluu kesään|Kuuluu talveen
Kuuluu kaupunkiin|Kuuluu maalle
Tavallinen|Harvinainen
Hyvä haju|Paha haju
Sopii saunaan|Ei sovi saunaan
Hyvä sängyssä|Huono sängyssä
Turvallinen lapselle|Vaarallinen lapselle
Kuuluu keittiöön|Ei kuulu keittiöön
Sopii häihin|Ei sovi häihin
Kestää vuosia|Hajoaa heti
Märkä|Kuiva
Helppo kuvailla|Vaikea kuvailla
Tylsä ammatti|Jännittävä ammatti|-
Huono tapa|Hyvä tapa|-
Huono iltasatu|Hyvä iltasatu|-
Helppo oppia|Vaikea oppia|-
Pieni harmi|Iso harmi|-
Tylsä leikki|Hauska leikki|-
Huono kesäloma|Täydellinen kesäloma|-
Helppo voittaa|Vaikea voittaa|-
Mukava muisto|Nolo muisto|-
Kuuluu satuun|Kuuluu tosielämään
Pieni ihme|Suuri ihme|-
Pitkäveteinen|Jännittävä|-
Sopii aamupalaksi|Ei sovi aamupalaksi
Kuuluu lomaan|Kuuluu arkeen
Kuuluu syntymäpäiville|Ei kuulu syntymäpäiville
Sopii pipoon|Ei sovi pipoon
Huono herätys|Ihana herätys|-
Kuuluu Suomeen|Ei kuulu Suomeen
Luonnollinen|Keinotekoinen
Pikkuinen|Valtava
Kuuluu mökille|Kuuluu kaupunkiin
Hellyttävä|Pelottava
Rauhoittava|Jännittävä|-
Huono idea|Loistava idea|-
Kuuluu pihalle|Kuuluu sisälle
`;

export const ISKULAUSEET = `
Kuka söi sen;Olen täällä vain ruoan takia;Vauhti tappaa, siksi istun;Puhun sujuvaa örinää;Ei kuulu minulle;Pidän tauon tauosta;Melkein valmis;Lomalla henkisesti;Tukka hyvin, kaikki hyvin;Tänään en aio
Varokaa tanssijaa;Omistan liikaa sukkia;Kala kertoo totuuden;Minulla on suunnitelma;Se toimi eilen;Nauran omille vitseilleni;Löylyä lisää;Kolmas pulla toden sanoo;En ole eksynyt, tutkin;Sohvaperunoiden kuningas
Älä herätä;Tarvitsen hetken;Aito mökkiläinen;Vahingossa nero;Sano se jäätelöllä;Liian hyvä tähän;Paras vuosikerta;Tuulella käyvä;Kiireetön;Ensin pannukakku
Puoliksi kissa;Vesisateen fani;Mummin suosikki;Huippuyksikkö;Hiljaa hyvä tulee;Pihalla kuin lumiukko;Kaikki hallussa, melkein;Uneni keskeytyi;Seikkailu alkaa;Kunhan kysyin
Kysy huomenna;En minä, se oli koira;Nälkäinen mutta kiltti;Taitava istuja;Aina väärässä jonossa;Tämä on paras puoleni;Uudempi malli;Ystävä ja välipala;Puoliksi nukuksissa;Nauru pidentää ikää
Toimin kaakaolla;Paikallinen kuuluisuus;Älä ota vakavasti;Olen melkein kuuntelemassa;Mestari kotisohvalla;En tullut häviämään;Sopii kaikkeen;Täynnä hyviä ideoita;Yksi puuttuu joukosta;Lisää kermavaahtoa
Huomio, hidas käynnistys;Vapaalla jalalla;Rakastan jääkaappia;Varoitus: laulan;Sisäpuolelta villi;Kotitekoinen;Pese varovasti;Tehty rakkaudella ja nakeilla;Maailmanmestari harjoittelussa;Tauko paikallaan
Ei valittamista;Suoraan sängystä;Tänään pelkkää voittoa;Kaverini on lohikäärme;Seuraa johtajaa;Reilu peli, kiva meno;Kuka kysyi;Menossa mukana;Puheenjohtaja;Tilaa halaukselle
Hyvä päivä villasukille;Enemmän vauhtia kuin järkeä;Olen se toinen;Hiljaa hiipii nälkäinen;Virallinen maistaja;En pelkää porkkanaa;Kaikki on keksiä;Maailma odottakoon;Tukka on vapaa;Naapurin paras
Ei se ollut minun vuoroni;Aikuinen vain paperilla;Täysi kymppi;Nukun tämän yli;Ilmakitaran opettaja
Kahvi ensin, sitten muut;Täällä pomo puhuu;Liian hieno arkeen;Unissani olen nopea;Varokaa, pomppii;Sohvan sankari;Matkalla jonnekin;Herkkujen vartija;Nauran ensin, kysyn sitten;Väsynyt mutta onnellinen
Rauhallinen kuin rapu;Kultainen sydän;Koko kylän tuntema;Kotona parhaiten;Sukat jalassa aina;Rakastan maanantaita, melkein;Ihan pihalla;Pieni mutta pippurinen;Leikki ennen kaikkea;Yksi kaikkien puolesta
Täyttä vauhtia;Ehdin, kun ehdin;Kysyn mummolta;Kaikki on mahdollista;Uni on parasta;Ota rennosti;Voittaja jo valmiiksi;Varo, laulan;Rohkea kuin karhu;Kiltisti mutta kovaa
Elämä on pullaa;Lämmin hali tarjolla;Kaikki kotiin ennen pimeää;Paras kaveri;Piirrän paremmin kuin laulan;Lauantai joka päivä;Hymy maksaa vähemmän;Iso unelma;Seikkailija;Kakkua kaikille
Hiljaa ja hyvin;Tänään juhlitaan;Lomalla koko ajan;Mestarikokki;Puolikas pulla;Täysin tavallinen;Älä kysy miksi;Maailma on leikkikenttä;Vauhti ja tyyli;Hyvää huomenta, maailma
Juoksen vain bussiin;Rakastan sateita;Takaisin sänkyyn;Seuraa nenääsi;Itse tehty ihminen;Kaikki käy;Vielä yksi kerros;Kirkkain kynä;Kesä kestää ikuisesti;Talvi on paras
Ihan oma juttu;Saunan jälkeen paras;Vielä yksi jakso;Pullaa ja rakkautta;Lämpimiä ajatuksia;Kaikki hyvin täällä;Ei hätää;Käsittämättömän hyvä;Tähtiin asti;Ajattelen siis olen nälkäinen
Hymyile, se kannattaa;Viilee tyyppi;Hiekkalaatikon kuningas;Pihan paras;Lumen ystävä;Ilmakitaran mestari;Mansikkapaikka;Paras keksintö olen minä;Liikun kuin tuuli;Varo koiraa, se olen minä
Kaikki oli jo valmiina;Tänään en siivoa;Ystävä kaikille;Rakastan jäätelöä;Luonnollisesti mahtava;Iloinen jo aamulla;Ei mitään paniikkia;Melkein valmis tähti;Kaaos hallinnassa;Elämä on seikkailu
Totta kai;Löytäjä saa pitää;Valmis kaikkeen;Unessa voittaja;Leikin vielä;Täynnä energiaa;Kukkia ja kakkuja;Maailman paras kaveri;Lumiukkomestari
Ruoka-aika on paras aika;Pian kotona;Kaikki tai ei mitään;Ihan vähän sekaisin;Tule sellaisena kuin olet;Maailman paras perhe;Hymy on päällä;Pyöräile ja hymyile;Supervoimani on uni;Älä häiritse, haaveilen;Puoliksi tonttu;Sienimetsän sankari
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
Kuminen kana;Hiihtävä mummo;Sata vuotta vanha juusto;Näkymätön hevonen;Kakka kengässä;Viisi vihaista hanhea;Karkuun juokseva pizza;Taikasauva, joka ei toimi;Vaarin hammasproteesi;Kuukausi pelkkää kaalia
Laulava lohi;Maailman isoin räkä;Ilmapallo täynnä hernekeittoa;Vauva, jolla on parta;Villasukka takkatulessa;Dinosauruksen kakka;Rikkinäinen lentokone;Opettaja pyjamassa;Suklaakastike;Hyppivä hammaslääkäri
Kutittava kaktus;Lumiukko sohvalla;Robotti, joka itkee;Krokotiili vessassa;Litra ketsuppia;Haiseva aarrearkku;Pieru hississä;Kolmetoista kissanpentua;Nukkuva poliisi;Likainen kalsari
Siili tyynyn alla;Kaikki maailman nakit;Ninjojen ompelukerho;Avaruusolennon villapaita;Iso ja karvainen yllätys;Puoli kiloa hiekkaa;Laiska supersankari;Pesukone, joka syö ihmisiä
Laulava lehmä;Kaksi vasenta kenkää;Vaarin vanhat kalsarit;Ikuinen hikka;Kuplamuovi;Lentävä puuro;Sukat korvissa;Kissan karvat keitossa;Pöllö pyjamassa;Kumipallo
Liian pitkä nenä;Pullaa paperipussissa;Possu prinsessana;Maailman pisin makkara;Sukka keitossa;Peruna kypärässä;Ankka avaruudessa;Kana kampaajalla;Vesipyssy;Lumiukko saunassa
Kolme kiukkuista kissaa;Pyörivä mummo;Kakka kukkaruukussa;Hampaaton hai;Ilmapallo nenässä;Liian iso hattu;Tanssiva peruna;Vaarin parta;Kalakeitto kengässä;Lohikäärmeen aivastus
Pierutyyny;Hyppivä juusto;Piilossa oleva vauva;Robotin vaippa;Laulava kala;Jäätelöä joka paikassa;Väärä pää;Nukkuva norsu;Haiseva sukka;Kummituksen kalsarit
Kutittava sulka;Ketsuppisade;Mummon hammasproteesi;Pupun porkkanavarasto;Kakku katossa;Banaaninkuori lattialla;Superpossu;Jättimäinen räkäpallo;Taikurin kani;Peikon pyjama
Pullon henki;Sammakko taskussa;Vihainen ankka;Kuplakylpy;Kolme sukkaa;Robottikoira;Pikkuveljen lelu;Lumipallosota;Tiskiharja
Märkä koira sohvalla;Tanssiva tiskikone;Muki täynnä matoja;Siivekäs possu;Puhuva kaktus;Pöllö kypärässä
`;

/** Paitapajan piirustusaiheet: kuva | aihe. Jokainen laite saa kolme, joista valitsee yhden. */
export const PAITA_RIVIT = `
full-pizza|Lempiruokasi
sunglasses|Eläin, jolla on aurinkolasit
ghost|Kummitus, joka ei pelota yhtään
rocket|Raketti matkalla kuuhun
clown|Kasvot, joilla on hassu ilme
cat|Kissa tekee jotain hassua
race-car|Auto, jolla on siivet
cake-slice|Kakku, jossa on liikaa kynttilöitä
sun|Aurinko, joka nauraa
double-fish|Kala, jolla on hattu
vintage-robot|Robotti, joka siivoaa
ufo|Avaruusolento kylässä
castle|Linna pilvien päällä
dinosaur-rex|Dinosaurus juhlissa
banana|Banaani, joka tanssii
bear-face|Karhu, joka halaa
sailboat|Laiva myrskyssä
sunflower|Kukka, jolla on silmät
owl|Pöllö silmälaseissa
snail|Etana kilpa-autossa
wood-cabin|Mökki metsässä
dragon-head|Ystävällinen lohikäärme
pig|Possu, jolla on siivet
hamburger|Maailman korkein hampurilainen
pirate-flag|Merirosvo ja aarre
unicorn|Yksisarvinen
mushroom|Sieni, jolla on kasvot
crown|Kuningas tai kuningatar
lighthouse|Majakka pimeällä
strawberry|Mansikka, joka hymyilee
ice-cream-cone|Jäätelö, joka sulaa
rainbow-star|Sateenkaari ja tähdet
ringed-planet|Planeetta, jolla asuu joku
octopus|Mustekala soittaa kahdeksaa soitinta
penguin|Pingviini lomalla
balloons|Maailman parhaat juhlat
skateboard|Temppu rullalaudalla
treehouse|Unelmien puumaja
monkey|Apina banaanikaupassa
*santa-hat|Tonttu tekee lahjoja
*deer|Poro, jolla on hassu nenä
*snowman|Lumiukko, joka ei halua sulaa
`;
