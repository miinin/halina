import { expect, test, type Page } from '@playwright/test';
import { avaaHost, liity, PIENI, luokka } from './apu.ts';

/**
 * Oikean illan häiriöt kymmenellä puhelimella: puhelin sammuu kesken vaiheen ja herää, ainoan vastaajan puhelin nukkuu,
 * lapsi tulee mukaan kesken pelin ja joku lähtee kokonaan.
 */
const NIMET = ['Veera', 'Pekka', 'Ritva', 'Aino', 'Onni', 'Siiri', 'Mikko', 'Susanna', 'Juha', 'Laura'];
const LAPSET = ['Aino', 'Onni', 'Siiri'];

test('kymmenen puhelinta: nukkuva puhelin pääsee takaisin, eikä peli jää jumiin', async ({ browser }) => {
  test.setTimeout(150_000);
  const kuvat = process.env.KUVAT;
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  const sivut = new Map<string, Page>();
  // ensimmäisestä tulee vetäjä
  sivut.set('Veera', await liity(browser, errors, code, 'Veera', { koko: PIENI }));
  await Promise.all(NIMET.slice(1).map(async (n, i) => void sivut.set(n, await liity(browser, errors, code, n, { lapsi: LAPSET.includes(n), koko: i % 2 ? PIENI : undefined }))));
  await expect(host.getByText('Pelaajat (10)')).toBeVisible();

  const veera = sivut.get('Veera')!;
  await luokka(veera, 'Yhteistyö');
  await veera.getByRole('button', { name: /^Ykkösvihje/ }).click();
  await veera.getByRole('button', { name: 'Aloita: Ykkösvihje' }).click();
  const vaihe = () => host.evaluate(() => (window as any).__halinaHost.game?.phase?.view.kind as string | undefined);
  const eteen = (kind: string) => expect.poll(async () => {
    const nyt = await vaihe();
    if (nyt !== kind) await host.evaluate(() => (window as any).__halinaHost.next());
    return nyt;
  }, { intervals: [150], timeout: 20_000 }).toBe(kind);
  const yhteydessa = async (nimi: string) => Object.values((await tila()).roster as Record<string, { name: string; connected?: boolean }>).find((p) => p.name === nimi)?.connected !== false;
  const sammuta = async (nimi: string) => {
    const p = sivut.get(nimi)!;
    const cx = p.context();
    await p.close();
    await expect.poll(() => yhteydessa(nimi)).toBe(false);
    return async () => {
      const uusi = await cx.newPage();
      uusi.on('pageerror', (e) => errors.push(`${nimi}: ${e.message}`));
      await uusi.goto(`/play?code=${code}&devPlayer=${encodeURIComponent(nimi)}`);
      sivut.set(nimi, uusi);
      await expect.poll(() => yhteydessa(nimi)).toBe(true);
      return uusi;
    };
  };

  await eteen('l-samavihje-clue');
  const arvaaja = await host.evaluate(() => { const g = (window as any).__halinaHost.game; return g.players[g.phase.view.arvaaja].name as string; });
  const vihjaajat = NIMET.filter((n) => n !== arvaaja);
  const kirjoita = async (nimi: string, sana: string) => {
    const p = sivut.get(nimi)!;
    await p.locator('main input:not([type])').fill(sana);
    await p.getByRole('button', { name: 'Lähetä' }).click();
  };

  // kesken vaiheen sammunut ja herännyt puhelin pääsee vastaamaan
  const [unikeko, lahtija] = vihjaajat.filter((n) => n !== 'Veera');
  const heraa = await sammuta(unikeko);
  await heraa();
  // keksitty sana: tavallinen vihje voisi sisältää salaisen sanan (Unikeko – Uni), ja peli hylkäisi sen
  await kirjoita(unikeko, 'Zxq');
  if (kuvat) await host.screenshot({ path: `${kuvat}/hairiot-vihje.png` });

  // lapsi tulee mukaan kesken pelin ja joku lähtee: muiden vastattua peli jatkuu silti
  sivut.set('Eetu', await (async () => {
    const p = await (await browser.newContext({ viewport: PIENI, isMobile: true, hasTouch: true })).newPage();
    p.on('pageerror', (e) => errors.push(`Eetu: ${e.message}`));
    await p.goto(`/play?code=${code}&devPlayer=Eetu`);
    await p.getByLabel('Nimimerkki').fill('Eetu');
    await p.getByLabel(/Lapsi pelaa/).check();
    await p.getByRole('button', { name: 'Mukaan!' }).click();
    return p;
  })());
  await sammuta(lahtija);
  await Promise.all(vihjaajat.filter((n) => n !== unikeko && n !== lahtija).map((n) => kirjoita(n, `Zxq${n}`)));
  await expect.poll(vaihe, { timeout: 15_000 }).toBe('l-samavihje-guess');

  // ainoan vastaajan puhelin nukkuu: televisio kertoo sen, eikä vaihe lopu tyhjään
  const takaisin = await sammuta(arvaaja);
  await expect(host.getByTestId('nukkuvat')).toContainText(arvaaja);
  if (kuvat) await host.screenshot({ path: `${kuvat}/hairiot-nukkuu.png` });
  expect(await vaihe()).toBe('l-samavihje-guess');
  const p = await takaisin();
  await expect(host.getByTestId('nukkuvat')).toHaveCount(0);
  await expect(p.getByRole('button', { name: 'En tiedä' })).toBeEnabled();
  await p.getByRole('button', { name: 'En tiedä' }).click();
  await expect.poll(vaihe, { timeout: 15_000 }).toBe('l-samavihje-reveal');

  // kesken tullut lapsi on mukana seuraavassa sanassa
  await eteen('l-samavihje-clue');
  await expect(sivut.get('Eetu')!.getByText(/arvaa|Sinä arvaat!/).first()).toBeVisible();
  if (kuvat) await host.screenshot({ path: `${kuvat}/hairiot-11.png` });
  expect(errors).toEqual([]);
});
