/** Täysi kymppi: jalkapallo. Rivin muoto: packs/kymppi.ts. Vaihtuvat asiat on sidottu vuosilukuun. */
export const JALKAPALLO = `
1T|Saako kenttäpelaaja pelata palloa tällä ruumiinosalla?|Jalka;Pää;Reisi;Rinta;Polvi;Vatsa|Käsi;Sormet;Kyynärpää;Ranne
1T|Tarvitaanko tätä jalkapallossa?|Pallo;Maali;Nappulakengät;Säärisuojat;Pilli|Maila;Kypärä;Kori;Kiekko;Luistimet
1T|Onko tämä jalkapallon pelipaikka?|Maalivahti;Puolustaja;Hyökkääjä;Keskikenttäpelaaja;Laitapelaaja|Sieppari;Lukkari;Koppari;Etenijä;Polttaja
1T|Onko tämä jalkapallosana?|Kulmapotku;Rangaistuspotku;Rajaheitto;Paitsio;Maalipotku|Kiekonpudotus;Kolmen pisteen heitto;Kunnari;Ässäsyöttö;Jäähyaitio
1T|Voiko jalkapallossa tehdä maalin näin?|Päällä puskemalla;Rangaistuspotkusta;Vapaapotkusta;Kantapäällä;Oman joukkueen maaliin|Heittämällä käsin;Mailalla lyömällä;Suoraan rajaheitosta;Hyökkääjän nyrkillä;Kantamalla pallon sylissä
1T|Onko tämä suomalainen jalkapalloseura?|HJK;Ilves;SJK;KuPS;FC Inter Turku;VPS|Barcelona;Arsenal;Juventus;Ajax
1T|Kuuluuko tämä pelaajan asuun?|Pelipaita;Shortsit;Polvisukat;Säärisuojat;Pelinumero|Olkasuojat;Rannekello;Solmio;Uimalasit;Huivi
1T|Onko tämä kiellettyä kentällä?|Vastustajan työntäminen;Paidasta vetäminen;Kampittaminen;Pallon lyöminen kädellä;Vastustajan potkaiseminen|Pallon puskeminen;Syöttäminen taaksepäin;Kantapääsyöttö;Pallon pysäyttäminen rinnalla;Harhauttaminen
1T|Onko tämä kuuluisa jalkapalloilija?|Lionel Messi;Cristiano Ronaldo;Pelé;Jari Litmanen;Zlatan Ibrahimović;Kylian Mbappé|Teemu Selänne;Kimi Räikkönen;LeBron James;Roger Federer
1T|Potkitaanko tässä lajissa palloa?|Jalkapallo;Futsal;Rantajalkapallo;Jalkagolf|Käsipallo;Salibandy;Golf;Lentopallo;Keilailu;Tennis
1T|Näkyykö tämä yleensä jalkapallostadionilla?|Katsomo;Tulostaulu;Valonheittimet;Vaihtopenkki;Kulmaliput|Uimarata;Hyppyrimäki;Jäähyaitio;Koripallokori;Keilarata
1T|Onko väite totta rangaistuspotkusta?|Pallo on pisteellä;Maalivahti seisoo maaliviivalla;Yksi pelaaja potkaisee;Tuomari puhaltaa pilliin;Siitä voi tehdä maalin|Pallo heitetään;Maali on tyhjä;Pelissä on kaksi palloa;Potkija pitää silmiä kiinni;Kaikki potkaisevat yhtä aikaa
1T|Onko tämä hyvä tapa jalkapallokentällä?|Vastustajan kättely;Kaverin kannustaminen;Pallon palauttaminen;Kaatuneen auttaminen ylös;Tuomarin kuunteleminen|Tuomarille huutaminen;Paidasta repiminen;Kaverin moittiminen;Pallon piilottaminen;Kentältä karkaaminen
1V|Minkä värinen maan pelipaita yleensä on?|Keltainen;Sininen;Punainen;Oranssi;Valkoinen|Brasilia=1;Ruotsi=1;Ukraina=1;Ranska=2;Italia=2;Espanja=3;Belgia=3;Portugali=3;Hollanti=4;Saksa=5
1V|Kenen tehtävä tämä on?|Maalivahti;Tuomari;Valmentaja;Yleisö|Torjuu laukaukset käsillä=1;Vartioi maalia=1;Puhaltaa pilliin=2;Näyttää keltaisen kortin=2;Katsoo kelloa ja lopettaa pelin=2;Valitsee avauskokoonpanon=3;Päättää vaihdoista=3;Suunnittelee treenit=3;Laulaa katsomossa=4;Heiluttaa kannatushuiveja=4
1V|Montako näitä on kentällä tavallisessa ottelussa?|1;2;4;22|Erotuomari=1;Keskiympyrä=1;Keskiviiva=1;Maali=2;Maalivahti=2;Rangaistusalue=2;Joukkue=2;Kulmalippu=3;Kulmakaari=3;Pelaaja=4
1V|Missä maanosassa jalkapallomaa on?|Eurooppa;Etelä-Amerikka;Afrikka;Aasia|Ranska=1;Saksa=1;Suomi=1;Brasilia=2;Argentiina=2;Uruguay=2;Marokko=3;Egypti=3;Japani=4;Etelä-Korea=4
1V|Mihin lajiin tämä kuuluu?|Jalkapallo;Jääkiekko;Tennis;Koripallo|Nappulakengät=1;Kulmaliput=1;Kiekko=2;Luistimet=2;Jäähyaitio=2;Maila, jossa on jänteet=3;Karvapintainen pallo=3;Syöttöruutu=3;Korirengas=4;Levy korin takana=4
1V|Mistä varusteesta puhutaan?|Pallo;Maali;Pilli;Kengät|Se on pyöreä=1;Sitä potkitaan=1;Siihen pumpataan ilmaa=1;Siinä on tolpat ja rima=2;Siinä on verkko=2;Maalivahti vartioi sitä=2;Sillä aloitetaan peli=3;Tuomari pitää sitä suussa=3;Niissä on nauhat=4;Niiden pohjassa on nappulat=4
1J|Järjestä ottelun tapahtumat alusta loppuun.|Joukkueet vaihtavat vaatteet;Alkulämmittely;Joukkueet kävelevät riviin;Kapteenit arpovat puolet;Aloituspotku;Ensimmäinen puoliaika;Tauko;Toinen puoliaika;Päätösvihellys;Kättely
1J|Järjestä pelaajan elämä alusta loppuun.|Oppii kävelemään;Potkii palloa pihalla;Aloittaa juniorijoukkueessa;Pelaa nuorten maajoukkueessa;Saa ammattilaissopimuksen;Pelaa aikuisten MM-kisoissa;Lopettaa pelaamisen;Aloittaa valmentajana;Jää eläkkeelle;Muistelee uraansa kiikkutuolissa
2T|Pitääkö sääntö paikkansa?|Ottelu kestää 90 minuuttia;Maalivahti saa käyttää käsiä;Punainen kortti poistaa pelistä;Kaksi keltaista on punainen;Paitsiosta tulee vapaapotku|Maali on kahden pisteen arvoinen;Rajaheitto tehdään jalalla;Kulmapotku annetaan maalista;Omalla puolella voi olla paitsio;Joukkueessa on 12 kenttäpelaajaa
2T|Onko tämä mahdollinen ryhmitys, kun maalivahtia ei lasketa?|4-4-2;4-3-3;3-5-2;4-2-3-1;5-3-2;3-4-3|4-4-3;5-4-2;3-3-3;4-5-2
2T|Onko pelaaja pelannut Suomen miesten maajoukkueessa?|Teemu Pukki;Jari Litmanen;Sami Hyypiä;Lukáš Hrádecký;Mikael Forssell;Glen Kamara|Zlatan Ibrahimović;Martin Ødegaard;Ragnar Klavan;Peter Schmeichel
2T|Onko pelaaja brasilialainen?|Pelé;Ronaldinho;Neymar;Kaká;Roberto Carlos;Vinícius Júnior|Luis Suárez;Diego Maradona;Luís Figo;Lionel Messi
2T|Onko hän maalivahti?|Manuel Neuer;Gianluigi Buffon;Lukáš Hrádecký;Iker Casillas;Peter Schmeichel;Thibaut Courtois|Sergio Ramos;Sami Hyypiä;Toni Kroos;Harry Kane
2T|Onko tämä englantilainen seura?|Liverpool;Everton;Aston Villa;Leeds United;Newcastle;Wolverhampton|Celtic;Rangers;Ajax;Porto
2T|Onko tämä italialainen seura?|Juventus;Inter;Napoli;Atalanta;Fiorentina;Lazio|Sevilla;Benfica;Marseille;Schalke
2T|Onko tämä espanjalainen seura?|Barcelona;Valencia;Real Betis;Villarreal;Athletic Bilbao|Porto;Juventus;Sporting;Lyon;Ajax
2T|Onko hän tunnettu jalkapallovalmentajana?|José Mourinho;Pep Guardiola;Alex Ferguson;Arsène Wenger;Jürgen Klopp;Markku Kanerva|Phil Jackson;Curt Lindström;Scotty Bowman;Patrick Mouratoglou
2T|Onko hän jalkapalloilija?|Marta;Alexia Putellas;Megan Rapinoe;Linda Sällström;Aitana Bonmatí|Serena Williams;Simone Biles;Mikaela Shiffrin;Krista Pärmäkoski;Naomi Osaka
2T|Liittyykö tämä erityisesti maalivahtiin?|Torjunta;Hanskat;Nollapeli;Maalipotku;Pallon nyrkkeily|Hattutemppu;Rajaheitto;Vilttiketju;Laitapelaaja;Keskitys
2T|Onko väite totta Jari Litmasesta?|Lempinimi on Kuningas;Hän pelasi Ajaxissa;Hän on kotoisin Lahdesta;Hän pelasi Barcelonassa;Hän pelasi numerolla 10|Hän oli maalivahti;Hän voitti MM-kultaa;Hän pelasi Real Madridissa;Hän pelasi NHL:ssä;Hän valmensi Brasiliaa
2T|Onko väite totta Lionel Messistä?|Hän on Argentiinasta;Hän on vasenjalkainen;Hän pelasi Barcelonassa;Hän voitti MM-kultaa 2022;Hän siirtyi Miamiin|Hän on maalivahti;Hän pelasi Real Madridissa;Hän syntyi Portugalissa;Hän voitti MM-kultaa 2014;Hän on kaksimetrinen
2T|Onko väite totta Cristiano Ronaldosta?|Hän on Portugalista;Hän syntyi Madeiralla;Hän pelasi Juventuksessa;Hänen lempinimensä on CR7;Hän voitti EM-kultaa 2016|Hän on Brasiliasta;Hän pelasi Barcelonassa;Hän voitti MM-kultaa 2018;Hän on maalivahti;Hän pelasi Liverpoolissa
2T|Onko tämä merkitty jalkapallokentälle?|Keskiympyrä;Rangaistuspiste;Maalialue;Kulmakaari;Keskiviiva|Siniviiva;Kolmen pisteen kaari;Syöttöruutu;Vapaaheittoviiva;Ponnistuslankku
2T|Onko tämä peli, elokuva tai sarja jalkapallosta?|Ted Lasso;Bend It Like Beckham;FIFA 98;Football Manager;Pro Evolution Soccer|Space Jam;Rocky;Moneyball;Cool Runnings;Tony Hawk's Pro Skater
2V|Minkä maan seura tämä on?|Englanti;Espanja;Italia;Saksa|Liverpool=1;Everton=1;Tottenham=1;Barcelona=2;Valencia=2;Juventus=3;Napoli=3;Inter=3;Dortmund=4;Bayern München=4
2V|Mitä väriä seuran kotipaidassa on eniten?|Punainen;Sininen;Valkoinen|Liverpool=1;Manchester United=1;Bayern München=1;Arsenal=1;Chelsea=2;Everton=2;Leicester City=2;Real Madrid=3;Tottenham=3;Fulham=3
2V|Minkä maan pelaaja hän on?|Argentiina;Brasilia;Portugali;Ranska|Lionel Messi=1;Diego Maradona=1;Pelé=2;Neymar=2;Ronaldinho=2;Cristiano Ronaldo=3;Luís Figo=3;Zinédine Zidane=4;Kylian Mbappé=4;Thierry Henry=4
2V|Miten peli jatkuu?|Rajaheitto;Kulmapotku;Maalipotku;Vapaapotku;Rangaistuspotku|Pallo vieri sivurajan yli=1;Pallo lensi katsomoon sivulta=1;Puolustaja potkaisi päädyn yli=2;Maalivahti torjui päädyn yli=2;Hyökkääjä potkaisi päädyn yli=3;Laukaus meni maalin ohi=3;Hyökkääjä oli paitsiossa=4;Kampitus keskikentällä=4;Puolustaja kampitti boksissa=5;Puolustajan käsivirhe boksissa=5
2V|Mihin kilpailuun tämä liittyy?|MM-kisat;Mestarien liiga;Premier League|Maajoukkueet pelaavat=1;FIFA järjestää=1;Ensimmäiset pelattiin Uruguayssa=1;Voittaja saa tähden paitaan=1;Pokaalissa on isot korvat=2;Euroopan parhaat seurat=2;UEFA järjestää=2;Englannin pääsarja=3;Mukana on 20 seuraa=3;Pelejä on tapaninpäivänä=3
2J|Järjestä kentän kohdat omasta päädystä toiseen päätyyn.|Oma maaliviiva;Oma rangaistuspiste;Oman boksin raja;Oman puolen keskikohta;Keskiviiva;Keskiympyrän kaukaisin reuna;Vastustajan boksin raja;Vastustajan rangaistuspiste;Vastustajan maalialueen raja;Vastustajan maaliviiva
2J|Järjestä vähimmistä sarjapisteistä enimpiin.|Pelkkiä tappioita;1 tasapeli;2 tasapeliä;1 voitto;1 voitto ja 1 tasapeli;1 voitto ja 2 tasapeliä;2 voittoa;2 voittoa ja 1 tasapeli;3 voittoa;3 voittoa ja 1 tasapeli
3T|Onko maa voittanut miesten EM-kultaa vuoteen 2024 mennessä?|Tanska;Kreikka;Portugali;Hollanti;Ranska;Italia|Englanti;Belgia;Ruotsi;Kroatia
3T|Onko pelaaja voittanut Kultaisen pallon vuoteen 2024 mennessä?|Lionel Messi;Luka Modrić;Kaká;Karim Benzema;Ronaldinho;Michael Owen|Andrés Iniesta;Thierry Henry;David Beckham;Paolo Maldini
3T|Onko seura Lontoosta?|Arsenal;Chelsea;Tottenham;West Ham;Crystal Palace;Fulham|Everton;Aston Villa;Leeds;Newcastle
3T|Pelattiinko maassa miesten MM-kisat vuosina 1990–2022?|Italia;Yhdysvallat;Ranska;Japani;Saksa;Brasilia|Englanti;Espanja;Argentiina;Portugali
3T|Onko pelaaja pelannut Manchester Unitedissa?|David Beckham;Wayne Rooney;Cristiano Ronaldo;Eric Cantona;Ryan Giggs;Zlatan Ibrahimović|Thierry Henry;Steven Gerrard;Frank Lampard;Alan Shearer
3T|Onko pelaaja pelannut Barcelonassa?|Lionel Messi;Ronaldinho;Diego Maradona;Johan Cruyff;Thierry Henry;Jari Litmanen|Kaká;Zinédine Zidane;David Beckham;Francesco Totti
3T|Onko pelaaja pelannut Real Madridissa?|Zinédine Zidane;David Beckham;Luís Figo;Cristiano Ronaldo;Kaká;Alfredo Di Stéfano|Lionel Messi;Xavi;Wayne Rooney;Francesco Totti
3T|Onko tämä saksalainen seura?|Werder Bremen;Schalke 04;Hoffenheim;Mainz 05;Hertha;Wolfsburg|Salzburg;Basel;Feyenoord;Anderlecht
3T|Onko väite totta miesten MM-kisoista 1930–2022?|Brasilialla on viisi mestaruutta;Italialla on neljä mestaruutta;Kisat ovat neljän vuoden välein;Ensimmäinen mestari oli Uruguay;Pelé voitti kultaa kolmesti|Hollannilla on yksi mestaruus;Kisat pelattiin vuonna 1942;Ensimmäinen isäntä oli Brasilia;Suomi on pelannut kisoissa;Kroatialla on yksi mestaruus
3T|Onko tämä UEFA:n kilpailu?|Mestarien liiga;Eurooppa-liiga;Konferenssiliiga;EM-kisat;Kansojen liiga|Copa América;Premier League;Veikkausliiga;FA Cup;Afrikan mestaruuskisat
3T|Voittiko pelaaja MM-kultaa vuonna 2022?|Lionel Messi;Ángel Di María;Emiliano Martínez;Julián Álvarez;Enzo Fernández|Sergio Agüero;Gabriel Batistuta;Kylian Mbappé;Neymar;Luka Modrić
3T|Kuuluiko pelaaja Suomen joukkueeseen EM-kisoissa 2021?|Teemu Pukki;Joel Pohjanpalo;Lukáš Hrádecký;Tim Sparv;Paulus Arajuuri;Glen Kamara|Jari Litmanen;Sami Hyypiä;Mikael Forssell;Antti Niemi
3T|Onko pelaaja voittanut MM-kultaa vuoteen 2022 mennessä?|Zinédine Zidane;Andrés Iniesta;Kylian Mbappé;Ronaldinho;Fabio Cannavaro;Miroslav Klose|Johan Cruyff;Cristiano Ronaldo;Paolo Maldini;Michel Platini
3T|Onko pelaaja italialainen?|Andrea Pirlo;Alessandro Del Piero;Roberto Baggio;Francesco Totti;Giorgio Chiellini;Mario Balotelli|Toni Kroos;Fernando Torres;Gonzalo Higuaín;Andrés Iniesta
3T|Onko pelaaja saksalainen?|Thomas Müller;Michael Ballack;Lothar Matthäus;Mesut Özil;Oliver Kahn;Jürgen Klinsmann|Arjen Robben;David Alaba;Robert Lewandowski;Franck Ribéry
3V|Mistä maasta seura tulee?|Hollanti;Portugali;Ranska;Skotlanti;Turkki|Ajax=1;Feyenoord=1;PSV=1;Benfica=2;Porto=2;Marseille=3;Lyon=3;Celtic=4;Rangers=4;Galatasaray=5
3V|Mistä maasta pelaaja on?|Hollanti;Saksa;Italia;Espanja|Johan Cruyff=1;Marco van Basten=1;Dennis Bergkamp=1;Franz Beckenbauer=2;Toni Kroos=2;Paolo Maldini=3;Gianluigi Buffon=3;Roberto Baggio=3;Andrés Iniesta=4;Sergio Ramos=4
3V|Mistä maasta tähtipelaaja on?|Norja;Belgia;Kroatia;Puola;Egypti|Erling Haaland=1;Martin Ødegaard=1;Kevin De Bruyne=2;Eden Hazard=2;Romelu Lukaku=2;Luka Modrić=3;Ivan Rakitić=3;Robert Lewandowski=4;Wojciech Szczęsny=4;Mohamed Salah=5
3V|Mistä Pohjoismaasta pelaaja on?|Ruotsi;Tanska;Norja;Islanti|Zlatan Ibrahimović=1;Henrik Larsson=1;Fredrik Ljungberg=1;Michael Laudrup=2;Christian Eriksen=2;Peter Schmeichel=2;Ole Gunnar Solskjær=3;John Arne Riise=3;Eiður Guðjohnsen=4;Gylfi Sigurðsson=4
3V|Mistä Etelä-Amerikan maasta pelaaja on?|Uruguay;Kolumbia;Chile;Brasilia;Argentiina|Luis Suárez=1;Edinson Cavani=1;James Rodríguez=2;Radamel Falcao=2;Carlos Valderrama=2;Alexis Sánchez=3;Arturo Vidal=3;Rivaldo=4;Romário=4;Sergio Agüero=5
3V|Mistä kaupungista seura on?|Lontoo;Istanbul;Lissabon;Ateena;Buenos Aires|Arsenal=1;Chelsea=1;Galatasaray=2;Fenerbahçe=2;Beşiktaş=2;Benfica=3;Sporting=3;Panathinaikos=4;AEK=4;Boca Juniors=5
3V|Missä kaupungissa stadion on?|Lontoo;Madrid;Milano;Manchester;Barcelona|Wembley=1;Emirates Stadium=1;Stamford Bridge=1;Craven Cottage=1;Santiago Bernabéu=2;Metropolitano=2;San Siro=3;Old Trafford=4;Etihad Stadium=4;Camp Nou=5
3V|Missä maassa stadion sijaitsee?|Englanti;Saksa;Espanja;Italia;Brasilia|Anfield=1;Villa Park=1;St James' Park=1;Allianz Arena=2;Signal Iduna Park=2;Mestalla=3;San Mamés=3;Stadio Olimpico=4;San Siro=4;Maracanã=5
3V|Missä suomalaisessa kaupungissa seura on?|Helsinki;Tampere;Turku;Seinäjoki;Kuopio|HJK=1;HIFK=1;Gnistan=1;Atlantis=1;Ilves=2;TPV=2;TPS=3;Inter=3;SJK=4;KuPS=5
3V|Mikä on pelaajan pelipaikka?|Maalivahti;Puolustaja;Keskikenttä;Hyökkääjä|Manuel Neuer=1;Iker Casillas=1;Gianluigi Buffon=1;Virgil van Dijk=2;Sergio Ramos=2;Xavi=3;Toni Kroos=3;Robert Lewandowski=4;Erling Haaland=4;Harry Kane=4
3V|Minkä maan sarja tämä on?|Englanti;Saksa;Italia;Espanja;Ranska|Premier League=1;Championship=1;League One=1;Bundesliga=2;2. Bundesliga=2;Serie A=3;Serie B=3;La Liga=4;Segunda División=4;Ligue 1=5
3V|Mihin termi liittyy?|Laukaus;Syöttö;Harhautus;Puolustus|Volee=1;Saksipotku=1;Kudin=1;Keskitys=2;Seinäsyöttö=2;Läpisyöttö=2;Länget=3;Marseillen ruletti=3;Liukutaklaus=4;Muuri=4
3V|Mikä eläin on joukkueen tunnuksessa?|Leijona;Kotka;Kukko|Englanti=1;Chelsea=1;Hollanti=1;Aston Villa=1;Crystal Palace=2;Benfica=2;Lazio=2;Puola=2;Ranska=3;Tottenham=3
3J|Järjestä pallot pienimmästä suurimpaan.|Marmorikuula;Pöytätennispallo;Golfpallo;Tennispallo;Käsipallo;Futsalpallo;Lentopallo;Jalkapallo;Koripallo;Jumppapallo
3J|Järjestä mitat lyhyimmästä pisimpään.|Nappulakengän pituus;Kulmalipun korkeus;Maalin korkeus;Maalin leveys;Rangaistuspotkun matka;Rangaistusalueen syvyys;Keskiympyrän halkaisija;Rangaistusalueen leveys;Kentän leveys;Kentän pituus
3J|Järjestä MM-kisojen isännät vanhimmasta uusimpaan.|Uruguay;Ruotsi;Chile;Englanti;Argentiina;Espanja;Etelä-Korea ja Japani;Etelä-Afrikka;Venäjä;Qatar
3J|Järjestä pelaajat vanhimmasta nuorimpaan.|Pelé;Johan Cruyff;Michel Platini;Diego Maradona;Jari Litmanen;David Beckham;Cristiano Ronaldo;Neymar;Kylian Mbappé;Lamine Yamal
4T|Onko maa pelannut miesten MM-finaalissa vuoteen 2022 mennessä?|Ruotsi;Unkari;Hollanti;Kroatia;Tšekkoslovakia;Italia|Portugali;Belgia;Puola;Meksiko
4T|Voittiko pelaaja Kultaisen pallon 1900-luvulla?|George Best;Lev Jašin;Marco van Basten;George Weah;Franz Beckenbauer;Eusébio|Dennis Bergkamp;Eric Cantona;Paolo Maldini;Gary Lineker
4T|Voittiko seura Euroopan mestaruuden vuoteen 2025 mennessä?|Nottingham Forest;Ajax;Steaua Bukarest;Porto;Aston Villa;Hampuri|Arsenal;Atlético Madrid;Valencia;Roma
4T|Onko pelaaja pelannut AC Milanissa?|Paolo Maldini;Kaká;Ruud Gullit;Andri Ševtšenko;George Weah;Zlatan Ibrahimović|Francesco Totti;Alessandro Del Piero;Javier Zanetti;Diego Maradona
4T|Onko pelaaja pelannut Arsenalissa?|Thierry Henry;Dennis Bergkamp;Patrick Vieira;Cesc Fàbregas;Tony Adams;Robin van Persie|Didier Drogba;Gianfranco Zola;Eric Cantona;Steven Gerrard
4T|Onko pelaaja pelannut Liverpoolissa?|Steven Gerrard;Sami Hyypiä;Jari Litmanen;Fernando Torres;Kenny Dalglish;Mohamed Salah|Wayne Rooney;John Terry;Ryan Giggs;Alan Shearer
4T|Onko tämä maajoukkueen lempinimi?|Huuhkajat;Les Bleus;La Albiceleste;Three Lions;Oranje;Super Eagles|The Gunners;I Rossoneri;The Toffees;Los Blancos
4T|Onko maa voittanut naisten MM-kultaa vuoteen 2023 mennessä?|Yhdysvallat;Saksa;Norja;Japani;Espanja|Ruotsi;Englanti;Brasilia;Kiina;Hollanti
4T|Onko tämä MM-kisojen virallisen pallon nimi?|Tango;Telstar;Jabulani;Brazuca;Azteca;Fevernova|Vuvuzela;Footix;Naranjito;Zakumi
4T|Onko maassa pelattu miesten EM-kisojen lopputurnaus?|Ruotsi;Portugali;Englanti;Belgia;Puola;Itävalta|Kreikka;Norja;Kroatia;Irlanti
4T|Onko hän tunnettu erotuomarina?|Pierluigi Collina;Howard Webb;Björn Kuipers;Markus Merk;Stéphanie Frappart|Fabio Capello;Roy Hodgson;Didier Deschamps;Sepp Blatter;Michel Platini
4V|Mistä maasta tämä seura on?|Belgia;Kreikka;Kroatia;Serbia;Itävalta|Anderlecht=1;Club Brugge=1;Genk=1;Olympiakos=2;Panathinaikos=2;Hajduk Split=3;Dinamo Zagreb=3;Partizan=4;Salzburg=5;Sturm Graz=5
4V|Mikä maa voitti miesten MM-kultaa tänä vuonna?|Brasilia;Saksa;Italia;Argentiina;Ranska|1970=1;1994=1;2002=1;1990=2;2014=2;1982=3;2006=3;1978=4;2022=4;2018=5
4V|Missä maassa pelattiin tämän vuoden miesten MM-kisat?|Italia;Meksiko;Ranska;Saksa;Brasilia|1934=1;1990=1;1970=2;1986=2;1938=3;1998=3;1974=4;2006=4;1950=5;2014=5
4V|Minkä maan legenda pelaaja on?|Unkari;Uruguay;Bulgaria;Romania;Pohjois-Irlanti|Ferenc Puskás=1;Sándor Kocsis=1;Diego Forlán=2;Enzo Francescoli=2;Obdulio Varela=2;Hristo Stoitškov=3;Dimitar Berbatov=3;Gheorghe Hagi=4;Gheorghe Popescu=4;George Best=5
4V|Mistä Afrikan maasta pelaaja on?|Norsunluurannikko;Kamerun;Nigeria;Ghana;Senegal|Didier Drogba=1;Yaya Touré=1;Samuel Eto'o=2;Roger Milla=2;Jay-Jay Okocha=3;Nwankwo Kanu=3;Michael Essien=4;Abédi Pelé=4;Sadio Mané=5;El Hadji Diouf=5
4V|Millä paikalla legenda pelasi?|Maalivahti;Puolustaja;Keskikenttä;Hyökkääjä|Lev Jašin=1;Dino Zoff=1;Oliver Kahn=1;Franco Baresi=2;Cafu=2;Roberto Carlos=2;Claude Makélélé=3;Andrea Pirlo=3;Gerd Müller=4;Just Fontaine=4
4V|Mistä maasta naispelaaja on?|Brasilia;Yhdysvallat;Espanja;Norja;Suomi|Marta=1;Formiga=1;Megan Rapinoe=2;Alex Morgan=2;Mia Hamm=2;Alexia Putellas=3;Aitana Bonmatí=3;Ada Hegerberg=4;Linda Sällström=5;Tinja-Riikka Korpela=5
4V|Mistä maasta valmentaja on?|Portugali;Saksa;Italia;Espanja;Skotlanti|José Mourinho=1;Jürgen Klopp=2;Hansi Flick=2;Joachim Löw=2;Carlo Ancelotti=3;Antonio Conte=3;Pep Guardiola=4;Rafael Benítez=4;Alex Ferguson=5;Bill Shankly=5
4V|Minkä maanosan mestaruudesta maa pelaa?|Eurooppa;Etelä-Amerikka;Afrikka;Aasia|Israel=1;Turkki=1;Kazakstan=1;Kolumbia=2;Bolivia=2;Tunisia=3;Senegal=3;Australia=4;Saudi-Arabia=4;Iran=4
4J|Järjestä MM-finaalit vanhimmasta uusimpaan.|Uruguay – Argentiina;Länsi-Saksa – Unkari;Brasilia – Ruotsi;Englanti – Länsi-Saksa;Länsi-Saksa – Hollanti;Argentiina – Hollanti;Ranska – Brasilia;Italia – Ranska;Espanja – Hollanti;Ranska – Kroatia
4J|Järjestä seurat perustamisvuoden mukaan vanhimmasta nuorimpaan.|Notts County;Sheffield Wednesday;Everton;Arsenal;Liverpool;Juventus;Barcelona;Real Madrid;Chelsea;Paris Saint-Germain
4J|Järjestä suomalaisseurat vanhimmasta nuorimpaan.|HIFK;HJK;TPS;KuPS;VPS;Ilves;Haka;MYPA;FC Inter Turku;SJK
4J|Järjestä MM-finaalien pelipaikat vanhimmasta uusimpaan.|Montevideo;Bern;Tukholma;Santiago;Lontoo;Buenos Aires;Madrid;Los Angeles;Jokohama;Johannesburg
4J|Järjestä MM-kisojen maalikuninkaat vanhimmasta uusimpaan.|Just Fontaine;Eusébio;Gerd Müller;Mario Kempes;Paolo Rossi;Gary Lineker;Davor Šuker;Ronaldo;Miroslav Klose;Kylian Mbappé
4J|Järjestä Kultaisen pallon voittajat vanhimmasta uusimpaan.|Stanley Matthews;George Best;Michel Platini;Marco van Basten;Roberto Baggio;Zinédine Zidane;Ronaldinho;Kaká;Luka Modrić;Karim Benzema
`;
