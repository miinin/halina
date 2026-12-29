import { expect, test, type Page } from '@playwright/test';
import { KELLARIKOKEET } from '@halina/engine';
import { avaaHost, liity, PIENI, ruudunYli } from './apu.ts';

/** Verivisa (K-18): lapsi estää pelin, aikuiset pelaavat sen läpi omilla puhelimillaan ja jokainen kellarikoe mahtuu pieneen puhelimeen. */

/** Vastaa puhelimella: kirjoittaa, pitää nappia pohjassa tai painelee tarjottuja nappeja, kunnes vastaus on annettu. */
async function vastaa(p: Page) {
  const kentta = p.locator('main textarea, main input:not([type])');
  if (await kentta.count()) await kentta.first().fill('Kirves', { timeout: 800 });
  const pida = p.getByRole('button', { name: 'Pidä pohjassa ja täytä' });
  if (await pida.count()) await pida.click({ delay: 1200, timeout: 4000 });
  const lukitse = p.locator('main button:not([disabled])').filter({ hasText: /^(Lukitse|Lähetä|Lopeta|En keksi)/ });
  const napit = p.locator('main button:not([disabled])').filter({ hasNotText: /Kuuntele|Kumoa|Vastaa uudestaan/ });
  for (let i = 0; i < 8; i++) {
    if (await lukitse.count()) return void (await lukitse.first().click({ timeout: 800 }));
    const n = await napit.count();
    // annettu vastaus näkyy valittuna nappina: uusi painallus vaihtaisi sen ja siirtäisi vaiheen loppua
    if (!n || (await p.locator('main button[aria-pressed=true]').count())) return;
    await napit.nth(Math.floor(Math.random() * n)).click({ timeout: 800 });
    await p.waitForTimeout(120);
  }
}

test('lapsi estää pelin ja aikuiset pelaavat sen läpi', async ({ browser }) => {
  test.setTimeout(200_000);
  const errors: string[] = [];
  const { host, code } = await avaaHost(browser, errors);
  // ensimmäisenä liittynyt aikuinen on vetäjä
  const mari = await liity(browser, errors, code, 'Mari', { koko: PIENI });
  const [pekka, anu] = await Promise.all([liity(browser, errors, code, 'Pekka'), liity(browser, errors, code, 'Anu', { koko: { width: 375, height: 667 } }), liity(browser, errors, code, 'Siiri', { lapsi: true })]);
  const puhelimet = [mari, pekka, anu];

  await expect(host.locator('[data-kortti=verivisa]')).toContainText('Vain aikuisille: mukana on lapsi');
  await host.locator('[data-kortti=verivisa] button').first().click();
  const estetty = 'Verivisa on vain aikuisille ja mukana on lapsi';
  await expect(host.getByText(estetty)).toBeVisible();
  await expect(host.getByRole('button', { name: /^Aloita/ })).toHaveCount(0);
  // vetäjän puhelin kertoo saman eikä päästä aloittamaan
  await expect(mari.getByText(estetty)).toBeVisible();
  await expect(mari.getByRole('button', { name: /^Aloita/ })).toHaveCount(0);

  // kun lapsi menee nukkumaan, peli aukeaa ja on valikon ensimmäisenä
  await host.getByRole('button', { name: 'Lapset nukkumaan' }).click();
  await host.getByRole('button', { name: /^Hyvää yötä:/ }).click();
  await host.getByRole('button', { name: 'Jatketaan iltaa' }).click();
  await expect(host.locator('[data-kortti]').first()).toHaveAttribute('data-kortti', 'verivisa');
  await host.locator('[data-kortti=verivisa] button').first().click();
  const vahemman = host.getByRole('button', { name: 'Vähemmän kierroksia' });
  while (await vahemman.isEnabled()) await vahemman.click();
  for (let i = 0; i < 2; i++) await host.getByRole('button', { name: 'Enemmän kierroksia' }).click();
  await host.getByRole('button', { name: /^Aloita/ }).first().click();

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
  expect([...vaiheet]).toEqual(expect.arrayContaining(['l-veri-alku', 'l-veri-kysymys', 'l-veri-vastaus', 'l-veri-koe', 'l-veri-tulos', 'l-veri-ovi', 'l-veri-pako', 'l-veri-pako-tulos', 'l-veri-loppu']));
  await expect(host.getByRole('heading', { name: /voittaa!/ })).toBeVisible();
  // lapsi tulee mukaan: peli ei ala uudestaan, vaan aula kertoo syyn
  await liity(browser, errors, code, 'Onni', { lapsi: true, kesken: true });
  await expect.poll(() => host.evaluate(() => Object.values((window as any).__halinaHost.roster).some((x: any) => x.lapsi))).toBe(true);
  await mari.getByRole('button', { name: 'Sama uudestaan' }).click();
  await expect(host.getByText(estetty)).toBeVisible();
  expect([...ylitykset]).toEqual([]);
  expect(errors).toEqual([]);
});

test('jokainen kellarikoe mahtuu televisioon ja pieneen puhelimeen', async ({ browser }) => {
  test.setTimeout(150_000);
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
