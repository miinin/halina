import { expect, test, type Page } from '@playwright/test';
import { aloita, avaaHost, liity, PIENI, luokka, ruudunYli } from './apu.ts';

/** Ensimmäisenä liittynyt ohjaa aulaa ja peliä puhelimestaan; iso näyttö vain näyttää. */
/** Näkyykö nappi kokonaan ilman vieritystä. */
async function ruudulla(p: Page, nimi: RegExp) {
  const b = (await p.getByRole('button', { name: nimi }).boundingBox())!;
  const h = p.viewportSize()!.height;
  expect(b.y).toBeGreaterThanOrEqual(0);
  expect(b.y + b.height).toBeLessThanOrEqual(h);
}

test('yksinpeli alkaa pelkillä nimillä ja nimen voi korjata', async ({ browser }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  const veera = await liity(browser, errors, code, 'Veera', { koko: PIENI });
  const aino = await liity(browser, errors, code, 'Ano', { lapsi: true });
  const pekka = await liity(browser, errors, code, 'Pekka');
  await expect(host.getByText('Pelaajat (3)')).toBeVisible();

  // aloitusnappi näkyy pienessäkin puhelimessa sivun ylä- ja alalaidassa
  await expect(veera.getByRole('button', { name: 'Valitse peli' })).toBeDisabled();
  await ruudulla(veera, /^Valitse peli$/);
  // Täyden kympin aiheiden osuudet säädetään vetäjän puhelimesta ja ne näkyvät televisiossa
  await luokka(veera, 'Visailu');
  await veera.getByRole('button', { name: /^Täysi kymppi/ }).click({ timeout: 10_000 });
  await veera.getByTestId('kysymykset').click();
  const aiheet = veera.getByRole('dialog', { name: 'Täyden kympin kysymykset' });
  await aiheet.getByRole('slider', { name: 'Jalkapallo' }).fill('0');
  await aiheet.getByRole('button', { name: 'Haastavat' }).click();
  await ruudulla(veera, /^Valmis$/);
  await aiheet.getByRole('button', { name: 'Valmis' }).click();
  await expect(host.getByTestId('kysymykset')).toHaveText('Kysymykset: 6 aihetta, 4 tasoa');
  await expect(veera.getByTestId('kysymykset')).toHaveText('Kysymykset: 6 aihetta, 4 tasoa');
  await luokka(veera, 'Bluffi ja päättely');
  // ihmissusi tarvitsee kuusi pelaajaa: kortti on himmeä ja kertoo, montako puuttuu
  const susi = veera.locator('[data-kortti=ihmissusi]');
  await expect(susi).toHaveAttribute('data-himmea', 'true');
  await expect(susi).toContainText('Tarvitaan 6 pelaajaa, nyt 3');
  await veera.getByRole('button', { name: /^Kaksoisagentti/ }).click({ timeout: 10_000 });
  await expect(veera.getByRole('button', { name: 'Aloita: Kaksoisagentti' })).toBeEnabled();
  await ruudulla(veera, /^Aloita/);
  await veera.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await ruudulla(veera, /^Aloita/);

  // tiimeistä ei puhuta missään
  for (const p of [aino, pekka]) await expect(p.getByText(/tiimi|leiri/i).filter({ visible: true })).toHaveCount(0);
  await expect(host.getByLabel(/^Tiimi:/)).toHaveCount(0);

  // vetäjä valitsee Vakoojan paikat puhelimestaan ja valinta näkyy televisiossa
  await veera.evaluate(() => scrollTo(0, 0));
  await veera.getByRole('button', { name: /^Vakoojan paikat/ }).click();
  const paikat = veera.getByRole('dialog', { name: 'Vakoojan paikat' });
  await paikat.getByRole('button', { name: 'Paikalliset pois' }).click();
  await paikat.getByRole('button', { name: /^Eläintarha/ }).click();
  await paikat.getByRole('button', { name: 'Valmis' }).click();
  await expect(host.getByRole('button', { name: /^Vakoojan paikat.*28\/34/ })).toBeVisible();

  // esittely televisioon puhelimesta
  await veera.getByRole('button', { name: 'Katso esittely televisiosta' }).click();
  await expect(host.getByTestId('esittelyruutu')).toBeVisible();
  await veera.getByRole('button', { name: 'Seuraava kohta' }).click();
  await expect(host.getByText('Muut näkevät puhelimestaan kuvan')).toBeVisible();
  await veera.getByRole('button', { name: 'Sulje esittely' }).click();
  await expect(host.getByTestId('esittelyruutu')).toHaveCount(0);
  await expect(pekka.getByText('Kaksoisagentti', { exact: true })).toBeVisible();

  // oman nimen vaihto ja vetäjä korjaa toisen nimen
  await aino.getByRole('button', { name: 'Muuta tietoja: Ano' }).click();
  await aino.getByLabel('Nimimerkki').fill('Aino');
  await aino.getByRole('button', { name: 'Tallenna' }).click();
  await expect(host.getByText('Aino', { exact: true })).toBeVisible();
  await veera.getByRole('button', { name: '3 Pelaajat' }).click();
  await veera.getByRole('button', { name: 'Muokkaa: Pekka' }).click();
  await veera.getByLabel('Nimimerkki').fill('Pekka-setä');
  await veera.getByRole('button', { name: 'Tallenna' }).click();
  await veera.getByRole('button', { name: 'Sulje', exact: true }).click();
  await expect(host.getByText('Pekka-setä', { exact: true })).toBeVisible();
  // sivun päivitys ei palauta vanhaa nimeä
  await pekka.reload();
  await expect(pekka.getByRole('button', { name: 'Muuta tietoja: Pekka-setä' })).toBeVisible();
  await expect(host.getByText('Pekka-setä', { exact: true })).toBeVisible();

  // esittelystä pääsee suoraan pelaamaan: aulassa vetäjän puhelimesta ja pelin alkuruudussa televisiosta
  await veera.getByRole('button', { name: 'Katso esittely televisiosta' }).click();
  await expect(host.getByTestId('esittely-pelaa')).toBeEnabled();
  await veera.getByRole('button', { name: 'Pelaa', exact: true }).click();
  await expect.poll(async () => (await tila()).mode).toBe('vakooja');
  await expect(host.getByTestId('esittelyruutu')).toHaveCount(0);
  await expect(veera.getByRole('button', { name: 'Sulje esittely' })).toHaveCount(0);
  await host.getByTestId('esittely').click();
  await expect(host.getByTestId('esittely-pelaa')).toBeEnabled();
  await veera.getByRole('button', { name: 'Pelaa', exact: true }).click();
  await expect(host.getByTestId('esittelyruutu')).toHaveCount(0);
  await expect.poll(() => host.evaluate(() => (window as any).__halinaHost.game.stage)).not.toBe('intro');
  // pois jätetyt eivät tule peliin ja kierrokselle arvotaan 20 paikkaa
  const pois = await host.evaluate(() => (window as any).__halinaHost.game.paikatPois as string[]);
  expect(pois).toHaveLength(6);
  const ruudukko = () => host.evaluate(() => (((window as any).__halinaHost.game.phase?.view.paikat ?? []) as { id: string }[]).map((p) => p.id));
  await expect.poll(async () => { if (!(await ruudukko()).length) await host.evaluate(() => (window as any).__halinaHost.next()); return (await ruudukko()).length; }).toBe(20);
  expect((await ruudukko()).filter((id) => pois.includes(id))).toEqual([]);
  const roster = Object.values((await tila()).roster);
  expect(roster.map((r) => [r.name, !!r.lapsi, r.team ?? null]).sort()).toEqual([['Aino', true, null], ['Pekka-setä', false, null], ['Veera', false, null]]);
  // nimen voi vaihtaa myös kesken pelin, helpotuksia ei
  await aino.getByRole('button', { name: 'Muuta tietoja: Aino' }).click();
  await expect(aino.getByLabel(/Lapsi pelaa/)).toBeDisabled();
  await aino.getByLabel('Nimimerkki').fill('Aino K');
  await aino.getByRole('button', { name: 'Tallenna' }).click();
  await expect.poll(async () => Object.values((await tila()).roster).some((r) => r.name === 'Aino K')).toBe(true);
  expect(errors).toEqual([]);
});

