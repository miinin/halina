import { LEIRIPELIT, pelaajiaVahintaan } from '@halina/engine';
import { describe, expect, it } from 'vitest';
import { pelinTapa, suodata, TYHJA, TYYLIT } from './suodatin.ts';

const hae = (haku: string) => suodata('kaikki', { ...TYHJA, haku });

describe('pelien haku ja rajaukset', () => {
  it('ilman rajauksia Kaikki näyttää jokaisen pelin', () => expect(suodata('kaikki', TYHJA)).toEqual(LEIRIPELIT));
  it('haku ei välitä ääkkösistä ja löytää myös vanhat nimet ja esikuvat', () => {
    expect(hae('pöty')).toEqual(['potypuhe']);
    expect(hae('POTY')).toEqual(['potypuhe']);
    expect(hae('spyfall')).toEqual(['vakooja']);
    expect(hae('codenames')).toEqual(['peitesanat']);
    expect(hae('kissa ja koira')).toEqual([]);
  });
  it('pelaajamäärä: kahdelle ei tarjota Sanasotaa, kolmelle tarjotaan', () => {
    expect(suodata('kaikki', { ...TYHJA, pelaajia: 2 })).not.toContain('sutkaus');
    expect(suodata('kaikki', { ...TYHJA, pelaajia: 3 })).toContain('sutkaus');
    expect(suodata('tiimi', { ...TYHJA, pelaajia: 3 })).not.toContain('sutkaus');
    expect(suodata('kaikki', { ...TYHJA, pelaajia: 6 })).toHaveLength(LEIRIPELIT.length);
  });
  it('kestoluokat jakavat pelit ilman päällekkäisyyttä, ja jokaisessa on pelejä', () => {
    const k = (['lyhyt', 'keski', 'pitka'] as const).map((kesto) => suodata('kaikki', { ...TYHJA, kesto }));
    expect(k.flat().sort()).toEqual([...LEIRIPELIT].sort());
    for (const x of k) expect(x.length).toBeGreaterThan(2);
  });
  it('jokaisella pelillä on tyyli', () => expect(LEIRIPELIT.filter((m) => !Object.values(TYYLIT).some((x) => x.includes(m)) && m !== 'pommi')).toEqual([]));
  it('kolmella pelaajalla Sanasota pelataan jokainen itse, neljällä valitulla tavalla', () => {
    expect(pelinTapa('sutkaus', 'kaikki', 'tiimi', 3)).toBe('yksin');
    expect(pelinTapa('sutkaus', 'kaikki', 'tiimi', 4)).toBe('tiimi');
    expect(pelinTapa('sutkaus', 'tiimi', 'yksin', 3)).toBe('tiimi');
    expect(pelaajiaVahintaan('sutkaus', 'tiimi')).toBe(4);
  });
});
