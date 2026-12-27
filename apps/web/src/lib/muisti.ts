/** Vakoojan paikat, jotka on jätetty pois tällä laitteella. Myöhemmin lisätyt paikat ovat mukana. */
const PAIKAT_AVAIN = 'halina.paikatPois';
export const lueTunnukset = (json: string | null | undefined): string[] => {
  try {
    const v = JSON.parse(json ?? '[]') as unknown;
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, 200) : [];
  } catch {
    return [];
  }
};
export const luePaikatPois = () => lueTunnukset(localStorage.getItem(PAIKAT_AVAIN));
export const talletaPaikatPois = (pois: string[]) => localStorage.setItem(PAIKAT_AVAIN, JSON.stringify(pois));

/** Tällä laitteella näytetyt tehtävät (vanhin ensin), jotta seuraava peli-ilta alkaa uusista. */
const KEY = 'halina.nahdyt';
const MAX = 5000;

export function lueNahdyt(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]') as unknown;
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function lisaaNahdyt(ids: string[]) {
  const vanhat = lueNahdyt();
  const tunnetut = new Set(vanhat);
  const uudet = ids.filter((x) => !tunnetut.has(x));
  if (!uudet.length) return;
  try {
    localStorage.setItem(KEY, JSON.stringify([...vanhat, ...uudet].slice(-MAX)));
  } catch {
    /* ei tallennusta: peli toimii, mutta tehtävät voivat toistua */
  }
}

export function unohdaNahdyt() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ei tallennusta */
  }
}
