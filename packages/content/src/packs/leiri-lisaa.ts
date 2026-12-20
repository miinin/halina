/**
 * Leiripelien laaja sisältö riveinä: yksi rivi = yksi tehtävä. Uusia rivejä voi lisätä vapaasti.
 * Tunnus lasketaan tekstistä, joten rivien järjestyksellä ei ole väliä.
 *
 * Säännöt: oikea vastaus ensin, kuvat game-icons-nimiä (tai #väri), ei perheen yksityisiä asioita,
 * Joulupukki on totta. Rivin alussa "*" = jouluteema.
 */

/** aihe | P (5–6 v) tai S (7–9 v) | kysymys | vaihtoehdot | kuvat | V (vanhemmat) tai I (isovanhemmat) | kysymys | vaihtoehdot */
export const VISA_RIVIT = `
Linnut|P|Mikä näistä osaa lentää?|Joutsen;Pingviini;Possu;Kilpikonna|swan;penguin;pig;turtle|V|Mikä on Suomen kansallislintu?|Laulujoutsen;Kurki;Merikotka;Talitiainen
Metsä|P|Mikä näistä kasvaa metsässä?|Sieni;Lusikka;Rengas;Televisio|mushroom;spoon;car-wheel;tv|I|Mikä on Suomen yleisin puulaji?|Mänty;Koivu;Haapa;Tammi
Kello|S|Montako minuuttia on tunnissa?|60;100;24;12||I|Minä vuonna kesäaika otettiin Suomessa pysyvästi käyttöön?|1981;1965;1990;1973
Kuukaudet|S|Missä kuussa on juhannus?|Kesäkuussa;Elokuussa;Huhtikuussa;Tammikuussa||V|Missä kuussa Suomi itsenäistyi?|Joulukuussa;Marraskuussa;Helmikuussa;Toukokuussa
Värit|P|Minkä värinen on kypsä banaani?|Keltainen;Sininen;Punainen;Musta|#f2c230;#2f6fd0;#e2483d;#1c1c22|V|Mitkä värit ovat Ruotsin lipussa?|Sininen ja keltainen;Sininen ja valkoinen;Punainen ja valkoinen;Punainen ja keltainen
Maatila|P|Mistä eläimestä saadaan villaa?|Lampaasta;Kanasta;Possusta;Hevosesta|sheep;chicken;pig;horse-head|I|Mitä tehtiin kirnulla?|Voita;Olutta;Leipää;Saippuaa
Taivas|S|Mikä taivaankappale kiertää Maata?|Kuu;Aurinko;Mars;Pohjantähti||V|Mikä planeetta on kuuluisa renkaistaan?|Saturnus;Venus;Mars;Merkurius
Kirjat|P|Kuka asuu Huvikummussa?|Peppi Pitkätossu;Pikku Myy;Punahilkka;Nalle Puh||I|Kuka kirjoitti Tuntemattoman sotilaan?|Väinö Linna;Mika Waltari;F. E. Sillanpää;Kalle Päätalo
Muumilaakso|P|Kenellä on Muumilaaksossa aina käsilaukku?|Muumimammalla;Muumipapalla;Nipsulla;Nuuskamuikkusella||V|Minkä niminen on Muumilaakson kylmä ja pelottava hahmo?|Mörkö;Hemuli;Vilijonkka;Tiuhti
Talvi|P|Millä lasketaan mäkeä?|Pulkalla;Pyörällä;Veneellä;Sateenvarjolla||I|Missä kaupungissa pidetään Salpausselän kisat?|Lahdessa;Kuopiossa;Rovaniemellä;Jyväskylässä
Mäkihyppy|P|Mitä hiihtäjällä on jaloissa?|Sukset;Luistimet;Saappaat;Räpylät|skis;ice-skate;boots;swimfins|V|Kuka suomalainen mäkihyppääjä voitti neljä olympiakultaa?|Matti Nykänen;Janne Ahonen;Toni Nieminen;Jani Soininen
Ruokakauppa|P|Mikä näistä on hedelmä?|Omena;Porkkana;Juusto;Leipä|shiny-apple;carrot;cheese-wedge;bread-slice|V|Mistä pavusta tehdään tofua?|Soijapavusta;Kaakaopavusta;Kahvipavusta;Härkäpavusta
Leipominen|P|Mikä saa pullataikinan nousemaan?|Hiiva;Suola;Kaneli;Voi||I|Mistä viljasta tehdään perinteinen reikäleipä?|Rukiista;Riisistä;Maissista;Hirssistä
Kahvipöytä|P|Kuka antaa meille maitoa?|Lehmä;Kana;Siili;Ankka|cow;chicken;hedgehog;duck|V|Mistä maasta espresso on kotoisin?|Italiasta;Ranskasta;Brasiliasta;Turkista
Meri|P|Kenellä on kahdeksan lonkeroa?|Mustekalalla;Hailla;Valaalla;Ravulla|octopus;shark-jaws;sperm-whale;crab|V|Mikä on maailman suurin eläin?|Sinivalas;Afrikannorsu;Valashai;Kirahvi
Viidakko|P|Kuka syö mielellään banaaneja?|Apina;Leijona;Käärme;Krokotiili|monkey;lion;snake;croc-jaws|I|Kuka viidakon sankari heiluu liaaneissa?|Tarzan;Zorro;Robinson Crusoe;Ivanhoe
Savanni|S|Kenellä on mustavalkoiset raidat?|Seepralla;Leijonalla;Norsulla;Kirahvilla||V|Missä maanosassa on Saharan aavikko?|Afrikassa;Aasiassa;Australiassa;Etelä-Amerikassa
Pääkaupungit|S|Mikä on Ruotsin pääkaupunki?|Tukholma;Oslo;Helsinki;Kööpenhamina||V|Mikä on Puolan pääkaupunki?|Varsova;Krakova;Praha;Budapest
Maat|S|Missä maassa asuvat villit kengurut?|Australiassa;Kanadassa;Kiinassa;Norjassa||V|Mikä on pinta-alaltaan maailman suurin maa?|Venäjä;Kanada;Kiina;Yhdysvallat
Suomen kaupungit|S|Mikä on Suomen pääkaupunki?|Helsinki;Tampere;Oulu;Turku||I|Mikä oli Suomen pääkaupunki ennen Helsinkiä?|Turku;Porvoo;Hämeenlinna;Viipuri
Johtajat|S|Kuka johtaa koulua?|Rehtori;Talonmies;Lääkäri;Poliisi||V|Kuka oli Suomen ensimmäinen naispresidentti?|Tarja Halonen;Elisabeth Rehn;Riitta Uosukainen;Anneli Jäätteenmäki
Laulukilpailut|P|Mihin laulaja laulaa?|Mikrofoniin;Lusikkaan;Saappaaseen;Lukkoon|microphone;spoon;boots;padlock|I|Kuka edusti Suomea Euroviisuissa 1973 kappaleella Tom Tom Tom?|Marion Rung;Katri Helena;Paula Koivuniemi;Laila Kinnunen
Soittimet|P|Missä soittimessa on mustat ja valkoiset koskettimet?|Pianossa;Kitarassa;Rummussa;Viulussa|grand-piano;guitar;drum;violin|V|Kenen hitti oli Satulinna vuonna 1995?|Jari Sillanpään;Olavi Virran;Kirkan;Topi Sorsakosken
Tanssi|P|Mitä puet jalkaan ennen kenkää?|Sukan;Hatun;Lapasen;Kruunun|socks;flower-hat;winter-gloves;crown|I|Kuka teki Satumaa-tangosta jättihitin vuonna 1962?|Reijo Taipale;Danny;Frederik;Tapani Kansa
Äänet|P|Kumpi on hiljaisempi?|Kuiskaus;Huuto||V|Minkä ruotsalaisyhtyeen hitti oli All That She Wants?|Ace of Base;Roxette;Army of Lovers;The Cardigans
Tietokoneet|S|Millä kirjoitat tekstiä tietokoneelle?|Näppäimistöllä;Kaiuttimella;Näytöllä;Johdolla||V|Kuka aloitti Linuxin kehittämisen?|Linus Torvalds;Bill Gates;Steve Jobs;Jorma Ollila
Netti|S|Puhelimen akussa on 5 prosenttia. Mitä se tarkoittaa?|Akku on melkein tyhjä;Akku on täynnä;Puhelin on uusi;Kello on viisi||V|Mikä suomalainen virtuaalihotelli oli nuorten suosiossa 2000-luvun alussa?|Habbo Hotel;Club Penguin;Second Life;Sim City
Pelit|P|Mikä on nopan suurin silmäluku?|6;4;10;3||V|Minkä värinen on Super Marion lippis?|Punainen;Vihreä;Sininen;Keltainen
Lautapelit|S|Missä pelissä on kuningas, torni ja ratsu?|Shakissa;Bingossa;Unossa;Muistipelissä||I|Mitä etsitään Afrikan tähti -pelissä?|Timanttia;Kultaharkkoa;Leijonaa;Aarrekarttaa
Korttipelit|S|Montako maata on korttipakassa?|4;2;6;3||I|Mikä kortti on Musta Maija?|Patarouva;Herttakuningas;Ristiässä;Ruutusotilas
Elokuvat|P|Mitä elokuvateatterissa syödään usein?|Popcornia;Puuroa;Perunamuusia;Hernekeittoa||V|Missä elokuvassa iso matkustajalaiva törmää jäävuoreen?|Titanicissa;Tappajahaissa;Forrest Gumpissa;Avatarissa
Piirretyt|P|Kuka on Mikki Hiiren koira?|Pluto;Hessu;Aku;Roope||V|Minkä elokuvan laulu on Taakse jää?|Frozenin;Vaianan;Tähkäpään;Leijonakuninkaan
Ankkalinna|S|Kuka on Ankkalinnan rikkain ankka?|Roope Ankka;Aku Ankka;Hannu Hanhi;Mummo Ankka||I|Mitkä ovat Aku Ankan veljenpoikien nimet?|Tupu, Hupu ja Lupu;Tiku, Taku ja Tupu;Hessu, Mikki ja Pluto;Iines, Liinu ja Tiinu
Supersankarit|P|Kuka sankari kiipeilee seinillä verkon avulla?|Hämähäkkimies;Teräsmies;Batman;Hulk||I|Millä nimellä Teräsmies työskentelee toimittajana?|Clark Kent;Bruce Wayne;Peter Parker;Lex Luthor
Sarjat|S|Mitä uutisissa kerrotaan?|Mitä maailmassa tapahtuu;Iltasatuja;Reseptejä;Vitsejä||I|Mikä sarja kertoi Ewingin öljysuvusta?|Dallas;Dynastia;Falcon Crest;Kauniit ja rohkeat
Lastenohjelmat|P|Mikä näistä on eläin?|Siili;Kivi;Kukka;Lukko|hedgehog;stone-pile;flower-pot;padlock|V|Mihin kaupunkiin Pikku Kakkosen posti lähetetään?|Tampereelle;Helsinkiin;Turkuun;Ouluun
Autot|P|Montako pyörää on henkilöautossa?|4;2;3;8||V|Mistä maasta Volvo on kotoisin?|Ruotsista;Saksasta;Japanista;Italiasta
Kulkuneuvot|P|Mikä näistä kulkee kiskoilla?|Juna;Bussi;Traktori;Skootteri|steam-locomotive;bus;farm-tractor;scooter|I|Missä kaupungissa Saab-autoja koottiin Suomessa?|Uudessakaupungissa;Raumalla;Salossa;Hangossa
Lentäminen|P|Millä pääsee avaruuteen?|Raketilla;Bussilla;Kanootilla;Pyörällä|rocket;bus;canoe;dutch-bike|I|Ketkä lensivät ensimmäisen moottorilennon vuonna 1903?|Wrightin veljekset;Grimmin veljekset;Marxin veljekset;Lumièren veljekset
Laivat|P|Millä laiva pysyy paikallaan?|Ankkurilla;Ilmapalloilla;Lampulla;Sateenvarjolla|anchor;balloons;light-bulb;umbrella|I|Mikä on Helsingin edustan merilinnoitus?|Suomenlinna;Olavinlinna;Hämeen linna;Turun linna
Sää|P|Mitä taivaalta sataa pakkasella?|Lunta;Hiekkaa;Lehtiä;Karkkia||V|Mitä mitataan Richterin asteikolla?|Maanjäristyksiä;Tuulta;Sademäärää;Melua
Luonto|S|Mistä perhonen kehittyy?|Toukasta;Siemenestä;Sulasta;Simpukasta||I|Mikä on Suomen kansalliskukka?|Kielo;Sinivuokko;Ruusu;Voikukka
Marjat|P|Minkä värinen on kypsä mustikka?|Sininen;Keltainen;Vihreä;Oranssi|#34488f;#f2c230;#43a860;#f08a24|I|Mitä marjaa sanotaan Lapin kullaksi?|Lakkaa;Puolukkaa;Karpaloa;Variksenmarjaa
Sienet|S|Mikä sieni on punainen ja valkopilkullinen?|Kärpässieni;Kantarelli;Herkkutatti;Korvasieni||V|Mikä on kantarellin toinen nimi?|Keltavahvero;Suppilovahvero;Herkkutatti;Mustatorvisieni
Koirat ja pennut|P|Miten koira sanoo?|Hau;Miau;Muu;Kukkokiekuu||V|Mikä koirarotu on kuuluisa pelastuskoira Alpeilta?|Bernhardinkoira;Mäyräkoira;Dalmatiankoira;Villakoira
Kissat|P|Mitä kissa tekee, kun se on tyytyväinen?|Kehrää;Haukkuu;Viheltää;Kiekuu||I|Montako henkeä kissalla sanotaan olevan?|Yhdeksän;Kolme;Viisi;Kaksitoista
Hevoset|P|Minkä kengän hevonen saa?|Hevosenkengän;Luistimen;Saappaan;Räpylän|horseshoe;ice-skate;boots;swimfins|I|Mikä on Suomen oma hevosrotu?|Suomenhevonen;Islanninhevonen;Ardennienhevonen;Shetlanninponi
Dinosaurukset|S|Mitä tarkoittaa, että dinosaurukset ovat kuolleet sukupuuttoon?|Niitä ei enää ole;Ne nukkuvat;Ne ovat piilossa;Ne asuvat Kuussa||V|Montako sarvea triceratopsilla oli?|Kolme;Yksi;Kaksi;Viisi
Numerot|P|Mikä luku tulee viiden jälkeen?|6;4;7;10||V|Mikä luku on roomalainen numero L?|50;100;500;10
Laskeminen|S|Paljonko on 7 + 8?|15;14;16;13||V|Paljonko on 12 kertaa 12?|144;124;148;122
Muodot|P|Montako kulmaa on kolmiossa?|3;4;1;5||V|Montako astetta on suorassa kulmassa?|90;45;180;60
Pituudet|S|Montako senttiä on yhdessä metrissä?|100;10;1 000;50||I|Kuinka pitkä on vanha mitta syli suunnilleen?|1,8 metriä;30 senttiä;5 metriä;10 metriä
Sanat|S|Montako kirjainta on sanassa koira?|5;4;6;3||V|Mitä ranskan sana merci tarkoittaa?|Kiitos;Anteeksi;Hyvää päivää;Näkemiin
Kielet|S|Mikä on kissa englanniksi?|Cat;Dog;Cow;Bird||I|Mikä on perhonen ruotsiksi?|Fjäril;Fågel;Blomma;Fluga
Sananlaskut|S|Mitä aikainen lintu nappaa?|Madon;Kalan;Karkin;Bussin||I|Miten sananlasku jatkuu? Oma tupa, oma…|lupa;rauha;piha;valta
Sanonnat|P|Kuka on sanonnan mukaan ovela?|Kettu;Lehmä;Ankka;Kala|fox;cow;duck;double-fish|I|Miten sananlasku jatkuu? Ei oppi ojaan…|kaada;vie;jätä;heitä
Kalevala|S|Mikä soitin kuuluu Kalevalaan?|Kantele;Saksofoni;Piano;Trumpetti||I|Kuka kokosi Kalevalan?|Elias Lönnrot;J. L. Runeberg;Aleksis Kivi;Zachris Topelius
Maalaaminen|P|Mitä tulee, kun sekoittaa punaista ja valkoista?|Vaaleanpunaista;Vihreää;Sinistä;Mustaa|#f59ab5;#43a860;#2f6fd0;#1c1c22|V|Kuka maalasi kuuluisat Auringonkukat?|Vincent van Gogh;Claude Monet;Pablo Picasso;Rembrandt
Patsaat|P|Mistä lumiukko tehdään?|Lumesta;Hiekasta;Puusta;Taikinasta||I|Kuka teki Paavo Nurmen patsaan?|Wäinö Aaltonen;Ville Vallgren;Emil Wikström;Eila Hiltunen
Rakentaminen|P|Missä kuningas asuu?|Linnassa;Teltassa;Puussa;Hississä|castle;camping-tent;pine-tree;elevator|V|Kuka suunnitteli Finlandia-talon?|Alvar Aalto;Eliel Saarinen;Reima Pietilä;Erik Bryggman
Mitalit|S|Minkä mitalin kisan voittaja saa?|Kultaisen;Hopeisen;Pronssisen;Puisen||V|Montako rengasta on olympialipussa?|5;4;6;7
Jääkiekko|S|Montako maalivahtia joukkueella on yleensä jäällä?|1;2;3;5||V|Minä vuonna Suomi voitti ensimmäisen jääkiekon maailmanmestaruutensa?|1995;1988;1998;2001
Jalkapallo|P|Mitä kenttäpelaaja ei saa käyttää jalkapallossa?|Käsiä;Jalkoja;Päätä;Polvia||V|Kuka jalkapalloilija tunnetaan nimellä Litti?|Jari Litmanen;Sami Hyypiä;Teemu Pukki;Mikael Forssell
Moottoriurheilu|P|Mitä heilutetaan, kun kilpa-auto tulee maaliin?|Ruutulippua;Sateenvarjoa;Kampaa;Sukkaa|checkered-flag;umbrella;comb;socks|V|Kuka voitti Formula 1 -mestaruudet 1998 ja 1999?|Mika Häkkinen;Keke Rosberg;Kimi Räikkönen;Mika Salo
Juoksu|P|Kuka näistä on nopein?|Hevonen;Etana;Kilpikonna;Siili|horse-head;snail;turtle;hedgehog|I|Mikä oli Paavo Nurmen lempinimi?|Lentävä suomalainen;Turun tuuli;Rautajalka;Suomen nuoli
Keksinnöt|S|Mihin lamppua tarvitaan?|Valaisemaan;Kastelemaan;Leikkaamaan;Punnitsemaan|light-bulb;watering-can;scissors;scales|I|Kuka sai patentin puhelimelle vuonna 1876?|Alexander Graham Bell;Thomas Edison;Nikola Tesla;Guglielmo Marconi
Terveys|P|Mihin laastari laitetaan?|Haavaan;Hiuksiin;Kenkään;Lautaselle||V|Montako lokeroa on ihmisen sydämessä?|4;2;3;6
Hampaat|P|Millä hampaat pestään?|Hammasharjalla;Kammalla;Luudalla;Siveltimellä|toothbrush;comb;broom;paint-brush|V|Mikä koivusta tunnettu makeutusaine on hyväksi hampaille?|Ksylitoli;Aspartaami;Sakariini;Laktoosi
Vaatteet|P|Mitä laitat käsiin pakkasella?|Lapaset;Sukat;Hatun;Saappaat|winter-gloves;socks;flower-hat;boots|I|Mikä Marimekon kuosi on täynnä isoja kukkia?|Unikko;Räsymatto;Tasaraita;Lokki
Sauna|P|Mitä kiukaalle heitetään?|Vettä;Maitoa;Hiekkaa;Mehua||I|Mikä sana on käytössä erityisesti Itä-Suomessa?|Vasta;Vihta
Säästäminen|S|Sinulla on 3 euroa ja saat 4 lisää. Paljonko sinulla on?|7 euroa;6 euroa;8 euroa;12 euroa||V|Mikä on Japanin raha?|Jeni;Won;Juan;Rupia
Syntymäpäivät|P|Mitkä puhalletaan kakusta sammuksiin?|Kynttilät;Karkit;Marjat;Lautaset||V|Mitä juodaan perinteisesti vappuna?|Simaa;Glögiä;Kaakaota;Kirnupiimää
Vappu|S|Mikä ylioppilaalla on päässä vappuna?|Valkolakki;Pipo;Kypärä;Kruunu||I|Mikä patsas saa Helsingissä lakin vappuna?|Havis Amanda;Kolme seppää;Mannerheimin patsas;Aleksis Kiven patsas
Pääsiäinen|P|Mitä pääsiäisnoita antaa, kun hän tulee virpomaan?|Oksan;Omenan;Kirjan;Sukan||V|Mikä tumma herkku syödään pääsiäisenä kerman kanssa?|Mämmi;Verimakkara;Salmiakki;Mustikkakeitto
Juhannus|S|Mitä juhannuksena poltetaan rannalla?|Kokko;Kynttilä;Takka;Soihtu||I|Montako kukkaa juhannustaiassa laitetaan tyynyn alle?|Seitsemän;Kolme;Kymmenen;Kaksitoista
Retkeily|P|Missä retkeilijä nukkuu?|Teltassa;Hississä;Arkussa;Bussissa|camping-tent;elevator;chest;bus|V|Mikä kansallispuisto on kuuluisa maisemastaan Pielisen rannalla?|Koli;Nuuksio;Repovesi;Seitseminen
Kalastus|P|Millä kalastetaan?|Ongella;Luudalla;Vasaralla;Kammalla|fishing-pole;broom;claw-hammer;comb|I|Mitä kalaa on perinteisessä kalakukossa?|Ahventa tai muikkua;Lohta;Silakkaa;Turskaa
Työkalut|P|Millä lyödään naula?|Vasaralla;Saksilla;Lusikalla;Kynällä|claw-hammer;scissors;spoon;pencil|V|Mikä suomalainen yritys tunnetaan oranssikahvaisista saksista?|Fiskars;Iittala;Hackman;Arabia
Astiat|P|Mistä kaadetaan teetä?|Teepannusta;Saappaasta;Ämpäristä;Hatusta|teapot;boots;full-metal-bucket;flower-hat|I|Mikä tehdas on tunnettu astioistaan ja Muumimukeista?|Arabia;Fiskars;Marimekko;Aarikka
*Joululaulut|P|Mitä kulkuset tekevät?|Kilisevät;Nukkuvat;Juoksevat;Syövät||I|Kuka sävelsi joululaulun En etsi valtaa, loistoa?|Jean Sibelius;Oskar Merikanto;Toivo Kuula;Fredrik Pacius
*Joulukalenteri|S|Montako luukkua on joulukalenterissa, joka päättyy aattoon?|24;12;31;20||V|Mitä juhlitaan 13. joulukuuta?|Lucian päivää;Nuutinpäivää;Tapaninpäivää;Loppiaista
*Jouluruoka|P|Mikä näistä on jouluherkku?|Piparkakku;Jäätelö;Hodari;Vesimeloni||V|Mistä kasviksesta tehdään lanttulaatikkoa?|Lantusta;Porkkanasta;Perunasta;Bataatista
Ötökät|P|Kuka näistä kutoo verkon?|Hämähäkki;Muurahainen;Etana;Perhonen|spider-alt;ant;snail;butterfly|V|Montako jalkaa hyönteisellä on?|Kuusi;Kahdeksan;Neljä;Kymmenen
Valaat|S|Mitä valas hengittää?|Ilmaa;Vettä;Hiekkaa;Levää||V|Millä valaalla on pitkä kierteinen syöksyhammas?|Sarvivalaalla;Miekkavalaalla;Ryhävalaalla;Maitovalaalla
Hait|P|Mitä hailla on suussa paljon?|Hampaita;Karkkia;Kiviä;Kukkia||V|Mikä on maailman suurin kala?|Valashai;Valkohai;Tonnikala;Monni
Karhut|P|Kuka näistä on valkoinen?|Jääkarhu;Possu;Krokotiili;Apina|polar-bear;pig;croc-jaws;monkey|I|Millä nimellä karhua kutsutaan vanhoissa runoissa?|Otso;Repo;Jussi;Hukka
Norsut|P|Mikä norsulla on tosi pitkä?|Kärsä;Parta;Kaula;Tukka||V|Kuka kenraali vei norsuja Alppien yli?|Hannibal;Julius Caesar;Napoleon;Aleksanteri Suuri
Kirahvit|P|Kenellä on pisin kaula?|Kirahvilla;Possulla;Siilillä;Kanalla||V|Montako kaulanikamaa kirahvilla on?|7;14;21;30
Pöllöt|P|Milloin pöllö yleensä saalistaa?|Yöllä;Keskipäivällä;Välitunnilla;Ei koskaan||I|Mikä on Suomen suurin pöllö?|Huuhkaja;Varpuspöllö;Helmipöllö;Hiiripöllö
Munat|P|Kuka kuoriutuu kananmunasta?|Tipu;Kissanpentu;Vasikka;Karitsa||V|Mistä maasta Fabergén koristemunat ovat kotoisin?|Venäjältä;Ranskasta;Sveitsistä;Itävallasta
Lehmät|P|Miten lehmä sanoo?|Muu;Miau;Hau;Kvaak||I|Mikä on Suomen alkuperäinen lehmärotu?|Suomenkarja;Holstein;Hereford;Jersey
Lampaat|P|Mikä on lampaan poikanen?|Karitsa;Vasikka;Varsa;Tipu||V|Mikä oli ensimmäisen kloonatun lampaan nimi?|Dolly;Molly;Polly;Betty
Eläinten poikaset|S|Mikä on hevosen poikanen?|Varsa;Vasikka;Karitsa;Kissanpentu||V|Minkä eläimen poikanen on kili?|Vuohen;Lampaan;Poron;Hirven
Porot|P|Mitä porolla on päässä?|Sarvet;Kruunu;Kypärä;Lippis||V|Mikä on poron tärkein ruoka talvella?|Jäkälä;Kaura;Kaarna;Kävyt
Hirvet|S|Mistä hirvivaroitusmerkki varoittaa?|Hirvi voi juosta tielle;Lähellä on eläintarha;Hirvellä saa ratsastaa;Hirvi ohjaa liikennettä||V|Mikä auto kaatui kuuluisassa hirvitestissä vuonna 1997?|Mercedes-Benzin A-sarja;Volvo 850;Saab 900;Ford Ka
Majavat|S|Mitä majava rakentaa?|Padon;Maantien;Linnunpöntön;Lumilinnan||V|Minkä maan kansalliseläin majava on?|Kanadan;Norjan;Venäjän;Sveitsin
Perhoset|P|Millä perhonen lentää?|Siivillä;Potkurilla;Korvilla;Luudalla||V|Mikä on Suomen kansallisperhonen?|Paatsamasinisiipi;Nokkosperhonen;Sitruunaperhonen;Ritariperhonen
Kilpikonnat|P|Mitä kilpikonna kantaa selässään?|Kilpeä;Reppua;Telttaa;Pianoa|turtle;backpack;camping-tent;grand-piano|V|Minkä niminen on ninjakilpikonna, jolla on oranssi naamio?|Michelangelo;Leonardo;Donatello;Rafael
Akvaario|P|Kuka näistä ui akvaariossa?|Kala;Kana;Lehmä;Orava|double-fish;chicken;cow;squirrel|V|Minkä lajin kala on Nemo?|Vuokkokala;Kultakala;Neontetra;Taistelukala
Suomen kalat|S|Millä kalat hengittävät?|Kiduksilla;Evillä;Pyrstöllä;Suomuilla||I|Mikä on Suomen kansalliskala?|Ahven;Hauki;Lohi;Muikku
Lemmikit|P|Mikä näistä on tavallinen lemmikki?|Kissa;Krokotiili;Hai;Karhu|cat;croc-jaws;shark-jaws;bear-head|V|Mikä on Karvinen-kissan lempiruoka?|Lasagne;Pizza;Tonnikala;Hampurilainen
Eläinten äänet|P|Kuka sanoo kvaak?|Ankka;Lehmä;Hevonen;Possu|duck;cow;horse-head;pig|I|Minkä linnun kukuntakertoja laskemalla ennustettiin ikävuosia?|Käen;Kyyhkyn;Metson;Varpusen
Puut|P|Mistä näistä putoaa käpyjä?|Kuusesta;Kukasta;Lampusta;Sienestä|pine-tree;sunflower;light-bulb;mushroom|I|Mikä on Suomen kansallispuu?|Rauduskoivu;Mänty;Kuusi;Pihlaja
Kukat|P|Mitä kukka tarvitsee kasvaakseen?|Vettä;Limsaa;Karkkia;Maitoa||V|Mikä maa on kuuluisa tulppaaneistaan?|Alankomaat;Espanja;Puola;Islanti
Kasvimaa|P|Mikä näistä kasvaa maan alla?|Porkkana;Omena;Kirsikka;Banaani|carrot;shiny-apple;cherry;banana|I|Minkä kasvin vartta käytetään piirakassa alkukesällä?|Raparperin;Retiisin;Pinaatin;Tillin
Vuodenajat|S|Mikä vuodenaika tulee kesän jälkeen?|Syksy;Kevät;Talvi;Juhannus||I|Mikä on syksyn lämpimän jakson nimi?|Intiaanikesä;Takatalvi;Keskikesä;Suvivirsi
Viikko|P|Montako päivää on viikossa?|7;5;10;3||I|Minkä keiton päivä torstai perinteisesti on?|Hernekeiton;Lohikeiton;Tomaattikeiton;Sienikeiton
Vuosi|S|Montako kuukautta on vuodessa?|12;10;7;24||V|Moniko kuukausi on tasan 30 päivää pitkä?|4;5;6;7
Yötaivas|P|Mikä näistä loistaa taivaalla yöllä?|Kuu;Kukka;Ankka;Juusto|moon;sunflower;duck;cheese-wedge|V|Mikä tähtikuvio auttaa löytämään Pohjantähden?|Otava;Orion;Leijona;Skorpioni
Avaruusmatkat|P|Mitä astronautti laittaa päähänsä?|Kypärän;Pipon;Kruunun;Lippiksen||V|Kuka oli ensimmäinen ihminen avaruudessa?|Juri Gagarin;Neil Armstrong;Buzz Aldrin;John Glenn
Planeetat|S|Millä planeetalla me asumme?|Maassa;Marsissa;Jupiterissa;Venuksessa||V|Mikä on aurinkokunnan suurin planeetta?|Jupiter;Saturnus;Maa;Neptunus
Sateenkaari|S|Mitä sateenkaari tarvitsee auringon lisäksi?|Sadetta;Tuulta;Lunta;Kuun||I|Mitä tarinan mukaan on sateenkaaren päässä?|Aarre;Kaivo;Portti;Peikko
Ukkonen|S|Kumpi huomataan ensin, kun ukkonen on kaukana?|Salama;Jyrinä||V|Kuka oli muinaissuomalaisten ukkosenjumala?|Ukko;Ahti;Tapio;Väinämöinen
Lumi|P|Minkä muotoinen on lumipallo?|Pyöreä;Kolmio;Neliö;Litteä||V|Montako sakaraa lumihiutaleella yleensä on?|6;5;8;4
Tulipalo|P|Kuka tulee sammuttamaan tulipalon?|Palokunta;Leipuri;Kampaaja;Kirjastonhoitaja||V|Mikä on Suomen yleinen hätänumero?|112;118;100;911
Ammatit|P|Kuka hoitaa hampaita?|Hammaslääkäri;Kokki;Lentäjä;Maalari||I|Mitä lukkari teki?|Johti laulua kirkossa;Korjasi lukkoja;Vartioi vankilaa;Kantoi postia
Poliisi|P|Minkä värinen valo vilkkuu poliisiauton katolla?|Sininen;Vihreä;Keltainen;Ruskea|#2f6fd0;#43a860;#f2c230;#80532f|I|Kuka kirjoitti kirjat komisario Palmusta?|Mika Waltari;Väinö Linna;Veijo Meri;Kalle Päätalo
Salapoliisit|P|Millä salapoliisi tutkii pieniä jälkiä?|Suurennuslasilla;Kammalla;Lusikalla;Luudalla|magnifying-glass;comb;spoon;broom|I|Kuka on Agatha Christien belgialainen etsivä?|Hercule Poirot;Sherlock Holmes;Neiti Marple;Isä Brown
Posti|P|Mihin kirje pudotetaan?|Postilaatikkoon;Uuniin;Saappaaseen;Kylpyammeeseen||I|Miksi kutsutaan postimerkkien keräilijää?|Filatelisti;Numismaatikko;Ornitologi;Filosofi
Kirjasto|P|Mitä kirjastosta lainataan?|Kirjoja;Leipää;Lampaita;Lumiukkoja|book-pile;bread-slice;sheep;snowman|V|Mikä on Helsingin keskustakirjaston nimi?|Oodi;Sointu;Runo;Kide
Kirjailijat|S|Mitä kirjailija tekee työkseen?|Kirjoittaa kirjoja;Painaa tapetteja;Korjaa autoja;Leipoo leipää||I|Kuka kirjoitti kirjan Sinuhe egyptiläinen?|Mika Waltari;Väinö Linna;Veijo Meri;Eino Leino
Runot|S|Mikä sana rimmaa sanan talo kanssa?|Valo;Auto;Koira;Kukka||I|Kuka on Suomen kansallisrunoilija?|J. L. Runeberg;Elias Lönnrot;Aleksis Kivi;Zachris Topelius
Riimit|S|Mikä sana rimmaa sanan kukko kanssa?|Lukko;Kana;Muna;Orsi||V|Kuka suomalaisartisti tunnetaan kappaleesta Cha Cha Cha?|Käärijä;Cheek;Elastinen;Robin
Konsertti|P|Mitä taputat yhteen, kun esitys loppuu?|Käsiä;Korvia;Polvia;Varpaita||V|Mikä yhtye voitti Suomelle Euroviisut vuonna 2006?|Lordi;Nightwish;HIM;The Rasmus
Rokki|P|Missä soittimessa on kielet?|Kitarassa;Rummussa;Trumpetissa;Pillissä|guitar;drum;trumpet;whistle|V|Kuka oli Queen-yhtyeen laulaja?|Freddie Mercury;Elton John;David Bowie;Mick Jagger
Ruotsi|S|Mistä maasta Peppi Pitkätossu on kotoisin?|Ruotsista;Espanjasta;Kiinasta;Egyptistä||I|Millä kappaleella ABBA voitti Euroviisut vuonna 1974?|Waterloo;Dancing Queen;Mamma Mia;Fernando
Iskelmät|P|Millä kuulet musiikkia?|Korvilla;Nenällä;Varpailla;Polvilla||I|Kuka teki tunnetuksi kappaleen Olen suomalainen?|Kari Tapio;Topi Sorsakoski;Reijo Taipale;Eino Grön
Orkesteri|S|Kuka heiluttaa puikkoa orkesterin edessä?|Kapellimestari;Rumpali;Vahtimestari;Lipunmyyjä||I|Mikä Sibeliuksen sävellys soi usein itsenäisyyspäivänä?|Finlandia;Valse triste;Tapiola;Kullervo
Taikakoulu|P|Millä noita lentää?|Luudalla;Suksilla;Sateenvarjolla;Lusikalla|broom;skis;umbrella;spoon|V|Mikä on Harry Potterin koulun nimi?|Tylypahka;Viistokuja;Azkaban;Tylyaho
Avaruusolennot|P|Millä avaruusolento lentää?|Ufolla;Luudalla;Traktorilla;Kanootilla|ufo;broom;farm-tractor;canoe|V|Minkä värinen on Tähtien sodan Yoda?|Vihreä;Sininen;Ruskea;Punainen
Kotimaiset elokuvat|P|Millä elokuva kuvataan?|Kameralla;Ämpärillä;Ongella;Kammalla|photo-camera;full-metal-bucket;fishing-pole;comb|I|Kuka näytteli Uuno Turhapuroa?|Vesa-Matti Loiri;Simo Salminen;Spede Pasanen;Esko Salminen
Vitsit|S|Mitä hyvä vitsi saa aikaan?|Naurua;Nälkää;Kylmää;Sadetta||I|Mikä oli Spede Pasasen oikea etunimi?|Pertti;Pentti;Paavo;Pekka
Muumit|P|Minkä värinen Muumipeikko on?|Valkoinen;Vihreä;Punainen;Sininen|#f7f3ea;#43a860;#e2483d;#2f6fd0|I|Kuka loi Muumit?|Tove Jansson;Astrid Lindgren;Mauri Kunnas;Elsa Beskow
Koiramäki|P|Mitä eläimiä Koiramäen perhe on?|Koiria;Kissoja;Kanoja;Hiiriä||V|Kuka on tehnyt Koiramäen kirjat?|Mauri Kunnas;Timo Parvela;Sinikka Nopola;Aino Havukainen
Lastenkirjat|S|Mistä Tatu ja Patu ovat kotoisin?|Outolasta;Muumilaaksosta;Ankkalinnasta;Huvikummusta||V|Kuka on kirjoittanut Ella-kirjat?|Timo Parvela;Mauri Kunnas;Jukka Parkkinen;Markus Majaluoma
Ritarit|P|Mitä ritarilla on yllään?|Haarniska;Uimapuku;Yöpaita;Sadetakki||V|Mikä oli kuningas Arthurin miekan nimi?|Excalibur;Durendal;Merlin;Camelot
Merirosvot|P|Mitä merirosvo etsii?|Aarretta;Sukkaa;Perunaa;Hammasharjaa|locked-chest;socks;potato;toothbrush|V|Minkä nimistä merirosvokapteenia Johnny Depp näyttelee?|Jack Sparrow;Kapteeni Koukku;Long John Silver;Mustaparta
Prinsessat|P|Kuka kadotti lasikenkänsä?|Tuhkimo;Lumikki;Punahilkka;Ruusunen||I|Kuka kirjoitti sadun Pieni merenneito?|H. C. Andersen;Grimmin veljekset;Zachris Topelius;Anni Swan
Satueläimet|P|Kuka puhalsi pikku porsaan talon nurin?|Susi;Karhu;Kettu;Lehmä|wolf-head;bear-head;fox;cow|I|Kuka maistoi sadussa kolmen karhun puuroa?|Kultakutri;Punahilkka;Lumikki;Tuhkimo
Lohikäärmeet|P|Mitä lohikäärme syöksee suustaan?|Tulta;Kukkia;Kuplia;Maitoa||V|Minkä maan lipussa on punainen lohikäärme?|Walesin;Skotlannin;Islannin;Maltan
Linnat|S|Mikä linnan ympärillä suojasi vihollisilta?|Vallihauta;Uima-allas;Leikkipuisto;Parkkipaikka||V|Missä kaupungissa Olavinlinna on?|Savonlinnassa;Hämeenlinnassa;Turussa;Kuopiossa
Viikingit|S|Millä viikingit matkustivat?|Laivoilla;Junilla;Autoilla;Lentokoneilla||V|Minkä saaren viikingit asuttivat 800-luvulla?|Islannin;Maltan;Kyproksen;Kreetan
Egypti|S|Mitä faaraoille rakennettiin haudoiksi?|Pyramideja;Iglukyliä;Tuulimyllyjä;Majakoita||V|Mikä joki virtaa Egyptin läpi?|Niili;Amazon;Tonava;Ganges
Antiikin Rooma|S|Mikä luku on roomalainen numero V?|5;10;1;50||V|Kuka sanoi: tulin, näin, voitin?|Julius Caesar;Nero;Augustus;Spartacus
Kivikausi|S|Millä kivikauden ihmiset lämmittelivät?|Nuotiolla;Patterilla;Mikrolla;Hiustenkuivaajalla||V|Mikä ajanjakso tuli kivikauden jälkeen?|Pronssikausi;Rautakausi;Keskiaika;Jääkausi
Vanhat ajat|P|Millä valaistiin huone, kun sähköä ei ollut?|Kynttilällä;Taskulampulla;Televisiolla;Kännykällä|candle-light;flashlight;tv;smartphone|I|Mitä pula-aikana tarvittiin ruokaostoksiin rahan lisäksi?|Ostokortti;Passi;Ajokortti;Todistus
Mummola|P|Millä neulotaan villasukka?|Puikoilla;Haarukoilla;Kynillä;Lapioilla||I|Mitä rukilla tehtiin?|Lankaa;Voita;Jauhoja;Mehua
Käsityöt|S|Mitä tarvitset napin ompelemiseen?|Neulan ja lankaa;Vasaran ja nauloja;Siveltimen ja maalia;Kauhan ja kattilan||I|Mikä käsityö tehdään yhdellä koukulla?|Virkkaus;Neulonta;Kudonta;Ristipistot
Pihaleikit|P|Mitä hippaleikissä tehdään?|Juostaan;Nukutaan;Syödään;Luetaan||I|Montako tikkua on laudalla vanhassa pihaleikissä?|Kymmenen;Viisi;Kaksitoista;Kolme
Pihapelit|S|Montako pistettä mölkyssä tarvitaan voittoon?|50;20;100;10||I|Millä heitetään kyykkäpelissä?|Kartulla;Pallolla;Kiekolla;Renkaalla
Huvipuisto|P|Missä vaunussa mennään kovaa ylös ja alas?|Vuoristoradassa;Ruokakaupassa;Kirjastossa;Saunassa||V|Missä kaupungissa Särkänniemi on?|Tampereella;Helsingissä;Lahdessa;Oulussa
Lelut|P|Mistä legolinna rakennetaan?|Palikoista;Lumesta;Hiekasta;Leivästä||V|Mistä maasta Legot tulevat?|Tanskasta;Ruotsista;Saksasta;Hollannista
Nuket|S|Mitä maatuskanuken sisällä on?|Pienempi nukke;Karkkia;Kello;Pallo||V|Mikä on Barbien poikaystävän nimi?|Ken;Tom;Ben;Max
Pallot|P|Mikä pallo heitetään korkealla olevaan koriin?|Koripallo;Jalkapallo;Rantapallo;Keilapallo||V|Kuka suomalainen koripalloilija on pelannut Chicagossa ja Utahissa?|Lauri Markkanen;Petteri Koponen;Sasu Salin;Mikael Jantunen
Pesäpallo|S|Millä pesäpallossa lyödään palloa?|Mailalla;Melalla;Kepillä;Kädellä||I|Kuka kehitti pesäpallon?|Lauri Pihkala;Hannes Kolehmainen;Ville Ritola;Paavo Nurmi
Yleisurheilu|S|Mikä heitetään urheilukisoissa mahdollisimman pitkälle?|Keihäs;Tyyny;Kakku;Pyörä||V|Kuka voitti keihäänheiton maailmanmestaruuden vuonna 2007?|Tero Pitkämäki;Aki Parviainen;Seppo Räty;Antti Ruuskanen
Hiihto|P|Minkä päällä hiihdetään?|Lumen;Hiekan;Asfaltin;Maton||I|Kuka voitti kolme hiihdon olympiakultaa Sarajevossa 1984?|Marja-Liisa Hämäläinen;Marjo Matikainen;Helena Takalo;Hilkka Riihivuori
Luistelu|P|Minkä päällä luistellaan?|Jään;Ruohon;Hiekan;Sohvan||V|Kuka voitti taitoluistelun Euroopan mestaruuden vuonna 2009?|Laura Lepistö;Kiira Korpi;Susanna Pöykiö;Jenni Vähämaa
Uinti|P|Mitä uimari laittaa silmilleen?|Uimalasit;Lapaset;Sukat;Huivin||V|Mikä on nopein uintityyli?|Krooli;Rintauinti;Selkäuinti;Perhosuinti
Keilailu|S|Montako keilaa on keilaradan päässä?|10;6;9;15||V|Miksi sanotaan sitä, että kaikki keilat kaatuvat ensimmäisellä heitolla?|Kaato;Paikko;Ränni;Kierre
Olympialaiset|S|Kuinka usein kesäolympialaiset pidetään?|Neljän vuoden välein;Joka vuosi;Kymmenen vuoden välein;Joka kuukausi||I|Minä vuonna olympialaiset pidettiin Helsingissä?|1952;1940;1948;1956
Ralli|P|Mikä näistä on nopein?|Kilpa-auto;Traktori;Polkupyörä;Rullalauta|race-car;farm-tractor;dutch-bike;skateboard|V|Kuka voitti rallin maailmanmestaruuden neljä kertaa peräkkäin 1990-luvulla?|Tommi Mäkinen;Juha Kankkunen;Marcus Grönholm;Ari Vatanen
Hedelmät|P|Mikä näistä on tosi hapan?|Sitruuna;Banaani;Mansikka;Donitsi|lemon;banana;strawberry;donut|V|Mistä hedelmästä tehdään guacamolea?|Avokadosta;Mangosta;Papaijasta;Banaanista
Vihannekset|P|Mikä näistä on oranssi?|Porkkana;Parsakaali;Peruna;Sieni|carrot;broccoli;potato;mushroom|I|Mistä kasviksesta borssikeitto saa värinsä?|Punajuuresta;Lantusta;Palsternakasta;Nauriista
Pizza|S|Pizzassa on 8 palaa, ja syöt niistä 2. Montako jää?|6;4;5;8||V|Mistä kaupungista pizza margherita on kotoisin?|Napolista;Roomasta;Milanosta;Venetsiasta
Jäätelö|P|Mitä jäätelölle tapahtuu auringossa?|Se sulaa;Se jäätyy;Se kasvaa;Se lentää||V|Mikä on jäätelö italiaksi?|Gelato;Dolce;Latte;Panna
Karkit|S|Jaat 10 karkkia tasan kaverin kanssa. Montako saat?|5;10;4;2||V|Mikä aine antaa salmiakille sen maun?|Ammoniumkloridi;Natriumkloridi;Sitruunahappo;Kofeiini
Leipä|P|Mitä leivän päälle levitetään?|Voita;Saippuaa;Hiekkaa;Maalia||I|Mikä kova ja ohut leipä säilyy kaapissa kuukausia?|Näkkileipä;Rieska;Vehnänen;Limppu
Maito|S|Mitä näistä tehdään maidosta?|Juustoa;Mehua;Leipää;Hilloa|cheese-wedge;shiny-apple;bread-slice;strawberry|I|Mikä maitotuote tunnetaan venyvyydestään?|Viili;Piimä;Rahka;Kerma
Perunat|P|Mistä ranskalaiset tehdään?|Perunasta;Banaanista;Leivästä;Juustosta|potato;banana;bread-slice;cheese-wedge|I|Mistä maanosasta peruna on alun perin kotoisin?|Etelä-Amerikasta;Euroopasta;Aasiasta;Afrikasta
Maut|P|Minkä makuista sokeri on?|Makeaa;Suolaista;Hapanta;Tulista||V|Mikä mauste kuuluu korvapuustiin?|Kaneli;Kumina;Pippuri;Timjami
Murteet|S|Mitä tarkoittaa murresana mie?|Minä;Sinä;Mies;Mikä||I|Mitä savolainen tarkoittaa sanalla mualima?|Maailmaa;Maalia;Mummolaa;Maanantaita
Presidentit|S|Missä Suomen presidentti pitää itsenäisyyspäivän juhlat?|Presidentinlinnassa;Linnanmäellä;Olavinlinnassa;Sirkusteltassa||I|Kuka oli Suomen ensimmäinen presidentti?|K. J. Ståhlberg;P. E. Svinhufvud;C. G. E. Mannerheim;Lauri Kristian Relander
Vaalit|S|Mitä vaaleissa tehdään?|Äänestetään;Uidaan;Nukutaan;Leivotaan||V|Montako kansanedustajaa Suomen eduskunnassa on?|200;100;150;250
Saaret|S|Mitä saaren ympärillä on?|Vettä;Aita;Muuri;Junarata||V|Minkä saariryhmän suurin kaupunki on Maarianhamina?|Ahvenanmaan;Gotlannin;Saarenmaan;Färsaarten
Järvet ja joet|P|Mikä näistä kelluu vedessä?|Vene;Kivi;Avain;Vasara|sailboat;stone-pile;key;claw-hammer|I|Mikä on Suomen pisin joki?|Kemijoki;Vuoksi;Kokemäenjoki;Oulujoki
Lappi|P|Kuka vetää rekeä Lapissa?|Poro;Kana;Etana;Possu|deer;chicken;snail;pig|V|Mikä on ajanjakso, jolloin aurinko ei nouse lainkaan?|Kaamos;Ruska;Yötön yö;Takatalvi
Revontulet|S|Missä revontulet näkyvät?|Taivaalla;Järven pohjassa;Takassa;Luolassa||I|Minkä eläimen mukaan revontulet ovat saaneet nimensä?|Ketun;Poron;Karhun;Suden
Naapurimaat|S|Mikä näistä maista on Suomen naapuri?|Ruotsi;Espanja;Kiina;Australia||V|Mikä on Norjan pääkaupunki?|Oslo;Bergen;Trondheim;Reykjavik
Viro|S|Millä Helsingistä pääsee Tallinnaan?|Laivalla;Raitiovaunulla;Polkupyörällä;Metrolla||V|Mitä viron sana hommik tarkoittaa?|Aamua;Työtä;Iltaa;Kahvia
Englanti|S|Mitä tarkoittaa englannin thank you?|Kiitos;Hei;Anteeksi;Hyvää yötä||V|Mikä on Ison-Britannian lipun nimi?|Union Jack;Stars and Stripes;Big Ben;Tricolore
Italia|S|Mikä ruoka on kotoisin Italiasta?|Spagetti;Mämmi;Sushi;Karjalanpiirakka||V|Mikä on Venetsian kuuluisin kulkuneuvo?|Gondoli;Raitiovaunu;Tandem;Riksa
Amerikka|S|Kuka asuu Valkoisessa talossa?|Yhdysvaltain presidentti;Englannin kuningas;Mikki Hiiri;Paavi||V|Montako tähteä on Yhdysvaltain lipussa?|50;48;52;13
Japani|P|Millä Japanissa usein syödään?|Puikoilla;Lapiolla;Kammalla;Siveltimellä||V|Mikä on Japanin korkein vuori?|Fuji;Etna;Olympos;Vesuvius
Vuoret|P|Mitä korkean vuoren huipulla usein on?|Lunta;Ruokakauppa;Uimaranta;Koulu||V|Missä vuoristossa Mount Everest on?|Himalajalla;Alpeilla;Andeilla;Uralilla
Aavikko|P|Kenellä on kyttyrä selässä?|Kamelilla;Lehmällä;Possulla;Hevosella|camel;cow;pig;horse-head|V|Montako kyttyrää on dromedaarilla?|Yksi;Kaksi;Kolme;Ei yhtään
Tulivuoret|S|Mitä tulivuoresta purkautuu?|Laavaa;Limsaa;Lunta;Mutaa ja maitoa||V|Mikä kaupunki hautautui Vesuviuksen tuhkaan vuonna 79?|Pompeji;Rooma;Ateena;Troija
Etelänapa|P|Kuka näistä asuu etelänavan lähellä?|Pingviini;Leijona;Apina;Kameli|penguin;lion;monkey;camel|I|Kuka johti ensimmäisen retkikunnan etelänavalle?|Roald Amundsen;Robert Scott;Fridtjof Nansen;Ernest Shackleton
Löytöretket|S|Mikä väline näyttää, missä on pohjoinen?|Kompassi;Kello;Lämpömittari;Vaaka|compass;alarm-clock;thermometer-hot;scales|V|Minä vuonna Kolumbus saapui Amerikkaan?|1492;1592;1392;1692
Tiede|S|Millä nähdään hyvin pieniä asioita?|Mikroskoopilla;Kiikarilla;Peilillä;Taskulampulla||V|Kuka kehitti suhteellisuusteorian?|Albert Einstein;Isaac Newton;Galileo Galilei;Charles Darwin
Sähkö|S|Mitä taskulamppu tarvitsee toimiakseen?|Pariston;Bensaa;Vettä;Puita||V|Mitä mitataan volteilla?|Jännitettä;Painoa;Valoa;Nopeutta
Vesi ja jää|S|Miksi vesi muuttuu kovassa pakkasessa?|Jääksi;Höyryksi;Hiekaksi;Mehuksi||V|Mikä on veden kemiallinen kaava?|H2O;CO2;O2;NaCl
Metallit|S|Mihin magneetti tarttuu?|Rautanaulaan;Puulusikkaan;Villasukkaan;Omenaan||V|Mikä metalli on nestettä huoneenlämmössä?|Elohopea;Lyijy;Tina;Hopea
Silmät|P|Missä silmälasit pysyvät?|Nenän päällä;Polven päällä;Taskun pohjalla;Kengässä||V|Mikä silmän osa on värillinen?|Iiris;Pupilli;Verkkokalvo;Mykiö
Nukkuminen|P|Mitä puet päälle, kun menet nukkumaan?|Pyjaman;Haalarin;Kypärän;Uimalasit||V|Mikä hormoni säätelee unirytmiä?|Melatoniini;Insuliini;Adrenaliini;Testosteroni
Korut|P|Mihin sormus laitetaan?|Sormeen;Polveen;Hiuksiin;Selkään||V|Mikä on jalokivistä kovin?|Timantti;Rubiini;Smaragdi;Safiiri
Häät|P|Minkä värinen morsiuspuku on useimmiten?|Valkoinen;Vihreä;Musta;Oranssi|#f7f3ea;#43a860;#1c1c22;#f08a24|I|Mitkä häät vietetään, kun on oltu naimisissa 50 vuotta?|Kultahäät;Hopeahäät;Timanttihäät;Helmihäät
Kengät|P|Montako kenkää ihminen tarvitsee kävelylle?|2;1;3;4||I|Mistä virsut tehtiin?|Tuohesta;Nahasta;Kumista;Huovasta
Hatut|P|Kenellä on työssä korkea valkoinen hattu?|Kokilla;Palomiehellä;Poliisilla;Lentäjällä||I|Kenet tunnettiin knallista, kävelykepistä ja pienistä viiksistä?|Charlie Chaplin;Elvis Presley;Buster Keaton;Stan Laurel
Merkkipäivät|P|Mitä äidille viedään usein äitienpäivänä?|Aamupala sänkyyn;Lumipallo;Auton rengas;Harava||I|Missä kuussa on isänpäivä Suomessa?|Marraskuussa;Toukokuussa;Syyskuussa;Helmikuussa
Ystävänpäivä|P|Minkä muotoinen on ystävänpäivän kortti?|Sydämen;Kengän;Kalan;Auton||V|Milloin on ystävänpäivä?|14. helmikuuta;14. maaliskuuta;1. toukokuuta;8. maaliskuuta
Laskiainen|P|Mitä laskiaisena tehdään?|Lasketaan mäkeä;Haravoidaan;Poimitaan marjoja;Uidaan järvessä||I|Mitä laskiaismäessä huudettiin?|Pitkiä pellavia;Suuria silakoita;Makeita marjoja;Lihavia lampaita
Runebergin päivä|S|Mitä Runebergintortun päällä on?|Hilloa;Juustoa;Sinappia;Kurkkua||I|Mikä laulu on Runebergin sanoittama?|Maamme;Finlandia;Suvivirsi;Satumaa
Itsenäisyyspäivä|S|Montako kynttilää ikkunalla on tapana polttaa itsenäisyyspäivänä?|2;1;5;10||V|Mikä elokuva näytetään televisiossa perinteisesti itsenäisyyspäivänä?|Tuntematon sotilas;Niskavuoren naiset;Pohjanmaa;Uuno Turhapuro
Uusivuosi|P|Mitä taivaalla näkyy uutenavuotena?|Ilotulitteita;Perunoita;Lampaita;Kirjoja||I|Mitä rosoinen uudenvuodentina perinteisesti ennustaa?|Rahaa;Matkaa;Muuttoa;Riitaa
Junat|P|Missä juna ottaa matkustajat kyytiin?|Asemalla;Satamassa;Lentokentällä;Kirjastossa||I|Minkä kaupunkien välille Suomen ensimmäinen rautatie avattiin 1862?|Helsingin ja Hämeenlinnan;Turun ja Tampereen;Helsingin ja Pietarin;Oulun ja Kemin
Polkupyörät|P|Mitä laitat päähän, kun pyöräilet?|Kypärän;Kruunun;Kattilan;Myssyn ja kukan||I|Mikä on tuttu suomalainen polkupyörämerkki?|Tunturi;Rosenlew;Upo;Strömberg
Kodinkoneet|P|Missä ruoka pysyy kylmänä?|Jääkaapissa;Uunissa;Pesukoneessa;Leivänpaahtimessa||I|Mitä mankelilla tehdään?|Silitetään lakanoita;Pestään ikkunoita;Jauhetaan viljaa;Kuivataan sieniä
Nokia|S|Mitä tarvitset, kun puhelimen akku loppuu?|Laturin;Vettä;Avaimen;Saappaat|plug;water-drop;key;boots|V|Mistä Nokia tunnettiin jo ennen puhelimia?|Kumisaappaista;Huonekaluista;Kelloista;Leluista
90-luku|S|Mitä kasettisoittimella tehtiin?|Kuunneltiin musiikkia;Keitettiin kahvia;Soitettiin mummolle;Pestiin pyykkiä||V|Mille televisio-ohjelma nauhoitettiin 1990-luvulla?|VHS-kasetille;CD-levylle;Levykkeelle;Muistitikulle
Rumpalit|S|Montako rumpukapulaa rumpalilla on yleensä käsissään?|2;1;3;4||I|Kuka oli Beatlesin rumpali?|Ringo Starr;Paul McCartney;John Lennon;George Harrison
*Joulukuusi|P|Mikä laitetaan usein joulukuusen latvaan?|Tähti;Saapas;Kala;Lusikka||V|Missä maassa joulukuusen koristelu sai alkunsa?|Saksassa;Suomessa;Italiassa;Yhdysvalloissa
*Joulukukat|P|Minkä värinen joulutähti-kukka useimmiten on?|Punainen;Sininen;Musta;Vihreä|#e2483d;#2f6fd0;#1c1c22;#43a860|I|Mikä voimakkaasti tuoksuva kukka kuuluu jouluun?|Hyasintti;Tulppaani;Orvokki;Kielo
*Tontut|P|Minkä värinen lakki tontulla yleensä on?|Punainen;Musta;Sininen;Keltainen|#e2483d;#1c1c22;#2f6fd0;#f2c230|I|Mikä laulu alkaa sanoilla: Soihdut sammuu?|Tonttujen jouluyö;Joulumaa;Petteri Punakuono;Varpunen jouluaamuna
*Petteri Punakuono|P|Mikä Petterissä loistaa kirkkaasti?|Nenä;Häntä;Korva;Polvi||V|Monesko poro Petteri on Joulupukin valjakossa?|Yhdeksäs;Kuudes;Kolmas;Kahdestoista
*Joululeivonnaiset|P|Minkä muotoinen joulutorttu yleensä on?|Tähti;Auto;Kenkä;Kala||I|Mitä hilloa joulutortun keskellä perinteisesti on?|Luumuhilloa;Mustikkahilloa;Mansikkahilloa;Lakkahilloa
Pingviinit|P|Missä pingviini viihtyy?|Kylmässä;Aavikolla;Puussa;Uunissa||V|Missä maanosassa keisaripingviini asuu?|Etelämantereella;Pohjois-Amerikassa;Euroopassa;Aasiassa
Kengurut|P|Missä kengurunpoikanen asuu pienenä?|Äidin pussissa;Puun kolossa;Luolassa;Kuopassa||V|Mikä on kengurunpoikasen nimi englanniksi?|Joey;Cub;Kit;Calf
Pandat|P|Mitä panda syö eniten?|Bambua;Kalaa;Juustoa;Leipää||V|Mistä maasta jättiläispandat ovat kotoisin?|Kiinasta;Japanista;Intiasta;Thaimaasta
Sudet|S|Mitä susi tekee tarinoissa kuuta kohti?|Ulvoo;Laulaa;Viheltää;Kuiskaa||I|Mikä on suden vanha suomalainen nimi?|Hukka;Otso;Repo;Mesikämmen
Ketut|P|Minkä värinen kettu useimmiten on?|Oranssi;Sininen;Vihreä;Violetti|#f08a24;#2f6fd0;#43a860;#8e44ad|V|Kuka kirjoitti Pikku prinssin, jossa kettu haluaa tulla kesytetyksi?|Antoine de Saint-Exupéry;Jules Verne;Victor Hugo;Albert Camus
Siilit|P|Mitä siilillä on selässä?|Piikkejä;Siipiä;Kukkia;Höyheniä||I|Mitä siilille ennen tarjottiin kupista, vaikka se on sille huonoa?|Maitoa;Teetä;Kahvia;Limsaa
Oravat|P|Mitä orava kerää talveksi?|Käpyjä ja pähkinöitä;Kiviä;Lunta;Lehtiä||I|Mitä muinaisessa Suomessa käytettiin maksuvälineenä?|Oravannahkoja;Simpukoita;Kivikiekkoja;Sulkia
Jänikset|S|Minkä värinen metsäjänis on talvella?|Valkoinen;Ruskea;Musta;Punainen|#f7f3ea;#80532f;#1c1c22;#e2483d|V|Miten jäniksenpoikaset eroavat kaninpoikasista syntyessään?|Ne syntyvät karvaisina;Ne syntyvät munista;Ne ovat sokeita;Ne ovat valkoisia
Ponit|P|Mikä on pieni hevonen?|Poni;Aasi;Kameli;Lehmä||I|Mikä on hevosen nopein askellaji?|Laukka;Ravi;Käynti;Tölttö
Aasit|P|Miten aasi ääntelee?|I-aa;Hau;Kvaak;Muu||V|Missä elokuvassa seikkailee puhelias Aasi?|Shrekissä;Madagascarissa;Jääkaudessa;Kung Fu Pandassa
Gorillat|P|Mitä gorilla rummuttaa?|Rintaansa;Rumpua;Kattilaa;Puuta||V|Mikä apina on ihmisen lähimpiä sukulaisia?|Simpanssi;Gorilla;Oranki;Gibboni
Leijonakuningas|P|Mikä leijonakuninkaalla on kaulan ympärillä?|Harja;Kaulahuivi;Kaulakoru;Kypärä||V|Mikä on Leijonakuninkaan päähenkilön nimi?|Simba;Mufasa;Scar;Timon
Tiikerit|S|Missä maanosassa tiikerit elävät luonnossa?|Aasiassa;Afrikassa;Australiassa;Euroopassa||V|Kuka on Nalle Puhin pomppiva ystävä?|Tikru;Ihaa;Nasu;Kani
Krokotiilit|P|Missä krokotiili viihtyy?|Joessa;Lumessa;Puussa;Kaapissa||I|Mistä krokotiilin erottaa alligaattorista?|Hampaat näkyvät suu kiinni;Sillä on kuusi jalkaa;Se on keltainen;Siitä ei voi erottaa
Käärmeet|S|Miten käärme liikkuu?|Luikertelee;Hyppii;Lentää;Kävelee||V|Mikä on Suomen ainoa myrkyllinen käärme?|Kyy;Rantakäärme;Vaskitsa;Kangaskäärme
Sammakot|P|Mikä sammakko on pienenä?|Nuijapää;Toukka;Tipu;Pentu||V|Mikä Muppet-hahmo on sammakko?|Kermit;Fozzie;Gonzo;Animal
Pihalinnut|P|Mikä lintu on pieni, sininen ja keltainen?|Sinitiainen;Varis;Kurki;Pingviini||I|Miten sananlasku jatkuu: Yksi pääsky ei…|kesää tee;talvea tuo;pesää rakenna;laulua laula
Muuttolinnut|S|Minne monet linnut lentävät syksyllä?|Etelään;Kuuhun;Pohjoisnavalle;Kauppaan||V|Minkä muotoisessa parvessa kurjet lentävät?|V-muodossa;Ympyrässä;Neliössä;Pystyssä jonossa
Metsälinnut|P|Milloin kukko kiekuu?|Aamulla;Keskiyöllä;Vain jouluna;Ei koskaan||I|Mikä iso metsäkanalintu kokoontuu soitimelle keväällä?|Metso;Riekko;Pyy;Peltopyy
Kotkat|S|Mihin kotka rakentaa pesänsä usein?|Korkealle puuhun tai kalliolle;Maan alle;Veden alle;Lumeen||V|Minkä maan tunnuslintu on valkopäämerikotka?|Yhdysvaltojen;Kanadan;Norjan;Australian
Papukaijat|P|Mitä papukaija voi oppia?|Matkimaan puhetta;Ajamaan autoa;Leipomaan;Neulomaan||V|Mikä pieni lemmikkipapukaija tunnetaan myös aaltopapukaijana?|Undulaatti;Ara;Kakadu;Lori
Mehiläispesä|P|Missä mehiläiset asuvat?|Pesässä;Kengässä;Kattilassa;Pulkassa||V|Miten mehiläinen kertoo muille, missä kukat ovat?|Tanssimalla;Laulamalla;Piirtämällä;Surisemalla nimen
Muurahaiset|S|Mikä on muurahaisten pesän nimi?|Keko;Kolo;Kaivo;Torni||V|Kuinka painavaa taakkaa muurahainen jaksaa kantaa?|Monta kertaa oman painonsa;Puolet omasta painostaan;Vain oman painonsa;Ei mitään
Hämähäkkieläimet|P|Montako jalkaa hämähäkillä on?|8;6;4;10||V|Mihin eläinryhmään hämähäkit kuuluvat?|Hämähäkkieläimiin;Hyönteisiin;Äyriäisiin;Matelijoihin
Etanat|P|Mitä etana kantaa selässään?|Kotiaan;Reppua;Kukkaa;Pupua||V|Mikä ranskalainen herkku tehdään etanoista?|Escargot;Paella;Risotto;Moussaka
Delfiinit|S|Mikä delfiini on?|Nisäkäs;Kala;Lintu;Matelija||V|Millä delfiinit löytävät tiensä pimeässä vedessä?|Kaikuluotauksella;Valolla;Viiksillä;Hajuaistilla
Ravut|P|Mihin suuntaan rapu kävelee?|Sivuttain;Ylöspäin;Kuperkeikoin;Ei mihinkään||I|Missä kuussa Suomen rapukausi perinteisesti alkaa?|Heinäkuussa;Toukokuussa;Lokakuussa;Joulukuussa
Simpukat|S|Mitä simpukan sisältä voi löytyä?|Helmi;Kolikko;Avain;Paristo|pearl-necklace;coins;key;batteries|V|Mikä on maailman suurin simpukka?|Jättiläissimpukka;Sinisimpukka;Osteri;Kampasimpukka
Meduusat|S|Miksi meduusaan ei kannata koskea?|Se voi polttaa;Se pomppaa;Se laulaa;Se sulaa||V|Kuinka suuri osa meduusasta on vettä?|Noin 95 %;Noin 50 %;Noin 70 %;Noin 20 %
Koirarodut|P|Mikä koira on pitkä ja matala?|Mäyräkoira;Tanskandoggi;Bernhardinkoira;Husky||V|Mikä koirarotu tunnetaan mustista pilkuistaan?|Dalmatiankoira;Mopsi;Villakoira;Beagle
Kissarodut|S|Mitä kissa tekee viiksillään?|Tunnustelee;Kuuntelee;Lentää;Laulaa||V|Mikä kissarotu on lähes karvaton?|Sfinksi;Persialainen;Maine coon;Norjalainen metsäkissa
Jyrsijät|P|Kuka juoksee pyörässä häkissä?|Hamsteri;Lehmä;Hevonen;Kana||V|Mikä on maailman suurin jyrsijä?|Kapybara;Majava;Piikkisika;Rotta
Dinot|S|Mikä dinosaurus tunnetaan pitkästä kaulastaan?|Brontosaurus;T. rex;Triceratops;Stegosaurus||V|Mikä elokuva kertoo dinosauruspuistosta saarella?|Jurassic Park;King Kong;Avatar;Godzilla
Fossiilit|S|Mikä fossiili on?|Kiveksi muuttunut jälki eläimestä;Uusi kasvi;Kuun palanen;Vanha kolikko||V|Kuka kirjoitti teoksen Lajien synty?|Charles Darwin;Carl von Linné;Gregor Mendel;Alexander von Humboldt
Pilvet|P|Mistä sade tulee?|Pilvistä;Puista;Kuusta;Ikkunoista||V|Mitä nopeasti laskeva ilmanpaine yleensä ennustaa?|Huonompaa säätä;Hellettä;Revontulia;Ei mitään
Tuuli|S|Mitä tuulivoimala tekee?|Sähköä;Vettä;Leipää;Lunta||V|Millä asteikolla tuulen voimakkuutta on perinteisesti kuvattu?|Beaufortin;Richterin;Celsiuksen;Kelvinin
Lämpötila|S|Millä mitataan lämpötilaa?|Lämpömittarilla;Vaa'alla;Kellolla;Viivaimella||I|Mikä on Suomen kylmin mitattu lämpötila?|−51,5 astetta;−41,5 astetta;−61,5 astetta;−45 astetta
Kuu|P|Minkä muotoinen täysikuu on?|Pyöreä;Neliö;Kolmio;Tähti||V|Mikä lento laskeutui ensimmäisenä ihmisten kanssa Kuuhun?|Apollo 11;Apollo 13;Gemini 4;Sojuz 1
Aurinko|S|Mikä Aurinko on?|Tähti;Planeetta;Kuu;Komeetta||V|Kauanko Auringon valolla kestää tulla Maahan?|Noin 8 minuuttia;Noin 8 sekuntia;Noin 8 tuntia;Noin 8 päivää
Tähdet|S|Mikä tähti näyttää aina pohjoisen suunnan?|Pohjantähti;Iltatähti;Aamutähti;Joulutähti||V|Mikä iltatähdeksi kutsuttu kirkas valo oikeasti on?|Venus;Mars;Sirius;Jupiter
Maapallo|S|Kauanko Maalta kestää kiertää Aurinko?|Vuoden;Päivän;Viikon;Kuukauden||V|Mikä kaasu on ilmakehässä yleisin?|Typpi;Happi;Hiilidioksidi;Argon
Valtameret|S|Minkä makuista merivesi on?|Suolaista;Makeaa;Hapanta;Suklaista||V|Mikä on maailman suurin valtameri?|Tyynimeri;Atlantti;Intian valtameri;Pohjoinen jäämeri
Joet|S|Mihin joki lopulta yleensä virtaa?|Mereen tai järveen;Vuorelle;Pilviin;Metsään||V|Mikä joki virtaa Lontoon halki?|Thames;Seine;Tonava;Rein
Ranska|S|Miten ranskalaiset tervehtivät?|Bonjour;Hola;Hello;Ciao||V|Mikä joki virtaa Pariisin halki?|Seine;Thames;Rein;Elbe
Lontoo|S|Kuka asuu Buckinghamin palatsissa?|Britannian kuningas;Ruotsin kuningas;Paavi;Norjan kuningas||V|Minkä värisiä ovat Lontoon kaksikerroksiset bussit?|Punaisia;Sinisiä;Keltaisia;Vihreitä
Saksa|S|Mikä ruoka tunnetaan Saksasta?|Makkarat;Sushi;Tacot;Mämmi||V|Minä vuonna Berliinin muuri murtui?|1989;1979;1991;1985
Espanja|S|Mitä tarkoittaa espanjan hola?|Hei;Kiitos;Hyvää yötä;Anteeksi||V|Mikä tanssi on kotoisin Espanjasta?|Flamenco;Tango;Samba;Polkka
Kreikka|S|Missä maassa olympialaiset järjestettiin jo muinoin?|Kreikassa;Suomessa;Japanissa;Brasiliassa||V|Kuka oli antiikin Kreikan jumalista ylin?|Zeus;Apollon;Poseidon;Hades
Norja|S|Minkä maan lipussa on punainen pohja ja valkoreunainen sininen risti?|Norjan;Ruotsin;Tanskan;Suomen||V|Mikä laivareitti kulkee Norjan rannikkoa vuonojen ohi?|Hurtigruten;Viking Line;Silja Line;Tallink
Tanska|S|Mikä patsas istuu Kööpenhaminan rannalla?|Pieni merenneito;Vapaudenpatsas;Havis Amanda;Ajattelija||V|Mikä on Tanskan pääkaupunki?|Kööpenhamina;Aarhus;Odense;Malmö
Islanti|S|Mitä Islannissa purskahtaa maasta?|Kuumaa vettä;Mehua;Maitoa;Hiekkaa||V|Mikä on Islannin pääkaupunki?|Reykjavik;Oslo;Nuuk;Tórshavn
Kiina|S|Mikä on keksitty Kiinassa?|Paperi;Pizza;Sauna;Kantele||V|Mikä eläin on kiinalaisen horoskoopin viimeinen?|Sika;Lohikäärme;Rotta;Tiikeri
Intia|S|Mikä kuuluisa valkoinen rakennus on Intiassa?|Taj Mahal;Eiffel-torni;Big Ben;Colosseum||V|Mikä on Intian pääkaupunki?|New Delhi;Mumbai;Kalkutta;Bangalore
Australia|P|Kuka näistä hyppii Australiassa?|Kenguru;Lehmä;Kissa;Kana|kangaroo;cow;cat;chicken|V|Mikä on Australian pääkaupunki?|Canberra;Sydney;Melbourne;Perth
Afrikka|S|Mikä on maailman nopein maaeläin?|Gepardi;Norsu;Kilpikonna;Virtahepo||V|Mikä on Afrikan korkein vuori?|Kilimanjaro;Kenianvuori;Atlasvuoret;Drakensberg
Brasilia|S|Missä on maailman suurin sademetsä?|Amazonilla;Saharassa;Lapissa;Etelänavalla||V|Mikä on Brasilian virallinen kieli?|Portugali;Espanja;Brasilia;Englanti
Meksiko|S|Mikä leveälierinen hattu tunnetaan Meksikosta?|Sombrero;Baskeri;Lippis;Silinteri||V|Ketkä rakensivat pyramideja nykyisen Meksikon alueelle?|Mayat ja atsteekit;Viikingit;Roomalaiset;Kelttiläiset
Kanada|S|Minkä puun lehti on Kanadan lipussa?|Vaahteran;Koivun;Kuusen;Tammen||V|Mikä on Kanadan pääkaupunki?|Ottawa;Toronto;Vancouver;Montreal
New York|S|Mikä patsas pitää soihtua New Yorkissa?|Vapaudenpatsas;Havis Amanda;Pieni merenneito;Ajattelija||V|Mikä on New Yorkin suuren puiston nimi?|Central Park;Hyde Park;Kaivopuisto;Tivoli
Liput|P|Montako väriä Suomen lipussa on?|2;3;4;1||V|Minkä maan lipussa on punainen pallo valkoisella pohjalla?|Japanin;Kiinan;Kanadan;Sveitsin
Ilmansuunnat|S|Mistä suunnasta aurinko nousee?|Idästä;Lännestä;Pohjoisesta;Etelästä||V|Mikä kuviteltu viiva jakaa Maan pohjois- ja eteläpuoliskoon?|Päiväntasaaja;Nollameridiaani;Kääntöpiiri;Napapiiri
Huvipuistot|S|Missä kaupungissa Linnanmäki on?|Helsingissä;Tampereella;Oulussa;Turussa||V|Mikä on Suomen toiseksi suurin kaupunki asukasluvultaan?|Espoo;Tampere;Turku;Oulu
Turku|S|Mikä Turun tuomiokirkko on?|Kirkko;Linna;Kauppa;Koulu||I|Mikä joki virtaa Turun keskustan läpi?|Aurajoki;Vantaanjoki;Kokemäenjoki;Porvoonjoki
Tampere|S|Mikä makkara tunnetaan Tampereelta?|Mustamakkara;Lenkkimakkara;Nakki;Grillimakkara||V|Mikä koski virtaa Tampereen keskustan läpi?|Tammerkoski;Imatrankoski;Merikoski;Kuusinkijoki
Oulu|S|Mitä soitinta soitetaan Oulun MM-kisoissa olemattomana?|Ilmakitaraa;Pianoa;Rumpuja;Viulua||V|Missä kaupungissa on Tietomaa-tiedekeskus?|Oulussa;Kuopiossa;Lahdessa;Porissa
Kuopio|S|Mikä kuopiolainen ruoka on leipä, jonka sisällä on kalaa?|Kalakukko;Karjalanpiirakka;Rössypottu;Leipäjuusto||I|Mikä torni seisoo Kuopiossa mäen päällä?|Puijon torni;Näsinneula;Pyynikin näkötorni;Aulangon näkötorni
Maakuntaruoat|S|Mikä on narskuva juusto, joka syödään usein lakkahillon kanssa?|Leipäjuusto;Emmental;Mozzarella;Fetajuusto||I|Mitä on oululaisessa rössypotussa?|Verileipää ja perunaa;Kalaa ja riisiä;Marjoja ja kermaa;Kaalia ja omenaa
Puurot|P|Millä puuroa syödään?|Lusikalla;Haarukalla;Puikoilla;Kammalla|spoon;fork-knife-spoon;chopsticks;comb|V|Mikä puuro vatkataan mannasuurimoista ja puolukoista?|Vispipuuro;Riisipuuro;Kauraputro;Ohrapuuro
Mansikat|P|Minkä värinen kypsä mansikka on?|Punainen;Sininen;Valkoinen;Musta|#e2483d;#2f6fd0;#f7f3ea;#1c1c22|I|Mitä marjaa poimitaan syksyllä soilta, usein vasta pakkasen jälkeen?|Karpaloa;Mustaherukkaa;Vadelmaa;Karviaista
Sitrushedelmät|S|Mikä pieni oranssi hedelmä kuuluu jouluun?|Mandariini;Omena;Päärynä;Ananas||V|Mitä vitamiinia sitrushedelmissä on erityisen paljon?|C-vitamiinia;D-vitamiinia;B12-vitamiinia;K-vitamiinia
Kaalit|S|Mikä vihannes näyttää pieneltä puulta?|Parsakaali;Kurkku;Tomaatti;Peruna||I|Mistä kaalista hapankaali perinteisesti tehdään?|Valkokaalista;Kukkakaalista;Ruusukaalista;Lehtikaalista
Juustot|S|Missä juustossa on isoja reikiä?|Emmentalissa;Fetassa;Mozzarellassa;Briessä||V|Mistä maasta parmesaani on kotoisin?|Italiasta;Ranskasta;Kreikasta;Sveitsistä
Suklaa|P|Mistä suklaa tehdään?|Kaakaopavuista;Porkkanoista;Perunoista;Lumesta||V|Minkä suklaalevyn kääre on tunnetusti sininen?|Fazerin Sinisen;Marabou;Milka;Tupla
Kahvi|S|Mistä kahvi keitetään?|Kahvipavuista;Teelehdistä;Ohrasta;Omenista||V|Mikä maa tuottaa eniten kahvia?|Brasilia;Kolumbia;Etiopia;Vietnam
Tee|P|Mitä teehen laitetaan usein makeuttamaan?|Hunajaa tai sokeria;Suolaa;Pippuria;Ketsuppia||V|Mistä maasta vihreä matcha-tee tunnetaan?|Japanista;Intiasta;Brasiliasta;Englannista
Ravintolat|P|Kuka tuo ruoan pöytään ravintolassa?|Tarjoilija;Lentäjä;Postinkantaja;Kapteeni||V|Mikä opas jakaa ravintoloille kuuluisia tähtiä?|Michelin;Nobel;Oscar;Grammy
Leipurit|S|Milloin leipuri leipoo usein?|Aikaisin aamulla;Keskellä iltapäivää;Vain sunnuntaisin;Ei koskaan||I|Mihin taikinatiinua käytettiin?|Leipätaikinan hapattamiseen;Pyykinpesuun;Kalojen säilytykseen;Kukkien kasvatukseen
Kokkaus|S|Missä vesi kiehuu keittiössä?|Kattilassa;Jääkaapissa;Lavuaarissa;Leipälaatikossa||V|Mitä ruokaohjeen al dente tarkoittaa?|Että pastaan jää purutuntumaa;Että ruoka on ylikypsää;Että ruoka on raakaa;Että ruoka uppopaistetaan
Juhlat|P|Mitä synttäreillä usein lauletaan?|Paljon onnea vaan;Maamme;Joulupuu on rakennettu;Suvivirsi||V|Minkä ikäisenä Suomessa tulee täysi-ikäiseksi?|18;16;20;21
Penaali|P|Mitä penaaliin laitetaan?|Kyniä;Banaaneja;Kenkiä;Lusikoita||I|Montako luokkaa kansakoulussa yleensä käytiin?|Kuusi;Yhdeksän;Kolme;Kaksitoista
Laskut|S|Paljonko on 6 kertaa 3?|18;15;21;12||V|Mikä on piin likiarvo kahdella desimaalilla?|3,14;3,41;2,71;1,62
Kuviot|P|Montako kulmaa on neliöllä?|4;3;5;6||V|Montako astetta on kolmion kulmien summa?|180;90;360;270
Vuosituhannet|S|Montako sekuntia on minuutissa?|60;100;30;10||V|Minä vuonna kolmas vuosituhat virallisesti alkoi?|2001;2000;1999;2010
Kalenteri|S|Mikä päivä tulee maanantain jälkeen?|Tiistai;Sunnuntai;Perjantai;Torstai||V|Kuinka usein karkauspäivä yleensä tulee?|Joka neljäs vuosi;Joka vuosi;Joka toinen vuosi;Kymmenen vuoden välein
Nimipäivät|S|Mitä nimipäivänä juhlitaan?|Omaa nimeä;Syntymää;Koulun alkua;Kesän tuloa||I|Kenen mukaan juhannus on saanut nimensä?|Johannes Kastajan;Pyhän Henrikin;Mikkelin;Pyhän Annan
Kirjoittaminen|S|Mitä kirjeen loppuun kirjoitetaan usein?|Terveisin;Tervetuloa;Aloitetaan;Hyvää huomenta||V|Mitä lyhenne esim. tarkoittaa?|Esimerkiksi;Ensi syksynä;Esittelyssä;Esimies
Aakkoset|P|Mikä kirjain on aakkosten ensimmäinen?|A;Ö;M;K||V|Mikä on suomen aakkosten viimeinen kirjain?|Ö;Ä;Å;Z
Kansalliskirjailijat|P|Kuka sadun tyttö kulki metsän läpi mummon luo?|Punahilkka;Tuhkimo;Lumikki;Ruusunen||I|Kuka kirjoitti Seitsemän veljestä?|Aleksis Kivi;J. L. Runeberg;Juhani Aho;Minna Canth
Näytelmät|S|Mikä eläin on Mauri Kunnaksen Herra Hakkarainen?|Pukki;Koira;Kissa;Lammas||V|Kuka kirjoitti näytelmän Työmiehen vaimo?|Minna Canth;Maria Jotuni;Hella Wuolijoki;Aino Kallas
Sarjakuvat|S|Kenellä on sininen merimiespaita?|Aku Ankalla;Mikki Hiirellä;Hessu Hopolla;Roope Ankalla||V|Kuka on Asterixin vahva ystävä?|Obelix;Idefix;Getafix;Majestix
Tintti|S|Mikä on Tintin koiran nimi?|Milou;Idefix;Pluto;Ressu||V|Mikä on Tintin ystävän kapteenin nimi?|Haddock;Koukku;Nemo;Ahab
Pikku Kakkonen|P|Mitä Ryhmä Haun koirat tekevät?|Pelastavat muita;Leipovat kakkuja;Soittavat bändissä;Käyvät koulua||V|Mikä on Pipsa Possun pikkuveljen nimi?|Yrjö;Pekka;Tommi;Ville
Animaatiot|P|Mikä on Frozenin lumiukon nimi?|Olaf;Sven;Kristoff;Hans||V|Mikä studio teki Toy Storyn, ensimmäisen tietokoneella animoidun elokuvan?|Pixar;DreamWorks;Studio Ghibli;Warner Bros
Angry Birds|S|Mitä Angry Birdsissä ammutaan ritsalla?|Lintuja;Possuja;Kiviä;Palloja||V|Mikä suomalainen yritys teki Angry Birdsin?|Rovio;Supercell;Remedy;Nokia
Rakennuspelit|S|Mistä Minecraftissa rakennetaan?|Kuutioista;Palloista;Tikuista;Ilmapalloista||V|Minkä suomalaisen yrityksen peli on Clash of Clans?|Supercellin;Rovion;Remedyn;Nokian
Tetris|S|Mitä Tetriksessä pudotellaan?|Palikoita;Palloja;Kolikoita;Kirjaimia||V|Mistä maasta Tetris on alun perin kotoisin?|Neuvostoliitosta;Japanista;Yhdysvalloista;Suomesta
Palapelit|P|Mitä palapelistä tulee, kun palat on koottu?|Kuva;Kakku;Laulu;Auto||V|Missä pelissä kirjainpaloista muodostetaan sanoja ruudukolle?|Scrabblessa;Monopolissa;Kimblessä;Afrikan tähdessä
Kimble|S|Mitä Kimblessä painetaan, jotta noppa pomppaa?|Kuplaa;Vipua;Kampea;Pilliä||V|Mikä vanha lautapeli on Kimblen esikuva?|Ludo;Shakki;Mahjong;Go
Monopoli|S|Mitä Monopolissa ostetaan?|Katuja ja taloja;Kenkiä;Leluja;Lehmiä||V|Mihin Monopolissa joutuu kolmannesta tuplasta peräkkäin?|Vankilaan;Lähtöruutuun;Vapaalle pysäköinnille;Pankkiin
Pasianssi|S|Mikä korttipeli pelataan yksin?|Pasianssi;Kasino;Ristiseiska;Musta Maija||V|Montako korttia jokainen saa Uno-pelin alussa?|7;5;10;3
Arvoitukset|P|Mikä menee ylös, mutta ei koskaan alas?|Ikä;Pallo;Hissi;Aurinko||V|Mitä enemmän otat, sitä enemmän jätät jälkeesi. Mitä?|Askeleita;Kakkuja;Rahaa;Valokuvia
Sanaleikit|S|Mikä sana on sama takaperin luettuna?|Saippuakauppias;Kissa;Talo;Auto||V|Mikä on takaperin samana pysyvän sanan nimi?|Palindromi;Anagrammi;Synonyymi;Homonyymi
Englannin sanat|S|Mikä on koira englanniksi?|Dog;Cat;Bird;Fish||V|Mitä englannin butterfly tarkoittaa?|Perhosta;Voikukkaa;Voileipää;Kärpästä
Ruotsin sanat|S|Mikä on kiitos ruotsiksi?|Tack;Hej;Ja;Nej||I|Mitä ruotsin smörgås tarkoittaa?|Voileipää;Kahvia;Pullaa;Puuroa
Saksan sanat|S|Mikä luku on saksaksi eins?|1;2;3;10||V|Mitä saksan Kindergarten tarkoittaa?|Lastentarhaa;Keittiötä;Kuningasta;Junaa
Japanin sanat|S|Mikä ruoka on kotoisin Japanista?|Sushi;Pizza;Karjalanpiirakka;Hodari||V|Mitä japanin arigatō tarkoittaa?|Kiitos;Hei;Anteeksi;Hyvää yötä
Merenkulku|S|Mitä majakka tekee?|Näyttää valoa laivoille;Tekee lunta;Kerää sadevettä;Paistaa leipää||V|Mitä merimiesten sana styyrpuuri tarkoittaa?|Oikeaa puolta;Vasenta puolta;Peräpäätä;Keulaa
Lentokoneet|P|Kuka ohjaa lentokonetta?|Lentäjä;Kokki;Opettaja;Lääkäri||V|Mikä on Suomen kansallinen lentoyhtiö?|Finnair;SAS;Norwegian;Lufthansa
Raitiovaunut|S|Mikä ratikka on?|Raitiovaunu;Polkupyörä;Laiva;Lentokone||V|Mikä kaupunki sai raitiotien vuonna 2021?|Tampere;Turku;Oulu;Espoo
Liikennesäännöt|S|Mistä kohdasta tie ylitetään turvallisesti?|Suojatieltä;Mutkasta;Moottoritieltä;Sillan kaiteelta||V|Mikä on suurin sallittu nopeus taajamassa, ellei toisin merkitä?|50 km/h;30 km/h;60 km/h;80 km/h
Ajokortti|S|Mikä autossa laitetaan aina kiinni?|Turvavyö;Kattoluukku;Radio;Tuuletin||V|Minkä ikäisenä B-ajokortin saa yleensä Suomessa?|18;16;17;20
Linja-autot|P|Mitä bussiin noustessa näytetään?|Lippu;Kenkä;Avain;Hammasharja||I|Mikä oli linja-auton työntekijä, joka myi liput matkustajille?|Rahastaja;Lukkari;Renki;Talonmies
Polttoaine|S|Mitä sähköauto tankkaa?|Sähköä;Bensaa;Vettä;Mehua||V|Mitä polttoainetta useimmat bensakäyttöiset autot tankkaavat?|Bensiiniä;Kerosiinia;Butaania;Parafiinia
Talot|P|Mikä on lumesta tehty talo?|Iglu;Mökki;Linna;Teltta|igloo;wood-cabin;castle;camping-tent|V|Mikä on maailman korkein rakennus?|Burj Khalifa;Empire State Building;Eiffel-torni;Shanghai Tower
Sillat|S|Minkä yli silta usein kulkee?|Joen;Pilven;Puun latvan;Talon katon||V|Missä kaupungissa Golden Gate -silta on?|San Franciscossa;New Yorkissa;Lontoossa;Sydneyssä
Kirkonkellot|S|Miksi kirkonkellot soivat sunnuntaiaamuna?|Ne kutsuvat kirkkoon;Ne herättävät lehmät;Ne varoittavat sateesta;Ne kertovat koulun alkavan||V|Missä kaupungissa on Notre-Damen katedraali?|Pariisissa;Roomassa;Lontoossa;Madridissa
Museot|S|Mitä museossa tehdään?|Katsellaan vanhoja esineitä;Ostetaan ruokaa;Uidaan;Nukutaan||V|Missä museossa Mona Lisa on?|Louvressa;Ermitaasissa;Pradossa;British Museumissa
Maalarit|S|Mitä maalari tarvitsee?|Sivellintä;Uunia;Lapiota;Kitaraa||V|Kuka maalasi Mona Lisan?|Leonardo da Vinci;Michelangelo;Rafael;Vincent van Gogh
Suomalainen taide|S|Mitä taiteilija tekee?|Taidetta;Autoja;Ruokaa;Lunta||I|Kuka maalasi Haavoittuneen enkelin?|Hugo Simberg;Akseli Gallen-Kallela;Albert Edelfelt;Helene Schjerfbeck
Sampo|S|Mikä Sampo on Kalevalassa?|Taikamylly;Laiva;Hevonen;Miekka||I|Kuka maalasi Sammon puolustuksen?|Akseli Gallen-Kallela;Hugo Simberg;Pekka Halonen;Eero Järnefelt
Valokuvat|S|Mitä kameralla tehdään?|Otetaan kuvia;Keitetään kahvia;Soitetaan musiikkia;Pestään hampaat||V|Millä nimellä tunnetaan kamera, josta kuva tulee heti paperilla ulos?|Polaroid;Walkman;Gramofoni;Super 8
Oscarit|S|Mikä palkinto annetaan parhaille elokuville?|Oscar;Nobel;Finlandia;Pulitzer||V|Kenen elokuva Mies vailla menneisyyttä oli Oscar-ehdokkaana?|Aki Kaurismäen;Renny Harlinin;Aku Louhimiehen;Klaus Härön
Teatteri|S|Mitä teatterissa katsotaan?|Näytelmiä;Jalkapalloa;Uutisia;Säätä||I|Kuka kirjoitti näytelmän Nummisuutarit?|Aleksis Kivi;Minna Canth;Maria Jotuni;Juhani Aho
Sirkus|P|Kuka sirkuksessa naurattaa ihmisiä?|Klovni;Leijona;Lipunmyyjä;Hevonen||V|Mikä on sirkuksen pyöreä esiintymisareena?|Maneesi;Telttakatto;Lippukassa;Eläintalli
Taikurit|S|Minkä eläimen taikuri vetää usein hatusta?|Kanin;Lehmän;Kalan;Kissan||I|Kuka oli kuuluisa kahleista vapautuva taikuri?|Harry Houdini;David Copperfield;Merlin;Robert-Houdin
Rantavaatteet|S|Mitä rannalla pidetään yllä?|Uima-asua;Toppatakkia;Pipoa;Villasukkia||V|Mitä kangasta farkut yleensä ovat?|Denimiä;Silkkiä;Villaa;Nahkaa
Materiaalit|S|Mistä paperia tehdään?|Puusta;Kivestä;Maidosta;Hiekasta||V|Mikä eläin tuottaa silkkiä?|Silkkiperhosen toukka;Hämähäkki;Lammas;Kameli
Metsätyöt|S|Mitä metsuri kaataa?|Puita;Taloja;Pyöriä;Kukkia||I|Mikä oli tukkien kuljettamista jokia pitkin?|Uitto;Rahtaus;Kyyditys;Laivaus
Mökkeily|P|Mitä mökillä lämmitetään iltaisin?|Saunaa;Lumiukkoa;Jäätelöä;Pakastinta||V|Mikä on perinteinen kesämökin vessa?|Huussi;Liiteri;Kaivo;Aitta
Saunakulttuuri|S|Mitä kesällä tehdään usein saunan jälkeen?|Uidaan järvessä;Lasketaan mäkeä;Hiihdetään;Luistellaan||V|Minä vuonna suomalainen sauna pääsi Unescon kulttuuriperintöluetteloon?|2020;2010;2000;2015
Kesäpäivät|P|Mitä kesällä paistetaan usein grillissä?|Makkaraa;Lunta;Joulukinkkua;Pipareita||V|Mikä on vuoden pisin päivä?|Kesäpäivänseisaus;Talvipäivänseisaus;Kevätpäiväntasaus;Syyspäiväntasaus
Syksy|S|Miksi lehdet putoavat syksyllä?|Puut valmistautuvat talveen;Linnut syövät ne;Ne sulavat;Tuuli on liian kova||V|Mitä ruska tarkoittaa?|Lehtien värikästä syksyä;Ensilunta;Jäiden lähtöä;Revontulien väriä
Kevät|S|Mikä keltainen kukka nousee keväällä ensimmäisten joukossa?|Leskenlehti;Ruusu;Auringonkukka;Joulutähti||I|Mitä jäidenlähtö tarkoittaa?|Järven jäät sulavat ja liikkuvat;Jäätelön myynti alkaa;Pilkkikausi alkaa;Lumi sataa ensimmäisen kerran
Talviurheilu|P|Mitä tarvitaan luisteluun?|Luistimet;Uimalasit;Sateenvarjo;Pyöränkello||V|Missä kaupungissa pidettiin talviolympialaiset 1952?|Oslossa;Helsingissä;Tukholmassa;Lahdessa
Lumiukot|P|Mikä lumiukolle laitetaan usein nenäksi?|Porkkana;Banaani;Peruna;Lusikka|carrot;banana;potato;spoon|V|Kuka kirjoitti sadun Lumikuningatar?|H. C. Andersen;Grimmin veljekset;Charles Perrault;Astrid Lindgren
Pakkanen|S|Mitä pakkasella kannattaa laittaa korville?|Pipo;Aurinkolasit;Kumisaappaat;Uimalakki||V|Mikä paleltuma on?|Kylmän aiheuttama vaurio iholle;Lämpöhalvaus;Flunssa;Kuume
Leijonat|S|Mikä on Suomen jääkiekkomaajoukkueen lempinimi?|Leijonat;Karhut;Sudet;Ilvekset||V|Mikä on naisten jääkiekkomaajoukkueen lempinimi?|Naisleijonat;Pantterit;Ilvekset;Hirvet
Huuhkajat|S|Mikä on miesten jalkapallomaajoukkueen lempinimi?|Huuhkajat;Leijonat;Pöllöt;Kotkat||V|Minä vuonna Suomen miehet pelasivat ensimmäistä kertaa jalkapallon EM-kisoissa?|2021;2016;2008;1996
Kimi|S|Mikä on tärkeää formula-auton renkaanvaihdossa?|Nopeus;Hiljaisuus;Laulu;Uni||V|Minä vuonna Kimi Räikkönen voitti F1-maailmanmestaruuden?|2007;2003;2012;1999
Hiihtolajit|S|Mitä hiihtäjä pitää käsissään?|Sauvoja;Lapioita;Haarukoita;Kirjoja||V|Kuka voitti miesten 15 km perinteisen hiihdon olympiakultaa 2022?|Iivo Niskanen;Ristomatti Hakola;Juha Mieto;Mika Myllylä
Nyrkkeily|S|Mitä nyrkkeilijällä on käsissä?|Hanskat;Kirjat;Lapaset;Sukat||I|Kuka sanoi: Leijailen kuin perhonen, pistän kuin mehiläinen?|Muhammad Ali;Mike Tyson;George Foreman;Joe Frazier
Tennis|S|Millä tennistä pelataan?|Mailalla ja pallolla;Kepillä;Kiekolla;Sulalla||V|Mikä on maailman vanhin tennisturnaus?|Wimbledon;US Open;Roland Garros;Australian Open
Golf|S|Mihin golfpallo pitää saada?|Reikään;Verkkoon;Koriin;Taskuun||V|Miksi golfissa kutsutaan yhden lyönnin alle parin tulosta?|Birdie;Eagle;Bogey;Albatross
Kuntoilu|P|Mitä kuntosalilla tehdään?|Treenataan;Nukutaan;Ostetaan ruokaa;Lainataan kirjoja||V|Mikä punnerrus on englanniksi?|Push-up;Sit-up;Pull-up;Squat
Ratsastus|S|Millä hevosta ohjataan?|Ohjaksilla;Ratilla;Jarrulla;Napilla||V|Mikä ratsastuslaji hypätään esteiden yli?|Esteratsastus;Kouluratsastus;Ravit;Lännenratsastus
Ravit|S|Ketkä kilpailevat raveissa?|Hevoset;Koirat;Autot;Polkupyörät||I|Mitä ravikielessä tarkoittaa laukka?|Askellajin rikkomista;Voittoa;Lähtöä;Maalia
Purjehdus|S|Mikä vie purjevenettä eteenpäin?|Tuuli;Sähkö;Polkimet;Hevonen||V|Mikä kuuluisa purjehduskilpailu kantaa pokaalin nimeä?|America's Cup;Stanley Cup;Davis Cup;Ryder Cup
Kylpylät|P|Mitä uimarannan hiekasta rakennetaan?|Hiekkalinna;Lumiukko;Kakku;Lentokone||V|Missä kaupungissa Flamingo-kylpylä on?|Vantaalla;Turussa;Tampereella;Oulussa
Piilosta|P|Mitä etsijä tekee piilosilla ensin?|Laskee silmät kiinni;Laulaa;Leipoo;Nukkuu||I|Mikä on leikki, jossa hypitään piirrettyjen ruutujen yli?|Ruutuhyppely;Kirkonrotta;Polttopallo;Kymmenen tikkua laudalla
Pehmolelut|P|Mikä pehmolelu on monen paras kaveri?|Nalle;Vasara;Lusikka;Ämpäri||V|Kenen mukaan teddykarhu sai nimensä?|Yhdysvaltain presidentin;Englannin kuninkaan;Kirjailijan;Lelutehtailijan
Robotit|S|Mikä robotti on?|Ihmisen rakentama kone;Eläin;Kasvi;Pilvi||V|Mistä kielestä sana robotti on peräisin?|Tšekistä;Venäjästä;Japanista;Englannista
Keksijät|S|Kuka tunnetaan hehkulampun kehittäjänä?|Thomas Edison;Tove Jansson;Mozart;Pelle Peloton||V|Kuka kehitti World Wide Webin?|Tim Berners-Lee;Bill Gates;Steve Jobs;Linus Torvalds
Internet|S|Mitä selaimella tehdään?|Käytetään nettisivuja;Paistetaan;Ommellaan;Pestään||V|Mitä tarkoittaa USB-lyhenteen U?|Universal;United;Ultra;User
Kännykät|S|Mitä puhelimella voi tehdä?|Soittaa;Uida;Lentää;Kasvaa||V|Minä vuonna Applen ensimmäinen iPhone esiteltiin?|2007;2001;2010;1998
Tv-ohjelmat|S|Missä ohjelmassa kerrotaan huomisen sää?|Uutisissa;Piirretyissä;Mainoksissa;Elokuvissa||I|Mikä oli Suomen ensimmäinen televisiokanava vuonna 1957?|Tesvisio;MTV3;Yle TV2;Nelonen
Radio|S|Mitä radiosta kuunnellaan?|Musiikkia ja puhetta;Kuvia;Hajuja;Makuja||I|Mitä perheet kuuntelivat kotona yhdessä ennen television tuloa?|Radiota;Podcasteja;Spotifyta;CD-levyjä
Sanomalehdet|S|Mitä sanomalehdessä on?|Uutisia;Kakkuja;Kiviä;Kenkiä||V|Mikä on Suomen suurin päivälehti?|Helsingin Sanomat;Aamulehti;Ilta-Sanomat;Turun Sanomat
Kolikot|S|Montako senttiä on yhdessä eurossa?|100;10;50;1000||V|Minä vuonna eurosetelit ja -kolikot tulivat käyttöön Suomessa?|2002;1999;1995;2005
Pankki|S|Minne säästöt voi viedä turvaan?|Pankkiin;Roskikseen;Uuniin;Kirjastoon||V|Mitä korko tarkoittaa?|Lainan tai säästön hintaa;Rahan väriä;Pankin aukioloaikaa;Seteliä
Kaupat|P|Mihin ostokset laitetaan kaupassa?|Ostoskärryyn;Uuniin;Sänkyyn;Kylpyammeeseen||I|Mikä osuuskauppa on?|Jäsenten omistama kauppa;Valtion kauppa;Kuninkaan kauppa;Kirkon kauppa
Torit|S|Mitä torilta ostetaan kesällä?|Mansikoita;Lumiukkoja;Suksia;Pipareita||V|Mikä vanha halli on Helsingin Kauppatorin laidalla?|Vanha kauppahalli;Hakaniemen halli;Kaapelitehdas;Kampin keskus
Työt|S|Mitä postinkantaja tekee?|Tuo kirjeitä;Paistaa pullaa;Leikkaa hiuksia;Sammuttaa paloja||V|Mitä sommelier tekee?|Suosittelee viinejä;Leipoo kakkuja;Korjaa autoja;Opettaa uintia
Lääkärit|P|Mitä lääkäri kuuntelee stetoskoopilla?|Sydäntä;Radiota;Lintuja;Musiikkia||V|Kuka löysi penisilliinin?|Alexander Fleming;Louis Pasteur;Marie Curie;Robert Koch
Sairaalat|S|Mikä auto vie sairaan sairaalaan?|Ambulanssi;Jäätelöauto;Traktori;Kilpa-auto||V|Kuka perusti Punaisen Ristin?|Henri Dunant;Florence Nightingale;Alfred Nobel;Louis Pasteur
Kuninkaat|S|Mitä kuningas pitää päässään?|Kruunua;Kypärää;Pipoa;Lippistä||V|Kuka on Ruotsin kuningas?|Kaarle XVI Kustaa;Kustaa V;Kaarle XII;Olavi V
Itsenäisyys|S|Minkä ikäinen Suomi täytti vuonna 2017?|100;50;200;75||I|Kuka johti senaattia, joka antoi itsenäisyysjulistuksen 1917?|P. E. Svinhufvud;K. J. Ståhlberg;C. G. E. Mannerheim;J. K. Paasikivi
Talvisota|S|Minkä värinen vaate auttaa piiloutumaan lumeen?|Valkoinen;Punainen;Musta;Oranssi||I|Minä vuonna talvisota alkoi?|1939;1941;1918;1944
Raketit|P|Mitä raketti tekee lähtiessään?|Nousee ylös;Uppoaa;Sulaa;Kutistuu||V|Mikä on Yhdysvaltain avaruushallinnon nimi?|NASA;ESA;FIFA;NATO
Kemia|S|Mitä jäälle tapahtuu lämpimässä?|Se sulaa vedeksi;Se muuttuu kiveksi;Se kasvaa;Se laulaa||V|Mikä on kullan kemiallinen merkki?|Au;Ag;Go;Kl
Fysiikka|S|Miksi pallo putoaa maahan?|Painovoiman takia;Tuulen takia;Koska se on väsynyt;Magneetin takia||V|Kenen kerrotaan keksineen painovoiman putoavan omenan ansiosta?|Isaac Newtonin;Albert Einsteinin;Galileo Galilein;Nikola Teslan
Kasvit|S|Mitä kasvi tarvitsee auringonvalosta?|Energiaa kasvamiseen;Ääntä;Väriä;Musiikkia||V|Mikä on kasvien vihreä väriaine?|Lehtivihreä;Karoteeni;Hemoglobiini;Melaniini
Luut|S|Mikä suojaa aivoja?|Kallo;Polvi;Kylkiluut;Selkäranka||V|Mikä on ihmisen pisin luu?|Reisiluu;Sääriluu;Olkaluu;Solisluu
Aistit|P|Millä haistetaan?|Nenällä;Korvilla;Varpailla;Polvilla|nose-side;human-ear;footprint;leg|V|Montako aistia ihmisellä perinteisesti sanotaan olevan?|5;3;7;9
Vitamiinit|S|Mistä saa D-vitamiinia kesällä?|Auringonvalosta;Kuusta;Lumesta;Tuulesta||V|Minkä vitamiinin puute aiheutti merimiehille keripukkia?|C-vitamiinin;A-vitamiinin;D-vitamiinin;K-vitamiinin
Ensiapu|S|Mitä tehdään, jos sormi palaa kuumassa?|Laitetaan kylmän veden alle;Puhalletaan tuleen;Laitetaan voita;Ei mitään||V|Mikä on aikuisen elvytyksen rytmi?|30 painallusta ja 2 puhallusta;15 painallusta ja 1 puhallus;10 ja 10;50 ja 5
Heijastimet|P|Mitä takkiin laitetaan, jotta autoilija näkee pimeällä?|Heijastin;Tarra;Kukka;Avain||V|Kuinka kaukaa auton lähivaloissa heijastimen näkee?|Noin 125 metrin päästä;Noin 10 metrin päästä;Noin kilometrin päästä;Noin 30 metrin päästä
Kodit|P|Missä huoneessa nukutaan?|Makuuhuoneessa;Keittiössä;Saunassa;Autotallissa||I|Mikä ullakko on?|Talon kattotila;Kellari;Eteinen;Vaatehuone
Huonekalut|P|Mihin istutaan?|Tuoliin;Lamppuun;Seinään;Ikkunaan||V|Mistä maasta Ikea on kotoisin?|Ruotsista;Norjasta;Tanskasta;Suomesta
Muotoilu|S|Mistä Iittalan Toikan linnut on tehty?|Lasista;Puusta;Muovista;Paperista||V|Kuka suunnitteli Aalto-maljakon?|Alvar Aalto;Tapio Wirkkala;Kaj Franck;Eero Aarnio
Kansallislaulu|P|Millä laulu lauletaan?|Äänellä;Kengillä;Lusikalla;Kirjeellä||V|Kuka sävelsi Maamme-laulun?|Fredrik Pacius;Jean Sibelius;Oskar Merikanto;Toivo Kuula
Urut|S|Mitä kuoro tekee?|Laulaa yhdessä;Juoksee kilpaa;Leipoo;Ui||I|Mitä soitetaan kirkossa suurilla pilleillä?|Urkuja;Rumpuja;Kitaraa;Huilua
Hiphop|S|Mitä räppäri tekee?|Räppää;Maalaa tauluja;Tanssii balettia;Soittaa urkuja||V|Mistä kaupungista hiphop on lähtöisin?|New Yorkista;Lontoosta;Pariisista;Helsingistä
Klassinen musiikki|S|Mitä soittimia orkesterissa on paljon?|Viuluja;Sähkökitaroita;Rumpukoneita;Kazooja||V|Kuka sävelsi Kuutamosonaatin?|Ludwig van Beethoven;Wolfgang Amadeus Mozart;Johann Sebastian Bach;Frédéric Chopin
Ooppera|S|Mitä oopperassa tehdään?|Lauletaan tarina;Leivotaan;Hiihdetään;Ajetaan autoa||I|Kuka sävelsi oopperan Taikahuilu?|Wolfgang Amadeus Mozart;Giuseppe Verdi;Richard Wagner;Giacomo Puccini
Tanssit|S|Mitä tanssiessa liikutetaan?|Kehoa;Vain korvia;Vain nenää;Ei mitään||I|Mikä suomalainen ryhmätanssi hypitään jonossa?|Letkajenkka;Tango;Valssi;Humppa
Puhallinsoittimet|S|Mitä huiluun tehdään soitettaessa?|Puhalletaan;Lyödään;Näppäillään;Vedetään jousella||V|Mikä metallinen soitin luetaan puupuhaltimiin?|Saksofoni;Trumpetti;Tuuba;Pasuuna
Rummut|P|Millä rumpua soitetaan?|Kapuloilla;Lusikalla;Kammalla;Sukalla||V|Mikä afrikkalainen rumpu soitetaan käsin?|Djembe;Timpani;Virvelirumpu;Bassorumpu
Suomirock|S|Mikä soitin on kitaraa matalaääninen?|Bassokitara;Ukulele;Viulu;Huilu||V|Kuka on Eppu Normaalin laulaja?|Martti Syrjä;Ismo Alanko;Jussi Hakulinen;J. Karjalainen
Karaoke|S|Mitä karaokessa luetaan ruudulta?|Laulun sanoja;Uutisia;Reseptejä;Säätiedotusta||V|Kenet tunnetaan nimellä rock'n'rollin kuningas?|Elvis Presley;Mick Jagger;Paul McCartney;Freddie Mercury
Lastenlaulut|P|Mitä tehdään laulussa Pää, olkapäät, polvet, varpaat?|Kosketaan kehoa;Uidaan;Leivotaan;Nukutaan||I|Mistä maasta Ukko Nooan sävelmä on alun perin kotoisin?|Ranskasta;Suomesta;Saksasta;Venäjältä
Kotityöt|P|Millä lattia lakaistaan?|Luudalla;Lusikalla;Kammalla;Kynällä|broom;spoon;comb;pencil|I|Mitä pyykkilaudalla tehtiin?|Pestiin pyykkiä;Leikattiin leipää;Pelattiin korttia;Kirjoitettiin kirjeitä
Tiskaus|S|Mihin likaiset astiat laitetaan pestäviksi?|Astianpesukoneeseen;Jääkaappiin;Uuniin;Vaatekaappiin||V|Mikä aine tekee vedestä kovaa ja kalkkista?|Kalsium;Natrium;Kalium;Rauta
Arkeologia|S|Mitä arkeologi kaivaa maasta?|Vanhoja esineitä;Perunoita;Lumiukkoja;Nakkeja||V|Kenen faaraon hauta löydettiin aarteineen vuonna 1922?|Tutankhamonin;Ramses II:n;Kleopatran;Kheopsin
Muumiot|S|Mihin muumio on kääritty?|Liinoihin;Sanomalehteen;Mattoon;Folioon||V|Mikä maa tunnetaan muumioistaan?|Egypti;Ruotsi;Japani;Kanada
Koirien temput|P|Mitä koira tekee, kun sille sanotaan istu?|Istuu;Lentää;Laulaa;Leipoo||V|Mikä koira lensi avaruuteen vuonna 1957?|Laika;Belka;Strelka;Lassie
Leppäkertut|P|Montako pistettä seitsenpistepirkolla on?|7;3;10;12||V|Mitä leppäkertut syövät mielellään?|Kirvoja;Lehtiä;Hunajaa;Hyttysiä
Hyttyset|S|Mitä hyttynen haluaa ihmisestä?|Verta;Hiuksia;Kenkiä;Rahaa||V|Kumpi hyttynen pistää?|Naaras;Koiras
Pilkki|S|Mistä talvella pilkitään?|Jään reiästä;Uima-altaasta;Kylpyammeesta;Puun latvasta||I|Mihin kairaa käytetään pilkillä?|Reiän poraamiseen jäähän;Kalojen keräämiseen;Lämmittelyyn;Valaisemiseen
Veneily|S|Mitä veneessä pitää olla päällä?|Pelastusliivi;Kravatti;Pipo;Hääpuku||V|Mikä veneen keula on?|Etupää;Takapää;Pohja;Masto
Kirjeystävät|S|Mitä kirjekuoreen liimataan ennen postitusta?|Postimerkki;Banaani;Kukka;Laastari||I|Mikä oli sähkösanoman eli sähkeen tunnetuin piirre?|Lyhyet viestit, maksu sanoittain;Värikuvat;Tuoksuvat kirjeet;Äänitallenteet
Hymyt|P|Mitä tehdään, kun on iloinen?|Hymyillään;Itketään;Nukutaan;Aivastetaan||V|Mikä hymiö kirjoitetaan kaksoispisteestä ja sulkeesta?|Hymynaama;Itkunaama;Sydän;Peukku
Valot|S|Mikä valo palaa autossa jarrutettaessa?|Punainen jarruvalo;Sininen vilkku;Vihreä merkkivalo;Keltainen kattovalo||V|Mitä mitataan luumeneina?|Valon määrää;Äänen voimakkuutta;Painoa;Lämpöä
Kastelu|P|Mitä kasvi juo?|Vettä;Mehua;Maitoa;Kahvia||V|Kuinka suuri osa Maan pinnasta on veden peitossa?|Noin 71 %;Noin 50 %;Noin 30 %;Noin 90 %
Kaivot|S|Mistä vesi nostettiin ennen kaivosta?|Ämpärillä;Lusikalla;Hatulla;Pullolla||I|Mikä oli kaivovintti?|Pitkä vipu kaivoveden nostamiseen;Kaivon kansi;Vesiputki;Kaivon kattila
Maitohampaat|P|Mikä hammas lähtee lapsella ensin?|Maitohammas;Viisaudenhammas;Kultahammas;Tekohammas||V|Mikä aikuisen hammas puhkeaa usein viimeisenä?|Viisaudenhammas;Kulmahammas;Etuhammas;Välihammas
Peilit|S|Mitä peilistä näkee?|Oman kuvansa;Huomisen sään;Kuun takapuolen;Ei mitään||V|Kuka kysyi sadussa: Peili, peili seinällä, kuka on maassa kaunein?|Lumikin äitipuoli;Tuhkimon sisarpuoli;Ruususen keiju;Punahilkan mummo
Tikkarit|P|Mikä karkki on tikun nokassa?|Tikkari;Lakritsi;Salmiakki;Suklaapatukka||V|Mikä suomalainen makeinen tunnetaan nimellä Pantteri?|Salmiakki;Suklaa;Purukumi;Karamelli
Pullat|S|Mitä pullaan laitetaan maustetta?|Kardemummaa;Suolaa;Pippuria;Sinappia||V|Mikä pulla syödään laskiaisena?|Laskiaispulla;Korvapuusti;Berliininmunkki;Voisilmäpulla
Munkit|P|Mitä munkin päällä on usein?|Sokeria;Suolaa;Hiekkaa;Kiviä||V|Mitä berliininmunkin sisällä yleensä on?|Hilloa;Kinkkua;Juustoa;Perunaa
Kalaruoat|S|Mikä kala on punainen ja syödään usein sushissa?|Lohi;Hauki;Ahven;Kampela||I|Mikä lipeäkala on?|Lipeässä liotettu kuivattu kala;Savustettu lohi;Kalakeitto;Kalapuikko
Sienestys|S|Mitä sieniä ei saa koskaan syödä?|Myrkyllisiä;Keltaisia;Isoja;Märkiä||V|Mikä tappavan myrkyllinen sieni muistuttaa herkkusieniä?|Valkokärpässieni;Kantarelli;Herkkutatti;Suppilovahvero
Retkiruoka|P|Mitä nuotiolla paistetaan tikun nokassa?|Makkaraa;Jäätelöä;Lunta;Kenkiä||V|Mikä nuotiolla paahdettava makea herkku on vaahtokarkki englanniksi?|Marshmallow;Popcorn;Pancake;Brownie
Lumilinnat|S|Missä kaupungissa rakennetaan joka talvi lumilinna meren rannalle?|Kemissä;Turussa;Porissa;Lahdessa||V|Mikä maa tunnetaan Jäähotellistaan Jukkasjärvellä?|Ruotsi;Norja;Kanada;Islanti
*Joulupukin posti|P|Millä toiveet lähetetään Joulupukille?|Kirjeellä;Lumipallolla;Leivällä;Kengällä||V|Missä on Joulupukin pajakylä?|Rovaniemellä;Kuusamossa;Inarissa;Kemijärvellä
*Joulupuuro|P|Mikä joulupuuron joukosta voi löytyä?|Manteli;Kolikko;Avain;Nappi||I|Mistä viljasta joulupuuro keitetään?|Riisistä;Kaurasta;Ohrasta;Rukiista
*Joulun eläimet|P|Kuka vetää Joulupukin rekeä?|Porot;Lehmät;Kissat;Siilit|deer;cow;cat;hedgehog|V|Mikä oljista tehty eläin on vanha joulukoriste?|Olkipukki;Kultapossu;Riikinkukko;Hevonen
*Joulupöytä|S|Mikä kala on monessa joulupöydässä?|Lohi;Hai;Kultakala;Mustekala||I|Mikä rosolli on?|Punajuurisalaatti;Kinkkukastike;Joululaatikko;Riisipuuro
*Pikkujoulut|S|Milloin pikkujouluja vietetään?|Ennen joulua;Juhannuksena;Pääsiäisenä;Vappuna||V|Mikä glögi on?|Mausteinen lämmin juoma;Kylmä keitto;Piparkakkutalo;Joulukoriste
*Jouluyö|P|Mitä Petteri Punakuonon nenä tekee?|Loistaa;Haisee;Laulaa;Sulaa||V|Mistä maasta joululaulu Jouluyö, juhlayö on kotoisin?|Itävallasta;Ruotsista;Suomesta;Italiasta
Mursut|S|Mitä mursulla on suussa pitkänä?|Syöksyhampaat;Siivet;Sarvet;Piikit||V|Missä mursut elävät?|Arktisilla merillä;Aavikolla;Sademetsässä;Vuorilla
Norpat|S|Mikä hylje asuu Saimaassa?|Saimaannorppa;Mursu;Merileijona;Delfiini||V|Montako saimaannorppaa on nykyään suunnilleen?|Noin 500;Noin 50;Noin 5 000;Noin 50 000
Vuohet|P|Miten vuohi ääntelee?|Mää;Hau;Kvaak;Muu||V|Mistä maidosta feta perinteisesti tehdään?|Lampaan- ja vuohenmaidosta;Lehmänmaidosta;Kamelinmaidosta;Soijamaidosta
Hanhet|S|Mitä hanhet tekevät syksyllä?|Lentävät etelään;Nukkuvat talviunta;Rakentavat iglun;Muuttavat kaupunkiin||I|Kuka kirjoitti kirjan pojasta, joka matkusti hanhen selässä Ruotsin halki?|Selma Lagerlöf;Astrid Lindgren;H. C. Andersen;Zachris Topelius
Joutsenet|P|Minkä värinen laulujoutsen on?|Valkoinen;Punainen;Sininen;Oranssi|#f7f3ea;#e2483d;#2f6fd0;#f08a24|V|Kuka sävelsi baletin Joutsenlampi?|Pjotr Tšaikovski;Wolfgang Amadeus Mozart;Jean Sibelius;Frédéric Chopin
Majakat|S|Missä majakka yleensä on?|Meren rannalla tai saarella;Keskellä metsää;Vuoren huipulla;Kaupan katolla||V|Mikä majakka oli yksi antiikin seitsemästä ihmeestä?|Aleksandrian majakka;Rhodoksen majakka;Ateenan majakka;Rooman majakka
Maailman ihmeet|S|Mikä näistä on maailmankuulu nähtävyys?|Gizan pyramidit;Kauppakassi;Lumiukko;Pyörätie||V|Mikä antiikin seitsemästä ihmeestä on yhä pystyssä?|Gizan suuri pyramidi;Rhodoksen kolossi;Babylonin riippuvat puutarhat;Aleksandrian majakka
Kaivokset|S|Mitä kaivoksesta kaivetaan?|Malmia ja kiviä;Kakkuja;Pilviä;Leluja||V|Mitä Kittilän kaivoksesta louhitaan?|Kultaa;Timantteja;Hiiltä;Suolaa
Jalokivet|S|Minkä värinen rubiini on?|Punainen;Sininen;Vihreä;Keltainen|#e2483d;#2f6fd0;#43a860;#f2c230|V|Minkä värinen smaragdi on?|Vihreä;Punainen;Sininen;Violetti
Kivet|S|Mistä hiekka on tehty?|Pienistä kivistä;Sokerista;Jauhoista;Lumesta||V|Mikä on Suomen kansalliskivi?|Graniitti;Marmori;Liuskekivi;Vuolukivi
Mars|S|Minkä värinen Mars on?|Punainen;Sininen;Vihreä;Valkoinen|#e2483d;#2f6fd0;#43a860;#f7f3ea|V|Mikä mönkijä laskeutui Marsiin 2021 pieni helikopteri mukanaan?|Perseverance;Curiosity;Spirit;Opportunity
Lentäjät|S|Mitkä pitävät lentokoneen ilmassa?|Siivet;Pyörät;Ikkunat;Penkit||V|Kuka lensi ensimmäisenä yksin Atlantin yli vuonna 1927?|Charles Lindbergh;Amelia Earhart;Wrightin veljekset;Louis Blériot
Sukellus|S|Mitä sukeltaja hengittää veden alla?|Ilmaa pullosta;Vettä;Mehua;Ei mitään||V|Kuka ranskalainen teki laitesukelluksen tunnetuksi?|Jacques Cousteau;Jules Verne;Louis Pasteur;Gustave Eiffel
Arktis|S|Missä jääkarhut asuvat?|Pohjoisessa jäällä;Aavikolla;Sademetsässä;Kaupungissa||V|Kuinka paksu merijää pohjoisnavalla yleensä on?|Muutaman metrin;Kilometrin;Muutaman sentin;Sata metriä
Tunturit|S|Mitä vuorikiipeilijä tarvitsee?|Köyden;Kakun;Sateenvarjon;Rullaluistimet||V|Mikä on Pohjoismaiden korkein vuori?|Galdhøpiggen;Kebnekaise;Halti;Snøhetta
Laskettelu|S|Millä laskettelurinteen huipulle noustaan?|Hissillä;Junalla;Laivalla;Polkupyörällä||V|Mikä alppilaji lasketaan porttien välistä tiheästi kääntyen?|Pujottelu;Syöksy;Mäkihyppy;Kumparelasku
Kirjapainot|P|Mitä kirjan kannessa on?|Nimi ja kuva;Pyörät;Ovi;Kahva||V|Kuka kehitti kirjapainotaidon Euroopassa?|Johannes Gutenberg;Martin Luther;Leonardo da Vinci;Galileo Galilei
Seikkailukirjat|S|Ketkä seikkailevat Narniassa?|Neljä sisarusta;Peppi ja apina;Muumipeikko;Tatu ja Patu||V|Kuka kirjoitti Robinson Crusoen?|Daniel Defoe;Jonathan Swift;Robert Louis Stevenson;Mark Twain
Aarresaari|S|Mitä aarrekartassa merkitään ristillä?|Aarretta;Kotia;Kauppaa;Koulua||V|Kuka kirjoitti Aarresaaren?|Robert Louis Stevenson;Daniel Defoe;Jules Verne;Charles Dickens
Jules Verne|S|Millä kapteeni Nemo seikkaili?|Sukellusveneellä;Polkupyörällä;Junalla;Kuumailmapallolla||V|Monessako päivässä Jules Vernen kirjassa matkustetaan maailman ympäri?|80;40;100;365
Robin Hood|S|Millä Robin Hood ampuu?|Jousella;Vesipyssyllä;Ritsalla;Pallolla||V|Missä metsässä Robin Hood asui?|Sherwoodin;Nuuksion;Schwarzwaldin;Ardennien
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
Montako sekuntia on yhdessä tunnissa?|sekuntia|3600|10000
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
Montako sormea on yhteensä kymmenellä ihmisellä?|sormea|100|300
Montako jalkaa on yhteensä kymmenellä koiralla?|jalkaa|40|120
Montako lonkeroa on yhteensä kolmella mustekalalla?|lonkeroa|24|80
Montako päivää on karkausvuodessa?|päivää|366|1000
Montako värillistä ruutua on Rubikin kuutiossa?|ruutua|54|200
Montako metriä pitkä on olympiauima-allas?|m|50|200
Montako senttiä leveä on jalkapallomaali?|cm|732|2000
Montako senttiä leveä on jääkiekkomaali?|cm|183|600
Montako grammaa painaa miesten keihäs?|g|800|3000
Montako maitohammasta lapsella on, kun kaikki ovat puhjenneet?|hammasta|20|60
Montako minuuttia kestää jalkapallo-ottelun varsinainen peliaika?|minuuttia|90|240
Montako ruutua on Monopoly-laudan reunalla?|ruutua|40|120
Montako vuotta kesti satavuotinen sota?|vuotta|116|300
Montako millimetriä on yhdessä metrissä?|mm|1000|5000
Montako viikkoa on kahdessa vuodessa?|viikkoa|104|300
Montako kiloa painaa 20 litraa vettä?|kg|20|100
Montako kuukautta on kymmenessä vuodessa?|kuukautta|120|500
Montako pyörää on yhteensä 15 polkupyörässä?|pyörää|30|100
Montako munaa on viidessä kymmenen munan kennossa?|munaa|50|150
Minkä ikäisenä Mozart kuoli?|vuotiaana|35|100
Montako astetta on täydessä ympyrässä?|astetta|360|1000
*Montako piparia on neljällä pellillä, jos yhdelle mahtuu 24?|piparia|96|300
Montako sekuntia on yhdessä vuorokaudessa?|sekuntia|86400|300000
Montako tuntia on tavallisessa vuodessa, jossa on 365 päivää?|tuntia|8760|20000
Montako kieltä on suuressa konserttiharpussa?|kieltä|47|150
Paljonko ovat yhden nopan kaikki silmäluvut yhteensä?|silmää|21|60
Mikä on suurin pistemäärä, jonka kolmella tikalla voi saada dartsissa?|pistettä|180|600
Mikä on paras mahdollinen tulos yhdessä keilasarjassa?|pistettä|300|1000
Montako reikää on täydellä golfkierroksella?|reikää|18|60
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
Montako jalkaa on yhteensä kahdellatoista kanalla?|jalkaa|24|100
Montako päivää kana hautoo muniaan ennen kuin tiput kuoriutuvat?|päivää|21|90
Montako sormea ja varvasta on yhteensä neljällä ihmisellä?|kappaletta|80|300
Paljonko saadaan, kun lasketaan yhteen luvut yhdestä kymmeneen?|yhteensä|55|200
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
Montako nappulaa shakkilaudalla on pelin alussa?|nappulaa|32|100
Montako palloa lottokoneessa on arvonnan alussa?|palloa|40|100
Montako grammaa painoi puhelin Nokia 3310?|g|133|500
Montako kahden euron kolikkoa tarvitaan 50 euroon?|kolikkoa|25|100
Kuusi pizzaa leikataan jokainen kahdeksaan palaan. Montako palaa tulee?|palaa|48|150
Montako päivää on kesä-, heinä- ja elokuussa yhteensä?|päivää|92|300
Montako metriä on yksi merimaili?|m|1852|5000
Montako metriä korkea on Japanin Fuji-vuori?|m|3776|10000
Montako Maan vuorokautta kestää vuosi Marsissa?|vuorokautta|687|2000
Montako sekuntia Auringon valolta kestää tulla Maahan?|sekuntia|499|2000
Montako korttia on Uno-pakassa?|korttia|108|300
*Montako luukkua on yhteensä kolmessa 24 luukun joulukalenterissa?|luukkua|72|300
Montako sekuntia on puolessa tunnissa?|sekuntia|1800|6000
Montako minuuttia on yhdessä viikossa?|minuuttia|10080|30000
Montako tuntia on 30 päivässä?|tuntia|720|2000
Montako päivää on kolmessa tavallisessa vuodessa?|päivää|1095|3000
Montako kuukautta on 25 vuodessa?|kuukautta|300|1000
Montako jalkaa on yhteensä kolmella hevosella ja kahdella kanalla?|jalkaa|16|60
Montako siipeä on yhteensä 12 perhosella?|siipeä|48|150
Montako särmää kuutiolla on?|särmää|12|40
Montako ruutua sudokussa on?|ruutua|81|250
Montako nappulaa tammilaudalla on pelin alussa?|nappulaa|24|80
Montako pientä kuutiota on täydessä 3 × 3 × 3 -kuutiossa?|kuutiota|27|100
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
Montako planeettaa aurinkokunnassa on?|planeettaa|8|30
Montako kilometriä on Maan läpimitta?|km|12742|40000
Missä lämpötilassa vesi kiehuu fahrenheitasteina?|°F|212|500
Montako luuta on yhdessä kädessä ranne mukaan lukien?|luuta|27|80
Montako litraa verta aikuisella suunnilleen on?|litraa|5|20
Montako kromosomia ihmisellä on?|kromosomia|46|150
Montako silmää useimmilla hämähäkeillä on?|silmää|8|30
Montako kyttyrää on yhteensä kahdella kamelilla ja kolmella dromedaarilla?|kyttyrää|7|30
Montako päivää kissa suunnilleen odottaa poikasiaan?|päivää|65|200
Montako jalkaa on yhteensä kahdella pingviinillä, kolmella kissalla ja hämähäkillä?|jalkaa|24|100
Montako maata rajautuu Suomeen maarajalla?|maata|3|20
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
Montako 50 sentin kolikkoa on 20 eurossa?|kolikkoa|40|150
Paljonko on 13 kertaa 13?|yhteensä|169|500
Paljonko on 1 000 miinus 375?|jäljellä|625|2000
Paljonko on puolet luvusta 250?|puolikas|125|400
Paljonko on kolmasosa luvusta 99?|kolmasosa|33|100
Montako sekuntia on kahdessa ja puolessa minuutissa?|sekuntia|150|500
Montako minuuttia on kolmessa ja puolessa tunnissa?|minuuttia|210|600
Montako päivää on tammi- ja helmikuussa yhteensä tavallisena vuonna?|päivää|59|200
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
Montako desilitraa on kahdessa ja puolessa litrassa?|dl|25|100
Montako grammaa on puolessatoista kilossa?|g|1500|5000
Montako senttiä on kolmessa ja puolessa metrissä?|cm|350|1000
Montako metriä on kahdessa kilometrissä?|m|2000|6000
Montako sormea on yhteensä yhdellätoista ihmisellä?|sormea|110|300
Montako pyörää on yhteensä kolmessa autossa ja neljässä polkupyörässä?|pyörää|20|80
Montako jalkaa on yhteensä viidellä tuolilla, joissa jokaisessa on neljä jalkaa?|jalkaa|20|80
Montako kättä on yhteensä 23 ihmisellä?|kättä|46|150
Paljonko on 7 kertaa 8?|yhteensä|56|200
Paljonko on 12 kertaa 25?|yhteensä|300|1000
Paljonko on 100 jaettuna neljällä?|tulos|25|100
Paljonko on 2 potenssiin 10?|tulos|1024|3000
Montako tuntia on kahdessa viikossa?|tuntia|336|1000
Montako minuuttia on 24 tunnissa ja 10 minuutissa?|minuuttia|1450|5000
Montako sekuntia on 10 minuutissa?|sekuntia|600|2000
Montako ruutua on 8 × 8 -ruudukon reunoilla?|ruutua|28|100
Montako pistettä on yhteensä kahdessa nopassa, joissa molemmissa on kuutonen?|pistettä|12|40
Montako korttia jää pakkaan, kun neljälle jaetaan 7 korttia ilman jokereita?|korttia|24|80
Montako munaa on kahdessa tusinassa?|munaa|24|100
Montako vuotta on kolmessa vuosikymmenessä?|vuotta|30|100
Montako vuotta on kahdessa vuosisadassa?|vuotta|200|600
Montako kuukautta on kolmessa vuodessa ja kolmessa kuukaudessa?|kuukautta|39|150
Montako viikkoa on 91 päivässä?|viikkoa|13|50
Montako päivää on 40 viikossa?|päivää|280|1000
Montako litraa on 3 000 millilitrassa?|litraa|3|20
*Montako poroa vetää Joulupukin rekeä ilman Petteriä?|poroa|8|30
Montako itsenäistä valtiota Pohjoismaihin kuuluu?|valtiota|5|20
Montako osavaltiota Saksassa on?|osavaltiota|16|60
Montako kantonia Sveitsissä on?|kantonia|26|80
Montako tähteä Kiinan lipussa on?|tähteä|5|20
Montako raitaa Yhdysvaltain lipussa on?|raitaa|13|50
Montako numeroitua lohkoa tikkataulun kehällä on?|lohkoa|20|60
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
osoita|sleepy|Osoita sitä, joka nukahtaa ensimmäisenä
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
osoita|ice-cream-cone|Osoita sitä, joka söisi jäätelöä joka päivä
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
Hyvä sisällä|Hyvä ulkona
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
`;

