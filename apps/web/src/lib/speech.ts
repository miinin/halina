import { useSyncExternalStore } from 'react';
import { puheeksi } from './puheteksti.ts';
import { AUTOMAATTI, isMuted } from './sound.ts';

/**
 * Ääneen lukeminen selaimen omalla puhesynteesillä. Toimii, jos laitteessa on suomenkielinen ääni;
 * muulla kielellä ei lueta, koska suomi kuulostaisi siltä käsittämättömältä.
 */
const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;

export function finnishVoice(): SpeechSynthesisVoice | null {
  const all = synth?.getVoices() ?? [];
  // vain suomi: pelkkä alku "fi" osuisi myös filipinoon (fil-PH)
  const fi = all.filter((v) => /^fi([-_]|$)/i.test(v.lang));
  return fi.find((v) => /natural|online|premium|enhanced/i.test(v.name)) ?? fi[0] ?? null;
}
// Chrome lataa äänet vasta pyydettäessä
synth?.getVoices();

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
  if (!on) synth?.cancel();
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
let estetty: { text: string; at: number; tapa: Puhetapa; laji: Puhelaji } | null = null;

/** Mitä luetaan: säännöillä ja esittelyillä on eri kytkin kuin kysymyksillä. */
export type Puhelaji = 'ohje' | 'kysymys';
/** kertoja: hitaampi ja matalampi ääni (Mökin ihmissusi) */
export type Puhetapa = 'tavallinen' | 'kertoja';

/** force = pyydetty napista: luetaan aina, olivatpa kytkimet missä asennossa tahansa. */
export function speak(text: string | undefined, force = false, tapa: Puhetapa = 'tavallinen', laji: Puhelaji = 'kysymys') {
  if (AUTOMAATTI || !synth || !text || (!force && (isMuted() || !(laji === 'ohje' ? ohjeet : puhe)))) return;
  const vuoro = ++viimeisin;
  const voice = finnishVoice();
  if (!voice) {
    // äänet latautuvat sivun avaamisen jälkeen: ensimmäinen teksti odottaa niitä
    if (!synth.getVoices().length) synth.addEventListener('voiceschanged', () => vuoro === viimeisin && finnishVoice() && speak(text, force, tapa, laji), { once: true });
    return;
  }
  // turha keskeytys voi Chromessa hukata myös uuden tekstin
  if (synth.speaking || synth.pending) synth.cancel();
  const u = new SpeechSynthesisUtterance(puheeksi(text));
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = tapa === 'kertoja' ? 0.82 : 0.95;
  u.pitch = tapa === 'kertoja' ? 0.7 : 1;
  u.onerror = (e) => {
    if (e.error === 'not-allowed') estetty = { text, at: Date.now(), tapa, laji };
  };
  synth.speak(u);
}

/** Selain salli äänet: äsken estetty teksti luetaan nyt. */
export function puheSallittu() {
  const e = estetty;
  estetty = null;
  if (e && Date.now() - e.at < 60_000) speak(e.text, false, e.tapa, e.laji);
}

/** Onko laitteessa suomenkielinen ääni. Ilman sitä puhetta ei kuulu lainkaan. */
export function useSuomiAani(): boolean {
  return useSyncExternalStore(
    (fn) => {
      synth?.addEventListener('voiceschanged', fn);
      return () => synth?.removeEventListener('voiceschanged', fn);
    },
    () => !!finnishVoice(),
  );
}

export function stopSpeaking() {
  viimeisin++;
  estetty = null;
  synth?.cancel();
}

/** Onko lukeminen kesken. */
export const puhuuko = () => !!synth && (synth.speaking || synth.pending);
