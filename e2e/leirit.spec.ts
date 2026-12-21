import { expect, test, type Page } from '@playwright/test';

/**
 * Host ja neljä laitetta pelaavat kaikki leiripelit (valmis Leiri-ilta) läpi. Laitteet käyttävät oikeaa käyttöliittymää:
 * piirtävät, kirjoittavat, napauttavat karttaa ja painavat nappeja.
 */
const PELEJA = 15;
const LAITTEET = [['Anni+Eetu', 'Lapset'], ['Onni', 'Lapset'], ['Isä', 'Miehet'], ['Äiti', 'Naiset']] as const;

async function vastaa(p: Page, n: number) {
  const alusta = p.getByTestId('piirtoalusta');
  if (await alusta.count()) {
    const b = await alusta.boundingBox();
    if (!b) return;
    // valittu teksti ei saa muuttaa piirtämistä raahaamiseksi (viiva katkesi pisteiksi)
    await p.evaluate(() => getSelection()?.selectAllChildren(document.body));
    await p.mouse.move(b.x + 40, b.y + 40);
    await p.mouse.down();
    await p.mouse.move(b.x + 150, b.y + 120, { steps: 6 });
    await p.mouse.move(b.x + 60, b.y + 170, { steps: 6 });
    await p.mouse.up();
    const pisteet = await p.locator('[data-testid=piirtoalusta] polyline').last().getAttribute('points', { timeout: 800 });
    if ((pisteet ?? '').split(' ').length < 6) throw new Error('VIIVA KATKESI');
    await p.getByRole('button', { name: 'Valmis!' }).click({ timeout: 800 });
    return;
  }
  const teksti = p.locator('main input:not([type])');
  if (await teksti.count()) {
    await teksti.fill(`Vastaus ${n}`, { timeout: 800 });
    await p.getByRole('button', { name: 'Lähetä' }).click({ timeout: 800 });
    return;
  }
  const kartta = p.locator('main svg.cursor-crosshair');
  if (await kartta.count()) await kartta.click({ timeout: 800, position: { x: 90, y: 60 } });
  const lukitse = p.locator('main button:not([disabled])').filter({ hasText: /Lukitse|Tämä paita|Luettu/ });
  if (await lukitse.count()) return void (await lukitse.first().click({ timeout: 800 }));
  const napit = p.locator('main button:not([disabled])').filter({ hasNotText: /Kuuntele|Uusi kortti|Odotetaan/ });
  const k = await napit.count();
  if (k) await napit.nth(Math.floor(Math.random() * k)).click({ timeout: 800 });
}

test('kaikki leiripelit pelataan neljällä laitteella', async ({ browser }) => {
  const errors: string[] = [];
  const host = await (await browser.newContext({ viewport: { width: 1600, height: 900 } })).newPage();
  host.on('pageerror', (e) => errors.push(e.message));
  await host.goto('/host');
  const code = (await host.getByTestId('room-code').textContent())!.trim();

  const laitteet = await Promise.all(
    LAITTEET.map(async ([nimi, leiri]) => {
      const p = await (await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
      p.on('pageerror', (e) => errors.push(`${nimi}: ${e.message}`));
      await p.goto(`/play?code=${code}&devPlayer=${encodeURIComponent(nimi)}`);
      await p.getByLabel('Nimimerkki').fill(nimi);
      await p.getByRole('button', { name: leiri }).click();
      await p.getByRole('button', { name: 'Mukaan!' }).click();
      await expect(p.getByText('Olet mukana!')).toBeVisible();
      return p;
    }),
  );
  await expect(host.getByText('Pelaajat (4)')).toBeVisible();

  await host.getByRole('button', { name: /^Leiri-ilta/ }).click();
  for (const kentta of await host.getByLabel('Kysymyksiä').all()) await kentta.fill('1');
  await host.getByRole('button', { name: 'Aloita peli' }).click();

  const nahdyt = new Set<string>();
  const salaiset = new Set<string>();
  const loppu = Date.now() + 480_000;
  let n = 0;
  let edellinen = '';
  let painettu = 0;
  let vastattu = '';
  let vastausaika = 0;
  while (Date.now() < loppu) {
    const s = await host.evaluate(() => {
      const h = (window as any).__halinaHost;
      return { stage: h.game?.stage as string, kind: String(h.game?.phase?.view.kind), mode: h.game?.plan[h.game.roundIndex]?.mode as string, step: h.state?.stepKey as string, input: !!h.state?.input, virhe: h.error as string | null };
    });
    expect(s.virhe).toBeNull();
    if (s.stage === 'podium') break;
    if (s.mode) nahdyt.add(s.mode);
    if (s.kind === 'l-piirra') for (const p of laitteet) if (await p.getByText('Piirtäkää salaa').count()) salaiset.add((await p.locator('main .bg-accent').first().innerText()).trim());
    if (s.input) {
      // vastataan kerran vaihetta kohti: jatkuva vaihtelu lykkäisi vaiheen loppua (kaikkien vastattua odotetaan hetki)
      if (s.step !== vastattu || Date.now() - vastausaika > 3000) {
        vastattu = s.step;
        await host.waitForTimeout(300);
        await Promise.all(laitteet.map((p) => vastaa(p, ++n).catch((e: Error) => void (e.message === 'VIIVA KATKESI' && errors.push(e.message)))));
        vastausaika = Date.now();
      } else await host.waitForTimeout(100);
    } else if (s.step !== edellinen || Date.now() - painettu > 1500) {
      // peli ohittaa heti vaiheen vaihduttua tulevan painalluksen
      edellinen = s.step;
      painettu = Date.now();
      await host.waitForTimeout(650);
      await host.getByRole('button', { name: 'Jatka', exact: true }).or(host.getByRole('button', { name: 'Ohita' })).first().click({ timeout: 2000 }).catch(() => {});
    } else await host.waitForTimeout(100);
  }
  await expect(host.getByRole('heading', { name: /voittavat!/ })).toBeVisible();
  expect(nahdyt.size).toBe(PELEJA);
  expect(salaiset.size).toBeGreaterThan(0);
  expect(await host.evaluate(() => (window as any).__halinaHost.game.skipped)).toEqual([]);
  for (const p of laitteet) await expect(p.getByText(/(Lapset|Miehet|Naiset): \d\./)).toBeVisible();
  expect(errors).toEqual([]);
});
