import type { Kuva, Rng } from '../../types.ts';
import { isInt } from '../../util.ts';

/** Loppujuoksu ulko-ovelle: aihe ja kolme vaihtoehtoa, joista jokaisesta päätetään, sopiiko se aiheeseen. */
export interface Juoksuaihe {
  prompt: string;
  items: Kuva[];
  /** sopiiko vaihtoehto aiheeseen */
  oikein: boolean[];
}

/** Aikuisten aiheet: sopivat ja sopimattomat. Joka kerralla arvotaan kolme, joten sama aihe on eri kerralla erilainen. */
const AIKUISET = `Mitkä näistä maista ovat ilman merenrantaa?|Itävalta;Unkari;Mongolia|Kroatia;Puola;Belgia
Mitkä näistä ovat nisäkkäitä?|Valas;Lepakko;Vesinokkaeläin|Pingviini;Salamanteri;Merihevonen
Ketkä ovat saaneet Nobelin kirjallisuuspalkinnon?|Bob Dylan;Winston Churchill;F. E. Sillanpää|Väinö Linna;Stephen King;Astrid Lindgren
Ketkä ovat olleet Suomen presidenttejä?|Kyösti Kallio;Lauri Kristian Relander;P. E. Svinhufvud|Väinö Tanner;A. K. Cajander;T. M. Kivimäki
Ketkä ovat kävelleet Kuun pinnalla?|Neil Armstrong;Buzz Aldrin;Alan Shepard|Juri Gagarin;Michael Collins;Jim Lovell
Mitkä ovat Queenin kappaleita?|Bohemian Rhapsody;Under Pressure;Radio Ga Ga|Hotel California;Stairway to Heaven;Africa
Mitkä ovat pääkaupunkeja?|Canberra;Ottawa;Bern|Istanbul;Sydney;Rio de Janeiro
Mitkä maat ovat pinta-alaltaan Suomea suurempia?|Espanja;Ruotsi;Ranska|Italia;Iso-Britannia;Puola
Mitkä luut ovat päässä?|Poskiluu;Vasaraluu;Nenäluu|Värttinäluu;Häpyluu;Solisluu
Mitkä ovat Aki Kaurismäen elokuvia?|Mies vailla menneisyyttä;Kuolleet lehdet;Leningrad Cowboys Go America|Napapiirin sankarit;Paha maa;Häjyt
Mitkä ovat alkuaineita?|Kupari;Neon;Rikki|Pronssi;Messinki;Teräs
Mitkä ovat Shakespearen näytelmiä?|Macbeth;Myrsky;Kesäyön unelma|Faust;Lokki;Nukkekoti
Mitkä kaupungit ovat pohjoisempana kuin Helsinki?|Reykjavik;Anchorage;Trondheim|Tukholma;Oslo;Pietari
Mitkä voittivat parhaan elokuvan Oscarin?|Titanic;Gladiaattori;Kummisetä|Avatar;Tähtien sota;E.T.
Mitkä ovat kasvitieteen mukaan marjoja?|Banaani;Tomaatti;Viinirypäle|Mansikka;Vadelma;Kirsikka
Mitkä maat ovat voittaneet Euroviisut?|Viro;Kreikka;Azerbaidžan|Islanti;Malta;Kypros
Missä maksetaan euroilla?|Viro;Kroatia;Slovakia|Ruotsi;Tšekki;Puola
Mitkä ovat juustoja?|Manchego;Pecorino;Gruyère|Prosciutto;Focaccia;Chorizo
Ketkä olivat Rooman keisareita?|Nero;Caligula;Hadrianus|Julius Caesar;Spartacus;Cicero
Mitkä ovat kaupunkeja eivätkä vain kuntia?|Kauhajoki;Parkano;Kemijärvi|Sotkamo;Nurmijärvi;Kittilä
Mitkä keksittiin ennen vuotta 1900?|Puhelin;Hissi;Röntgenkuva|Televisio;Penisilliini;Mikroaaltouuni
Mitkä ovat Abban kappaleita?|Waterloo;Fernando;Chiquitita|Rasputin;Daddy Cool;Moskau
Ketkä ovat Kalevalan hahmoja?|Kullervo;Louhi;Antero Vipunen|Jussi Koskela;Juhani Jukola;Mörkö
Mitkä ovat Renny Harlinin ohjaamia elokuvia?|Die Hard 2;Cliffhanger;Deep Blue Sea|Top Gun;Speed;Rambo
Mitkä automerkit kuuluvat Volkswagen-konserniin?|Audi;Škoda;Porsche|Opel;BMW;Volvo
Mitkä maat ovat voittaneet jääkiekon maailmanmestaruuden?|Suomi;Ruotsi;Yhdysvallat|Sveitsi;Norja;Latvia`;

