import { expect, test, type Page } from '@playwright/test';
import { avaaHost, liity, PIENI } from './apu.ts';

/** Ensimmäisenä liittynyt ohjaa aulaa ja peliä puhelimestaan; iso näyttö vain näyttää. */
/** Näkyykö nappi kokonaan ilman vieritystä. */
async function ruudulla(p: Page, nimi: RegExp) {
  const b = (await p.getByRole('button', { name: nimi }).boundingBox())!;
  const h = p.viewportSize()!.height;
  expect(b.y).toBeGreaterThanOrEqual(0);
  expect(b.y + b.height).toBeLessThanOrEqual(h);
}

test('yksinpeli alkaa pelkillä nimillä, ja nimen voi korjata', async ({ browser }) => {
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
  await veera.getByRole('tab', { name: 'Kaikki vastaan kaikki' }).click();
  // ihmissusi tarvitsee kuusi pelaajaa: kortti on himmeä ja kertoo, montako puuttuu
  const susi = veera.locator('[data-kortti=ihmissusi]');
  await expect(susi).toHaveAttribute('data-himmea', 'true');
  await expect(susi).toContainText('Tarvitaan 6 pelaajaa, nyt 3');
  await veera.getByRole('button', { name: /^Kaksoisagentti/ }).click({ timeout: 10_000 });
  await expect(veera.getByRole('button', { name: 'Aloita: Kaksoisagentti' })).toBeEnabled();
  await ruudulla(veera, /^Aloita/);
  await veera.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await ruudulla(veera, /^Aloita/);

  // tiimeistä ei puhuta missään
  for (const p of [aino, pekka]) await expect(p.getByText(/tiimi|leiri/i).filter({ visible: true })).toHaveCount(0);
  await expect(host.getByLabel(/^Tiimi:/)).toHaveCount(0);

  // vetäjä valitsee Vakoojan paikat puhelimestaan, ja valinta näkyy televisiossa
  await veera.evaluate(() => scrollTo(0, 0));
  await veera.getByRole('button', { name: /^Vakoojan paikat/ }).click();
  const paikat = veera.getByRole('dialog', { name: 'Vakoojan paikat' });
  await paikat.getByRole('button', { name: 'Paikalliset pois' }).click();
  await paikat.getByRole('button', { name: /^Eläintarha/ }).click();
  await paikat.getByRole('button', { name: 'Valmis' }).click();
  await expect(host.getByRole('button', { name: /^Vakoojan paikat.*28\/34/ })).toBeVisible();

  // esittely televisioon puhelimesta
  await veera.getByRole('button', { name: 'Katso esittely televisiosta' }).click();
  await expect(host.getByTestId('esittelyruutu')).toBeVisible();
  await veera.getByRole('button', { name: 'Seuraava kohta' }).click();
  await expect(host.getByText('Muut näkevät puhelimestaan kuvan')).toBeVisible();
  await veera.getByRole('button', { name: 'Sulje esittely' }).click();
  await expect(host.getByTestId('esittelyruutu')).toHaveCount(0);
  await expect(pekka.getByText('Kaksoisagentti')).toBeVisible();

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
  // pois jätetyt eivät tule peliin, ja kierrokselle arvotaan 20 paikkaa
  const pois = await host.evaluate(() => (window as any).__halinaHost.game.paikatPois as string[]);
  expect(pois).toHaveLength(6);
  const ruudukko = () => host.evaluate(() => (((window as any).__halinaHost.game.phase?.view.paikat ?? []) as { id: string }[]).map((p) => p.id));
  await expect.poll(async () => { if (!(await ruudukko()).length) await host.evaluate(() => (window as any).__halinaHost.next()); return (await ruudukko()).length; }).toBe(20);
  expect((await ruudukko()).filter((id) => pois.includes(id))).toEqual([]);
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

test('vetäjä ohjaa aulaa ja peliä puhelimesta, ja peli jakaa tiimit', async ({ browser }) => {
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
  await veera.getByRole('tab', { name: 'Tiimipelit' }).click({ timeout: 10_000 });
  await veera.getByRole('button', { name: /^Saunamittari/ }).click({ timeout: 10_000 });
  await expect(veera.getByRole('button', { name: /^Saunamittari/ })).toHaveAttribute('aria-pressed', 'true');
  await veera.getByRole('button', { name: 'Enemmän kierroksia' }).click({ timeout: 10_000 });
  await expect(veera.locator('output')).toHaveText('7');
  await expect(host.getByRole('button', { name: /^Saunamittari/ })).toHaveAttribute('aria-pressed', 'true');

  // leirit syntyvät itsestään: lapsi omaansa, aikuiset muihin
  await expect(veera.getByText('2 tiimiä valmiina')).toBeVisible();
  await expect(veera.getByRole('button', { name: 'Aloita: Saunamittari' })).toBeEnabled();
  expect((await leirit()).Veera).toBe((await leirit()).Pekka);
  expect((await leirit()).Aino).not.toBe((await leirit()).Veera);

  // vetäjä siirtää Pekan omaan leiriinsä, ja siirto pysyy
  await veera.getByRole('button', { name: /2 tiimiä valmiina/ }).click();
  await veera.getByLabel('Tiimi: Pekka').selectOption('vihrea');
  await expect.poll(async () => (await leirit()).Pekka).toBe('vihrea');
  // vanhan leirin kortti häipyy, ja jäljelle jää yksi
  await expect(host.getByLabel('Tiimi: Pekka')).toHaveCount(1);
  await expect(host.getByLabel('Tiimi: Pekka')).toHaveValue('vihrea');
  await veera.waitForTimeout(500);
  expect((await leirit()).Pekka).toBe('vihrea');
  await veera.getByRole('button', { name: 'Sulje' }).click();
  // oman tiimin voi vaihtaa myös omasta puhelimesta
  await pekka.getByRole('button', { name: 'Vaihda tiimiä' }).click();
  await pekka.getByRole('button', { name: /^Uusi tiimi/ }).click();
  await expect.poll(async () => (await leirit()).Pekka).not.toBe('vihrea');
  // myöhässä tullut lapsi menee lasten tiimiin
  const eetu = await liity(browser, errors, code, 'Eetu', { lapsi: true });
  await expect.poll(async () => (await leirit()).Eetu).toBe((await leirit()).Aino);
  // leiri nimeää itsensä
  await pekka.getByLabel('Tiimin nimi').fill('Porot');
  await pekka.getByLabel('Tiimin nimi').press('Enter');
  await expect(host.locator('span', { hasText: /^Porot$/ })).toBeVisible();
  await expect(eetu.getByText(/myös: Aino/)).toBeVisible();

  // kokoelma ja ääneen lukeminen vaihtuvat isolla näytöllä
  await veera.getByRole('tab', { name: 'Kokoelmat' }).click({ timeout: 10_000 });
  await veera.getByRole('button', { name: /^Tietäjien ilta/ }).click({ timeout: 10_000 });
  await expect(host.getByRole('button', { name: /^Tietäjien ilta/ })).toHaveAttribute('aria-pressed', 'true');
  await veera.getByRole('button', { name: 'Asetukset' }).click();
  await veera.getByText('Lue kysymykset ja tehtävät ääneen').click({ timeout: 10_000 });
  await expect(veera.getByLabel(/^Lue kysymykset/)).not.toBeChecked();
  await host.getByTestId('asetukset').click();
  await expect(host.getByTestId('puhe')).not.toBeChecked();
  await host.getByRole('button', { name: 'Valmis' }).click();
  await veera.getByRole('button', { name: 'Sulje' }).click();

  // aloitus ja eteneminen puhelimesta
  await veera.getByRole('button', { name: /^Aloita: Tietäjien ilta/ }).click({ timeout: 10_000 });
  await expect.poll(async () => (await tila()).stage).toBe('intro');
  const ennen = (await tila()).step;
  const jatka = veera.getByRole('navigation').getByRole('button', { name: 'Jatka', exact: true });
  await expect(jatka).toBeEnabled();
  // tauko pysäyttää automaattisen jatkon, eikä peli etene, vaikka aika olisi täynnä
  const siirtyma = () => host.evaluate(() => { const s = (window as any).__halinaHost.state; return { paused: s.paused as boolean, jatkuu: s.jatkuu as number, itsestaan: s.itsestaan as boolean }; });
  const aikaTayteen = () => host.evaluate(() => { const h = (window as any).__halinaHost; h.state = { ...h.state, jatkuu: h.now() - 1 }; });
  expect((await siirtyma()).jatkuu).toBeGreaterThan(0);
  await veera.getByRole('button', { name: 'Tauko' }).click();
  await expect.poll(async () => (await siirtyma()).paused).toBe(true);
  await aikaTayteen();
  await veera.waitForTimeout(900);
  expect((await tila()).step).toBe(ennen);
  await veera.getByRole('button', { name: 'Lopeta tauko' }).click();
  await expect.poll(async () => (await siirtyma()).paused).toBe(false);
  await veera.screenshot({ path: test.info().outputPath('jatko.png') });
  await jatka.click();
  await expect.poll(async () => (await tila()).step).not.toBe(ennen);
  expect((await siirtyma()).itsestaan).toBe(false);
  // seuraavaan tulokseen, ja sieltä peli jatkuu itse. Juuri vaihtunutta ruutua ei voi ohittaa vahingossa.
  await expect.poll(async () => { if (!(await siirtyma()).jatkuu) await host.evaluate(() => (window as any).__halinaHost.next()); return (await siirtyma()).jatkuu; }).toBeGreaterThan(0);
  const tulos = (await tila()).step;
  await expect.poll(async () => { if ((await tila()).step === tulos) await aikaTayteen(); return (await tila()).step; }).not.toBe(tulos);
  expect((await siirtyma()).itsestaan).toBe(true);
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
