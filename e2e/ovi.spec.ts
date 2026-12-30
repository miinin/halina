import { expect, test } from '@playwright/test';
import { avaaHost, axeViat, liity, PIENI } from './apu.ts';

test('ovi: vetäjä poistaa ylimääräiset, ovi sulkeutuu pelin alkaessa ja myöhässä tullut koputtaa', async ({ browser }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  const nimet = async () => Object.values((await tila()).roster).map((r) => r.name).sort();
  const veera = await liity(browser, errors, code, 'Veera', { koko: PIENI });
  const pekka = await liity(browser, errors, code, 'Pekka', { koko: PIENI });
  await Promise.all(['Aino', 'Olli'].map((n) => liity(browser, errors, code, n)));
  const botti = await liity(browser, errors, code, 'Botti');

  // yksi painallus sulkee ja avaa oven, ja muutos näkyy televisiossa
  await expect(host.getByTestId('ovi')).toContainText('Ovi on auki');
  await veera.getByTestId('ovi').click();
  await expect(host.getByTestId('ovi')).toContainText('Ovi on kiinni');
  await veera.screenshot({ path: test.info().outputPath('aula.png') });
  await host.screenshot({ path: test.info().outputPath('aula-tv.png') });
  // mukana oleva pääsee takaisin, vaikka ovi on kiinni
  await pekka.reload();
  await expect(pekka.getByText('Olet mukana!')).toBeVisible();
  await host.getByTestId('ovi').click();
  await expect(veera.getByTestId('ovi')).toContainText('Ovi on auki');

  // ennen ensimmäistä peliä vetäjä tarkistaa osallistujat ja poistaa ylimääräisen yhdellä painalluksella
  await veera.locator('[data-kortti=eniten] button').first().click();
  await veera.getByRole('button', { name: /^Aloita/ }).click();
  await expect(veera.getByRole('dialog')).toBeVisible();
  const lista = veera.getByRole('dialog', { name: 'Ovatko kaikki mukana?' });
  await expect(lista.getByRole('listitem')).toHaveCount(5);
  await veera.screenshot({ path: test.info().outputPath('tarkistus.png') });
  // ikkunan taakse jäävien kenttien kokoa ei lasketa
  expect((await axeViat(veera)).filter((x) => !x.startsWith('target-size'))).toEqual([]);
  await lista.getByRole('button', { name: 'Poista Botti' }).click();
  await expect(botti.getByText('Sinut on poistettu pelistä.')).toBeVisible();
  await expect(lista.getByText('Poistetut pelaajat')).toBeVisible();
  await lista.getByRole('button', { name: 'Kaikki mukana, aloita' }).click();
  await expect.poll(async () => (await tila()).stage).toBe('intro');
  expect(await nimet()).toEqual(['Aino', 'Olli', 'Pekka', 'Veera']);

  // ovi on nyt kiinni: uusi tulija ei pääse sisään ennen lupaa
  const koputa = async (nimi: string) => {
    const p = await (await browser.newContext({ viewport: PIENI, isMobile: true, hasTouch: true })).newPage();
    p.on('pageerror', (e) => errors.push(`${nimi}: ${e.message}`));
    await p.goto(`/play?code=${code}&devPlayer=${nimi}`);
    await p.getByLabel('Nimimerkki').fill(nimi);
    await p.getByRole('button', { name: 'Mukaan!' }).click();
    await expect(p.getByText('Koputit oveen')).toBeVisible();
    return p;
  };
  const siiri = await koputa('Siiri');
  await expect(veera.getByTestId('koputus')).toContainText('Siiri');
  await expect(host.getByTestId('koputus')).toContainText('Siiri');
  await siiri.screenshot({ path: test.info().outputPath('koputtaja.png') });
  await veera.screenshot({ path: test.info().outputPath('vetaja.png') });
  await host.screenshot({ path: test.info().outputPath('televisio.png') });
  expect(await nimet()).not.toContain('Siiri');
  await veera.getByTestId('koputus').getByRole('button', { name: 'Päästä sisään' }).click();
  await expect.poll(nimet).toContain('Siiri');
  await expect(siiri.getByText('Koputit oveen')).toHaveCount(0);
  await expect(veera.getByTestId('koputus')).toHaveCount(0);

  // monta häirikköä pois kerralla
  const hairikot = [await koputa('Häirikkö1'), await koputa('Häirikkö2')];
  await expect(veera.getByTestId('koputus')).toContainText('ja 1 muuta');
  await veera.screenshot({ path: test.info().outputPath('monta.png') });
  await veera.getByRole('button', { name: 'Kaikille ei' }).click();
  for (const p of hairikot) await expect(p.getByText('Ovi ei auennut')).toBeVisible();
  await expect(veera.getByTestId('koputus')).toHaveCount(0);

  // oven avaaminen päästää odottajan sisään
  const juha = await koputa('Juha');
  await veera.getByRole('button', { name: 'Pelaajat ja asetukset' }).click();
  await veera.getByRole('dialog').getByTestId('ovi').click();
  await expect.poll(nimet).toContain('Juha');
  await expect(juha.getByText('Koputit oveen')).toHaveCount(0);
  expect(errors).toEqual([]);
});
