import { describe, expect, it } from 'vitest';
import { advance, createGame, herkkujaPoydassa, HERKUT, saaOttaa, sammakkoPisteet, validateInput, type GameState } from './index.ts';
import { asti, laita, loppuun, pack, pelaajat } from './testiapu.ts';

const tila = (g: GameState) => g.modeState as any;
const nakyma = (g: GameState) => g.phase!.view as any;
const uusi = (seed = 5, count = 1) => asti(createGame({ seed, plan: [{ mode: 'sammakko', count }], pack, players: pelaajat() }), 'l-sammakko-taio');

describe('Hups, sammakko!', () => {
  it('pöytä on täynnä eri herkkuja ja kasvaa porukan mukana', () => {
    expect([3, 6, 7, 11, 12, 20].map(herkkujaPoydassa)).toEqual([12, 12, 18, 18, 24, 24]);
    expect(new Set(HERKUT.map((x) => x.id)).size).toBe(HERKUT.length);
    const { poyta, mukana } = nakyma(uusi());
    expect(poyta).toHaveLength(herkkujaPoydassa(mukana.length));
    expect(new Set(poyta).size).toBe(poyta.length);
  });
  it('taiat pysyvät salassa: jokainen näkee vain omansa', () => {
    const g = uusi();
    const uids = Object.keys(g.players);
    const v = laita(g, (u) => uids.indexOf(u));
    expect(nakyma(v).kind).toBe('l-sammakko-vuoro');
    expect(Object.keys(nakyma(v)).sort()).not.toContain('taiat');
    expect(v.phase!.secrets).toEqual(Object.fromEntries(uids.map((u, i) => [u, { oma: i }])));
    expect(v.phase!.audience).toEqual([nakyma(v).uid]);
  });
  it('omaa taikaa ei voi ottaa vahingossa eikä syötyä herkkua uudestaan', () => {
    expect(saaOttaa(['a', null, 'b'], 0)).toEqual([2]);
    expect(saaOttaa(['a', null, null], 0)).toEqual([0]);
    const g = uusi();
    const v = laita(g, () => 3);
    const vuorossa = nakyma(v).uid as string;
    expect(validateInput(v, vuorossa, 3).ok).toBe(false);
    expect(validateInput(v, vuorossa, 4).ok).toBe(true);
    const seuraava = asti(laita(v, () => 4), 'l-sammakko-vuoro');
    expect(nakyma(seuraava).poyta[4]).toBeNull();
    expect(validateInput(seuraava, nakyma(seuraava).uid, 4).ok).toBe(false);
  });
  it('taiotun herkun ottaja on sammakko, taiat raukeavat ja sammakkokin taikoo uudestaan', () => {
    const g = uusi();
    const uids = Object.keys(g.players);
    const eka = tila(laita(g, () => 0)).nyt as string;
    // ensimmäisenä vuorossa oleva taikoo itse muun herkun kuin toiset
    const v = laita(g, (u) => (u === eka ? 1 : 0));
    const hups = laita(v, () => 0);
    expect(nakyma(hups)).toMatchObject({ kind: 'l-sammakko-hups', uid: eka, sammakot: [eka], muut: [nakyma(v).poyta[1]] });
    expect([...nakyma(hups).taikojat].sort()).toEqual(uids.filter((u) => u !== eka).sort());
    const taas = advance(hups);
    expect(nakyma(taas).kind).toBe('l-sammakko-taio');
    expect(taas.phase!.audience).toContain(eka);
    expect(tila(taas).taiat).toEqual({});
    expect(nakyma(taas).poyta.every(Boolean)).toBe(true);
  });
  it('turvallinen herkku ei pudota ketään ja vuoro siirtyy', () => {
    const g = uusi();
    const v = laita(g, () => 0);
    const nam = laita(v, () => 5);
    expect(nakyma(nam)).toMatchObject({ kind: 'l-sammakko-nam', hups: false, sammakot: [] });
    const seuraava = advance(nam);
    expect(nakyma(seuraava).kind).toBe('l-sammakko-vuoro');
    expect(nakyma(seuraava).uid).not.toBe(nakyma(v).uid);
  });
  it('lopussa yksi jää jäljelle: hän saa 100 ja muut putoamisjärjestyksessä', () => {
    expect([0, 1, 2, 3].map((n) => sammakkoPisteet(n, 4))).toEqual([0, 30, 70, 100]);
    for (const seed of [1, 2, 3]) {
      const { nahty } = loppuun(createGame({ seed, plan: [{ mode: 'sammakko', count: 2 }], pack, players: pelaajat() }));
      const loput = nahty.filter((x: GameState) => nakyma(x).kind === 'l-sammakko-loppu');
      expect(loput).toHaveLength(2);
      const n = Object.keys(loput[0].players).length;
      for (const x of loput) {
        expect(nakyma(x).sammakot).toHaveLength(n - 1);
        expect(nakyma(x).sammakot).not.toContain(nakyma(x).voittaja);
      }
      const eka = nakyma(loput[0]);
      expect(loput[0].omat![eka.voittaja]).toBe(100);
      expect(loput[0].omat![eka.sammakot[0]] ?? 0).toBe(0);
    }
  });
});
