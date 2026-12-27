import { describe, expect, it } from 'vitest';
import { jaaLeirit, pelaavat, sijoitaUudet } from './joukkueet.ts';

const vaki = (lapsia: number, aikuisia: number) =>
  Object.fromEntries([...Array.from({ length: lapsia }, (_, i) => [`l${i}`, { lapsi: true }]), ...Array.from({ length: aikuisia }, (_, i) => [`a${i}`, { lapsi: false }])]) as Record<string, { lapsi: boolean; team?: string }>;
const koot = (jako: Record<string, string>) => {
  const n: Record<string, number> = {};
  for (const x of Object.values(jako)) n[x] = (n[x] ?? 0) + 1;
  return Object.values(n).sort((a, b) => b - a);
};

describe('leirien jako', () => {
  it('lapset ja aikuiset omiin leireihinsä, ja leirejä on aina vähintään kaksi', () => {
    for (let l = 0; l <= 8; l++)
      for (let a = 0; a <= 10; a++) {
        const p = vaki(l, a);
        const jako = jaaLeirit(p, 7);
        if (l + a < 2) {
          expect(jako).toEqual({});
          continue;
        }
        expect(Object.keys(jako)).toHaveLength(l + a);
        expect(koot(jako).length).toBeGreaterThan(1);
        for (const x of new Set(Object.values(jako))) {
          const jasenet = Object.keys(p).filter((u) => jako[u] === x);
          expect(new Set(jasenet.map((u) => p[u].lapsi)).size).toBe(1);
        }
      }
  });
  it('koot ovat järkeviä', () => {
    expect(koot(jaaLeirit(vaki(0, 4), 1))).toEqual([2, 2]);
    expect(koot(jaaLeirit(vaki(2, 2), 1))).toEqual([2, 2]);
    expect(koot(jaaLeirit(vaki(2, 4), 1))).toEqual([2, 2, 2]);
    expect(koot(jaaLeirit(vaki(1, 2), 1))).toEqual([2, 1]);
    expect(koot(jaaLeirit(vaki(1, 3), 1))).toEqual([2, 1, 1]);
    expect(koot(jaaLeirit(vaki(0, 6), 1))).toEqual([2, 2, 2]);
  });
  it('tiimien määrän voi valita, eikä yksikään tiimi jää tyhjäksi', () => {
    for (let l = 0; l <= 6; l++)
      for (let a = 0; a <= 8; a++)
        for (let maara = 2; maara <= 5; maara++)
          for (const lapsetOmaan of [true, false]) {
            if (l + a < 2) continue;
            const p = vaki(l, a);
            const jako = jaaLeirit(p, 11, { maara, lapsetOmaan });
            expect(Object.keys(jako)).toHaveLength(l + a);
            expect(koot(jako)).toHaveLength(Math.min(maara, l + a));
            if (!lapsetOmaan) expect(koot(jako)[0] - koot(jako).at(-1)!).toBeLessThanOrEqual(1);
          }
  });
  it('jako pysyy samana, kunnes siemen vaihtuu', () => {
    const p = vaki(0, 6);
    expect(jaaLeirit(p, 3)).toEqual(jaaLeirit(p, 3));
    expect(new Set([1, 2, 3, 4, 5].map((s) => JSON.stringify(jaaLeirit(p, s)))).size).toBeGreaterThan(1);
  });
  it('myöhässä tullut menee sopivaan leiriin, eikä muita siirretä', () => {
    const p = { ...vaki(2, 3) };
    for (const [u, x] of Object.entries({ l0: 'keltainen', l1: 'keltainen', a0: 'pinkki', a1: 'pinkki', a2: 'turkoosi' })) p[u] = { ...p[u], team: x };
    expect(sijoitaUudet({ ...p, uusi: { lapsi: true } })).toEqual({ uusi: 'keltainen' });
    expect(sijoitaUudet({ ...p, uusi: { lapsi: false } })).toEqual({ uusi: 'turkoosi' });
    expect(sijoitaUudet({ a: { team: 'pinkki' }, b: {} })).toEqual({ b: 'keltainen' });
    expect(sijoitaUudet(p)).toEqual({});
  });
  it('lasten leiri on se, jossa yli puolet on lapsia', () => {
    expect(pelaavat(null, [{ team: 'pinkki', lapsi: true }, { team: 'pinkki', lapsi: false }])[0].level).toBe('adults');
    expect(pelaavat(null, [{ team: 'pinkki', lapsi: true }])[0].level).toBe('kids');
    // esimerkkileireillä ei ole pelaajien tietoa
    expect(pelaavat({ pinkki: { taso: 'kids' } }, [{ team: 'pinkki' }])[0].level).toBe('kids');
  });
});
