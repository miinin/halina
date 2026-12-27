import { describe, expect, it } from 'vitest';
import { createRng } from './util.ts';
import { bottiPiirros, onPiirros, pakkaa, pura, type Veto } from './modes/leiri/piirros.ts';

describe('piirros', () => {
  const vedot: Veto[] = [
    { c: 0, p: [[0, 0], [255, 255]] },
    { c: 7, p: [[10, 20]] },
    { c: 3, p: [[1, 2], [3, 4], [5, 6]], t: 'paksu' },
    { c: 5, p: [[100, 120]], t: 'taytto' },
  ];
  it('ohut ja paksu kynä sekä täyttö säilyvät pakkauksessa', () => {
    const s = pakkaa(vedot);
    expect(onPiirros(s)).toBe(true);
    expect(pura(s)).toEqual(vedot);
  });
  it('täyttö on aina yksi piste, ja vanhat piirrokset kelpaavat', () => {
    expect(pakkaa([{ c: 1, p: [[1, 1], [2, 2]], t: 'taytto' }])).toBe('B0101');
    expect(onPiirros('0aabbccdd;30102')).toBe(true);
    for (const huono of ['', 'B01010202', '9aabb', 'i0101', '0aab', '0aabb;', 'Aaabb;<svg>']) expect(onPiirros(huono), huono).toBe(false);
  });
  it('botin piirros kelpaa', () => {
    expect(onPiirros(bottiPiirros(createRng({ rngState: 1 })))).toBe(true);
  });
});
