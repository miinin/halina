import { expect, test, type Page } from '@playwright/test';
import { ruudunYli } from './apu.ts';

/**
 * Host ja neljä laitetta pelaavat kaikki pelit läpi: osan tiimeinä ja osan jokainen itse. Laitteet käyttävät oikeaa käyttöliittymää:
 * piirtävät, kirjoittavat, napauttavat karttaa ja painavat nappeja. Ensimmäinen peli valitaan valikosta ja muut pelataan perään.
 */
/** Ihmissusi tarvitsee kuusi laitetta, joten se pelataan vain Kokeile yksin -testissä. */
// kolmena iltana, jotta ne voi ajaa rinnakkain
const ILLAT = [
  { ilta: 'Tiimipelit', tiimit: true, pelit: ['harakka', 'eniten', 'tasovisa', 'sutkaus', 'lahin', 'mittari', 'suurennus', 'huijari', 'kartta', 'kummitus', 'sahke'] },
  { ilta: 'Muut pelit A', tiimit: false, pelit: ['vakooja', 'saanto', 'potypuhe', 'pommi', 'sammakko', 'hukkasana', 'kuutamo', 'pokka', 'kaappi', 'hiiri', 'kymppi'] },
  { ilta: 'Muut pelit B', tiimit: false, pelit: ['porukka', 'puhelin', 'aalto', 'samavihje', 'kolme', 'koodipari', 'vaisto', 'syvyys', 'karkuri', 'apinoi', 'lonkero'] },
];
const LAITTEET = [['Anni+Eetu', true], ['Onni', true], ['Isä', false], ['Äiti', false]] as const;

