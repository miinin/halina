import { describe, expect, it } from 'vitest';
import { isSuspicious, normalizeText } from './index.ts';

describe('tekstit', () => {
  it('normalisointi', () => {
    expect(normalizeText('  Totuus,   0!! ')).toBe('totuus 0');
  });

  it('kirosanasuodatin merkitsee epäilyttävät', () => {
    expect(isSuspicious('vittu mikä')).toBe(true);
    expect(isSuspicious('F U C K')).toBe(true);
    expect(isSuspicious('saunakiuas')).toBe(false);
    expect(isSuspicious('cocktail')).toBe(false);
  });
});
