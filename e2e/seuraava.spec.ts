import { expect, test, type Page } from '@playwright/test';
import { avaaHost, liity, PIENI } from './apu.ts';

/** Ohittaa vaiheet lopputuloksiin asti. */
async function loppuun(host: Page) {
  await expect.poll(async () => host.evaluate(async () => {
    const h = (window as any).__halinaHost;
    if (h.state?.stage !== 'podium') await h.next();
    return h.state?.stage as string;
  }), { intervals: [80], timeout: 30_000 }).toBe('podium');
}

test('lopputuloksista suoraan seuraavaan peliin, ja paluu yhdellä napautuksella', async ({ browser }) => {
  test.setTimeout(120_000);
  const kuvat = process.env.KUVAT;
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  const veera = await liity(browser, errors, code, 'Veera', { koko: PIENI });
  // yhtä aikaa liittyneet saavat silti eri värit
  const [aino] = await Promise.all([liity(browser, errors, code, 'Aino', { lapsi: true }), liity(browser, errors, code, 'Pekka'), liity(browser, errors, code, 'Ritva')]);
  await expect.poll(async () => new Set(Object.values((await tila()).roster).map((r) => r.avatar)).size).toBe(4);

  await veera.getByRole('tab', { name: 'Kaikki vastaan kaikki' }).click();
  await veera.getByRole('button', { name: /^Vakooja mökissä/ }).click();
  await veera.getByRole('button', { name: 'Aloita: Vakooja mökissä' }).click();
  await expect.poll(async () => (await tila()).stage).not.toBe('lobby');
  await loppuun(host);

  // kolme ehdotusta, eikä äsken pelattua
  const ehdotukset = veera.getByRole('region', { name: 'Mitä pelataan seuraavaksi?' });
  await expect(ehdotukset.getByRole('button')).toHaveCount(3);
  await expect(ehdotukset.getByText('Vakooja mökissä')).toHaveCount(0);
  await expect(veera.getByRole('button', { name: 'Sama uudestaan' })).toBeVisible();
  if (kuvat) {
    await host.waitForTimeout(2500);
    await veera.screenshot({ path: `${kuvat}/podium-pieni.png` });
    await aino.screenshot({ path: `${kuvat}/podium-muu.png` });
    await host.screenshot({ path: `${kuvat}/podium-tv.png` });
    await host.setViewportSize({ width: 1280, height: 720 });
    await host.screenshot({ path: `${kuvat}/podium-tv-1280.png` });
  }
  const nimi = (await ehdotukset.getByRole('button').first().innerText()).trim();
  await ehdotukset.getByRole('button').first().click();
  await expect.poll(async () => { const t = await tila(); return t.stage !== 'lobby' && t.stage !== 'podium' && t.mode !== 'vakooja'; }).toBe(true);
  await expect(host.getByText(nimi).first()).toBeVisible();

  // Sama uudestaan
  await loppuun(host);
  const toinen = (await tila()).mode;
  await veera.getByRole('button', { name: 'Sama uudestaan' }).click();
  await expect.poll(async () => (await tila()).stage).not.toBe('podium');
  expect((await tila()).mode).toBe(toinen);
  // Kaikki pelit vie valintaan, ja tiimipelin jälkeen ehdotetaan tiimipelejä: tiimit pysyvät samoina
  await loppuun(host);
  await veera.getByRole('button', { name: 'Kaikki pelit' }).click();
  await veera.getByRole('tab', { name: 'Tiimipelit' }).click();
  await veera.getByRole('button', { name: /^Harakka vei/ }).click();
  await veera.getByRole('button', { name: 'Aloita: Harakka vei!' }).click();
  await expect.poll(async () => (await tila()).mode).toBe('harakka');
  await loppuun(host);
  const tiimit = async () => Object.fromEntries(Object.values((await tila()).roster).map((r) => [r.name, r.team]));
  const ennen = await tiimit();
  await host.getByRole('navigation').getByRole('button').first().click();
  await expect.poll(async () => { const t = await tila(); return t.stage !== 'lobby' && t.stage !== 'podium' && t.mode !== 'harakka'; }).toBe(true);
  const roster = Object.values((await tila()).roster);
  expect(new Set(roster.map((r) => r.team)).size).toBeGreaterThan(1);
  expect(await tiimit()).toEqual(ennen);

  // iso näyttö päivitetään kesken pelin: peli jatkuu, ja Sama uudestaan toimii sen jälkeenkin
  const kesken = (await tila()).mode;
  await host.reload();
  await host.getByRole('button', { name: `Jatka huonetta ${code}` }).click();
  await expect.poll(async () => (await tila().catch(() => null))?.mode).toBe(kesken);
  await loppuun(host);
  await veera.getByRole('button', { name: 'Sama uudestaan' }).click();
  await expect.poll(async () => (await tila()).stage).not.toBe('podium');
  expect((await tila()).mode).toBe(kesken);

  // värin voi vaihtaa vapaaseen, ei toisen väriin
  await aino.getByRole('button', { name: 'Muuta tietoja: Aino' }).click();
  await expect(aino.getByRole('button', { name: /^Väri \d+$/, disabled: true })).toHaveCount(3);
  // ikkuna mahtuu ruudulle kokonaan, vaikka vaihe olisi juuri vaihtunut
  const tallenna = (await aino.getByRole('button', { name: 'Tallenna' }).boundingBox())!;
  expect(tallenna.x + tallenna.width).toBeLessThanOrEqual(390 - 16);
  expect(tallenna.y + tallenna.height).toBeLessThanOrEqual(844);
  if (kuvat) await aino.screenshot({ path: `${kuvat}/omat-tiedot.png` });
  const vapaa = aino.getByRole('button', { name: /^Väri \d+$/, disabled: false, pressed: false }).first();
  await vapaa.click();
  await aino.getByRole('button', { name: 'Tallenna' }).click();
  await expect.poll(async () => new Set(Object.values((await tila()).roster).map((r) => r.avatar)).size).toBe(4);

  // seuraava ilta: sama puhelin, uusi huone
  const uusi = await avaaHost(browser, errors);
  await aino.goto(`/play?code=${uusi.code}&devPlayer=Aino`);
  await expect(aino.getByRole('button', { name: 'Jatka nimellä Aino' })).toBeVisible();
  await expect(aino.getByLabel('Nimimerkki')).toHaveCount(0);
  if (kuvat) await aino.screenshot({ path: `${kuvat}/jatka.png` });
  await aino.getByRole('button', { name: 'Jatka nimellä Aino' }).click();
  await expect.poll(async () => Object.values((await uusi.tila()).roster).map((r) => [r.name, r.lapsi])).toEqual([['Aino', true]]);
  expect(errors).toEqual([]);
});
