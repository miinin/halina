/**
 * Miinin-paketti: perheen lempiaiheet kaikkiin peleihin. Mukana vain, kun paketti on päällä, ja silloin
 * joka toinen tehtävä tulee paketista.
 *
 * Aiheet: koripallo ja Joensuun Kataja, brittifutis, jalkapallon MM-kisat, Arsenal ja Manchester United,
 * biologia, tv-sarjat, farmasia ja lääkkeet, Pokémon, Joensuu, rakentaminen, terveys, työkoneet,
 * Tuuri (Bluey), Ryhmä Hau ja urheilu.
 *
 * Rivimuodot ovat samat kuin tiedostossa leiri-lisaa.ts. Oikea vastaus aina ensin. Tuurin ja Ryhmä Haun nimet
 * ovat Ylen ja suomenkielisen version nimiä (Tuuri, Pommo, Rontti, Rauha; Riku, Vainu, Samppa, Kaja, Rolle,
 * Toma, Rekku, Halti, Valpas). Faktat tarkistettu joulukuussa 2026.
 */

/** aihe | P/S | lasten kysymys | vaihtoehdot | kuvat | V/I | aikuisten kysymys | vaihtoehdot */
export const VISA_RIVIT = `
Koripallo|P|Mikä näistä on koripallo?|Koripallo;Jalkapallo;Tennispallo;Rantapallo|basketball-ball;soccer-ball;tennis-ball;beach-ball|V|Minä vuonna Kataja voitti ensimmäisen Suomen mestaruutensa?|2015;2009;1998;2021
Koripallo|S|Montako pelaajaa joukkueella on kentällä yhtä aikaa koripallossa?|Viisi;Kuusi;Neljä;Yksitoista||I|Kuinka korkealla koripallon kori on lattiasta?|3,05 metriä;2,75 metriä;3,50 metriä;2,40 metriä
Koripallo|P|Miten koripallon kanssa saa liikkua kentällä?|Pomputtaen;Potkien;Kainalossa kantaen;Pään päällä pitäen||V|Mikä on Suomen miesten koripallomaajoukkueen lempinimi?|Susijengi;Leijonat;Huuhkajat;Karhut
Koripallo|S|Mihin koripallo pitää heittää, jotta saa pisteitä?|Koriin;Maaliin;Verkkoon;Kuoppaan|basketball-basket;soccer-ball;fishing-net;full-metal-bucket|V|Minkä palkinnon Lauri Markkanen voitti NBA:ssa keväällä 2023?|Eniten kehittynyt pelaaja;Vuoden tulokas;Arvokkain pelaaja;Vuoden puolustaja
Koripallo|S|Kuka saa heittää vapaaheiton?|Pelaaja, jota rikottiin;Valmentaja;Tuomari;Katsoja||I|Mikä joukkue voitti kuusi NBA-mestaruutta Michael Jordanin johdolla?|Chicago Bulls;Boston Celtics;Los Angeles Lakers;New York Knicks
Kataja|P|Missä kaupungissa Kataja pelaa koripalloa?|Joensuussa;Helsingissä;Rovaniemellä;Tampereella||V|Kataja voitti Suomen mestaruuden 2015. Minä vuonna se voitti seuraavan?|2017;2019;2012;2023
Kataja|S|Mitä Joensuun Kataja pelaa?|Koripalloa;Jääkiekkoa;Jalkapalloa;Pesäpalloa|basketball-ball;hockey;soccer-ball;baseball-bat|I|Mikä oli Katajan ensimmäinen pokaali vuonna 2002?|Suomen cup;Suomen mestaruus;Pohjoismaiden mestaruus;Euroopan cup
Kataja|S|Kataja on myös kasvi. Millainen?|Havupensas;Kukka;Sieni;Vesikasvi|pine-tree;flower-pot;mushroom;water-drop|V|Kuinka monta kertaa Kataja on voittanut Suomen cupin?|Neljä;Kaksi;Seitsemän;Ei kertaakaan
Brittifutis|S|Missä maassa pelataan Valioliigaa?|Englannissa;Espanjassa;Suomessa;Italiassa||V|Minä vuonna Englannin Valioliiga aloitti?|1992;1888;1975;2001
Brittifutis|P|Kuka saa koskea palloon kädellä?|Maalivahti;Kaikki pelaajat;Tuomari;Ei kukaan|goal-keeper;soccer-kick;whistle;soccer-ball|V|Kuka suomalainen oli Liverpoolin kapteeni 2000-luvun alussa?|Sami Hyypiä;Jari Litmanen;Teemu Pukki;Mikael Forssell
Brittifutis|S|Paljonko pisteitä joukkue saa voitosta?|Kolme;Yksi;Kymmenen;Sata||I|Mikä on maailman vanhin yhä pelattava jalkapalloturnaus?|Englannin FA Cup;Copa América;MM-kisat;Mestarien liiga
Brittifutis|P|Montako joukkuetta pelaa yhdessä ottelussa?|Kaksi;Kolme;Yksi;Neljä||V|Mikä joukkue voitti Valioliigan yllättäen keväällä 2016?|Leicester City;Norwich City;Aston Villa;Everton
Brittifutis|S|Minkä värinen kortti lähettää pelaajan pois kentältä?|Punainen;Keltainen;Vihreä;Sininen|#d33a2c;#f2c200;#2a9d3a;#2b5fd9|I|Millä lontoolaisella stadionilla pelataan FA Cupin finaali?|Wembley;Anfield;Old Trafford;Villa Park
Brittifutis|S|Mistä maasta Beckham, Rooney ja Kane ovat kotoisin?|Englannista;Ruotsista;Brasiliasta;Suomesta||V|Kuka on Valioliigan kaikkien aikojen paras maalintekijä?|Alan Shearer;Wayne Rooney;Harry Kane;Thierry Henry
Brittifutis|P|Millä jalkapalloa pelataan?|Jaloilla;Mailalla;Kepillä;Hanskoilla|running-shoe;hockey;tree-branch;boxing-glove|V|Kuka suomalainen teki hattutempun Norwichille Valioliigassa elokuussa 2019?|Teemu Pukki;Joel Pohjanpalo;Fredrik Jensen;Glen Kamara
MM-kisat|P|Mitä voittajajoukkue saa nostaa?|Kultaisen pokaalin;Ison kakun;Kruunun;Lipun|trophy;cake-slice;crown;checkered-flag|V|Mikä maa voitti miesten jalkapallon MM-kultaa vuonna 2026?|Espanja;Argentiina;Ranska;Brasilia
MM-kisat|S|Kuinka usein jalkapallon MM-kisat pelataan?|Joka neljäs vuosi;Joka vuosi;Joka toinen kuukausi;Kerran sadassa vuodessa||I|Missä maassa pelattiin ensimmäiset jalkapallon MM-kisat vuonna 1930?|Uruguayssa;Englannissa;Italiassa;Brasiliassa
MM-kisat|S|Mikä maa on voittanut eniten miesten MM-kultia?|Brasilia;Suomi;Ruotsi;Japani|brazil-flag;pine-tree;crown;cherry|V|Missä maassa pelattiin vuoden 2022 MM-kisat?|Qatarissa;Venäjällä;Etelä-Afrikassa;Saudi-Arabiassa
MM-kisat|P|Mitä potkaistaan MM-kisoissa?|Jalkapalloa;Koripalloa;Tennispalloa;Rantapalloa|soccer-ball;basketball-ball;tennis-ball;beach-ball|V|Kuka teki hattutempun vuoden 2022 MM-finaalissa ja hävisi silti?|Kylian Mbappé;Lionel Messi;Harry Kane;Neymar
MM-kisat|S|Mitä tuomari käyttää, kun hän pysäyttää pelin?|Pilliä;Rumpua;Kelloa;Trumpettia|whistle;drum;ringing-bell;trumpet|V|Montako joukkuetta pelasi vuoden 2026 MM-lopputurnauksessa?|48;32;24;64
MM-kisat|S|Mikä maa voitti MM-kullan 2022 Lionel Messin johdolla?|Argentiina;Ranska;Saksa;Englanti||I|Kuka brasilialainen voitti MM-kullan kolme kertaa pelaajana?|Pelé;Zico;Garrincha;Ronaldinho
MM-kisat|P|Mitä fanit tekevät, kun oma joukkue tekee maalin?|Hurraavat;Nukahtavat;Lähtevät kotiin;Siivoavat||V|Miten päättyi Saksan ja Brasilian välierä vuoden 2014 MM-kisoissa?|7–1 Saksalle;2–1 Brasilialle;3–3;1–0 Saksalle
Arsenal ja United|S|Minkä värinen on Manchester Unitedin kotipaita?|Punainen;Sininen;Vihreä;Keltainen|#d33a2c;#2b5fd9;#2a9d3a;#f2c200|V|Mikä on Arsenalin lempinimi?|The Gunners;The Red Devils;The Magpies;The Toffees
Arsenal ja United|P|Mikä Arsenalin logossa on?|Tykki;Leijona;Kala;Puu|cannon;lion;double-fish;pine-tree|I|Kuka valmensi Manchester Unitedia vuosina 1986–2013?|Sir Alex Ferguson;Matt Busby;José Mourinho;Arsène Wenger
Arsenal ja United|S|Missä kaupungissa Manchester United pelaa?|Manchesterissa;Lontoossa;Liverpoolissa;Pariisissa||V|Mikä on Arsenalin kotistadion vuodesta 2006?|Emirates Stadium;Highbury;Stamford Bridge;White Hart Lane
Arsenal ja United|S|Missä kaupungissa Arsenal pelaa?|Lontoossa;Manchesterissa;Madridissa;Helsingissä||V|Minkä kauden Arsenal pelasi Valioliigassa häviämättä yhtään ottelua?|2003–04;1998–99;2010–11;1992–93
Arsenal ja United|S|Montako pelaajaa joukkueella on kentällä jalkapallossa?|Yksitoista;Viisi;Kaksi;Sata||V|Mikä on Old Traffordin lempinimi?|Unelmien teatteri;Pyhä maa;Punainen linna;Tykkimäki
Arsenal ja United|P|Mitä jalkapalloilija laittaa jalkaansa?|Nappikset;Luistimet;Sukset;Uimaräpylät|running-shoe;ice-skate;skis;swimfins|I|Kuka valmensi Arsenalia 22 vuotta, 1996–2018?|Arsène Wenger;George Graham;Mikel Arteta;Unai Emery
Arsenal ja United|S|Mitkä värit ovat Arsenalin kotipaidassa?|Punainen ja valkoinen;Sininen ja keltainen;Musta ja vihreä;Oranssi ja musta||V|Kuka on Manchester Unitedin kaikkien aikojen paras maalintekijä?|Wayne Rooney;Bobby Charlton;Cristiano Ronaldo;Ryan Giggs
Arsenal ja United|P|Mitä maalivahti yrittää tehdä?|Torjua pallon;Syödä pallon;Piilottaa pallon;Potkaista tuomaria||V|Kuka on Arsenalin kaikkien aikojen paras maalintekijä?|Thierry Henry;Ian Wright;Dennis Bergkamp;Robin van Persie
Biologia|P|Mikä eläin munii munia?|Kana;Lehmä;Koira;Kissa|chicken;cow;sitting-dog;cat|V|Mikä on ihmisen suurin elin?|Iho;Maksa;Aivot;Keuhkot
Biologia|S|Mitä kasvit tarvitsevat auringonvalon lisäksi kasvaakseen?|Vettä;Mehua;Maitoa;Limsaa|water-drop;square-bottle;milk-carton;soda-can|I|Mitä kasvit vapauttavat ilmaan yhteyttäessään?|Happea;Typpeä;Hiilidioksidia;Metaania
Biologia|S|Montako jalkaa hämähäkillä on?|Kahdeksan;Kuusi;Neljä;Kymmenen|spider-alt;ant;cat;caterpillar|V|Mitä solun osaa kutsutaan solun voimalaitokseksi?|Mitokondriota;Tumaa;Ribosomia;Solukalvoa
Biologia|S|Mikä on maailman suurin eläin?|Sinivalas;Norsu;Jääkarhu;Valkohai|sperm-whale;elephant;polar-bear;shark-jaws|V|Minkä muotoinen DNA-molekyyli on?|Kaksoiskierre;Tasainen levy;Pallo;Kuutio
Biologia|P|Mistä perhonen kehittyy?|Toukasta;Kivestä;Lehdestä;Sammakosta|caterpillar;stone-pile;oak-leaf;frog|I|Kuka julkaisi evoluutioteorian kirjassa Lajien synty vuonna 1859?|Charles Darwin;Isaac Newton;Carl von Linné;Louis Pasteur
Biologia|S|Mikä sammakko on ennen kuin siitä tulee sammakko?|Nuijapää;Kala;Lintu;Etana|tadpole;double-fish;owl;snail|V|Montako kromosomia ihmisen solussa on tavallisesti?|46;23;48;64
Biologia|P|Mikä eläin nukkuu talviunta?|Karhu;Orava;Hirvi;Jänis|bear-face;squirrel;deer;rabbit|V|Mikä veriryhmä on Suomessa yleisin?|A;O;B;AB
TV-sarjat|P|Mikä ohjelma tulee lapsille Ylellä joka päivä?|Pikku Kakkonen;Uutiset;Sää;Urheiluruutu||V|Mikä on Suomen pisimpään jatkunut arkipäivisin näytettävä draamasarja?|Salatut elämät;Kotikatu;Uusi päivä;Hovimäki
TV-sarjat|S|Kuka asuu Muumilaaksossa?|Muumipeikko;Peppi Pitkätossu;Nalle Puh;Tuuri||I|Mikä sarja kertoi teksasilaisesta Ewingin öljysuvusta?|Dallas;Dynastia;Falcon Crest;Kauniit ja rohkeat
TV-sarjat|S|Missä kaupungissa Simpsonit asuvat?|Springfieldissä;Lontoossa;Pariisissa;Rovaniemellä||V|Mikä on Frendien kahvilan nimi?|Central Perk;Monk's Café;MacLaren's;Luke's
TV-sarjat|P|Kuka on Muumipeikon paras ystävä?|Nuuskamuikkunen;Hemuli;Mörkö;Haisuli||V|Missä kaupungissa The Office -sarjan paperifirma toimii?|Scrantonissa;Chicagossa;Bostonissa;Seattlessa
TV-sarjat|S|Missä Paavo Pesusieni asuu?|Ananaksessa meren pohjalla;Puun latvassa;Linnassa;Avaruusasemalla|pineapple;treehouse;castle;spaceship|V|Mikä on Breaking Badin Walter Whiten ammatti sarjan alussa?|Kemian opettaja;Lääkäri;Poliisi;Kirjanpitäjä
TV-sarjat|P|Kuka on keltainen ja asuu meren pohjalla?|Paavo Pesusieni;Nalle Puh;Muumipeikko;Tuuri||I|Kuka juonsi Speden Spelejä?|Spede Pasanen;Vesa-Matti Loiri;Simo Salminen;Pirkka-Pekka Petelius
TV-sarjat|S|Kenen alla maa jäätyy Muumi-tarinoissa?|Mörön;Hemulin;Nuuskamuikkusen;Muumimamman||V|Mikä sarja sijoittuu Westerosin maailmaan?|Game of Thrones;Viikingit;The Crown;The Witcher
Lääkkeet|P|Mistä lääkkeitä ostetaan?|Apteekista;Leipomosta;Kenkäkaupasta;Kirjastosta|medicine-pills;croissant;boots;book-pile|V|Mihin parasetamolia tavallisesti käytetään?|Kipuun ja kuumeeseen;Unettomuuteen;Allergiaan;Ummetukseen
Lääkkeet|S|Mitä laitetaan pienen haavan päälle?|Laastari;Kermavaahto;Voi;Paperi||V|Kuka löysi penisilliinin vuonna 1928?|Alexander Fleming;Louis Pasteur;Robert Koch;Marie Curie
Lääkkeet|S|Kenen luvalla lapsi saa ottaa lääkettä?|Aikuisen;Kaverin;Kenenkään ei tarvitse kysyä;Lemmikin||I|Minkä puun kuoresta saatiin aikanaan aspiriinin esiaste?|Pajun;Koivun;Männyn;Tammen
Lääkkeet|P|Mihin vanhat lääkkeet viedään?|Apteekkiin;Roskikseen;Vessanpönttöön;Metsään||V|Mikä on apteekissa työskentelevän farmasian maisterin ammattinimike?|Proviisori;Farmaseutti;Laborantti;Lääkintöneuvos
Lääkkeet|S|Mitä rokote tekee?|Auttaa kehoa suojautumaan taudeilta;Kasvattaa hiuksia;Parantaa näön;Tekee nopeaksi||I|Kuka kehitti ensimmäisen rokotteen isorokkoa vastaan?|Edward Jenner;Louis Pasteur;Alexander Fleming;Joseph Lister
Lääkkeet|P|Kuka tutkii sairaan lapsen?|Lääkäri;Leipuri;Palomies;Postinkantaja|stethoscope;croissant;fire-extinguisher;envelope|V|Mitä tarkoittaa rinnakkaislääke?|Samaa ainetta sisältävä, usein halvempi lääke;Kahden lääkkeen yhdistelmä;Luontaistuote;Lääke, joka otetaan toisen kanssa
Lääkkeet|S|Miksi lääkkeet pidetään korkealla tai lukkojen takana?|Etteivät pienet lapset saa niitä;Koska ne pelkäävät pimeää;Etteivät ne sula;Koska ne ovat painavia||V|Mistä kasvista sydänlääke digitalis on alun perin peräisin?|Sormustinkukasta;Unikosta;Kamomillasta;Nokkosesta
Lääkkeet|P|Mitä tarkoittaa, kun on kuumetta?|Keho on tavallista lämpimämpi;Varpaat ovat kylmät;On kova nälkä;On tosi iloinen|medical-thermometer;snowflake-1;full-pizza;sun|I|Mikä suomalainen lääkeyhtiö perustettiin vuonna 1917?|Orion;Nokia;Fazer;Valio
Pokémon|P|Minkä värinen Pikachu on?|Keltainen;Sininen;Punainen;Vihreä|#f2c200;#2b5fd9;#d33a2c;#2a9d3a|V|Minä vuonna ensimmäiset Pokémon-pelit julkaistiin Japanissa?|1996;1989;2001;2006
Pokémon|S|Mikä on Pikachun tyyppi?|Sähkö;Tuli;Vesi;Ruoho|lightning-arc;flame;water-drop;grass|V|Montako Pokémonia oli ensimmäisissä Pokémon-peleissä?|151;100;251;99
Pokémon|S|Mikä Pokémon Charmanderista tulee, kun se kehittyy ensimmäisen kerran?|Charmeleon;Charizard;Squirtle;Bulbasaur||I|Mistä sanoista nimi Pokémon tulee?|Pocket Monsters;Poke Mountain;Pocket Money;Power Monsters
Pokémon|P|Minkä värinen on tavallinen Poképallo?|Punainen ja valkoinen;Sininen ja keltainen;Musta ja vihreä;Oranssi ja harmaa||V|Mikä peli sai ihmiset etsimään Pokémoneja kaduilta kesällä 2016?|Pokémon GO;Pokémon Sun;Minecraft;Angry Birds
Pokémon|S|Mikä iso Pokémon nukkuu paljon ja tukkii tien?|Snorlax;Pikachu;Psyduck;Jigglypuff||V|Mitä Jigglypuffin laulu tekee kuulijoille?|Nukuttaa heidät;Tekee heistä vihaisia;Saa heidät lentämään;Muuttaa heidän värinsä
Pokémon|S|Kuka piirrossarjan poika haluaa Pokémon-mestariksi Pikachun kanssa?|Ash;Brock;Misty;Gary||V|Mihin Magikarp kehittyy?|Gyaradosiksi;Goldeeniksi;Seakingiksi;Laprasiksi
Pokémon|P|Mikä näistä on Pokémon?|Pikachu;Muumipeikko;Tuuri;Vainu||V|Moneenko eri Pokémoniin Eevee voi kehittyä?|Kahdeksaan;Kolmeen;Viiteen;Yhteentoista
Pokémon|S|Mitä kouluttaja heittää, kun hän nappaa Pokémonin?|Poképallon;Verkon;Kepin;Sukan||I|Mikä Pokémon on Pokédexissä numero 1?|Bulbasaur;Pikachu;Mew;Charmander
Joensuu|S|Mikä joki virtaa Joensuun keskustan läpi?|Pielisjoki;Vantaanjoki;Kemijoki;Aurajoki|river;mountains;sun;castle|V|Minä vuonna Joensuu perustettiin?|1848;1917;1721;1903
Joensuu|P|Mikä leivonnainen on tuttu Karjalasta?|Karjalanpiirakka;Pizza;Croissant;Munkki|pie-slice;full-pizza;croissant;donut|I|Kuka arkkitehti suunnitteli Joensuun kaupungintalon?|Eliel Saarinen;Alvar Aalto;Lars Sonck;Aarno Ruusuvuori
Joensuu|S|Mikä kansallispuisto lähellä Joensuuta on kuuluisa vaaroistaan?|Koli;Nuuksio;Pallas;Linnansaari|mountaintop;pine-tree;snowflake-1;sailboat|V|Mikä rockfestivaali järjestetään Joensuussa joka kesä?|Ilosaarirock;Ruisrock;Provinssi;Tuska
Joensuu|S|Missä maakunnassa Joensuu on?|Pohjois-Karjalassa;Lapissa;Uudellamaalla;Ahvenanmaalla||I|Millä nimellä Joensuu on kutsunut itseään metsäalan ansiosta?|Euroopan metsäpääkaupunki;Suomen Pariisi;Idän helmi;Puupää
Joensuu|P|Mikä on Joensuun koripallojoukkue?|Kataja;Leijonat;Huuhkajat;Susijengi||V|Mikä yliopisto on Joensuussa?|Itä-Suomen yliopisto;Karjalan yliopisto;Savon yliopisto;Saimaan yliopisto
Joensuu|S|Mikä on Joensuun puutarha, jossa kasvaa trooppisia kasveja?|Botania;Särkänniemi;Korkeasaari;Linnanmäki|greenhouse;castle;elephant;carousel|V|Montako asukasta Joensuussa on suunnilleen?|78 000;35 000;150 000;250 000
Rakentaminen|P|Millä naula lyödään seinään?|Vasaralla;Lusikalla;Saksilla;Kammalla|claw-hammer;spoon;scissors;comb|V|Mitä betoniin tarvitaan sementin ja veden lisäksi?|Kiviainesta, kuten hiekkaa ja soraa;Savea ja olkea;Kalkkia ja suolaa;Muovirouhetta
Rakentaminen|S|Millä tarkistetaan, onko hylly suorassa?|Vesivaa'alla;Kompassilla;Kellolla;Lämpömittarilla||V|Mitä juhlitaan harjannostajaisissa?|Kattorakenteiden valmistumista;Avainten luovutusta;Rakennusluvan saamista;Remontin loppumista
Rakentaminen|P|Mitä rakentaja pitää päässään työmaalla?|Kypärää;Pipoa;Kruunua;Kukkaseppelettä|mining-helmet;winter-gloves;crown;flower-hat|V|Mitä tarkoittaa sokkeli?|Talon perustuksen näkyvää alaosaa;Katon reunalistaa;Ikkunan alalautaa;Saunan kiuasta
Rakentaminen|S|Mistä hirsitalo rakennetaan?|Puusta;Tiilistä;Lasista;Jäästä|wood-cabin;brick-wall;cracked-glass;snowflake-1|I|Mitä U-arvo kertoo rakennusosasta?|Kuinka hyvin se päästää lämpöä läpi;Kuinka paljon se kantaa;Kuinka hyvin se eristää ääntä;Kuinka kosteaa siinä on
Rakentaminen|S|Kuka piirtää talon piirustukset?|Arkkitehti;Kokki;Lentäjä;Kampaaja||V|Mikä on vaakasuora kantava rakenneosa nimeltään?|Palkki;Pilari;Sokkeli;Räystäs
Rakentaminen|S|Mistä tiili tehdään?|Poltetusta savesta;Muovista;Paperista;Lasista|clay-brick;soda-bottle;notebook;wine-glass|I|Paljonko kuutiometri vettä painaa?|1000 kg;100 kg;500 kg;10 000 kg
Rakentaminen|P|Millä ruuvi kierretään kiinni?|Ruuvimeisselillä;Haarukalla;Hammasharjalla;Kammalla|screwdriver;knife-fork;toothbrush;comb|V|Minkä muotoinen on Torx-ruuvin kanta?|Tähden;Ristin;Suoran viivan;Kuusikulmion
Terveys|P|Montako kertaa päivässä hampaat pestään?|Kaksi;Kymmenen;Ei kertaakaan;Kerran viikossa||V|Mikä on aikuisen tavallinen leposyke?|60–100 lyöntiä minuutissa;20–40 lyöntiä;120–160 lyöntiä;200–220 lyöntiä
Terveys|S|Kuinka kauan kädet kannattaa pestä saippualla?|Noin puoli minuuttia;Sekunnin;Puoli tuntia;Ei tarvitse pestä||V|Mikä vitamiini muodostuu iholla auringonvalossa?|D-vitamiini;C-vitamiini;A-vitamiini;K-vitamiini
Terveys|P|Mikä näistä on terveellinen välipala?|Omena;Tikkari;Limsa;Ranskalaiset|shiny-apple;spiral-lollipop;soda-can;french-fries|I|Mikä on aikuisen hyvä verenpaine?|120/80;180/120;90/40;200/100
Terveys|S|Montako tuntia kouluikäisen lapsen kannattaa nukkua yössä?|9–11 tuntia;4–5 tuntia;15–16 tuntia;2 tuntia||V|Paljonko kasviksia, hedelmiä ja marjoja suositellaan syötäväksi päivässä?|Vähintään puoli kiloa;100 grammaa;3 kiloa;Yksi omena
Terveys|P|Mikä on paras janojuoma?|Vesi;Limsa;Kahvi;Mehu|water-bottle;soda-can;coffee-cup;fruit-bowl|V|Montako litraa verta aikuisessa on suunnilleen?|Viisi;Kaksi;Kymmenen;Viisitoista
Terveys|S|Mikä elin pumppaa verta ympäri kehoa?|Sydän;Maha;Keuhkot;Aivot|heart-organ;stomach;lungs;brain|I|Mitä BMI kertoo?|Painon suhteessa pituuteen;Verensokerin;Kolesterolin;Sykkeen
Terveys|P|Mitä pyöräilijällä pitää olla päässä?|Kypärä;Kruunu;Kukkaseppele;Ei mitään|full-motorcycle-helmet;crown;flower-hat;sunglasses|V|Mikä on ihmisen tavallinen ruumiinlämpö?|Noin 37 astetta;Noin 34 astetta;Noin 40 astetta;Noin 30 astetta
Työkoneet|P|Mikä työkone kaivaa ison kuopan?|Kaivinkone;Jäätelöauto;Polkupyörä;Lentokone||V|Missä kunnassa Ponssen metsäkoneet valmistetaan?|Vieremällä;Äänekoskella;Nokialla;Kemissä
Työkoneet|S|Mikä kone nostaa raskaita tavaroita korkealle työmaalla?|Nosturi;Traktori;Mopo;Tiejyrä|crane;farm-tractor;scooter;steamroller|I|Missä Valtra-traktorit valmistetaan?|Suolahdessa;Vieremällä;Tampereella;Salossa
Työkoneet|S|Mikä työkone litistää uuden asfaltin tasaiseksi?|Tiejyrä;Trukki;Nosturi;Traktori|steamroller;forklift;crane;farm-tractor|V|Mikä metsäkone kaataa ja karsii puut?|Harvesteri;Kuormatraktori;Pyöräkuormaaja;Tiehöylä
Työkoneet|S|Mikä kone nostaa tavaralavoja varastossa?|Trukki;Puskutraktori;Lumilinko;Kippiauto|forklift;bulldozer;snowflake-1;truck|V|Mitä kuormatraktori tekee metsässä?|Kuljettaa puut tienvarteen;Kaataa puita;Istuttaa taimia;Tasoittaa tietä
Työkoneet|P|Mikä auto aurää lunta pois tieltä?|Aura-auto;Jäätelöauto;Taksi;Poliisiauto||I|Mikä työkone tasoittaa soratietä?|Tiehöylä;Kaivinkone;Trukki;Harvesteri
Työkoneet|S|Missä autossa on iso pyörivä rumpu?|Betoniautossa;Paloautossa;Taksissa;Poliisiautossa||V|Minkä yhtiön työkoneet tunnetaan keltaisesta väristä ja CAT-logosta?|Caterpillar;Volvo;Ponsse;Komatsu
Työkoneet|P|Mitä traktori vetää perässään?|Peräkärryä;Junaa;Lentokonetta;Laivaa|hand-truck;steam-locomotive;helicopter;sailboat|V|Kuka perusti Ponssen vuonna 1970?|Einari Vidgrén;Antti Herlin;Pekka Herlin;Jorma Ollila
Tuuri|P|Minkä värinen on Tuuri?|Sininen;Punainen;Vihreä;Keltainen|#2b5fd9;#d33a2c;#2a9d3a;#f2c200|V|Missä maassa Tuuri-sarja on tehty?|Australiassa;Kanadassa;Englannissa;Uudessa-Seelannissa
Tuuri|P|Mikä eläin Tuuri on?|Koira;Kissa;Kettu;Karhu|sitting-dog;cat;fox;bear-face|V|Mikä on Tuurin isän Rontin ammatti?|Arkeologi;Lentäjä;Lääkäri;Kokki
Tuuri|S|Mikä on Tuurin pikkusiskon nimi?|Pommo;Rauha;Kaja;Pikku Myy||V|Missä kaupungissa Tuurin perhe asuu?|Brisbanessa;Sydneyssä;Melbournessa;Perthissä
Tuuri|S|Minkä värinen on Tuurin pikkusisko Pommo?|Punertava;Sininen;Valkoinen;Musta|#d9683a;#2b5fd9;#f4f1ea;#222222|V|Mikä on Tuurin äidin nimi?|Rauha;Pommo;Kaja;Hilla
Tuuri|P|Kuka on Tuurin isä?|Rontti;Riku;Vainu;Ash||I|Mikä koirarotu Tuurin perhe on?|Australiankarjakoira;Kultainennoutaja;Saksanpaimenkoira;Villakoira
Tuuri|S|Missä Tuurin äiti Rauha on töissä?|Lentokentällä;Sairaalassa;Kaupassa;Koulussa||V|Millä nimellä Tuuri tunnetaan englanniksi?|Bluey;Blue Dog;Lucky;Peppa
Tuuri|P|Mitä Tuuri tykkää tehdä eniten?|Leikkiä;Siivota;Tehdä läksyjä;Nukkua|balloons;broom;notebook;night-sleep|V|Minkä ikäinen Tuuri on sarjan alussa?|Kuusivuotias;Kaksivuotias;Kymmenvuotias;Neljätoistavuotias
Ryhmä Hau|P|Kuka johtaa Ryhmä Haun pentuja?|Riku;Rontti;Ash;Nuuskamuikkunen||V|Mikä on Ryhmä Haun englanninkielinen nimi?|Paw Patrol;Dog Squad;Puppy Police;Rescue Paws
Ryhmä Hau|P|Mikä pentu on poliisi?|Vainu;Samppa;Kaja;Toma|police-car;fire-extinguisher;helicopter;speed-boat|V|Minkä rotuinen poliisipentu Vainu on?|Saksanpaimenkoira;Dalmatiankoira;Bulldoggi;Labradorinnoutaja
Ryhmä Hau|P|Mikä pentu sammuttaa tulipalot?|Samppa;Vainu;Rolle;Halti|fire-extinguisher;police-car;bulldozer;snowflake-1|I|Minkä rotuinen palopentu Samppa on?|Dalmatiankoira;Mopsi;Husky;Saksanpaimenkoira
Ryhmä Hau|S|Mikä pentu lentää helikopterilla?|Kaja;Toma;Rolle;Rekku|helicopter;speed-boat;bulldozer;recycle|V|Missä maassa Ryhmä Hau on tehty?|Kanadassa;Yhdysvalloissa;Japanissa;Ruotsissa
Ryhmä Hau|S|Mikä pentu on rakentaja ja ajaa kaivuria?|Rolle;Kaja;Samppa;Vainu|bulldozer;helicopter;fire-extinguisher;police-car|V|Minkä rotuinen rakentajapentu Rolle on?|Englanninbulldoggi;Husky;Chihuahua;Villakoira
Ryhmä Hau|P|Mikä pentu pelastaa vedestä?|Toma;Halti;Vainu;Kaja|speed-boat;snowflake-1;police-car;helicopter|I|Minkä rotuinen lumipentu Halti on?|Siperianhusky;Dalmatiankoira;Mopsi;Labradorinnoutaja
Ryhmä Hau|S|Mikä pentu kierrättää ja korjaa tavaroita?|Rekku;Rolle;Toma;Samppa|recycle;bulldozer;speed-boat;fire-extinguisher|V|Mikä on viidakkopentu Valppaan erikoistaito?|Tosi tarkka kuulo;Lentäminen;Tulen sammuttaminen;Sukeltaminen
Ryhmä Hau|S|Montako pentua oli Ryhmä Haussa aivan alussa?|Kuusi;Kaksi;Kymmenen;Sata||V|Minkä yhtiön leluista ja sarjasta Ryhmä Hau on lähtöisin?|Spin Master;Hasbro;Mattel;Lego
Urheilu|P|Missä lajissa käytetään suksia?|Hiihdossa;Uinnissa;Jalkapallossa;Tenniksessä|skier;swimfins;soccer-ball;tennis-racket|V|Montako olympiakultaa Paavo Nurmi voitti?|Yhdeksän;Viisi;Kaksitoista;Kolme
Urheilu|S|Montako rengasta on olympialipussa?|Viisi;Kolme;Neljä;Seitsemän||V|Kuka suomalainen voitti Formula 1:n maailmanmestaruuden vuonna 2007?|Kimi Räikkönen;Mika Häkkinen;Keke Rosberg;Valtteri Bottas
Urheilu|P|Millä jääkiekkoa pelataan?|Mailalla ja kiekolla;Pallolla ja käsillä;Haavilla;Lusikalla|hockey;basketball-ball;bug-net;spoon|I|Minä vuonna Suomi voitti ensimmäisen jääkiekon maailmanmestaruutensa?|1995;1988;2011;1974
Urheilu|S|Mikä on Suomen kansallispeli?|Pesäpallo;Kriketti;Golf;Rugby|baseball-bat;cricket-bat;golf-flag;american-football-ball|V|Kuka kehitti pesäpallon?|Lauri "Tahko" Pihkala;Paavo Nurmi;Hannes Kolehmainen;Urho Kekkonen
Urheilu|P|Missä lajissa hypätään isosta mäestä?|Mäkihypyssä;Uinnissa;Golfissa;Shakissa||V|Kuinka pitkä on maraton?|42,195 km;40 km;50 km;21,1 km
Urheilu|S|Mitä uimarit pitävät silmillä?|Uimalaseja;Aurinkolaseja;Sukelluskypärää;Silmälappua||V|Missä kaupungissa pidettiin vuoden 1952 kesäolympialaiset?|Helsingissä;Tukholmassa;Oslossa;Lontoossa
Urheilu|P|Mitä juoksukilpailun voittaja saa?|Kultamitalin;Pipon;Kakun;Sukat|medal;winter-gloves;cake-slice;socks|I|Kuka suomalainen voitti keihäänheiton olympiakultaa vuonna 1984?|Arto Härkönen;Seppo Räty;Tero Pitkämäki;Aki Parviainen
Koripallo|P|Minkä värinen koripallo yleensä on?|Oranssi;Sininen;Vihreä;Valkoinen|#e8772e;#2b5fd9;#2a9d3a;#f4f1ea|I|Kuka keksi koripallon vuonna 1891?|James Naismith;Michael Jordan;Walter Camp;Phil Jackson
Koripallo|S|Montako pistettä saa vapaaheitosta?|Yhden;Kolme;Kymmenen;Viisi||V|Montako pistettä saa kaaren takaa heitetystä korista?|3;2;4;1
Koripallo|P|Mitä koripallossa heitetään koriin?|Palloa;Kiveä;Lumipalloa;Kenkää|basketball-ball;stone-pile;snowflake-1;boots|V|Ensimmäisinä koripallon koreina käytettiin ____.|persikkakoreja;ämpäreitä;kalaverkkoja;hattuja
Joensuu|S|Mikä Joensuu on?|Kaupunki;Saari;Vuori;Kylpylä||I|Kuka keisari päätti Joensuun perustamisesta vuonna 1848?|Nikolai I;Aleksanteri II;Pietari Suuri;Katariina II
Joensuu|S|Mitä Ilosaarirockissa kuunnellaan?|Musiikkia;Lintujen laulua;Uutisia;Iltasatuja||V|Minä vuonna Ilosaarirock järjestettiin ensimmäisen kerran?|1971;1985;1964;1999
Joensuu|P|Mitkä eläimet uivat joessa?|Kalat;Lehmät;Kissat;Oravat|double-fish;cow;cat;squirrel|V|Mihin järveen Pielisjoki laskee Joensuussa?|Pyhäselkään;Päijänteeseen;Näsijärveen;Oulujärveen
Brittifutis|S|Minkä värisen kortin pelaaja saa varoitukseksi?|Keltaisen;Vihreän;Sinisen;Valkoisen|#f2c200;#2a9d3a;#2b5fd9;#f4f1ea|V|Montako joukkuetta pelaa Englannin Valioliigassa?|20;18;16;24
Brittifutis|P|Mitä fanit laulavat katsomossa?|Kannustuslauluja;Tuutulauluja;Joululauluja;Ei mitään||V|Mikä on Liverpoolin kannattajien kuuluisa laulu?|You'll Never Walk Alone;Glory Glory;Blue Moon;Sweet Caroline
Brittifutis|S|Mitä maalivahdilla on käsissään?|Maalivahdin hanskat;Kukkaruukut;Pannukakut;Ei mitään||I|Kuka suomalainen maalivahti pelasi Boltonissa yli kymmenen vuotta?|Jussi Jääskeläinen;Antti Niemi;Lukas Hradecky;Niki Mäenpää
Brittifutis|S|Mikä eläin on Leicester Cityn logossa?|Kettu;Leijona;Pöllö;Kissa|fox;lion;owl;cat|V|Vedonlyöjät antoivat Leicesterin mestaruudelle ennen kautta 2015–16 kertoimen 1:____.|5000;100;750;50
MM-kisat|P|Kuka jalkapallossa saa koskea palloon kädellä?|Vain maalivahti;Kaikki pelaajat;Vain kapteeni;Ei kukaan||V|Mikä maa isännöi vuoden 2018 MM-kisoja?|Venäjä;Saksa;Brasilia;Qatar
MM-kisat|S|Mitä pelaajat vaihtavat usein keskenään ottelun jälkeen?|Paitoja;Kenkiä;Hattuja;Puhelimia||V|Kuka teki Espanjan voittomaalin vuoden 2026 MM-finaalissa?|Ferran Torres;Lamine Yamal;Álvaro Morata;Pedri
MM-kisat|P|Missä jalkapallo-ottelu pelataan?|Kentällä;Kylpyammeessa;Puussa;Jääkaapissa||V|Mikä maa voitti MM-kultaa Etelä-Afrikassa vuonna 2010?|Espanja;Alankomaat;Saksa;Brasilia
MM-kisat|S|Montako maalivahtia kentällä on ottelun aikana yhteensä?|Kaksi;Yksi;Neljä;Yksitoista||V|Missä maissa vuoden 2030 MM-kisat pelataan pääosin?|Espanjassa, Portugalissa ja Marokossa;Englannissa ja Irlannissa;Saudi-Arabiassa;Australiassa ja Uudessa-Seelannissa
MM-kisat|S|Minkä värinen jalkapallon MM-pokaali on?|Kullanvärinen;Sininen;Vihreä;Punainen|#e0b23a;#2b5fd9;#2a9d3a;#d33a2c|I|Kun MM-pokaali varastettiin Lontoossa vuonna 1966, kuka sen löysi?|Koira;Siivooja;Pikkupoika;Taksikuski
Arsenal ja United|S|Manchester Unitedia kutsutaan Punaisiksi paholaisiksi. Minkä värinen sen paita siis on?|Punainen;Sininen;Raidallinen;Musta|#d33a2c;#2b5fd9;#f4f1ea;#222222|I|Ketä vastaan Manchester United käänsi Mestarien liigan finaalin 1999 aivan lopussa?|Bayern Münchenia;Real Madridia;Juventusta;AC Milania
Arsenal ja United|S|Kuka joukkueessa yrittää tehdä eniten maaleja?|Hyökkääjä;Maalivahti;Valmentaja;Huoltaja||I|Mikä oli Arsenalin kotistadion ennen Emiratesia?|Highbury;Wembley;Anfield;Goodison Park
Arsenal ja United|P|Millä joukkue matkustaa nopeimmin kaukaiseen otteluun?|Lentokoneella;Polkupyörällä;Hevosella;Kävellen||V|Kuka lentopelkoinen hollantilainen oli Arsenalin tähti 1995–2006?|Dennis Bergkamp;Robin van Persie;Marc Overmars;Ruud van Nistelrooy
Arsenal ja United|S|Mistä maasta Cristiano Ronaldo on kotoisin?|Portugalista;Suomesta;Japanista;Kanadasta||V|Kuka pelasi Manchester Unitedissa 2003–2009 ja palasi sinne 2021?|Cristiano Ronaldo;Nani;Luís Figo;Bruno Fernandes
Arsenal ja United|P|Kuka saa pelata jalkapalloa?|Kaikki, jotka haluavat;Vain aikuiset;Vain pojat;Vain tytöt||I|Arsenalin perustivat vuonna 1886 Woolwichin ____ työntekijät.|asetehtaan;olutpanimon;rautatieaseman;kalasataman
Arsenal ja United|S|Kuka päättää, kuka pelaa joukkueessa?|Valmentaja;Kokki;Lentäjä;Postinkantaja||V|Manchester Unitedin perustivat vuonna 1878 ____ työntekijät nimellä Newton Heath.|rautatieyhtiön;hiilikaivoksen;kutomon;panimon
Biologia|P|Missä ihmisellä on luita?|Koko kehossa;Vain sormissa;Vain päässä;Ei missään||V|Mikä on ihmisen pisin luu?|Reisiluu;Sääriluu;Olkaluu;Värttinäluu
Biologia|S|Montako lonkeroa mustekalalla on?|Kahdeksan;Neljä;Kaksi;Kaksitoista||V|Montako sydäntä mustekalalla on?|Kolme;Yksi;Kaksi;Kahdeksan
Biologia|P|Minkä värinen flamingo on?|Vaaleanpunainen;Sininen;Vihreä;Musta|#f49ac1;#2b5fd9;#2a9d3a;#222222|V|Flamingot ovat vaaleanpunaisia, koska ne syövät ____.|äyriäisiä;mansikoita;ruusunlehtiä;lohta
TV-sarjat|P|Millä laitteella tv-sarjoja katsotaan?|Televisiolla;Leivänpaahtimella;Imurilla;Uunilla||V|Mikä sarja kertoo kuudesta ystävästä New Yorkissa?|Frendit;Seinfeld;Sinkkuelämää;Kuin kaksi marjaa
TV-sarjat|S|Mitä tv-sarjan jakso tarkoittaa?|Yhtä osaa sarjasta;Mainoskatkoa;Kaukosäädintä;Elokuvateatteria||I|Minä vuonna Salatut elämät alkoi?|1999;1989;2005;1995
TV-sarjat|S|Kuka on Paavo Pesusienen paras ystävä?|Patrik Tähti;Muumipeikko;Pikachu;Riku||V|Mikä eteläkorealainen sarja nousi maailmanhitiksi vuonna 2021?|Squid Game;Kingdom;Dark;Ihmemies MacGyver
TV-sarjat|P|Mikä huonekalu on olohuoneessa usein television edessä?|Sohva;Uuni;Pesukone;Jääkaappi||V|Minkä värinen on Frendien Central Perk -kahvilan kuuluisa sohva?|Oranssi;Punainen;Vihreä;Sininen
Lääkkeet|P|Mitä sairas tarvitsee eniten?|Lepoa;Karkkia;Pelaamista;Juoksemista||V|Mikä vaikuttava aine on Buranassa?|Ibuprofeeni;Parasetamoli;Asetyylisalisyylihappo;Kodeiini
Lääkkeet|S|Mikä sana tarkoittaa sokeritautia?|Diabetes;Flunssa;Nuha;Hikka||I|Minä vuonna insuliini löydettiin?|1921;1885;1952;1903
Lääkkeet|S|Miksi kipeä kohta voi tuntua paremmalta, kun aikuinen puhaltaa siihen?|Koska lohdutus auttaa;Koska tuuli parantaa;Koska kipu lentää pois;Koska iho jäätyy||V|Mitä tarkoittaa lumevaikutus?|Odotuksista johtuvaa hoidon vaikutusta;Lääkkeen sivuvaikutusta;Talvella heikkenevää tehoa;Yliannostusta
Lääkkeet|S|Kuka neuvoo lääkkeissä apteekissa?|Farmaseutti;Poliisi;Kokki;Bussikuski||V|Mikä virasto valvoo lääkkeitä Suomessa?|Fimea;Kela;Ruokavirasto;Tulli
Lääkkeet|P|Mitä pienelle haavalle kannattaa tehdä ensin?|Pestä se;Peittää se mullalla;Maalata se;Unohtaa se||I|Muinaiset egyptiläiset hoitivat haavoja ____, koska se estää bakteerien kasvua.|hunajalla;oluella;hiekalla;maidolla
Lääkkeet|S|Mitä tutkija katsoo mikroskoopilla?|Tosi pieniä asioita;Tähtiä;Televisiota;Lintuja||V|Fleming löysi penisilliinin, kun hän palasi lomalta ja huomasi bakteerimaljalla ____.|hometta;jäätä;kristalleja;hiekkaa
Pokémon|S|Mikä Pokémon on kissa, jolla on kolikko otsassa?|Meowth;Pikachu;Psyduck;Bulbasaur||V|Mikä Pokémon on numero 150 ensimmäisessä sukupolvessa?|Mewtwo;Mew;Dragonite;Snorlax
Pokémon|P|Mikä näistä on vesityypin Pokémon?|Squirtle;Charmander;Pikachu;Bulbasaur||V|Mikä yritys kehitti alkuperäiset Pokémon-pelit?|Game Freak;Sega;Capcom;Konami
Pokémon|S|Mikä on Ashin ensimmäinen Pokémon piirrossarjassa?|Pikachu;Charmander;Squirtle;Snorlax||V|Mikä on Ashin kotikaupunki Pokémon-sarjassa?|Pallet Town;Viridian City;Cerulean City;Pewter City
Pokémon|S|Mikä Pokémon näyttää pieneltä tuliliskolta?|Charmander;Squirtle;Pikachu;Jigglypuff||V|Pokémonin keksijä Satoshi Tajiri sai idean lapsuuden harrastuksestaan, ____ keräämisestä.|hyönteisten;postimerkkien;kivien;kolikoiden
Pokémon|P|Minkä väriset posket Pikachulla on?|Punaiset;Siniset;Vihreät;Mustat|#d33a2c;#2b5fd9;#2a9d3a;#222222|V|Pikachun nimi tulee japanin sanoista, jotka kuvaavat sähkön rätinää ja ____ vinkunaa.|hiiren;kissan;linnun;sammakon
Rakentaminen|S|Missä maassa Eiffel-torni on?|Ranskassa;Suomessa;Japanissa;Brasiliassa||I|Minä vuonna Eiffel-torni valmistui?|1889;1901;1850;1925
Rakentaminen|P|Mikä pitää sateen poissa talon sisältä?|Katto;Matto;Verho;Ovikello||V|Mikä on höyrynsulun tehtävä puutalon seinässä?|Estää sisäilman kosteuden pääsy rakenteisiin;Pitää äänet sisällä;Kantaa kattoa;Estää tulipalon
Rakentaminen|S|Missä maassa on maailman pisin muuri?|Kiinassa;Suomessa;Ruotsissa;Islannissa||I|Mitä Kiinan muurin laastiin sekoitettiin Ming-kaudella?|Tahmeaa riisiä;Kananmunaa;Hunajaa;Maitoa
Rakentaminen|S|Mikä on pilvenpiirtäjä?|Tosi korkea talo;Lentokone;Sateenvarjo;Lintu||V|Hongkongissa pilvenpiirtäjien rakennustelineet tehdään usein ____.|bambusta;vanhoista suksista;köysistä;paperista
Terveys|P|Mikä saa sydämen lyömään nopeammin?|Juokseminen;Nukkuminen;Istuminen;Lukeminen||V|Mikä on punasolujen tärkein tehtävä?|Kuljettaa happea;Torjua bakteereja;Hyydyttää verta;Tuottaa hormoneja
Terveys|S|Mitä kannattaa syödä, jotta jaksaa leikkiä koko päivän?|Monipuolista ruokaa;Pelkkiä karkkeja;Ei mitään;Pelkkää jäätelöä||V|Montako askelta päivässä mainitaan usein hyvänä tavoitteena?|10 000;1 000;50 000;3 000
Terveys|S|Mikä elin auttaa meitä hengittämään?|Keuhkot;Maha;Polvi;Korva||I|Missä elimessä insuliinia tuotetaan?|Haimassa;Maksassa;Munuaisissa;Pernassa
Terveys|P|Missä ajatukset syntyvät?|Päässä;Varpaissa;Kyynärpäässä;Polvessa||I|Ihmisen aivoista noin kolme neljäsosaa on ____.|vettä;hiiltä;sokeria;suolaa
Työkoneet|P|Missä työkoneen kuljettaja istuu?|Ohjaamossa;Katolla;Kauhassa;Renkaan päällä||V|Mikä on puskutraktori englanniksi?|Bulldozer;Excavator;Forklift;Grader
Työkoneet|S|Mitä nosturin koukulla nostetaan?|Raskaita tavaroita;Kaloja;Lentokoneita;Pilviä||V|Mikä nosturi näkyy kaupunkien työmailla korkeana tornina?|Torninosturi;Kurottaja;Siltanosturi;Henkilönostin
Tuuri|P|Mitä leikkiä Tuurin perhe leikkii, kun lattia on laavaa?|Hypitään huonekalulta toiselle;Siivotaan;Nukutaan;Syödään||V|Mikä on Tuurin pikkusiskon Pommon englanninkielinen nimi?|Bingo;Bonnie;Bella;Bluey
Ryhmä Hau|P|Mitä eläimiä Ryhmä Haun pennut ovat?|Koiria;Kissoja;Kaloja;Lintuja|sitting-dog;cat;double-fish;owl|V|Mikä on Ryhmä Haun johtajan Rikun englanninkielinen nimi?|Ryder;Rocky;Rubble;Robert
Urheilu|S|Missä Formula 1 -autot kilpailevat?|Radalla;Uima-altaassa;Ladossa;Kirjastossa||I|Kuka voitti Formula 1:n maailmanmestaruuden vuosina 1998 ja 1999?|Mika Häkkinen;Michael Schumacher;Kimi Räikkönen;Damon Hill
Urheilu|P|Mitä hiihtäjällä on käsissään?|Sauvat;Lusikat;Kirjat;Ilmapallot||V|Missä lajissa Iivo Niskanen on voittanut olympiakultaa?|Hiihdossa;Ampumahiihdossa;Mäkihypyssä;Pikaluistelussa
Urheilu|S|Mikä suojaa jääkiekkomaalivahtia?|Maski ja pehmusteet;Sateenvarjo;Peitto;Pyyhe||V|Mikä maa on voittanut eniten miesten jääkiekon olympiakultia?|Kanada;Ruotsi;Yhdysvallat;Tšekki
Urheilu|S|Mikä näkyy yöllä taivaalla isona ja pyöreänä?|Kuu;Aurinko;Sateenkaari;Pilvi||V|Mikä on ainoa laji, jota on pelattu Kuussa?|Golf;Jalkapallo;Tennis;Keilailu
`;