test('vetäjä ohjaa aulaa ja peliä puhelimesta ja peli jakaa tiimit', async ({ browser }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  const leirit = async () => Object.fromEntries(Object.values((await tila()).roster).map((r) => [r.name, r.team]));

  const veera = await liity(browser, errors, code, 'Veera');
  await expect(veera.getByText('Olet vetäjä')).toBeVisible();
  const pekka = await liity(browser, errors, code, 'Pekka');
  const aino = await liity(browser, errors, code, 'Aino', { lapsi: true });
  await expect(pekka.getByText('Veera on vetäjä ja aloittaa pelin.', { exact: true })).toBeVisible();
  await expect(host.getByText(/Veera on vetäjä ja ohjaa peliä puhelimestaan/)).toBeVisible();

  // yksi peli ja sen kierrosmäärä
  await luokka(veera, 'Hauskanpito');
  await veera.getByRole('button', { name: /^Saunamittari/ }).click({ timeout: 10_000 });
  // valittu peli aukeaa suurennettuna listaan
  await expect(veera.locator('[data-valittu=mittari]')).toBeVisible();
  await veera.getByRole('button', { name: 'Enemmän kierroksia' }).click({ timeout: 10_000 });
  await expect(veera.locator('output')).toHaveText('7');
  await expect(host.locator('[data-valittu=mittari]')).toBeVisible();

  // leirit syntyvät itsestään: lapsi omaansa, aikuiset muihin
  await expect(veera.getByText('2 tiimiä valmiina')).toBeVisible();
  await expect(veera.getByRole('button', { name: 'Aloita: Saunamittari' })).toBeEnabled();
  expect((await leirit()).Veera).toBe((await leirit()).Pekka);
  expect((await leirit()).Aino).not.toBe((await leirit()).Veera);

  // vetäjä siirtää Pekan omaan leiriinsä ja siirto pysyy
  await veera.getByRole('button', { name: /2 tiimiä valmiina/ }).click();
  await veera.getByLabel('Tiimi: Pekka').selectOption('valkoinen');
  await expect.poll(async () => (await leirit()).Pekka).toBe('valkoinen');
  // vanhan leirin kortti häipyy ja jäljelle jää yksi
  await expect(host.getByLabel('Tiimi: Pekka')).toHaveCount(1);
  await expect(host.getByLabel('Tiimi: Pekka')).toHaveValue('valkoinen');
  await veera.waitForTimeout(500);
  expect((await leirit()).Pekka).toBe('valkoinen');
  await veera.getByRole('button', { name: 'Sulje', exact: true }).click();
  // oman tiimin voi vaihtaa myös omasta puhelimesta
  await pekka.getByRole('button', { name: 'Vaihda tiimiä' }).click();
  await pekka.getByRole('button', { name: /^Uusi tiimi/ }).first().click();
  await expect.poll(async () => (await leirit()).Pekka).not.toBe('valkoinen');
  // myöhässä tullut lapsi menee lasten tiimiin
  const eetu = await liity(browser, errors, code, 'Eetu', { lapsi: true });
  await expect.poll(async () => (await leirit()).Eetu).toBe((await leirit()).Aino);
  // leiri nimeää itsensä
  await pekka.getByLabel('Tiimin nimi').fill('Porot');
  await pekka.getByLabel('Tiimin nimi').press('Enter');
  await expect(host.locator('span', { hasText: /^Porot$/ })).toBeVisible();
  await expect(eetu.getByText('Tiimissä myös: Aino', { exact: true })).toBeVisible();

  // peli ja ääneen lukeminen vaihtuvat isolla näytöllä
  await luokka(veera, 'Visailu');
  await veera.getByRole('button', { name: /^Suurennuslasi/ }).click({ timeout: 10_000 });
  await expect(host.locator('[data-valittu=suurennus]')).toBeVisible();
  await veera.getByRole('button', { name: 'Asetukset' }).click();
  await veera.getByText('Lue kysymykset ja tehtävät ääneen').click({ timeout: 10_000 });
  await expect(veera.getByLabel(/^Lue kysymykset/)).not.toBeChecked();
  await host.getByTestId('asetukset').click();
  await expect(host.getByTestId('puhe')).not.toBeChecked();
  await host.getByRole('button', { name: 'Valmis' }).click();
  await veera.getByRole('button', { name: 'Sulje', exact: true }).click();

  // aloitus ja eteneminen puhelimesta
  await aloita(veera, 'Aloita: Suurennuslasi');
  await expect.poll(async () => (await tila()).stage).toBe('intro');
  const ennen = (await tila()).step;
  const jatka = veera.getByRole('navigation').getByRole('button', { name: 'Jatka', exact: true });
  await expect(jatka).toBeEnabled();
  // tauko pysäyttää automaattisen jatkon, eikä peli etene, vaikka aika olisi täynnä
  const siirtyma = () => host.evaluate(() => { const s = (window as any).__halinaHost.state; return { paused: s.paused as boolean, jatkuu: s.jatkuu as number, itsestaan: s.itsestaan as boolean }; });
  const aikaTayteen = () => host.evaluate(() => { const h = (window as any).__halinaHost; h.state = { ...h.state, jatkuu: h.now() - 1 }; });
  expect((await siirtyma()).jatkuu).toBeGreaterThan(0);
  await veera.getByRole('button', { name: 'Tauko' }).click();
  await expect.poll(async () => (await siirtyma()).paused).toBe(true);
  await aikaTayteen();
  await veera.waitForTimeout(900);
  expect((await tila()).step).toBe(ennen);
  await veera.getByRole('button', { name: 'Lopeta tauko' }).click();
  await expect.poll(async () => (await siirtyma()).paused).toBe(false);
  await veera.screenshot({ path: test.info().outputPath('jatko.png') });
  await jatka.click();
  await expect.poll(async () => (await tila()).step).not.toBe(ennen);
  expect((await siirtyma()).itsestaan).toBe(false);
  // seuraavaan tulokseen ja sieltä peli jatkuu itse. Juuri vaihtunutta ruutua ei voi ohittaa vahingossa.
  await expect.poll(async () => { if (!(await siirtyma()).jatkuu) await host.evaluate(() => (window as any).__halinaHost.next()); return (await siirtyma()).jatkuu; }).toBeGreaterThan(0);
  const tulos = (await tila()).step;
  await expect.poll(async () => { if ((await tila()).step === tulos) await aikaTayteen(); return (await tila()).step; }).not.toBe(tulos);
  expect((await siirtyma()).itsestaan).toBe(true);
  // muilla ei ole ohjauspalkkia
  await expect(pekka.getByRole('navigation')).toHaveCount(0);

  // lopetus varmistetaan toisella painalluksella
  await veera.getByRole('button', { name: 'Lopeta' }).click();
  // varmistus mahtuu nappeihinsa ja ruudulle
  expect(await veera.getByRole('navigation').evaluate((n) => [...n.querySelectorAll('button')].every((b) => b.scrollWidth <= b.clientWidth && b.getBoundingClientRect().right <= innerWidth))).toBe(true);
  await veera.screenshot({ path: test.info().outputPath('lopetus.png') });
  await veera.getByRole('button', { name: 'Lopeta peli' }).click();
  await expect.poll(async () => (await tila()).stage).toBe('lobby');

  // tehtävän voi antaa toiselle puhelimesta ja iso näyttö voi ottaa sen takaisin
  await veera.getByRole('button', { name: '4 Pelaajat' }).click();
  await veera.getByRole('button', { name: 'Muokkaa: Pekka' }).click();
  await veera.getByRole('button', { name: 'Tee vetäjäksi' }).click();
  await expect(pekka.getByText('Olet vetäjä')).toBeVisible();
  await host.getByRole('button', { name: 'Tee Veera vetäjäksi' }).click();
  await expect(veera.getByText('Olet vetäjä')).toBeVisible();
  await expect(pekka.getByText('Veera on vetäjä ja aloittaa pelin.', { exact: true })).toBeVisible();

  expect(errors).toEqual([]);
});

