import type { VeriMuu } from '@halina/engine';

/**
 * Kuoppajaisvisan (K-18) muut tehtävät kuin neljän vaihtoehdon kysymykset. Samat rajat kuin tiedostossa veri.ts: ei sairauksia,
 * onnettomuuksia, hautajaisia, itsetuhoa eikä oikeita uhreja meidän ajaltamme. Jokainen vastaus on tarkistettavissa.
 */

/** Rivi: aihe|kysymys|alkupää;loppupää|asia=lisätieto;… oikeassa järjestyksessä */
const JARJESTYKSET = `
Mestaukset|Kuka näistä mestattiin ensin ja kuka viimeisenä?|Ensin;Viimeisenä|Anne Boleyn=1536;Maria Stuart=1587;Kaarle I=1649;Marie Antoinette=1793
Murhatut hallitsijat|Kuka murhattiin ensin ja kuka viimeisenä?|Ensin;Viimeisenä|Julius Caesar=44 eaa.;Kustaa III=1792;Abraham Lincoln=1865;Arkkiherttua Frans Ferdinand=1914
Kauhuelokuvat|Mikä elokuva on vanhin ja mikä uusin?|Vanhin;Uusin|Psyko=1960;Manaaja=1973;Hohto=1980;Scream=1996
Kauhukirjat|Mikä kirja on vanhin ja mikä uusin?|Vanhin;Uusin|Frankenstein=1818;Dracula=1897;Carrie=1974;Uhrilampaat=1988
Elokuvien murhaajat|Kuka astui valkokankaalle ensin ja kuka viimeisenä?|Ensin;Viimeisenä|Norman Bates=1960;Michael Myers=1978;Freddy Krueger=1984;Ghostface=1996
Luut|Mikä luu on pisin ja mikä lyhin?|Pisin;Lyhin|Reisiluu=noin 45 cm;Olkaluu=noin 33 cm;Solisluu=noin 15 cm;Korvan jalustin=3 mm
Leikkauspöytä|Mikä elin painaa eniten ja mikä vähiten?|Painavin;Kevyin|Maksa=1,5 kg;Sydän=300 g;Munuainen=150 g;Kilpirauhanen=20 g
Tappajaeläimet|Mikä eläin tappaa eniten ihmisiä ja mikä vähiten?|Eniten;Vähiten|Käärme=noin 100 000 vuodessa;Krokotiili=noin 1 000;Virtahepo=noin 500;Hai=alle 10
Leukojen voima|Kenellä on kovin purenta ja kenellä heikoin?|Kovin;Heikoin|Krokotiili;Hyeena;Susi;Ihminen
Hamlet|Missä järjestyksessä he kuolevat näytelmässä?|Ensin;Viimeisenä|Polonius=kolmas näytös;Ofelia=neljäs näytös;Kuningatar Gertrud=viides näytös;Hamlet=aivan lopussa
Dekkarit|Kuka etsivä keksittiin ensin ja kuka viimeisenä?|Ensin;Viimeisenä|C. Auguste Dupin=1841;Sherlock Holmes=1887;Hercule Poirot=1920;Philip Marlowe=1939
Haudat|Mikä hauta on vanhin ja mikä nuorin?|Vanhin;Nuorin|Kheopsin pyramidi=noin 2560 eaa.;Tutankhamonin hauta=noin 1323 eaa.;Kiinan ensimmäisen keisarin hauta=noin 210 eaa.;Taj Mahal=1600-luku
Myrkyt|Mikä tappaa pienimmällä annoksella ja mikä vaatii eniten?|Pienin annos;Suurin annos|Botuliini;Risiini;Syanidi;Ruokasuola
Veri|Mikä veriryhmä on Suomessa yleisin ja mikä harvinaisin?|Yleisin;Harvinaisin|A=44 %;O=31 %;B=17 %;AB=8 %
Takapihan kuoppa|Mikä maatuu nopeimmin ja mikä hitaimmin?|Nopein;Hitain|Banaaninkuori=viikkoja;Puuvillapaita=kuukausia;Nahkakenkä=kymmeniä vuosia;Lasipullo=tuhansia vuosia
Kauhusarjat|Mikä sarja alkoi ensin ja mikä viimeisenä?|Ensin;Viimeisenä|Twin Peaks=1990;Salaiset kansiot=1993;Dexter=2006;Stranger Things=2016
Murhapelit|Mikä peli julkaistiin ensin ja mikä viimeisenä?|Ensin;Viimeisenä|Cluedo=1949;Doom=1993;Resident Evil=1996;Among Us=2018
Otsikot|Kuka rikollinen oli otsikoissa ensin ja kuka viimeisenä?|Ensin;Viimeisenä|Jesse James=surmattiin 1882;Viiltäjä-Jack=1888;Al Capone=tuomittiin 1931;D. B. Cooper=katosi 1971
Pitkä elämä|Mikä eläin elää pisimpään ja mikä lyhimpään?|Pisimpään;Lyhimpään|Islanninsimpukka=yli 500 vuotta;Grönlanninhai=yli 250 vuotta;Norsu=noin 70 vuotta;Hiiri=noin 2 vuotta
Stephen King|Mikä filmatisointi on vanhin ja mikä uusin?|Vanhin;Uusin|Carrie=1976;Hohto=1980;Piina=1990;Vihreä maili=1999
Vampyyrit|Mikä vampyyritarina on vanhin ja mikä uusin?|Vanhin;Uusin|Dracula-romaani=1897;Nosferatu-elokuva=1922;Buffy, vampyyrintappaja=1997;Twilight-elokuva=2008
Zombit|Mikä zombitarina on vanhin ja mikä uusin?|Vanhin;Uusin|Elävien kuolleiden yö=1968;Thriller-musiikkivideo=1983;Shaun of the Dead=2004;The Walking Dead -sarja=2010
Hirviöt|Mikä hirviö on pisin ja mikä lyhin?|Pisin;Lyhin|Godzilla=vähintään 50 m;King Kong=noin 7 m vuoden 1933 elokuvassa;Chewbacca=2,3 m;Chucky=alle metrin
Rikollisjahti|Mikä otettiin käyttöön ensin ja mikä viimeisenä?|Ensin;Viimeisenä|Sormenjäljet=1890-luku;Valheenpaljastin=1921;DNA-tutkinta=1986;Kasvojentunnistus puhelimessa=2010-luku
`;

