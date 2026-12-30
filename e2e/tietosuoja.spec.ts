import { expect, test } from '@playwright/test';
import { avaaHost, liity } from './apu.ts';

test.use({ actionTimeout: 10_000 });

/** Mitä huoneesta on palvelimella. Emulaattorin omistajan avain ohittaa säännöt. */
const palvelimella = async (code: string) => {
  const lue = async (polku: string) => (await fetch(`http://127.0.0.1:9000/${polku}.json?ns=demo-halina-default-rtdb`, { headers: { Authorization: 'Bearer owner' } })).json();
  return { koodi: await lue(`codes/${code}`), huone: await lue(`rooms/${code}`), salainen: await lue(`hostOnly/${code}`) };
};

test('pelaaja poistuu, poistettu ei pääse takaisin ja illan lopetus pyyhkii kaiken', async ({ browser }) => {
  test.setTimeout(90_000);
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  const anni = await liity(browser, errors, code, 'Anni');
  const eetu = await liity(browser, errors, code, 'Eetu', { lapsi: true });
  const pekka = await liity(browser, errors, code, 'Pekka');
  const nimet = async () => Object.values((await tila()).roster).map((p) => p.name).sort();
  await expect.poll(nimet).toEqual(['Anni', 'Eetu', 'Pekka']);

  // oma poistuminen: rivi häviää palvelimelta eikä puhelin palaa itsestään
  await eetu.getByRole('button', { name: 'Muuta tietoja: Eetu' }).click();
  await eetu.getByRole('button', { name: 'Poistu pelistä' }).click();
  await eetu.getByRole('button', { name: 'Poista minut pelistä' }).click();
  await expect(eetu.getByRole('button', { name: /Mukaan!|Jatka nimellä/ })).toBeVisible();
  await expect.poll(nimet).toEqual(['Anni', 'Pekka']);
  expect(JSON.stringify((await palvelimella(code)).huone)).not.toContain('Eetu');
  await eetu.reload();
  await expect(eetu.getByRole('button', { name: /Mukaan!|Jatka nimellä/ })).toBeVisible({ timeout: 30_000 });
  expect(await nimet()).toEqual(['Anni', 'Pekka']);

  // yksi painallus ei poista: poistettu ei pääse takaisin, joten nappi kysyy ensin
  await host.getByRole('button', { name: 'Poista Pekka' }).click();
  expect(await nimet()).toEqual(['Anni', 'Pekka']);
  await host.getByRole('button', { name: 'Poistetaanko Pekka?' }).click();
  await expect(pekka.getByRole('heading', { name: 'Sinut on poistettu pelistä.' })).toBeVisible();
  await expect.poll(nimet).toEqual(['Anni']);

  // illan lopetus: palvelimelle ei jää mitään ja puhelin kertoo, että peli on ohi
  await host.getByTestId('asetukset').click();
  await host.getByRole('button', { name: 'Lopeta ilta' }).click();
  await host.getByRole('button', { name: 'Poista huone ja kaikki tiedot' }).click();
  await expect(host.getByRole('heading', { name: 'Kiitos pelaamisesta!' })).toBeVisible();
  await expect(anni.getByRole('heading', { name: 'Peli on päättynyt' })).toBeVisible();
  expect(await palvelimella(code)).toEqual({ koodi: null, huone: null, salainen: null });
  await host.goto('/host');
  await expect(host.getByTestId('room-code')).not.toHaveText(code, { timeout: 20000 });
  expect(errors).toEqual([]);
});

test('laitteen tietojen poisto vie huoneen ja selaimen muistin', async ({ browser }) => {
  const errors: string[] = [];
  const { host, code } = await avaaHost(browser, errors);
  await liity(browser, errors, code, 'Ritva');
  const avaimet = () => host.evaluate(() => Object.keys(localStorage).filter((x) => x.startsWith('halina')));
  expect((await avaimet()).length).toBeGreaterThan(0);
  await host.goto('/tietosuoja');
  await host.getByRole('button', { name: 'Poista pelin tiedot tältä laitteelta' }).click();
  await host.getByRole('button', { name: 'Poistetaanko? Paina uudelleen' }).click();
  await expect(host.getByText('Pelin tiedot on poistettu tältä laitteelta ja palvelimelta.')).toBeVisible();
  expect(await avaimet()).toEqual([]);
  expect((await palvelimella(code)).huone).toBeNull();
  expect(errors).toEqual([]);
});