test('vetäjä hallitsee pelaajia kesken pelin: nimi, tiimi, poisto ja paluu', async ({ browser }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  const leirit = async () => Object.fromEntries(Object.values((await tila()).roster).map((r) => [r.name, r.team]));
  const veera = await liity(browser, errors, code, 'Veera', { koko: PIENI });
  const pekka = await liity(browser, errors, code, 'Pekka');
  await liity(browser, errors, code, 'Aino', { lapsi: true });
  const eetu = await liity(browser, errors, code, 'Eetu', { lapsi: true });
  await luokka(veera, 'Hauskanpito');
  await veera.getByRole('button', { name: /^Saunamittari/ }).click({ timeout: 10_000 });
  await aloita(veera, 'Aloita: Saunamittari');
  await expect.poll(async () => (await tila()).stage).toBe('intro');

  const nimet = async () => Object.values((await tila()).roster).map((r) => r.name).sort();
  await veera.getByRole('button', { name: 'Pelaajat ja asetukset' }).click();
  await veera.getByRole('button', { name: 'Muokkaa: Eetu' }).click();
  await veera.getByLabel('Nimimerkki').fill('Eetu K');
  await veera.getByRole('button', { name: 'Tallenna' }).click();
  await expect(eetu.getByText('Eetu K')).toBeVisible();
  const veeranTiimi = (await leirit()).Veera;
  expect((await leirit())['Eetu K']).not.toBe(veeranTiimi);
  await veera.getByRole('button', { name: 'Muokkaa: Eetu K' }).click();
  await veera.getByRole('dialog', { name: 'Muokkaa: Eetu K' }).getByLabel('Tiimi: Eetu K').selectOption(veeranTiimi);
  await veera.getByRole('button', { name: 'Tallenna' }).click();
  await expect.poll(async () => (await leirit())['Eetu K']).toBe(veeranTiimi);
  // tiimin ainoa pelaaja jää tiimiinsä
  await expect(veera.getByLabel('Tiimi: Aino')).toBeDisabled();
  await veera.screenshot({ path: test.info().outputPath('hallinta.png') });
  await veera.getByRole('button', { name: 'Muokkaa: Eetu K' }).click();
  await veera.screenshot({ path: test.info().outputPath('pelaaja.png') });
  await veera.getByRole('button', { name: 'Poista pelistä' }).click();
  await veera.getByRole('button', { name: 'Poistetaanko? Paina uudelleen' }).click();
  await expect(eetu.getByText('Sinut on poistettu pelistä.')).toBeVisible();
  expect(await nimet()).toEqual(['Aino', 'Pekka', 'Veera']);
  // poistettu ei pääse takaisin ilman lupaa, luvan jälkeen pääsee
  await eetu.getByRole('button', { name: 'Liity peliin' }).click();
  await eetu.getByRole('button', { name: /^Mukaan!|^Jatka nimellä/ }).click();
  await expect(eetu.getByText('Sinut on poistettu tästä huoneesta.')).toBeVisible();
  await veera.getByRole('button', { name: 'Eetu K: Päästä takaisin' }).click();
  await expect(veera.getByText('Poistetut pelaajat')).toHaveCount(0);
  await eetu.getByRole('button', { name: /^Mukaan!|^Jatka nimellä/ }).click();
  await expect.poll(nimet).toEqual(['Aino', 'Eetu K', 'Pekka', 'Veera']);
  await veera.getByRole('button', { name: 'Sulje' }).click();
  // peli jatkuu loppuun muuttuneella porukalla
  await expect(pekka.getByRole('navigation')).toHaveCount(0);
  await host.evaluate(async () => { const h = (window as any).__halinaHost; for (let i = 0; i < 80 && h.game.stage !== 'podium'; i++) await h.next(); });
  await expect.poll(async () => (await tila()).stage).toBe('podium');
  expect(errors).toEqual([]);
});

