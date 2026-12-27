import { useSyncExternalStore } from 'react';
import { AUTOMAATTI, isMuted } from './sound.ts';

/**
 * Ääneen lukeminen selaimen omalla puhesynteesillä. Toimii, jos laitteessa on suomenkielinen ääni;
 * muulla kielellä ei lueta, koska suomi kuulostaisi siltä käsittämättömältä.
 */
const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;

export function finnishVoice(): SpeechSynthesisVoice | null {
  const all = synth?.getVoices() ?? [];
  const fi = all.filter((v) => v.lang.toLowerCase().startsWith('fi'));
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

/** Ääneen lukeminen päällä tällä laitteella. Pois päältä mitään ei lueta, ei edes napista. */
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

/** Lukeeko koneääni myös pelien ohjeet. Pois päältä vetäjä lukee ohjeet itse, ja kone sanoo vain pelin nimen. */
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

const siisti = (s: string) => s.replace(/\p{Extended_Pictographic}|️/gu, '').replace(/[”"]/g, '').replace(/–/g, ', ').replace(/\+/g, ' ja ');

let viimeisin = 0;
/** teksti, jonka selain esti: luetaan, kun lupa tulee */
let estetty: { text: string; at: number; tapa: Puhetapa } | null = null;

/** kertoja: hitaampi ja matalampi ääni (Mökin ihmissusi) */
export type Puhetapa = 'tavallinen' | 'kertoja';

export function speak(text: string | undefined, force = false, tapa: Puhetapa = 'tavallinen') {
  if (AUTOMAATTI || !synth || !text || !puhe || (!force && isMuted())) return;
  const vuoro = ++viimeisin;
  const voice = finnishVoice();
  if (!voice) {
    // äänet latautuvat sivun avaamisen jälkeen: ensimmäinen teksti odottaa niitä
    if (!synth.getVoices().length) synth.addEventListener('voiceschanged', () => vuoro === viimeisin && finnishVoice() && speak(text, force, tapa), { once: true });
    return;
  }
  // turha keskeytys voi Chromessa hukata myös uuden tekstin
  if (synth.speaking || synth.pending) synth.cancel();
  const u = new SpeechSynthesisUtterance(siisti(text));
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = tapa === 'kertoja' ? 0.82 : 0.95;
  u.pitch = tapa === 'kertoja' ? 0.7 : 1;
  u.onerror = (e) => {
    if (e.error === 'not-allowed') estetty = { text, at: Date.now(), tapa };
  };
  synth.speak(u);
}

/** Selain salli äänet: äsken estetty teksti luetaan nyt. */
export function puheSallittu() {
  const e = estetty;
  estetty = null;
  if (e && Date.now() - e.at < 60_000) speak(e.text, false, e.tapa);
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
