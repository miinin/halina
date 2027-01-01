import { describe, expect, it } from 'vitest';
import { advance, createGame, expectedResponders, HUKKA_MS, hukkia, isPhaseComplete, naytetyt, validateInput, type GameState } from './index.ts';
import { asti, laita, loppuun, pack, pelaajat } from './testiapu.ts';

const uusi = (seed = 3, l = [2, 2, 2], count = 1) => createGame({ seed, plan: [{ mode: 'hukkasana', count }], pack, players: pelaajat(l) });
const tila = (g: GameState) => g.modeState as any;
const nakyma = (g: GameState) => g.phase!.view as any;
const rooli = (g: GameState, r: string) => Object.keys(tila(g).roolit).filter((u) => tila(g).roolit[u] === r);
const kysely = (g: GameState, o: boolean) => laita(asti(g, 'l-hukka-kysely'), () => ({ s: 'kkeh', o }));

describe('Hukkasana', () => {
  it('roolit: yksi tietäjä, hukkia pelaajamäärän mukaan ja kylänvanhimmallakin on rooli', () => {
    expect([4, 6, 7, 11, 12, 20].map(hukkia)).toEqual([1, 1, 2, 2, 3, 3]);
    const vanhimmat = new Set<string>();
    for (let seed = 1; seed <= 40; seed++) {
      const g = asti(uusi(seed), 'l-hukka-rooli');
      expect(rooli(g, 'hukka')).toHaveLength(1);
      expect(rooli(g, 'tietaja')).toHaveLength(1);
      vanhimmat.add(tila(g).roolit[nakyma(g).vanhin]);
    }
    expect([...vanhimmat].sort()).toEqual(['hukka', 'kylalainen', 'tietaja']);
  });

  it('sanan näkevät vain kylänvanhin, hukat ja tietäjä, eikä mikään salainen näy julkisesti ennen kyselyn loppua', () => {
    for (let seed = 1; seed <= 20; seed++) {
      let g = asti(uusi(seed, [3, 3, 2]), 'l-hukka-valinta');
      const sanat = tila(g).sanat.map((x: any) => x.text);
      expect(sanat).toHaveLength(3);
      expect(Object.keys(g.phase!.secrets!)).toEqual([nakyma(g).vanhin]);
      g = laita(g, () => 2);
      for (const kind of ['l-hukka-rooli', 'l-hukka-kysely']) {
        g = asti(g, kind);
        expect(tila(g).sana.text).toBe(sanat[2]);
        const julkinen = JSON.stringify(nakyma(g));
        for (const s of sanat) expect(julkinen).not.toContain(`"${s}"`);
        expect(julkinen).not.toMatch(/"roolit"|tietaja/);
        for (const [u, k] of Object.entries(g.phase!.secrets!)) {
          expect('sana' in k, kind).toBe(u === nakyma(g).vanhin || k.rooli !== 'kylalainen');
          if (k.rooli === 'hukka') expect(k.kaverit).toEqual(rooli(g, 'hukka').filter((x) => x !== u));
          else expect(k).not.toHaveProperty('kaverit');
        }
      }
    }
  });

  it('kysely kestää, kunnes kylänvanhin merkitsee sanan oikeaksi tai aika loppuu', () => {
    const g = asti(uusi(), 'l-hukka-kysely');
    const v = nakyma(g).vanhin;
    expect(g.phase!.durationMs).toBe(HUKKA_MS.kids);
    expect(expectedResponders(g)).toEqual([v]);
    expect(isPhaseComplete(g, { [v]: { s: 'kkel' } })).toBe(false);
    expect(isPhaseComplete(g, { [v]: { s: 'kkel', o: true } })).toBe(true);
    for (const x of [null, 'k', { s: 'kx' }, { s: 'k'.repeat(301) }, {}]) expect(validateInput(g, v, x).ok).toBe(false);
    expect(nakyma(advance(g, {})).kind).toBe('l-hukka-aanestys');
    expect(nakyma(kysely(uusi(), true))).toMatchObject({ kind: 'l-hukka-hukat', kysymyksia: 4 });
  });

  it('sana löytyi: hukat voittavat vain, jos he löytävät tietäjän', () => {
    const g = kysely(uusi(), true);
    const [hukka] = rooli(g, 'hukka');
    const [tietaja] = rooli(g, 'tietaja');
    expect(expectedResponders(g)).toEqual([hukka]);
    const osui = laita(g, () => tietaja);
    expect(nakyma(osui)).toMatchObject({ kind: 'l-hukka-reveal', voitto: 'hukat', saivat: { [hukka]: 100 } });
    const ohi = laita(g, () => rooli(g, 'kylalainen')[0]);
    expect(nakyma(ohi).voitto).toBe('kyla');
    expect(Object.keys(nakyma(ohi).saivat).sort()).toEqual([...rooli(g, 'kylalainen'), tietaja].sort());
  });

  it('kahden hukan pitää olla samaa mieltä, eikä toista hukkaa voi valita', () => {
    const g = kysely(uusi(4, [3, 3, 2]), true);
    const [a, b] = rooli(g, 'hukka');
    const [tietaja] = rooli(g, 'tietaja');
    expect(validateInput(g, a, b).ok).toBe(false);
    expect(nakyma(laita(g, (u) => (u === a ? tietaja : rooli(g, 'kylalainen')[0]))).voitto).toBe('kyla');
    expect(nakyma(laita(g, () => tietaja)).voitto).toBe('hukat');
  });

  it('sana jäi löytymättä: kylä voittaa, jos hukka sai eniten ääniä', () => {
    const g = kysely(uusi(), false);
    expect(nakyma(g).kind).toBe('l-hukka-aanestys');
    const [hukka] = rooli(g, 'hukka');
    const muu = rooli(g, 'kylalainen')[0];
    expect(nakyma(laita(g, (u) => (u === hukka ? muu : hukka))).voitto).toBe('kyla');
    expect(nakyma(laita(g, (u) => (u === muu ? hukka : muu)))).toMatchObject({ voitto: 'hukat', saivat: { [hukka]: 100 } });
    expect(nakyma(advance(g, {})).voitto).toBe('hukat');
  });

  it('kylänvanhin vaihtuu joka kierroksella ja pelatut sanat muistetaan', () => {
    const { g, nahty } = loppuun(uusi(8, [2, 2, 2], 3));
    const vanhimmat = nahty.filter((x) => x.phase?.view.kind === 'l-hukka-valinta').map((x) => nakyma(x).vanhin);
    expect(new Set(vanhimmat).size).toBe(3);
    expect(naytetyt(g)).toHaveLength(9);
  });
});
