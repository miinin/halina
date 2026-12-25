import { describe, expect, it } from 'vitest';
import { createGame, naytetyt, PLAN_TEMPLATES, teamRanking } from './index.ts';
import { loppuun, pack, pelaajat, peli } from './testiapu.ts';

/** Kokonaiset illat ovat raskaita: omassa tiedostossa ne ajetaan muiden testien rinnalla. */
describe('kokonaiset illat', () => {
  it('valmiit illat pelataan kokonaan', () => {
    for (const t of PLAN_TEMPLATES) {
      const { g } = loppuun(peli(t.plan));
      expect(g.skipped).toEqual([]);
      if (t.sarja === 'uudet') {
        expect(g.phase!.view).not.toHaveProperty('teams');
        continue;
      }
      expect(teamRanking(g)).toHaveLength(3);
      expect(teamRanking(g)[0].rank).toBe(1);
    }
  });

  it('peräkkäiset illat eivät toista tehtäviä ennen kuin ne loppuvat', () => {
    const plan = PLAN_TEMPLATES.filter((t) => t.id === 'leirit' || t.id === 'uudet').flatMap((t) => t.plan);
    let nahdyt: string[] = [];
    for (let ilta = 1; ilta <= 20; ilta++) {
      const { g } = loppuun(createGame({ seed: ilta, plan, pack, players: pelaajat(), nahdyt }));
      // sanapelien sanat saavat palata: pelin tekevät vihjeet, eivät sanat. Vakoojan paikkoja on vain 24.
      const nyt = naytetyt(g).filter((x) => !x.startsWith('s-') && !x.startsWith('paikka-'));
      expect(nyt.length).toBeGreaterThan(35);
      expect(nyt.filter((x) => nahdyt.includes(x)), `ilta ${ilta}`).toEqual([]);
      nahdyt = [...nahdyt, ...nyt];
    }
    // 20 kokonaista iltaa: raskas, joten aikaraja on väljempi kuin oletus
  }, 60_000);
});
