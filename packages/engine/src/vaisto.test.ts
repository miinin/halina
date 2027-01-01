import { describe, expect, it } from 'vitest';
import { advance, createGame, expectedResponders, isPhaseComplete, syncPlayers, vaistoElamia, vaistoPalkinto, vaistoTasoja, validateInput, type GameState } from './index.ts';
import { asti, laita, loppuun, pack, pelaajat } from './testiapu.ts';

const uusi = (seed = 3, l = [2, 1, 1]) => createGame({ seed, plan: [{ mode: 'vaisto', count: 1 }], pack, players: pelaajat(l) });
const tila = (g: GameState) => g.modeState as any;
const nakyma = (g: GameState) => g.phase!.view as any;
/** Vaihdetaan kädet tunnetuiksi. */
const kadet = (g: GameState, k: number[][]) => {
  const x = structuredClone(g);
  Object.keys(tila(x).kadet).forEach((u, i) => (tila(x).kadet[u] = k[i]));
  return x;
};
const alku = (k: number[][], seed = 3) => {
  const g = asti(uusi(seed), 'l-vaisto-taso');
  return laita(kadet(g, k), () => true);
};
const uids = (g: GameState) => Object.keys(tila(g).kadet);
const lyo = (g: GameState, i: number, muut: Record<number, unknown> = {}) => {
  const u = uids(g);
  return advance(g, Object.fromEntries(Object.entries({ [i]: tila(g).kadet[u[i]][0], ...muut }).map(([k, value]) => [u[Number(k)], { value, ms: 1 }])));
};

