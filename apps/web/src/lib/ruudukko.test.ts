import { describe, expect, it } from 'vitest';
import { parasRuudukko } from './ruudukko.ts';

describe('kuvapelin ruudukko', () => {
  it('televisiossa viisi, pystyssä olevassa puhelimessa neljä ja ekstraleveässä seitsemän rinnakkain', () => {
    expect(parasRuudukko(1268 - 400, 654, 20, 6).cols).toBe(5);
    expect(parasRuudukko(390, 520, 20, 3).cols).toBe(4);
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
