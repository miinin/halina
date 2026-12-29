import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { expect, test, type Page } from '@playwright/test';
import { avaaHost, liity } from './apu.ts';

/** Saavutettavuus: automaattinen tarkistus (axe) tärkeimmistä näkymistä sekä ikkunoiden käyttö pelkällä näppäimistöllä. */
const AXE = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

async function tarkista(p: Page, nakyma: string) {
  // sisääntulot ehtivät loppuun, jotta kontrasti mitataan valmiista ruudusta
  await p.waitForTimeout(600);
  if (!(await p.evaluate(() => 'axe' in window))) await p.evaluate(AXE);
  const viat = await p.evaluate(async () => {
    const r = await (window as any).axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] });
    return (r.violations as { id: string; nodes: { html: string; failureSummary: string }[] }[]).flatMap((v) => v.nodes.map((n) => `${v.id}: ${n.html.slice(0, 140)} ${n.failureSummary.slice(0, 160)}`));
  });
  expect.soft(viat, nakyma).toEqual([]);
}
const kohdistus = (p: Page) => p.evaluate(() => {
  const e = document.activeElement as HTMLElement | null;
  return { ikkunassa: !!e?.closest('[role=dialog]'), nimi: e?.getAttribute('aria-label') ?? e?.textContent?.trim() ?? '' };
});

test('sivut, aula ja ikkunat', async ({ browser }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  const p = await (await browser.newContext()).newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto('/');
  await expect(p).toHaveTitle('Mansikkaniemi');
  await tarkista(p, 'etusivu');
  // nappi kertoo, mitä puuttuu, eikä ole mykkänä harmaana
  await p.getByRole('button', { name: 'Liity peliin' }).click();
  await expect(p.getByRole('alert')).toContainText('huonekoodi');
  await expect(p.getByLabel('Huonekoodi')).toBeFocused();
  await p.goto('/tietosuoja');
  await expect(p).toHaveTitle('Tietosuoja | Mansikkaniemi');
  await tarkista(p, 'tietosuoja');
  await p.goto('/kokeile');
  await p.locator('[data-peli]').first().waitFor();
  await tarkista(p, 'kokeile');

  const { host, code } = await avaaHost(browser, errors);
  await tarkista(host, 'tyhjä aula');
  const anni = await liity(browser, errors, code, 'Anni');
  const eetu = await liity(browser, errors, code, 'Eetu', { lapsi: true });
  await expect(eetu.getByRole('heading', { name: 'Muut mukana (1)' })).toBeVisible();
  await host.locator('[data-kortti=mittari] button').first().click();
  await tarkista(host, 'aula, peli valittu');
  await tarkista(anni, 'vetäjän aula');
  await tarkista(eetu, 'pelaajan aula');

  // ikkuna: kohdistus siirtyy sisään, pysyy sisällä ja palaa avanneeseen nappiin
  await host.getByTestId('asetukset').focus();
  await host.keyboard.press('Enter');
  await expect(host.getByRole('dialog')).toBeVisible();
  for (let i = 0; i < 25; i++) {
    expect((await kohdistus(host)).ikkunassa, `sarkain ${i}`).toBe(true);
    await host.keyboard.press(i % 7 === 6 ? 'Shift+Tab' : 'Tab');
  }
  await tarkista(host, 'asetukset');
  await host.keyboard.press('Escape');
  await expect(host.getByRole('dialog')).toHaveCount(0);
  expect((await kohdistus(host)).nimi).toBe('Asetukset');

  await eetu.getByRole('button', { name: 'Muuta tietoja: Eetu' }).click();
  expect((await kohdistus(eetu)).ikkunassa).toBe(true);
  await tarkista(eetu, 'omat tiedot');
  await eetu.keyboard.press('Escape');
  await expect(eetu.getByRole('dialog')).toHaveCount(0);
  await anni.getByRole('button', { name: '2 Pelaajat' }).click();
  await tarkista(anni, 'vetäjän pelaajalista');
  expect(errors).toEqual([]);
});

for (const peli of ['mittari', 'peitesanat', 'vakooja', 'kartta', 'verivisa']) {
  test(`peli: ${peli}`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 1500, height: 950 });
    await page.goto(`/kokeile?peli=${peli}&kierroksia=1`);
    await page.getByTestId('tv').waitFor();
    const nahty = new Set<string>();
    for (let i = 0; i < 60; i++) {
      const s = await page.evaluate(() => {
        const c = (window as any).__leiri;
        return { vaihe: `${c.game.stage}/${c.game.phase.view.kind}`, syote: !!c.state.input, loppu: c.game.stage === 'podium' };
      });
      if (!nahty.has(s.vaihe)) {
        nahty.add(s.vaihe);
        // paljastuksen animaatiot kestävät enintään pari sekuntia
        await page.waitForTimeout(s.syote ? 300 : 1700);
        await tarkista(page, `${peli} ${s.vaihe}`);
      }
      if (s.loppu) break;
      await page.evaluate((syote) => {
        const c = (window as any).__leiri;
        if (syote) c.vastaaHeti();
        else void c.next();
      }, s.syote);
      await page.waitForTimeout(s.syote ? 850 : 150);
    }
    expect([...nahty]).toContain('podium/podium');
  });
}