/** Lasten aiheet: kolme kuvaa valmiissa järjestyksessä (kertojan ääni on tehty etukäteen). + = sopii. */
const LAPSET = `Mitkä osaavat lentää?|+bat Lepakko;-penguin Pingviini;+owl Pöllö
Mitkä asuvat meressä?|-fox Kettu;+sperm-whale Valas;+sea-star Meritähti
Mitkä ovat hedelmiä?|+banana Banaani;+pear Päärynä;-potato Peruna
Mitkä ovat kylmiä?|+ice-cream-cone Jäätelö;-campfire Nuotio;+snowman Lumiukko
Millä voi soittaa musiikkia?|-trench-spade Lapio;+guitar Kitara;-spanner Jakoavain
Mitkä kulkevat raiteilla?|+steam-locomotive Höyryveturi;-bus Bussi;+subway-train Metro
Mitkä munivat munia?|+chicken Kana;+turtle Kilpikonna;-feline Kissa
Millä on pyörät?|+skateboard Rullalauta;-sailboat Purjevene;+truck Kuorma-auto
Mitkä ovat dinosauruksia?|-elephant Norsu;+dinosaur-rex Tyrannosaurus;+diplodocus Diplodokus
Mitkä näkyvät taivaalla yöllä?|+moon Kuu;-rainbow-star Sateenkaari;+polar-star Tähti
Mitkä laitetaan jalkaan?|+boots Saappaat;+socks Sukat;-top-hat Hattu
Mitkä nukkuvat talviunta?|+bear-face Karhu;-horse-head Hevonen;+hedgehog Siili
Mitkä ovat satuolentoja?|+unicorn Yksisarvinen;+dragon-head Lohikäärme;-camel Kameli
Millä on kuusi jalkaa?|+ant Muurahainen;-spider-alt Hämähäkki;+ladybug Leppäkerttu
Mitkä menevät rikki, jos ne putoavat?|-pillow Tyyny;+big-egg Kananmuna;+mirror-mirror Peili
Mitkä ovat makeita?|+honey-jar Hunaja;+chocolate-bar Suklaa;-lemon Sitruuna
Mitkä elävät Suomen metsissä?|+squirrel Orava;-tiger-head Tiikeri;-kangaroo Kenguru
Mistä tulee valoa?|+flashlight Taskulamppu;+sun Aurinko;-claw-hammer Vasara
Mitkä ovat lintuja?|+swan Joutsen;+ostrich Strutsi;+penguin Pingviini
Mitkä painavat enemmän kuin auto?|+elephant Norsu;-mouse Hiiri;-chicken Kana
Mitkä ovat vihreitä?|+frog Sammakko;-strawberry Mansikka;+cactus Kaktus
Mitkä sopivat saunaan?|+towel Pyyhe;+ladle Löylykauha;-tv Televisio
Mitkä ovat syötäviä?|-soap Saippua;+carrot Porkkana;-candle-light Kynttilä
Mitkä ovat soittimia?|-hourglass Tiimalasi;-washing-machine Pesukone;+drum Rumpu
Mitkä asuvat Afrikassa?|-polar-bear Jääkarhu;+lion Leijona;-panda Panda
Mitkä ovat kuumia?|-ice-cube Jääpala;+volcano Tulivuori;-snowman Lumiukko
Mitkä kulkevat veden alla?|-air-balloon Kuumailmapallo;+submarine Sukellusvene;-farm-tractor Traktori
Mitkä ovat hyönteisiä?|-frog Sammakko;-snail Etana;+butterfly Perhonen
Millä mitataan aikaa?|+alarm-clock Herätyskello;-measure-tape Mittanauha;-scales Vaaka
Mitkä tulevat lehmästä?|+milk-carton Maito;-honey-jar Hunaja;-big-egg Kananmuna
Mitkä ovat pienempiä kuin kissa?|-horse-head Hevonen;-cow Lehmä;+mouse Hiiri
Mitkä ovat keltaisia?|-tomato Tomaatti;+banana Banaani;-broccoli Parsakaali
Mitkä laitetaan päähän?|-winter-gloves Lapaset;-slippers Tossut;+winter-hat Pipo
Millä voi leikata paperia?|+scissors Sakset;-spoon Lusikka;-pillow Tyyny`;

