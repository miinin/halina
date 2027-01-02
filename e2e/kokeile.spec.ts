import { expect, test, type Page } from '@playwright/test';
import { ruudunYli, luokka } from './apu.ts';

/**
 * Kokeile yksin: jokainen peli pelataan alusta loppuun yhdellä selaimella. Botit vastaavat muiden puolesta,
 * ja testi vastaa omankin laitteen puolesta (__leiri.vastaaHeti) ja painaa Jatka-nappia.
 */
const PELEJA = 34;

test('kaikki pelit voi kokeilla yksin bottien kanssa', async ({ browser }) => {
  const errors: string[] = [];
  const p = await (await browser.newContext({ viewport: { width: 1500, height: 950 } })).newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto('/kokeile');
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
    await p.getByRole('button', { name: itse ? 'Jokainen itse' : 'Tiimeinä', exact: true }).first().click();
    await p.locator(`[data-peli=${peli}]`).click();
    await expect(p.getByTestId('tv')).toBeVisible({ timeout: 15_000 });
    await expect(p.getByTestId('puhelin')).toBeVisible();
    const loppu = Date.now() + 90_000;
    while (Date.now() < loppu) {
      const s = await p.evaluate(() => {
        const c = (window as any).__leiri;
        return { stage: c?.game?.stage as string, input: !!c?.state?.input, step: c?.state?.stepKey as string, virhe: c?.error as string | null };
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
      // odotetaan vain, kunnes peli etenee: tikkipeleissä vuoroja on satoja
      if (s.input) await p.waitForFunction((x) => (window as any).__leiri?.state?.stepKey !== x, s.step, { timeout: 900 }).catch(() => {});
      await p.waitForTimeout(s.input ? 50 : 150);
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
  await luokka(page, 'Hauskanpito');
  await expect(page.getByTestId('lukematta')).toHaveAttribute('aria-pressed', 'false');
  await page.getByTestId('lukematta').click();
  await expect(page.getByTestId('lukematta')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-kortti=mittari]')).toBeVisible();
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
  // esittelystä pääsee suoraan pelaamaan
  await page.locator('[data-esittely=vakooja]').first().click();
  await ruutu.getByRole('button', { name: 'Pelaa' }).click();
  await expect(ruutu).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => (window as any).__leiri?.game?.plan[0].mode)).toBe('vakooja');
});

test('Kuvaoperaatiossa kuva aukeaa puhelimessa koko ruudulle ja kortti valitaan siitä', async ({ page: p }) => {
  await p.setViewportSize({ width: 1500, height: 950 });
  await p.goto('/kokeile?peli=koodikuvat&kierroksia=1&ruutu=390x750');
  await p.getByLabel(/Botit pelaavat/).uncheck();
  const tila = () => p.evaluate(() => { const g = (window as any).__leiri.game; return { kind: String(g.phase?.view.kind), aud: g.phase?.audience, nimi: (window as any).__leiri.roster[g.phase?.audience?.[0]]?.name as string }; });
  const eteenpain = () => p.evaluate(() => { const c = (window as any).__leiri; if (c.state.input) c.vastaaHeti(); void c.next(); });
  await expect.poll(async () => { const t = await tila(); if (t.kind !== 'l-peite-arvaa') await eteenpain(); return t.kind; }, { timeout: 20_000 }).toBe('l-peite-arvaa');
  await p.getByRole('tab', { name: (await tila()).nimi }).first().click();
  // televisiossa kuvat vievät lähes koko korkeuden ja puhelimessa koko leveyden
  const osuus = (t: string, suunta: 'width' | 'height') => p.getByTestId(t).evaluate((el, s) => el.querySelector('[data-testid=koodinimet-poyta]')!.getBoundingClientRect()[s] / el.getBoundingClientRect()[s], suunta);
  expect(await osuus('tv', 'height')).toBeGreaterThan(0.95);
  expect(await osuus('puhelin', 'width')).toBeGreaterThan(0.9);
  // sama asettelu televisiossa ja puhelimessa: viisi rinnakkain, myös kun muu sisältö vie tilaa
  const rinnakkain = (t = 'puhelin') => p.getByTestId(t).getByTestId('koodinimet-poyta').evaluate((el) => [...el.children].filter((x) => Math.abs(x.getBoundingClientRect().top - el.children[0].getBoundingClientRect().top) < 2).length);
  expect(await rinnakkain('tv')).toBe(5);
  expect(await rinnakkain()).toBe(5);
  const pohja = p.getByTestId('puhelin').getByTestId('koodinimet-poyta').locator('..');
  await pohja.evaluate((el) => { el.style.flex = 'none'; el.style.height = '260px'; });
  await expect.poll(async () => (await pohja.boundingBox())!.height).toBeLessThan(300);
  expect(await rinnakkain()).toBe(5);
  await pohja.evaluate((el) => { el.style.flex = ''; el.style.height = ''; });
  await p.getByRole('button', { name: 'Kuva 3', exact: true }).click();
  const iso = p.getByRole('dialog', { name: 'Kuva 3' });
  await expect(iso).toBeVisible();
  await iso.getByRole('button', { name: 'Seuraava kuva' }).click();
  await expect(p.getByRole('dialog', { name: 'Kuva 4' })).toBeVisible();
  await p.getByRole('button', { name: 'Valitse tämä' }).click();
  await expect(p.getByRole('dialog')).toHaveCount(0);
  expect(await p.evaluate(() => Object.values((window as any).__leiri.inputs).map((x: any) => x.value))).toContain('3');
});

test('Kaksoisagentti: Arvaa paikka on kaikilla, vain vakoojan arvaus toimii ja äänestys alkaa, kun yli puolet haluaa', async ({ page: p }) => {
  await p.setViewportSize({ width: 1500, height: 950 });
  await p.goto('/kokeile?peli=vakooja&kierroksia=2&ruutu=360x640');
  await p.getByLabel(/Botit pelaavat/).uncheck();
  const tila = () => p.evaluate(() => { const c = (window as any).__leiri; const g = c.game; return { kind: String(g.phase?.view.kind), v: c.roster[g.modeState?.vakooja]?.name as string, paikka: g.modeState?.paikka?.nimi as string, nimet: Object.keys(g.players).map((u) => c.roster[u].name as string) }; });
  const asti = (kind: string) => expect.poll(async () => { const t = await tila(); if (t.kind !== kind) await p.evaluate(() => { const c = (window as any).__leiri; if (c.state.input) c.vastaaHeti(); void c.next(); }); return t.kind; }, { timeout: 20_000 }).toBe(kind);
  const tv = p.getByTestId('tv');
  const puhelin = p.getByTestId('puhelin');
  await asti('l-vakooja-ask');
  const { v, paikka, nimet } = await tila();
  const muut = nimet.filter((n) => n !== v);

  // muilla sama nappi avaa saman luettelon, mutta arvata ei voi
  await p.getByRole('tab', { name: muut[0] }).first().click();
  await puhelin.getByRole('button', { name: /^Arvaa paikka/ }).click();
  const luettelo = p.getByRole('dialog', { name: 'Arvaa paikka' });
  await expect(luettelo.getByText('Vain vakooja voi arvata.')).toBeVisible();
  await luettelo.getByRole('button', { name: paikka, exact: true }).click();
  await expect(p.getByRole('button', { name: 'Arvaa tämä' })).toHaveCount(0);
  await p.getByRole('dialog', { name: paikka }).click();
  await luettelo.getByRole('button', { name: 'Sulje' }).click();

  await p.getByRole('tab', { name: v }).first().click();
  await puhelin.getByRole('button', { name: /^Arvaa paikka/ }).click();
  await luettelo.getByRole('button', { name: paikka, exact: true }).click();
  await p.getByRole('button', { name: 'Arvaa tämä' }).click();
  // ensin sähke ja sitten sanoina, mitä tapahtui
  await expect(tv.getByTestId('sahke')).toBeVisible();
  await expect(tv.getByTestId('vakoojan-tulos')).toContainText(`Vakooja ${v} selvitti, missä olitte!`);
  await expect(tv.getByTestId('sahke')).toHaveCount(0);

  // kuudesta pelaajasta neljä riittää: kaksi viimeistä ei voi pitkittää peliä
  await p.evaluate(() => void (window as any).__leiri.next());
  await asti('l-vakooja-ask');
  for (const [i, n] of nimet.slice(0, 4).entries()) {
    await expect(tv.getByTestId('aanestykseen')).toContainText(`${i}/6 haluaa äänestää`);
    await p.getByRole('tab', { name: n }).first().click();
    await puhelin.getByRole('button', { name: 'Valmis äänestämään' }).click();
  }
  await expect.poll(async () => (await tila()).kind).toBe('l-vakooja-vote');
});
