import { expect, test, type Browser, type Page } from '@playwright/test';

/** Ensimmäisenä liittynyt ohjaa aulaa ja peliä puhelimestaan; iso näyttö vain näyttää. */
async function liity(browser: Browser, code: string, nimi: string, leiri: string): Promise<Page> {
  const p = await (await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
  await p.goto(`/play?code=${code}&devPlayer=${encodeURIComponent(nimi)}`);
  await p.getByLabel('Nimimerkki').fill(nimi);
  await p.getByRole('button', { name: leiri }).click();
  await p.getByRole('button', { name: 'Mukaan!' }).click();
  return p;
}

test('vetäjä ohjaa aulaa ja peliä puhelimesta', async ({ browser }) => {
  const errors: string[] = [];
  const host = await (await browser.newContext({ viewport: { width: 1600, height: 900 } })).newPage();
  host.on('pageerror', (e) => errors.push(e.message));
  await host.goto('/host');
  const code = (await host.getByTestId('room-code').textContent())!.trim();
  const tila = () => host.evaluate(() => {
    const h = (window as any).__halinaHost;
    return { stage: h.state?.stage as string, step: h.state?.stepKey as string };
  });

  const veera = await liity(browser, code, 'Veera', 'Lapset');
  await expect(veera.getByText('Olet vetäjä')).toBeVisible();
  const pekka = await liity(browser, code, 'Pekka', 'Miehet');
  for (const p of [veera, pekka]) p.on('pageerror', (e) => errors.push(e.message));
  await expect(pekka.getByText('Veera on vetäjä ja aloittaa pelin.')).toBeVisible();
  await expect(host.getByText(/Veera on vetäjä ja ohjaa peliä puhelimestaan/)).toBeVisible();

  // yksi peli ja sen kierrosmäärä
  await veera.getByRole('tab', { name: 'Yksi peli' }).click({ timeout: 10_000 });
  await veera.getByRole('button', { name: 'Saunamittari', exact: true }).click({ timeout: 10_000 });
  await expect(veera.getByRole('button', { name: 'Saunamittari', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await veera.getByRole('button', { name: 'Enemmän kierroksia' }).click({ timeout: 10_000 });
  await expect(veera.locator('output')).toHaveText('4');
  await expect(host.getByText(/^1 peli, yhteensä/)).toBeVisible();

  // kokoelma, ääneen lukeminen ja leiri vaihtuvat isolla näytöllä
  await veera.getByRole('tab', { name: 'Kokoelmat' }).click({ timeout: 10_000 });
  await veera.getByRole('button', { name: /^Lyhyt leiri-ilta/ }).click();
  await expect(host.getByRole('button', { name: /^Lyhyt leiri-ilta/ })).toHaveAttribute('aria-pressed', 'true');
  // valinta päivittyy, kun iso näyttö on vahvistanut sen
  await veera.getByLabel(/Ääneen lukeminen/).click();
  await expect(host.getByText('Ääneen lukeminen: Off')).toBeVisible();
  await expect(veera.getByLabel(/Ääneen lukeminen/)).not.toBeChecked();
  await veera.getByLabel('Leiri: Pekka').selectOption('naiset');
  await expect(host.getByLabel('Leiri: Pekka')).toHaveValue('naiset');

  // aloitus ja eteneminen puhelimesta
  await veera.getByRole('button', { name: 'Aloita peli' }).click();
  await expect.poll(async () => (await tila()).stage).toBe('intro');
  const ennen = (await tila()).step;
  const jatka = veera.getByRole('navigation').getByRole('button', { name: 'Jatka', exact: true });
  await expect(jatka).toBeEnabled();
  await jatka.click();
  await expect.poll(async () => (await tila()).step).not.toBe(ennen);
  // muilla ei ole ohjauspalkkia
  await expect(pekka.getByRole('navigation')).toHaveCount(0);

  // lopetus varmistetaan toisella painalluksella
  await veera.getByRole('button', { name: 'Lopeta' }).click();
  await veera.getByRole('button', { name: 'Varmasti?' }).click();
  await expect.poll(async () => (await tila()).stage).toBe('lobby');

  // tehtävän voi antaa toiselle puhelimesta, ja iso näyttö voi ottaa sen takaisin
  await veera.getByRole('combobox').last().selectOption({ label: 'Pekka' });
  await veera.getByRole('button', { name: 'Siirrä', exact: true }).click();
  await expect(pekka.getByText('Olet vetäjä')).toBeVisible();
  await host.getByRole('button', { name: 'Tee Veera vetäjäksi' }).click();
  await expect(veera.getByText('Olet vetäjä')).toBeVisible();
  await expect(pekka.getByText('Veera on vetäjä ja aloittaa pelin.')).toBeVisible();

  expect(errors).toEqual([]);
});
