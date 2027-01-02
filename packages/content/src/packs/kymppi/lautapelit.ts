/** Täysi kymppi: harrastelautapelit. Rivin muoto: packs/kymppi.ts. */
export const LAUTAPELIT = `
1T|Löytyykö tämä usein lautapelilaatikosta?|Noppa;Pelilauta;Kortit;Pelinappulat;Säännöt;Puiset palikat|Lumilapio;Hammasharja;Kattila;Sateenvarjo
1T|Onko tämä hyvä tapa lautapelissä?|Vuoron odottaminen;Voittajan onnitteleminen;Sääntöjen noudattaminen;Uuden pelaajan neuvominen;Pelin siivoaminen yhdessä|Huijaaminen;Laudan kaataminen;Kortin piilottaminen hihaan;Kaverin korttien kurkkiminen;Nappuloiden pureskelu
1T|Kuuluuko tämä šakkiin?|Kuningas;Sotilas;Torni;Ratsu;Lähetti|Poliisi;Lohikäärme;Merirosvo;Palomies;Jokeri
1T|Rakennetaanko Carcassonnessa tällaista?|Kaupunkeja;Teitä;Peltoja;Luostareita|Avaruusasemia;Uimahalleja;Lentokenttiä;Jäälinnoja;Huvipuistoja;Sukellusveneitä
1T|Näkyykö tämä junapelissä nimeltä Menolippu?|Juna;Rata;Vaunukortti;Kaupunki;Veturi;Matkalippu|Dinosaurus;Taikasauva;Lohikäärme;Avaruusolio
1T|Voiko maatilapelissä olla tällaista?|Lehmä;Lammas;Pelto;Aita;Lato;Possu|Valas;Avaruusraketti;Jäävuori;Merirosvolaiva
1T|Voiko tavallisella nopalla heittää tämän luvun?|1;2;3;4;5;6|0;7;8;12
1T|Kuuluuko tämä tavalliseen korttipakkaan?|Kuningas;Kuningatar;Ässä;Jokeri;Hertta seitsemän|Junalippu;Lammas;Vihreä kakkonen;Taikuri;Auto viisi
1T|Onko tämä lautapelissä käytettävä väline?|Tiimalasi;Noppa;Pelimerkki;Pelilauta;Korttipakka|Jääkiekkomaila;Uimalasit;Sukset;Pesäpalloräpylä;Keilapallo
1V|Mistä osa on yleensä tehty?|Puu;Pahvi;Kangas|Jengan palikka=1;Carcassonnen ukkeli=1;Catanin tienpätkä=1;Lammasnappula=1;Pelilauta=2;Pelilaatikko=2;Maastolaatta=2;Kolikkomerkki=2;Noppapussi=3;Pehmeä pelimatto=3
1V|Mitä pelissä kerätään tai rakennetaan?|Junaratoja;Maatilaa;Lintuja;Tornia|Menolippu=1;Menolippu: Eurooppa=1;Junapeli=1;Agricola=2;Maatilapeli=2;Wingspan=3;Lintupeli=3;Jenga=4;Rhino Hero=4;Palikoiden pinoamispeli=4
1V|Pelataanko peliä yhdessä vai toisia vastaan?|Yhdessä;Vastakkain|Pandemia=1;Kielletty saari=1;Kielletty aavikko=1;Hedelmätarha=1;Sherlock Holmes -arvoituspeli=1;Carcassonne=2;Menolippu=2;Šakki=2;Catan=2;Blokus=2
1V|Mitä pelissä tehdään eniten?|Muistetaan;Pinotaan;Piirretään|Muistipeli=1;Parien etsiminen=1;Kim-leikki=1;Jenga=2;Rhino Hero=2;Korttitalo=2;Palikkatorni=2;Pictionary=3;Telestrations=3;Arvaa kuvani=3
1V|Montako pelaajaa tarvitaan vähintään?|1;2|Pasianssi=1;Palapeli=1;Solitaire-lauta=1;Sudoku=1;Šakki=2;Tammi=2;Patchwork=2;Jaipur=2;Hive=2;Go=2
1J|Järjestä peli-illan kulku alusta loppuun.|Valitaan peli;Avataan laatikko;Luetaan säännöt;Jaetaan nappulat;Arvotaan aloittaja;Ensimmäinen vuoro;Viimeinen vuoro;Lasketaan pisteet;Onnitellaan voittajaa;Suljetaan laatikko
1J|Järjestä nopat silmäluvun mukaan pienimmästä alkaen.|Ykkönen;Kolmonen;Nelonen;Vitonen;Kaksi kolmosta;Kutonen ja ykkönen;Kaksi nelosta;Kutonen ja kolmonen;Kaksi vitosta;Kaksi kutosta
2T|Onko tämä Catanin raaka-aine?|Puu;Tiili;Villa;Vilja;Malmi|Kulta;Kala;Öljy;Kahvi;Lasi
2T|Onko väite totta Catanista?|Seitsemällä liikkuu rosvo;Raaka-aineita vaihdetaan;Kartta koostuu kuusikulmioista;Siinä rakennetaan teitä;Kylästä voi tulla kaupunki|Peli kestää aina 100 kierrosta;Siinä ajetaan junalla;Rosvo antaa raaka-aineita;Siinä ei käytetä noppia;Kaikki pelaavat samaa tiimiä
2T|Onko väite totta Carcassonnesta?|Siinä asetetaan laattoja;Ukkeli voi olla ritari;Luostari tuottaa pisteitä;Se on saanut nimensä kaupungista;Siihen on monta laajennusta|Siinä heitetään kahta noppaa;Siinä kerätään junavaunuja;Ukkeleita on vain yksi;Se sijoittuu avaruuteen;Siinä torjutaan tauteja
2T|Onko väite totta Pandemiasta?|Pelaajat ovat samalla puolella;Tauteja on neljä;Pelilautana on maailmankartta;Jokaisella on oma rooli;Siinä etsitään lääkkeet|Yksi pelaaja voittaa muut;Siinä kasvatetaan lampaita;Pelilautana on maatila;Siinä kerätään lintuja;Pelissä ei voi hävitä
2T|Onko väite totta Menolipusta?|Siinä kerätään vaunukortteja;Reittejä vallataan junilla;Lippu kertoo kaksi kaupunkia;Veturi käy jokerina;Siitä on Eurooppa-versio|Siinä heitetään kolmea noppaa;Junat kulkevat Marsissa;Siinä viljellään vehnää;Kaikki pelaavat yhdessä;Siinä puolustetaan linnaa
2T|Onko väite totta Agricolasta?|Siinä hoidetaan maatilaa;Perhe pitää ruokkia;Pelloilla kasvaa viljaa;Siinä aidataan laitumia;Siinä voi saada lapsia|Siinä lennetään avaruuteen;Siinä ajetaan kilpa-autoilla;Siinä etsitään aarrelaivaa;Siinä torjutaan tauteja;Siinä rakennetaan metroa
2T|Onko tämä yhteistyöpeli?|Pandemia;Kielletty saari;Arkham Horror;Spirit Island;Hanabi;Gloomhaven|Catan;Carcassonne;Agricola;Splendor
2T|Onko tämä lautapeli?|Azul;Splendor;Dixit;Wingspan;Terraforming Mars;Scythe|Minecraft;Tetris;Fortnite;Zelda
2T|Onko tämä lautapelisana?|Meeple;Laajennus;Työläisten asettelu;Pakanrakennus;Voittopiste;Alueherruus|Sivulaudoitus;Ponnistus;Kantapääkierre;Nuottiavain
2T|Onko tämä kahden pelaajan peli?|Patchwork;Jaipur;Hive;7 Wonders Duel;Šakki;Go|Catan;Dixit;Pandemia;Menolippu
2T|Ratkotaanko tässä pelissä arvoitusta tai rikosta?|Cluedo;MicroMacro: Crime City;Exit;Unlock!;Mysterium|Azul;Carcassonne;Splendor;Agricola;Qwirkle
2T|Onko tämä Azuliin liittyvä asia?|Värikkäät laatat;Seinän täyttäminen;Portugalilainen palatsi;Laattatehtaat;Miinuspisteet lattialta|Noppataistelu;Lohikäärmeet;Junavaunut;Salaiset roolit;Raha pankista
2T|Onko tämä Dixitiin liittyvä väite totta?|Korteissa on satumaisia kuvia;Kertoja antaa vihjeen;Muut äänestävät kuvaa;Liian helppo vihje ei kannata;Lautaa kiertävät kanit|Siinä pitää olla nopein;Siinä rakennetaan kaupunkia;Korteissa on vain numeroita;Peli on vain yhdelle;Siinä torjutaan tauteja
2T|Voiko Wingspanissa tehdä näin?|Kerätä lintuja;Munia munia;Hankkia ruokaa;Nostaa lintukortteja;Pitää lintuja kosteikolla|Ampua lintuja;Rakentaa rautateitä;Parantaa tauteja;Ryöstää naapurin kylän;Lentää Marsiin
2T|Onko tämä Terraforming Marsin tavoite tai asia?|Lämpötilan nostaminen;Hapen lisääminen;Merien luominen;Kaupunki Marsissa;Yhtiön johtaminen|Lampaiden keritseminen;Merirosvojen pakoilu;Linnan piirittäminen;Junalippujen kerääminen;Taudin parantaminen
2V|Mikä on pelin teema?|Maatila;Junat;Avaruus;Taudit;Linnut|Agricola=1;Caverna=1;Menolippu=2;Menolippu: Eurooppa=2;Terraforming Mars=3;Eclipse=3;Gaia Project=3;Pandemia=4;Pandemic Legacy=4;Wingspan=5
2V|Mistä pelistä osa on?|Catan;Carcassonne;Menolippu;Agricola;Pandemia|Rosvo=1;Malmikortti=1;Luostarilaatta=2;Kaupunginpala ja ritari=2;Veturikortti=3;Muoviset junavaunut=3;Lammasnappula ja aidat=4;Ruokamerkki sadonkorjuuseen=4;Tutkimusasema=5;Epidemiakortti=5
2V|Mikä on pelin päätehtävä?|Aseta laattoja;Rakenna korttipakkaa;Lähetä työläisiä töihin;Pinoa kortteja|Carcassonne=1;Kingdomino=1;Azul=1;Qwirkle=1;Dominion=2;Clank!=2;Agricola=3;Caylus=3;Viticulture=3;Rhino Hero=4
2V|Missä pelissä tehdään näin?|Azul;Splendor;Dixit;Kingdomino;King of Tokyo|Täytetään seinää laatoilla=1;Otetaan tehtaalta yksi väri=1;Kerätään jalokivimerkkejä=2;Aatelinen vierailee=2;Kertoja kuvailee korttia=3;Äänestetään oikeaa kuvaa=3;Rakennetaan 5 x 5 valtakunta=4;Ketjutetaan maastodominoja=4;Hirviö valtaa kaupungin=5;Heitetään kuutta noppaa=5
2V|Minkä muotoisia pelin laatat ovat?|Neliö;Kuusikulmio;Suorakaide|Carcassonne=1;Azul=1;Qwirkle=1;Scrabble=1;Catan=2;Hive=2;Twilight Imperium=2;Eclipse=2;Kingdomino=3;Domino=3
2V|Minkä värinen tämä yleensä on?|Vihreä;Punainen;Keltainen;Harmaa|Metsä Catanissa=1;Smaragdi Splendorissa=1;Pelto Carcassonnessa=1;Tiili Catanissa=2;Rubiini Splendorissa=2;Mars-planeetan pinta=2;Vehnäpelto Kingdominossa=3;Viljakortti Catanissa=3;Malmi Catanissa=4;Kivi Agricolassa=4
2V|Montako pelaajaa peruspeliin mahtuu enintään?|2;4;5|Patchwork=1;Jaipur=1;Šakki=1;Catan=2;Azul=2;Pandemia=2;Splendor=2;Carcassonne=3;Menolippu=3;Wingspan=3
2J|Järjestä pelit julkaisuvuoden mukaan.|Šakki;Scrabble;Cluedo;Catan;Carcassonne;Menolippu;Agricola;7 Wonders;Azul;Wingspan
2J|Järjestä Carcassonnen vuoro ja loppu alusta alkaen.|Nosta laatta;Katso sopivat paikat;Aseta laatta;Aseta halutessasi ukkeli;Laske valmiin kohteen pisteet;Ota ukkeli takaisin;Siirrä vuoro seuraavalle;Viimeinen laatta pelataan;Lasketaan pellot;Julistetaan voittaja
2J|Järjestä pelin kesto lyhimmästä pisimpään.|Kivi, paperi, sakset;Ristinolla;Dobble;Kingdomino;Carcassonne;Catan;Agricola neljällä;Gaia Project neljällä;Twilight Imperium;Gloomhavenin koko kampanja
3T|Onko tämä Pandemian rooli?|Lääkäri;Tiedemies;Lähettäjä;Tutkija;Karanteeniasiantuntija|Maanviljelijä;Ritari;Merirosvo;Veturinkuljettaja;Pankkiiri
3T|Onko väite totta Pandemic Legacy: Season 1:stä?|Tarina etenee kuukausittain;Kortteja voi joutua repimään;Lautaan liimataan tarroja;Hahmot voivat saada arpia;Sitä pelataan yhteistyönä|Kampanja kestää 100 peliä;Sen voi pelata vain yksin;Se sijoittuu Marsiin;Mitään ei muuteta pysyvästi;Yksi pelaaja on aina petturi
3T|Onko tämä legacy- tai kampanjapeli?|Gloomhaven;Pandemic Legacy;Risk Legacy;Charterstone;Betrayal Legacy;My City|Azul;Splendor;Puerto Rico;Dixit
3T|Onko peli Uwe Rosenbergin suunnittelema?|Agricola;Caverna;Patchwork;Le Havre;Bohnanza;A Feast for Odin|Carcassonne;Dominion;Scythe;Azul
3T|Onko peli Reiner Knizian suunnittelema?|Lost Cities;Tigris & Euphrates;Ra;Modern Art;Keltis;Samurai|Catan;Agricola;Puerto Rico;Dominion
3T|Onko tämä Spiel des Jahres -voittaja?|Catan;Carcassonne;Menolippu;Dominion;Dixit;Azul|Agricola;Pandemia;Gloomhaven;Scythe
3T|Onko tämä Catanin kehityskortti tai rakennelma?|Ritari;Monopoli;Keksintö;Tienrakennus;Voittopistekortti|Lohikäärme;Veturi;Epidemia;Sadonkorjuu;Aatelinen
3T|Onko tämä Carcassonnen laajennus?|Majatalot ja katedraalit;Kauppiaat ja rakentajat;Prinsessa ja lohikäärme;Torni;Joki|Merenkulkijat;Kaupungit ja ritarit;Prelude;Seaside;Cities of Splendor
3T|Onko tämä Catanin laajennus?|Merenkulkijat;Kaupungit ja ritarit;Kauppiaat ja barbaarit;Tutkijat ja merirosvot|Majatalot ja katedraalit;Prelude;On the Brink;Leaders;Prosperity;Oceania
3T|Onko tämä Dominionin laajennus?|Seaside;Prosperity;Intrigue;Alchemy;Hinterlands;Dark Ages|Prelude;Armada;On the Brink;Oceania
3T|Kilpaillaanko pelissä alueiden hallinnasta?|El Grande;Scythe;Risk;Small World;Blood Rage;Inis|Azul;Splendor;Dixit;Wingspan
3T|Perustuuko peli Cthulhu-tarinoihin?|Arkham Horror;Eldritch Horror;Mansions of Madness;Elder Sign;Cthulhu Wars|Small World;Blood Rage;Mysterium;Dead of Winter;Descent
3T|Onko tämä Splendoriin liittyvä väite totta?|Siinä kerätään jalokiviä;Kultamerkki on jokeri;Kortit antavat alennusta;Aateliset tuovat pisteitä;Kortin voi varata|Siinä heitetään noppaa;Peli loppuu 50 pisteeseen;Siinä rakennetaan rautateitä;Pelaajat ovat samaa tiimiä;Timantteja ei ole
3T|Onko peli työläisten asettelua?|Agricola;Caylus;Viticulture;Lords of Waterdeep;Stone Age|Dixit;Azul;Dominion;Menolippu;Splendor
3T|Voiko 7 Wonders -pelissä rakentaa tämän ihmeen?|Gizan pyramidit;Rhodoksen kolossi;Aleksandrian majakka;Olympian Zeus;Babylonin riippuvat puutarhat|Eiffel-torni;Colosseum;Taj Mahal;Big Ben;Vapaudenpatsas
3V|Kuka pelin suunnitteli?|Uwe Rosenberg;Reiner Knizia;Klaus Teuber;Matt Leacock;Alan R. Moon|Agricola=1;Patchwork=1;Caverna=1;Lost Cities=2;Ra=2;Catan=3;Pandemia=4;Kielletty saari=4;Menolippu=5;Elfenland=5
3V|Mikä on pelin päämekaniikka?|Pakanrakennus;Työläisten asettelu;Laattojen asettelu;Yhteistyö|Dominion=1;Clank!=1;Star Realms=1;Agricola=2;Stone Age=2;Viticulture=2;Carcassonne=3;Kingdomino=3;Pandemia=4;Spirit Island=4
3V|Mikä on pelin aihe tai ympäristö?|Mars;Viinitila;Sähköverkko;Eläintarha;Saaren henget|Terraforming Mars=1;On Mars=1;Viticulture=2;Vinhos=2;Power Grid=3;Power Grid Deluxe=3;Ark Nova=4;Zooloretto=4;New York Zoo=4;Spirit Island=5
3V|Minkä pelin laajennus tämä on?|Catan;Carcassonne;Pandemia;Terraforming Mars;Wingspan|Merenkulkijat=1;Kaupungit ja ritarit=1;Majatalot ja katedraalit=2;Kauppiaat ja rakentajat=2;On the Brink=3;In the Lab=3;Prelude=4;Venus Next=4;Oceania=5;European Expansion=5
3V|Missä pelissä taistellaan tai seikkaillaan näin?|Gloomhaven;Arkham Horror;Zombicide;Small World|Palkkasoturit luolastossa=1;Korttien ylä- ja alaosa=1;Skenaarioista koostuva kampanja=1;Tutkijat 1920-luvulla=2;Mielenterveys laskee=2;Muinainen uhkaa kaupunkia=2;Zombeja tulee kaikkialta=3;Selviytyjät löytävät aseita=3;Kansa yhdistetään erikoistaitoon=4;Rotu lähtee rappiolle=4
3V|Mistä maasta pelin suunnittelija on?|Saksa;Ruotsi;Suomi;Yhdysvallat;Tšekki|Agricola=1;Catan=1;Carcassonne=1;Terraforming Mars=2;Eclipse=3;Dale of Merchants=3;Wingspan=4;Dominion=4;Galaxy Trucker=5;Through the Ages=5
3V|Kuinka monta näitä on peruspelissä?|3;4;5;6|Terraforming Marsin parametrit=1;Wingspanin elinympäristöt=1;Pandemian taudit=2;Šakin tornit=2;Azulin laattavärit=3;Catanin raaka-aineet=3;Splendorin jalokivivärit=3;Nopan sivut=4;King of Tokyon nopat=4;Hive-laatan sivut=4
3V|Millä pelillä on tällainen loppu?|Catan;Splendor;Terraforming Mars;Pandemia;Carcassonne|Joku saa 10 pistettä=1;Joku saa 15 pistettä=2;Lämpö, happi ja meret valmiina=3;Mars on elinkelpoinen=3;Neljä lääkettä on löytynyt=4;Kahdeksas taudinpurkaus=4;Pelaajakortit loppuvat kesken=4;Laatat loppuvat=5;Pellot pisteytetään=5;Keskeneräiset tiet lasketaan=5
3V|Mitä resurssia pelissä kerätään?|Jalokiviä;Maataloustuotteita;Lintujen ruokaa;Sähköntuotannon polttoainetta|Splendor=1;Century: Golem Edition=1;Splendor Duel=1;Agricola=2;Fields of Arle=2;At the Gates of Loyang=2;Wingspan=3;Wingspan Aasia=3;Power Grid=4;Power Grid Deluxe=4
3J|Järjestä pelit julkaisuvuoden mukaan vanhimmasta uusimpaan.|Catan;Carcassonne;Puerto Rico;Menolippu;Agricola;Dominion;7 Wonders;Splendor;Terraforming Mars;Ark Nova
3J|Järjestä Spiel des Jahres -voittajat vanhimmasta uusimpaan.|Catan;Tikal;Carcassonne;Menolippu;Zooloretto;Dominion;Dixit;Kingdomino;Azul;Cascadia
3J|Järjestä pelit aiheen mukaan muinaisuudesta tulevaisuuteen.|Stone Age;7 Wonders;Concordia;Blood Rage;Carcassonne;Azul;Menolippu;Arkham Horror;Twilight Struggle;Terraforming Mars
4T|Onko peli ollut BoardGameGeekin listan ykkönen?|Gloomhaven;Twilight Struggle;Puerto Rico;Agricola;Brass: Birmingham;Pandemic Legacy: Season 1|Catan;Wingspan;Azul;Scythe
4T|Onko tämä Kennerspiel des Jahres -voittaja?|7 Wonders;Wingspan;Istanbul;Isle of Skye;Paleo;Village|Azul;Agricola;Terraforming Mars;Ark Nova
1T|Onko tämä jokin peli?|Muistipeli;Domino;Jenga;Tammi;Šakki;Bingo|Banaani;Sohva;Talvitakki;Jääkaappi
1V|Mistä eläimestä maatilapelissä on kyse?|Lammas;Lehmä;Kana;Mehiläinen|Villa=1;Lanka villasukkaan=1;Määkiminen=1;Maito=2;Juusto=2;Ammuminen=2;Muna=3;Kotkotus=3;Hunaja=4;Surina=4
2T|Onko väite totta King of Tokyosta?|Pelaajat ovat hirviöitä;Siinä heitetään noppia;Voittoon riittää 20 pistettä;Sydämet parantavat;Kaupungissa saa pisteitä|Siinä viljellään riisiä;Kaikki ovat samaa tiimiä;Siinä ajetaan junalla;Noppia ei käytetä;Peli päättyy šakkimattiin
2T|Heitetäänkö tässä pelissä noppia?|Catan;King of Tokyo;Stone Age;Risk;Arkham Horror|Carcassonne;Azul;Splendor;Menolippu;Dixit
2V|Mistä yhteistyöpelistä vihje kertoo?|Pandemia;Kielletty saari;Arkham Horror;Hanabi|Parannetaan tauteja=1;Rakennetaan tutkimusasemia=1;Lennetään maasta toiseen=1;Maa uppoaa jalkojen alta=2;Kerätään neljä aarretta=2;Paetaan helikopterilla=2;Suljetaan portteja=3;Taistellaan hirviöitä vastaan=3;Omia kortteja ei näe=4;Tehdään ilotulitus=4
3T|Onko väite totta Scythestä?|Siinä on jättimäisiä koneita;Se sijoittuu 1920-luvulle;Siinä kerätään tähtiä;Taide on Jakub Różalskin;Pelaajalla on oma pelilauta|Siinä heitetään paljon noppia;Se sijoittuu avaruuteen;Kaikki ovat samaa tiimiä;Siinä etsitään petturia;Siinä ajetaan junalla
3T|Onko tämä Ark Novan asia?|Eläinkortit;Aitaukset;Suojeluprojektit;Viisi toimintokorttia;Maine|Lohikäärmenopat;Junareitit;Salaiset roolit;Avaruuslaivat;Linnan muurit
3T|Onko väite totta Spirit Islandista?|Pelaajat ovat saaren henkiä;Valloittajat karkotetaan;Se on yhteistyöpeli;Saarella asuu dahaneja;Pelko auttaa voittamaan|Pelaajat ovat valloittajia;Siinä kerätään junia;Siinä heitetään noppaa;Se on vain kahdelle;Se sijoittuu Marsiin
4T|Onko peli Stefan Feldin suunnittelema?|The Castles of Burgundy;Trajan;Bora Bora;Notre Dame;Bonfire;Macao|Tikal;El Grande;Caylus;Orléans
4T|Onko peli Vlaada Chvátilin suunnittelema?|Through the Ages;Galaxy Trucker;Mage Knight;Dungeon Lords;Space Alert;Dungeon Petz|Eclipse;Descent;Root;Tzolk'in
4T|Onko peli Vital Lacerdan suunnittelema?|Lisboa;The Gallerist;Vinhos;On Mars;Kanban;Escape Plan|Ark Nova;Teotihuacan;Great Western Trail;Brass
4T|Oliko Bruno Cathala suunnittelemassa peliä?|Kingdomino;Five Tribes;7 Wonders Duel;Abyss;Mr. Jack;Cyclades|7 Wonders;Splendor;Azul;Takenoko
4T|Onko peli Jamey Stegmaierin suunnittelema?|Scythe;Viticulture;Euphoria;Charterstone;Tapestry|Wingspan;Ark Nova;Root;Everdell;Brass: Birmingham
4T|Onko peli Martin Wallacen suunnittelema?|Brass;Age of Steam;London;Automobile;A Few Acres of Snow|Power Grid;1830;Puerto Rico;Le Havre;Concordia
4T|Onko peli suomalaisen suunnittelema?|Eclipse;Dale of Merchants;Lands of Galzyr;Walnut Grove;Honshu|Flamme Rouge;Nations;Terraforming Mars;Blood Rage;Catan
4T|Onko tämä Terra Mystican kansa?|Noidat;Kääpiöt;Puolituiset;Jättiläiset;Nomadit;Alkemistit|Örkit;Vampyyrit;Merirosvot;Robotit
4T|Onko tämä Scythen valtio tai ryhmä?|Nordic;Polania;Saxony;Crimea;Rusviet;Albion|Gondor;Ravenna;Hacan;Marquise
4T|Onko tämä Rootin ryhmä?|Marquise de Cat;Eyrie Dynasties;Woodland Alliance;Vagabond;Riverfolk Company|Rusviet;Polania;Hacan;Chaos Magicians;Federation of Sol
4T|Onko tämä Puerto Ricon rooli?|Uudisasuttaja;Rakennusmestari;Pormestari;Käsityöläinen;Kauppias;Kapteeni|Ritari;Munkki;Lääkäri;Veturinkuljettaja
4T|Onko hän Arkham Horror -korttipelin tutkija?|Roland Banks;Daisy Walker;"Skids" O'Toole;Agnes Baker;Wendy Adams|Wilbur Whateley;Jonathan Harker;Geralt;Jack Sparrow;Herbert West
4V|Kenen suunnittelema peli on?|Stefan Feld;Vlaada Chvátil;Bruno Cathala;Antoine Bauza;Jamey Stegmaier|The Castles of Burgundy=1;Trajan=1;Galaxy Trucker=2;Mage Knight=2;Kingdomino=3;Five Tribes=3;Takenoko=4;Tokaido=4;Scythe=5;Viticulture=5
4V|Kuka on pelin tekijä?|Donald X. Vaccarino;Elizabeth Hargrave;Isaac Childres;Mathias Wigge;Friedemann Friese|Dominion=1;Kingdom Builder=1;Temporum=1;Wingspan=2;Mariposas=2;Gloomhaven=3;Frosthaven=3;Ark Nova=4;Power Grid=5;Fabled Fruit=5
4V|Minä vuonna peli ilmestyi?|1995;2000;2008;2017|Catan=1;El Grande=1;Carcassonne=2;Taj Mahal=2;Pandemia=3;Dominion=3;Dixit=3;Gloomhaven=4;Azul=4;Spirit Island=4
4V|Kumman saksalaispalkinnon peli voitti?|Spiel des Jahres;Kennerspiel des Jahres|El Grande=1;Tikal=1;Qwirkle=1;Camel Up=1;Cascadia=1;Istanbul=2;Village=2;Wingspan=2;Paleo=2;Isle of Skye=2
4V|Missä maassa peli tapahtuu?|Espanja;Portugali;Yhdysvallat;Englanti;Intia|El Grande=1;Alhambra=1;Lisboa=2;Azul=2;Porto=2;Great Western Trail=3;Menolippu=3;Brass: Birmingham=4;London=4;Jaipur=5
4V|Mistä pelistä tämä termi on?|Agricola;Terraforming Mars;Puerto Rico;Gloomhaven;Twilight Struggle|Kerjäläiskortti=1;Pienet parannukset ja ammatit=1;TR-luku=2;Vihreä laatta nostaa happea=2;Indigo ja tupakka=3;Laivaus Eurooppaan=3;Muokkauskorttien pakka=4;Uupuminen, kun kortit loppuvat=4;DEFCON-mittari=5;Avaruuskilpa ja vallankaappaus=5
4J|Järjestä Kennerspiel-voittajat vanhimmasta uusimpaan.|7 Wonders;Village;Legends of Andor;Istanbul;Broom Service;Isle of Skye;Exit;Wingspan;Paleo;Living Forest
4J|Järjestä Uwe Rosenbergin pelit vanhimmasta uusimpaan.|Bohnanza;Agricola;Le Havre;At the Gates of Loyang;Ora et Labora;Caverna;Patchwork;A Feast for Odin;Nusfjord;Hallertau
4J|Järjestä raskaat pelit vanhimmasta uusimpaan.|1830;Tigris & Euphrates;Puerto Rico;Caylus;Through the Ages;Terra Mystica;Great Western Trail;Gloomhaven;Brass: Birmingham;Ark Nova
4J|Järjestä yhteistyöpelit vanhimmasta uusimpaan.|Arkham Horror, 1. laitos;Taru sormusten herrasta, Knizia;Pandemia;Kielletty saari;Robinson Crusoe;Eldritch Horror;Dead of Winter;Pandemic Legacy;Spirit Island;Sky Team
`;
