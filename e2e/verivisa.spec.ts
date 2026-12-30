import { expect, test, type Page } from '@playwright/test';
import { createRng, KELLARIKOKEET, TEHTAVAMUODOT, type VeriMuu } from '@halina/engine';
import { VERI_MUUT } from '../packages/content/src/packs/verilisa.ts';
import { kokoaTehtavat } from '../packages/engine/src/modes/leiri/tehtavat.ts';
import { avaaHost, axeViat, liity, lyhenna, PIENI, ruudunYli } from './apu.ts';

/** Kuoppajaisvisa (K-18): lapsi piilottaa pelin, aikuiset pelaavat sen läpi omilla puhelimillaan ja jokainen kellarikoe mahtuu pieneen puhelimeen. */

/** Vastaa puhelimella: kirjoittaa, pitää nappia pohjassa tai painelee tarjottuja nappeja, kunnes vastaus on annettu. */
async function vastaa(p: Page) {
  const kentta = p.locator('main textarea, main input:not([type])');
  if (await kentta.count()) await kentta.first().fill('Kirves', { timeout: 800 });
  const pida = p.getByRole('button', { name: 'Pidä pohjassa ja täytä' });
  if (await pida.count()) await pida.click({ delay: 1200, timeout: 4000 });
  const tahtain = p.getByRole('application', { name: /^Tähtäin/ });
  if (await tahtain.count()) await tahtain.click({ timeout: 800 });
  const lukitse = p.locator('main button:not([disabled])').filter({ hasText: /^(Lukitse|Lähetä|Lopeta|En keksi|Leikkaa)/ });
  const napit = p.locator('main button:not([disabled]):not([aria-pressed=true])').filter({ hasNotText: /Kuuntele|Kumoa|Vastaa uudestaan|Pyyhi/ });
  // monta valintaa vaativa tehtävä: lukitseminen aukeaa vasta, kun kaikki on valittu
  const kesken = p.locator('main button[disabled]').filter({ hasText: /^(Valittu|Mikä on seuraava|Aloita:)/ });
  for (let i = 0; i < 8; i++) {
    if (await lukitse.count()) return void (await lukitse.first().click({ timeout: 800 }));
    const n = await napit.count();
    // annettu vastaus näkyy valittuna nappina: uusi painallus vaihtaisi sen ja siirtäisi vaiheen loppua
    if (!n || (!(await kesken.count()) && (await p.locator('main button[aria-pressed=true]').count()))) return;
    await napit.nth(Math.floor(Math.random() * n)).click({ timeout: 800 });
    await p.waitForTimeout(120);
  }
}

