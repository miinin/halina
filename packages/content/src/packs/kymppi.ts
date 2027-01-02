import type { KymppiItem } from '@halina/engine';

/**
 * Täyden kympin kysymykset. Jokaisella rivillä on tasan kymmenen kohtaa ja * alussa tarkoittaa, että kysymys sopii lapselle.
 * Peli sekoittaa kohtien järjestyksen. Kaikki ovat pysyviä faktoja: ei ennätyksiä tai tilastoja, jotka vaihtuvat.
 * - TOTTA: kysymys|kyllä-kohdat|ei-kohdat
 * - VALINTA: kysymys|vaihtoehdot|kohta=vaihtoehdon numero
 * - JARJESTYS: kysymys|kohdat oikeassa järjestyksessä
 */
const TOTTA = `
*Onko eläin nisäkäs?|Delfiini;Lepakko;Valas;Siili;Nokkaeläin|Pingviini;Hai;Kilpikonna;Krokotiili;Pöllö
*Osaako lintu lentää?|Kurki;Joutsen;Pöllö;Haikara;Flamingo;Riikinkukko|Pingviini;Strutsi;Emu;Kiivi
Onko maa saarivaltio?|Islanti;Japani;Kuuba;Madagaskar;Malta;Sri Lanka|Norja;Vietnam;Portugali;Panama
Kuuluuko maa Euroopan unioniin?|Viro;Irlanti;Kypros;Kroatia;Malta|Norja;Sveitsi;Islanti;Britannia;Serbia
Maksetaanko maassa euroilla?|Kroatia;Slovakia;Kreikka;Viro;Irlanti;Itävalta|Ruotsi;Tanska;Puola;Tšekki
Onko maalla kuningas tai kuningatar?|Ruotsi;Norja;Tanska;Hollanti;Belgia;Espanja|Ranska;Italia;Kreikka;Portugali
Ajetaanko maassa tien vasenta puolta?|Britannia;Japani;Australia;Intia;Irlanti;Thaimaa|Ranska;Islanti;Kanada;Etelä-Korea
Onko kaupunki maansa pääkaupunki?|Canberra;Ottawa;Lissabon;Wien;Nairobi|Sydney;New York;Barcelona;Istanbul;Rio de Janeiro
Onko kaupunki meren rannalla?|Vaasa;Oulu;Kotka;Hanko;Rauma|Tampere;Jyväskylä;Kuopio;Joensuu;Lahti
*Onko eläin hyönteinen?|Leppäkerttu;Muurahainen;Kärpänen;Perhonen;Sudenkorento;Mehiläinen|Hämähäkki;Etana;Kastemato;Tuhatjalkainen
*Kasvaako tämä puussa?|Omena;Kirsikka;Appelsiini;Kookospähkinä;Päärynä;Oliivi|Ananas;Mansikka;Porkkana;Vesimeloni
*Kasvaako tämä maan alla?|Porkkana;Peruna;Punajuuri;Maapähkinä;Lanttu;Retiisi|Kurkku;Kurpitsa;Herne;Tomaatti
*Onko maan lipussa punaista?|Tanska;Japani;Norja;Italia;Kanada;Sveitsi|Suomi;Ruotsi;Kreikka;Ukraina
*Onko maan lipussa risti?|Suomi;Ruotsi;Sveitsi;Kreikka;Islanti;Britannia|Ranska;Japani;Brasilia;Saksa
Soitetaanko soitinta jousella?|Viulu;Sello;Alttoviulu;Kontrabasso;Jouhikko|Kantele;Harppu;Mandoliini;Banjo;Balalaikka
*Soitetaanko soitinta puhaltamalla?|Huilu;Trumpetti;Klarinetti;Saksofoni;Nokkahuilu;Tuuba|Viulu;Piano;Rumpu;Kitara
*Viettääkö eläin talven unessa tai horroksessa?|Siili;Karhu;Mäyrä;Lepakko;Kyykäärme;Sammakko|Hirvi;Jänis;Kettu;Poro
Onko eläin kissaeläin?|Leijona;Tiikeri;Ilves;Gepardi;Puuma;Jaguaari|Hyeena;Susi;Supikoira;Mangusti
*Asuuko hahmo Muumilaaksossa?|Nuuskamuikkunen;Pikku Myy;Hemuli;Nipsu;Haisuli;Niisku|Uppo-Nalle;Hessu Hopo;Katto-Kassinen;Rölli
*Onko hahmo Astrid Lindgrenin keksimä?|Peppi Pitkätossu;Vaahteramäen Eemeli;Ronja Ryövärintytär;Katto-Kassinen;Marikki|Muumipeikko;Risto Räppääjä;Heidi;Pinokkio;Nalle Puh
*Onko tämä planeetta?|Venus;Mars;Saturnus;Neptunus;Uranus;Merkurius|Pluto;Kuu;Aurinko;Pohjantähti
Onko tämä alkuaine?|Rauta;Kulta;Happi;Hiili;Helium;Rikki|Teräs;Vesi;Pronssi;Ruokasuola
Onko luku alkuluku?|2;13;17;29;31|1;9;21;27;51
Onko luku jaollinen kolmella?|27;51;72;111;123|29;44;71;100;203
*Onko luku parillinen?|4;18;36;50;92|7;15;33;49;81
Onko maa voittanut Euroviisut vuoteen 2025 mennessä?|Suomi;Viro;Ukraina;Portugali;Ruotsi;Latvia|Islanti;Kypros;Malta;Liettua
Onko maa voittanut jalkapallon miesten MM-kultaa vuoteen 2022 mennessä?|Brasilia;Uruguay;Argentiina;Ranska;Italia;Englanti|Hollanti;Portugali;Belgia;Kroatia
Kuuluuko laji talviolympialaisiin?|Curling;Ampumahiihto;Mäkihyppy;Kelkkailu;Taitoluistelu;Pikaluistelu|Jääpallo;Avantouinti;Salibandy;Eukonkanto
Onko tämä Suomen kansallissymboli?|Karhu;Laulujoutsen;Kielo;Rauduskoivu;Ahven;Graniitti|Hirvi;Hauki;Kuusi;Kurki
Onko joki Euroopassa?|Tonava;Rein;Volga;Seine;Thames;Kemijoki|Niili;Amazon;Mississippi;Ganges
Onko kasvi myrkyllinen?|Kielo;Sudenmarja;Näsiä;Myrkkykatko;Sormustinkukka|Voikukka;Nokkonen;Apila;Vadelma;Kaura
Onko tämä juusto?|Brie;Gouda;Feta;Halloumi;Emmental;Ricotta|Tofu;Salami;Hummus;Pesto
Onko tämä pastalaatu?|Penne;Farfalle;Fusilli;Tagliatelle;Orzo;Rigatoni|Risotto;Polenta;Bruschetta;Focaccia
Onko tämä tanssi?|Tango;Humppa;Jenkka;Salsa;Foksi;Masurkka|Sonaatti;Karaoke;Balladi;Etydi
*Onko sana sama myös takaperin luettuna?|Saippuakauppias;Anna;Niin;Syys;Autioitua|Mummo;Pappa;Kukko;Lelu;Hirvi
*Riimittyykö sana sanaan talo?|Valo;Jalo;Palo;Halo;Salo|Tila;Talvi;Kala;Lato;Tuoli
*Onko tämä kala?|Hauki;Merihevonen;Ankerias;Hai;Lohi;Rausku|Delfiini;Meritähti;Mustekala;Rapu
*Muniiko eläin?|Kana;Kilpikonna;Nokkaeläin;Krokotiili;Pingviini;Sammakko|Lepakko;Delfiini;Siili;Orava
*Onko elokuva Disneyn tekemä?|Leijonakuningas;Frozen;Bambi;Dumbo;Aladdin|Shrek;Madagascar;Kung Fu Panda;Itse ilkimys;Trollit
Onko henkilö ollut Suomen presidentti?|Tarja Halonen;Urho Kekkonen;Mauno Koivisto;P. E. Svinhufvud;Risto Ryti;Kyösti Kallio|Paavo Lipponen;Elisabeth Rehn;Väinö Tanner;Esko Aho
Onko henkilö saanut Nobelin palkinnon?|Marie Curie;Albert Einstein;Martti Ahtisaari;F. E. Sillanpää;A. I. Virtanen;Bob Dylan|Väinö Linna;Nikola Tesla;Mahatma Gandhi;Stephen Hawking
Kirjoittiko Aleksis Kivi teoksen?|Seitsemän veljestä;Nummisuutarit;Kihlaus;Kullervo;Yö ja päivä|Tuntematon sotilas;Kalevala;Juha;Rautatie;Putkinotko
Onko hahmo Kalevalasta?|Väinämöinen;Louhi;Aino;Lemminkäinen;Ilmarinen;Kullervo|Jukolan Juhani;Vänrikki Stool;Lalli;Antero Rokka
Kuuluuko saari Kreikkaan?|Kreeta;Rodos;Kos;Santorini;Korfu|Sisilia;Ibiza;Malta;Mallorca;Madeira
Onko kaupunki Italiassa?|Milano;Napoli;Bologna;Verona;Genova|Nizza;Barcelona;Geneve;Dubrovnik;Marseille
Onko maa Afrikassa?|Egypti;Kenia;Marokko;Ghana;Etiopia;Namibia|Jemen;Peru;Nepal;Jamaika
Onko maalla merenrantaa?|Belgia;Slovenia;Romania;Irak|Sveitsi;Itävalta;Unkari;Tšekki;Bolivia;Mongolia
*Elääkö eläin villinä Suomessa?|Ahma;Ilves;Naali;Majava;Liito-orava;Saimaannorppa|Jääkarhu;Pesukarhu;Haisunäätä;Murmeli
*Uppoaako esine veteen?|Kivi;Kolikko;Rautanaula;Teräslusikka;Kultasormus;Lasikuula|Omena;Jääpala;Korkki;Halko
Tarttuuko magneetti tähän?|Rautanaula;Paperiliitin;Säilykepurkki;Nikkeli;Valurautapannu|Kultasormus;Alumiinifolio;Kuparijohto;Hopeasormus;Lasipullo
Keksittiinkö tämä ennen vuotta 1900?|Puhelin;Hehkulamppu;Valokuvaus;Polkupyörä;Höyryveturi;Hissi|Televisio;Penisilliini;Tietokone;Mikroaaltouuni
*Onko kuukaudessa 31 päivää?|Tammikuu;Maaliskuu;Toukokuu;Heinäkuu;Elokuu;Lokakuu|Helmikuu;Huhtikuu;Kesäkuu;Syyskuu
Onko tämä mineraali?|Rubiini;Smaragdi;Safiiri;Timantti;Topaasi|Meripihka;Helmi;Pronssi;Lasi;Norsunluu
Onko tämä luu ihmisen kehossa?|Solisluu;Kyynärluu;Reisiluu;Sääriluu;Jalustin|Akillesjänne;Hauis;Perna;Haima;Kilpirauhanen
Onko yhtye suomalainen?|HIM;Nightwish;The Rasmus;Lordi;Apocalyptica;Hanoi Rocks|Roxette;Europe;A-ha;ABBA
Onko yritys suomalainen?|Kone;Fiskars;Marimekko;Nokia;Fazer;Valio|Ikea;Lego;Samsung;H&M
*Onko tämä koirarotu?|Beagle;Mäyräkoira;Collie;Bokseri;Puudeli;Mopsi|Siamilainen;Persialainen;Ragdoll;Maine Coon
*Onko tämä dinosaurus?|Triceratops;Stegosaurus;Tyrannosaurus rex;Velociraptor;Brachiosaurus|Mammutti;Krokotiili;Pteranodon;Sapelihammaskissa;Komodonvaraani
`;
const VALINTA = `
*Mistä eläin on kotoisin?|Afrikka;Aasia;Australia;Amerikka|Kirahvi=1;Seepra=1;Virtahepo=1;Panda=2;Tiikeri=2;Orangutangi=2;Kenguru=3;Koala=3;Laiskiainen=4;Laama=4
Missä maassa nähtävyys on?|Ranska;Italia;Espanja;Britannia|Eiffel-torni=1;Louvre=1;Versailles'n palatsi=1;Colosseum=2;Pisan kalteva torni=2;Trevin suihkulähde=2;Sagrada Família=3;Alhambra=3;Big Ben=4;Stonehenge=4
*Miksi eläimen poikasta sanotaan?|Pentu;Varsa;Vasa;Vasikka|Koira=1;Kettu=1;Susi=1;Karhu=1;Hevonen=2;Aasi=2;Seepra=2;Poro=3;Hirvi=3;Lehmä=4
*Montako jalkaa eläimellä on?|0;2;4;6;8|Käärme=1;Kastemato=1;Kana=2;Pingviini=2;Koira=3;Sisilisko=3;Muurahainen=4;Kärpänen=4;Hämähäkki=5;Skorpioni=5
Mikä on maan virallinen kieli?|Espanja;Portugali;Ranska;Englanti|Argentiina=1;Kuuba=1;Kolumbia=1;Brasilia=2;Angola=2;Mosambik=2;Senegal=3;Norsunluurannikko=3;Jamaika=4;Nigeria=4
Mihin lajiin sana kuuluu?|Jalkapallo;Jääkiekko;Tennis;Golf|Kulmapotku=1;Rajaheitto=1;Jäähyaitio=2;Kiekonpudotus=2;Murtopallo=3;Syöttölyönti=3;Kaksoisvirhe=3;Birdie=4;Griini=4;Caddie=4
*Kuka kirjoitti kirjan?|Tove Jansson;Astrid Lindgren;J. K. Rowling;Roald Dahl|Taikurin hattu=1;Muumipapan urotyöt=1;Kuka lohduttaisi Nyytiä?=1;Melukylän lapset=2;Veljeni Leijonamieli=2;Azkabanin vanki=3;Feeniksin kilta=3;Matilda=4;Jali ja suklaatehdas=4;Iso kiltti jätti=4
*Mikä on ruoan tärkein aine?|Maito;Vilja;Soijapapu;Kala|Juusto=1;Jogurtti=1;Voi=1;Ruisleipä=2;Makaroni=2;Näkkileipä=2;Tofu=3;Soijakastike=3;Kaviaari=4;Kalapuikko=4
Minkä maan ruoka tämä on?|Italia;Meksiko;Japani;Intia|Risotto=1;Tiramisu=1;Lasagne=1;Taco=2;Guacamole=2;Burrito=2;Sushi=3;Tempura=3;Naan-leipä=4;Tandoorikana=4
Missä maanosassa joki virtaa?|Afrikka;Aasia;Eurooppa;Etelä-Amerikka;Pohjois-Amerikka|Niili=1;Kongo=1;Mekong=2;Jangtse=2;Tonava=3;Loire=3;Amazon=4;Orinoco=4;Mississippi=5;Yukon=5
Missä maassa kaupunki on?|Ruotsi;Norja;Tanska;Viro|Malmö=1;Uppsala=1;Göteborg=1;Bergen=2;Trondheim=2;Aarhus=3;Odense=3;Tartto=4;Pärnu=4;Narva=4
Missä maakunnassa kaupunki on?|Lappi;Pirkanmaa;Uusimaa;Etelä-Savo|Kemi=1;Tornio=1;Nokia=2;Ylöjärvi=2;Kangasala=2;Hyvinkää=3;Hanko=3;Porvoo=3;Mikkeli=4;Savonlinna=4
*Mihin ryhmään eläin kuuluu?|Nisäkkäät;Linnut;Matelijat;Sammakkoeläimet;Kalat|Delfiini=1;Lepakko=1;Pingviini=2;Strutsi=2;Käärme=3;Kilpikonna=3;Rupikonna=4;Vesilisko=4;Merihevonen=5;Ankerias=5
*Millainen soitin tämä on?|Jousisoitin;Puhallin;Lyömäsoitin;Kosketinsoitin|Viulu=1;Sello=1;Huilu=2;Trumpetti=2;Klarinetti=2;Patarumpu=3;Triangeli=3;Marimba=3;Piano=4;Urut=4
Kuka sävelsi teoksen?|Mozart;Beethoven;Sibelius;Vivaldi|Taikahuilu=1;Pieni yösoitto=1;Figaron häät=1;Kuutamosonaatti=2;Für Elise=2;Kohtalonsinfonia=2;Finlandia=3;Valse triste=3;Karelia-sarja=3;Neljä vuodenaikaa=4
Kuka maalasi taulun?|Leonardo da Vinci;Vincent van Gogh;Edvard Munch;Akseli Gallen-Kallela|Mona Lisa=1;Viimeinen ehtoollinen=1;Nainen ja kärppä=1;Auringonkukat=2;Tähtikirkas yö=2;Perunansyöjät=2;Huuto=3;Aino-triptyykki=4;Sammon puolustus=4;Lemminkäisen äiti=4
Millä vuosikymmenellä tämä tapahtui?|1960-luvulla;1970-luvulla;1980-luvulla;1990-luvulla;2000-luvulla|Ihminen astui Kuuhun=1;ABBA voitti Euroviisut=2;Ensimmäinen Tähtien sota=2;Helsingin metro avattiin=3;Berliinin muuri murtui=3;Tšernobylin onnettomuus=3;Suomi liittyi EU:hun=4;Titanic-elokuva ilmestyi=4;Lordi voitti Euroviisut=5;Ensimmäinen iPhone=5
Mihin planeettaan tämä liittyy?|Merkurius;Mars;Jupiter;Saturnus|Lähimpänä Aurinkoa=1;Pienin planeetta=1;Punainen planeetta=2;Korkein tulivuori=2;Kuu nimeltä Phobos=2;Suurin planeetta=3;Suuri punainen pilkku=3;Kuu nimeltä Europa=3;Leveimmät renkaat=4;Kuu nimeltä Titan=4
*Mistä kehon osasta puhutaan?|Sydän;Aivot;Keuhkot;Vatsa|Pumppaa verta=1;Sykkii yötä päivää=1;Siinä on neljä lokeroa=1;Näkee unia=2;Muistaa asioita=2;Ohjaa liikkeitä=2;Ottaa ilmasta happea=3;Niitä on kaksi=3;Kurnii nälkäisenä=4;Sulattaa ruokaa=4
Montako pelaajaa joukkueella on kentällä, kun maalivahti lasketaan mukaan?|2;5;6;7;11|Rantalentopallo=1;Koripallo=2;Futsal=2;Lentopallo=3;Jääkiekko=3;Salibandy=3;Käsipallo=4;Vesipallo=4;Jalkapallo=5;Jääpallo=5
Mikä on maan raha?|Dollari;Punta;Kruunu;Jeni|Yhdysvallat=1;Kanada=1;Australia=1;Uusi-Seelanti=1;Britannia=2;Egypti=2;Ruotsi=3;Tanska=3;Islanti=3;Japani=4
Mistä maasta yritys on kotoisin?|Suomi;Ruotsi;Saksa;Japani;Yhdysvallat|Marimekko=1;Fiskars=1;Ikea=2;Spotify=2;BMW=3;Adidas=3;Toyota=4;Nintendo=4;Coca-Cola=5;McDonald's=5
Kuka teki laulun tunnetuksi?|Juice Leskinen;Kirka;Katri Helena;J. Karjalainen|Viidestoista yö=1;Syksyn sävel=1;Marilyn=1;Surun pyyhit silmistäni=2;Hengaillaan=2;Puhelinlangat laulaa=3;Anna mulle tähtitaivas=3;Katson sineen taivaan=3;Missä se Väinö on?=4;Ankkurinappi=4
*Mihin vuodenaikaan tämä kuuluu Suomessa?|Kevät;Kesä;Syksy;Talvi|Vappu=1;Pääsiäinen=1;Äitienpäivä=1;Juhannus=2;Ruska=3;Isänpäivä=3;Pyhäinpäivä=3;Loppiainen=4;Itsenäisyyspäivä=4;Uudenvuodenpäivä=4
*Mitä yksiköllä mitataan?|Pituus;Paino;Aika;Lämpötila;Tilavuus|Kilometri=1;Tuuma=1;Tonni=2;Gramma=2;Minuutti=3;Vuosisata=3;Celsiusaste=4;Kelvin=4;Litra=5;Desilitra=5
Mistä vanhasta tarustosta jumala tulee?|Kreikka;Egypti;Pohjola|Zeus=1;Poseidon=1;Athene=1;Afrodite=1;Ra=2;Anubis=2;Osiris=2;Thor=3;Odin=3;Loki=3
Mistä tarinasta hahmo tulee?|Taru sormusten herrasta;Harry Potter;Tähtien sota|Gandalf=1;Frodo=1;Klonkku=1;Legolas=1;Dumbledore=2;Hagrid=2;Hermione=2;Yoda=3;Chewbacca=3;R2-D2=3
*Mikä puu on kyseessä?|Mänty;Kuusi;Koivu;Tammi|Neulaset pareittain=1;Punertava runko ylhäällä=1;Tavallisin joulupuu=2;Pitkät riippuvat kävyt=2;Lyhyet neulaset yksittäin=2;Valkoinen tuohi=3;Mahla keväällä=3;Saunavihta=3;Terhot=4;Liuskaiset lehdet=4
Missä kaupungissa tämä on?|Helsinki;Tampere;Turku;Rovaniemi|Suomenlinna=1;Linnanmäki=1;Temppeliaukion kirkko=1;Näsinneula=2;Särkänniemi=2;Tammerkoski=2;Föri=3;Aurajoki=3;Arktikum=4;Ounasvaara=4
Missä maanosassa maa on?|Eurooppa;Aasia;Afrikka;Etelä-Amerikka|Albania=1;Moldova=1;Nepal=2;Laos=2;Vietnam=2;Kenia=3;Ghana=3;Peru=4;Chile=4;Paraguay=4
*Mikä kasvin osa syödään?|Juuri;Lehti;Hedelmä;Siemen|Porkkana=1;Punajuuri=1;Lanttu=1;Jäävuorisalaatti=2;Pinaatti=2;Kaali=2;Kurkku=3;Tomaatti=3;Herne=4;Auringonkukka=4
`;
const JARJESTYS = `
Mones tämä on Auringosta ulospäin, kun Aurinko on 1?|Aurinko;Merkurius;Venus;Maa;Mars;Jupiter;Saturnus;Uranus;Neptunus;Pluto
*Mones kuukausi tämä on?|Tammikuu;Helmikuu;Maaliskuu;Huhtikuu;Toukokuu;Kesäkuu;Heinäkuu;Elokuu;Syyskuu;Lokakuu
Mones Suomen presidentti hän oli?|K. J. Ståhlberg;L. K. Relander;P. E. Svinhufvud;Kyösti Kallio;Risto Ryti;C. G. E. Mannerheim;J. K. Paasikivi;Urho Kekkonen;Mauno Koivisto;Martti Ahtisaari
*Järjestä eläimet kevyimmästä painavimpaan.|Muurahainen;Hiiri;Orava;Jänis;Susi;Leijona;Hevonen;Sarvikuono;Norsu;Sinivalas
*Järjestä hitaimmasta nopeimpaan.|Etana;Kävelijä;Pyöräilijä;Mopo;Auto moottoritiellä;Luotijuna;Matkustajakone;Ääni;Avaruusasema;Valo
*Järjestä pienimmästä suurimpaan.|Hiekanjyvä;Herne;Viinirypäle;Kananmuna;Appelsiini;Jalkapallo;Auto;Talo;Vuori;Kuu
Järjestä matalimmasta korkeimpaan.|Omakotitalo;Pisan kalteva torni;Olympiastadionin torni;Vapaudenpatsas;Kheopsin pyramidi;Näsinneula;Eiffel-torni;Empire State Building;One World Trade Center;Burj Khalifa
Järjestä kunnat etelästä pohjoiseen.|Hanko;Helsinki;Lahti;Tampere;Jyväskylä;Kuopio;Kajaani;Oulu;Rovaniemi;Utsjoki
Järjestä pääkaupungit etelästä pohjoiseen.|Ateena;Madrid;Rooma;Budapest;Pariisi;Berliini;Kööpenhamina;Riika;Helsinki;Reykjavik
Järjestä kaupungit lännestä itään.|New York;Reykjavik;Lissabon;Lontoo;Pariisi;Berliini;Varsova;Helsinki;Moskova;Tokio
Järjestä keksinnöt vanhimmasta uusimpaan.|Pyörä;Paperi;Kirjapaino;Kaukoputki;Höyrykone;Puhelin;Lentokone;Televisio;Tietokone;Älypuhelin
Järjestä tapahtumat vanhimmasta uusimpaan.|Agricolan Abckiria ilmestyi;Helsinki perustettiin;Suomenlinnaa alettiin rakentaa;Suomesta tuli suuriruhtinaskunta;Kalevala ilmestyi;Suomi itsenäistyi;Helsingin olympialaiset;Suomi liittyi EU:hun;Suomi sai eurokolikot;Suomi liittyi Natoon
Järjestä tapahtumat vanhimmasta uusimpaan, kun katsotaan koko maailmaa.|Gizan pyramidit;Colosseum valmistui;Kolumbus Amerikkaan;Yhdysvallat itsenäistyi;Ranskan vallankumous;Eiffel-torni valmistui;Titanic upposi;Ihminen astui Kuuhun;Berliinin muuri murtui;Ensimmäinen iPhone
Järjestä roomalaiset luvut pienimmästä suurimpaan.|III;IV;IX;XI;XIV;XL;XC;CX;D;M
Järjestä mitat lyhyimmästä pisimpään.|Millimetri;Senttimetri;Tuuma;Desimetri;Jalka;Metri;Kilometri;Maili;Peninkulma;Valovuosi
*Järjestä ajat lyhyimmästä pisimpään.|Sekunti;Minuutti;Tunti;Vuorokausi;Viikko;Kuukausi;Vuosi;Vuosikymmen;Vuosisata;Vuosituhat
Järjestä maat pinta-alaltaan suurimmasta pienimpään.|Venäjä;Kanada;Kiina;Brasilia;Australia;Intia;Argentiina;Algeria;Meksiko;Egypti
Järjestä maat pinta-alaltaan pienimmästä suurimpaan.|Vatikaani;Monaco;San Marino;Liechtenstein;Malta;Luxemburg;Belgia;Tanska;Italia;Ranska
Järjestä maat väkiluvun mukaan pienimmästä suurimpaan.|Islanti;Viro;Suomi;Ruotsi;Hollanti;Puola;Italia;Saksa;Yhdysvallat;Kiina
Järjestä kaupungit väkiluvun mukaan suurimmasta pienimpään.|Helsinki;Espoo;Tampere;Turku;Jyväskylä;Pori;Rovaniemi;Porvoo;Rauma;Hanko
*Järjestä laskut pienimmästä tuloksesta suurimpaan.|1 + 1;2 + 3;3 + 3;4 + 4;5 + 5;6 + 6;10 + 5;9 + 9;10 + 10;50 + 50
Järjestä sotilasarvot alimmasta ylimpään.|Alikersantti;Kersantti;Ylikersantti;Vääpeli;Vänrikki;Luutnantti;Kapteeni;Majuri;Eversti;Kenraali
*Järjestä eläimet aakkosiin.|Ahma;Biisoni;Delfiini;Gepardi;Hirvi;Kameli;Norsu;Puuma;Seepra;Tiikeri
Järjestä Disneyn elokuvat vanhimmasta uusimpaan.|Lumikki;Bambi;Viidakkokirja;Pieni merenneito;Leijonakuningas;Nemoa etsimässä;Autot;Kaksin karkuteillä;Frozen;Encanto
*Järjestä kylmimmästä kuumimpaan.|Avaruus;Etelänapa talvella;Pakastin;Jääkaappi;Huoneilma;Ihmisen keho;Saunan löylyt;Kiehuva vesi;Pizzauuni;Auringon pinta
Järjestä lyhyimmästä pisimpään.|Pöytätennispöytä;Sulkapallokenttä;Lentopallokenttä;Tenniskenttä;Koripallokenttä;Jääkiekkokaukalo;Jalkapallokenttä;Juoksuradan kierros;Maraton;Vaasan hiihto
*Järjestä juhlat vuoden alusta loppuun.|Loppiainen;Ystävänpäivä;Kalevalan päivä;Vappu;Äitienpäivä;Juhannus;Halloween;Isänpäivä;Itsenäisyyspäivä;Jouluaatto
Järjestä pienimmästä suurimpaan, kun katsotaan läpimittaa.|Kuu;Merkurius;Mars;Venus;Maa;Neptunus;Uranus;Saturnus;Jupiter;Aurinko
*Järjestä vähimmästä vedestä enimpään.|Pisara;Teelusikallinen;Ruokalusikallinen;Juomalasi;Maitotölkki;Ämpäri;Kylpyamme;Uima-allas;Järvi;Valtameri
Järjestä vuoret matalimmasta korkeimpaan.|Koli;Ylläs;Halti;Kebnekaise;Fuji;Mont Blanc;Kilimanjaro;Aconcagua;K2;Mount Everest
Järjestä kaupungit Helsingistä katsottuna lähimmästä kaukaisimpaan.|Tallinna;Tampere;Tukholma;Oulu;Berliini;Pariisi;Rooma;New York;Tokio;Sydney
Järjestä kesäolympialaiset vanhimmasta uusimpaan.|Tukholma;Berliini;Helsinki;Rooma;Meksiko;München;Moskova;Soul;Barcelona;Sydney
Järjestä julkaisuvuoden mukaan vanhimmasta uusimpaan.|Lego-palikka;Barbie;Rubikin kuutio;Walkman;Game Boy;PlayStation;Tamagotchi;iPod;iPad;Nintendo Switch
`;

