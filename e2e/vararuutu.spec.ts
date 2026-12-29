import { expect, test, type Browser, type Page } from '@playwright/test';
import { avaaHost, liity } from './apu.ts';

/** Kone sammuu kesken pelin: peli jatkuu toisella koneella samasta kohdasta, kun vetäjä hyväksyy sen puhelimestaan. */

const tila = (p: Page) => p.evaluate(() => {
  const h = (window as any).__halinaHost;
  return { step: h?.state?.stepKey as string, paused: !!h?.state?.paused, peli: h?.game?.plan?.[0]?.mode as string | undefined, nahdyt: (h?.ilta?.nahdyt?.length ?? 0) as number };
});

async function uusiRuutu(browser: Browser, errors: string[], code: string) {
  const p = await (await browser.newContext({ viewport: { width: 1366, height: 768 } })).newPage();
  p.on('pageerror', (e) => errors.push(`uusi: ${e.message}`));
  await p.goto('/');
  await p.getByRole('link', { name: 'Jatka kesken olevaa peliä tällä ruudulla' }).click();
  await p.getByLabel('Huonekoodi').fill(code);
  await p.getByRole('button', { name: 'Pyydä lupa' }).click();
  return p;
}

async function peliKayntiin(browser: Browser, errors: string[]) {
  const iso = await avaaHost(browser, errors);
  const veera = await liity(browser, errors, iso.code, 'Veera');
  const pekka = await liity(browser, errors, iso.code, 'Pekka');
  await veera.getByRole('button', { name: /^Lähimmäs/ }).click({ timeout: 10_000 });
  await veera.getByRole('button', { name: 'Aloita: Lähimmäs' }).click({ timeout: 10_000 });
  await expect.poll(async () => (await tila(iso.host)).peli).toBe('lahin');
  // ohjeista ensimmäiseen kysymykseen; juuri vaihtunut ruutu ei ota painallusta heti vastaan
  const alku = (await tila(iso.host)).step;
  await expect(async () => {
    await veera.getByRole('navigation').getByRole('button', { name: 'Jatka', exact: true }).click({ timeout: 1000 });
    await expect.poll(async () => (await tila(iso.host)).step, { timeout: 1000 }).not.toBe(alku);
  }).toPass({ timeout: 15_000 });
  return { ...iso, veera, pekka };
}

test('kone sammuu ja peli jatkuu toisella koneella samasta kohdasta', async ({ browser }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  const { host, code, veera, pekka } = await peliKayntiin(browser, errors);
  const ennen = await tila(host);
  await host.context().close();

  // vetäjän puhelin neuvoo, mitä tehdä
  await expect(veera.getByText(/Iso näyttö ei ole yhteydessä/)).toBeVisible({ timeout: 15_000 });
  await veera.getByRole('button', { name: 'Vaihda ruutua' }).click();
  await expect(veera.getByRole('dialog', { name: 'Vaihda ruutua' }).getByText(code)).toBeVisible();
  await expect(pekka.getByRole('button', { name: 'Vaihda ruutua' })).toHaveCount(0);

  // ensimmäinen pyyntö hylätään, toinen hyväksytään
  const uusi = await uusiRuutu(browser, errors, code);
  const kysymys = veera.getByRole('dialog', { name: 'Vaihdetaanko ruutua?' });
  await expect(kysymys).toContainText((await uusi.getByTestId('siirto-numero').textContent())!);
  await expect(pekka.getByRole('dialog')).toHaveCount(0);
  await kysymys.getByRole('button', { name: 'Ei vaihdeta' }).click();
  await expect(uusi.getByText('Vaihtoa ei hyväksytty.')).toBeVisible();
  await uusi.getByRole('button', { name: 'Pyydä lupa' }).click();
  await expect(kysymys).toContainText((await uusi.getByTestId('siirto-numero').textContent())!);
  await kysymys.getByRole('button', { name: 'Kyllä, vaihda ruutua' }).click();

  // sama vaihe odottaa tauolla ja puhelimet ovat mukana
  await expect.poll(async () => (await tila(uusi)).step).toBe(ennen.step);
  const nyt = await tila(uusi);
  expect(nyt).toEqual({ ...ennen, paused: true });
  expect(nyt.nahdyt).toBeGreaterThan(0);
  await expect(veera.getByText(/Iso näyttö ei ole yhteydessä/)).toHaveCount(0);
  await expect(veera.getByRole('dialog')).toHaveCount(0);

  // vetäjä ohjaa peliä uudella koneella
  await veera.getByRole('button', { name: /^Jatka/ }).first().click();
  await expect.poll(async () => (await tila(uusi)).paused).toBe(false);

  // uuden koneen sivun päivitys palaa samaan huoneeseen ilman uutta lupaa
  uusi.on('dialog', (d) => void d.accept());
  await uusi.reload();
  await uusi.getByRole('button', { name: `Jatka huonetta ${code}` }).click();
  await expect.poll(async () => (await tila(uusi)).peli).toBe('lahin');
  expect(errors).toEqual([]);
});

test('auki oleva vanha ruutu luovuttaa pelin ja voi pyytää sen takaisin', async ({ browser }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  const { host, code, veera } = await peliKayntiin(browser, errors);
  // ohje löytyy asetuksista, vaikka iso näyttö on auki
  await veera.getByRole('button', { name: 'Pelaajat ja asetukset' }).click();
  await veera.getByRole('button', { name: 'Asetukset', exact: true }).click();
  await veera.getByRole('button', { name: /^Vaihda ruutua/ }).click();
  await expect(veera.getByRole('dialog', { name: 'Vaihda ruutua' }).getByText(code)).toBeVisible();
  const uusi = await uusiRuutu(browser, errors, code);
  await veera.getByRole('dialog', { name: 'Vaihdetaanko ruutua?' }).getByRole('button', { name: 'Kyllä, vaihda ruutua' }).click();
  await expect(host.getByRole('heading', { name: 'Peli jatkuu toisella ruudulla' })).toBeVisible();
  await expect.poll(async () => (await tila(uusi)).peli).toBe('lahin');

  await host.getByRole('button', { name: 'Tuo peli takaisin tälle ruudulle' }).click();
  await expect(host.getByLabel('Huonekoodi')).toHaveValue(code);
  await host.getByRole('button', { name: 'Pyydä lupa' }).click();
  await veera.getByRole('dialog', { name: 'Vaihdetaanko ruutua?' }).getByRole('button', { name: 'Kyllä, vaihda ruutua' }).click();
  await expect(uusi.getByRole('heading', { name: 'Peli jatkuu toisella ruudulla' })).toBeVisible();
  await expect.poll(async () => (await tila(host)).peli).toBe('lahin');

  // luovuttaneen ruudun sulkeminen ei näytä puhelimissa yhteyskatkolta
  await uusi.context().close();
  await veera.waitForTimeout(1500);
  await expect(veera.getByText(/Iso näyttö ei ole yhteydessä/)).toHaveCount(0);
  expect(errors).toEqual([]);
});
