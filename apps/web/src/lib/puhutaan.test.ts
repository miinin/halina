import { createGame, LEIRIPELIT, onK18, pelaajiaVahintaan, vaatiiTiimit, type Player } from '@halina/engine';
import { describe, expect, it } from 'vitest';
import { loppuun, pack } from '../../../../packages/engine/src/testiapu.ts';
import { MUUT_TEKSTIT, PAHIKSEN_TEKSTIT, PUHETEKSTIT } from '../../scripts/puhe-tekstit.ts';
import { jaaPaloihin } from './puhepalat.ts';
import { luetaan, setOhjeet, setPuhe } from './speech.ts';

/** Nimet, jotka eivät voi olla missään äänitteessä. */
const pelaajat = (n: number, lapsia: boolean): Record<string, Player> =>
  Object.fromEntries(Array.from({ length: n }, (_, i) => [`u${i}`, { uid: `u${i}`, name: `Zxq${i}`, avatar: 'fox', score: 0, alive: true, connected: true, lapsi: lapsia && i % 3 === 2 }]));

describe('kertoja', () => {
  it('Kuoppajaisvisan pahiksella ei ole yhteisiä lauseita tavallisen kertojan kanssa', () => {
    expect(PAHIKSEN_TEKSTIT.filter((x) => MUUT_TEKSTIT.has(x))).toEqual([]);
    expect(PAHIKSEN_TEKSTIT.length).toBeGreaterThan(60);
  });
  it('Isäntä puhuu, kunhan jompikumpi lukemisen kytkimistä on päällä', () => {
    const kuuluu = (kysymykset: boolean, ohjeet: boolean) => {
      setPuhe(kysymykset);
      setOhjeet(ohjeet);
      return [luetaan('kysymys'), luetaan('ohje'), luetaan('repliikki')];
    };
    expect(kuuluu(false, true)).toEqual([false, true, true]);
    expect(kuuluu(true, false)).toEqual([true, false, true]);
    expect(kuuluu(false, false)).toEqual([false, false, false]);
    expect(kuuluu(true, true)).toEqual([true, true, true]);
  });
  it.each(LEIRIPELIT)('%s: jokaisesta televisiosta luettavasta lauseesta on äänite', (mode) => {
    // Kuoppajaisvisassa on eniten erilaisia vaiheita, joten sitä pelataan useampi peli
    const lauseet = Array.from({ length: onK18(mode) ? 12 : 3 }, (_, i) => i + 1).flatMap((seed) =>
      loppuun(createGame({ seed, plan: [{ mode, count: 3 }], pack, players: pelaajat(Math.max(7, pelaajiaVahintaan(mode)), !onK18(mode)), yksin: !vaatiiTiimit(mode) })).nahty.map((g) => g.phase?.view.say).filter((x): x is string => typeof x === 'string' && !!x));
    const ilman = [...new Set(lauseet)].flatMap((x) => jaaPaloihin(x, (k) => PUHETEKSTIT.has(k)).filter((p) => !p.avain).map((p) => p.teksti));
    expect(ilman).toEqual([]);
  });
});
