/**
 * Käyttäjän omat taustakuvat (kansio taustat/, tuodaan skriptillä scripts/logot.py). Kun pelillä on kuva, se korvaa
 * piirretyn maiseman. Selaindemossa kuvat ovat tyhjiä, jolloin piirros näkyy.
 */
const tiedostot = import.meta.glob('./taustat/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export const taustakuva = (nimi: string): string | undefined => tiedostot[`./taustat/${nimi}.webp`] || undefined;

const pienet = import.meta.glob('./taustat/pieni/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
/** Sama kohtaus pienenä pelikorttia varten. */
export const korttitausta = (nimi: string): string | undefined => pienet[`./taustat/pieni/${nimi}.webp`] || undefined;

let ladattu = false;
/** Hakee taustat yksi kerrallaan valmiiksi, kun aulassa odotetaan: peli alkaa ilman välähdystä. */
export async function esilataaTaustat(): Promise<void> {
  if (ladattu) return;
  ladattu = true;
  for (const src of Object.values(tiedostot)) {
    if (!src) continue;
    const kuva = new Image();
    kuva.src = src;
    await kuva.decode().catch(() => undefined);
  }
}
