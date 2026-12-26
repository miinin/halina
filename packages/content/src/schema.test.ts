import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { BUILTIN_PACKS, leiriPerus } from './index.ts';

describe('sisältö', () => {
  it('jokaisessa pelissä on runsaasti tehtäviä, myös omassa paketissa', () => {
    const l = BUILTIN_PACKS[0].leiri;
    for (const k of ['visa', 'suurennus', 'piirra', 'sutkaus', 'kartta', 'lahin', 'huijari', 'eniten', 'mittari', 'poty', 'sanat', 'saannot'] as const) {
      expect(l[k].length, k).toBeGreaterThanOrEqual(40);
      expect(l[k].filter((x) => x.teema === 'omaPaketti').length, `${k} omaPaketti`).toBeGreaterThanOrEqual(14);
    }
  });

  it('sanapelien sanat ovat eri sanoja ja eri kuvia, ja jokaiselle sanalle ja paikalle on kuva', () => {
    const { sanat, paikat, poty } = leiriPerus;
    expect(new Set(sanat.map((x) => x.text)).size).toBe(sanat.length);
    expect(new Set(sanat.map((x) => x.pic)).size).toBe(sanat.length);
    expect(sanat.length).toBeGreaterThan(300);
    expect(new Set(paikat.map((x) => x.nimi)).size).toBe(24);
    const url = new URL('../../../apps/web/src/leiri/ikonit.json', import.meta.url);
    expect(existsSync(url)).toBe(true);
    const ikonit = JSON.parse(readFileSync(url, 'utf8')) as Record<string, string>;
    expect([...sanat, ...paikat].filter((x) => !ikonit[x.pic]).map((x) => x.pic)).toEqual([]);
    // Pötypuhe: vastaus ja pelin omat valheet mahtuvat ruudulle ja ovat kaikki eri asioita
    for (const q of poty) {
      expect(new Set([q.truth, ...q.talon].map((x) => x.toLowerCase())).size, q.prompt).toBe(4);
      for (const x of [q.truth, ...q.talon]) expect(x.length, x).toBeLessThanOrEqual(45);
    }
  });

  it('Salainen sääntö: säännöt ja kuvat ovat eri, mahtuvat nappiin, ja joka lajia riittää', () => {
    const { saannot } = leiriPerus;
    const ikonit = JSON.parse(readFileSync(new URL('../../../apps/web/src/leiri/ikonit.json', import.meta.url), 'utf8')) as Record<string, string>;
    expect(new Set(saannot.map((x) => x.text)).size).toBe(saannot.length);
    for (const x of saannot) {
      expect(ikonit[x.pic], x.pic).toBeTruthy();
      expect(x.text.length, x.text).toBeLessThanOrEqual(45);
    }
    for (const laji of ['liike', 'aani', 'sana', 'sisalto']) expect(saannot.filter((x) => x.laji === laji && !x.teema).length, laji).toBeGreaterThanOrEqual(20);
  });

  it('tunnukset ovat yksilöllisiä jokaisessa sisällössä', () => {
    for (const [k, v] of Object.entries(leiriPerus)) {
      if (!Array.isArray(v) || typeof v[0] !== 'object' || !('id' in v[0])) continue;
      const ids = (v as { id: string }[]).map((x) => x.id);
      expect(new Set(ids).size, k).toBe(ids.length);
    }
  });
});
