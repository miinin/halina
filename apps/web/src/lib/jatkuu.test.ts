import type { GameState } from '@halina/engine';
import { beforeEach, describe, expect, it } from 'vitest';
import { jatkoaika, jatketaanko, setAutomaatti, suojattu, tauolle, tauolta } from './jatkuu.ts';
import { lobbyState, type StateRow } from './shared.ts';

const peli = (view: Record<string, unknown>, lisa: Record<string, unknown> = {}, stage = 'round') => ({ stage, phase: { name: 'x', input: null, durationMs: 0, audience: 'all', view, ...lisa } }) as unknown as GameState;
const tila = (x: Partial<StateRow>): StateRow => ({ ...lobbyState(), stepKey: 'a', stage: 'round', startedAt: 1000, jatkoMs: 14_000, jatkuu: 15_000, ...x });

describe('peli jatkuu itsestään', () => {
  beforeEach(() => setAutomaatti(true));
  it('vain vaiheet, joissa ei vastata eikä kello käy', () => {
    expect(jatkoaika(peli({ kind: 'l-mittari-reveal' }))).toBeGreaterThanOrEqual(10_000);
    expect(jatkoaika(peli({ kind: 'l-mittari-guess' }, { input: 'number' }))).toBe(0);
    expect(jatkoaika(peli({ kind: 'l-harakka-look' }, { durationMs: 9000 }))).toBe(0);
    expect(jatkoaika(peli({ kind: 'podium' }, {}, 'podium'))).toBe(0);
  });
  it('ohjeisiin ja pitkiin selityksiin varataan lukuaikaa, mutta ei loputtomasti', () => {
    expect(jatkoaika(peli({ kind: 'intro', mode: 'ihmissusi' }, {}, 'intro'))).toBeGreaterThan(20_000);
    const lyhyt = jatkoaika(peli({ kind: 'l-visa-reveal' }));
    expect(jatkoaika(peli({ kind: 'l-visa-reveal', fakta: 'sana '.repeat(20) }))).toBeGreaterThan(lyhyt + 5000);
    expect(jatkoaika(peli({ kind: 'l-visa-reveal', fakta: 'sana '.repeat(900) }))).toBeLessThanOrEqual(lyhyt + 14_000);
  });
  it('aika kuluu loppuun vain, kun tauko ei ole päällä ja asetus on päällä', () => {
    expect(jatketaanko(tila({}), 14_000)).toBe(false);
    expect(jatketaanko(tila({}), 15_001)).toBe(true);
    expect(jatketaanko(tila({ paused: true }), 15_001)).toBe(false);
    expect(jatketaanko(tila({ jatkoMs: 0, jatkuu: 0 }), 15_001)).toBe(false);
    setAutomaatti(false);
    expect(jatketaanko(tila({}), 15_001)).toBe(false);
  });
  it('tauko säilyttää jäljellä olevan ajan, ja tauon jälkeen on aina hetki aikaa', () => {
    const t = tauolle(tila({}), 5000);
    expect(t).toEqual({ paused: true, remainingMs: 10_000 });
    expect(tauolta(tila(t), 100_000)).toMatchObject({ paused: false, jatkuu: 110_000, deadline: 0, startedAt: 1000 });
    expect(tauolta(tila({ paused: true, remainingMs: 10 }), 100_000).jatkuu).toBe(104_000);
    // kellollinen vaihe: aloitusaika siirtyy tauon verran
    expect(tauolta(tila({ paused: true, durationMs: 60_000, remainingMs: 20_000, jatkoMs: 0 }), 100_000)).toMatchObject({ deadline: 120_000, startedAt: 60_000, jatkuu: 0 });
  });
  it('Jatka lepää pidempään, kun peli vaihtoi vaiheen itse', () => {
    expect(suojattu(tila({ itsestaan: true }), 2000)).toBe(true);
    expect(suojattu(tila({ itsestaan: false }), 2000)).toBe(false);
    expect(suojattu(tila({ itsestaan: true }), 3000)).toBe(false);
  });
});
