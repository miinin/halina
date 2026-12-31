import { describe, expect, it } from 'vitest';
import { herkkujaRinnakkain, KUVIA_RINNAKKAIN, nelionKoko } from './ruudukko.ts';

describe('pöydän ruudukko', () => {
  it('rivit ovat täysiä', () => {
    expect(20 % KUVIA_RINNAKKAIN).toBe(0);
    for (const n of [12, 18, 24]) expect(n % herkkujaRinnakkain(n)).toBe(0);
  });
  it('kaikki mahtuu aina, myös matalaan tilaan', () => {
    for (const w of [300, 360, 430, 900, 2000]) for (const h of [200, 330, 640, 1014]) for (const [n, cols] of [[20, KUVIA_RINNAKKAIN], ...[12, 18, 24].map((x) => [x, herkkujaRinnakkain(x)])]) {
      const koko = nelionKoko(w, h, n, 4, cols);
      const rivit = n / cols;
      expect(koko).toBeGreaterThan(0);
      expect(cols * koko + (cols - 1) * 4).toBeLessThanOrEqual(w);
      expect(rivit * koko + (rivit - 1) * 4).toBeLessThanOrEqual(h);
    }
  });
});
