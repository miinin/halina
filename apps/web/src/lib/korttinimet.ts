import { useSyncExternalStore } from 'react';

/** Tikkipelit: näkyykö omassa kortissa sen pelaajan nimi, jonka on voitettava se. Muistetaan tässä puhelimessa. */
const KEY = 'halina.korttinimet';
const lue = () => {
  try {
    return localStorage.getItem(KEY) !== '0';
  } catch {
    return true;
  }
};
let paalla = lue();
const kuuntelijat = new Set<() => void>();
export function asetaKorttinimet(on: boolean) {
  paalla = on;
  try {
    localStorage.setItem(KEY, on ? '1' : '0');
  } catch {
    /* ei tallennusta */
  }
  kuuntelijat.forEach((f) => f());
}
export const useKorttinimet = () => useSyncExternalStore((f) => { kuuntelijat.add(f); return () => void kuuntelijat.delete(f); }, () => paalla);