/** Rivi: kysymys|vastaus|kohdat x,y,säde. Mitat ovat liitupiirroksen yksiköitä (300 × 600, uhri makaa selällään). */
const LEIKKAUKSET = `
Mitä elintä kotka nokki Prometheuksesta joka päivä?|Maksa|128,254,32
Mihin vaarna lyödään, jotta vampyyri pysyy haudassaan?|Sydän|158,208,30
Mistä vampyyri puree?|Kaula|150,126,28
Mistä kohdasta Akilles oli haavoittuva?|Kantapää|112,572,28;188,572,28
Missä on perna?|Perna|186,254,28
Missä on umpilisäke?|Umpilisäke|122,342,28
Missä on kilpirauhanen?|Kilpirauhanen|150,130,24
Missä insuliini syntyy?|Haima|152,284,30
Missä sappi varastoidaan?|Sappirakko|130,270,28
Missä on toinen munuaisista?|Munuainen|122,288,27;178,288,27
Missä on virtsarakko?|Virtsarakko|150,372,28
Missä on kateenkorva?|Kateenkorva|150,176,28
Missä on ihmisen pisin luu?|Reisiluu|119,403,28;117,426,28;116,448,26;181,403,28;183,426,28;184,448,26
Missä on ihmisen pienin luu?|Korvan jalustin|112,66,24;188,66,24
Mistä luusta Eeva tehtiin?|Kylkiluu|114,215,24;112,240,24;186,215,24;188,240,24
Missä on solisluu?|Solisluu|115,152,24;185,152,24
Missä on polvilumpio?|Polvilumpio|115,472,26;185,472,26
Minne isku tuntuu sähköiskulta?|Kyynärpää|62,287,27;238,287,27
Missä on puremalihas?|Leukalihas|122,90,22;178,90,22
Mihin Frankensteinin elokuvahirviön pultit on ruuvattu?|Kaulan sivut|130,126,24;170,126,24
Kummassa kädessä Freddy Krueger pitää veitsikäsinettään?|Oikea käsi|34,430,40
Missä on Harry Potterin arpi?|Otsa|150,36,28
Missä on olkaluu?|Olkaluu|84,195,24;76,225,24;69,255,24;216,195,24;224,225,24;231,255,24
Missä on pallea?|Pallea|122,240,24;150,238,24;178,240,24
Missä on rintalasta?|Rintalasta|150,176,22;150,203,22;150,228,22
`;