/** oikea;harha;harha;harha;harha;harha (kuva Nimi) */
export const SUURENNUS_RIVIT = `
basketball-ball Koripallo;beach-ball Rantapallo;volleyball-ball Lentopallo;tennis-ball Tennispallo;soccer-ball Jalkapallo;shiny-apple Omena
pill Kapseli;peanut Maapähkinä;banana Banaani;carrot Porkkana;spiral-lollipop Tikkari;candy-canes Karamellikeppi
farm-tractor Traktori;bulldozer Puskutraktori;truck Kuorma-auto;forklift Trukki;steamroller Tiejyrä;police-car Poliisiauto
crane Nosturi;ladder Tikkaat;tv-tower Tv-torni;lighthouse Majakka;street-light Katuvalo;radio-tower Masto
sitting-dog Koira;fox Kettu;cat Kissa;wolf-head Susi;rabbit Jänis;bear-face Karhu
medal Mitali;trophy Pokaali;crown Kruunu;ringing-bell Kello;coffee-cup Kahvikuppi;hourglass Tiimalasi
stethoscope Stetoskooppi;whistle Pilli;magnet Magneetti;headphones Kuulokkeet;key Avain;scissors Sakset
microscope Mikroskooppi;photo-camera Kamera;drill Porakone;spyglass Kaukoputki;desk-lamp Pöytälamppu;pencil Kynä
claw-hammer Vasara;screwdriver Ruuvimeisseli;monkey-wrench Jakoavain;hand-saw Käsisaha;paint-brush Sivellin;spoon Lusikka
brick-wall Tiiliseinä;castle Linna;chimney Savupiippu;window Ikkuna;wooden-door Puuovi;house Talo
heart-organ Sydän;lungs Keuhkot;brain Aivot;kidneys Munuaiset;strawberry Mansikka;tomato Tomaatti
butterfly Perhonen;bee Mehiläinen;caterpillar Toukka;ladybug Leppäkerttu;ant Muurahainen;spider-alt Hämähäkki
tadpole Nuijapää;frog Sammakko;double-fish Kalat;snail Etana;earth-worm Kastemato;turtle Kilpikonna
tv Televisio;photo-camera Kamera;window Ikkuna;book-cover Kirja;laptop Kannettava;wood-frame Taulu
helicopter Helikopteri;air-balloon Kuumailmapallo;dragonfly Sudenkorento;kite Leija;rocket Raketti;paper-plane Paperilennokki
hockey Jääkiekkomaila;baseball-bat Pesäpallomaila;tennis-racket Tennismaila;skis Sukset;fishing-pole Onkivapa;pitchfork Hanko
running-shoe Juoksukenkä;boots Saappaat;ice-skate Luistin;roller-skate Rullaluistin;ski-boot Monot;converse-shoe Tennarit
medical-thermometer Kuumemittari;pencil Kynä;syringe Ruisku;toothbrush Hammasharja;candle-light Kynttilä;test-tubes Koeputket
lightning-arc Salama;flame Liekki;water-drop Vesipisara;snowflake-1 Lumihiutale;sun Aurinko;grass Ruoho
cannon Tykki;anchor Ankkuri;steam-locomotive Höyryveturi;ringing-bell Kello;barrel Tynnyri;cannon-ball Tykinkuula
`;

