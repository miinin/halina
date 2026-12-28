import { useSyncExternalStore } from 'react';
import { jaaPaloihin } from './puhepalat.ts';
import { AUTOMAATTI, isMuted } from './sound.ts';
import { aanenOsoite, kuunteleValmiita, luetteloLadattu, onValmis, valmiitaOn } from './valmiitAanet.ts';

/**
 * Ääneen lukeminen kertojan valmiilla äänitteillä. Pelissä on vain yksi ääni: laitteen omaa puhesynteesiä ei käytetä.
 * Pelaajien nimistä ja vastauksista ei ole äänitteitä, joten ne näkyvät ruudulla, ja kertoja vain ohjaa katsomaan sitä.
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

/** Mitä luetaan: säännöillä ja esittelyillä on eri kytkin kuin kysymyksillä. */
export type Puhelaji = 'ohje' | 'kysymys';

/** Yksi soitin kaikille äänille: puhelin sallii äänen vain soittimelle, jota on kerran käytetty napista. */
let soitin: HTMLAudioElement | null = null;
/** puhe on alkanut eikä ole vielä lopussa */
let kesken = false;

const vaiti = () => {
  if (!soitin) return;
  soitin.onended = soitin.onerror = null;
  soitin.pause();
};

/** Tekstin äänitteet järjestyksessä. Osa, jolla ei ole äänitettä, jää lukematta: se on ruudulla. */
function aanitteet(text: string): string[] {
  const avaimet = jaaPaloihin(text, onValmis).flatMap((p) => p.avain ?? []);
  return avaimet.length || text === KATSO_RUUTUA ? avaimet : aanitteet(KATSO_RUUTUA);
}

/** force = pyydetty napista: luetaan aina, olivatpa kytkimet missä asennossa tahansa. */
export function speak(text: string | undefined, force = false, laji: Puhelaji = 'kysymys') {
  if (AUTOMAATTI || !text || (!force && (isMuted() || !(laji === 'ohje' ? ohjeet : puhe)))) return;
  const vuoro = ++viimeisin;
  vaiti();
  kesken = true;
  const esta = () => {
    kesken = false;
    estetty = { text, at: Date.now(), laji };
  };
  const aloita = () => vuoro === viimeisin && soita(aanitteet(text), 0, vuoro, esta);
  // luettelo on yleensä jo ladattu, ja silloin aloitetaan heti: puhelin sallii äänen vain suoraan napin painalluksesta
  if (valmiitaOn()) aloita();
  else void luetteloLadattu.then(aloita);
}

/** Soittaa äänitteen ja sen jälkeen loput. */
function soita(avaimet: string[], i: number, vuoro: number, esta: () => void) {
  if (vuoro !== viimeisin) return;
  const avain = avaimet[i];
  if (!avain) {
    kesken = false;
    return;
  }
  let siirretty = false;
  const seuraava = () => {
    if (siirretty) return;
    siirretty = true;
    soita(avaimet, i + 1, vuoro, esta);
  };
  soitin ??= new Audio();
  const s = soitin;
  s.onended = s.onerror = seuraava;
  s.src = aanenOsoite(avain);
  s.play().catch((e: unknown) => {
    if (vuoro !== viimeisin) return;
    if ((e as DOMException)?.name === 'NotAllowedError') esta();
    // AbortError: soitto keskeytettiin itse
    else if ((e as DOMException)?.name !== 'AbortError') seuraava();
  });
  // seuraava pala valmiiksi välimuistiin, jotta väliin ei tule taukoa
  const jatko = avaimet[i + 1];
  if (jatko) void fetch(aanenOsoite(jatko)).catch(() => {});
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

/** Onko lukeminen kesken. */
export const puhuuko = () => kesken;