export const VAARAT_NIMET = `
Nälkäinen kaivinkone;Hukkunut villasukka;Tanssiva ämpäri;Karannut pulla;Pilvi vessassa;Sammakon serkku;Laiska tornado;Juusto matkalla;Ujo tulivuori;Kadonnut rantapallo
Vaarin uusi hattu;Sokea perämies;Kiukkuinen munakas;Väsynyt postilaatikko;Hernekeiton vartija;Kaksi lehmää törmää;Avaruuden siivooja;Puhuva parsakaali;Merirosvon äiti;Pomppiva kivi
Banaanin hautajaiset;Nukkuva jättiläinen;Tuulinen kampaus;Lentävä sänky;Hämmentynyt kalkkuna;Koiran unelma;Vuotava vene;Suklaasateen uhri;Maanalainen jäätelö;Väärä bussi
Kissan salaisuus;Sulanut robotti;Epäonninen taikuri;Puolikas peikko;Lumiukon painajainen;Iloinen viemäri;Kävelevä kaappi;Korppi kahvilla;Naapurin ruohonleikkuri;Sienten kokous
Ujo hirviö;Kadonnut eväsleipä;Maailman hitain hissi;Päiväunien mestari;Pöllön silmälasit;Kiireinen etana;Räjähtänyt tyyny;Viimeinen nakki;Yöllinen vieras;Karkaava makaroni
Tuntematon otus;Rannan kuningas;Haiseva aarre;Kutiseva kirahvi;Pikkuserkun autotalli;Voileipä vaarassa;Taikurin lomapäivä;Vesilätäkön herra;Jättiläisen nenäliina;Sukellus keittoon
Liian pieni hattu;Tanssiva sohvapöytä;Hämärä hammaslääkäri;Suuri pannukakku;Unelias leijona;Kumisaappaan kosto;Vihreä yllätys;Nauru hississä;Salaperäinen nakkikioski;Hiipivä porkkana
Aamun ensimmäinen aivastus;Leijuva pyykkikori;Kadonneen kissan paluu;Ilmapallon pako;Nolla pistettä;Mummo moottoripyörällä;Katkennut kengännauha;Kuuma peruna;Ikuinen jono;Kalan syntymäpäivä
Pilvilinnan remontti;Muurahaisten disko;Rikkinäinen rakkaus;Kaksi vasenta kenkää;Hiiren uusi huvila;Tyhjä karkkipussi;Tuulen viemä tukka;Peikon pyykkipäivä;Outo onnenpäivä;Hukassa kartalla
Puhelias puhelin;Keltainen sukellusvene;Lampaan laskuvarjo;Sateen sankari;Täydellinen kaatuminen;Hätäinen haarukka;Kummallinen kylpy;Pesukarhun salaisuus;Vuoren väärä puoli;Lauantain viimeinen jäätelö
Hiljainen bändi;Väärä kerros;Pullan paluu;Kolme karvaista kaveria;Mummon moottoripyörä;Taikuri ilman hattua;Juhlat kellarissa;Lumen alla jotain;Eksynyt traktori;Nukkuva vahtikoira
Jättimäinen mansikka;Laiska lumiukko;Pyörivä tuoli;Hukassa oleva hammas;Kaunis kaali;Väsynyt varis;Ylpeä peruna;Liukas saippua;Kiireinen kissa;Kummallinen kuu
Lentävä lautanen;Hymyilevä hai;Vihainen villasukka;Riitelevät rusinat;Sateinen synttäri;Laulava lusikka;Karannut kaukosäädin;Unelias ufo;Häkellynyt hevonen;Kurainen koira
Kolmas yritys;Kadonnut kampa;Aamun ensimmäinen kahvi;Kuuma kiuas;Kylmä kahvi;Mummolan kissa;Vaarin silmälasit;Väärä ovi;Rikkinäinen sateenvarjo;Nälkäinen naapuri
Tanssiva tuoli;Iloinen ilmapallo;Sulava jäätelö;Kiemurteleva mato;Ujo norsu;Kiipeävä kilpikonna;Hyppivä heinäsirkka;Ihmettelevä ankka;Ilkikurinen orava;Kova kivi
Pupun piilopaikka;Kanojen kokous;Kaunis kaaos;Liian iso kenkä;Piilossa oleva kakku;Tuulinen tukka;Rapsakka leipä;Unohtunut sateenvarjo;Kumma koukku;Laiska lauantai
Kaukainen saari;Pieni jättiläinen;Kesäinen lumisade;Talvinen hellepäivä;Unohtunut avain;Tylsä tiistai;Kaunis kurpitsa;Iso pikkuveli;Kiukkuinen kukko;Kiltti krokotiili
Sotkuinen sänky;Pelottava pupu;Kaatunut kahvikuppi;Muhkea muffinssi;Ylläri pylläri;Kuusi kalaa;Tyytyväinen tuoli;Pörröinen peikko;Hukassa oleva pallo;Bussi väärään suuntaan
Ajatteleva kivi;Lumiukon lomakuva;Kärsimätön kana;Lepäävä leijona;Avaruuden ankka;Kuun kaivinkone;Puhuva puu;Lehmä luistimilla;Tanssiva tiskiharja;Karkkikauppias
Kuplavesi;Hymyilevä hiekkalaatikko;Vanha viisas varis;Liian pieni laiva;Hyppivä hattu;Neljä nenää;Ikkunan takana;Talvinen takki;Peloton perhonen;Nälkäinen hiiri
Rapu rannalla;Pilvien pallo;Tikku silmässä;Possun pyykit;Kesäpäivän kakku;Mutainen matto;Sinkoileva sukka;Tuhma tonttu;Rauhallinen rumpali;Leipä lentää
Iso ja pieni;Kulman takana;Hylätty hammasharja;Lauantain lohikäärme;Uninen uimari;Korkea kakku;Taskulampun valossa;Kaksi kaveria;Kaatuva torni;Hupsu hirvi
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
