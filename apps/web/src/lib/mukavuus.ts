import { useEffect, useState } from 'react';
import { AUTOMAATTI } from './sound.ts';

/** Pitää näytön päällä niin kauan kuin komponentti on näkyvissä (televisio ja puhelimet). */
export function useHereilla() {
  useEffect(() => {
    let lock: { release(): Promise<void> } | null = null;
    const req = async () => {
      try {
        lock = await (navigator as any).wakeLock?.request('screen');
      } catch {
        /* ei tuettu */
      }
    };
    void req();
    const onVis = () => document.visibilityState === 'visible' && void req();
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      void lock?.release();
    };
  }, []);
}

/** Lyhyt värähdys puhelimessa, kun on oma vuoro. iPhone ei tue tätä, ja se ohitetaan hiljaa. */
export function varise(kuvio: number | number[]) {
  if (AUTOMAATTI) return;
  try {
    navigator.vibrate?.(kuvio);
  } catch {
    /* ei tuettu */
  }
}

const ISO = 'halina.isoteksti';
export function isoTeksti() {
  try {
    return localStorage.getItem(ISO) === '1';
  } catch {
    return false;
  }
}
export function asetaIsoTeksti(on: boolean) {
  try {
    localStorage.setItem(ISO, on ? '1' : '0');
  } catch {
    /* ei tallennusta */
  }
}

/** Onko selain koko näytön tilassa. */
export function useKokoNaytto() {
  const [koko, setKoko] = useState(typeof document !== 'undefined' && !!document.fullscreenElement);
  useEffect(() => {
    const onFs = () => setKoko(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);
  return koko;
}

/** Koko näyttö päälle tai pois (television selain). */
export function vaihdaKokoNaytto() {
  if (document.fullscreenElement) void document.exitFullscreen();
  else void document.documentElement.requestFullscreen?.().catch(() => {});
}
