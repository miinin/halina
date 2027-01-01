import { describe, expect, it } from 'vitest';
import { AIKUISTEN_PELIT, aikuistenKarki, DEFAULT_COUNTS, KATEGORIAN_PELIT, onVakiomittainen, PLAN_TEMPLATES, tarvitseeLeirit, vaatiiTiimit, vakiomitat } from '@halina/engine';
import { ehdota, ehdotusLuokka, luePlan, lueValinta, pelikerrat } from './ohjelma.ts';
import { lueUni, vapaaVari } from './shared.ts';

describe('seuraavan pelin ehdotukset', () => {
  it('pelaamattomat ensin, samaa luokkaa, eikä äsken pelattua', () => {
    const bluffi = KATEGORIAN_PELIT.bluffi.filter((m) => !vaatiiTiimit(m));
    for (let s = -5; s < 20; s++) {
      const e = ehdota(['aalto', 'vakooja'], 8, s, 'bluffi', 'yksin').map((x) => x.mode);
      expect(new Set(e).size).toBe(3);
      expect(e.every((m) => (bluffi as string[]).includes(m) && m !== 'vakooja')).toBe(true);
    }
    // kaikki pelattu: ne, joista on eniten aikaa
    expect(ehdota(bluffi, 8, 0, 'bluffi', 'yksin').map((x) => x.mode)).toEqual(bluffi.slice(0, 3));
    // tiimipelin jälkeen jatketaan samoilla tiimeillä, yksin pelatessa ei tarjota pelejä, joihin tarvitaan tiimit
    for (let s = 0; s < 9; s++) {
      expect(ehdota(['kartta'], 4, s, 'visailu').every((x) => tarvitseeLeirit(x.mode))).toBe(true);
      expect(ehdota([], 8, s, 'bluffi', 'yksin').some((x) => vaatiiTiimit(x.mode))).toBe(false);
    }
  });
  it('K-18-peliä ei ehdoteta, kun mukana on lapsi', () => {
    const muut = KATEGORIAN_PELIT.visailu.filter((m) => m !== 'verivisa');
    // muut on jo pelattu, joten pelaamaton Kuoppajaisvisa olisi ehdotuksista ensimmäinen
    expect(ehdota(muut, 8, 0, 'visailu', 'yksin')[0].mode).toBe('verivisa');
    expect(ehdota(muut, 8, 0, 'visailu', 'yksin', false, true).map((x) => x.mode)).not.toContain('verivisa');
  });
  it('kun luokan pelit eivät riitä, ehdotetaan muita, mutta ei K-18-peliä', () => {
    expect(ehdota(['sammakko'], 2, 0, 'lapset', 'yksin')).toHaveLength(3);
    for (let s = 0; s < 30; s++) expect(ehdota([], 2, s, 'bluffi', 'yksin').map((x) => x.mode)).not.toContain('verivisa');
    const e = ehdota(['pommi'], 2, 0, 'yhteistyo', 'yksin').map((x) => x.mode);
    expect(e).toHaveLength(3);
    expect(e).not.toContain('pommi');
    expect(ehdotusLuokka('kokoelma', 'pommi')).toBe('yhteistyo');
    expect(ehdotusLuokka('kokoelma', 'tasovisa')).toBe('visailu');
    expect(ehdotusLuokka('kaikki', 'sutkaus')).toBe('hauskanpito');
    expect(ehdotusLuokka('visailu', 'sammakko')).toBe('visailu');
    // vanhan version luokka ei kaada mitään
    expect(lueValinta('{"plan":[],"tapa":"tiimi","kategoria":"tiimi"}')?.kategoria).toBe('kaikki');
  });
  it('vain pelejä, joihin pelaajat riittävät', () => {
    for (let s = 0; s < 9; s++) expect(ehdota([], 4, s, 'bluffi', 'yksin').map((x) => x.mode)).not.toContain('ihmissusi');
    expect(ehdota([], 0)).toEqual([]);
  });
  it('rikkinäinen ohjelma hylätään ja määrät rajataan', () => {
    expect(luePlan('{')).toBeNull();
    expect(lueValinta('{"plan":3}')).toBeNull();
    expect(lueValinta('{"plan":[{"mode":"pommi","count":2}],"tapa":"x","kategoria":"yhteistyo"}')).toEqual({ plan: [{ mode: 'pommi', count: 2 }], tapa: 'tiimi', kategoria: 'yhteistyo' });
    expect(luePlan('[{"mode":"olematon","count":2},{"mode":"pommi","count":99}]')).toEqual([{ mode: 'pommi', count: 30 }]);
  });
});

describe('vakiomittaiset pelit', () => {
  it('pituutta ei voi muuttaa: outo määrä korjautuu, muiden pelien määrä säilyy', () => {
    expect(luePlan('[{"mode":"verivisa","count":1},{"mode":"kolme","count":30},{"mode":"mittari","count":9}]')).toEqual([
      { mode: 'verivisa', count: DEFAULT_COUNTS.verivisa }, { mode: 'kolme', count: DEFAULT_COUNTS.kolme }, { mode: 'mittari', count: 9 },
    ]);
  });
  it('valmiin kokoelman oma pituus säilyy, vaikka muiden pelien kierroksia muutetaan', () => {
    for (const { plan } of PLAN_TEMPLATES) {
      expect(luePlan(JSON.stringify(plan))).toEqual(plan);
      const pidempi = vakiomitat(plan.map((x) => ({ ...x, count: x.count + 1 })));
      pidempi.forEach((x, i) => expect(x.count).toBe(plan[i].count + (onVakiomittainen(x.mode) ? 0 : 1)));
    }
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

describe('lapset ovat nukkumassa', () => {
  it('ehdottaa ensin pelejä, joissa on omat tehtävät aikuisille', () => {
    for (let s = 0; s < 9; s++) {
      const e = ehdota([], 4, s, 'hauskanpito', 'tiimi', true).map((x) => x.mode);
      expect(e).toHaveLength(3);
      expect(e.every((m) => (AIKUISTEN_PELIT as string[]).includes(m)), e.join()).toBe(true);
    }
    // illan aikana jo pelattu peli ei nouse kärkeen uudestaan
    expect(ehdota(['sutkaus', 'kartta'], 4, 0, 'hauskanpito', 'tiimi', true).map((x) => x.mode)).not.toContain('sutkaus');
  });
  it('kärkeen nousevat pelit eivät katoa eivätkä monistu', () => {
    const kaikki = KATEGORIAN_PELIT.hauskanpito;
    const k = aikuistenKarki(kaikki);
    expect([...k].sort()).toEqual([...kaikki].sort());
    expect(k[0]).toBe(AIKUISTEN_PELIT.find((m) => kaikki.includes(m)));
  });
  it('erottaa nukkuvan lapsen pelistä poistetusta', () => {
    expect(lueUni(JSON.stringify({ nimi: 'Eetu', avatar: 'fox', pelit: 2, muistot: [] }))?.nimi).toBe('Eetu');
    for (const x of [true, null, undefined, 'true', 'null', '{}', 'roskaa']) expect(lueUni(x), String(x)).toBeNull();
  });
});

describe('illan pelit', () => {
  it('sama peli lasketaan joka kerralta ja eniten pelattu on ensin', () => {
    expect(pelikerrat([])).toEqual([]);
    expect(pelikerrat(['eniten', 'kartta', 'eniten', 'pommi', 'poistettu-peli'])).toEqual([{ mode: 'eniten', n: 2 }, { mode: 'pommi', n: 1 }, { mode: 'kartta', n: 1 }]);
  });
});
