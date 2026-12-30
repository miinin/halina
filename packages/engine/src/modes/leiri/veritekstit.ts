import type { Kuva } from '../../types.ts';

/**
 * Kuoppajaisvisan (K-18) tekstit: kellarin kokeiden aiheet, Isännän repliikit ja loppupaon aiheet. Kauhu on elokuvien kauhua:
 * ei sairauksia, onnettomuuksia, hautajaisia, itsetuhoa eikä oikeita uhreja. Visakysymykset ovat tiedostossa content/packs/veri.ts.
 */

const rivit = (s: string) => s.trim().split('\n');

/** Armonanomus: uhri vastaa enintään 60 merkillä ja muut äänestävät, kuka säästetään. */
export const ANOMUKSET = rivit(`
Miksi juuri sinut kannattaa säästää?
Poliisi avaa autosi takakontin. Mitä sanot?
Mitä teit viime yönä kello kolme?
Miten selität tahran motellin matossa?
Lahjo Isäntä. Mitä tarjoat?
Mikä on pahin rikoksesi, josta et jäänyt kiinni?
Kenet Isännän pitäisi ottaa sinun tilallesi ja miksi?
Mitä lupaat tehdä, jos pääset täältä elävänä?
Keksi alibi, jota kukaan ei viitsi tarkistaa.
Kirjoita tästä motellista yhden tähden arvostelu.
Mikä salaisuus saisi Isännän kalpenemaan?
Millä lauseella harhautat murhaajan?
Mitä huusit, kun valot sammuivat?
Miksi lapiossasi on tuoretta multaa?
Selitä rikostutkijalle, miksi sinulla on kolme passia.
Mikä oli virheesi täydellisessä rikoksessa?
Millainen murhaaja sinusta tulisi?
Mikä on maailman huonoin piilopaikka?
Naapuri kuuli kaiken. Mitä sanot hänelle?
Mitä Isäntä löysi matkalaukustasi?
Miksi soitit poliisille ja suljit puhelimen?
Mikä on viimeinen asia, jonka kerrot Isännälle?
`);

/** Sama ajatus: uhri selviää, jos joku toinen kirjoittaa saman sanan. Vastauksia pitää olla monta, mutta vain muutama ilmeinen. */
export const SAMAT_AIHEET = rivit(`
Paikka, johon ei mennä yöllä yksin
Ase, joka löytyy jokaisesta keittiöstä
Eläin, jonka kanssa et halua samaan huoneeseen
Asia, jonka rikollinen unohtaa rikospaikalle
Huone, johon kauhuelokuvassa ei pitäisi mennä
Työkalu, joka on väärissä käsissä pelottava
Ammatti, joka sopisi murhaajalle
Ääni, joka herättää kesken unen
Ruumiinosa, jota ilman pärjää
Asia, joka piilotetaan ennen vieraiden tuloa
Ruoka, johon myrkky on helppo piilottaa
Kulkuneuvo, jolla paetaan rikospaikalta
Paikka, johon saalis kätketään
Esine, jolla murtaudutaan sisään
Syy, jonka takia pariskunnat riitelevät
Asia, jota löytyy jokaisesta kellarista
Juoma, jonka Isäntä tarjoaa ensin
Asuste, jonka kauhuelokuvan murhaaja pukee päälleen
Asia, jonka ottaisit mukaan autiolle saarelle
Asia, jota ei kannata kertoa poliisille
`);

