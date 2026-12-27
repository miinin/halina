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
mustikka|berry-bush Mustikat|grapes Viinirypäleet|plum Luumut|olive Oliivit|cherry Kirsikat|necklace Helminauha
koivu|birch-trees Koivun tuohi|notebook Vihko|zebra-shield Seepra|bread-slice Leipä|tied-scroll Kirjekäärö|moon Kuu
kolikot|coins Kolikot|shirt-button Napit|medal Mitalit|compact-disc CD-levyt|ring Sormukset|cooking-pot Kattilat
voikukka|dandelion-flower Voikukka|feather Höyhen|spider-web Hämähäkinverkko|sheep Lammas|firework-rocket Ilotulitus|snowflake-1 Lumihiutale
leopardi|feline Leopardi|snake Käärme|butterfly Perhonen|turtle Kilpikonna|owl Pöllö|frog Sammakko
kapyja|pine-tree Käpyjä|hedgehog Siili|nest-eggs Linnunpesä|rose Ruusuja|wood-pile Halkoja|acorn Terhoja
sienenalta|mushroom Sienen alapuoli|umbrella Sateenvarjo|book-cover Kirjan sivut|feather Höyhen|elephant Norsu|manta-ray Rausku
seepra|zebra-shield Seepra|tiger-head Tiikeri|piano-keys Pianon koskettimet|clownfish Vuokkokala|penguin Pingviini|prisoner Vangin puku
kissa|cat Kissa|wolf-head Susi|rabbit Pupu|mouse Hiiri|koala Koala|squirrel Orava
manteli|almond Manteleita|peanut Maapähkinöitä|coffee-beans Kahvipapuja|potato Perunoita|acorn Terhoja|coconuts Kookospähkinöitä
taco|tacos Tacot|hot-dog Hodarit|croissant Voisarvet|pretzel Rinkelit|sandwich Voileivät|banana Banaanit
kahvikuppi|coffee-cup Maitokahvi|cake-slice Kakkupala|chocolate-bar Suklaa|ice-cream-cone Jäätelö|oak-leaf Kuivunut lehti|desert Hiekkadyyni
koripallokori|basketball-basket Koripallokori|kid-slide Liukumäki|fishing-net Kalaverkko|tree-swing Keinu|radio-tower Masto|sailboat Purjevene
jaatelo|ice-cream-cone Jäätelö|big-egg Kananmuna|potato Peruna|moon Kuu|bread-slice Sämpylä|cheese-wedge Juusto
parsa|asparagus Parsa|leek Purjo|pickle Suolakurkku|high-grass Ruoho|snake Käärme|caterpillar Toukka
paprika|bell-pepper Paprika|tomato Tomaatti|chili-pepper Chili|shiny-apple Omena|cherry Kirsikka|strawberry Mansikka
punajuuri|beet Punajuuri|potato Peruna|elephant Norsu|garlic Valkosipuli|stone-pile Kivi|coconuts Kookospähkinä
kameli|camel Kameli|bear-face Karhu|monkey Apina|lion Leijona|sitting-dog Koira|sloth Laiskiainen
toukka|caterpillar Toukka|jellyfish Meduusa|chili-pepper Chili|campfire Nuotio|feather Höyhen|octopus Mustekala
keksi|cookie Keksi|corn Maissi|bowl-of-rice Riisi|hamburger Hampurilainen|beehive Hunajakenno|peanut Maapähkinä
lehma|cow Lehmä|panda Panda|sitting-dog Koira|sheep Lammas|cat Kissa|goat Vuohi
rapu|crab Rapu|croc-jaws Krokotiili|chocolate-bar Suklaa|turtle Kilpikonna|scorpion Skorpioni|boots Saapas
paivankakkara|daisy Päivänkakkara|fried-eggs Paistettu muna|sunflower Auringonkukka|umbrella Rantavarjo|swan Joutsen|lemon Sitruuna
gerbera|daisy Kukka|raspberry Vadelma|beehive Hunajakenno|octopus Mustekala|beet Punajuuri|flamingo Flamingo
sudenkorento|dragonfly Sudenkorento|bee Ampiainen|butterfly Perhonen|tiger-head Tiikeri|hummingbird Kolibri|airplane Lentokone
kotka|eagle-head Kotka|swan Joutsen|polar-bear Jääkarhu|chicken Kana|owl Pöllö|seagull Lokki
kalat|double-fish Kalat|snake Käärme|croc-jaws Krokotiili|armadillo Vyötiäinen|nautilus-shell Simpukat|gecko Lisko
flamingo|flamingo Flamingo|rose Ruusu|ballerina-shoes Balettitossut|pig Possu|shrimp Katkarapu|parrot-head Papukaija
kukko|rooster Kukko|strawberry Mansikka|parrot-head Papukaija|chili-pepper Chili|santa-hat Tonttulakki|raspberry Vadelma
sammakko|frog Sammakko|turtle Kilpikonna|croc-jaws Krokotiili|stone-pile Kivi|snake Käärme|avocado Avokado
vuohi|goat Vuohi|cow Lehmä|panda Panda|penguin Pingviini|sitting-dog Koira|rabbit Pupu
gorilla|gorilla Gorilla|elephant Norsu|bear-face Karhu|bat Lepakko|sperm-whale Valas|raven Korppi
hevonen|horse-head Hevonen|donkey Aasi|cow Lehmä|goat Vuohi|sitting-dog Koira|camel Kameli
jaapuikot|stalactites Jääpuikot|candle-light Kynttilät|light-bulb Lamput|water-drop Vesipisarat|ice-pop Mehujäät|broadsword Miekat
iguaani|gecko Iguaani|snake Käärme|parrot-head Papukaija|turtle Kilpikonna|double-fish Kala|dragon-head Lohikäärme
meduusa|jellyfish Meduusa|shopping-bag Muovipussi|bubbles Saippuakupla|ghost Kummitus|cabbage Kaali|mushroom Sieni
kenguru|kangaroo Kenguru|bear-face Karhu|lion Leijona|squirrel Orava|camel Kameli|monkey Apina
vaahteranlehti|maple-leaf Vaahteranlehti|hand Käsi|treasure-map Aarrekartta|butterfly Perhonen|bread-slice Leipä|kite Leija
apina|monkey Apina|pig Possu|baby-face Vauva|cat Kissa|mouse Hiiri|elephant Norsu
nuudelit|noodles Nuudelit|french-fries Ranskalaiset|earth-worm Kastemadot|rope-coil Köysi|yarn Lankakerä|snake Käärme
mustekala|octopus Mustekala|gecko Lisko|oak-leaf Puun lehti|sea-turtle Merikilpikonna|seahorse Merihevonen|frog Sammakko
kana|chicken Kana|bear-face Karhu|squirrel Orava|camel Kameli|sitting-dog Koira|lion Leijona
pulu|dove Pulu|raven Varis|bat Lepakko|vulture Korppikotka|ostrich Strutsi|seagull Lokki
unikko|poppy Unikko|rose Ruusu|umbrella Sateenvarjo|air-balloon Kuumailmapallo|santa-hat Tonttulakki|tomato Tomaatti
kurpitsa|pumpkin Kurpitsa|orange Appelsiini|beach-ball Rantapallo|air-balloon Kuumailmapallo|carrot Porkkana|tomato Tomaatti
pupu|rabbit Pupu|cat Kissa|sheep Lammas|polar-bear Jääkarhu|mouse Hiiri|swan Joutsen
sarvikuono|rhinoceros-horn Sarvikuono|elephant Norsu|pig Possu|cow Lehmä|camel Kameli|bison Biisoni
dyyni|desert Hiekkadyyni|waves Meri|bread-slice Leipä|tiger-head Tiikeri|towel Pyyhe|oak-leaf Puun lehti
hodari|hot-dog Hodari|sandwich Voileipä|cake-slice Kakku|cupcake Kuppikakku|hamburger Hampurilainen|pretzel Rinkeli
kivet|stone-pile Kiviä|potato Perunoita|big-egg Kananmunia|elephant Norsuja|turtle Kilpikonnia|bread-slice Sämpylöitä
sushi|sushis Sushi|pie-slice Piirakka|fried-eggs Paistettu muna|marshmallows Vaahtokarkit|cheese-wedge Juusto|ice-cream-cone Jäätelö
joutsen|swan Joutsen|duck Ankka|seagull Lokki|sailboat Purjevene|big-egg Kananmuna|polar-bear Jääkarhu
vesiputous|waterfall Vesiputous|beard Parta|spider-web Hämähäkinverkko|sheep Lammas|snowing Lumisade|ghost Kummitus
kilpikonna|turtle Kilpikonna|stone-pile Kivi|croc-jaws Krokotiili|frog Sammakko|snake Käärme|coconuts Kookospähkinä
lumme|lotus-flower Lumme|crown Kruunu|flamingo Flamingo|butterfly Perhonen|sea-star Meritähti|umbrella Sateenvarjo
orava|squirrel Orava|hedgehog Siili|raven Korppi|broom Luuta|sitting-dog Koira|gorilla Gorilla
tulivuori|volcano Tulivuori|elephant Norsu|sperm-whale Valas|trousers Farkut|waves Meri|camping-tent Teltta
kovakuoriainen|flying-beetle Kovakuoriainen|nautilus-shell Simpukka|frog Sammakko|crab Rapu|chocolate-bar Suklaa|horse-head Hevonen
susi|wolf-head Susi|lion Leijona|bear-face Karhu|camel Kameli|sheep Lammas|squirrel Orava
skorpioni|scorpion Skorpioni|shrimp Katkarapu|crab Rapu|carrot Porkkana|caterpillar Toukka|croissant Voisarvi
tomaatti|tomato Tomaatteja|shiny-apple Omenia|cherry Kirsikoita|bell-pepper Paprikoita|balloons Ilmapalloja|orange Appelsiineja
siipi|airplane Lentokoneen siipi|sailboat Purjevene|shark-jaws Hain evä|surf-board Surffilauta|seagull Lokki|mountaintop Vuorenhuippu
pyoranpyora|dutch-bike Pyörän pinnat|umbrella Sateenvarjo|clock-tower Kellon koneisto|spider-web Hämähäkinverkko|fishing-pole Onki|harp Harppu
kirja|open-book Kirjan sivut|stairs Portaat|feathered-wing Siipi|paper-plane Paperilennokki|accordion Haitari|road Tie
tiiliseina|brick-wall Tiiliseinä|chocolate-bar Suklaalevy|cake-slice Kakku|gingerbread-man Piparkakku|present Lahjapaketti|towel Pyyhe
kaukosaadin|tv-remote Kaukosäädin|smartphone Puhelin|calculator Laskin|dice-six-faces-five Noppa|pocket-radio Radio|joystick Peliohjain
laskin|calculator Laskin|keyboard Näppäimistö|tv-remote Kaukosäädin|retro-controller Peliohjain|chocolate-bar Suklaalevy|toolbox Työkalupakki
nuotio|campfire Nuotio|maple-leaf Vaahteranlehti|lion Leijona|clownfish Vuokkokala|orange Appelsiini|rooster Kukko
kello|cuckoo-clock Seinäkello|hand-saw Saha|dutch-bike Polkupyörä|compass Kompassi|pizza-cutter Pizzaleikkuri|medal Mitali
tikkataulu|bullseye Tikkataulu|spinning-top Hyrrä|umbrella Sateenvarjo|full-pizza Pizza|carousel Karuselli|spider-web Hämähäkinverkko
raketti|firework-rocket Ilotulitus|spider-web Hämähäkinverkko|yarn Lankakerä|high-grass Ruoho|feather Höyhen|pine-tree Kuusi
haarukka|fork-knife-spoon Haarukka|flashlight Taskulamppu|piano-keys Pianon koskettimet|comb Kampa|candle-light Kynttilät|road Tie
kynat|pencil Kyniä|screwdriver Ruuvimeisseleitä|skis Suksia|toothbrush Hammasharjoja|candle-light Kynttilöitä|book-pile Kirjoja
lahja|present Lahjapaketti|shopping-bag Ostoskassi|candy-canes Karkki|sofa Sohva|tie Solmio|santa-hat Tonttulakki
silmalasit|spectacles Silmälasit|headphones Kuulokkeet|scissors Sakset|dutch-bike Polkupyörä|necklace Kaulakoru|paper-clip Klemmari
kitara|guitar Kitara|violin Viulu|wooden-door Ovi|cheese-wedge Juusto|bread-slice Leipä|spoon Puulusikka
kuulokkeet|headphones Kuulokkeet|car-wheel Rengas|photo-camera Kamera|full-motorcycle-helmet Kypärä|washing-machine Pesukone|magnifying-glass Suurennuslasi
avaimenreika|key Avaimenreikä|drama-masks Naamari|nose-front Patsaan nenä|coins Kolikko|elephant Norsu|cooking-pot Kattila
lompakko|wallet Lompakko|boots Saappaat|sofa Nahkasohva|grand-piano Flyygeli|hand-bag Käsilaukku|belt Vyö
majakka|lighthouse Majakka|candy-canes Karkki|rocket Raketti|soda-can Limsatölkki|drum Rumpu|coffee-mug Muki
mikrofoni|microphone Mikrofoni|basket Kori|fishing-net Kalaverkko|beehive Hunajakenno|snake Käärme|shower Suihku
munalukko|padlock Munalukko|hand-bag Käsilaukku|teapot Teepannu|kick-scooter Potkulauta|watering-can Kastelukannu|roller-skate Rullaluistin
palapeli|jigsaw-piece Palapeli|maple-leaf Syksyn lehdet|cookie Keksit|full-pizza Pizza|money-stack Rahat|treasure-map Aarrekartta
nitoja|stapler Nitoja|race-car Kilpa-auto|sofa Sohva|lipstick Huulipuna|ketchup Ketsuppipullo|boxing-glove Nyrkkeilyhanska
teekannu|teapot Teepannu|pear Päärynä|bathtub Kylpyamme|soap Saippua|flower-pot Kukkaruukku|big-egg Pääsiäismuna
tennismaila|tennis-racket Tennismaila|fishing-net Kalaverkko|basketball-basket Koripallokori|harp Harppu|guitar Kitara|spider-web Hämähäkinverkko
sukat|socks Sukat|bee Ampiainen|winter-hat Pipo|towel Pyyhe|snake Käärme|winter-gloves Lapaset
olkihattu|sombrero Hattu|basket Kori|beehive Hunajakenno|nest-eggs Linnunpesä|corn Maissi|pineapple Ananas
lentopallo|volleyball-ball Lentopallo|running-shoe Lenkkari|sofa Sohva|steering-wheel Ratti|hand-bag Käsilaukku|boxing-glove Nyrkkeilyhanska
kiintoavain|spanner Kiintoavaimia|spoon Lusikoita|key Avaimia|wooden-fence Aita|skis Suksia|pencil Kyniä
rumpu|drum Rumpu|winter-hat Pipo|running-shoe Kenkä|clown Pelle|beach-ball Rantapallo|present Lahjapaketti
matto|red-carpet Punainen matto|theater-curtains Esirippu|sofa Sohva|book-pile Kirjapino|cake-slice Täytekakku|accordion Haitari
kengat|leather-boot Kengät|sofa Nahkasohva|hand-bag Käsilaukku|horse-head Hevonen|chocolate-bar Suklaa|wallet Lompakko
katuvalo|street-light Lyhty|trumpet Trumpetti|teapot Kuparipannu|ringing-bell Kello|umbrella Sateenvarjo|top-hat Silinterihattu
paletti|palette Maalipaletti|big-egg Pääsiäismuna|clown Pelle|cupcake Kuppikakku|full-pizza Pizza|beach-ball Rantapallo
joulupallo|pine-tree Kuusenkoriste|garlic Valkosipuli|pumpkin Kurpitsa|air-balloon Kuumailmapallo|nautilus-shell Simpukka|teapot Teepannu
tahtisadetikku|sparkles Tähtisadetikku|dandelion-flower Voikukka|spider-web Hämähäkinverkko|hedgehog Siili|snowflake-1 Lumihiutale|comet-spark Komeetta
`;

const kuva = (x: string): Kuva => ({ e: x.slice(0, x.indexOf(' ')), n: x.slice(x.indexOf(' ') + 1) });
export const LAHIKUVAT: SuurennusItem[] = RIVIT.trim().split('\n').map((r) => {
  const [tunnus, oikea, ...harhat] = r.split('|');
  return { id: `lahi-${tunnus}`, kuva: tunnus, ...kuva(oikea), harhat: harhat.map(kuva) };
});
