import { useSyncExternalStore } from 'react';
import { aaneksi, aanenPituus, HERATYS_S, lataaAani, muistissa } from './aanivarasto.ts';
import { jaaPaloihin } from './puhepalat.ts';
import { AUTOMAATTI, isMuted } from './sound.ts';
import { aanenOsoite, kuunteleValmiita, luetteloLadattu, onValmis, valmiitaOn } from './valmiitAanet.ts';

/**
 * Ääneen lukeminen kertojan valmiilla äänitteillä. Pelissä on vain yksi ääni: laitteen omaa puhesynteesiä ei käytetä.
 * Pelaajien nimistä ja vastauksista ei ole äänitteitä, joten ne näkyvät ruudulla ja kertoja vain ohjaa katsomaan sitä.
 */
export const KATSO_RUUTUA = 'Katsokaa ruutua!';

const PUHE = 'halina.puhe';
let puhe = (() => {
  try {
    return localStorage.getItem(PUHE) !== '0';
  } catch {
    return true;
  }
})();

/** Luetaanko pelien kysymykset ja tehtävät ääneen tällä laitteella. Säännöillä on oma kytkimensä. */
export function puheOn() {
  return puhe;
}

const puheKuuntelijat = new Set<() => void>();
/** Kuuntelee ääneen lukemisen muutoksia (esim. vetäjä vaihtaa sen puhelimesta). */
export function kuunteleePuhe(fn: () => void): () => void {
  puheKuuntelijat.add(fn);
  return () => void puheKuuntelijat.delete(fn);
}

export function setPuhe(on: boolean) {
  if (puhe === on) return;
  puhe = on;
  if (!on) stopSpeaking();
  try {
    localStorage.setItem(PUHE, on ? '1' : '0');
  } catch {
    /* ei tallennusta */
  }
  puheKuuntelijat.forEach((f) => f());
}

/** Ääneen lukemisen tila Reactille. */
export function usePuhe(): boolean {
  return useSyncExternalStore(kuunteleePuhe, puheOn);
}

/** Luetaanko pelien säännöt ja esittelyt ääneen. Ei riipu kysymysten lukemisesta. */
const OHJEET = 'halina.ohjeet';
let ohjeet = (() => {
  try {
    return localStorage.getItem(OHJEET) !== '0';
  } catch {
    return true;
  }
})();
export const ohjeetOn = () => ohjeet;
export function setOhjeet(on: boolean) {
  if (ohjeet === on) return;
  ohjeet = on;
  try {
    localStorage.setItem(OHJEET, on ? '1' : '0');
  } catch {
    /* ei tallennusta */
  }
  puheKuuntelijat.forEach((f) => f());
}
export function useOhjeet(): boolean {
  return useSyncExternalStore(kuunteleePuhe, ohjeetOn);
}

let viimeisin = 0;
/** teksti, jonka selain esti: luetaan, kun lupa tulee */
let estetty: { text: string; at: number; laji: Puhelaji } | null = null;

/** Mitä luetaan: säännöillä ja esittelyillä on eri kytkin kuin kysymyksillä. Isännän repliikki kuuluu, kunhan jompikumpi on päällä. */
export type Puhelaji = 'ohje' | 'kysymys' | 'repliikki';
export const luetaan = (laji: Puhelaji) => (laji === 'ohje' ? ohjeet : laji === 'kysymys' ? puhe : ohjeet || puhe);

/** Yksi soitin kaikille äänille: puhelin sallii äänen vain soittimelle, jota on kerran käytetty napista. */
let soitin: HTMLAudioElement | null = null;
/** puhe on alkanut eikä ole vielä lopussa */
let kesken = false;
/** hetki, jolloin puhetta pyydettiin, kunnes ääni oikeasti alkaa kuulua */
let pyydetty: number | null = null;
let osoite: string | null = null;

const vaiti = () => {
  pyydetty = null;
  if (!soitin) return;
  soitin.onended = soitin.onerror = soitin.onplaying = null;
  soitin.pause();
};

/** Tekstin äänitteet järjestyksessä. Osa, jolla ei ole äänitettä, jää lukematta: se on ruudulla. */
function aanitteet(text: string): string[] {
  const avaimet = jaaPaloihin(text, onValmis).flatMap((p) => p.avain ?? []);
  return avaimet.length || text === KATSO_RUUTUA ? avaimet : aanitteet(KATSO_RUUTUA);
}

/** force = pyydetty napista: luetaan aina, olivatpa kytkimet missä asennossa tahansa. */
export function speak(text: string | undefined, force = false, laji: Puhelaji = 'kysymys') {
  if (AUTOMAATTI || !text || (!force && (isMuted() || !luetaan(laji)))) return;
  const vuoro = ++viimeisin;
  vaiti();
  kesken = true;
  pyydetty = Date.now();
  const esta = () => {
    kesken = false;
    pyydetty = null;
    estetty = { text, at: Date.now(), laji };
  };
  const aloita = () => vuoro === viimeisin && soita(aanitteet(text), 0, vuoro, esta, force);
  // luettelo on yleensä jo ladattu ja silloin aloitetaan heti: puhelin sallii äänen vain suoraan napin painalluksesta
  if (valmiitaOn()) aloita();
  else void luetteloLadattu.then(aloita);
}

