import { describe, expect, it } from 'vitest';
import { KATEGORIAN_PELIT } from '@halina/engine';
import { ehdota, ehdotusLuokka, luePlan, lueValinta } from './ohjelma.ts';
import { vapaaVari } from './shared.ts';

describe('seuraavan pelin ehdotukset', () => {
  it('pelaamattomat ensin, samaa luokkaa, eikä äsken pelattua', () => {
    const yksin = KATEGORIAN_PELIT.yksin;
    for (let s = -5; s < 20; s++) {
      const e = ehdota(['vakooja', 'aalto'], 8, s, 'yksin', 'yksin').map((x) => x.mode);
      expect(new Set(e).size).toBe(3);
      expect(e.every((m) => (yksin as string[]).includes(m) && m !== 'vakooja' && m !== 'aalto')).toBe(true);
    }
    // kaikki pelattu: ne, joista on eniten aikaa
    expect(ehdota(yksin, 8, 0, 'yksin', 'yksin').map((x) => x.mode)).toEqual(yksin.slice(0, 3));
    expect(ehdota(['kartta'], 4).every((x) => (KATEGORIAN_PELIT.tiimi as string[]).includes(x.mode))).toBe(true);
  });
  it('yhteistyöpelien loputtua ehdotetaan yksinpelejä', () => {
    const e = ehdota(['pommi'], 2, 0, 'yhteistyo', 'yksin').map((x) => x.mode);
    expect(e).toHaveLength(3);
    expect(e).not.toContain('pommi');
    expect(ehdotusLuokka('kokoelma', 'pommi', 'yksin')).toBe('yhteistyo');
    expect(ehdotusLuokka('kokoelma', 'kartta', 'tiimi')).toBe('tiimi');
    expect(ehdotusLuokka('kaikki', 'pommi', 'yksin')).toBe('yhteistyo');
    expect(ehdotusLuokka('kaikki', 'kartta', 'yksin')).toBe('yksin');
    expect(ehdotusLuokka('lapset', 'kartta', 'tiimi')).toBe('lapset');
  });
  it('vain pelejä, joihin pelaajat riittävät', () => {
    for (let s = 0; s < 9; s++) expect(ehdota([], 4, s, 'yksin', 'yksin').map((x) => x.mode)).not.toContain('ihmissusi');
    expect(ehdota([], 0)).toEqual([]);
  });
  it('rikkinäinen ohjelma hylätään ja määrät rajataan', () => {
    expect(luePlan('{')).toBeNull();
    expect(lueValinta('{"plan":3}')).toBeNull();
    expect(lueValinta('{"plan":[{"mode":"pommi","count":2}],"tapa":"x","kategoria":"yhteistyo"}')).toEqual({ plan: [{ mode: 'pommi', count: 2 }], tapa: 'tiimi', kategoria: 'yhteistyo' });
    expect(luePlan('[{"mode":"olematon","count":2},{"mode":"pommi","count":99}]')).toEqual([{ mode: 'pommi', count: 30 }]);
  });
});

describe('värin valinta', () => {
  it('oma väri säilyy, jos se on vapaa; muuten tulee joku vapaa', () => {
    expect(vapaaVari(['fox', 'cat'], 'owl')).toBe('owl');
    const v = vapaaVari(['fox', 'cat'], 'fox');
    expect(['fox', 'cat']).not.toContain(v);
    expect(vapaaVari([], 'olematon')).not.toBe('olematon');
  });
});
