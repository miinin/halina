import { describe, expect, it } from 'vitest';
import { onLeiriton, sarjanPelit } from '@halina/engine';
import { ehdota, luePlan } from './ohjelma.ts';
import { vapaaVari } from './shared.ts';

describe('seuraavan pelin ehdotukset', () => {
  it('pelaamattomat ensin, samaa sarjaa, eikä äsken pelattua', () => {
    const uudet = sarjanPelit('uudet');
    for (let s = -5; s < 20; s++) {
      const e = ehdota(['vakooja', 'pommi'], 8, s).map((x) => x.mode);
      expect(new Set(e).size).toBe(3);
      expect(e.every((m) => onLeiriton(m) && m !== 'vakooja' && m !== 'pommi')).toBe(true);
    }
    // kaikki pelattu: ne, joista on eniten aikaa
    expect(ehdota(uudet, 8).map((x) => x.mode)).toEqual(uudet.slice(0, 3));
    expect(ehdota(['kartta'], 4).every((x) => !onLeiriton(x.mode))).toBe(true);
  });
  it('vain pelejä, joihin pelaajat riittävät', () => {
    for (let s = 0; s < 9; s++) expect(ehdota([], 4, s).map((x) => x.mode)).not.toContain('ihmissusi');
    expect(ehdota([], 0)).toEqual([]);
  });
  it('rikkinäinen ohjelma hylätään ja määrät rajataan', () => {
    expect(luePlan('{')).toBeNull();
    expect(luePlan('[{"mode":"olematon","count":2},{"mode":"pommi","count":99}]')).toEqual([{ mode: 'pommi', count: 12 }]);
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
