import { expect, test, type Page } from '@playwright/test';
import { ruudunYli, luokka } from './apu.ts';

/**
 * Kokeile yksin: jokainen peli pelataan alusta loppuun yhdellä selaimella. Botit vastaavat muiden puolesta,
 * ja testi vastaa omankin laitteen puolesta (__leiri.vastaaHeti) ja painaa Jatka-nappia.
 */
const PELEJA = 23;

test('kaikki pelit voi kokeilla yksin bottien kanssa', async ({ browser }) => {
  const errors: string[] = [];
  const p = await (await browser.newContext({ viewport: { width: 1500, height: 950 } })).newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto('/');
  await p.getByRole('link', { name: 'Kokeile yksin' }).click();
  await expect(p.getByRole('heading', { name: 'Kokeile yksin' })).toBeVisible();
  const pelit = await p.locator('[data-peli]').evaluateAll((xs) => [...new Set(xs.map((x) => x.getAttribute('data-peli')!))]);
  expect(pelit).toHaveLength(PELEJA);

  // pelit neljällä välilehdellä rinnakkain: yksitellen 20 peliä veisi monta minuuttia
  // tiimipelit, joita voi pelata myös yksin, pelataan molemmilla tavoilla
  const yksin = ['mittari', 'eniten', 'sutkaus', 'huijari', 'lahin', 'kartta', 'suurennus', 'tasovisa', 'harakka'];
  const jono = [...pelit.map((x) => [x, false] as const), ...yksin.map((x) => [x, true] as const)];
  const pelaa = async (p: Page) => {
  for (let x = jono.shift(); x; x = jono.shift()) {
    const [peli, itse] = x;
    // yksin pelattaessa luokaksi valitaan Yksilöpelit, muuten luokkaa ei rajata
    const rajaa = p.getByRole('button', { name: /^Rajaa/ });
    if ((await rajaa.getAttribute('aria-expanded')) !== 'true') await rajaa.click();
    const yksilo = p.getByRole('button', { name: 'Yksilöpelit', exact: true });
    if (((await yksilo.getAttribute('aria-pressed')) === 'true') !== itse) await yksilo.click();
    await p.locator(`[data-peli=${peli}]`).click();
    await expect(p.getByTestId('tv')).toBeVisible();
    await expect(p.getByTestId('puhelin')).toBeVisible();
    const loppu = Date.now() + 90_000;
    while (Date.now() < loppu) {
      const s = await p.evaluate(() => {
        const c = (window as any).__leiri;
        return { stage: c?.game?.stage as string, input: !!c?.state?.input, virhe: c?.error as string | null };
      });
      expect(s.virhe, peli).toBeNull();
      if (s.stage === 'podium') break;
      // koko sivu mahtuu ikkunaan ja pelin valinnat puhelimen ruudulle
      await expect.poll(() => ruudunYli(p), { message: `${peli}: puhelinta pitää vierittää`, timeout: 2000 }).toBe(0);
      expect(await p.evaluate(() => document.documentElement.scrollHeight - innerHeight), `${peli}: sivua pitää vierittää`).toBeLessThanOrEqual(1);
      await p.evaluate((input) => {
        const c = (window as any).__leiri;
        if (input) c.vastaaHeti();
        else void c.next();
      }, s.input);
      await p.waitForTimeout(s.input ? 900 : 150);
    }
    await expect(p.getByTestId('tv').getByRole('heading', { name: /voitta(a|vat)!|Tasapeli!|yhteispeli!|yhdessä!/ }), peli).toBeVisible();
    expect(await p.evaluate(() => (window as any).__leiri.game.skipped), peli).toEqual([]);
    if (itse) expect(await p.evaluate(() => (window as any).__leiri.game.yksin), peli).toBe(true);
    await p.getByRole('button', { name: '← Kaikki pelit' }).click();
    await expect(p.locator('[data-peli]').first()).toBeVisible();
  }
  };
  const lisaa = await Promise.all([1, 2, 3].map(async () => {
    const q = await (await browser.newContext({ viewport: { width: 1500, height: 950 } })).newPage();
    q.on('pageerror', (e) => errors.push(e.message));
    await q.goto('/kokeile');
    return q;
  }));
  await Promise.all([p, ...lisaa].map(pelaa));

  // pelin valinnan nappi avaa pelin suoraan
  await p.goto('/kokeile?peli=huijari&kierroksia=2');
  await expect(p.getByTestId('tv')).toBeVisible();
  expect(await p.evaluate(() => (window as any).__leiri.game.plan)).toEqual([{ mode: 'huijari', count: 2 }]);
  expect(errors).toEqual([]);
});

