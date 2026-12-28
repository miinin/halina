import { describe, expect, it } from 'vitest';
import { createGame, naytetyt, ohjelmanPelaajat, PLAN_TEMPLATES, teamRanking } from './index.ts';
import { loppuun, pack, pelaajat } from './testiapu.ts';

/** Kokonaiset illat ovat raskaita: omassa tiedostossa ne ajetaan muiden testien rinnalla. */
describe('kokonaiset illat', () => {
  it('valmiit illat pelataan kokonaan', () => {
    for (const t of PLAN_TEMPLATES) {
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

  it('kokoelman ilmoitettu pelaajamäärä riittää jokaiseen peliin', () => {
    for (const t of PLAN_TEMPLATES) {
      const n = ohjelmanPelaajat(t.plan, t.tapa);
      const yksin = t.tapa === 'yksin';
      expect(loppuun(createGame({ seed: 2, plan: t.plan, pack, players: pelaajat([Math.ceil(n / 2), Math.floor(n / 2)]), yksin })).g.skipped, t.id).toEqual([]);
    }
  });

  it('peräkkäiset illat eivät toista tehtäviä ennen kuin ne loppuvat', () => {
    const plan = [...PLAN_TEMPLATES.filter((t) => ['ottelu', 'yhdessa', 'valehtelijat'].includes(t.id)).flatMap((t) => t.plan.filter((x) => t.id !== 'valehtelijat' || x.mode !== 'huijari')), { mode: 'puhelin' as const, count: 1 }];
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