/** Soittaa äänitteen ja sen jälkeen loput. */
function soita(avaimet: string[], i: number, vuoro: number, esta: () => void, napista: boolean) {
  if (vuoro !== viimeisin) return;
  const avain = avaimet[i];
  if (!avain) {
    kesken = false;
    pyydetty = null;
    return;
  }
  let siirretty = false;
  const seuraava = () => {
    if (siirretty) return;
    siirretty = true;
    soita(avaimet, i + 1, vuoro, esta, napista);
  };
  soitin ??= new Audio();
  const s = soitin;
  const kaynnista = (b: Blob | null | undefined) => {
    if (vuoro !== viimeisin) return;
    if (osoite) URL.revokeObjectURL(osoite);
    osoite = b ? aaneksi(b, i === 0) : null;
    s.onended = s.onerror = seuraava;
    s.onplaying = () => void (pyydetty = null);
    s.src = osoite ?? aanenOsoite(avain);
    s.play().catch((e: unknown) => {
      if (vuoro !== viimeisin) return;
      if ((e as DOMException)?.name === 'NotAllowedError') esta();
      // AbortError: soitto keskeytettiin itse
      else if ((e as DOMException)?.name !== 'AbortError') seuraava();
    });
  };
  // puhelin sallii äänen vain suoraan napin painalluksesta: silloin ei jäädä odottamaan hakua
  if (napista || muistissa(avain)) kaynnista(muistissa(avain));
  else void lataaAani(avain).then(kaynnista);
  // seuraava pala valmiiksi muistiin, jotta väliin ei tule taukoa
  if (avaimet[i + 1]) void lataaAani(avaimet[i + 1]);
}

/** Puhetta on pyydetty, mutta ääni ei ole vielä alkanut (lataus kesken). Esitys odottaa tätä, mutta ei loputtomiin. */
export const puheAlkamassa = () => pyydetty !== null && Date.now() - pyydetty < 8000;

/** Hakee tekstien äänitteet valmiiksi järjestyksessä, jotta puhe alkaa heti. pakko = myös silloin, kun lukeminen on pois päältä. */
export async function esilataaPuhe(tekstit: readonly string[], laji: Puhelaji = 'ohje', pakko = false): Promise<void> {
  if (AUTOMAATTI || (!pakko && (isMuted() || !luetaan(laji)))) return;
  await luetteloLadattu;
  for (const avain of new Set(tekstit.flatMap((x) => jaaPaloihin(x, onValmis).flatMap((p) => p.avain ?? [])))) await lataaAani(avain);
}

/** Selain salli äänet: äsken estetty teksti luetaan nyt. */
export function puheSallittu() {
  const e = estetty;
  estetty = null;
  if (e && Date.now() - e.at < 60_000) speak(e.text, false, e.laji);
}

/** Ovatko kertojan äänitteet saatavilla. */
export function useKertoja(): boolean {
  return useSyncExternalStore(kuunteleValmiita, valmiitaOn);
}
/** Onko tekstistä edes osa äänitetty. */
export const luettavissa = (text: string): boolean => jaaPaloihin(text, onValmis).some((p) => p.avain);
export function useLuettavissa(text: string): boolean {
  return useSyncExternalStore(kuunteleValmiita, () => luettavissa(text));
}

export function stopSpeaking() {
  viimeisin++;
  estetty = null;
  kesken = false;
  vaiti();
}

/** Näin kauan ääni saa olla paikallaan, ennen kuin se tulkitaan katkenneeksi (verkko, selaimen tauko, toinen ohjelma). */
const JUMISSA_MS = 4000;
let liikkui = { kohta: -1, at: 0 };
/** Onko lukeminen kesken. Katkennut tai jumiin jäänyt ääni ei pidä peliä odottamassa. */
export function puhuuko(): boolean {
  if (!kesken) return false;
  if (puheAlkamassa()) {
    liikkui = { kohta: -1, at: Date.now() };
    return true;
  }
  const kohta = soitin?.currentTime ?? 0;
  if (kohta !== liikkui.kohta) liikkui = { kohta, at: Date.now() };
  return Date.now() - liikkui.at < JUMISSA_MS;
}

/** Kuinka kauan tekstin lukeminen kestää soiton alusta viimeiseen sanaan. null = ei lueta tai ei tiedetä. Hakee samalla äänitteen muistiin. */
export async function puheenKesto(teksti: string, laji: Puhelaji): Promise<number | null> {
  if (AUTOMAATTI || isMuted() || !luetaan(laji)) return null;
  await luetteloLadattu;
  const avaimet = jaaPaloihin(teksti, onValmis).flatMap((p) => p.avain ?? []);
  const pituudet = await Promise.all(avaimet.map(aanenPituus));
  return pituudet.length && pituudet.every((x) => x !== null) ? pituudet.reduce((a, x) => a + x!, HERATYS_S) : null;
}
