import { expect, type Browser, type Page } from '@playwright/test';

/** Monen laitteen testien yhteiset apurit. */
export const PUHELIN = { width: 390, height: 844 };
export const PIENI = { width: 360, height: 600 };

export async function avaaHost(browser: Browser, errors: string[]) {
  const host = await (await browser.newContext({ viewport: { width: 1600, height: 900 } })).newPage();
  host.on('pageerror', (e) => errors.push(e.message));
  await host.goto('/host');
  const code = (await host.getByTestId('room-code').textContent())!.trim();
  const tila = () => host.evaluate(() => {
    const h = (window as any).__halinaHost;
    return { stage: h.state?.stage as string, step: h.state?.stepKey as string, mode: h.game?.plan[0]?.mode as string | undefined, roster: h.roster as Record<string, { name: string; avatar: string; team?: string; lapsi?: boolean }> };
  });
  return { host, code, tila };
}

/** Pelissä puhelinta ei tarvitse vierittää: palauttaa, montako pikseliä sisältöä jää ruudun ulkopuolelle. */
export const ruudunYli = (p: Page) => p.evaluate(() => {
  const m = document.querySelector<HTMLElement>('[data-testid=puhelin] main') ?? document.querySelector<HTMLElement>('main[data-koko]');
  return m ? Math.max(0, m.scrollHeight - m.clientHeight - 1) : 0;
});

/** Pelien luokka valitaan Rajaa-napin takaa. Auki olevalta pelin sivulta palataan ensin listaan. */
export async function luokka(p: Page, nimi: string) {
  const takaisin = p.getByRole('button', { name: '← Takaisin' });
  const rajaa = p.getByRole('button', { name: /^Rajaa/ });
  // aula voi olla vasta latautumassa: odotetaan, että näkyy joko lista tai pelin sivu
  await expect(rajaa.or(takaisin)).toBeVisible();
  if (await takaisin.isVisible()) await takaisin.click();
  if ((await rajaa.getAttribute('aria-expanded')) !== 'true') await rajaa.click();
  await p.getByRole('button', { name: nimi, exact: true }).click();
}

/** Liittymiseen riittää nimi. */
export async function liity(browser: Browser, errors: string[], code: string, nimi: string, { lapsi = false, koko = PUHELIN } = {}): Promise<Page> {
  const p = await (await browser.newContext({ viewport: koko, isMobile: true, hasTouch: true })).newPage();
  p.on('pageerror', (e) => errors.push(`${nimi}: ${e.message}`));
  await p.goto(`/play?code=${code}&devPlayer=${encodeURIComponent(nimi)}`);
  await p.getByLabel('Nimimerkki').fill(nimi);
  if (lapsi) await p.getByLabel(/Lapsi pelaa/).check();
  await p.getByRole('button', { name: 'Mukaan!' }).click({ timeout: 10_000 });
  await expect(p.getByText(/Olet mukana!|Olet vetäjä/)).toBeVisible();
  return p;
}