test('lapsi piilottaa pelin ja aikuiset pelaavat sen läpi', async ({ browser }) => {
  test.setTimeout(200_000);
  const errors: string[] = [];
  const { host, code } = await avaaHost(browser, errors);
  // ensimmäisenä liittynyt aikuinen on vetäjä
  const mari = await liity(browser, errors, code, 'Mari', { koko: PIENI });
  const [pekka, anu] = await Promise.all([liity(browser, errors, code, 'Pekka'), liity(browser, errors, code, 'Anu', { koko: { width: 375, height: 667 } }), liity(browser, errors, code, 'Siiri', { lapsi: true })]);
  const puhelimet = [mari, pekka, anu];

  // peliä ei näy valikossa televisiossa eikä vetäjän puhelimessa
  const piilossa = async () => {
    for (const p of [host, mari]) {
      await expect(p.locator('[data-kortti=kummitus]')).toHaveCount(1);
      await expect(p.locator('[data-kortti=verivisa]')).toHaveCount(0);
      await expect(p.getByText('Kuoppajaisvisa')).toHaveCount(0);
    }
  };
  await mari.getByRole('tab', { name: 'Pelit' }).click();
  await piilossa();

  // kun lapsi menee nukkumaan, peli tulee esiin listan viimeiseksi
  await host.getByRole('button', { name: 'Lapset nukkumaan' }).click();
  await host.getByRole('button', { name: /^Hyvää yötä:/ }).click();
  await host.getByRole('button', { name: 'Jatketaan iltaa' }).click();
  await expect(host.locator('[data-kortti]').last()).toHaveAttribute('data-kortti', 'verivisa');
  await expect(mari.locator('[data-kortti]').last()).toHaveAttribute('data-kortti', 'verivisa');
  await host.locator('[data-kortti=verivisa] button').first().click();
  // valittukin peli katoaa, jos lapsi liittyy
  await expect(host.getByRole('button', { name: /^Aloita.*Kuoppajaisvisa/ }).first()).toBeVisible();
  await liity(browser, errors, code, 'Touko', { lapsi: true });
  await piilossa();
  await expect(host.getByRole('button', { name: /^Aloita/ })).toHaveCount(0);
  await host.evaluate(() => { const h = (window as any).__halinaHost; return h.kick(Object.entries(h.roster).find(([, p]: any) => p.lapsi)![0]); });
  await host.locator('[data-kortti=verivisa] button').first().click();
  // pituus on aina sama, joten sitä ei kysytä
  await expect(host.locator('[data-valittu=verivisa]')).toBeVisible();
  await expect(host.getByRole('button', { name: /kierroksia$/ })).toHaveCount(0);
  await lyhenna(host, 3);
  await host.getByRole('button', { name: /^Aloita/ }).first().click();

  // sisältövaroitus tulee ennen sääntöjä eikä väisty itsestään; vetäjä pääsee siitä takaisin valikkoon
  for (const p of [host, mari, pekka]) await expect(p.getByRole('heading', { name: 'Varoitus sisällöstä' })).toBeVisible();
  await mari.getByRole('button', { name: 'Valitse toinen peli' }).click();
  await expect(host.locator('[data-kortti]').first()).toBeVisible();
  await host.getByRole('button', { name: /^Aloita/ }).first().click();
  await expect(host.getByRole('heading', { name: 'Varoitus sisällöstä' })).toBeVisible();

  const ylitykset = new Set<string>();
  const vaiheet = new Set<string>();
  let vastattu = { step: '', aika: 0 };
  const loppu = Date.now() + 150_000;
  while (Date.now() < loppu) {
    const s = await host.evaluate(() => {
      const h = (window as any).__halinaHost;
      return { stage: h.game?.stage as string, step: String(h.state?.stepKey), kind: String(h.game?.phase?.view.kind), input: !!h.state?.input, virhe: h.error as string | null };
    });
    expect(s.virhe).toBeNull();
    if (s.stage === 'podium') break;
    if (!vaiheet.has(s.kind)) {
      vaiheet.add(s.kind);
      await host.waitForTimeout(300);
      for (const p of puhelimet) if (await ruudunYli(p)) ylitykset.add(s.kind);
    }
    if (s.input) {
      // kerran vaihetta kohti; uudelleen vasta, jos muistettavan kokeen napit eivät vielä olleet auki
      if (vastattu.step !== s.step || Date.now() - vastattu.aika > 3000) {
        await Promise.all(puhelimet.map((p) => vastaa(p).catch(() => {})));
        vastattu = { step: s.step, aika: Date.now() };
      }
    } else {
      const jatka = host.getByRole('button', { name: 'Jatka', exact: true });
      if (await jatka.count()) await jatka.click({ timeout: 800 }).catch(() => {});
    }
    await host.waitForTimeout(250);
  }
  expect([...vaiheet]).toEqual(expect.arrayContaining(['l-veri-varoitus', 'intro', 'l-veri-alku', 'l-veri-kysymys', 'l-veri-vastaus', 'l-veri-koe', 'l-veri-tulos', 'l-veri-ovi', 'l-veri-pako', 'l-veri-pako-tulos', 'l-veri-loppu']));
  await expect(host.getByRole('heading', { name: /voittaa!/ })).toBeVisible();
  // lapsi tulee mukaan: peli ei ala uudestaan, vaan palataan valikkoon, jossa sitä ei ole
  await liity(browser, errors, code, 'Onni', { lapsi: true, kesken: true });
  await expect.poll(() => host.evaluate(() => Object.values((window as any).__halinaHost.roster).some((x: any) => x.lapsi))).toBe(true);
  await mari.getByRole('button', { name: 'Sama uudestaan' }).click();
  await piilossa();
  expect([...ylitykset]).toEqual([]);
  expect(errors).toEqual([]);
});

