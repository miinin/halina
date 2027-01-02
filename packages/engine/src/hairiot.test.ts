import { describe, expect, it } from 'vitest';
import {
  advance, answerKey, botAnswer, createGame, createRng, expectedResponders, inAudience, LEIRIPELIT, nukkuvat, onK18, pelaajiaVahintaan, removePlayer, syncPlayers, vaatiiTiimit, validateInput,
  type GameState, type ModeId, type Player, type TimedInput,
} from './index.ts';
import { LEIRI, pack } from './testiapu.ts';

/**
 * Oikea ilta ei ole siisti: puhelimet sammuvat, joku lähtee tai poistetaan, joku tulee kesken ja vastauksia puuttuu.
 * Pelataan jokaista peliä niin, että kaikkea tätä tapahtuu satunnaisesti joka vaiheessa.
 */
const ROSKAA: unknown[] = [null, true, '', 'x', -1, 999, '0', '1', [], {}, { s: '', n: 1 }, [25, 62], NaN, '<b>', 'a'.repeat(500)];

function kaaos(mode: ModeId, n: number, seed: number, yksin: boolean) {
  const r = createRng({ rngState: seed * 7919 + n });
  const uusi = (i: number): Player => ({ uid: `u${i}`, name: r.int(4) ? `Nimi ${i}` : `A${i}+B${i}`, avatar: 'fox', score: 0, alive: true, connected: true, team: yksin ? undefined : LEIRI[i % 3], ...(onK18(mode) ? { lapsi: false } : r.int(3) ? {} : { lapsi: !!r.int(2) }) });
  let i = n;
  const players = Object.fromEntries(Array.from({ length: n }, (_, k) => uusi(k)).map((p) => [p.uid, p]));
  let g: GameState = createGame({ seed, plan: [{ mode, count: 1 + r.int(4) }, { mode, count: 1 }], pack, players, yksin, aikuiset: !!r.int(2), omaPaketti: !!r.int(2) });
  const loki: string[] = [];
  // tikkipelissä jokainen kortti on oma vaihe: viisi matkaa on yli 500 vaihetta
  let vaiheita = 0;
  for (; g.stage !== 'podium' && vaiheita < 1000; vaiheita++) {
    // 1. porukka elää
    const roster = Object.fromEntries(Object.values(g.players).map((p) => [p.uid, { ...p }]));
    const uids = Object.keys(roster);
    if (!r.int(5)) roster[r.pick(uids)].connected = false;
    for (const p of Object.values(roster)) if (!p.connected && !r.int(3)) p.connected = true;
    if (!r.int(25) && uids.length < 13) { const p = uusi(i++); roster[p.uid] = p; }
    if (!r.int(20)) roster[r.pick(uids)].lapsi = !!r.int(2);
    if (!yksin && !r.int(25)) roster[r.pick(uids)].team = r.pick(LEIRI);
    g = syncPlayers(g, roster);
    if (!r.int(40) && Object.keys(g.players).length > 2) g = removePlayer(g, r.pick(Object.keys(g.players)));
    // isännän sivu päivittyy: tila kulkee tekstinä
    g = JSON.parse(JSON.stringify(g));

    // 2. vastaukset: osa puuttuu, osa on roskaa ja poistuneelta voi jäädä vastaus
    const inputs: Record<string, TimedInput> = {};
    if (g.phase?.input) {
      const key = answerKey(g);
      for (const p of Object.values(g.players)) {
        if (!inAudience(g.phase.audience, p) || !r.int(12)) continue;
        inputs[p.uid] = { value: r.int(10) ? botAnswer(g.phase.input, g.phase.view, p.uid, p.score, key, 0.7) : r.pick(ROSKAA), ms: r.int(40_000) };
      }
    }
    const ennen = `${g.stage} ${g.phase?.view.kind}`;
    loki.push(ennen);
    try {
      g = advance(g, inputs);
    } catch (e) {
      throw new Error(`${mode} n=${n} seed=${seed} yksin=${yksin}: ${ennen}: ${(e as Error).stack?.split('\n').slice(0, 4).join(' | ')}`);
    }
    // 3. tila on ehjä
    const missa = `${mode} n=${n} seed=${seed} yksin=${yksin}: ${ennen} -> ${g.phase?.view.kind}`;
    const nakyma = JSON.stringify(g.phase, (_, v) => (typeof v === 'number' && !Number.isFinite(v) ? 'RIKKI' : v));
    expect(nakyma.includes('RIKKI') || nakyma.includes('undefined') || nakyma.includes('NaN'), `${missa}: ${nakyma.slice(0, 400)}`).toBe(false);
    for (const x of [...Object.values(g.teamScores), ...Object.values(g.omat ?? {})]) expect(Number.isFinite(x), missa).toBe(true);
    // joku voi aina vastata, tai televisio tietää, kenen puhelin pitää herättää
    if (g.phase?.input && Object.values(g.players).some((p) => p.connected)) expect(expectedResponders(g).length + nukkuvat(g).length, `${missa}: kukaan ei voi vastata ${JSON.stringify(g.phase.audience)}`).toBeGreaterThan(0);
    // jokaisella, jolta odotetaan vastausta, on ainakin yksi kelvollinen vastaus
    if (g.phase?.input) {
      const key = answerKey(g);
      for (const u of expectedResponders(g)) {
        const v = botAnswer(g.phase.input, g.phase.view, u, 0, key, 1);
        // botti tietää vastauksen, joka voi osoittaa jo lähteneeseen pelaajaan: ihminen valitsisi jonkun muun
        const kohde = v && typeof v === 'object' && 'uid' in v ? (v as { uid?: string }).uid : typeof v === 'string' && /^u\d+$/.test(v) ? v : u + '?';
        if (kohde !== u + '?' && !g.players[kohde ?? '']) continue;
        const tulos = validateInput(g, u, v);
        expect(tulos.ok, `${missa}: ${u} ei voi vastata: ${JSON.stringify(v)} ${JSON.stringify(tulos)} ${JSON.stringify(g.phase.view).slice(0, 500)}`).toBe(true);
      }
    }
  }
  expect(g.stage, `${mode} n=${n} seed=${seed} yksin=${yksin}: ei lopu: ${loki.slice(-6).join(', ')}`).toBe('podium');
}

describe('häiriöt', () => {
  const kertoja = Number(process.env.KAAOS ?? 3);
  for (const mode of LEIRIPELIT) it(`${mode}: katkokset, lähtijät, tulijat ja puuttuvat vastaukset eivät kaada eikä jumita peliä`, () => {
    for (let seed = 1; seed <= kertoja; seed++) for (const n of [2, 3, 4, 6, 7, 10, 12]) for (const yksin of vaatiiTiimit(mode) ? [false] : [true, false]) {
      if (n >= pelaajiaVahintaan(mode, yksin ? 'yksin' : 'tiimi')) kaaos(mode, n, seed, yksin);
    }
  }, 60_000);
});
