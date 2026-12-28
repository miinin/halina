import { describe, expect, it } from 'vitest';
import { createGame, createRng, kierroksia, porukanPisteet, teeVisa, type GameState, type PorukkaItem, type Visakohta } from './index.ts';
import { asti, loppuun, pack, pelaajat, peli } from './testiapu.ts';

const tila = (g: GameState) => g.modeState as { kyselyt: Record<string, PorukkaItem[]>; q: Visakohta[] };
const kysely = (seed = 1, l?: number[]) => asti(createGame({ seed, plan: [{ mode: 'porukka', count: 12 }], pack, players: pelaajat(l), aikuiset: true }), 'l-porukka-kysely');

describe('Meidän porukan visa', () => {
  it('jokainen saa omat kysymykset, lapsi vain valmiita vaihtoehtoja, ja yhteiset ovat kaikille samat', () => {
    for (let seed = 1; seed <= 15; seed++) {
      const g = kysely(seed);
      const k = tila(g).kyselyt;
      const omat = Object.values(k).flatMap((x) => x.filter((y) => y.laji !== 'moni').map((y) => y.id));
      expect(new Set(omat).size).toBe(omat.length);
      const yhteiset = Object.values(k).map((x) => x.filter((y) => y.laji === 'moni').map((y) => y.id).join());
      expect(new Set(yhteiset).size).toBe(1);
      for (const [u, x] of Object.entries(k)) {
        expect(x.length).toBeGreaterThanOrEqual(5);
        if (!u.startsWith('lapset')) continue;
        for (const y of x) expect([y.lapsi, y.laji === 'teksti', y.teema], y.prompt).toEqual([true, false, undefined]);
      }
      // lapsia mukana: aikuisten kysymyksiä ei ole kenelläkään
      expect(Object.values(k).flat().some((x) => x.teema)).toBe(false);
      // muiden kysymykset eivät näy omassa puhelimessa eikä televisiossa
      expect(Object.keys(g.phase!.secrets!)).toHaveLength(Object.keys(k).length);
      expect(JSON.stringify(g.phase!.view)).not.toContain('kysymykset');
    }
  });

  it('jokainen on kohteena yhtä monta kertaa, eikä näkymä paljasta vastausta', () => {
    for (let seed = 1; seed <= 10; seed++) {
      const { nahty, g } = loppuun(peli([{ mode: 'porukka', count: 12 }], seed));
      expect(g.stage).toBe('podium');
      const arvaa = nahty.filter((x) => x.phase!.view.kind === 'l-porukka-arvaa');
      const kerrat: Record<string, number> = {};
      for (const x of arvaa) {
        const k = tila(x).q[x.phase!.view.index as number];
        const nakyma = JSON.stringify(x.phase!.view);
        expect(nakyma).not.toContain('"oikea"');
        if (k.laji !== 'moni') kerrat[k.uid] = (kerrat[k.uid] ?? 0) + 1;
        if (k.laji === 'mita') expect(x.phase!.audience).not.toContain(k.uid);
        if (k.laji === 'kuka') {
          expect(x.phase!.view).not.toHaveProperty('uid');
          expect(x.phase!.audience).toContain(k.uid);
        }
      }
      expect(Object.keys(kerrat)).toHaveLength(6);
      expect(new Set(Object.values(kerrat)).size).toBe(1);
    }
  });

  it('visan pituus: kukaan ei jää ilman, eikä pienikään porukka kyllästy', () => {
    expect([kierroksia(12, 10), kierroksia(8, 10), kierroksia(12, 3), kierroksia(12, 5), kierroksia(18, 3)]).toEqual([1, 1, 3, 2, 3]);
  });

  it('ohitettu vastaus ei tule visaan, ja nimettömästä kysytään vain, jos vastaajia on vähintään kolme', () => {
    const valinta: PorukkaItem = { id: 'a', laji: 'valinta', prompt: 'A?', options: ['x', 'y'] };
    const teksti: PorukkaItem = { id: 'b', laji: 'teksti', prompt: 'B?' };
    const moni: PorukkaItem = { id: 'c', laji: 'moni', prompt: 'valehdellut ikäsi', muista: 'valehdellut ikänsä' };
    const raju: PorukkaItem = { ...valinta, id: 'd', teema: 'aikuiset' };
    const rng = createRng({ rngState: 3 });
    const k = { u1: [teksti, valinta, moni], u2: [valinta, teksti, moni], u3: [raju, teksti, moni] };
    const v = { u1: ['', 1, true], u2: [0, 'KAKKU ON hyvää...', false], u3: [1, 'Sauna', true] };
    const q = teeVisa(k, v, 8, rng);
    expect(q.filter((x) => x.laji === 'mita' && x.uid === 'u1')).toEqual([{ laji: 'mita', uid: 'u1', prompt: 'A?', options: ['x', 'y'], oikea: 1 }]);
    expect(q.filter((x) => x.laji === 'kuka').map((x) => x.vastaus).sort()).toEqual(['Kakku on hyvää', 'Sauna']);
    expect(q.filter((x) => x.laji === 'moni')).toEqual([{ laji: 'moni', prompt: 'Kuinka moni teistä on valehdellut ikänsä?', oikea: 2, kaikki: 3 }]);
    // lapsi liittyi kyselyn aikana: aikuisten kysymys jää pois
    expect(teeVisa(k, v, 8, rng, true).some((x) => x.teema)).toBe(false);
    expect(teeVisa({ u1: k.u1, u2: k.u2 }, { u1: v.u1, u2: v.u2 }, 8, rng).some((x) => x.laji === 'moni')).toBe(false);
  });

  it('pisteet: arvaaja osumasta, kohde siitä, miten moni tunsi hänet, eikä omasta arvauksesta saa mitään', () => {
    const kuka: Visakohta = { laji: 'kuka', uid: 'a', prompt: '', vastaus: 'x' };
    expect(porukanPisteet(kuka, { a: 'a', b: 'a', c: 'a', d: 'b' })).toEqual({ a: 30, b: 50, c: 50, d: 0 });
    expect(porukanPisteet(kuka, { a: 'a' })).toEqual({ a: 0 });
    const moni: Visakohta = { laji: 'moni', prompt: '', oikea: 4, kaikki: 10 };
    const p = porukanPisteet(moni, { a: 4, b: 5, c: 3, d: 9 });
    expect(p.a).toBe(50);
    expect(p.b).toBe(p.c);
    expect(p.b).toBeGreaterThan(0);
    expect(p.d).toBe(0);
  });
});

it('Meidän porukan visan kysymykset: vaihtoehdot ovat eri ja mahtuvat nappiin, ja lapsille riittää omia', () => {
  const { porukka } = pack.leiri!;
  expect(new Set(porukka.map((x) => x.prompt)).size).toBe(porukka.length);
  for (const x of porukka) {
    if (x.laji === 'moni') expect(x.prompt, x.prompt).not.toMatch(/[?.]$/);
    else expect(x.prompt, x.prompt).toMatch(/\?$/);
    expect(x.laji === 'valinta').toBe(!!x.options);
    if (!x.options) continue;
    expect(new Set(x.options).size, x.prompt).toBe(4);
    for (const o of x.options) expect(o.length, o).toBeLessThanOrEqual(42);
  }
  const n = (laji: string, f: (x: PorukkaItem) => unknown) => porukka.filter((x) => x.laji === laji && f(x)).length;
  // viisi lasta ja kolme kysymystä kullekin
  expect(n('valinta', (x) => x.lapsi)).toBeGreaterThanOrEqual(24);
  expect(n('moni', (x) => x.lapsi)).toBeGreaterThanOrEqual(15);
  expect(n('teksti', (x) => !x.teema)).toBeGreaterThanOrEqual(30);
});