/** Rivi: aihe|kysymys|vastaus|yksikkö. Vuosilukuja ei kysytä: kymmenen prosentin raja olisi niissä liian väljä. */
const ARVIOT = `
Mestaukset|Montako ihmistä Ranskan vallankumouksen hirmuhallinto virallisesti mestautti?|16594|ihmistä
Kauhuleffat|Montako leikkausta on Psykon suihkumurhassa?|52|leikkausta
Haudat|Montako ihmistä lepää Pariisin katakombeissa?|6000000|ihmistä
Kummitustalot|Montako huonetta on Winchesterin mystisessä talossa Kaliforniassa?|160|huonetta
Muumiot|Montako vuotta vanha jäämies Ötzi suunnilleen on?|5300|vuotta
Haudat|Montako kiloa painaa Kheopsin pyramidin kivi keskimäärin?|2500|kiloa
Uni|Montako tuntia Randy Gardner valvoi putkeen kokeessa vuonna 1964?|264|tuntia
Ötökät|Montako jalkaa on eläimellä, jolla on eniten jalkoja maailmassa?|1306|jalkaa
Ötökät|Montako silmää on kahdeksalla ristihämähäkillä yhteensä?|64|silmää
Sydän|Montako kertaa hiiren sydän lyö minuutissa?|600|kertaa
Sydän|Montako kertaa ihmisen sydän lyö vuorokaudessa?|100000|kertaa
Sydän|Montako litraa verta sydän pumppaa vuorokaudessa?|7200|litraa
Leikkauspöytä|Montako grammaa aikuisen ihmisen sydän painaa?|300|grammaa
Leikkauspöytä|Montako grammaa ihmisen aivot painavat?|1400|grammaa
Leikkauspöytä|Montako luuta on yhdessä kädessä ranteineen?|27|luuta
Leikkauspöytä|Montako luuta vastasyntyneellä suunnilleen on?|300|luuta
Vankilat|Montako miestä yritti paeta Alcatrazin vankilasta?|36|miestä
Dekkarit|Montako dekkaria Agatha Christie kirjoitti?|66|kirjaa
Dekkarit|Montako tarinaa Arthur Conan Doyle kirjoitti Sherlock Holmesista?|60|tarinaa
Dekkarit|Montako kertaa Agatha Christien Hiirenloukku oli esitetty Lontoossa maaliskuussa 2025?|30000|kertaa
Pedot|Montako hammasta valkohailla on suussaan?|300|hammasta
Pedot|Kuinka lujaa karhu juoksee?|50|km/h
Arkut|Montako senttiä pitkä oli maailman pisin mies Robert Wadlow?|272|senttiä
Vankilat|Montako vuotta Andy Dufresne istuu vankilassa elokuvassa Rita Hayworth - avain pakoon?|19|vuotta
Ruumis|Montako senttiä hiukset kasvavat vuodessa?|15|senttiä
Hampaat|Montako hammasta aikuisella on, jos viisaudenhampaat lasketaan mukaan?|32|hammasta
`;

