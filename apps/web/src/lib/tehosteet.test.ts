import { describe, expect, it } from 'vitest';
import { createGame } from '@halina/engine';
import { loppuun, pack, pelaajat, aikuisina } from '../../../../packages/engine/src/testiapu.ts';
import { jatkoaika } from './jatkuu.ts';
import { kauhu, TEHOSTEET } from './tehosteet.ts';

describe('kauhuäänet', () => {
  it('jokaisella Kuoppajaisvisan vaiheella on tunnettu ääni, ja puhe ehtii alkaa ennen kuin peli jatkuu', () => {
    const kaytetyt = new Set<string>();
    for (let seed = 1; seed <= 12; seed++) {
      for (const g of loppuun(createGame({ seed, plan: [{ mode: 'verivisa', count: 9 }], pack, players: aikuisina(pelaajat([2, 2, 1])), yksin: true })).nahty) {
        const v = g.phase!.view as Record<string, any>;
        const k = kauhu(v, g.step);
        if (!k) continue;
        for (const [n, voima] of k.soi) {
          expect(TEHOSTEET).toContain(n);
          expect(voima).toBeLessThanOrEqual(1);
          kaytetyt.add(n);
        }
        const aika = jatkoaika(g);
        if (aika) expect(k.puhe, v.kind).toBeLessThan(aika / 2);
      }
    }
    expect(TEHOSTEET.filter((n) => !kaytetyt.has(n))).toEqual([]);
  });
  it('muut pelit eivät saa kauhuääniä', () => {
    for (const kind of ['l-koe', 'l-ovi', 'scoreboard', 'podium']) expect(kauhu({ kind })).toBeNull();
    expect(kauhu({ kind: 'intro', mode: 'kummitus' })).toBeNull();
  });
});
