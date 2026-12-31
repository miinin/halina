import { useSyncExternalStore } from 'react';

/**
 * Käyttäjän omat taustakuvat (kansio taustat/, tuodaan skriptillä scripts/logot.py). Kun pelillä on kuva, se korvaa
 * piirretyn maiseman. Selaindemossa kuvat ovat tyhjiä, jolloin piirros näkyy.
 */
const tiedostot = import.meta.glob('./taustat/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
/** Kuvaoperaatio ja Parioperaatio pelataan samassa paikassa kuin Peiteoperaatio, kunnes niillä on oma tausta. */
const VARALLA: Record<string, string> = { koodikuvat: 'peitesanat', koodipari: 'peitesanat' };
export const taustakuva = (nimi: string): string | undefined => tiedostot[`./taustat/${nimi}.webp`] || (VARALLA[nimi] ? taustakuva(VARALLA[nimi]) : undefined);

const ladatut = new Set<string>();
/** Hakee valittujen pelien taustat yksi kerrallaan valmiiksi, kun aulassa odotetaan: peli alkaa ilman välähdystä. */
export async function esilataaTaustat(pelit: readonly string[]): Promise<void> {
  for (const src of [...pelit, ...(pelit.includes('ihmissusi') ? ['ihmissusi-paiva'] : []), ...(pelit.includes('verivisa') ? ['verivisa-motelli', 'verivisa-kellari'] : []), ...(pelit.length ? ['voitto'] : [])].map(taustakuva)) {
    if (!src || ladatut.has(src)) continue;
    ladatut.add(src);
    const kuva = new Image();
    kuva.src = src;
    await kuva.decode().catch(() => undefined);
  }
}

/** Mansikkaniemen pystykuvan paikka 1280 × 720 -maisemassa (scripts/logot.py): riittää, kun ruutu on enintään 3:5. */
export const PYSTYKUVA = { x: 420, y: 0, width: 440, height: 720 } as const;
const pystyssa = typeof matchMedia === 'function' ? matchMedia('(max-aspect-ratio: 3/5)') : null;
/** Mansikkaniemen kuva vuodenajan mukaan: talvella puut ovat kuurassa. Kapealla ruudulla kuva on kevyt pystykuva. */
export function mansikkaniemi(talvi: boolean, kapea: boolean): { kuva?: string; pysty: boolean } {
  const nimi = talvi && taustakuva('mansikkaniemi-talvi') ? 'mansikkaniemi-talvi' : 'mansikkaniemi';
  const pysty = kapea ? taustakuva(`${nimi}-pysty`) : undefined;
  return { kuva: pysty ?? taustakuva(nimi), pysty: !!pysty };
}
/** Onko ruutu kapea ja pystyssä, kuten puhelimessa? */
export const usePysty = () => useSyncExternalStore((f) => { pystyssa?.addEventListener('change', f); return () => pystyssa?.removeEventListener('change', f); }, () => !!pystyssa?.matches);
