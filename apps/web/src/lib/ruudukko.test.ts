import { describe, expect, it } from 'vitest';
import { nelionKoko, parasRuudukko } from './ruudukko.ts';

describe('kuvapelin ruudukko', () => {
  it('puhelimen neljä rinnakkain mahtuu aina, myös matalaan tilaan', () => {
    for (const w of [320, 390, 430]) for (const h of [224, 330, 520]) {
      const koko = nelionKoko(w, h, 20, 3, 4);
      expect(4 * koko + 9).toBeLessThanOrEqual(w);
      expect(5 * koko + 12).toBeLessThanOrEqual(h);
    }
  });
  it('televisiossa viisi ja ekstraleveässä seitsemän rinnakkain', () => {
    expect(parasRuudukko(1268 - 400, 654, 20, 6).cols).toBe(5);
    expect(parasRuudukko(2540 - 530, 1014, 20, 6).cols).toBe(7);
  });
  it('kaikki kuvat mahtuvat aina', () => {
    for (const w of [300, 360, 900, 1600]) for (const h of [200, 330, 640, 1000]) for (const n of [12, 20, 24]) {
      const { cols, koko } = parasRuudukko(w, h, n, 4);
      const rivit = Math.ceil(n / cols);
      expect(koko).toBeGreaterThan(0);
      expect(cols * koko + (cols - 1) * 4).toBeLessThanOrEqual(w);
      expect(rivit * koko + (rivit - 1) * 4).toBeLessThanOrEqual(h);
    }
  });
});