async function vastaa(p: Page, n: number, yritys = 1) {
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
    const pisteita = Number(await alusta.getAttribute('data-pisteita', { timeout: 800 }));
    if (pisteita < 6) throw new Error('VIIVA KATKESI');
    await p.getByRole('button', { name: 'Valmis!' }).click({ timeout: 800 });
    return;
  }
  // tikkipelit: kortti valitaan kädestä ja lyödään napista. Joskus näytetään ensin vihje.
  const kasi = p.getByTestId('kasi');
  if (await kasi.count()) {
    const kortti = kasi.locator('button:not([disabled])').first();
    const vihje = p.getByRole('button', { name: 'Vihje' });
    if (Math.random() < 0.3 && (await vihje.count())) {
      await vihje.click({ timeout: 800 });
      await kortti.click({ timeout: 800 });
      return void (await p.getByRole('button', { name: /^Näytä/ }).click({ timeout: 800 }));
    }
    if (await p.getByRole('button', { name: 'Valitse kortti' }).count()) {
      await kortti.click({ timeout: 800 });
      return void (await p.getByRole('button', { name: 'Lyö pöytään' }).click({ timeout: 800 }));
    }
    // Ohita näkyy, kun mikään tehtävä ei onnistu omilla korteilla
    const jatka = p.getByRole('button', { name: /^(Valmis|Ohita)$/ }).or(p.locator('button:has([data-tehtava]):not([disabled])')).first();
    if (await jatka.count()) await jatka.click({ timeout: 800 });
    return;
  }
  // Pokkanoppa: epäillään aina kun voi, jotta peli etenee
  if (await p.getByTestId('omat-nopat').count()) {
    const nappi = p.getByTestId('epaile').or(p.getByRole('button', { name: /^Väitä/ })).first();
    if (await nappi.count() && await nappi.isEnabled()) await nappi.click({ timeout: 800 });
    return;
  }
  // Kassakaappi: neljä eri kuvaa paikoilleen ja kokeilu
  if (await p.locator('[data-koodikuva]').count()) {
    const koe = p.getByRole('button', { name: /^(Kokeile|Lukitse kaappi)$/ });
    if (!(await koe.count())) return;
    const vapaat = p.locator('[data-koodikuva][aria-pressed="false"]');
    for (let i = 0; i < 4 && !(await koe.isEnabled()); i++) await vapaat.nth(Math.floor(Math.random() * (await vapaat.count()))).click({ timeout: 800 });
    return void (await koe.click({ timeout: 800 }));
  }
  // Karkuri: paikat kartalta ja vahvistus
  if (await p.locator('[data-paikka]').count()) {
    if (await p.getByRole('button', { name: 'Valittu', exact: true }).count()) return;
    const paikat = p.locator('[data-paikka][aria-pressed="false"]:not([disabled])');
    const vahvista = p.locator('button.nappi:not([disabled])').last();
    for (let i = 0; i < 3 && (await p.getByRole('button', { name: /^(Valitse paikka|Valittu \d\/\d)$/ }).count()); i++) await paikat.nth(Math.floor(Math.random() * (await paikat.count()))).click({ timeout: 800 });
    return void (await vahvista.click({ timeout: 800 }));
  }
  // Täysi kymppi: joskus lopetetaan, muuten valitaan kohta ja vastataan
  const kohta = p.locator('[data-kohta]:not([disabled])');
  if (await p.getByTestId('kymppi-seis').count()) {
    if (Math.random() < 0.2) return void (await p.getByTestId('kymppi-seis').click({ timeout: 800 }));
    if (!(await kohta.count())) return;
    await kohta.nth(Math.floor(Math.random() * (await kohta.count()))).click({ timeout: 800 });
    return void (await p.locator('[data-vastaus]:not([disabled])').first().click({ timeout: 800 }));
  }
  // Lonkeroiden yö: kortti, kohde, arvaus ja vahvistus. Cthulhua ei pelata, jos on muuta.
  const lonkerot = p.locator('[data-kortti]:not([disabled])');
  if (await lonkerot.count()) {
    const muut = p.locator('[data-kortti]:not([disabled]):not([data-kortti="8"])');
    await ((await muut.count()) ? muut : lonkerot).first().click({ timeout: 800 });
    for (const valinta of ['[data-kohde]', '[data-arvaus]']) {
      const v = p.locator(`${valinta}:not([disabled])`);
      if (await v.count()) await v.nth(Math.floor(Math.random() * (await v.count()))).click({ timeout: 800 });
    }
    const varma = p.getByRole('button', { name: 'Kyllä, pelaan sen' });
    if (await varma.count()) await varma.click({ timeout: 800 });
    return void (await p.getByRole('button', { name: 'Pelaa', exact: true }).click({ timeout: 800 }));
  }
  // Salasähke: kolme vihjettä tai kolme eri numeroa, ja molempien puolten koodit peräkkäin
  const vihjeet = p.getByPlaceholder('Vihje', { exact: true });
  if (await vihjeet.count()) {
    const sana = () => Array.from({ length: 7 }, () => 'aeioklmnrstuv'[Math.floor(Math.random() * 13)]).join('');
    for (let i = 0; i < 3; i++) await vihjeet.nth(i).fill(sana(), { timeout: 800 });
    return void (await p.getByRole('button', { name: 'Lähetä sähke' }).click({ timeout: 800 }));
  }
  if (await p.locator('[data-numero]:not([disabled])').count()) {
    for (let sivu = 0; sivu < 2; sivu++) {
      for (let i = 0; i < 3; i++) await p.locator(`[data-numero="${i}-${i}"]`).click({ timeout: 800 });
      const seuraava = p.getByRole('button', { name: 'Seuraavaksi sieppaus' });
      if (!(await seuraava.count())) break;
      await seuraava.click({ timeout: 800 });
    }
    return void (await p.getByRole('button', { name: 'Lähetä', exact: true }).click({ timeout: 800 }));
  }
  // tikkipelin tulokset: seuraava matka, uusi yritys tai ohjelman seuraava peli
  const jatko = p.getByRole('button', { name: /^(Seuraava matka|Yritä uudestaan|Seuraava peli)$/ }).first();
  if (await jatko.count()) return void (await jatko.click({ timeout: 800 }));
  // Kaksoisagentin avoin paikkaruutu peittää napit. Kahdella ensimmäisellä yrityksellä paikkoja myös tutkitaan, sitten vastataan.
  const tutkitaan = yritys < 3;
  const ruutu = p.getByRole('dialog');
  // kuvapelissä kortti valitaan isosta kuvasta
  const isosta = ruutu.getByRole('button', { name: 'Valitse tämä' });
  if (await isosta.count()) return void (await ((await isosta.isEnabled()) ? isosta : ruutu.getByRole('button', { name: 'Takaisin' })).click({ timeout: 800 }));
  if (await p.getByTestId('isot-kuvat').count()) return void (await ruutu.getByRole('button', { name: 'Takaisin' }).click({ timeout: 800 }));
  // vakoojan arvausvaiheesta pääsee eteenpäin vain avoimen paikan napista, joten sitä ei suljeta
  const arvaa = ruutu.getByRole('button', { name: 'Arvaa tämä' });
  if (!tutkitaan && (await arvaa.count())) return void (await arvaa.first().click({ timeout: 800 }));
  if (!tutkitaan || Math.random() < 0.5) for (let i = 0; i < 3 && (await ruutu.count()); i++) {
    const sulje = ruutu.last().getByRole('button', { name: 'Sulje' });
    await ((await sulje.count()) ? sulje : ruutu.last()).click({ timeout: 800 });
  }
  // Meidän porukan visan kysely: kysymykset tulevat puhelimeen yksi kerrallaan
  const kysymys = p.getByRole('img', { name: /^Kysymys \d+\/\d+$/ });
  if (await kysymys.count()) {
    for (let i = 0; i < 9 && (await kysymys.count()); i++) {
      const nyt = await kysymys.getAttribute('aria-label', { timeout: 800 });
      const oma = p.getByLabel('Oma vastaus');
      if (await oma.count()) {
        await oma.fill(`Vastaus ${n} ${i}`, { timeout: 800 });
        await p.getByRole('button', { name: 'Seuraava' }).click({ timeout: 800 });
      } else await p.locator('main .grid button').first().click({ timeout: 800 });
      await expect(p.getByRole('img', { name: nyt!, exact: true })).toHaveCount(0, { timeout: 2000 });
    }
    return;
  }
  const teksti = p.locator('main input:not([type])');
  if (await teksti.count()) {
    await teksti.fill(`Vastaus ${n}`, { timeout: 800 });
    await p.getByRole('button', { name: 'Lähetä' }).click({ timeout: 800 });
    return;
  }
  // Kummitusmökin leikit: viesti muistista ja reitti, arkut tai kuvat, joista valitaan monta ennen lukitsemista
  const viesti = p.getByLabel('Viesti muistista');
  if (await viesti.count()) await viesti.fill(`Vastaus ${n}`, { timeout: 800 });
  const kesken = p.locator('main button[disabled]').filter({ hasText: /^Lukitse (reitti|arkut|ruudut|valinnat|kaapit)/ });
  for (let i = 0; i < 6 && (await kesken.count()); i++) await p.locator('main .grid button[aria-pressed="false"]:not([disabled])').first().click({ timeout: 800 });
  // mukin kaato: nappia pidetään hetki pohjassa
  const kaada = p.getByRole('button', { name: /Pitäkää pohjassa/ });
  if (await kaada.count()) await kaada.click({ delay: 700, timeout: 3000 });
  const kartta = p.locator('main svg.cursor-crosshair');
  if (await kartta.count()) await kartta.click({ timeout: 800, position: { x: 90, y: 60 } });
  const lukitse = p.locator('main button:not([disabled])').filter({ hasText: /Lukitse|Emme keksi|Luettu|[Vv]almis|Aloita|Arvattu!|Leikkaa johto|Paina kuvaa|Paina numeroa|Syötä koodi|Arvaa tämä|Oikea sana löytyi|Varmasti oikein/ });
  if (await lukitse.count()) return void (await lukitse.first().click({ timeout: 800 }));
  const napit = p.locator('main button:not([disabled])').filter({ hasNotText: tutkitaan ? /Kuuntele|Uusi kortti|Odotetaan|Näytä|Piilota|Kumoa/ : /Kuuntele|Uusi kortti|Odotetaan|Näytä|Piilota|Kumoa|Kaikki paikat|Arvaa paikka/ });
  const k = await napit.count();
  if (k) await napit.nth(Math.floor(Math.random() * k)).click({ timeout: 800 });
}