/** kuvat | otsikko (Töherrys) */
export const PIIRRA_RIVIT = `
basketball-ball elephant|Norsu pelaa koripalloa
sitting-dog helicopter|Koira lentää helikopteria
farm-tractor rocket|Traktori avaruudessa
bulldozer cake-slice|Kaivinkone leipoo kakkua
crane cat|Nosturi nostaa kissan
medicine-pills dinosaur-rex|Dinosaurus ottaa lääkettä
stethoscope bear-face|Karhu on lääkärinä
soccer-ball penguin|Pingviini maalivahtina
trophy pig|Possu voittaa MM-kultaa
cannon double-fish|Tykki ampuu kaloja
microscope ant|Muurahainen mikroskoopin alla
tv owl|Pöllö katsoo televisiota
popcorn cow|Lehmä syö popcornia
lightning-arc mouse|Hiiri saa sähköiskun
bug-net butterfly|Perhosen nappaaminen haavilla
brick-wall frog|Sammakko muuraa seinää
claw-hammer monkey|Apina vasaroi
ladder cat|Kissa kiipeää tikkaita
forklift elephant|Trukki nostaa norsun
steamroller banana|Jyrä litistää banaanin
mining-helmet chicken|Kana rakennuskypärässä
ambulance snail|Hidas ambulanssi
whistle cow|Lehmä on tuomarina
basketball-basket kangaroo|Kenguru donkkaa
toothbrush croc-jaws|Krokotiili pesee hampaita
running-shoe turtle|Kilpikonna juoksee maratonia
ice-skate polar-bear|Jääkarhu luistelee
sitting-dog skis|Koira hiihtää
fire-extinguisher dragon-head|Palomies ja lohikäärme
police-car duck|Ankka ajaa poliisiautoa
sydney-opera-house kangaroo|Kenguru oopperassa
fishing-boat bear-face|Karhu kalastaa veneestä
heart-organ running-shoe|Sydän lähtee lenkille
dna2 spiral-lollipop|Kierteinen tikkari
house crane|Talo nousee nosturilla
tadpole frog|Nuijapäästä sammakoksi
`;