test('pelin valinnassa on Kokeile yksin -nappi', async ({ page }) => {
  await page.goto('/host');
  await expect(page.getByTestId('room-code')).toBeVisible();
  // asetukset ovat rattaan takana ja sääntöjen lukeminen ei riipu kysymysten lukemisesta
  await page.getByTestId('asetukset').click();
  await page.getByText('Lue kysymykset ja tehtävät ääneen').click();
  await expect(page.getByTestId('puhe')).not.toBeChecked();
  await expect(page.getByTestId('ohjeet')).toBeChecked();
  await expect(page.getByTestId('ohjeet')).toBeEnabled();
  await page.getByRole('button', { name: 'Valmis' }).click();
  // haku ja rajaukset: ilman lukutaitoa pelattavat, pelaajamäärä ja hakusana
  await luokka(page, 'Yksilöpelit');
  await expect(page.getByTestId('lukematta')).toHaveAttribute('aria-pressed', 'false');
  await page.getByTestId('lukematta').click();
  await expect(page.getByTestId('lukematta')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-kortti=harakka]')).toBeVisible();
  await expect(page.locator('[data-kortti=sutkaus]')).toHaveCount(0);
  await page.getByTestId('lukematta').click();
  await expect(page.locator('[data-kortti=sutkaus]')).toBeVisible();
  // pelaajamääriä voi valita useita: näkyvät pelit sopivat niille kaikille
  await page.getByRole('button', { name: '6 pelaajaa tai enemmän' }).click();
  await expect(page.locator('[data-kortti=sutkaus]')).toBeVisible();
  await page.getByRole('button', { name: '2 pelaajaa', exact: true }).click();
  await expect(page.getByRole('button', { name: '6 pelaajaa tai enemmän' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-kortti=sutkaus]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Poista valinnat' }).click();
  await expect(page.locator('[data-kortti=sutkaus]')).toBeVisible();
  await page.getByRole('button', { name: /^Huijari joukossa/ }).click();
  const linkki = page.getByTestId('kokeile');
  await expect(linkki).toHaveAttribute('href', '/kokeile?peli=huijari&kierroksia=4');
});

test('esittely avautuu vain pyynnöstä ja sitä voi selata ja sulkea', async ({ page }) => {
  await page.goto('/kokeile');
  await expect(page.getByTestId('esittelyruutu')).toHaveCount(0);
  await page.locator('[data-esittely=vakooja]').first().click();
  const ruutu = page.getByRole('dialog', { name: /^Kaksoisagentti/ });
  await expect(ruutu.getByText('Kaikki ovat samassa paikassa')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(ruutu.getByText('Muut näkevät puhelimestaan kuvan')).toBeVisible();
  await ruutu.getByRole('button', { name: 'Vältä tätä' }).click();
  await expect(ruutu.getByText('Älä vastaa liian tarkasti')).toBeVisible();
  await ruutu.getByRole('button', { name: 'Pisteet' }).click();
  await page.keyboard.press('ArrowRight');
  await ruutu.getByRole('button', { name: 'Alusta' }).click();
  await expect(ruutu.getByText('Kaikki ovat samassa paikassa')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(ruutu).toHaveCount(0);
});
