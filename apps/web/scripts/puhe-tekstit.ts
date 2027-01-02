/**
 * Kaikki tekstit, jotka peli lukee ääneen ja jotka tiedetään etukäteen. Tulostaa ne JSON-tiedostoon, josta kertojan ääni
 * tehdään (docs/PUHE.md). Pelaajien omat vastaukset ja nimet eivät voi olla täällä: ne näkyvät ruudulla.
 *
 *   npx vite-node --root apps/web apps/web/scripts/puhe-tekstit.ts tulos.json
 */
import { writeFileSync } from 'node:fs';
import { AIKUISTEN_KYSYMYKSET, HUKKA_SANOO, VAISTO_SANOO, POKKA_SANOO, KAAPPI_SANOO, KARKURI_SANOO, SAHKE_SANOO, LONKERO_SANOO, HIIRI_SANOO, APINOI_SANOO, APINOITAVAT, apinoiLause, TIKKI_SANOO, TIKKIMATKAT, KIERTO, POMMI_KUVAT, POMMI_VARIT, KERTOJA, KOKEIDEN_OHJEET, ISANNAN_TEHTAVAT, ISANTA, KELLARIN_OHJEET, SAMMAKON_OHJEET, lapsenAihe, LASTEN_AIHEET, lapsenJarjestys, lapsenKysymys, LEIRIPELIT, VAKOOJAN_ARVAUS, type LeiriModeId } from '@halina/engine';
import { BUILTIN_PACKS } from '@halina/content';
import { ESITTELYT } from '../src/esittely/kohtaukset.tsx';
import { t } from '../src/i18n/fi.ts';
import { KOLME_OSAT, KYSY } from '../src/leiri/uudet.ts';
import { JUHLALAUSEET } from '../src/lib/juhla.ts';
import { KATSO_RUUTUA } from '../src/lib/speech.ts';
import { puheavain } from '../src/lib/puhepalat.ts';
import { puheeksi } from '../src/lib/puheteksti.ts';

const L = BUILTIN_PACKS[0].leiri!;
const rivit = new Map<string, { teksti: string; puhe: string; ryhma: string; kertoja?: boolean; pahis?: boolean }>();
const lisaa = (ryhma: string, teksti: string, kertoja = false) => {
  if (teksti) rivit.set(puheavain(teksti), { teksti, puhe: puheeksi(teksti), ryhma, ...(kertoja ? { kertoja } : {}) });
};
/** Kuoppajaisvisan puhuja on Isäntä, kauhupahis, jolla on oma ääni. */
const pahis = (teksti: string) => void rivit.set(puheavain(teksti), { teksti, puhe: puheeksi(teksti), ryhma: 'pahis', pahis: true });