/** Rivi: vastaus;muut hyväksytyt|vihje|vihje|vihje|vihje */
const KUKA_OLEN = `
Dracula;Kreivi Dracula;Vampyyri|Nukun päivät laatikossa.|En näy peilissä.|Linnani on Transilvaniassa.|Valkosipuli pilaa iltani.
Frankensteinin hirviö;Frankenstein;Hirviö|Minut koottiin monesta miehestä.|Heräsin laboratoriossa.|Mary Shelley keksi minut.|Kaikki luulevat, että minulla on tekijäni nimi.
Sherlock Holmes;Holmes;Sherlock|Soitan viulua, kun mietin murhaa.|Asun numerossa 221B.|Paras ystäväni on lääkäri.|Kuolin vesiputouksessa, mutta vain hetkeksi.
Hannibal Lecter;Hannibal;Lecter|Olen psykiatri ja loistava kokki.|Minulle laitetaan kuonokoppa.|Clarice käy luonani kyselemässä.|Osa illallisvieraistani jää ruokalistalle.
Norman Bates;Norman;Bates|Pidän motellia lähes yksin.|Äiti ei pidä vieraistani.|Täytän lintuja.|Suihkustani on tehty elokuvahistoriaa.
Medusa;Gorgo|Kampaaja pelkää minua.|Katseeni jäykistää miehet.|Hiukseni sihisevät.|Perseus vei pääni.
Viikatemies;Kuolema|Kuljen mustassa hupussa.|Työkalullani niitettiin ennen heinää.|Tulen kylään vain kerran.|Pelasin shakkia ritarin kanssa Bergmanin elokuvassa.
Zombi;Zombie;Elävä kuollut;Epäkuollut|Kävelen hitaasti, mutta en väsy.|Ruokalistallani on aivoja.|Minuun pitää osua päähän.|Tanssin Michael Jacksonin videossa.
Ihmissusi;Susi|Kuukalenteri määrää menoni.|Hopealuoti pilaa iltani.|Paitani repeää kerran kuussa.|Aamulla en muista mitään.
Muumio|Olen kääreissä päästä varpaisiin.|Sisäelimeni ovat purkeissa.|Herättäjäni saavat kirouksen.|Asun pyramidissa.
Noita|Kissani tietää liikaa.|Keitän padassa sammakoita.|Lennän töihin luudalla.|Vesi sulatti minut Ozin maassa.
Giljotiini|Olen ranskalainen ja todella terävä.|Lääkäri antoi minulle nimen.|Marie Antoinette tapasi minut kerran.|Teen työni yhdellä iskulla.
Moottorisaha;Saha|Herään, kun narusta vedetään.|Metsuri ottaa minut töihin.|Teksasissa minusta tehtiin elokuva.|Naapurit kuulevat minut kilometrin päähän.
Lapio|Löydyn lähes jokaisesta vajasta.|Hautausmaalla minulla riittää töitä.|Teen kuopan ja täytän sen.|Talvella luon lunta.
Kirves|Minulla on pitkä varsi ja kylmä pää.|Lalli otti minut mukaansa jäälle.|Jack Nicholson tuli kanssani oven läpi.|Halkopino on minun aikaansaannokseni.
Freddy Krueger;Freddy;Krueger|Tapaat minut vain unissasi.|Villapaitani on punavihreä.|Sormissani on veitset.|Osoitteeni on Elm Street.
Pennywise;Se;Pelle;Klovni;Tappajaklovni|Asun viemärissä.|Tarjoan ilmapalloja.|Stephen King keksi minut.|Nenäni on punainen ja hampaita on liikaa.
King Kong;Kong|Kiipeän pilvenpiirtäjiin.|Lentokoneet ärsyttävät minua.|Kotisaarellani asuu dinosauruksia.|Rakastun aina liian pieniin naisiin.
Korppi|Minulla on musta puku ja käheä ääni.|Poen runossa sanon: ei milloinkaan.|Odinilla oli meitä kaksi.|Löydän raadon ennen muita.
Lepakko|Nukun pää alaspäin.|Näen korvillani.|Dracula lainaa ulkonäköäni.|Eräs Gothamin miljonääri pukeutuu minuksi.
Hämähäkki|Kudon ansani itse.|Minulla on kahdeksan jalkaa.|Vaimoni saattaa syödä minut häiden jälkeen.|Käärin illalliseni pakettiin.
Hai;Valkohai;Tappajahai|Hampaani kasvavat aina takaisin.|Haistan veren kaukaa.|Kaksi säveltä riittää kertomaan, että tulen.|Rannat suljetaan, kun selkäni näkyy.
Al Capone;Capone|Minulla oli arpi poskessa ja valta Chicagossa.|Myin kieltolain aikana janoisille.|Verottaja sai minut kiinni.|Asuin Alcatrazissa valtion laskuun.
Viiltäjä-Jack;Viiltäjä Jack;Jack the Ripper|Liikuin Lontoon sumussa.|Lehdet saivat nimissäni kirjeitä.|Työskentelin Whitechapelissa vuonna 1888.|Kukaan ei vieläkään tiedä nimeäni.
Kummitus;Aave;Haamu|Kuljen seinien läpi.|Pukeudun lakanaan.|Minulta jäi jotain kesken.|Kolistelen kahleita keskiyöllä.
Chucky|Olen punatukkainen nukke.|Olen pieni, mutta veitseni ei ole.|Sarjamurhaajan sielu muutti sisääni.|Haluan vain leikkiä.
Rasputin;Grigori Rasputin|Partani oli pitkä ja katseeni vielä pidempi.|Tsaarin perhe kuunteli minua.|Myrkky ei tarinan mukaan tehonnut minuun.|Boney M. teki minusta hitin.
Pyöveli;Teloittaja;Mestaaja|Työasuuni kuuluu huppu.|Asiakkaani eivät valita jälkikäteen.|Kuninkaatkin laskivat päänsä eteeni.|Pölkky ja kirves ovat työkalujani.
Klonkku;Gollum;Smeagol|Puhun itselleni ja aarteelleni.|Syön kalani raakana.|Puraisin erään hobitin sormen poikki.|Asuin luolassa Sumuvuorten alla.
`;

