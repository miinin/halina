import { createGame, JUHLA_MS, onLoppu, type GameState } from '@halina/engine';
import { describe, expect, it } from 'vitest';
import { loppuun, pack } from '../../../../packages/engine/src/testiapu.ts';
import { PUHETEKSTIT } from '../../scripts/puhe-tekstit.ts';
import { setAnimaatiot } from './animaatiot.ts';
import { ilmanJuhlaa, JUHLALAUSEET, JUHLAPUHE, juhlavaihe, voittajanLause } from './juhla.ts';
import { VARIT } from './joukkueet.ts';
import { puheavain } from './puhepalat.ts';

describe('palkintojenjako', () => {
  it('sijat paljastuvat kolmannesta ensimmäiseen ja voittaja ehtii näkyä', () => {
    for (const kesto of Object.values(JUHLA_MS))
      for (const sijat of [[3, 2, 1], [2, 1], [3, 1]]) {
        const nahty: number[][] = [];
        for (let t = 0; t <= kesto; t += 50) {
          const { nakyvat } = juhlavaihe(sijat, t, kesto);
          if (nakyvat.join() !== nahty.at(-1)?.join()) nahty.push(nakyvat);
        }
        expect(nahty).toEqual([[], ...sijat.map((_, i) => sijat.slice(0, i + 1))]);
        expect(juhlavaihe(sijat, kesto - 2000, kesto).nakyvat).toContain(1);
        // rummutus vain juuri ennen voittajaa
        expect(juhlavaihe(sijat, kesto * 0.5, kesto).jannitys).toBe(true);
        expect(juhlavaihe(sijat, kesto * 0.6, kesto).jannitys).toBe(false);
      }
    expect(JUHLA_MS.kokoelma).toBeLessThan(10_000);
  });
  it('kertoja sanoo valmiin tiimin nimen ja kaikista lauseista on äänite', () => {
    expect(voittajanLause(['Siniset'])).toBe('Siniset voittavat!');
    expect(voittajanLause(['Mökin sankarit'])).toBe(JUHLAPUHE.yksi);
    expect(voittajanLause(['Siniset', 'Punaiset'])).toBe(JUHLAPUHE.monta);
    expect(JUHLALAUSEET).toHaveLength(VARIT.length + 3);
    for (const x of JUHLALAUSEET) expect(PUHETEKSTIT.has(puheavain(x)), x).toBe(true);
  });
  it('jää väliin, kun animaatiot ovat pois', () => {
    const pelaajat = Object.fromEntries(['a', 'b', 'c'].map((u) => [u, { uid: u, name: u, avatar: 'fox', score: 0, alive: true, connected: true }]));
    const juhla = loppuun(createGame({ seed: 3, plan: [{ mode: 'harakka', count: 1 }], pack, players: pelaajat, yksin: true }), (g: GameState) => ({ a: { value: (g.modeState as any).q[(g.modeState as any).i].missing, ms: 100 } })).nahty.find((g) => g.stage === 'palkinnot')!;
    expect(juhla).toBeTruthy();
    setAnimaatiot(true);
    expect(ilmanJuhlaa(juhla).stage).toBe('palkinnot');
    setAnimaatiot(false);
    expect(ilmanJuhlaa(juhla).stage).toBe('podium');
    setAnimaatiot(true);
    expect(onLoppu('scoreboard')).toBe(false);
  });
});
