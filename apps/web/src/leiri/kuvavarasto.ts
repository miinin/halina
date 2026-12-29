import { useEffect, useSyncExternalStore } from 'react';

declare const __IKONIT__: string | undefined;

/**
 * Siluettikuvat. Puhelin hakee kuvan vasta, kun se tulee ruudulle: yksi kuva on alle kilotavun, mutta kaikki yhdessä
 * puoli megaa. Televisio ottaa kaikki kerralla (televisionkuvat.ts), kuten myös puhelin, joka lataa kuvat valmiiksi.
 */
let kuvat: Record<string, string> = {};
const kuuntelijat = new Set<() => void>();
const haussa = new Set<string>();
let kaikki: Promise<void> | null = null;
let ajastin: ReturnType<typeof setTimeout> | undefined;

export function lisaaKuvat(uudet: Record<string, string>) {
  kuvat = { ...kuvat, ...uudet };
  // samalla hetkellä saapuvat kuvat piirretään yhdellä kertaa
  ajastin ??= setTimeout(() => {
    ajastin = undefined;
    kuuntelijat.forEach((f) => f());
  }, 10);
}

/** Kaikki kuvat yhtenä tiedostona. Yrittää, kunnes onnistuu. */
export function kaikkiKuvat(): Promise<void> {
  kaikki ??= (async () => {
    for (let yritys = 0; ; yritys++) {
      try {
        return lisaaKuvat((await import('./ikonit.json')).default as Record<string, string>);
      } catch {
        await new Promise((r) => setTimeout(r, Math.min(20_000, 1000 * 2 ** yritys)));
      }
    }
  })();
  return kaikki;
}

async function hae(nimi: string) {
  if (!nimi || nimi.startsWith('#') || nimi in kuvat || haussa.has(nimi) || kaikki) return;
  // selaindemo on yksi tiedosto, jossa kaikki on mukana
  if (typeof __IKONIT__ === 'undefined' || !__IKONIT__) return void kaikkiKuvat();
  haussa.add(nimi);
  for (let yritys = 0; yritys < 6; yritys++) {
    try {
      const r = await fetch(`${__IKONIT__}${nimi}.txt`);
      if (r.status === 404) return;
      if (r.ok) return lisaaKuvat({ [nimi]: await r.text() });
    } catch {
      // yhteys pätkii: yritetään uudelleen
    }
    await new Promise((r) => setTimeout(r, 500 * 2 ** yritys));
  }
  haussa.delete(nimi);
}

/** Kuvat nimen mukaan. `nimet` haetaan, jos niitä ei vielä ole. */
export function useIkonit(nimet: string): Record<string, string> {
  useEffect(() => nimet.split(' ').forEach((n) => void hae(n)), [nimet]);
  return useSyncExternalStore(
    (fn) => {
      kuuntelijat.add(fn);
      return () => void kuuntelijat.delete(fn);
    },
    () => kuvat,
  );
}
