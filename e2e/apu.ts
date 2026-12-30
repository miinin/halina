import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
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

/** Lyhentää aloitettavat pelit: kaikissa peleissä kierrosmäärää ei voi valita valikosta. */
export const lyhenna = (host: Page, enintaan: number, omat: Record<string, number> = {}) => host.evaluate(([enintaan, omat]) => {
  const h = (window as any).__halinaHost;
  const aloita = h.start.bind(h);
  h.start = (plan: { mode: string; count: number }[], ...muut: unknown[]) => aloita(plan.map((x) => ({ ...x, count: Math.min(x.count, omat[x.mode] ?? enintaan) })), ...muut);
}, [enintaan, omat] as const);

/** Pelissä puhelinta ei tarvitse vierittää: palauttaa, montako pikseliä sisältöä jää ruudun ulkopuolelle. */
export const ruudunYli = (p: Page) => p.evaluate(() => {
  const m = document.querySelector<HTMLElement>('[data-testid=puhelin] [data-paaalue]') ?? document.querySelector<HTMLElement>('main[data-koko]');
  return m ? Math.max(0, m.scrollHeight - m.clientHeight - 1) : 0;
});

/** Pelien luokka valitaan Rajaa-napin takaa. */
export async function luokka(p: Page, nimi: string) {
  const rajaa = p.getByRole('button', { name: /^Rajaa/ });
  if ((await rajaa.getAttribute('aria-expanded')) !== 'true') await rajaa.click();
  await p.getByRole('button', { name: nimi, exact: true }).click();
}

/** Illan ensimmäinen peli puhelimesta: vetäjä tarkistaa ensin osallistujat. */
export async function aloita(p: Page, nimi: string | RegExp = /^Aloita/) {
  await p.getByRole('button', { name: nimi }).click({ timeout: 10_000 });
  await p.getByRole('dialog', { name: 'Ovatko kaikki mukana?' }).getByRole('button', { name: 'Kaikki mukana, aloita' }).click({ timeout: 10_000 });
}

/** Liittymiseen riittää nimi. kesken = peli on jo käynnissä ja ovi kiinni: televisiosta päästetään sisään. */
export async function liity(browser: Browser, errors: string[], code: string, nimi: string, { lapsi = false, koko = PUHELIN, kesken = undefined as Page | undefined } = {}): Promise<Page> {
  const p = await (await browser.newContext({ viewport: koko, isMobile: true, hasTouch: true })).newPage();
  p.on('pageerror', (e) => errors.push(`${nimi}: ${e.message}`));
  await p.goto(`/play?code=${code}&devPlayer=${encodeURIComponent(nimi)}`);
  // sivun ensimmäinen lataus kestää, kun monta testiä käy yhtä aikaa
  await p.getByLabel('Nimimerkki').fill(nimi, { timeout: 30_000 });
  if (lapsi) await p.getByLabel(/Lapsi pelaa/).check();
  await p.getByRole('button', { name: 'Mukaan!' }).click({ timeout: 10_000 });
  if (kesken) {
    await expect(p.getByText('Koputit oveen')).toBeVisible();
    await kesken.getByTestId('koputus').filter({ hasText: nimi }).getByRole('button', { name: 'Päästä sisään' }).click();
    await expect(p.getByText('Koputit oveen')).toHaveCount(0);
  }
  else await expect(p.getByText(/Olet mukana!|Olet vetäjä/)).toBeVisible();
  return p;
}

const AXE = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
/** Saavutettavuuden viat näkyvästä ruudusta (axe). Vika mitataan uudelleen hetken päästä: kortin väri voi olla kesken vaihtumisen, kun kone on kuormittunut. */
export async function axeViat(p: Page): Promise<string[]> {
  if (!(await mittaaViat(p)).length) return [];
  await p.waitForTimeout(1500);
  return mittaaViat(p);
}
async function mittaaViat(p: Page): Promise<string[]> {
  if (!(await p.evaluate(() => 'axe' in window))) await p.evaluate(AXE);
  return p.evaluate(async () => {
    const r = await (window as any).axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] });
    return (r.violations as { id: string; nodes: { html: string; failureSummary: string }[] }[]).flatMap((v) => v.nodes.map((n) => `${v.id}: ${n.html.slice(0, 140)} ${n.failureSummary.slice(0, 160)}`));
  });
}