/** Äänestys: ”Kuka teistä…” Vähemmistöön jäänyt lähtee kellariin. */
const TUOMIOT = `
tunnustaisi ensimmäisenä, jos poliisi tarjoaisi pullaa?
pärjäisi parhaiten vankilassa?
puhuisi vartijan avaamaan sellin oven?
jäisi kiinni, koska kehuskelisi rikoksella?
nukkuisi zombihyökkäyksen yli?
kävelisi kauhuelokuvassa yksin kellariin?
kuolisi kauhuelokuvassa ensimmäisenä?
jäisi kauhuelokuvassa viimeisenä henkiin?
osaisi hävittää ruumiin jälkiä jättämättä?
muistaisi käsineet, mutta unohtaisi puhelimensa rikospaikalle?
palkattaisiin pankkiryöstön kuskiksi?
tinkisi palkkamurhaajan hinnasta?
olisi Isännän kaveri ennen aamua?
soittaisi poliisit ennen kuin mitään on tapahtunut?
huutaisi kovimmin, kun valot sammuvat?
söisi todisteet?
kertoisi murhaajalle, missä muut piileskelevät?
kaivaisi suorimman kuopan?
olisi vampyyri ilman, että kukaan huomaisi eroa?
perisi haamulta vuokraa?
selviäisi autiolla saarella pisimpään?
myisi muut, jos palkkio olisi tarpeeksi suuri?
pitäisi pokkansa kuulustelussa koko yön?
osaisi esittää kuollutta vakuuttavimmin?
`;

const rivit = (id: string, taulu: string, tee: (osat: string[], id: string) => VeriMuu): VeriMuu[] => taulu.trim().split('\n').map((r, i) => tee(r.split('|'), `${id}${i + 1}`));
export const VERI_MUUT: VeriMuu[] = [
  ...rivit('vj', JARJESTYKSET, ([topic, prompt, paat, items], id) => ({
    id, muoto: 'jarjestys', topic, prompt, paat: paat.split(';') as [string, string],
    items: items.split(';').map((x) => {
      const [n, tieto] = x.split('=');
      return { n, ...(tieto ? { tieto } : {}) };
    }),
  })),
  ...rivit('vl', LEIKKAUKSET, ([prompt, vastaus, kohdat], id) => ({ id, muoto: 'leikkaus', topic: 'Leikkauspöytä', prompt, vastaus, kohdat: kohdat.split(';').map((x) => x.split(',').map(Number) as [number, number, number]) })),
  ...rivit('va', ARVIOT, ([topic, prompt, vastaus, yksikko], id) => ({ id, muoto: 'arvio', topic, prompt, vastaus: Number(vastaus), yksikko })),
  ...rivit('vk', KUKA_OLEN, ([nimet, ...vihjeet], id) => ({ id, muoto: 'kuka', topic: 'Etsintäkuulutus', prompt: 'Kuka minä olen?', vastaus: nimet.split(';')[0], hyvaksy: nimet.split(';').slice(1), vihjeet })),
  ...rivit('vt', TUOMIOT, ([prompt], id) => ({ id, muoto: 'tuomio', topic: 'Tuomio', prompt })),
];
