import { describe, expect, it } from 'vitest';
import { BUILTIN_PACKS, leiriPerus } from './index.ts';

describe('sisältö', () => {
  it('jokaisessa pelissä on runsaasti tehtäviä, myös omassa paketissa', () => {
    const l = BUILTIN_PACKS[0].leiri;
    for (const k of ['visa', 'suurennus', 'piirra', 'nayttele', 'sutkaus', 'kartta', 'lahin', 'huijari', 'eniten', 'mittari', 'paitaideat'] as const) {
      expect(l[k].length, k).toBeGreaterThanOrEqual(40);
      expect(l[k].filter((x) => x.teema === 'omaPaketti').length, `${k} omaPaketti`).toBeGreaterThanOrEqual(14);
    }
  });

  it('tunnukset ovat yksilöllisiä jokaisessa sisällössä', () => {
    for (const [k, v] of Object.entries(leiriPerus)) {
      if (!Array.isArray(v) || typeof v[0] !== 'object' || !('id' in v[0])) continue;
      const ids = (v as { id: string }[]).map((x) => x.id);
      expect(new Set(ids).size, k).toBe(ids.length);
    }
  });
});
