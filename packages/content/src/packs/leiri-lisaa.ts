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
Kiltti eläin|Pelottava eläin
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
Huono supervoima|Hyvä supervoima
Huono lahja|Hyvä lahja
Likainen|Puhdas
Lyhyt|Pitkä
Tavallinen|Outo
Hyödytön taito|Hyödyllinen taito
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
Huono tekosyy|Hyvä tekosyy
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
Ei ehdi ikinä|Aina aikaa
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
Tavallinen ammatti|Ihmeellinen ammatti
Huono työkalu|Hyvä työkalu
Hidas eläin|Nopea eläin
Pieni eläin|Valtava eläin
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
Lähellä|Kaukana
Vähän|Paljon
Järkevä|Hassu
Huono paikka torkuille|Hyvä paikka torkuille
Tosi vakava|Tosi hauska
Tuttu kaikille|Melkein kukaan ei tunne
Tehty käsin|Tehty koneella
Ei saa hikeä pintaan|Hiki virtaa
Huono uutinen|Hyvä uutinen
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
`;
