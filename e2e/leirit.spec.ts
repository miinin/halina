import { expect, test, type Page } from '@playwright/test';

/**
 * Host ja neljä laitetta pelaavat kaikki pelit läpi: leirien kisat (Leiri-ilta) ja uudet pelit (Kaikki uudet). Laitteet käyttävät oikeaa käyttöliittymää:
 * piirtävät, kirjoittavat, napauttavat karttaa ja painavat nappeja.
 */
/** Uusista Mökin ihmissusi (viimeinen) jää pois, koska se tarvitsee kuusi laitetta */
const ILLAT = [{ kokoelma: 'Leiri-ilta', peleja: 12, ohitetut: [] as number[] }, { kokoelma: 'Kaikki uudet', peleja: 9, ohitetut: [9] }];
const LAITTEET = [['Anni+Eetu', 'Keltaiset'], ['Onni', 'Keltaiset'], ['Isä', 'Turkoosit'], ['Äiti', 'Pinkit']] as const;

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
  const lukitse = p.locator('main button:not([disabled])').filter({ hasText: /Lukitse|Tämä paita|Luettu|valmis|Valmis$|Aloita|Arvattu!|Leikkaa johto|Paina kuvaa|Paina numeroa|Syötä koodi|Arvaa tämä/ });
  if (await lukitse.count()) return void (await lukitse.first().click({ timeout: 800 }));
  const napit = p.locator('main button:not([disabled])').filter({ hasNotText: /Kuuntele|Uusi kortti|Odotetaan|Näytä|Piilota|Kumoa/ });
  const k = await napit.count();
  if (k) await napit.nth(Math.floor(Math.random() * k)).click({ timeout: 800 });
}

for (const { kokoelma, peleja, ohitetut } of ILLAT) test(`${kokoelma} pelataan neljällä laitteella`, async ({ browser }) => {
  test.setTimeout(900_000);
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
      await p.getByRole('button', { name: new RegExp(`^${leiri}`) }).click({ timeout: 10_000 });
      await p.getByRole('button', { name: 'Mukaan!' }).click({ timeout: 10_000 });
      await expect(p.getByText('Olet mukana!')).toBeVisible();
      return p;
    }),
  );
  await expect(host.getByText('Pelaajat (4)')).toBeVisible();

  // leirit nimeävät itsensä ja valitsevat tasonsa; aloittaa voi vasta, kun jokainen leiri on valinnut
  const [anni, , isa, aiti] = laitteet;
  await anni.getByLabel(/Leirin nimi/).fill('Tontut');
  await anni.getByLabel(/Leirin nimi/).press('Enter');
  await anni.getByRole('button', { name: 'Olemme lapsia' }).click({ timeout: 10_000 });
  await isa.getByRole('button', { name: 'Olemme aikuisia' }).click({ timeout: 10_000 });
  await host.getByRole('tab', { name: 'Kokoelmat' }).click({ timeout: 10_000 });
  await host.getByRole('button', { name: new RegExp(`^${kokoelma}`) }).click({ timeout: 10_000 });
  await expect(host.getByRole('button', { name: /Pinkit: valitkaa ensin/ })).toBeDisabled();
  await aiti.getByRole('button', { name: 'Olemme aikuisia' }).click({ timeout: 10_000 });
  await expect(host.locator('span', { hasText: /^Tontut$/ })).toBeVisible();
  for (const kentta of await host.getByLabel('Kierroksia').all()) await kentta.fill('1');
  // Sanattomassa toinen kierros on piirroskierros
  if (kokoelma === 'Leiri-ilta') await host.getByLabel('Kierroksia').nth(2).fill('2');
  else await host.getByLabel('Sanoja').fill('2');
  await host.getByRole('button', { name: 'Aloita peli' }).click({ timeout: 10_000 });

  const nahdyt = new Set<string>();
  const salaiset = new Set<string>();
  const loppu = Date.now() + 840_000;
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
  await expect(host.getByRole('heading', { name: /voitta(a|vat)!|Tasapeli!/ })).toBeVisible();
  expect(nahdyt.size).toBe(peleja);
  if (kokoelma === 'Leiri-ilta') expect(salaiset.size).toBeGreaterThan(0);
  expect(await host.evaluate(() => (window as any).__halinaHost.game.skipped)).toEqual(ohitetut);
  for (const p of laitteet) await expect(p.getByText(kokoelma === 'Leiri-ilta' ? /(Tontut|Turkoosit|Pinkit): \d\./ : /(Anni\+Eetu|Onni|Isä|Äiti): \d\./)).toBeVisible();
  expect(errors).toEqual([]);
});