SAMMAKON_OHJEET.forEach((x) => lisaa('ohje', x));
for (const m of LEIRIPELIT as LeiriModeId[]) {
  if (m === 'verivisa') continue;
  lisaa('ohje', `${t.modes[m].name}.`);
  t.ohjeet[m].forEach(([, x]) => lisaa('ohje', x));
  ESITTELYT[m].forEach((x) => lisaa('esittely', x.teksti));
}
lisaa('ohje', t.host.aaniKoe);
for (const v of L.visa) {
  lisaa('visa', `Lapset: ${lapsenKysymys(lapsenJarjestys(v.kids))}`);
  lisaa('visa', `Aikuiset: ${v.adults.prompt}`);
}
for (const x of L.sutkaus) lisaa('sutkaus', x.prompt);
for (const x of L.eniten) lisaa('eniten', `Kuka meistä ${x.prompt}`);
for (const x of L.mittari) lisaa('mittari', `${x.ala}, vai ${x.yla.toLowerCase()}?`);
for (const x of L.esineet) lisaa('esineet', `${x.n}.`);
for (const x of L.kartta) lisaa('kartta', `Missä on ${x.name}?`);
for (const x of L.lahin) lisaa('lahin', x.prompt);
for (const x of L.poty) lisaa('poty', x.prompt);
for (const x of L.huijari) lisaa('huijari', x.task);
for (const x of L.porukka) {
  // kuinka moni -kysymys kuuluu televisiosta, muut myös lapsen puhelimesta vaihtoehtoineen
  if (x.laji === 'moni') lisaa('porukka', `Kuinka moni teistä on ${x.muista ?? x.prompt}?`);
  else lisaa('porukka', x.prompt);
  if (x.lapsi) lisaa('porukka', x.laji === 'moni' ? `Oletko ${x.prompt}?` : `${x.prompt} ${x.options!.join('. ')}.`);
}
for (const x of [KATSO_RUUTUA, KIERTO, ...Object.values(VAKOOJAN_ARVAUS), ...Object.values(HUKKA_SANOO), ...Object.values(VAISTO_SANOO), ...Object.values(POKKA_SANOO), ...Object.values(KAAPPI_SANOO), ...Object.values(KARKURI_SANOO), ...Object.values(SAHKE_SANOO), ...Object.values(LONKERO_SANOO), ...L.kymppi.map((x) => x.prompt), ...Object.values(HIIRI_SANOO), ...Object.values(APINOI_SANOO), ...APINOITAVAT.map(apinoiLause), ...Object.values(TIKKI_SANOO), ...Object.values(TIKKIMATKAT).flat().map((x) => x.tarina), 'Katsokaa ruutua.', 'Lukekaa vihje ääneen!', 'Pelataanko sanoilla vai kuvilla? Äänestäkää puhelimella.', 'Vuorot loppuivat. Nyt arvataan ilman vihjeitä ja yksikin virhe päättää pelin.', 'Vihjeet näkyvät ruudulla.', 'Mitä ruudulla näkyvä pelaaja vastasi?', 'Yksi vastaus näkyy ruudulla. Kuka vastasi näin?', 'Vaihtoehdot näkyvät ruudulla. Mikä niistä on oikea?', 'Ketju aukeaa. Katsokaa ruutua!', 'Valitkaa A, B tai C.', 'Mikä asia sopii sykkivän merkin kohdalle?', 'Keksikää tästä sanasta vihje.', 'Sinä selität.', 'Kysy muilta esimerkiksi näin.', 'Sano arvauksesi ääneen!', 'Mikä on salainen sääntö?', 'Ensin painetaan tämä.', 'Heti sen jälkeen tämä.', 'Sinun kuvasi on tämä.', 'Muuten leikkaa alin johto.', 'Kuka vastasi näin?', 'Vastatkaa puhelimesta kysymyksiin itsestänne.', 'Kolme, kaksi, yksi, nyt!', 'Kuka on huijari?', 'Kuka on vakooja?', 'Kuunnelkaa vihje!', 'Kirjoittakaa mikä tahansa sana.', 'Mikä sana on näiden kahden välissä?', 'Mikä katosi?', 'Mitkä kaksi katosivat?', 'Mikä on uusi?', 'Mikä vaihtoi paikkaa?', 'Mikä kuvassa on?', 'Kuka arvasi lähimmäksi?', 'Montako askelta otatte? Yksi, kaksi vai kolme?', 'Suolatkaa salaa yksi muki!', 'Ulko-ovi aukesi! Juoskaa!', 'Sinä olet huijari. Matki muita!']) lisaa('vakio', x);
for (const x of KOKEIDEN_OHJEET) {
  if (x.yhdessa) lisaa('vakio', x.yhdessa);
  if (x.kids) lisaa('vakio', `Lapset: ${x.kids}`);
  if (x.adults) lisaa('vakio', `Aikuiset: ${x.adults}`);
}
for (const x of KOLME_OSAT) lisaa('vakio', x.saanto);
for (const x of Object.values(KYSY).flat()) lisaa('vakio', x);
for (const x of POMMI_VARIT) {
  lisaa('vakio', `Sano kaverille: käännä vipu väriin ${x.nimi}.`);
  lisaa('vakio', `Jos ${x.monikko} johtoja on vähintään kaksi, leikkaa niistä alin.`);
  lisaa('vakio', `Muuten, jos ${x.monikko} ei ole yhtään, leikkaa ylin johto.`);
  lisaa('vakio', `Muuten, jos alin johto on ${x.nimi}, leikkaa toinen ylhäältä.`);
}
// lasten puhelimesta: omat sanat, säännöt ja valmiit ehdotukset
for (const x of POMMI_KUVAT) lisaa('esineet', `${x.n}.`);
for (const x of L.sanat) lisaa('sanat', `${x.text}.`);
for (const x of L.saannot) lisaa('sanat', `${x.text}.`);
for (const x of L.piirra) lisaa('sanat', `${x.title}.`);
for (const x of [...L.palat, ...Object.values(L.teemaApu ?? {}).flatMap((y) => y?.palat ?? [])]) lisaa('sanat', `${x}.`);
for (const x of LASTEN_AIHEET) lisaa('vakio', `Lapset: ${lapsenAihe(x)}`);
for (const x of AIKUISTEN_KYSYMYKSET) lisaa('vakio', `Aikuiset: ${x}`);
for (const x of JUHLALAUSEET) lisaa('vakio', x);
for (const x of Object.values(KERTOJA).flat()) lisaa('kertoja', x, true);
// Kuoppajaisvisa viimeisenä: jos sama lause on muuallakin, se kuuluu silti tavalliselle kertojalle (testi vahtii, ettei niitä ole)
export const PAHIKSEN_TEKSTIT: readonly string[] = [
  `${t.modes.verivisa.name}.`, ...t.ohjeet.verivisa.map(([, x]) => x), ...ESITTELYT.verivisa.map((x) => x.teksti), ...Object.values(ISANTA).flat(), ...Object.values(ISANNAN_TEHTAVAT).flatMap((x) => [x.alku, ...x.vaarin]), ...KELLARIN_OHJEET,
];
export const MUUT_TEKSTIT: ReadonlySet<string> = new Set([...rivit.values()].map((x) => x.teksti));
for (const x of PAHIKSEN_TEKSTIT) pahis(x);
export const PUHETEKSTIT: ReadonlyMap<string, { teksti: string }> = rivit;

if (process.argv.at(-1)?.endsWith('.json')) {
  const ryhmat: Record<string, [number, number]> = {};
  for (const x of rivit.values()) { const r = (ryhmat[x.ryhma] ??= [0, 0]); r[0]++; r[1] += x.teksti.length; }
  console.log(ryhmat, rivit.size, [...rivit.values()].reduce((a, x) => a + x.teksti.length, 0), 'merkkiä');
  writeFileSync(process.argv.at(-1)!, JSON.stringify(Object.fromEntries(rivit), null, 1));
}
