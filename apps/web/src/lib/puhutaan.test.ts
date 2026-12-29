import { createGame, LEIRIPELIT, onK18, pelaajiaVahintaan, vaatiiTiimit, type Player } from '@halina/engine';
import { describe, expect, it } from 'vitest';
import { loppuun, pack } from '../../../../packages/engine/src/testiapu.ts';
import { PUHETEKSTIT } from '../../scripts/puhe-tekstit.ts';
import { jaaPaloihin } from './puhepalat.ts';

/** Nimet, jotka eivät voi olla missään äänitteessä. */
const pelaajat = (n: number, lapsia: boolean): Record<string, Player> =>
  Object.fromEntries(Array.from({ length: n }, (_, i) => [`u${i}`, { uid: `u${i}`, name: `Zxq${i}`, avatar: 'fox', score: 0, alive: true, connected: true, lapsi: lapsia && i % 3 === 2 }]));

describe('kertoja', () => {
  it.each(LEIRIPELIT)('%s: jokaisesta televisiosta luettavasta lauseesta on äänite', (mode) => {
    // Verivisassa on eniten erilaisia vaiheita, joten sitä pelataan useampi peli
    const lauseet = Array.from({ length: onK18(mode) ? 12 : 3 }, (_, i) => i + 1).flatMap((seed) =>
      loppuun(createGame({ seed, plan: [{ mode, count: 3 }], pack, players: pelaajat(Math.max(7, pelaajiaVahintaan(mode)), !onK18(mode)), yksin: !vaatiiTiimit(mode) })).nahty.map((g) => g.phase?.view.say).filter((x): x is string => typeof x === 'string' && !!x));
    const ilman = [...new Set(lauseet)].flatMap((x) => jaaPaloihin(x, (k) => PUHETEKSTIT.has(k)).filter((p) => !p.avain).map((p) => p.teksti));
    expect(ilman).toEqual([]);
  });
});