/** Kiristyskirje näkyy hetken ja kirjoitetaan muistista. Enintään 60 merkkiä. */
export const KIRJEET = rivit(`
Jättäkää rahat roskikseen tai soitan haitaria koko yön.
Olen kellarissanne, eikä täällä ole yhtään lamppua.
Vaihdoin lukot, avaimet ja yhden teistä.
Kolme teistä valehtelee ja neljäs pitelee lapiota.
Tuokaa seitsemän kanaa ja yksi hiljainen todistaja.
Löysin päiväkirjastasi sivun, jonka revit irti.
Älkää avatko pakastinta ennen maanantaita.
Huone yhdeksän on varattu, vaikka kukaan ei vastaa.
Kaivoin kuopan valmiiksi, mitat arvioin silmällä.
Siivooja näki kaiken ja pyysi palkankorotusta.
Saatte hampaat takaisin, kun saan moottorisahan.
Vieras huoneessa kuusi maksoi aina väärällä nimellä.
Puhelinlinja katkesi, koska minulla oli sakset.
Matto on uusi, vanha ei tullut enää puhtaaksi.
Poliisi kävi jo ja lähti täältä hyvin vaitonaisena.
Nukkukaa rauhassa, ovet aukeavat vain ulkopuolelta.
Kukaan ei kuule, sillä naapurikin on minun.
Palautan kellon, mutta käsi jää toistaiseksi minulle.
Kahvi on myrkytetty, mutta pulla on ihan hyvää.
Lasken kymmeneen ja kerron sitten, kuka teki sen.
`);

/** Sekoitettu sana ja vihje. Kirjaimista saa vain yhden järkevän sanan. */
export const VERISANAT = rivit(`
VERITAHRA|Ei lähde matosta edes suolalla
MOOTTORISAHA|Kovaääninen tapa ratkaista riita
TUNNUSTUS|Kuulustelija odottaa sitä koko yön
SORMENJÄLKI|Jää lasiin, vaikka kukaan ei ollut paikalla
RIKOSPAIKKA|Eristetään keltaisella nauhalla
ARSENIKKI|Vanhojen dekkarien lempimauste
TODISTAJA|Näki liikaa
TAKAKONTTI|Auton hiljaisin matkustaja on täällä
KÄSIRAUDAT|Poliisin lahjoittama rannekoru
KIRISTYS|Kirje, jossa pyydetään rahaa ja vaitioloa
KUULUSTELU|Kirkas lamppu ja sama kysymys kymmenen kertaa
TEURASTAJA|Ammattilainen, jonka esiliina on aina punainen
VERIKOIRA|Haistaa jälkesi vielä huomennakin
PAKOAUTO|Moottori käy jo kulman takana
KATTOKRUUNU|Putoaa dekkareissa juuri oikeaan aikaan
SALAMURHA|Caesarin maaliskuun viidestoista
GILJOTIINI|Ranskan vallankumouksen terävin keksintö
PEUKALORUUVI|Keskiaikainen tapa nopeuttaa vastaamista
VÄÄRENNÖS|Näyttää aidolta, kunnes asiantuntija saapuu
SOLUTTAUTUJA|Jengin jäsen, jolla on toinenkin esimies
JÄLKIRUOKA|Siihen myrkky yleensä piilotetaan
MYRKKYSIENI|Metsän viimeinen ateria
LUURANKO|Jokaisella on tällainen kaapissaan
`).map((r) => r.split('|') as [string, string]);

/** Epäiltyjen muistikoe: kuka, missä ja millä. Taivutusmuodot tulevat kysymyksiin. */
export interface Epaillyn extends Kuva {
  /** kenellä, tai missä */
  muoto: string;
}
const taivutetut = (s: string): Epaillyn[] => rivit(s).map((r) => {
  const [e, n, muoto = ''] = r.split('|');
  return { e, n, muoto };
});
export const EPAILLYT = taivutetut(`
cook|Kokki|kokilla
farmer|Isäntärenki|isäntärengillä
doctor-face|Tohtori|tohtorilla
police-officer-head|Vartija|vartijalla
clown|Pelle|pellellä
wizard-face|Ennustaja|ennustajalla
pirate-captain|Merikapteeni|merikapteenilla
teacher|Kirjanpitäjä|kirjanpitäjällä
`);
export const ASEET = taivutetut(`
wood-axe|Kirves
bowie-knife|Puukko
scissors|Sakset
claw-hammer|Vasara
trench-spade|Lapio
chainsaw|Moottorisaha
syringe|Ruisku
hand-saw|Saha
`);
export const HUONEET = taivutetut(`
cooking-pot|Keittiö|keittiössä
barrel|Kellari|kellarissa
bathtub|Kylpyhuone|kylpyhuoneessa
stairs|Porraskäytävä|porraskäytävässä
elevator|Hissi|hississä
bookshelf|Kirjasto|kirjastossa
bed|Makuuhuone|makuuhuoneessa
wine-glass|Baari|baarissa
`);

