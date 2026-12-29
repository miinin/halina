import { expect, test, type Page } from '@playwright/test';
import { avaaHost, liity, PIENI, PUHELIN, luokka, ruudunYli } from './apu.ts';

/** Ohittaa vaiheet lopputuloksiin asti. */
async function loppuun(host: Page) {
  await expect.poll(async () => host.evaluate(async () => {
    const h = (window as any).__halinaHost;
    if (h.state?.stage !== 'podium') await h.next();
    return h.state?.stage as string;
  }), { intervals: [80], timeout: 30_000 }).toBe('podium');
}

test('lopputuloksista suoraan seuraavaan peliin ja paluu yhdellä napautuksella', async ({ browser }) => {
  test.setTimeout(120_000);
  const kuvat = process.env.KUVAT;
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  const veera = await liity(browser, errors, code, 'Veera', { koko: PIENI });
  // yhtä aikaa liittyneet saavat silti eri värit
  const [aino] = await Promise.all([liity(browser, errors, code, 'Aino', { lapsi: true }), liity(browser, errors, code, 'Pekka'), liity(browser, errors, code, 'Ritva')]);
  await expect.poll(async () => new Set(Object.values((await tila()).roster).map((r) => r.avatar)).size).toBe(4);

  await luokka(veera, 'Yksilöpelit');
  await veera.getByRole('button', { name: /^Kaksoisagentti/ }).click();
  await veera.getByRole('button', { name: 'Aloita: Kaksoisagentti' }).click();
  await expect.poll(async () => (await tila()).stage).not.toBe('lobby');
  await loppuun(host);

  // kolme ehdotusta, eikä äsken pelattua
  const ehdotukset = veera.getByRole('region', { name: 'Mitä pelataan seuraavaksi?' });
  await expect(ehdotukset.getByRole('button')).toHaveCount(3);
  await expect(ehdotukset.getByText('Kaksoisagentti')).toHaveCount(0);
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
  // Kaikki pelit vie valintaan ja tiimipelin jälkeen ehdotetaan tiimipelejä: tiimit pysyvät samoina
  await loppuun(host);
  await veera.getByRole('button', { name: 'Kaikki pelit' }).click();
  await luokka(veera, 'Joukkue vs. Joukkue');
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

  // iso näyttö päivitetään kesken pelin: peli jatkuu ja Sama uudestaan toimii sen jälkeenkin
  const kesken = (await tila()).mode;
  await host.reload();
  await host.getByRole('button', { name: `Jatka huonetta ${code}` }).click();
  await expect.poll(async () => (await tila().catch(() => null))?.mode).toBe(kesken);
  await loppuun(host);
  await veera.getByRole('button', { name: 'Sama uudestaan' }).click();
  await expect.poll(async () => (await tila()).stage).not.toBe('podium');
  expect((await tila()).mode).toBe(kesken);

  // hahmon (tai pelkän värin, jos kuvia ei ole) voi vaihtaa vapaaseen, ei toisen omaan
  await aino.getByRole('button', { name: 'Muuta tietoja: Aino' }).click();
  await expect(aino.getByTestId('hahmot').getByRole('button', { disabled: true })).toHaveCount(3);
  // ikkuna mahtuu ruudulle kokonaan, vaikka vaihe olisi juuri vaihtunut
  const tallenna = (await aino.getByRole('button', { name: 'Tallenna' }).boundingBox())!;
  expect(tallenna.x + tallenna.width).toBeLessThanOrEqual(390 - 16);
  expect(tallenna.y + tallenna.height).toBeLessThanOrEqual(844);
  if (kuvat) await aino.screenshot({ path: `${kuvat}/omat-tiedot.png` });
  const vapaa = aino.getByTestId('hahmot').getByRole('button', { disabled: false, pressed: false }).first();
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

test('palkintojenjako: sija näkyy puhelimessa ja vetäjä voi ohittaa', async ({ browser }) => {
  test.setTimeout(90_000);
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  const veera = await liity(browser, errors, code, 'Veera', { koko: PIENI });
  const [aino] = await Promise.all([liity(browser, errors, code, 'Aino', { lapsi: true, koko: PIENI }), liity(browser, errors, code, 'Pekka'), liity(browser, errors, code, 'Ritva'), liity(browser, errors, code, 'Olli')]);
  await veera.getByRole('button', { name: /^Harakka/ }).click();
  await veera.getByRole('button', { name: /^Aloita/ }).click();
  const juhlaan = async () => {
    await expect.poll(async () => host.evaluate(async () => {
      const h = (window as any).__halinaHost;
      const g = h.game;
      if (!g || g.stage === 'palkinnot' || g.stage === 'podium') return g?.stage;
      // lapset kolmansiksi
      if (g.stage === 'round') g.teams.forEach((x: any, i: number) => (g.teamScores[x.id] = x.level === 'kids' ? 100 : 500 + i * 200));
      await h.next();
      return h.game.stage as string;
    }), { intervals: [80], timeout: 30_000 }).toBe('palkinnot');
  };
  await juhlaan();
  await expect(host.getByTestId('palkinnot')).toBeVisible();
  await expect(aino.getByRole('heading', { name: '3. sija' })).toBeVisible();
  expect(await ruudunYli(aino)).toBe(0);
  await veera.getByRole('button', { name: 'Ohita palkintojenjako' }).click();
  await expect.poll(async () => (await tila()).stage).toBe('podium');
  await expect(host.getByTestId('palkinnot')).toHaveCount(0);
  await expect(veera.getByRole('region', { name: 'Mitä pelataan seuraavaksi?' })).toBeVisible();

  // televisiosta välilyönnillä
  await veera.getByRole('button', { name: 'Sama uudestaan' }).click();
  await expect.poll(async () => (await tila()).stage).toBe('intro');
  await juhlaan();
  await host.waitForTimeout(700);
  await host.keyboard.press('Space');
  await expect.poll(async () => (await tila()).stage, { timeout: 2500 }).toBe('podium');
  expect(errors).toEqual([]);
});

test('puhelin hakee vain tarvitsemansa kuvat ja loput voi ladata valmiiksi', async ({ browser }) => {
  const errors: string[] = [];
  const { host, code } = await avaaHost(browser, errors);
  const haut: string[] = [];
  const cx = await browser.newContext({ viewport: PUHELIN, isMobile: true, hasTouch: true });
  cx.on('request', (r) => haut.push(new URL(r.url()).pathname));
  const p = await cx.newPage();
  await p.goto(`/play?code=${code}&devPlayer=Veera`);
  await p.getByLabel('Nimimerkki').fill('Veera');
  await p.getByRole('button', { name: 'Mukaan!' }).click();
  await p.getByText('Olet vetäjä').waitFor();
  await host.evaluate(() => (window as any).__halinaHost.pelaa([{ mode: 'mittari', count: 1 }]));
  // valikon ja pelin siluetit tulevat yksitellen, ei koko varastoa eikä karttoja
  await expect.poll(() => haut.filter((x) => /\/ikonit-\w+\/[\w-]+\.txt$/.test(x)).length).toBeGreaterThan(0);
  expect(haut.filter((x) => /leiri\/ikonit\.json|maps\.json|assets\/lahikuvat\/.*webp$/.test(x))).toEqual([]);
  await p.getByRole('button', { name: 'Ohje' }).click();
  await p.getByRole('button', { name: /^Lataa kuvat valmiiksi/ }).click();
  await expect(p.getByText('Kuvat ovat valmiina tässä puhelimessa.')).toBeVisible({ timeout: 30_000 });
  // uusi käynti muistaa latauksen
  await p.reload();
  await p.getByRole('button', { name: 'Ohje' }).click();
  await expect(p.getByText('Kuvat ovat valmiina tässä puhelimessa.')).toBeVisible();
  expect(errors).toEqual([]);
});
