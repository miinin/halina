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
`;

/** kuva Nimi; viisi harhaa */
export const SUURENNUS_RIVIT = `
hedgehog Siili;acorn Terho;mouse Hiiri;potato Peruna;sheep Lammas;sunflower Auringonkukka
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
`;

export const VAARAT_NIMET = `
Nälkäinen kaivinkone;Hukkunut villasukka;Tanssiva ämpäri;Karannut pulla;Pilvi vessassa;Sammakon serkku;Laiska tornado;Juusto matkalla;Ujo tulivuori;Kadonnut rantapallo
Vaarin uusi hattu;Sokea perämies;Kiukkuinen munakas;Väsynyt postilaatikko;Hernekeiton vartija;Kaksi lehmää törmää;Avaruuden siivooja;Puhuva parsakaali;Merirosvon äiti;Pomppiva kivi
Banaanin hautajaiset;Nukkuva jättiläinen;Tuulinen kampaus;Lentävä sänky;Hämmentynyt kalkkuna;Koiran unelma;Vuotava vene;Suklaasateen uhri;Maanalainen jäätelö;Väärä bussi
Kissan salaisuus;Sulanut robotti;Epäonninen taikuri;Puolikas peikko;Lumiukon painajainen;Iloinen viemäri;Kävelevä kaappi;Korppi kahvilla;Naapurin ruohonleikkuri;Sienten kokous
`;

export const ISKULAUSEET = `
Kuka söi sen;Olen täällä vain ruoan takia;Vauhti tappaa, siksi istun;Puhun sujuvaa örinää;Ei kuulu minulle;Pidän tauon tauosta;Melkein valmis;Lomalla henkisesti;Tukka hyvin, kaikki hyvin;Tänään en aio
Varokaa tanssijaa;Omistan liikaa sukkia;Kala kertoo totuuden;Minulla on suunnitelma;Se toimi eilen;Nauran omille vitseilleni;Löylyä lisää;Kolmas pulla toden sanoo;En ole eksynyt, tutkin;Sohvaperunoiden kuningas
Älä herätä;Tarvitsen hetken;Aito mökkiläinen;Vahingossa nero;Sano se jäätelöllä;Liian hyvä tähän;Paras vuosikerta;Tuulella käyvä;Kiireetön;Ensin pannukakku
Puoliksi kissa;Vesisateen fani;Mummin suosikki;Huippuyksikkö;Hiljaa hyvä tulee;Pihalla kuin lumiukko;Kaikki hallussa, melkein;Uneni keskeytyi;Seikkailu alkaa;Kunhan kysyin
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
`;
