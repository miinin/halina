import { useEffect, useState, useSyncExternalStore } from 'react';
import { MotionGlobalConfig, useReducedMotion } from 'motion/react';

/**
 * Television animaatiot voi kytkeä pois kesken pelinkin. Silloin tulokset näkyvät heti valmiina.
 * Tehtävien omat liikkeet (kummitusmökin kokeet, Suurennuslasin loitonnus) kuuluvat peliin ja jäävät päälle.
 */
const KEY = 'halina.animaatiot';
let paalla = (() => {
  try {
    return localStorage.getItem(KEY) !== '0';
  } catch {
    return true;
  }
})();

const kuuntelijat = new Set<() => void>();
export const kuunteleAnimaatiot = (fn: () => void) => {
  kuuntelijat.add(fn);
  return () => void kuuntelijat.delete(fn);
};
export const animaatiotOn = () => paalla;

function ota() {
  MotionGlobalConfig.skipAnimations = !paalla;
  if (typeof document !== 'undefined') document.documentElement.classList.toggle('ilman-animaatioita', !paalla);
}
ota();

export function setAnimaatiot(on: boolean) {
  if (paalla === on) return;
  paalla = on;
  ota();
  try {
    localStorage.setItem(KEY, on ? '1' : '0');
  } catch {
    /* ei tallennusta */
  }
  kuuntelijat.forEach((f) => f());
}

/** Kytkimen asento. */
export const useAnimaatiokytkin = () => useSyncExternalStore(kuunteleAnimaatiot, animaatiotOn);

/** Näytetäänkö liikettä: kytkin on päällä, eikä laitteen omissa asetuksissa ole pyydetty vähentämään liikettä. */
export function useAnimaatiot(): boolean {
  const kytkin = useAnimaatiokytkin();
  const vahenna = useReducedMotion();
  return kytkin && !vahenna;
}

/** Vakoojan sähke televisiossa: arvaus naputetaan näkyviin tässä ajassa ja sitten tulee tulos. Puhelin ja kertoja odottavat saman ajan. */
export const SAHKE_MS = 2200;

/** Vaiheittainen paljastus: palauttaa askeleen 0…n. Ilman animaatioita kaikki näkyy heti. */
export function useAskelet(n: number, ms: number, alku = ms): number {
  const liike = useAnimaatiot();
  const [k, setK] = useState(liike ? 0 : n);
  useEffect(() => {
    if (!liike) return setK(n);
    if (k >= n) return;
    const id = setTimeout(() => setK(k + 1), k ? ms : alku);
    return () => clearTimeout(id);
  }, [k, n, ms, alku, liike]);
  return Math.min(k, n);
}