/** Isännän ehdot: ruudut, joiden ominaisuuksiin säännöt viittaavat. */
export const EHTORUUDUT: readonly (Kuva & { elain?: true; lentaa?: true; tera?: true })[] = [
  { e: 'bat', n: 'Lepakko', elain: true, lentaa: true }, { e: 'raven', n: 'Korppi', elain: true, lentaa: true }, { e: 'butterfly', n: 'Yöperhonen', elain: true, lentaa: true },
  { e: 'snake', n: 'Käärme', elain: true }, { e: 'spider-alt', n: 'Hämähäkki', elain: true }, { e: 'mouse', n: 'Rotta', elain: true },
  { e: 'wood-axe', n: 'Kirves', tera: true }, { e: 'bowie-knife', n: 'Puukko', tera: true }, { e: 'scissors', n: 'Sakset', tera: true }, { e: 'hand-saw', n: 'Saha', tera: true },
  { e: 'candle-light', n: 'Kynttilä' }, { e: 'key', n: 'Avain' }, { e: 'skull-crossed-bones', n: 'Pääkallo' }, { e: 'alarm-clock', n: 'Herätyskello' }, { e: 'old-lantern', n: 'Lyhty' }, { e: 'handcuffs', n: 'Käsiraudat' },
];

/**
 * Isännän repliikit. Ne luetaan ääneen valmiiksi tehdyllä kertojan äänellä, joten niissä ei ole nimiä eikä lukuja, jotka
 * vaihtelevat pelistä toiseen.
 */
export const ISANTA = {
  /** sisältövaroitus ennen sääntöjä */
  varoitus: ['Varoitus. Tämä peli on vain aikuisille. Luvassa on murhia, verta ja irti leikattuja sormia. Jos se tuntuu pahalta, poistu nyt. Vielä ovi on auki.'],
  alku: ['Tervetuloa motelliin. Sisään pääsee kuka tahansa. Ulos pääsee yksi.', 'Iltaa, rakkaat vieraat. Avaimet ovat tässä. Kuopat ovat takapihalla.', 'Olen odottanut teitä. Huoneet on siivottu ja kuopat kaivettu.'],
  /** kaikki elossa olevat tiesivät: rikkain joutuu silti kellariin */
  kaikki: ['Kaikki tiesivät. Se ärsyttää minua. Rikkain tulee kellariin.', 'Näin viisaita vieraita. Otan silti rikkaimman.', 'Oikein joka iikka. Säännöt muuttuivat juuri. Rikkain alas.', 'Kaikki oikein. Epäilen yhteistyötä. Rikkain alas kellariin.'],
  /** joku vastasi väärin */
  vaarin: ['Väärin vastanneet, alas kellariin.', 'Väärä vastaus. Portaat ovat tuolla.', 'Voi, voi. Kellarissa on jo valot päällä.', 'Tuo oli väärin. Kellari odottaa.', 'Tietämättömyys tuntuu kohta selkäpiissä.', 'Väärä vastaus. Lapio on jo valmiina.', 'Kuulitteko narinan? Kellarin ovi aukesi juuri.', 'Väärä vastaus on kutsu kellariin.'],
  /** viimeinen elossa oleva tiesi */
  yksin: ['Viimeinen vieras tiesi oikein. Vielä hetken.', 'Yhä hengissä. Sitkeä tapaus.', 'Enää yksi huone varattuna. Nauti hiljaisuudesta.'],
  kuolema: ['Yksi huone vapautui.', 'Siivooja ei pidä tästä.', 'Aamiaisella on taas enemmän tilaa.', 'Lasku jäi maksamatta. Sellaista sattuu.', 'Tuo ei lähde lattiasta millään.', 'Kirjaan tämän aikaiseksi lähdöksi.', 'Kuoppa oli juuri sopivan kokoinen.', 'Takapiha alkaa täyttyä.', 'Lepää rauhassa. Minä en lepää.'],
  selvisi: ['Selvisit. Harmi.', 'Hengissä. Minulla oli jo pesuvesi valmiina.', 'Hyvä on. Takaisin ylös.', 'Onnea riitti. Tällä kertaa.', 'Elossa. Kuoppa jää odottamaan.', 'Takaisin ylös. Näemme vielä.'],
  sormi: ['Kiitos. Tämä menee kokoelmaan.', 'Se oli vain sormi. Niitä on monta.', 'Siisti leikkaus, vaikka itse sanonkin.', 'Purkki alkaa täyttyä.', 'Kaunis kynsi. Nyt se on minun.'],
  ovi: ['Ulko-ovi on auki. Vain yksi mahtuu ulos. Juoskaa!', 'Ulko-ovi aukesi. Juoskaa. Minä kävelen perässä.', 'Kuulitteko? Lukko aukesi. Juoskaa, kun vielä voitte.'],
  ruumis: ['Ruumis vaihtoi juuri omistajaa.', 'Tuo ruumis oli lainassa.', 'Aave sai uudet jalat.', 'Väärä sielu, sama takki.'],
  /** tuomiossa kukaan ei jäänyt vähemmistöön */
  tasan: ['Kukaan ei jäänyt vähemmistöön. Otan siis rikkaimman.'],
  voitto: ['Yksi pääsi ulos. Muut jäävät luokseni.', 'Yksi karkasi. Muille on kuoppa valmiina.', 'Mene. Kerro muille, että täällä on tilaa.'],
  havio: ['Kukaan ei päässyt ulos. Motelli on täynnä.'],
} as const satisfies Record<string, readonly string[]>;

