/** Täysi kymppi: musiikki. Rivin muoto: packs/kymppi.ts. */
export const MUSIIKKI = `
1T|Onko tämä soitin?|Kitara;Piano;Huilu;Trumpetti;Haitari;Viulu|Kattila;Lapio;Kaukosäädin;Hammasharja
1T|Onko tämä lastenlaulu?|Ihahaa;Hämä-hämä-häkki;Jaakko kulta;Piiri pieni pyörii;Lumiukko;Ukko Nooa|Hard Rock Hallelujah;Sandstorm;Cha Cha Cha;Finlandia
1T|Onko tämä joululaulu?|Joulupuu on rakennettu;Porsaita äidin oomme kaikki;Petteri Punakuono;Joulumaa;Tonttu|Maamme;Suvivirsi;Paljon onnea vaan;Kesäpäivä Kangasalla;Jaakko kulta
1T|Voiko tällä tehdä musiikkia?|Kannel;Rummut;Triangeli;Marakassi;Nokkahuilu;Oma ääni|Tyyny;Villasukka;Lumipallo;Vanukas
1T|Onko tässä soittimessa kielet?|Viulu;Kitara;Kannel;Harppu;Sello|Trumpetti;Huilu;Rumpu;Triangeli;Saksofoni
1T|Puhalletaanko tähän soittimeen?|Huilu;Trumpetti;Saksofoni;Huuliharppu;Käyrätorvi|Viulu;Rummut;Kannel;Marakassi;Sähkökitara
1T|Kuuluuko tästä ääni, kun sitä heiluttaa tai lyö?|Marakassi;Tamburiini;Kulkunen;Rumpu;Kello|Tyyny;Villasukka;Pumpuli;Höyhen;Paperinenäliina
1T|Onko tämä bändin soittaja tai laulaja?|Kitaristi;Basisti;Rumpali;Laulaja;Kosketinsoittaja|Lentäjä;Hammaslääkäri;Leipuri;Palomies;Kalastaja
1T|Mitä konsertissa yleensä on?|Lava;Mikrofoni;Kaiuttimet;Valot;Yleisö;Soittimet|Uimahalli;Jääkarhu;Pesukone;Keilarata
1T|Lauletaanko tästä eläimestä tutussa lastenlaulussa?|Hämähäkki;Hevonen;Krokotiili;Sammakko;Karhu;Possu|Mursu;Laiskiainen;Meduusa;Nokkaeläin
1T|Kuuluuko tämä soittimeen nimeltä piano?|Mustat koskettimet;Valkoiset koskettimet;Kielet;Polkimet;Kansi|Suukappale;Jousi;Rumpukapulat;Tuuletusaukko;Pyörivät renkaat
1V|Miten soitinta soitetaan?|Puhaltamalla;Jousella;Lyömällä|Huilu=1;Trumpetti=1;Klarinetti=1;Tuuba=1;Viulu=2;Sello=2;Kontrabasso=2;Rumpu=3;Ksylofoni=3;Triangeli=3
1V|Mistä eläimestä laulu kertoo?|Hämähäkki;Hevonen;Karhu;Poro;Possu|Hämä-hämä-häkki=1;Kiipes langalle=1;Ihahaa=2;Hepo hirnahtaa=2;Karhu nukkuu=3;Karhunpoika sairastaa=3;Petteri Punakuono=4;Punainen nenä loistaa=4;Porsaita äidin oomme kaikki=5;Sinä ja minä, kaikki=5
1V|Milloin laulu yleensä lauletaan?|Jouluna;Synttäreillä;Kevätjuhlassa;Nukkumaan mennessä|Joulupuu on rakennettu=1;Joulumaa=1;Tonttu=1;Kulkuset=1;Paljon onnea vaan=2;Hän elää saakoon=2;Suvivirsi=3;Jo joutui armas aika=3;Tuiki tuiki tähtönen=4;Sininen uni=4
1V|Mikä soitin kuvaukseen sopii?|Piano;Kitara;Rummut;Viulu|Siinä on 88 kosketinta=1;Mustia ja valkoisia näppäimiä=1;Siinä on polkimet=1;Siinä on yleensä kuusi kieltä=2;Sitä soitetaan nuotiolla=2;Sitä voi soittaa plektralla=2;Niitä lyödään kapuloilla=3;Niihin kuuluvat symbaalit=3;Sitä pidetään leuan alla=4;Sitä soitetaan jousella=4
1V|Montako esiintyjää on lavalla?|1;2;3;4|Soolo=1;Yksinlaulu=1;Yksi katulaulaja=1;Duo=2;Duetto=2;Kaksoset=2;Trio=3;Kolmoset=3;Kvartetti=4;Kahdet kaksoset=4
1V|Kuinka monta kieltä soittimessa yleensä on?|4;6;Ei yhtään|Viulu=1;Ukulele=1;Bassokitara=1;Sello=1;Sähkökitara=2;Akustinen kitara=2;Klassinen kitara=2;Trumpetti=3;Rumpu=3;Huilu=3
1V|Kuka esittää?|Robin;BEHM;Fröbelin Palikat;Hevisaurus|Frontside Ollie=1;Boom Kah=1;Faija skitsoo=1;Hei rakas=2;Frida=2;Tivolit=2;Sutsisatsi=3;Jumppalaulu=3;Jurahevin kuninkaat=4;Räyhällä on jarrut rikki=4
1J|Järjestä äänet hiljaisimmasta kovimpaan.|Täysi hiljaisuus;Hengitys;Kuiskaus;Hiljainen puhe;Tavallinen puhe;Pölynimuri;Moottorisaha;Rokkikonsertti;Suihkukone lähtökiidossa;Avaruusraketin laukaisu
1J|Järjestä soittimet pienimmästä suurimpaan.|Kulkunen;Huuliharppu;Nokkahuilu;Viulu;Kitara;Sello;Kontrabasso;Pystypiano;Konserttiflyygeli;Kirkon urut
2T|Onko tämä suomalainen yhtye?|Nightwish;HIM;Lordi;Apulanta;PMMP;Leevi and the Leavings|ABBA;Roxette;Europe;A-ha
2T|Onko tämä ABBAn kappale?|Waterloo;Dancing Queen;Mamma Mia;Fernando;Chiquitita;Super Trouper|The Look;It Must Have Been Love;Dancing in the Dark;I Will Survive
2T|Onko tämä Queenin kappale?|Bohemian Rhapsody;We Will Rock You;Radio Ga Ga;Don't Stop Me Now;Killer Queen|Hotel California;Highway to Hell;Paint It Black;Imagine;Smoke on the Water
2T|Onko tämä The Beatlesin kappale?|Yesterday;Help!;Let It Be;Hey Jude;Yellow Submarine;Here Comes the Sun|Satisfaction;Angie;Imagine;Waterloo
2T|Onko tämä Michael Jacksonin kappale?|Thriller;Billie Jean;Beat It;Bad;Smooth Criminal;Black or White|Purple Rain;Kiss;Like a Virgin;Careless Whisper
2T|Kuuluiko hän The Beatlesiin?|John Lennon;Paul McCartney;George Harrison;Ringo Starr|Mick Jagger;Freddie Mercury;Keith Richards;Elton John;David Bowie;Bob Dylan
2T|Onko tämä Madonnan kappale?|Like a Virgin;Like a Prayer;Vogue;La Isla Bonita;Material Girl;Hung Up|Toxic;Believe;Umbrella;Girls Just Want to Have Fun
2T|Onko tämä Eppu Normaalin kappale?|Murheellisten laulujen maa;Vuonna '85;Nyt reppuni jupiset riimit;Afrikka, sarvikuonojen maa;Njet njet|Moottoritie on kuuma;Pohjois-Karjala;Hetken tie on kevyt;Viidestoista yö;Autiotalo
2T|Onko tämä musiikin tyylilaji?|Reggae;Blues;Jazz;Funk;Techno;Hip hop|Graffiti;Origami;Karate;Gouda
2T|Onko tämä rumpusetin osa?|Virveli;Bassorumpu;Hi-hat;Symbaali;Lattiatomi|Capo;Jousi;Kampi;Suukappale;Satula
2T|Onko tämä jousisoitin?|Viulu;Alttoviulu;Sello;Kontrabasso;Jouhikko|Harppu;Klarinetti;Banjo;Mandoliini;Fagotti
2T|Onko tämä vaskipuhallin?|Trumpetti;Pasuuna;Tuuba;Käyrätorvi;Kornetti|Huilu;Oboe;Klarinetti;Fagotti;Nokkahuilu
2T|Onko tämä Taylor Swiftin kappale?|Shake It Off;Love Story;Anti-Hero;Blank Space;Cruel Summer|Roar;Rolling in the Deep;Bad Romance;Firework;Halo
2T|Onko tämä Adelen kappale?|Hello;Someone Like You;Rolling in the Deep;Skyfall;Easy on Me|Halo;Shallow;Chandelier;Firework;Thank U, Next
2T|Onko väite totta Käärijästä?|Hänen euroviisunsa on Cha Cha Cha;Hän on Vantaalta;Hän tuli euroviisuissa toiseksi;Hänellä oli vihreät hihat;Hän edusti Suomea vuonna 2023|Hän voitti euroviisut;Hän on Ruotsista;Hän on Lordin kitaristi;Viisu oli hidas balladi;Hän esiintyi hirviön asussa
2T|Onko väite totta Lordista?|Yhtye voitti euroviisut;Jäsenillä on hirviöasut;Bändillä on Hard Rock Hallelujah;Laulaja on Rovaniemeltä;Voitto tuli vuonna 2006|Yhtye on Norjasta;Voittobiisi laulettiin suomeksi;Yhtye soittaa jazzia;Yhtye tuli toiseksi Ateenassa;Solisti on Ville Valo
2V|Kuka kappaleen esittää?|Queen;ABBA;The Beatles;Michael Jackson|Bohemian Rhapsody=1;We Are the Champions=1;Killer Queen=1;Waterloo=2;Money, Money, Money=2;Hey Jude=3;Help!=3;Let It Be=3;Thriller=4;Billie Jean=4
2V|Kuka suomalainen esittää?|Haloo Helsinki!;Apulanta;PMMP;J. Karjalainen;Juha Tapio|Beibi=1;Vapaus käteen jää=1;Maailman toisella puolen=1;Anna mulle piiskaa=2;Armo=2;Rusketusraidat=3;Matkalaulu=3;Hän=4;Mennyt mies=4;Kaksi vanhaa puuta=5
2V|Mihin soitinryhmään soitin kuuluu?|Jousisoittimet;Puupuhaltimet;Vaskipuhaltimet;Lyömäsoittimet|Viulu=1;Sello=1;Huilu=2;Klarinetti=2;Oboe=2;Trumpetti=3;Pasuuna=3;Tuuba=3;Patarummut=4;Ksylofoni=4
2V|Mistä maasta artisti tai yhtye on?|Ruotsi;Irlanti;Kanada;Barbados;Australia|ABBA=1;Roxette=1;Avicii=1;U2=2;Enya=2;Justin Bieber=3;Céline Dion=3;Shania Twain=3;Rihanna=4;AC/DC=5
2V|Kuka popartisti esittää?|Lady Gaga;Beyoncé;Rihanna;Katy Perry|Poker Face=1;Bad Romance=1;Born This Way=1;Halo=2;Single Ladies=2;Crazy in Love=2;Umbrella=3;Diamonds=3;Roar=4;Firework=4
2V|Mitä soitinta muusikko soittaa?|Kitara;Rummut;Piano;Trumpetti|Jimi Hendrix=1;Slash=1;Brian May=1;Ringo Starr=2;Lars Ulrich=2;Elton John=3;Billy Joel=3;Chopin=3;Louis Armstrong=4;Miles Davis=4
2V|Kenestä kuvaus kertoo?|Elvis Presley;Mozart;Beethoven;Bob Marley|Rock'n'rollin kuningas=1;Graceland oli hänen kotinsa=1;Jailhouse Rock=1;Sävelsi jo lapsena=2;Taikahuilu=2;Syntyi Salzburgissa=2;Menetti kuulonsa=3;Kuutamosonaatti=3;Reggaen suurin tähti=4;No Woman, No Cry=4
2V|Kuka suomalainen esitti euroviisuissa?|Lordi;Käärijä;Blind Channel;Saara Aalto;Softengine|Hard Rock Hallelujah=1;Hirviöasut=1;Voittaja vuonna 2006=1;Cha Cha Cha=2;Vihreä bolero=2;Toinen sija vuonna 2023=2;Dark Side=3;Keskisormet punaiseksi=3;Monsters=4;Something Better=5
2J|Järjestä kappaleet vanhimmasta uusimpaan.|Jailhouse Rock;Yesterday;Waterloo;Billie Jean;Smells Like Teen Spirit;Wannabe;Poker Face;Rolling in the Deep;Uptown Funk;Cha Cha Cha
2J|Järjestä esiintyjämäärä pienimmästä suurimpaan.|Soolo;Duo;Trio;Kvartetti;Kvintetti;Sekstetti;Septetti;Oktetti;Jalkapallojoukkueen kokoinen;Sinfoniaorkesteri
2J|Järjestä musiikin soittotavat vanhimmasta uusimpaan.|Luuhuilu;Kirkkourut;Piano;Saksofoni;Gramofoni;LP-levy;C-kasetti;CD-levy;MP3-soitin;Spotify
2J|Järjestä sävelet matalimmasta korkeimpaan samassa oktaavissa.|C;D;Dis;E;F;G;Gis;A;Ais;H
3T|Onko maa voittanut euroviisut vuoteen 2025 mennessä?|Suomi;Israel;Kreikka;Azerbaidžan;Portugali;Ukraina|Islanti;Kypros;Puola;Liettua
3T|Onko tämä Jean Sibeliuksen teos?|Finlandia;Valse triste;Karelia-sarja;Tuonelan joutsen;En saga;Tapiola|Peer Gynt;Bolero;Kevätuhri;Taikahuilu
3T|Onko tämä Mozartin ooppera?|Taikahuilu;Figaron häät;Don Giovanni;Così fan tutte|Carmen;Aida;Tosca;Fidelio;La traviata;Sevillan parturi
3T|Onko tämä Nirvanan kappale?|Smells Like Teen Spirit;Come as You Are;Lithium;In Bloom;Heart-Shaped Box|Black Hole Sun;Jeremy;Wonderwall;Creep;Everlong
3T|Onko tämä Metallican kappale?|Enter Sandman;Nothing Else Matters;Master of Puppets;One;Fuel;Sad but True|Paranoid;The Trooper;Ace of Spades;Breaking the Law
3T|Onko tämä Nightwishin albumi?|Oceanborn;Wishmaster;Once;Century Child;Imaginaerum;Dark Passion Play|Razorblade Romance;Hatebreeder;Silence;The Arockalypse
3T|Onko tämä Led Zeppelinin kappale?|Stairway to Heaven;Whole Lotta Love;Kashmir;Immigrant Song;Black Dog|Smoke on the Water;Paranoid;Money;Baba O'Riley;Free Bird
3T|Onko tämä Pink Floydin albumi?|The Wall;The Dark Side of the Moon;Wish You Were Here;Animals;The Division Bell|Abbey Road;Led Zeppelin IV;Paranoid;Rumours;Tommy
3T|Onko tämä CMX:n kappale?|Ainomieli;Elokuun kruunu;Ruoste;Nimetön;Kultanaamio;Pelasta maailma|Autiotalo;Moottoritie on kuuma;Levoton Tuhkimo;Murheellisten laulujen maa
3T|Onko väite totta ABBAsta?|Yhtyeessä oli neljä jäsentä;Se voitti euroviisut 1974;Yhtye on Ruotsista;Nimi tulee etunimistä;Mamma Mia! on tehty sen lauluista|Yhtye on Tanskasta;Voittobiisi oli Fernando;Kaikki jäsenet olivat miehiä;Yhtyeen jäsen oli Per Gessle;Voitto tuli Tukholmassa
3T|Onko tämä Dingon kappale?|Autiotalo;Levoton Tuhkimo;Sinä ja minä;Nahkatakkinen tyttö;Kerjäläisten valtakunta|Moottoritie on kuuma;Ihmisten edessä;Pohjois-Karjala;Teit meistä kauniin;Paratiisi
3T|Onko tämä kitaran osa?|Otelauta;Satula;Talla;Kaikukoppa;Viritystappi;Kaula|Kieliöljy;Luisti;Venttiili;Polvipiippu
3T|Onko tämä kosketinsoitin?|Piano;Cembalo;Urut;Klavikordi;Celesta|Harppu;Oboe;Mandoliini;Fagotti;Balalaikka
3T|Onko hän barokin säveltäjä?|Bach;Vivaldi;Händel;Purcell;Telemann|Chopin;Tšaikovski;Sibelius;Wagner;Debussy
3T|Onko artisti tai yhtye Islannista?|Of Monsters and Men;Kaleo;Laufey;Daði Freyr;Ásgeir|MØ;Aurora;Robyn;Zara Larsson;Lukas Graham
3V|Kuka esittää tämän rokkiklassikon?|AC/DC;Guns N' Roses;Bon Jovi;Deep Purple;Europe|Highway to Hell=1;Thunderstruck=1;Back in Black=1;Paradise City=2;Sweet Child o' Mine=2;November Rain=2;Livin' on a Prayer=3;It's My Life=3;Smoke on the Water=4;The Final Countdown=5
3V|Kuka on yhtyeen laulaja?|Freddie Mercury;Mick Jagger;Bono;Kurt Cobain|Queen=1;Radio Ga Ga=1;Under Pressure, Bowien kanssa=1;The Rolling Stones=2;Angie=2;Satisfaction=2;U2=3;With or Without You=3;Nirvana=4;Come as You Are=4
3V|Mikä suomalaisyhtye?|HIM;The Rasmus;Nightwish;Children of Bodom;Apocalyptica|Join Me=1;Heartagram-symboli=1;Ville Valo=1;In the Shadows=2;Lauri Ylönen=2;Wish I Had an Angel=3;Tuomas Holopainen=3;Alexi Laiho=4;Hate Crew Deathroll=4;Neljä selloa soittaa metallia=5
3V|Kuka klassisen teoksen sävelsi?|Beethoven;Vivaldi;Tšaikovski;Bach;Mozart|Für Elise=1;Kohtalonsinfonia=1;Neljä vuodenaikaa=2;Kevät-konsertto=2;Joutsenlampi=3;Pähkinänsärkijä=3;Prinsessa Ruusunen=3;Brandenburgilaiset konsertot=4;Goldberg-muunnelmat=4;Eine kleine Nachtmusik=5
3V|Mistä maasta säveltäjä on?|Saksa;Itävalta;Norja;Venäjä;Puola|Bach=1;Beethoven=1;Brahms=1;Mozart=2;Haydn=2;Schubert=2;Edvard Grieg=3;Tšaikovski=4;Rimski-Korsakov=4;Chopin=5
3V|Kuka suomalaisartisti levytti?|Irwin Goodman;Juice Leskinen;Kirka;Tapio Rautavaara|Ei tippa tapa=1;Rentun ruusu=1;Ryysyranta=1;Viidestoista yö=2;Kaksoiselämää=2;Syksyn sävel=2;Hetki lyö=3;Surun pyyhit silmistäni=3;Reissumies ja kissa=4;Isoisän olkihattu=4
3V|Mitä italiankielinen nuottisana tarkoittaa?|Voimakkaasti;Hiljaa;Nopeasti;Hitaasti|Forte=1;Fortissimo=1;Piano=2;Pianissimo=2;Allegro=3;Presto=3;Vivace=3;Adagio=4;Largo=4;Lento=4
3V|Mikä musiikin laji?|Hip hop;Reggae;Country;Jazz;Heavy metal|Eminem=1;Jay-Z=1;Tupac Shakur=1;Bob Marley=2;Peter Tosh=2;Dolly Parton=3;Johnny Cash=3;Louis Armstrong=4;Ella Fitzgerald=4;Iron Maiden=5
3V|Missä musikaalissa kappale lauletaan?|Cats;Grease;Mamma Mia!;Annie;Evita|Memory=1;Mr. Mistoffelees=1;Summer Nights=2;Greased Lightnin'=2;Hopelessly Devoted to You=2;Dancing Queen=3;Super Trouper=3;Tomorrow=4;Hard Knock Life=4;Don't Cry for Me Argentina=5
3V|Mihin suomiräppäriin tämä liittyy?|Cheek;JVG;Paleface;Gettomasa|Timantit on ikuisia=1;Jippikayjei=1;Jossu=1;Tarkenee=2;Hehkuu=2;Ikuinen vappu=2;Helsinki–Shangri-La=3;Karri Miettinen=3;Silmät=4;Jyväskyläläinen räppäri=4
3V|Mikä soitin on tuttu tästä maasta?|Suomi;Skotlanti;Venäjä;Australia;Espanja|Kantele=1;Jouhikko=1;Säkkipilli=2;Highlandien pillit=2;Balalaikka=3;Domra=3;Gusli=3;Didgeridoo=4;Kastanjetit=5;Flamencokitara=5
3V|Kuka 1980-luvun tähti esittää?|Prince;Madonna;Bruce Springsteen;Whitney Houston|Purple Rain=1;Kiss=1;When Doves Cry=1;Vogue=2;Papa Don't Preach=2;Born in the U.S.A.=3;Dancing in the Dark=3;The River=3;How Will I Know=4;Greatest Love of All=4
3J|Järjestä Suomen euroviisut vanhimmasta uusimpaan.|Tom tom tom;Pump-Pump;Reggae OK;Nuku pommiin;Hard Rock Hallelujah;Lose Control;Marry Me;Monsters;Dark Side;Cha Cha Cha
3J|Järjestä säveltäjät vanhimmasta nuorimpaan.|Vivaldi;Haydn;Mozart;Beethoven;Chopin;Verdi;Tšaikovski;Sibelius;Stravinsky;Kaija Saariaho
3J|Järjestä äänialat ja soittimet matalimmasta korkeimpaan.|Kontrabasso;Basso;Baritoni;Tenori;Altto;Mezzosopraano;Sopraano;Nokkahuilu;Pikkolohuilu;Koirapilli
3J|Järjestä nuottien kestot lyhimmästä pisimpään 4/4-tahdissa.|32-osanuotti;16-osanuotti;Kahdeksasosanuotti;Neljäsosanuotti;Pisteellinen neljäsosa;Puolinuotti;Pisteellinen puolinuotti;Kokonuotti;Kaksi tahtia;Kolme tahtia
3J|Järjestä The Beatlesin albumit vanhimmasta uusimpaan.|Please Please Me;With the Beatles;A Hard Day's Night;Beatles for Sale;Help!;Rubber Soul;Revolver;Sgt. Pepper;Abbey Road;Let It Be
4T|Onko tämä The Rolling Stonesin albumi?|Sticky Fingers;Exile on Main St.;Let It Bleed;Beggars Banquet;Some Girls|Who's Next;Revolver;Houses of the Holy;Pet Sounds;Transformer
4T|Onko tämä David Bowien albumi?|Ziggy Stardust;Low;Heroes;Aladdin Sane;Blackstar;Let's Dance|Transformer;Horses;Unknown Pleasures;Parallel Lines
4T|Onko tämä Verdin ooppera?|Aida;Rigoletto;Nabucco;Otello;Falstaff;La traviata|Tosca;Turandot;Norma;Carmen
4T|Onko tämä Puccinin ooppera?|Tosca;La bohème;Turandot;Madama Butterfly;Manon Lescaut|Aida;Rigoletto;Norma;Pajatso;Lohengrin
4T|Onko tämä Wagnerin ooppera?|Lohengrin;Parsifal;Tannhäuser;Siegfried;Reininkulta;Lentävä hollantilainen|Fidelio;Taika-ampuja;Salome;Elektra
4T|Onko hän suomalainen säveltäjä?|Einojuhani Rautavaara;Kaija Saariaho;Magnus Lindberg;Aulis Sallinen;Leevi Madetoja|Carl Nielsen;Arvo Pärt;Hugo Alfvén;Edvard Grieg;Wilhelm Stenhammar
4T|Onko hän suomalainen kapellimestari?|Esa-Pekka Salonen;Susanna Mälkki;Osmo Vänskä;Klaus Mäkelä;Jukka-Pekka Saraste|Herbert von Karajan;Gustavo Dudamel;Simon Rattle;Paavo Järvi;Marin Alsop
4T|Onko tämä Bob Dylanin albumi?|Highway 61 Revisited;Blonde on Blonde;Blood on the Tracks;Desire;Nashville Skyline|Harvest;Graceland;Blue;Astral Weeks;Nebraska
4T|Onko tämä kirkkosävellaji?|Doorinen;Fryyginen;Lyydinen;Miksolyydinen;Aiolinen;Lokrinen|Pentatoninen;Kromaattinen;Spartalainen;Kokosävelasteikko
4T|Soittiko hän saksofonia?|John Coltrane;Charlie Parker;Sonny Rollins;Stan Getz;Eero Koivistoinen|Miles Davis;Thelonious Monk;Dizzy Gillespie;Charles Mingus;Chet Baker
4V|Mikä on yhtyeen kotikaupunki?|Liverpool;Manchester;Seattle;Reykjavík;Dublin|The Beatles=1;Echo & the Bunnymen=1;Oasis=2;Joy Division=2;The Smiths=2;Nirvana=3;Pearl Jam=3;Soundgarden=3;The Sugarcubes=4;U2=5
4V|Kenen albumi tämä on?|Radiohead;Depeche Mode;Muse;Coldplay|OK Computer=1;Kid A=1;In Rainbows=1;Violator=2;Music for the Masses=2;Ultra=2;Absolution=3;Origin of Symmetry=3;Parachutes=4;Viva la Vida=4
4V|Kuka oopperan sävelsi?|Verdi;Puccini;Wagner;Rossini;Bizet|Rigoletto=1;Nabucco=1;Aida=1;Tosca=2;Turandot=2;La bohème=2;Parsifal=3;Tannhäuser=3;Sevillan parturi=4;Carmen=5
4V|Mitä soitinta jazzmuusikko soitti?|Piano;Saksofoni;Trumpetti;Basso;Rummut|Thelonious Monk=1;Bill Evans=1;Oscar Peterson=1;Charlie Parker=2;John Coltrane=2;Miles Davis=3;Chet Baker=3;Charles Mingus=4;Ron Carter=4;Art Blakey=5
4V|Mihin suomalaisyhtyeeseen muusikko kuului?|Hanoi Rocks;Hurriganes;Dingo;Yö;Popeda|Michael Monroe=1;Andy McCoy=1;Remu Aaltonen=2;Albert Järvinen=2;Cisse Häkkinen=2;Neumann=3;Jonttu Virta=3;Olli Lindholm=4;Pate Mustajärvi=5;Costello Hautamäki=5
4V|Mikä maa voitti euroviisut tällä kappaleella?|Ruotsi;Norja;Tanska;Italia;Irlanti|Euphoria=1;Heroes=1;Tattoo=1;Fairytale=2;La det swinge=2;Nocturne=2;Only Teardrops=3;Fly on the Wings of Love=3;Zitti e buoni=4;Hold Me Now=5
4V|Kuka oli yhtyeen rumpali?|Keith Moon;John Bonham;Phil Collins;Dave Grohl|The Who=1;My Generation=1;Baba O'Riley=1;Led Zeppelin=2;Kashmir=2;Moby Dick -rumpusoolo=2;Genesis=3;In the Air Tonight=3;Nirvana=4;Nevermind-albumi=4
4J|Järjestä euroviisuvoittajat vanhimmasta uusimpaan.|Waterloo;Ne partez pas sans moi;Diva;Fly on the Wings of Love;Hard Rock Hallelujah;Fairytale;Satellite;Euphoria;Arcade;Tattoo
4J|Järjestä albumit vanhimmasta uusimpaan.|Pet Sounds;Abbey Road;The Dark Side of the Moon;Rumours;Thriller;Appetite for Destruction;Nevermind;OK Computer;Back to Black;Random Access Memories
4J|Järjestä Nightwishin albumit vanhimmasta uusimpaan.|Angels Fall First;Oceanborn;Wishmaster;Century Child;Once;Dark Passion Play;Imaginaerum;Endless Forms Most Beautiful;Human. :II: Nature.;Yesterwynde
4J|Järjestä Queenin albumit vanhimmasta uusimpaan.|Queen;Queen II;Sheer Heart Attack;A Night at the Opera;A Day at the Races;News of the World;Jazz;The Game;Hot Space;The Works
4J|Järjestä David Bowien kappaleet vanhimmasta uusimpaan.|Space Oddity;Changes;Starman;Rebel Rebel;Fame;Heroes;Ashes to Ashes;Let's Dance;Hallo Spaceboy;Lazarus
`;