describe('Vaiston varassa', () => {
  it('tasot, elämät ja palkinnot; kortit riittävät aina kaikille', () => {
    expect([2, 3, 4, 5, 6, 8, 12].map(vaistoTasoja)).toEqual([12, 10, 8, 7, 6, 5, 4]);
    expect([2, 3, 4, 8].map(vaistoElamia)).toEqual([2, 3, 4, 5]);
    expect([1, 2, 3, 5, 6].map(vaistoPalkinto)).toEqual([null, 'tahti', 'elama', 'tahti', 'elama']);
    for (let n = 2; n <= 60; n++) expect(vaistoTasoja(n) * n).toBeLessThanOrEqual(100);
  });

  it('kortit ovat salaisia: muut näkevät vain niiden määrän', () => {
    const g = alku([[1], [20], [30], [40]]);
    expect(nakyma(g)).toMatchObject({ kind: 'l-vaisto-peli', pino: null, taso: 1, kortteja: Object.fromEntries(uids(g).map((u) => [u, 1])) });
    expect(JSON.stringify(nakyma(g))).not.toMatch(/\b(20|30|40)\b/);
    expect(g.phase!.secrets![uids(g)[1]]).toEqual({ kortit: [20] });
  });

  it('yksi kortti riittää päättämään vaiheen ja oikea järjestys vie tason läpi', () => {
    let g = alku([[10], [20], [30], [40]]);
    const u = uids(g);
    expect(isPhaseComplete(g, {})).toBe(false);
    expect(isPhaseComplete(g, { [u[0]]: 10 })).toBe(true);
    expect(validateInput(g, u[0], 20).ok).toBe(false);
    g = lyo(g, 0);
    expect(nakyma(g)).toMatchObject({ kind: 'l-vaisto-peli', pino: { uid: u[0], kortti: 10 } });
    expect(expectedResponders(g)).not.toContain(u[0]);
    g = lyo(lyo(g, 1), 2);
    // viimeinen kortti menee itsestään: järjestys on jo varma
    expect(nakyma(g)).toMatchObject({ kind: 'l-vaisto-taso', taso: 2, lapi: true, elamat: 4, loput: [{ uid: u[3], kortti: 40 }] });
    for (const k of Object.values(tila(g).kadet) as number[][]) expect(k).toEqual([...k].sort((a, b) => a - b));
  });

  it('liian suuri kortti vie elämän ja pienemmät kortit pois', () => {
    let g = alku([[10, 50], [20, 60], [30, 70], [40, 80]]);
    const u = uids(g);
    g = lyo(g, 2);
    expect(nakyma(g)).toMatchObject({ kind: 'l-vaisto-virhe', elamat: 3, virhe: { uid: u[2], kortti: 30 }, pois: [{ uid: u[0], kortti: 10 }, { uid: u[1], kortti: 20 }] });
    g = advance(g);
    expect(nakyma(g)).toMatchObject({ kind: 'l-vaisto-peli', pino: { kortti: 30 } });
    expect(tila(g).kadet[u[0]]).toEqual([50]);
  });

  it('lähes yhtä aikaa lasketut menevät pinoon oikeassa järjestyksessä', () => {
    const g = lyo(alku([[10, 50], [20, 60], [30, 70], [40, 80]]), 1, { 0: 10 });
    expect(nakyma(g)).toMatchObject({ kind: 'l-vaisto-peli', pino: { kortti: 20 }, elamat: 4 });
    expect(nakyma(g).lasketut.map((x: any) => x.kortti)).toEqual([10, 20]);
  });

  it('tähti: vasta kun kaikki haluavat, jokaisen pienin kortti lähtee', () => {
    const g = alku([[10, 50], [20, 60], [30, 70], [40, 80]]);
    const u = uids(g);
    const kaikki = Object.fromEntries(u.map((x) => [x, 'tahti']));
    expect(isPhaseComplete(g, { ...kaikki, [u[3]]: 'ei' })).toBe(false);
    expect(isPhaseComplete(g, kaikki)).toBe(true);
    const x = laita(g, () => 'tahti');
    expect(nakyma(x)).toMatchObject({ kind: 'l-vaisto-peli', tahdet: 0, tahdella: true, pino: null, elamat: 4 });
    expect(nakyma(x).pois.map((p: any) => p.kortti)).toEqual([10, 20, 30, 40]);
    expect(validateInput(x, u[0], 'tahti').ok).toBe(false);
  });

  it('elämien loppuessa peli päättyy ja tulos on läpäistyt tasot', () => {
    let g = alku([[10, 50], [20, 60], [30, 70], [40, 80]]);
    tila(g).elamat = 1;
    g = lyo(g, 3);
    expect(nakyma(g).kind).toBe('l-vaisto-virhe');
    g = advance(g);
    expect(nakyma(g)).toMatchObject({ kind: 'l-vaisto-loppu', voitto: false, lapaisty: 0 });
    expect(advance(g).yhteiset).toEqual([{ mode: 'vaisto', n: 0, max: 8 }]);
  });

  it('täydellinen porukka pääsee loppuun ja saa palkinnot matkalla', () => {
    const { g, nahty } = loppuun(uusi(7), (x) => {
      if (x.phase?.input !== 'choice') return Object.fromEntries(Object.keys(x.players).map((u) => [u, { value: true, ms: 1 }]));
      const k = tila(x).kadet;
      const u = Object.keys(k).filter((y) => k[y].length).sort((a, b) => k[a][0] - k[b][0])[0];
      return { [u]: { value: k[u][0], ms: 1 } };
    });
    expect(g.yhteiset).toEqual([{ mode: 'vaisto', n: 8, max: 8 }]);
    expect(nakyma(nahty.findLast((x) => x.phase?.view.kind === 'l-vaisto-loppu')!)).toMatchObject({ voitto: true, lapaisty: 8, elamat: 6, tahdet: 3 });
  });

  it('nukkuva puhelin ei pysäytä peliä: vetäjän Jatka laskee pienimmän kortin', () => {
    const g = alku([[10], [20], [30], [40]]);
    const roster = Object.fromEntries(Object.values(g.players).map((p) => [p.uid, { ...p, connected: p.uid !== uids(g)[0] }]));
    const x = advance(syncPlayers(g, roster));
    expect(nakyma(x)).toMatchObject({ pino: { uid: uids(g)[0], kortti: 10 }, elamat: 4 });
  });
});