/** K = lapset, A = aikuiset, E = kaikki | kuva | näyteltävä | i = voi esittää istuen */
export const NAYTTELE_RIVIT = `
K|basketball-ball|Koripallon pomputtelu
K|sitting-dog|Koiranpentu
K|farm-tractor|Traktori
K|helicopter|Helikopteri
K|fire-extinguisher|Palomies sammuttaa tulta
K|police-car|Poliisi ohjaa liikennettä
K|soccer-ball|Maalin tekeminen
K|butterfly|Perhonen
K|lightning-arc|Pikachu
K|bulldozer|Kaivinkone
K|caterpillar|Toukka
K|frog|Nuijapää
A|crane|Nosturinkuljettaja|i
A|forklift|Trukkikuski|i
A|claw-hammer|Naulan lyöminen|i
A|chainsaw|Moottorisahalla sahaaminen
A|medicine-pills|Ison tabletin nieleminen|i
A|stethoscope|Lääkäri kuuntelee sydäntä|i
A|medical-thermometer|Kuumeen mittaaminen|i
A|microscope|Mikroskoopilla tutkiminen|i
A|trophy|Mestaruuspokaalin nostaminen
A|whistle|Punaisen kortin näyttäminen
A|goal-keeper|Maalivahti torjuu rangaistuspotkun
A|basketball-basket|Koripallon donkkaus
A|tv-remote|Kanavien selaaminen sohvalla|i
A|popcorn|Jännittävän sarjan katsominen|i
A|paint-roller|Seinän maalaaminen
A|drill|Porakoneella poraaminen
A|brick-wall|Muurari muuraa tiiliä
E|ice-skate|Luistelu
E|hockey|Maalin tuuletus jääkiekossa
E|swimfins|Sukeltaja
E|running-shoe|Pikajuoksun lähtö
E|steamroller|Tiejyrä
E|jumping-dog|Koira jahtaa häntäänsä
E|balloons|Ilmapallon pomputtelu
E|bug-net|Pokémonin nappaaminen
E|soap|Käsien peseminen|i
E|ambulance|Ambulanssi hälyttää
E|ladder|Tikkailla kiipeäminen
E|mining-helmet|Rakennusmies
E|skier|Hiihtäjä tulee maaliin
`;