test('vetäjä hoputtaa viimeistä vastaajaa ja pelattu peli merkitään valikkoon', async ({ browser }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  const { host, code, tila } = await avaaHost(browser, errors);
  const veera = await liity(browser, errors, code, 'Veera', { koko: PIENI });
  const muut = await Promise.all(['Pekka', 'Aino', 'Olli'].map((n) => liity(browser, errors, code, n, { koko: PIENI })));
  await expect(host.getByTestId('pelattu')).toHaveCount(0);
  await veera.locator('[data-kortti=eniten] button').first().click();
  await aloita(veera);
  await expect.poll(async () => (await tila()).stage).toBe('intro');
  await expect.poll(() => host.evaluate(() => {
    const h = (window as any).__halinaHost;
    if (h.game.phase?.view.kind === 'intro') void h.next();
    return h.game.phase?.view.kind;
  }), { intervals: [300] }).toBe('l-eniten-vote');

  // muut vastaavat, vain Pekka puuttuu
  await expect(veera.getByTestId('hoputus')).toHaveCount(0);
  const [pekka, aino, olli] = muut;
  for (const p of [veera, aino, olli]) await p.locator('main').getByRole('button', { name: 'Pekka' }).click();
  await expect(veera.getByTestId('hoputus')).toContainText('Odotetaan: Pekka');
  await expect(pekka.getByTestId('hoputus')).toHaveCount(0);
  await veera.getByRole('button', { name: 'Hoputa' }).click();
  await expect(pekka.getByTestId('sinua-odotetaan')).toBeVisible();
  await expect(aino.getByTestId('sinua-odotetaan')).toHaveCount(0);
  await expect(veera.getByRole('button', { name: 'Hoputettu!' })).toBeDisabled();
  expect(await ruudunYli(veera)).toBe(0);
  // lappu häviää itsestään
  await expect(pekka.getByTestId('sinua-odotetaan')).toHaveCount(0, { timeout: 10_000 });

  // kesken jätetty ei ole pelattu, loppuun pelattu on
  await expect.poll(async () => {
    if ((await tila()).stage !== 'podium') await host.evaluate(() => (window as any).__halinaHost.next());
    return (await tila()).stage;
  }, { timeout: 60_000, intervals: [150] }).toBe('podium');
  await host.evaluate(() => (window as any).__halinaHost.toLobby());
  for (const p of [host, veera]) {
    // äsken pelattu on auki isona ja suljettuna muiden joukossa: merkki näkyy kummassakin
    await expect(p.locator('[data-valittu=eniten]').getByTestId('pelattu')).toHaveText('Pelattu');
    await p.getByRole('button', { name: 'Sulje kortti' }).click();
    await expect(p.locator('[data-kortti=eniten]').getByTestId('pelattu')).toBeVisible();
    await expect(p.getByTestId('pelattu')).toHaveCount(1);
  }

  // sama peli toisen kerran: merkki ja illan lista laskevat kerrat
  await veera.locator('[data-kortti=eniten] button').first().click();
  await veera.getByRole('button', { name: /^Aloita/ }).click();
  await expect.poll(async () => (await tila()).stage).toBe('intro');
  await expect.poll(async () => {
    if ((await tila()).stage !== 'podium') await host.evaluate(() => (window as any).__halinaHost.next());
    return (await tila()).stage;
  }, { timeout: 60_000, intervals: [150] }).toBe('podium');
  await host.evaluate(() => (window as any).__halinaHost.toLobby());
  for (const p of [host, veera]) {
    await expect(p.getByTestId('pelattu').first()).toHaveText('Pelattu 2×');
    if (process.env.KUVAT) await p.screenshot({ path: `${process.env.KUVAT}/pelatut-nappi-${p === host ? 'tv' : 'puhelin'}.png` });
    await p.getByTestId('pelatut').click();
    await expect(p.getByTestId('pelatut-lista').getByRole('listitem')).toHaveCount(1);
    await expect(p.getByTestId('pelatut-lista')).toContainText('Kuka meistä?');
    await expect(p.getByTestId('pelatut-lista')).toContainText('2×');
    if (process.env.KUVAT) await p.screenshot({ path: `${process.env.KUVAT}/pelatut-${p === host ? 'tv' : 'puhelin'}.png` });
    await p.keyboard.press('Escape');
    await expect(p.getByTestId('pelatut-lista')).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});
