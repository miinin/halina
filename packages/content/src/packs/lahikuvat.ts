import type { Kuva, SuurennusItem } from '@halina/engine';

/**
 * Suurennuslasin oikeat lähikuvat: tunnus|oikea|viisi harhaa. Tunnus on kuvatiedosto
 * apps/web/src/assets/lahikuvat/<tunnus>.webp. Alussa kuvan keskeltä näkyy vajaa neljännes,
 * joten harhat ovat samanvärisiä tai samanpintaisia asioita.
 */
const RIVIT = `
banaani|banana-peel Banaaninkuori|lemon Sitruuna|corn Maissi|cheese-wedge Juusto|candle-light Kynttilä|sunflower Auringonkukka
kynttila|candle-light Kynttilä|light-bulb Lamppu|cheese-wedge Juusto|honey-jar Hunaja|soap Saippua|campfire Nuotio
nappaimisto|keyboard Näppäimistö|piano-keys Pianon koskettimet|dice-six-faces-five Noppa|photo-camera Kamera|chocolate-bar Suklaalevy|padlock Lukko
valkosipuli|garlic Valkosipuli|big-egg Kananmuna|mushroom Sieni|soap Saippua|nautilus-shell Simpukka|cabbage Kaali
tulitikut|match-tip Tulitikut|pencil Kynät|candle-light Kynttilät|wooden-fence Aita|toothbrush Hammasharja|wood-pile Halot
popcorn|popcorn Popcorn|cookie Keksi|peanut Maapähkinät|bread-slice Leipä|cheese-wedge Juusto|corn Maissi
auringonkukka|sunflower Auringonkukka|bee Mehiläinen|hedgehog Siili|cookie Keksi|pineapple Ananas|coffee-beans Kahvipavut
hammasharja|toothbrush Hammasharja|comb Kampa|broom Luuta|paint-brush Sivellin|keyboard Näppäimistö|ice-cube Jääpala
vesimeloni|watermelon Vesimeloni|tomato Tomaatti|strawberry Mansikka|raspberry Vadelma|rose Ruusu|shiny-apple Omena
appelsiini|orange Appelsiini|carrot Porkkana|lemon Sitruuna|double-fish Lohi|honey-jar Hunaja|banana Banaani
ananas|pineapple Ananas|cactus Kaktus|croc-jaws Krokotiili|frog Sammakko|turtle Kilpikonna|broccoli Parsakaali
mansikka|strawberry Mansikka|raspberry Vadelma|ladybug Leppäkerttu|tomato Tomaatti|mushroom Kärpässieni|cherry Kirsikka
kaktus|cactus Kaktus|spider-alt Hämähäkki|sea-star Meritähti|pine-tree Kuusi|hedgehog Siili|pineapple Ananas
perhonen|butterfly Perhonen|bee Mehiläinen|sunflower Auringonkukka|tiger-head Tiikeri|clownfish Vuokkokala|parrot-head Papukaija
hampurilainen|hamburger Hampurilainen|full-pizza Pizza|hot-dog Hodari|tacos Taco|cheese-wedge Juusto|croissant Voisarvi
shakki|chess-knight Shakkinappulat|bowling-pin Keilat|wooden-chair Tuolit|candle-holder Kynttilänjalka|guitar Kitara|screwdriver Ruuvimeisseli
kahvi|coffee-beans Kahvipavut|chocolate-bar Suklaa|peanut Maapähkinät|acorn Terhot|grapes Viinirypäleet|boots Saappaat
krokotiili|croc-jaws Krokotiili|snake Käärme|frog Sammakko|turtle Kilpikonna|butterfly Perhonen|parrot-head Papukaija
voisarvi|croissant Voisarvi|bread-slice Leipä|cookie Keksi|donut Donitsi|nautilus-shell Simpukka|full-pizza Pizza
koira|sitting-dog Koira|cat Kissa|bear-face Karhu|mouse Hiiri|gorilla Gorilla|sheep Lammas
donitsi|donut Donitsi|cookie Keksi|chocolate-bar Suklaa|ice-cream-cone Jäätelö|full-pizza Pizza|car-wheel Rengas
karpassieni|mushroom Kärpässieni|strawberry Mansikka|ladybug Leppäkerttu|tomato Tomaatti|santa-hat Tonttulakki|crab Rapu
golfpallo|golf-flag Golfpallo|big-egg Kananmuna|mushroom Sieni|snowman Lumiukko|teapot Teepannu|soap Saippua
siili|hedgehog Siili|squirrel Orava|sitting-dog Koira|owl Pöllö|mouse Hiiri|broom Luuta
lehti|oak-leaf Puun lehti|cabbage Kaali|frog Sammakko|air-balloon Kuumailmapallo|kite Leija|butterfly Perhonen
lamppu|light-bulb Hehkulamppu|candle-light Kynttilä|honey-jar Hunajapurkki|hourglass Tiimalasi|campfire Nuotio|jellyfish Meduusa
papukaija|parrot-head Papukaija|chicken Kana|clownfish Vuokkokala|sunflower Auringonkukka|butterfly Perhonen|duck Ankka
piano|piano-keys Pianon koskettimet|keyboard Näppäimistö|penguin Pingviini|chocolate-bar Suklaa|panda Panda|book-cover Kirja
pizza|full-pizza Pizza|cookie Keksi|bread-slice Leipä|croissant Voisarvi|cheese-wedge Juusto|pie-slice Piirakka
vadelma|raspberry Vadelmat|strawberry Mansikat|grapes Viinirypäleet|cherry Kirsikat|rose Ruusu|octopus Mustekala
ruusu|rose Ruusu|tomato Tomaatti|crown Kuninkaan viitta|strawberry Mansikka|cabbage Kaali|santa-hat Tonttulakki
sakset|scissors Sakset|horseshoe Hevosenkenkä|key Avain|padlock Lukko|anchor Ankkuri|spoon Lusikka
etana|snail Etana|nautilus-shell Simpukka|tiger-head Tiikeri|guitar Kitara|honey-jar Hunaja|snake Käärme
kaarme|snake Käärme|frog Sammakko|croc-jaws Krokotiili|parrot-head Papukaija|double-fish Kala|cactus Kaktus
hamahakki|spider-alt Hämähäkki|crab Rapu|caterpillar Toukka|bee Mehiläinen|tree-branch Oksa|chicken Kanan jalka
meritahti|sea-star Meritähti|cookie Keksi|crab Rapu|pie-slice Piirakka|frog Sammakko|mushroom Sieni
halko|wood-pile Puun kanto|carrot Porkkana|orange Appelsiini|violin Viulu|double-fish Lohi|cookie Keksi
lanka|yarn Lankakerät|sheep Lammas|tree-branch Lintu|fluffy-cloud Pilvi|broccoli Parsakaali|socks Sukka
kaali|cabbage Kaali|pear Päärynä|oak-leaf Puun lehti|shiny-apple Omena|kite Leija|ghost Kummitus
hunajakenno|beehive Hunajakenno|pineapple Ananas|cheese-wedge Juusto|cookie Keksi|fishing-net Verkko|corn Maissi
`;

const kuva = (x: string): Kuva => ({ e: x.slice(0, x.indexOf(' ')), n: x.slice(x.indexOf(' ') + 1) });
export const LAHIKUVAT: SuurennusItem[] = RIVIT.trim().split('\n').map((r) => {
  const [tunnus, oikea, ...harhat] = r.split('|');
  return { id: `lahi-${tunnus}`, kuva: tunnus, ...kuva(oikea), harhat: harhat.map(kuva) };
});