/** Sutkaus: avoin kysymys */
export const SUTKAUS_RIVIT = `
Mitä koripallo ajattelee, kun sitä pomputetaan?
Huonoin mahdollinen nimi uudelle koripallojoukkueelle
Mitä Joensuun koripallofanit laulavat voiton jälkeen?
Uusi Pokémon: mikä sen nimi ja voima on?
Mitä Pikachu sanoisi, jos se osaisi suomea?
Mitä Rontti keksii Tuurille ja Pommolle seuraavaksi leikiksi?
Uusi pentu Ryhmä Hauhun: nimi ja tehtävä
Tehtävä, joka on liian iso jopa Ryhmä Haulle
Mitä kaivinkone löytää, kun se kaivaa tarpeeksi syvälle?
Mitä nosturinkuljettaja näkee ylhäältä, mitä muut eivät näe?
Uusi työkone, jota jokainen koti tarvitsee
Lääke, jonka toivoisit olevan olemassa
Huonoin mahdollinen sivuvaikutus lääkkeelle
Mitä apteekissa ei kannata kysyä?
Mitä Arsenal-fani sanoo Manchester United -fanille jouluna?
Uusi sääntö jalkapalloon, joka tekisi siitä hauskempaa
Mitä maalivahti miettii, kun pallo on kentän toisessa päässä?
MM-kisojen uusi laji, jossa Suomi voittaisi kultaa
Uusi tv-sarja, jota koko perhe katsoisi
Meidän perheestä tehdään tv-sarja. Mikä sen nimi on?
Mitä solut tekevät yöllä, kun me nukumme?
Eläin, jota biologit eivät ole vielä löytäneet
Mitä Joensuussa tapahtuu, kun kukaan ei katso?
Joensuun uusi nähtävyys
Mitä rakentaja sanoo, kun vasara osuu peukaloon? (siisti versio)
Talo, jonka rakentaisit, jos rahaa olisi rajattomasti
Terveysvinkki, joka ei toimi yhtään
Mitä keho sanoisi aamulla, jos se osaisi puhua?
Urheilulaji, joka pitäisi saada olympialaisiin
Mitä voittaja sanoo palkintopallilla, kun mikrofoni on auki liian aikaisin?
Jos olisit Pokémon, mikä olisi erikoisliikkeesi?
Mitä Tuurin perhe leikkii, kun sataa vettä kolme viikkoa putkeen?
Huonoin työkone kauppareissulle
Paras asia, jonka voi tuoda kipeälle sänkyyn
Terveellisin asia, jonka voi tehdä sohvalla makoillen
Herkku, jonka pitäisi virallisesti olla terveellinen
Nimi uudelle eläinlajille, joka löytyi takapihalta
Mitä jalkapallossa pitäisi saada tehdä kädellä?
Meidän joukkueen lempinimi, jos valmentaisimme jalkapalloa
Koripallotemppu, jota kukaan ei ole vielä uskaltanut kokeilla
Mitä MM-kisojen maskotti sanoo, kun oma maa häviää?
Tv-sarjan hahmo, joka pärjäisi meidän perheessä parhaiten
Urheilulaji, jota olisi hauskinta katsoa hidastettuna
Missä joukkueessa pelaisit, ja millä erikoistaidolla?
`;

