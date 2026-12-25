declare const __VERSIO__: string;

const AVAIN = 'halina.versio';

/** Lataa sivun uudelleen, mutta vain kerran samaa versiota kohti: vika ei saa jättää puhelinta latauskierteeseen. */
function lataaUudelleen(versio: string) {
  try {
    if (sessionStorage.getItem(AVAIN) === versio) return;
    sessionStorage.setItem(AVAIN, versio);
  } catch {
    return;
  }
  location.reload();
}

/**
 * Onko tästä sivusta julkaistu uudempi versio? Vanha sivu pyytää kuvia, joita ei enää ole, joten se vaihdetaan.
 * Kutsutaan vain kohdissa, joissa kukaan ei ole kirjoittamassa tai piirtämässä.
 */
export async function tarkistaVersio() {
  if (import.meta.env.DEV) return;
  try {
    const r = await fetch('/versio.json', { cache: 'no-store' });
    const { versio } = (await r.json()) as { versio?: string };
    if (versio && versio !== __VERSIO__) lataaUudelleen(versio);
  } catch {
    // ei yhteyttä: jatketaan tällä versiolla
  }
}

/** Vanha sivu yrittää ladata osan, jota ei enää ole. */
export function kuunteleVanhaaVersiota() {
  window.addEventListener('vite:preloadError', () => lataaUudelleen('puuttuva-osa'));
}
