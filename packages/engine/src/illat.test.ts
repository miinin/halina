import { describe, expect, it } from 'vitest';
import { createGame, naytetyt, ohjelmanPelaajat, teamRanking, type ModeId, type PlanItem, type Tapa } from './index.ts';
import { loppuun, pack, pelaajat } from './testiapu.ts';

const ohjelma = (x: Partial<Record<ModeId, number>>) => Object.entries(x).map(([mode, count]) => ({ mode, count }) as PlanItem);
/** Monta peliä peräkkäin: jokaisen pelin voi pelata minkä tahansa toisen jälkeen. */
const ILLAT: { id: string; tapa: Tapa; plan: PlanItem[] }[] = [
  { id: 'tiimit', tapa: 'tiimi', plan: ohjelma({ harakka: 3, eniten: 4, tasovisa: 5, sutkaus: 2, lahin: 3, mittari: 4, suurennus: 4, huijari: 3, kartta: 4, kummitus: 6 }) },
  { id: 'yhdessä', tapa: 'yksin', plan: ohjelma({ samavihje: 8, kolme: 12, saanto: 3, pommi: 2 }) },
  { id: 'bluffi', tapa: 'yksin', plan: ohjelma({ potypuhe: 4, huijari: 4, vakooja: 3, ihmissusi: 1 }) },
  { id: 'nauru', tapa: 'yksin', plan: ohjelma({ eniten: 5, sutkaus: 3, potypuhe: 3, puhelin: 1 }) },
  { id: 'tieto', tapa: 'yksin', plan: ohjelma({ tasovisa: 7, suurennus: 4, kartta: 4, lahin: 4 }) },
  { id: 'kahdestaan', tapa: 'yksin', plan: ohjelma({ aalto: 3, kartta: 4, lahin: 4, kolme: 12 }) },
];

/** Kokonaiset illat ovat raskaita: omassa tiedostossa ne ajetaan muiden testien rinnalla. */
describe('kokonaiset illat', () => {
  it('illat pelataan kokonaan', () => {
    for (const t of ILLAT) {
      const yksin = t.tapa === 'yksin';
      const { g } = loppuun(createGame({ seed: 1, plan: t.plan, pack, players: pelaajat(), yksin }));
      expect(g.skipped, t.id).toEqual([]);
      if (yksin) {
        expect(g.phase!.view, t.id).not.toHaveProperty('teams');
        continue;
      }
      expect(teamRanking(g)).toHaveLength(3);
      expect(teamRanking(g)[0].rank).toBe(1);
    }
  });

  it('illan ilmoitettu pelaajamäärä riittää jokaiseen peliin', () => {
    for (const t of ILLAT) {
      const n = ohjelmanPelaajat(t.plan, t.tapa);
      const yksin = t.tapa === 'yksin';
      expect(loppuun(createGame({ seed: 2, plan: t.plan, pack, players: pelaajat([Math.ceil(n / 2), Math.floor(n / 2)]), yksin })).g.skipped, t.id).toEqual([]);
    }
  });

  it('peräkkäiset illat eivät toista tehtäviä ennen kuin ne loppuvat', () => {
    const plan = [...ILLAT.slice(0, 3).flatMap((t) => t.plan.filter((x) => t.id !== 'bluffi' || x.mode !== 'huijari')), { mode: 'puhelin' as const, count: 1 }];
    let nahdyt: string[] = [];
    for (let ilta = 1; ilta <= 14; ilta++) {
      const { g } = loppuun(createGame({ seed: ilta, plan, pack, players: pelaajat(), nahdyt }));
      // sanapelien sanat saavat palata: pelin tekevät vihjeet, eivät sanat. Vakoojan paikkoja on vain 24.
      const nyt = naytetyt(g).filter((x) => !x.startsWith('s-') && !x.startsWith('paikka-'));
      expect(nyt.length).toBeGreaterThan(35);
      expect(nyt.filter((x) => nahdyt.includes(x)), `ilta ${ilta}`).toEqual([]);
      nahdyt = [...nahdyt, ...nyt];
    }
    // 14 kokonaista iltaa: raskas, joten aikaraja on väljempi kuin oletus
  }, 60_000);
});