const rivit = (s: string) => s.trim().split('\n').map((r) => ({ helppo: r.startsWith('*'), osat: r.replace(/^\*/, '').split('|').map((x) => x.trim()) }));
/** Tunnus tulee kysymyksestä, joten se pysyy samana, vaikka rivejä lisätään väliin. */
const tunnus = (prompt: string) => {
  let h = 5381;
  for (const c of prompt) h = (h * 33 + c.codePointAt(0)!) % 2 ** 32;
  return `ky${h.toString(36)}`;
};
const kohta = (osat: string[], helppo: boolean, x: Pick<KymppiItem, 'tyyppi' | 'kohdat' | 'vaihtoehdot'>): KymppiItem => ({ id: tunnus(osat[0]), prompt: osat[0], ...x, ...(helppo ? { helppo } : {}) });

export const KYMPIT: KymppiItem[] = [
  ...rivit(TOTTA).map(({ osat, helppo }) => kohta(osat, helppo, { tyyppi: 'totta', kohdat: [1, 2].flatMap((i) => osat[i].split(';').map((n) => ({ n, v: i - 1 }))) })),
  ...rivit(VALINTA).map(({ osat, helppo }) => kohta(osat, helppo, {
    tyyppi: 'valinta', vaihtoehdot: osat[1].split(';'), kohdat: osat[2].split(';').map((r) => { const i = r.lastIndexOf('='); return { n: r.slice(0, i), v: Number(r.slice(i + 1)) - 1 }; }),
  })),
  ...rivit(JARJESTYS).map(({ osat, helppo }) => kohta(osat, helppo, { tyyppi: 'jarjestys', kohdat: osat[1].split(';').map((n, v) => ({ n, v })) })),
];
