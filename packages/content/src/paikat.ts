import type { PaikkaItem } from '@halina/engine';

/**
 * Vakoojan paikat omassa tiedostossaan, jotta vetäjän puhelin saa luettelon lataamatta koko pelin sisältöä.
 * Tunnus | varakuva | nimi | * jos paikka on paikallinen (Etelä-Karjalasta): ne saa valinnassa pois yhdellä napilla.
 * Vetäjä valitsee, mitkä paikat ovat mukana, ja niistä arvotaan joka kierrokselle 20. Kuva haetaan tunnuksella kansiosta
 * apps/web/src/assets/paikat (esim. kummakivi.webp); jos kuvaa ei ole, näytetään varakuva.
 */
export const PAIKAT_RIVIT = `
mansikkaniemi|strawberry|Mansikkaniemi|*
ruokolahti|lion|Ruokolahti|*
satama|harbor-dock|Lappeenrannan satama|*
imatrankoski|waterfall|Imatrankoski|*
kummakivi|stone-sphere|Kummakivi|*
ruotsinlaivanyokerho|cargo-ship|Ruotsinlaivan yökerho
taloyhtiontalkoot|rake|Taloyhtiön talkoot
yleinensauna|hot-surface|Yleinen sauna
kesafestarit|guitar|Kesäfestarit
kirpputori|price-tag|Kirpputori
pilkkikilpailut|fishing-hook|Pilkkikilpailut
kylakauppa|shop|Kyläkauppa
huoltoasemankahvio|gas-pump|Huoltoaseman kahvio
pakohuone|locked-door|Pakohuone
elokuvankuvauspaikka|clapperboard|Elokuvan kuvauspaikka
hylattyhuvipuisto|carousel|Hylätty huvipuisto
keskiaikaisetmarkkinat|medieval-pavilion|Keskiaikaiset markkinat
maanalainenbunkkeri|bunker|Maanalainen bunkkeri
tositv|video-camera|Tosi-tv:n kuvaukset
antiikkihuutokauppa|banging-gavel|Antiikkihuutokauppa
salainenagenttikoulu|secret-book|Salainen agenttikoulu
aikakoneenlaboratorio|backward-time|Aikakoneen laboratorio
sukellusvene|submarine|Sukellusvene
kummitustalo|haunting|Kummitustalo
elaintarha|elephant|Eläintarha
hiihtokeskus|skis|Hiihtokeskus
lentokentta|airplane|Lentokenttä
sairaala|hospital|Sairaala
taidemuseo|stone-bust|Taidemuseo
ravintola|fork-knife-spoon|Ravintola
uimahalli|pool-dive|Uimahalli
teatteri|theater-curtains|Teatteri
paloasema|fire-extinguisher|Paloasema
rautatieasema|steam-locomotive|Rautatieasema
`;

export const PAIKAT: PaikkaItem[] = PAIKAT_RIVIT.trim().split('\n').map((r) => {
  const [id, pic, nimi, oma] = r.split('|');
  return { id: `paikka-${id}`, nimi, pic, ...(oma === '*' ? { paikallinen: true } : {}) };
});