export const LASTEN_AIHEET: Juoksuaihe[] = LAPSET.split('\n').map((r) => {
  const [prompt, x] = r.split('|');
  const osat = x.split(';').map((y) => /^([+-])(\S+) (.+)$/.exec(y)!);
  return { prompt, items: osat.map((o) => ({ e: o[2], n: o[3] })), oikein: osat.map((o) => o[1] === '+') };
});
export interface Aihevarasto {
  prompt: string;
  hyvat: string[];
  huonot: string[];
}
/** Rivit muodossa kysymys|sopiva;sopiva;sopiva|sopimaton;sopimaton;sopimaton */
export const aihevarasto = (rivit: readonly string[]): Aihevarasto[] => rivit.map((r) => {
  const [prompt, a, b] = r.split('|');
  return { prompt, hyvat: a.split(';'), huonot: b.split(';') };
});
const AIKUISTEN_AIHEET = aihevarasto(AIKUISET.split('\n'));
export const AIKUISTEN_KYSYMYKSET: readonly string[] = AIKUISTEN_AIHEET.map((x) => x.prompt);

/**
 * Oikea valinta on askel eteenpäin ja väärä askel taaksepäin. Valitsematta jättäminen ei liikuta mihinkään.
 * Valinta on bittikartta: 1 = ensimmäinen, 2 = toinen, 4 = kolmas. `n` = montako vaihtoehtoa pelaaja näki.
 */
export const juoksuaskeleet = (a: Pick<Juoksuaihe, 'oikein'>, raw: unknown, n: number): number =>
  isInt(raw) ? a.oikein.slice(0, n).reduce((summa, sopii, i) => (raw & (1 << i) ? summa + (sopii ? 1 : -1) : summa), 0) : 0;

/** Arpoo aiheet ja niiden kolme vaihtoehtoa: sopivia on yhdestä kolmeen, noin puolet kaikista, joten kaiken valitseminen ei kannata. */
export const arvoAiheet = (rng: Rng, varasto: readonly Aihevarasto[], n: number): Juoksuaihe[] =>
  rng.shuffle(varasto).slice(0, n).map((x) => {
    const hyvia = rng.pick([1, 1, 1, 1, 2, 2, 3]);
    const osat = rng.shuffle([
      ...rng.shuffle(x.hyvat).slice(0, hyvia).map((s) => [s, true] as const),
      ...rng.shuffle(x.huonot).slice(0, 3 - hyvia).map((s) => [s, false] as const),
    ]);
    return { prompt: x.prompt, items: osat.map(([s]) => ({ e: '', n: s })), oikein: osat.map(([, o]) => o) };
  });
/** Kierrosten aiheet pelin alussa. */
export function juoksuaiheet(rng: Rng, n: number): { kids: Juoksuaihe; adults: Juoksuaihe }[] {
  const lapset = rng.shuffle(LASTEN_AIHEET);
  return arvoAiheet(rng, AIKUISTEN_AIHEET, n).map((adults, i) => ({ kids: lapset[i], adults }));
}
/** Lapselle luetaan myös vaihtoehdot. */
export const lapsenAihe = (a: Pick<Juoksuaihe, 'prompt' | 'items'>): string => `${a.prompt} ${a.items.map((x) => x.n).join(', ')}.`;
