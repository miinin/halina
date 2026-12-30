import { expect, test } from '@playwright/test';
import { KOKEET, LASTEN_KOKEET } from '@halina/engine';
import { axeViat, ruudunYli } from './apu.ts';

/** Kummitusmökin jokainen leikki mahtuu televisioon ja pieneen puhelimeen sekä lapsella että aikuisella ja toimii ruudunlukijalla. */
test('jokainen leikki mahtuu televisioon ja pieneen puhelimeen', async ({ browser }) => {
  test.setTimeout(200_000);
  // pitkät esitykset ensin, jotta kaikki ikkunat valmistuvat yhtä aikaa
  const pitkat = ['lepakot', 'arkku', 'kaapit', 'polku', 'viesti', 'silmat'];
  const jono = [...KOKEET].sort((a, b) => Number(pitkat.includes(b)) - Number(pitkat.includes(a)));
  const viat: string[] = [];
  const kuvaa = async () => {
    const p = await (await browser.newContext({ viewport: { width: 1500, height: 1000 } })).newPage();
    p.on('pageerror', (e) => viat.push(e.message));
    const laite = p.locator('[role=tablist][aria-label=Laite] [role=tab]');
    for (let laji = jono.shift(); laji; laji = jono.shift()) {
      await p.goto('/kokeile?peli=kummitus&kierroksia=4&ruutu=360x600');
      await p.getByTestId('puhelin').waitFor();
      await p.getByLabel(/Botit pelaavat/).uncheck();
      const lapsille = LASTEN_KOKEET.includes(laji);
      const ruudut = await p.evaluate((lapsille) => {
        const { players, teams } = (window as any).__leiri.game;
        const lapsi = (x: any) => x.lapsi ?? teams.find((t: any) => t.id === x.team)?.level === 'kids';
        const u = Object.values(players) as any[];
        if (!lapsille) for (const x of u) x.lapsi = false;
        return [u.findIndex((x) => !lapsi(x)), ...(lapsille ? [u.findIndex(lapsi)] : [])];
      }, lapsille);
      const nahty = new Set<string>();
      for (let i = 0; i < 60 && !nahty.has('l-koe-reveal'); i++) {
        const kind = await p.evaluate(() => String((window as any).__leiri.game.phase?.view.kind));
        if (!nahty.has(kind)) {
          nahty.add(kind);
          // arvonta ohjataan haluttuun leikkiin
          if (kind === 'l-visa-question') await p.evaluate(([laji, kaikki]) => { (window as any).__leiri.game.modeState.kaytetyt = (kaikki as string[]).filter((x) => x !== laji); }, [laji, [...KOKEET]] as const);
          if (/^l-koe/.test(kind)) for (const n of ruudut) {
            await laite.nth(n).click();
            // muistettavan leikin vastausnapit tulevat puhelimeen vasta esityksen jälkeen
            await expect(p.getByTestId('puhelin').getByText('Katsokaa televisiota tarkasti!').and(p.locator(':not([role=status])'))).toHaveCount(0, { timeout: 30_000 });
            await p.waitForTimeout(kind === 'l-koe' ? 300 : 1000);
            if (await ruudunYli(p)) viat.push(`${laji} ${kind}: puhelinta pitää vierittää`);
            const yli = await p.locator('[data-paaalue]').first().evaluate((el) => {
              const raja = [...document.querySelectorAll<HTMLElement>('div')].find((x) => x.style.getPropertyValue('--tvh') === '7.2px')!.getBoundingClientRect();
              return [...el.children].some((x) => x.getBoundingClientRect().bottom > raja.bottom + 2);
            });
            if (yli) viat.push(`${laji} ${kind}: ei mahdu televisioon`);
            await p.waitForTimeout(500);
            viat.push(...(await axeViat(p)).map((x) => `${laji} ${kind}: ${x}`));
          }
        }
        await p.evaluate(() => { const c = (window as any).__leiri; if (c.state.input) c.vastaaHeti(); void c.next(); });
        await p.waitForTimeout(120);
      }
      if (!nahty.has('l-koe-reveal')) viat.push(`${laji}: ei päässyt loppuun`);
    }
  };
  await Promise.all([1, 2, 3, 4, 5, 6].map(kuvaa));
  expect(viat).toEqual([]);
});