/** Kartta: kartta | kuva | nimi | lat | lon | vihje */
export const KARTTA_RIVIT = `
suomi|mountaintop|Koli|63.10|29.81|Joensuusta pohjoiseen, Pielisen rannalla.
suomi|forest|Ilomantsi|62.67|30.93|Aivan itärajan tuntumassa.
suomi|skier|Kontiolahti|62.77|29.85|Vähän Joensuusta pohjoiseen. Siellä ammutaan ja hiihdetään.
suomi|wood-cabin|Lieksa|63.32|30.02|Pielisen itärannalla.
suomi|pine-tree|Nurmes|63.54|29.14|Pielisen pohjoispäässä.
suomi|bulldozer|Ponssen tehdas Vieremällä|63.74|27.00|Ylä-Savossa, Iisalmesta vähän pohjoiseen.
suomi|farm-tractor|Valtran tehdas Suolahdessa|62.56|25.85|Keski-Suomessa, Jyväskylästä pohjoiseen.
suomi|trophy|Helsingin olympiastadion|60.19|24.93|Etelässä pääkaupungissa.
maailma|soccer-ball|Old Trafford, Manchester|53.46|-2.29|Englannin luoteisosassa.
maailma|cannon|Emirates Stadium, Lontoo|51.56|-0.11|Englannin pääkaupungissa.
maailma|brazil-flag|Maracanã, Rio de Janeiro|-22.91|-43.23|Etelä-Amerikan itärannikolla.
maailma|trophy|MetLife Stadium, vuoden 2026 MM-finaali|40.81|-74.07|Pohjois-Amerikan itärannikolla, New Yorkin vieressä.
maailma|sun|Lusail, Qatar|25.42|51.49|Kuuman niemimaan rannalla Lähi-idässä.
maailma|medal|Montevideo, ensimmäiset MM-kisat|-34.89|-56.17|Etelä-Amerikan kaakkoisrannikolla.
maailma|sitting-dog|Brisbane, Tuurin kotikaupunki|-27.47|153.03|Australian itärannikolla.
maailma|lightning-arc|Tokio, Pokémonin kotikaupunki|35.68|139.69|Japanissa, kaukana idässä.
maailma|police-car|Toronto, Ryhmä Haun kotikaupunki|43.65|-79.38|Kanadassa, ison järven rannalla.
maailma|basketball-ball|Chicago, Bullsin kotikaupunki|41.88|-87.63|Yhdysvalloissa, ison järven rannalla.
maailma|turtle|Galápagossaaret|-0.6|-90.5|Päiväntasaajalla Tyynellämerellä. Darwin kävi täällä.
maailma|laurels-trophy|Olympia, olympialaisten synnyinpaikka|37.64|21.63|Kreikassa.
`;

