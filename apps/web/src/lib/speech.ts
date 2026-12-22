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

export function speak(text: string | undefined, force = false) {
  if (AUTOMAATTI || !synth || !text || !puhe || (!force && isMuted())) return;
  const voice = finnishVoice();
  if (!voice) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(siisti(text));
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = 0.95;
  synth.speak(u);
}

export function stopSpeaking() {
  synth?.cancel();
}
