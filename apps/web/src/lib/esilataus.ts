import { useSyncExternalStore } from 'react';
import { kaikkiKuvat } from '../leiri/kuvavarasto.ts';
import { lataaKartat } from '../leiri/kartat.ts';

declare const __KUVIA_MT__: number | undefined;

/**
 * Pelin kuvat valmiiksi puhelimeen: hyödyksi, jos verkko on hidas tai pätkii. Tiedostot jäävät selaimen omaan
 * välimuistiin, joten seuraavalla kerralla mitään ei tarvitse hakea. Ilman tätä puhelin lataa vain sen, mitä se näyttää.
 */
const OSOITTEET = [...new Set(Object.values(import.meta.glob<string>(
  ['../assets/koodikuvat/*.webp', '../assets/paikat/*.webp', '../assets/paikat/pieni/*.webp', '../assets/hahmot/*.webp', '../assets/hahmot/pieni/*.webp', '../leiri/kuvat/*.webp', '../leiri/logot/*.webp', '../leiri/paidat/*.webp'],
  { eager: true, query: '?url', import: 'default' },
)))].filter((x) => x && !x.startsWith('data:'));
/** Osoitteissa on sisällön tunniste: jos kuvat vaihtuvat, vaihtuu tämäkin ja lataus tarjotaan uudelleen. */
const TUNNUS = String(OSOITTEET.join().split('').reduce((a, x) => (Math.imul(a, 31) + x.charCodeAt(0)) >>> 0, OSOITTEET.length));
const AVAIN = 'halina.kuvat';

export type Esilataus = { tila: 'ei' | 'kesken' | 'valmis' | 'katkesi'; osuus: number };
const lue = (): string | null => { try { return localStorage.getItem(AVAIN); } catch { return null; } };
let nyt: Esilataus = { tila: lue() === TUNNUS ? 'valmis' : 'ei', osuus: 0 };
const kuuntelijat = new Set<() => void>();
const aseta = (x: Esilataus) => { nyt = x; kuuntelijat.forEach((f) => f()); };

export const KUVIA_MT = typeof __KUVIA_MT__ === 'undefined' ? 0 : __KUVIA_MT__;
/** Selaindemossa kaikki on jo mukana. */
export const ESILATAUS_ON = KUVIA_MT > 0 && OSOITTEET.length > 0;
export const useEsilataus = () => useSyncExternalStore((f) => { kuuntelijat.add(f); return () => void kuuntelijat.delete(f); }, () => nyt);

export async function esilataaKuvat(): Promise<void> {
  if (nyt.tila === 'kesken' || nyt.tila === 'valmis') return;
  aseta({ tila: 'kesken', osuus: 0 });
  const jono = [...OSOITTEET];
  let valmiina = 0;
  const hae = async () => {
    for (let osoite = jono.shift(); osoite; osoite = jono.shift()) {
      const r = await fetch(osoite);
      if (!r.ok) throw new Error(`${osoite}: ${r.status}`);
      await r.blob();
      aseta({ tila: 'kesken', osuus: ++valmiina / (OSOITTEET.length + 1) });
    }
  };
  try {
    // neljä kerrallaan: pelin omille viesteille jää tilaa
    await Promise.all([hae(), hae(), hae(), hae()]);
    await Promise.all([kaikkiKuvat(), lataaKartat()]);
    try { localStorage.setItem(AVAIN, TUNNUS); } catch { /* yksityinen selaus: kuvat ovat silti ladattuina */ }
    aseta({ tila: 'valmis', osuus: 1 });
  } catch {
    jono.length = 0;
    aseta({ tila: 'katkesi', osuus: valmiina / (OSOITTEET.length + 1) });
  }
}

// valmiiksi ladatut siluetit ja kartat otetaan käyttöön heti
if (nyt.tila === 'valmis') void Promise.all([kaikkiKuvat(), lataaKartat()]);