for (const { ilta, pelit, tiimit } of ILLAT) test(`${ilta} pelataan neljällä laitteella`, async ({ browser }) => {
  test.setTimeout(900_000);
  const errors: string[] = [];
  const host = await (await browser.newContext({ viewport: { width: 1600, height: 900 } })).newPage();
  host.on('pageerror', (e) => errors.push(e.message));
  // aikarajalliset pelit (Pommi, Kierroksilla) nopeutettuina: muuten ilta kestäisi yli kymmenen minuuttia
  await host.goto('/host?speed=0.2');
  const code = (await host.getByTestId('room-code').textContent())!.trim();
  await host.evaluate((ohjelma) => {
    const h = (window as any).__halinaHost;
    const aloita = h.start.bind(h);
    h.start = (_: unknown, ...muut: unknown[]) => aloita(ohjelma, ...muut);
  }, pelit.map((mode) => ({ mode, count: mode === 'kolme' ? 2 : 1 })));

  // ensimmäisenä liittynyt on vetäjä: muut liittyvät vasta hänen jälkeensä, jotta vetäjä on aina sama
  let vetajaMukana = () => {};
  const vetaja = new Promise<void>((ok) => { vetajaMukana = ok; });
  const laitteet = await Promise.all(
    LAITTEET.map(async ([nimi, lapsi], i) => {
      // eri kokoisia puhelimia; vetäjällä on lisäksi alapalkki
      const p = await (await browser.newContext({ viewport: [{ width: 390, height: 664 }, { width: 360, height: 600 }, { width: 390, height: 844 }, { width: 375, height: 667 }][i], isMobile: true, hasTouch: true })).newPage();
      p.setDefaultTimeout(30_000);
      // ensimmäinen lataus on hidas, kun kaikki tarkistukset ajetaan yhtä aikaa
      p.setDefaultNavigationTimeout(120_000);
      p.on('pageerror', (e) => errors.push(`${nimi}: ${e.message}`));
      await p.goto(`/play?code=${code}&devPlayer=${encodeURIComponent(nimi)}`);
      await p.getByLabel('Nimimerkki').fill(nimi, { timeout: 120_000 });
      if (lapsi) await p.getByLabel(/Lapsi pelaa/).check();
      if (i) await vetaja;
      await p.getByRole('button', { name: 'Mukaan!' }).click({ timeout: 10_000 });
      await expect(p.getByText(i ? 'Olet mukana!' : 'Olet vetäjä')).toBeVisible();
      if (!i) vetajaMukana();
      return p;
    }),
  );
  await expect(host.getByText('Pelaajat (4)')).toBeVisible();

  await host.locator(`[data-kortti=${pelit[0]}] button`).click({ timeout: 10_000 });
  if (tiimit) {
    // peli jakaa tiimit: lapset omaansa; aikuiset erotetaan siirtämällä Äiti
    const tiimi = (nimi: string) => host.getByLabel(`Tiimi: ${nimi}`);
    await expect(tiimi('Onni')).toHaveValue('punainen');
    await expect(tiimi('Anni+Eetu')).toHaveValue('punainen');
    await tiimi('Isä').selectOption('keltainen');
    await tiimi('Äiti').selectOption('pinkki');
    await expect(tiimi('Äiti')).toHaveValue('pinkki');
    const onni = laitteet[1];
    await onni.getByLabel('Tiimin nimi').fill('Tontut');
    await onni.getByLabel('Tiimin nimi').press('Enter');
    await expect(host.locator('span', { hasText: /^Tontut$/ })).toBeVisible();
  } else await expect(host.getByLabel(/^Tiimi:/)).toHaveCount(0);
  await host.getByRole('button', { name: /^Aloita: / }).click({ timeout: 10_000 });

  const nahdyt = new Set<string>();
  const salaiset = new Set<string>();
  /** vaiheet, joissa puhelinta pitäisi vierittää */
  let vaihdettu = false;
  const ylitykset = new Set<string>();
  const alku = Date.now();
  const loppu = alku + 840_000;
  let n = 0;
  let edellinen = '';
  let painettu = 0;
  let vastattu = '';
  let yritys = 0;
  let vastausaika = 0;
  let vaihe = '';
  let vaiheAlkoi = 0;
  while (Date.now() < loppu) {
    const s = await host.evaluate(() => {
      const h = (window as any).__halinaHost;
      return { stage: h.game?.stage as string, kind: String(h.game?.phase?.view.kind), mode: h.game?.plan[h.game.roundIndex]?.mode as string, step: h.state?.stepKey as string, input: !!h.state?.input, virhe: h.error as string | null };
    });
    expect(s.virhe).toBeNull();
    if (s.stage === 'podium') break;
    // jumittunut vaihe kaataa testin heti eikä vasta vartin päästä
    if (s.step !== vaihe) [vaihe, vaiheAlkoi] = [s.step, Date.now()];
    if (Date.now() - vaiheAlkoi > 45_000) await Promise.all([host, ...laitteet].map((p, i) => p.screenshot({ path: test.info().outputPath(`jumi-${i}.png`) })));
    expect(Date.now() - vaiheAlkoi, `${s.mode} ${s.kind} jumissa`).toBeLessThan(45_000);
    if (s.mode && !nahdyt.has(s.mode)) {
      nahdyt.add(s.mode);
      console.log(`${s.mode} alkoi ${Math.round((Date.now() - alku) / 1000)} s`);
    }
    if (s.kind === 'l-puhelin-piirra') for (const p of laitteet) if (await p.getByText('Piirrä tämä').count()) {
      // vaihe voi vaihtua kesken lukemisen: silloin teksti jää väliin
      const teksti = await p.locator('main .bg-accent').first().innerText({ timeout: 800 }).catch(() => '');
      if (teksti) salaiset.add(teksti.trim());
    }
    // tavallinen pelaaja vaihtaa matkaa omasta puhelimestaan kesken pelin
    if (s.kind === 'l-tikki-peli' && !vaihdettu) {
      vaihdettu = true;
      const p = laitteet.at(-1)!;
      await p.getByTestId('matka').click();
      await p.locator('[data-matka="3"]').click();
      await p.getByRole('button', { name: 'Pelataan' }).click();
      await expect.poll(() => host.evaluate(() => (window as any).__halinaHost.game.phase.view.taso)).toBe(3);
      continue;
    }
    if (s.input) {
      // vastataan kerran vaihetta kohti: jatkuva vaihtelu lykkäisi vaiheen loppua (kaikkien vastattua odotetaan hetki)
      if (s.step !== vastattu || Date.now() - vastausaika > 3000) {
        yritys = s.step === vastattu ? yritys + 1 : 1;
        vastattu = s.step;
        await host.waitForTimeout(300);
        for (const [i, p] of laitteet.entries()) {
          const yli = await ruudunYli(p);
          if (yli) ylitykset.add(`${s.kind} ${LAITTEET[i][0]}: ${yli} px`);
        }
        await Promise.all(laitteet.map((p) => vastaa(p, ++n, yritys).catch((e: Error) => void (e.message === 'VIIVA KATKESI' && errors.push(e.message)))));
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
  await expect(host.getByRole('heading', { name: /voitta(a|vat)!|Tasapeli!|yhdessä!|yhteispeli!/ })).toBeVisible();
  expect([...ylitykset], 'sisältö ei mahdu puhelimen ruudulle').toEqual([]);
  expect(nahdyt.size).toBe(pelit.length);
  // tikkipelin matka jää television muistiin: seuraavana peli-iltana jatketaan siitä
  for (const m of ['kuutamo', 'syvyys']) if (nahdyt.has(m)) expect(await host.evaluate((x) => JSON.parse(localStorage.getItem('halina.matkat') ?? '{}')[x], m)).toBeGreaterThan(0);
  if (nahdyt.has('puhelin')) expect(salaiset.size).toBeGreaterThan(0);
  expect(await host.evaluate(() => (window as any).__halinaHost.game.skipped)).toEqual([]);
  for (const p of laitteet) await expect(p.getByText(tiimit ? /^(Tontut|Keltaiset|Pinkit): \d\.$/ : /^(Anni\+Eetu|Onni|Isä|Äiti): \d\.$/)).toBeVisible();
  expect(errors).toEqual([]);
});
