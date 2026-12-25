import { expect, test, type Browser, type Page } from '@playwright/test';

/** Ensimmäisenä liittynyt ohjaa aulaa ja peliä puhelimestaan; iso näyttö vain näyttää. */
const PUHELIN = { width: 390, height: 844 };
const PIENI = { width: 360, height: 600 };

async function avaaHost(browser: Browser, errors: string[]) {
  const host = await (await browser.newContext({ viewport: { width: 1600, height: 900 } })).newPage();
  host.on('pageerror', (e) => errors.push(e.message));
  await host.goto('/host');
  const code = (await host.getByTestId('room-code').textContent())!.trim();
  const tila = () => host.evaluate(() => {
    const h = (window as any).__halinaHost;
    return { stage: h.state?.stage as string, step: h.state?.stepKey as string, mode: h.game?.plan[0]?.mode as string | undefined, roster: h.roster as Record<string, { name: string; team?: string; lapsi?: boolean }> };
  });
  return { host, code, tila };
}

/** Liittymiseen riittää nimi. */
async function liity(browser: Browser, errors: string[], code: string, nimi: string, { lapsi = false, koko = PUHELIN } = {}): Promise<Page> {
  const p = await (await browser.newContext({ viewport: koko, isMobile: true, hasTouch: true })).newPage();
  p.on('pageerror', (e) => errors.push(`${nimi}: ${e.message}`));
  await p.goto(`/play?code=${code}&devPlayer=${encodeURIComponent(nimi)}`);
  await p.getByLabel('Nimimerkki').fill(nimi);
  if (lapsi) await p.getByLabel(/Lapsi pelaa/).check();
  await p.getByRole('button', { name: 'Mukaan!' }).click({ timeout: 10_000 });
  await expect(p.getByText(/Olet mukana!|Olet vetäjä/)).toBeVisible();
  return p;
}
/** Näkyykö nappi kokonaan ilman vieritystä. */
async function ruudulla(p: Page, nimi: RegExp) {
  const b = (await p.getByRole('button', { name: nimi }).boundingBox())!;
  const h = p.viewportSize()!.height;
  expect(b.y).toBeGreaterThanOrEqual(0);
  expect(b.y + b.height).toBeLessThanOrEqual(h);
}

test('leiritön peli alkaa pelkillä nimillä, ja nimen voi korjata', async ({ browser }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  const veera = await liity(browser, errors, code, 'Veera', { koko: PIENI });
  const aino = await liity(browser, errors, code, 'Ano', { lapsi: true });
  const pekka = await liity(browser, errors, code, 'Pekka');
  await expect(host.getByText('Pelaajat (3)')).toBeVisible();

  // aloitusnappi näkyy pienessäkin puhelimessa sivun ylä- ja alalaidassa
  await expect(veera.getByRole('button', { name: 'Valitse peli' })).toBeDisabled();
  await ruudulla(veera, /^Valitse peli$/);
  await veera.getByRole('button', { name: /^Vakooja mökissä/ }).click({ timeout: 10_000 });
  await expect(veera.getByRole('button', { name: 'Aloita: Vakooja mökissä' })).toBeEnabled();
  await ruudulla(veera, /^Aloita/);
  await veera.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await ruudulla(veera, /^Aloita/);

  // leireistä ei puhuta missään
  for (const p of [veera, aino, pekka]) await expect(p.getByText(/leiri/i).filter({ visible: true }).filter({ hasNotText: /Leirien kisat|leiripiste/ })).toHaveCount(0);
  await expect(host.getByLabel(/^Leiri:/)).toHaveCount(0);
  await expect(pekka.getByText('Vakooja mökissä')).toBeVisible();

  // oman nimen vaihto, ja vetäjä korjaa toisen nimen
  await aino.getByRole('button', { name: 'Muuta tietoja: Ano' }).click();
  await aino.getByLabel('Nimimerkki').fill('Aino');
  await aino.getByRole('button', { name: 'Tallenna' }).click();
  await expect(host.getByText('Aino', { exact: true })).toBeVisible();
  await veera.getByRole('button', { name: 'Pelaajat (3)' }).click();
  await veera.getByRole('button', { name: 'Muokkaa: Pekka' }).click();
  await veera.getByLabel('Nimimerkki').fill('Pekka-setä');
  await veera.getByRole('button', { name: 'Tallenna' }).click();
  await veera.getByRole('button', { name: 'Sulje' }).click();
  await expect(host.getByText('Pekka-setä', { exact: true })).toBeVisible();
  // sivun päivitys ei palauta vanhaa nimeä
  await pekka.reload();
  await expect(pekka.getByRole('button', { name: 'Muuta tietoja: Pekka-setä' })).toBeVisible();
  await expect(host.getByText('Pekka-setä', { exact: true })).toBeVisible();

  await veera.getByRole('button', { name: /^Aloita/ }).click();
  await expect.poll(async () => (await tila()).mode).toBe('vakooja');
  const roster = Object.values((await tila()).roster);
  expect(roster.map((r) => [r.name, !!r.lapsi, r.team ?? null]).sort()).toEqual([['Aino', true, null], ['Pekka-setä', false, null], ['Veera', false, null]]);
  // nimen voi vaihtaa myös kesken pelin, helpotuksia ei
  await aino.getByRole('button', { name: 'Muuta tietoja: Aino' }).click();
  await expect(aino.getByLabel(/Lapsi pelaa/)).toBeDisabled();
  await aino.getByLabel('Nimimerkki').fill('Aino K');
  await aino.getByRole('button', { name: 'Tallenna' }).click();
  await expect.poll(async () => Object.values((await tila()).roster).some((r) => r.name === 'Aino K')).toBe(true);
  expect(errors).toEqual([]);
});