/** Isännän sanat muissa kuin neljän vaihtoehdon tehtävissä: esittely ja mitä hän sanoo, kun joku epäonnistui. */
export const ISANNAN_TEHTAVAT = {
  jarjestys: { alku: 'Järjestystä pitää olla. Myös murhissa.', vaarin: ['Väärä järjestys. Te tulette ensin.', 'Kaikki sekaisin. Aivan kuin kellarissani.'] },
  leikkaus: { alku: 'Veitsi on teidän. Osoittakaa oikea kohta.', vaarin: ['Olet huono kirurgi. Minä en ole.', 'Väärä kohta. Potilas suuttuisi, jos voisi.'] },
  arvio: { alku: 'Arvatkaa luku. Huonoin puolisko tulee kellariin.', vaarin: ['Kauimpana totuudesta. Lähimpänä kellaria.', 'Luvut eivät valehtele. Te arvasitte huonosti.'] },
  kuka: { alku: 'Etsin vanhaa ystävää. Kertokaa, kuka hän on.', vaarin: ['Et tunnistanut häntä. Hän kyllä tunnisti sinut.', 'Vanha ystäväni loukkaantui. Alas kellariin.'] },
  rontgen: { alku: 'Hän ehti niellä todisteet. Mitä vatsassa on?', vaarin: ['Katsoit huonosti. Kellarissa on parempi valo.', 'Väärät esineet. Seuraavaksi tutkin sinun vatsasi.'] },
  tuomio: { alku: 'Nyt te tuomitsette toisenne. Minä vain katselen.', vaarin: ['Vähemmistö alas. Demokratia on julmaa.', 'Enemmistö on puhunut. Muut seuraavat minua.'] },
} as const satisfies Record<string, { alku: string; vaarin: readonly string[] }>;

