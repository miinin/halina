import { describe, expect, it } from 'vitest';
import { createGame, LEIRIPELIT, vaatiiTiimit, type LeiriModeId } from '@halina/engine';
import { loppuun, pack, pelaajat, aikuisina } from '../../../../packages/engine/src/testiapu.ts';
import { jatkoaika } from './jatkuu.ts';
import { PELIN_AANET, TEHOSTEET, vaiheenAani } from './tehosteet.ts';

const PELOTTAVAT = ['kello', 'kellot', 'ovi', 'askeleet', 'koputus', 'kirves', 'ukkonen', 'sydan', 'urut', 'varis', 'aave', 'susi', ...TEHOSTEET.filter((n) => /^(kirkaisu|kuiskaus)/.test(n))];

describe('pelien omat äänet', () => {
  it.each(LEIRIPELIT)('%s: äänet tunnetaan, kaikki ovat käytössä ja puhe ehtii alkaa ennen kuin peli jatkuu', (mode: LeiriModeId) => {
    const kaytetyt = new Set<string>();
    // Kuoppajaisvisassa ja Susijahdissa osa äänistä kuuluu vain harvoin
    for (let seed = 1; seed <= (mode === 'verivisa' ? 40 : 12); seed++) {
      const players = mode === 'verivisa' ? aikuisina(pelaajat([2, 2, 1])) : pelaajat([3, 3, 2]);
      for (const g of loppuun(createGame({ seed, plan: [{ mode, count: mode === 'verivisa' ? 9 : 3 }], pack, players, yksin: !vaatiiTiimit(mode) })).nahty) {
        const v = g.phase!.view as Record<string, any>;
        if (v.kind === 'podium') continue;
        const k = vaiheenAani(v, g.step + seed);
        // jokainen peli alkaa omalla äänellään
        if (v.kind === 'intro') expect(k).not.toBeNull();
        if (!k) continue;
        for (const [n, voima] of k.soi) {
          expect(TEHOSTEET).toContain(n);
          expect(PELIN_AANET[mode], v.kind).toContain(n);
          expect(voima).toBeLessThanOrEqual(mode === 'verivisa' ? 1 : 0.7);
          kaytetyt.add(n);
        }
        // ennen puhetta kuunnellaan saman verran kaikilla vuoroilla
        expect(vaiheenAani(v, 0)!.puhe).toBe(k.puhe);
        const aika = jatkoaika(g);
        if (aika) expect(k.puhe, v.kind).toBeLessThan(aika / 2);
      }
    }
    expect(PELIN_AANET[mode].filter((n) => !kaytetyt.has(n))).toEqual([]);
  });
  it('pelottavat äänet kuuluvat vain Kuoppajaisvisaan ja Susijahtiin', () => {
    for (const mode of LEIRIPELIT.filter((m) => m !== 'verivisa' && m !== 'ihmissusi')) expect(PELIN_AANET[mode].filter((n) => PELOTTAVAT.includes(n)), mode).toEqual([]);
    expect(PELIN_AANET.ihmissusi.filter((n) => /^(kirkaisu|kuiskaus|aave|kirves)/.test(n))).toEqual([]);
  });
  it('jokainen ääni on jonkin pelin käytössä', () => {
    const kaikki = new Set(Object.values(PELIN_AANET).flat());
    expect(TEHOSTEET.filter((n) => !kaikki.has(n))).toEqual([]);
  });
  it('lopputuloksissa taputetaan vain, jos palkintoja ei ole jo juhlittu', () => {
    expect(vaiheenAani({ kind: 'podium' })?.lisaksi).toBe(true);
    expect(vaiheenAani({ kind: 'podium', juhlittu: true })).toBeNull();
    expect(vaiheenAani({ kind: 'scoreboard' })).toBeNull();
  });
});