/** Lähimmäs: kysymys | yksikkö | vastaus | liukusäätimen yläraja */
export const LAHIN_RIVIT = `
Montako kiloa Pikachu painaa Pokédexin mukaan?|kg|6|50
Montako kiloa Snorlax painaa Pokédexin mukaan?|kg|460|2000
Montako Valioliigan mestaruutta Alex Ferguson voitti Manchester Unitedille?|mestaruutta|13|30
Montako maalia Wayne Rooney teki Manchester Unitedille?|maalia|253|500
Montako metriä pitkä sinivalas voi enimmillään olla?|m|30|100
Montako kiloa painaa kuutiometri betonia suunnilleen?|kg|2400|5000
Montako kilometriä on Joensuusta Helsinkiin maanteitse suunnilleen?|km|435|1000
Montako kilometriä on Joensuusta Kolille maanteitse suunnilleen?|km|70|300
Montako kilometriä pitkä on Pielisjoki?|km|67|300
Montako metriä korkealla merenpinnasta on Ukko-Kolin huippu?|m|347|1000
Montako minuuttia yksi Tuuri-jakso kestää suunnilleen?|minuuttia|7|60
Montako eri Pokémonia on yhdeksässä ensimmäisessä sukupolvessa yhteensä?|Pokémonia|1025|2000
Montako pistettä Wilt Chamberlain teki yhdessä NBA-ottelussa vuonna 1962?|pistettä|100|200
Montako Valioliigamaalia Erling Haaland teki kaudella 2022–23?|maalia|36|100
Montako katsojaa mahtuu Old Traffordille suunnilleen?|katsojaa|74000|150000
Montako katsojaa mahtuu Arsenalin Emirates Stadiumille suunnilleen?|katsojaa|60700|150000
Montako maalia tehtiin vuoden 2022 MM-finaalissa varsinaisella peliajalla ja jatkoajalla yhteensä?|maalia|6|20
Montako kilometriä jalkapalloilija juoksee yhden ottelun aikana suunnilleen?|km|11|50
Montako grammaa painaa koripallo suunnilleen?|g|600|2000
Montako kiloa painaa jalkapallon MM-pokaali suunnilleen?|kg|6|50
Montako senttiä korkea on jalkapallon MM-pokaali suunnilleen?|cm|37|150
Montako litraa verta sydän pumppaa minuutissa levossa suunnilleen?|litraa|5|30
Montako lihasta ihmisellä on suunnilleen?|lihasta|600|2000
Montako kiloa painaa tavallinen sementtisäkki rautakaupassa?|kg|25|100
Montako kiloa painaa aikuinen australiankarjakoira suunnilleen?|kg|20|80
Montako kilometriä tunnissa Usain Bolt juoksi huippuvauhdissaan suunnilleen?|km/h|44|100
`;