test('jokainen kellarikoe mahtuu televisioon ja pieneen puhelimeen ja toimii ruudunlukijalla', async ({ browser }) => {
  test.setTimeout(200_000);
  const jono = [...KELLARIKOKEET];
  const viat: string[] = [];
  const kuvaa = async () => {
    const p = await (await browser.newContext({ viewport: { width: 1500, height: 1000 } })).newPage();
    p.on('pageerror', (e) => viat.push(e.message));
    for (let laji = jono.shift(); laji; laji = jono.shift()) {
      await p.goto('/kokeile?peli=verivisa&kierroksia=1&tapa=yksin&ruutu=360x600');
      await p.getByTestId('puhelin').waitFor();
      await p.getByLabel(/Botit pelaavat/).uncheck();
      const nahty = new Set<string>();
      for (let i = 0; i < 40 && !nahty.has('l-veri-tulos'); i++) {
        const kind = await p.evaluate(() => String((window as any).__leiri.game.phase?.view.kind));
        if (!nahty.has(kind)) {
          nahty.add(kind);
          // arvonta ohjataan haluttuun kokeeseen, kolme uhria
          if (kind === 'l-veri-vastaus') await p.evaluate(([laji, kaikki]) => {
            const { modeState: s, players } = (window as any).__leiri.game;
            const u = Object.keys(players);
            Object.assign(s, { kellarissa: [u[0], u[2], u[3]], syy: 'vaarin', kaytetyt: (kaikki as string[]).filter((x) => x !== laji) });
          }, [laji, [...KELLARIKOKEET]] as const);
          if (/koe|ansa|aanestys|tulos/.test(kind)) {
            // muistettavan kokeen vastausnapit tulevat puhelimeen vasta esityksen jälkeen
            await expect(p.getByTestId('puhelin').getByText('Katso televisiota tarkasti!').and(p.locator(':not([role=status])'))).toHaveCount(0, { timeout: 25_000 });
            await p.waitForTimeout(kind === 'l-veri-tulos' ? 900 : 300);
            if (await ruudunYli(p)) viat.push(`${laji} ${kind}: puhelinta pitää vierittää`);
            const tv = await p.getByTestId('verivisa').evaluate((el) => {
              const r = el.getBoundingClientRect();
              // hieman reunan yli saavat mennä vain vinot laput ja liikkuvat kuvat
              return [...el.querySelectorAll('h1, li, p, figcaption')].filter((x) => { const y = x.getBoundingClientRect(); return y.bottom > r.bottom + 4 || y.top < r.top - 4 || y.right > r.right + 4 || y.left < r.left - 4; }).map((x) => x.textContent?.slice(0, 40));
            });
            if (tv.length) viat.push(`${laji} ${kind}: televisiossa yli ${tv.join(' | ')}`);
            // sisääntulot loppuun, jotta kontrasti mitataan valmiista ruudusta
            await p.waitForTimeout(kind === 'l-veri-tulos' ? 1400 : 600);
            viat.push(...(await axeViat(p)).map((x) => `${laji} ${kind}: ${x}`));
          }
        }
        await p.evaluate(() => { const c = (window as any).__leiri; if (c.state.input) c.vastaaHeti(); void c.next(); });
        await p.waitForTimeout(120);
      }
      if (!nahty.has('l-veri-tulos')) viat.push(`${laji}: ei päässyt loppuun`);
    }
  };
  await Promise.all([1, 2, 3, 4].map(kuvaa));
  expect(viat).toEqual([]);
});

test('jokainen muu tehtävä mahtuu televisioon ja pieneen puhelimeen, myös sormet menettäneellä', async ({ browser }) => {
  test.setTimeout(120_000);
  // pisimmät tekstit ensin: jos ne mahtuvat, muutkin mahtuvat
  const pituus = (x: VeriMuu) => x.prompt.length + JSON.stringify('items' in x ? x.items : 'vihjeet' in x ? x.vihjeet : '').length;
  const muut = [...VERI_MUUT].sort((a, b) => pituus(b) - pituus(a));
  const tehtavat = TEHTAVAMUODOT.map((m) => {
    for (let i = 1; ; i++) {
      const t = kokoaTehtavat(createRng({ rngState: i }), [], muut, 7, 6).find((x) => x.muoto === m);
      if (t) return t;
    }
  });
  const viat: string[] = [];
  await Promise.all([0, 3].map(async (alku) => {
    const p = await (await browser.newContext({ viewport: { width: 1500, height: 1000 } })).newPage();
    p.on('pageerror', (e) => viat.push(e.message));
    const laite = p.locator('[role=tablist][aria-label=Laite] [role=tab]');
    for (const t of tehtavat.slice(alku, alku + 3)) {
      await p.goto('/kokeile?peli=verivisa&kierroksia=1&tapa=yksin&ruutu=360x600');
      await p.getByTestId('puhelin').waitFor();
      await p.getByLabel(/Botit pelaavat/).uncheck();
      let kind = '';
      for (let i = 0; i < 40 && kind !== 'l-veri-vastaus'; i++) {
        kind = await p.evaluate(() => String((window as any).__leiri.game.phase?.view.kind));
        if (kind === 'l-veri-alku') await p.evaluate((t) => {
          const { modeState: s, players } = (window as any).__leiri.game;
          const u = Object.keys(players);
          Object.assign(s, { q: [t], sormet: { [u[1]]: [0, 2] } });
        }, t);
        if (kind === 'l-veri-kysymys' || kind === 'l-veri-vastaus') for (const n of [0, 1]) {
          await laite.nth(n).click();
          await p.waitForTimeout(1500);
          if (await ruudunYli(p)) viat.push(`${t.muoto} ${kind}: puhelinta pitää vierittää`);
          const yli = await p.getByTestId('verivisa').evaluate((el) => {
            const r = el.getBoundingClientRect();
            return [...el.querySelectorAll('h1, li, p, svg')].filter((x) => { const y = x.getBoundingClientRect(); return y.bottom > r.bottom + 4 || y.top < r.top - 4 || y.right > r.right + 4 || y.left < r.left - 4; }).length;
          });
          if (yli) viat.push(`${t.muoto} ${kind}: televisiossa yli`);
          viat.push(...(await axeViat(p)).map((x) => `${t.muoto} ${kind}: ${x}`));
        }
        await p.evaluate(() => { const c = (window as any).__leiri; if (c.state.input) c.vastaaHeti(); void c.next(); });
        await p.waitForTimeout(120);
      }
      if (kind !== 'l-veri-vastaus') viat.push(`${t.muoto}: ei päässyt loppuun`);
    }
  }));
  expect(viat).toEqual([]);
});
