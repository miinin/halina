import { expect, test } from '@playwright/test';
import { avaaHost, liity, PIENI, ruudunYli } from './apu.ts';

/** Yksi nappi vetäjälle: lapset saavat hyvän yön toivotuksen ja aikuiset jatkavat. */
test('lapset nukkumaan ja takaisin peliin', async ({ browser }) => {
  test.setTimeout(90_000);
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  // ensimmäisenä liittyi lapsi, joten hän on vetäjä
  const siiri = await liity(browser, errors, code, 'Siiri', { lapsi: true, koko: PIENI });
  await expect(host.getByRole('button', { name: 'Lapset nukkumaan' })).toHaveCount(0);
  await Promise.all([liity(browser, errors, code, 'Mari'), liity(browser, errors, code, 'Pekka'), liity(browser, errors, code, 'Anu')]);

  await host.getByRole('button', { name: 'Lapset nukkumaan' }).click();
  await host.getByRole('button', { name: /^Hyvää yötä:/ }).click();
  await expect(host.getByTestId('hyvaa-yota-tv')).toContainText('Siiri');
  await expect(siiri.getByTestId('hyvaa-yota')).toBeVisible();
  expect(await ruudunYli(siiri)).toBe(0);

  // lapsen puhelin pysyy hyvän yön ruudussa, vaikka sivu avataan uudelleen
  await siiri.reload();
  await expect(siiri.getByTestId('hyvaa-yota')).toBeVisible({ timeout: 20_000 });

  await host.getByRole('button', { name: 'Jatketaan iltaa' }).click();
  await expect(host.getByTestId('hyvaa-yota-tv')).toHaveCount(0);
  await expect.poll(async () => Object.values((await tila()).roster).map((p) => p.name).sort()).toEqual(['Anu', 'Mari', 'Pekka']);
  await expect(host.getByText('Lapset nukkuvat:')).toBeVisible();
  // K-18-peli tulee näkyviin vasta nyt, listan viimeisenä
  await expect(host.locator('[data-kortti]').last()).toHaveAttribute('data-kortti', 'verivisa');
  // vetäjän tehtävä siirtyi aikuiselle
  await expect.poll(() => host.evaluate(() => { const h = (window as any).__halinaHost; return h.roster[h.vetaja]?.lapsi; })).toBe(false);

  await host.getByRole('button', { name: 'Takaisin peliin' }).click();
  await expect(siiri.getByText(/Olet mukana!|Olet vetäjä/)).toBeVisible();
  await expect(host.locator('[data-kortti="verivisa"]')).toHaveCount(0);
  await expect.poll(async () => Object.values((await tila()).roster).find((p) => p.name === 'Siiri')?.lapsi).toBe(true);
  expect(errors).toEqual([]);
});
