import { describe, expect, it } from 'vitest';
import { hamaryys, onTalvi } from './ilta.ts';

const klo = (kk: number, h: number, min = 0) => hamaryys(new Date(2026, kk - 1, 15, h, min));

describe('Mansikkaniemen ilta', () => {
  it('hämärtyy vähitellen, talvella aikaisemmin kuin kesällä ja aamulla on taas valoisaa', () => {
    expect([15, 17, 19.5, 22, 23].map((h) => klo(12, Math.floor(h), (h % 1) * 60))).toEqual([0, 0, 0.5, 1, 1]);
    expect([17, 19, 23].map((h) => klo(7, h))).toEqual([0, 0, 0.8]);
    expect([klo(12, 2), klo(7, 2), klo(12, 9)]).toEqual([1, 1, 0]);
  });
  it('talvi on joulukuusta helmikuuhun', () => {
    expect(Array.from({ length: 12 }, (_, i) => i + 1).filter((kk) => onTalvi(new Date(2026, kk - 1, 15)))).toEqual([1, 2, 12]);
  });
});