/** Huijari: kasi / sormet / osoita / ilme | kuva | tehtävä */
export const HUIJARI_RIVIT = `
kasi|basketball-ball|Nosta käsi, jos olet heittänyt korin
kasi|soccer-ball|Nosta käsi, jos olet tehnyt maalin
kasi|tv|Nosta käsi, jos olet katsonut tv-sarjaa liian myöhään
kasi|medicine-pills|Nosta käsi, jos et pidä lääkkeiden mausta
kasi|farm-tractor|Nosta käsi, jos olet istunut traktorissa
kasi|sitting-dog|Nosta käsi, jos olet katsonut Tuuria
kasi|police-car|Nosta käsi, jos osaat kaikkien Ryhmä Haun pentujen nimet
kasi|claw-hammer|Nosta käsi, jos olet lyönyt naulan
kasi|frog|Nosta käsi, jos olet pitänyt sammakkoa kädessä
kasi|trophy|Nosta käsi, jos olet voittanut pokaalin tai mitalin
kasi|lightning-arc|Nosta käsi, jos olet pelannut Pokémonia
sormet|basketball-basket|Näytä sormilla, montako koria heittäisit kymmenestä
sormet|soccer-ball|Näytä sormilla, montako maalia Suomi tekee seuraavassa ottelussa
sormet|tv|Näytä sormilla, montako jaksoa jaksat katsoa putkeen
sormet|night-sleep|Näytä sormilla, montako tuntia nukut yössä
sormet|running-shoe|Näytä sormilla, montako kilometriä jaksaisit juosta
sormet|lightning-arc|Näytä sormilla, montako Pokémonia osaat nimetä
sormet|toothbrush|Näytä sormilla, montako minuuttia peset hampaita
osoita|basketball-ball|Osoita sitä, joka olisi paras koripalloilija
osoita|crane|Osoita sitä, joka osaisi ajaa nosturia
osoita|stethoscope|Osoita sitä, joka olisi paras lääkäri
osoita|whistle|Osoita sitä, joka olisi tiukin tuomari
osoita|sitting-dog|Osoita sitä, joka on eniten kuin Tuuri
ilme|soccer-ball|Tee ilme, kun oma joukkue päästää maalin
ilme|trophy|Tee ilme, kun voitat MM-kullan
ilme|medicine-pills|Tee ilme, kun lääke maistuu pahalta
ilme|claw-hammer|Tee ilme, kun vasara osuu peukaloon
ilme|basketball-basket|Tee ilme, kun pallo menee koriin viimeisellä sekunnilla
ilme|tv|Tee ilme, kun lempisarja loppuu jännittävään kohtaan
`;

/** Kuka meistä… */
export const ENITEN_RIVIT = `
pelaisi parhaiten koripalloa?
huutaa kovimmin, kun telkkarissa tulee maali?
tietää eniten Pokémoneista?
olisi paras Ryhmä Haun pentu?
jaksaisi leikkiä Tuurin kanssa koko päivän?
osaisi ajaa kaivinkonetta parhaiten?
rakentaisi parhaan majan?
korjaa rikkinäiset tavarat?
katsoisi koko tv-sarjan yhdellä istumalla?
muistaa parhaiten, mitä edellisessä jaksossa tapahtui?
jännittää eniten urheilua katsoessaan?
olisi paras valmentaja?
olisi tiukin tuomari?
syö terveellisimmin?
liikkuu eniten päivässä?
tietää eniten lääkkeistä?
pärjäisi parhaiten biologian kokeessa?
uskaltaisi pitää käärmettä kädessä?
tuntee Joensuun parhaiten?
voittaisi jalkapallon rangaistuspotkukisan?
pukeutuu useimmin lempijoukkueensa paitaan?
tietää eniten Englannin jalkapallosta?
osaisi selostaa ottelua parhaiten?
ajaisi traktoria parhaiten?
olisi paras Pokémon-kouluttaja?
jaksaisi juosta pisimmälle?
tunnistaisi eniten lintuja?
katsoo eniten urheilua telkkarista?
`;

/** Saunamittari: ala | ylä | "-" = ei sovi tavaroille */
export const MITTARI_RIVIT = `
Huono koripallossa|Hyvä koripallossa
Ei sovi työmaalle|Täydellinen työmaalle
Heikko Pokémon|Vahva Pokémon
Terveellinen|Epäterveellinen
Tylsä katsoa|Jännittävä katsoa
Kuuluu lääkekaappiin|Ei kuulu lääkekaappiin
Helppo rakentaa|Vaikea rakentaa
Hiljainen kuin kirjasto|Äänekäs kuin stadion
Yksi pentu hoitaa|Tarvitaan koko Ryhmä Hau
Mahtuu kauhaan|Ei mahdu kauhaan
Tuuri ei leikkisi tällä|Tuurin lempilelu
Ei ole urheilua|Olympialaji
Arkinen|Mestaruusjuhlan arvoinen
Kevyt kantaa|Tarvitaan trukki
Biologille tylsä|Biologin unelma
Huono tv-sarjan nimi|Loistava tv-sarjan nimi
Tavallinen näky Joensuussa|Ei ole ikinä nähty Joensuussa
Ei jännitä yhtään|Tosi jännittävää
Rauhallinen ottelu|Kauden kuumin ottelu|-
Huono maalivahti|Loistava maalivahti
`;

/** Paitapaja: kuva | piirustusaihe */
export const PAITA_RIVIT = `
basketball-ball|Koripallo lentää koriin
basketball-jersey|Joukkueesi uusi logo
lightning-arc|Pokémon, jota ei ole vielä keksitty
sitting-dog|Ryhmä Haun uusi pentu
jumping-dog|Tuuri ja Pommo leikkivät
bulldozer|Kaivinkone kaivaa aarretta
farm-tractor|Traktori, jolla on kasvot
crane|Nosturi nostaa jotain outoa
house|Talo, jonka rakentaisit itse
medicine-pills|Superlääke ja sen voima
heart-organ|Sydän, joka urheilee
tv-tower|Joensuun uusi maamerkki
double-fish|Pielisjoen iso kala
trophy|MM-kisojen uusi maskotti
soccer-ball|Jalkapallofanin kasvomaalaus
cannon|Tykki, joka ampuu konfettia
microscope|Pikkuinen otus mikroskoopin alla
butterfly|Perhonen, jolla on hienot kuviot
tv|Tv-sarjan sankari
podium-winner|Voittaja palkintopallilla
skier|Hiihtäjä täydessä vauhdissa
`;

/** Harakka vei! ja Saunamittarin tavarat: kuva Nimi */
export const ESINEET = `
basketball-ball Koripallo
basketball-jersey Pelipaita
medicine-pills Lääkepurkki
pill Kapseli
stethoscope Stetoskooppi
medical-thermometer Kuumemittari
syringe Ruisku
bandage-roll Sideharso
first-aid-kit Ensiapulaukku
test-tubes Koeputket
farm-tractor Traktori
bulldozer Puskutraktori
crane Nosturi
forklift Trukki
steamroller Tiejyrä
truck Kuorma-auto
brick-wall Tiiliseinä
drill Porakone
mining-helmet Kypärä
tv-remote Kaukosäädin
sitting-dog Koiranpentu
police-car Poliisiauto
helicopter Helikopteri
fire-extinguisher Sammutin
medal Mitali
volleyball-ball Lentopallo
heart-organ Sydän
butterfly Perhonen
caterpillar Toukka
bug-net Perhoshaavi
basketball-basket Koripallokori
bucket-wheel-excavator Kaivuri
clay-brick Tiili
dna2 DNA
brain Aivot
lungs Keuhkot
cannon Tykki
tadpole Nuijapää
`;

/** Paitatekstit (Paitapaja) */
export const ISKULAUSEET = `
Kori tai ei mitään;Kolmonen kaaren takaa;Pomppu, pomppu, kori;Pielisjoen kasvatti;Kaivan, siis olen;Traktori on minun autoni;Kauha täynnä;Rakennan vielä tänään;Naulan kantaan;
Ota yksi ja nuku;Apteekki on auki;Sydän lyö sinulle;Terve kuin pukki;Nappaa ne kaikki;Pikachu, valitsen sinut;Leiki niin kuin Tuuri;Ei pentu liian pieni;Maali!;Tykkimiehet;Unelmien teatteri;
Vielä yksi jakso;Kauden finaali;Biologia rokkaa;Solu kerrallaan;Urheilu on elämää;Mitali kaulassa;Puolustus voittaa mestaruuksia;Kataja kasvaa;Joensuun ylpeys
`;

/** Valmiit palat lapsille ja boteille (Sutkaus) */
export const PALAT = `
Koripallo jääkaapissa;Pikachun kampaus;Kaivinkone sohvalla;Tykki täynnä spagettia;Puhuva stetoskooppi;Traktori pyjamassa;Pokémon kylvyssä;Hiekkalaatikon kaivinkone;Koiranpentu helikopterissa;
Rontin uusi leikki;Jättikokoinen laastari;Joensuun lokki;Pielisjoen hauki;Maalivahti puussa;Pokaali täynnä puuroa;Kadonnut tuomarin pilli;Tiejyrä ja banaani;Hammas, joka urheilee;Kurkkupastilli maalissa
`;