test('vetäjä ohjaa aulaa ja peliä puhelimesta, ja peli jakaa leirit', async ({ browser }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  const leirit = async () => Object.fromEntries(Object.values((await tila()).roster).map((r) => [r.name, r.team]));

  const veera = await liity(browser, errors, code, 'Veera');
  await expect(veera.getByText('Olet vetäjä')).toBeVisible();
  const pekka = await liity(browser, errors, code, 'Pekka');
  const aino = await liity(browser, errors, code, 'Aino', { lapsi: true });
  await expect(pekka.getByText('Veera on vetäjä ja aloittaa pelin.')).toBeVisible();
  await expect(host.getByText(/Veera on vetäjä ja ohjaa peliä puhelimestaan/)).toBeVisible();

  // yksi peli ja sen kierrosmäärä
  await veera.getByRole('tab', { name: 'Leirien kisat' }).click({ timeout: 10_000 });
  await veera.getByRole('button', { name: /^Saunamittari/ }).click({ timeout: 10_000 });
  await expect(veera.getByRole('button', { name: /^Saunamittari/ })).toHaveAttribute('aria-pressed', 'true');
  await veera.getByRole('button', { name: 'Enemmän kierroksia' }).click({ timeout: 10_000 });
  await expect(veera.locator('output')).toHaveText('4');
  await expect(host.getByRole('button', { name: /^Saunamittari/ })).toHaveAttribute('aria-pressed', 'true');

  // leirit syntyvät itsestään: lapsi omaansa, aikuiset muihin
  await expect(veera.getByText('Jaettu 2 leiriin')).toBeVisible();
  await expect(veera.getByRole('button', { name: 'Aloita: Saunamittari' })).toBeEnabled();
  expect((await leirit()).Veera).toBe((await leirit()).Pekka);
  expect((await leirit()).Aino).not.toBe((await leirit()).Veera);

  // vetäjä siirtää Pekan omaan leiriinsä, ja siirto pysyy
  await veera.getByRole('button', { name: /Katso leirit/ }).click();
  await veera.getByLabel('Leiri: Pekka').selectOption('vihrea');
  await expect.poll(async () => (await leirit()).Pekka).toBe('vihrea');
  // vanhan leirin kortti häipyy, ja jäljelle jää yksi
  await expect(host.getByLabel('Leiri: Pekka')).toHaveCount(1);
  await expect(host.getByLabel('Leiri: Pekka')).toHaveValue('vihrea');
  await veera.waitForTimeout(500);
  expect((await leirit()).Pekka).toBe('vihrea');
  await veera.getByRole('button', { name: 'Sulje' }).click();
  // myöhässä tullut lapsi menee lasten leiriin
  const eetu = await liity(browser, errors, code, 'Eetu', { lapsi: true });
  await expect.poll(async () => (await leirit()).Eetu).toBe((await leirit()).Aino);
  // leiri nimeää itsensä
  await pekka.getByLabel(/Leirin nimi/).fill('Porot');
  await pekka.getByLabel(/Leirin nimi/).press('Enter');
  await expect(host.locator('span', { hasText: /^Porot$/ })).toBeVisible();
  await expect(eetu.getByText('Leirissä myös: Aino')).toBeVisible();

  // kokoelma ja ääneen lukeminen vaihtuvat isolla näytöllä
  await veera.getByRole('tab', { name: 'Kokoelmat' }).click({ timeout: 10_000 });
  await veera.getByRole('button', { name: /^Lyhyt leiri-ilta/ }).click({ timeout: 10_000 });
  await expect(host.getByRole('button', { name: /^Lyhyt leiri-ilta/ })).toHaveAttribute('aria-pressed', 'true');
  await veera.getByRole('button', { name: 'Asetukset' }).click();
  await veera.getByLabel(/Ääneen lukeminen/).click({ timeout: 10_000 });
  await expect(host.getByText('Ääneen lukeminen: Off')).toBeVisible();
  await expect(veera.getByLabel(/Ääneen lukeminen/)).not.toBeChecked();
  await veera.getByRole('button', { name: 'Sulje' }).click();

  // aloitus ja eteneminen puhelimesta
  await veera.getByRole('button', { name: /^Aloita: \d peliä/ }).click({ timeout: 10_000 });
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
  await veera.getByRole('button', { name: 'Pelaajat (4)' }).click();
  await veera.getByLabel(/Anna vetäjän tehtävä/).selectOption({ label: 'Pekka' });
  await veera.getByRole('button', { name: 'Siirrä', exact: true }).click();
  await expect(pekka.getByText('Olet vetäjä')).toBeVisible();
  await host.getByRole('button', { name: 'Tee Veera vetäjäksi' }).click();
  await expect(veera.getByText('Olet vetäjä')).toBeVisible();
  await expect(pekka.getByText('Veera on vetäjä ja aloittaa pelin.')).toBeVisible();

  expect(errors).toEqual([]);
});