/** Loppupaon aiheet: sopivat ja sopimattomat. Joka kerralla arvotaan kolme. */
export const VERIAIHEET = rivit(`
Mitkä ovat Alfred Hitchcockin elokuvia?|Psyko;Linnut;Vertigo|Manaaja;Hohto;Halloween
Mitkä kirjat ovat Stephen Kingin?|Carrie;Piina;Uinu, uinu lemmikkini|Uhrilampaat;Dracula;Rosemaryn painajainen
Mitkä näistä ovat myrkkyjä?|Syanidi;Arsenikki;Strykniini|Kollageeni;Keratiini;Kreatiini
Mitkä sienet voivat tappaa?|Valkokärpässieni;Suippumyrkkyseitikki;Myrkkynääpikkä|Karvarousku;Mustatorvisieni;Suppilovahvero
Mitkä ovat ihmisen luita?|Reisiluu;Telaluu;Alasinluu|Nivelkierukka;Akillesjänne;Perna
Ketkä ovat keksittyjä murhaajia?|Hannibal Lecter;Norman Bates;Sweeney Todd|Viiltäjä-Jack;H. H. Holmes;John Dillinger
Ketkä olivat mafiapomoja?|Al Capone;Lucky Luciano;John Gotti|Eliot Ness;Frank Serpico;J. Edgar Hoover
Mitkä eläimet syövät raatoja?|Korppikotka;Hyeena;Ahma|Kirahvi;Laiskiainen;Koala
Minkä eläimen myrkky voi tappaa ihmisen?|Kuutiomeduusa;Kivikala;Kuningaskobra|Rantakäärme;Boakäärme;Piraija
Mitkä kirjat ovat Agatha Christien?|Idän pikajunan arvoitus;Eikä yksikään pelastunut;Kuolema Niilillä|Baskervillen koira;Ruusun nimi;Maltan haukka
Ketkä ovat kirjojen salapoliiseja?|Hercule Poirot;Maria Kallio;Sam Spade|James Bond;Hannibal Lecter;Professori Moriarty
Mitkä ovat olleet vankiloita?|Alcatraz;Sing Sing;Robben Island|Ellis Island;Scotland Yard;Quantico
Mitkä elokuvat David Fincher on ohjannut?|Seitsemän;Zodiac;Gone Girl|Uhrilampaat;Memento;Fargo
Mitkä elokuvat Quentin Tarantino on ohjannut?|Reservoir Dogs;Kill Bill;Jackie Brown|Fargo;Snatch;Scarface
Ketkä historian henkilöt mestattiin?|Marie Antoinette;Anne Boleyn;Englannin Kaarle I|Napoleon;Rasputin;Kleopatra
Mitä elimiä ihmisellä on kaksi?|Munuaiset;Keuhkot;Lisämunuaiset|Maksa;Perna;Haima
Mitä ilman ihminen voi elää?|Perna;Sappirakko;Umpilisäke|Maksa;Sydän;Aivorunko
Mitä veressä on?|Verihiutaleita;Punasoluja;Valkosoluja|Luusoluja;Hermosoluja;Rasvasoluja
Ketkä ovat kauhuelokuvien hahmoja?|Freddy Krueger;Pinhead;Michael Myers|Hannibal Smith;Tony Montana;Frank Underwood
Mitkä kasvit ovat myrkyllisiä?|Kielo;Sormustinkukka;Myrkkykatko|Voikukka;Nokkonen;Siankärsämö
Ketkä kuolevat Shakespearen Hamletissa?|Ofelia;Polonius;Hamlet|Horatio;Macbeth;Julia
Missä elokuvissa tappajana on hai?|Tappajahai;Deep Blue Sea;The Meg|Anaconda;Orca;Piraija
Ketkä ovat näytelleet Hannibal Lecteriä?|Anthony Hopkins;Mads Mikkelsen;Brian Cox|Jack Nicholson;Kevin Spacey;Javier Bardem
Missä kaupungeissa on kuuluisat katakombit?|Rooma;Pariisi;Palermo|Oslo;Reykjavik;Helsinki
Mitkä ovat hämähäkkieläimiä?|Skorpioni;Punkki;Lukki|Tuhatjalkainen;Muurahainen;Torakka
Mitkä eläimet juovat verta?|Vampyyrilepakko;Hyttynen;Iilimato|Skorpioni;Rotta;Sudenkorento
`);
