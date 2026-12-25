import type {
  Apu,
  GameMode,
  GameStats,
  LeiriContent,
  LeiriModeId,
  ModeId,
  PhaseSpec,
  PlanItem,
  Player,
  QuestionPack,
  QuestionSet,
  Resolution,
  RoundContext,
  Team,
  Teemat,
  TimedInput,
  Uid,
  Validation,
  VisaItem,
} from './types.ts';
import {
  aalto, eniten, harakka, huijari, ihmissusi, kartta, kolme, kummitus, lahin, LEIRIT, mittari, mukana, paita, peitesanat, pommi, potypuhe, puhelin, samavihje,
  sanaton, suurennus, sutkaus, tasovisa, vaarataulu, vakooja,
} from './modes/leiri/index.ts';
import { audienceUids, createRng, inAudience } from './util.ts';

/** Kirjasto: uusi muoto lisätään tähän yhdellä rivillä. */
export const MODES: Record<ModeId, GameMode> = {
  harakka, tasovisa, suurennus, sanaton, kummitus, sutkaus, paita, kartta, lahin, huijari, eniten, mittari,
  vakooja, potypuhe, puhelin, peitesanat, samavihje, vaarataulu, ihmissusi, pommi, aalto, kolme,
};

/** Uudet pelit pelataan ilman leiripisteitä, leirien kisat leireinä. */
export type Sarja = 'uudet' | 'kisat';
export interface Peliryhma {
  id: 'huijaus' | 'yhdessa' | 'sanat' | 'jutut' | 'tieto';
  sarja: Sarja;
  pelit: LeiriModeId[];
}
/** Pelit ryhmittäin: valikko näyttää ne tässä järjestyksessä. */
export const PELIRYHMAT: Peliryhma[] = [
  { id: 'huijaus', sarja: 'uudet', pelit: ['vakooja', 'ihmissusi', 'potypuhe', 'vaarataulu'] },
  { id: 'yhdessa', sarja: 'uudet', pelit: ['pommi', 'samavihje', 'kolme'] },
  { id: 'sanat', sarja: 'uudet', pelit: ['puhelin', 'aalto', 'peitesanat'] },
  { id: 'jutut', sarja: 'kisat', pelit: ['mittari', 'eniten', 'sutkaus', 'sanaton', 'huijari', 'paita'] },
  { id: 'tieto', sarja: 'kisat', pelit: ['lahin', 'harakka', 'tasovisa', 'suurennus', 'kartta', 'kummitus'] },
];
export const SARJAT: Sarja[] = ['uudet', 'kisat'];
export const sarjanPelit = (s: Sarja): LeiriModeId[] => PELIRYHMAT.filter((r) => r.sarja === s).flatMap((r) => r.pelit);
export const LEIRIPELIT: LeiriModeId[] = PELIRYHMAT.flatMap((r) => r.pelit);
export const onLeiripeli = (m: ModeId): boolean => (LEIRIPELIT as ModeId[]).includes(m);

/**
 * Leirittömät pelit (kaikki uudet): jokainen laite kerää omat pisteensä tai tulos on yhteinen.
 * Ne eivät vaikuta leirien tilanteeseen.
 */
const LEIRITTOMAT: ModeId[] = sarjanPelit('uudet');
export const onLeiriton = (m: ModeId): boolean => LEIRITTOMAT.includes(m);
/** Yhteispeli: pisteitä ei jaeta, vaan kaikki onnistuvat yhdessä. */
export const onYhteispeli = (m: ModeId): boolean => !!MODES[m]?.yhteistulos;
/** Peitesanoissa leirit muodostavat kaksi puolta, joten leirejä tarvitaan, vaikka pisteet ovat omia. */
export const tarvitseeLeirit = (m: ModeId): boolean => !onLeiriton(m) || m === 'peitesanat';
/** Onko ohjelmassa vain leirittömiä pelejä: silloin lopussa ei ole leirien tilannetta. */
export const vainLeirittomia = (plan: readonly PlanItem[]): boolean => plan.length > 0 && plan.every((x) => onLeiriton(x.mode));

/** Yhdistetyt pelit: vanhaan kokoelmaan talletettu peli vaihtuu siihen, johon se yhdistettiin. */
const YHDISTETYT: Record<string, ModeId> = { sutaistu: 'sanaton', toherrys: 'sanaton', nayttele: 'sanaton', yliali: 'lahin', keskitie: 'mittari' };

/** Korjaa vanhan ohjelman: yhdistetyt pelit vaihdetaan, tuntemattomat jätetään pois, ja peräkkäiset samat yhdistetään. */
export function korjaaOhjelma(plan: readonly PlanItem[]): PlanItem[] {
  const out: PlanItem[] = [];
  for (const x of plan) {
    const mode = (x.mode in MODES ? x.mode : YHDISTETYT[x.mode]) as ModeId | undefined;
    if (!mode) continue;
    const ed = out[out.length - 1];
    if (ed?.mode === mode) ed.count = Math.min(12, ed.count + x.count);
    else out.push({ ...x, mode });
  }
  return out;
}

export const INTRO_MS = 10_000;
export const SCOREBOARD_MS = 12_000;

export type Stage = 'lobby' | 'intro' | 'round' | 'scoreboard' | 'podium';

export interface GameState {
  version: 1;
  seed: number;
  rngState: number;
  /** ajastinkerroin (1 = normaali; dev/e2e voi nopeuttaa) */
  speed: number;
  plan: PlanItem[];
  questions: QuestionSet[];
  roundIndex: number;
  stage: Stage;
  modeState: unknown;
  phase: PhaseSpec | null;
  step: number;
  players: Record<Uid, Player>;
  stats: GameStats;
  skipped: number[];
  /** leirit ja niiden pisteet; tyhjät, jos ohjelmassa ei ole leiripelejä */
  teams: Team[];
  teamScores: Record<string, number>;
  /** leirin pisteet kierroksittain */
  teamRounds: Record<string, { round: number; mode: ModeId; points: number }[]>;
  apu?: Apu;
  /** leirittömien pelien henkilökohtaiset pisteet */
  omat?: Record<Uid, number>;
  /** yhteispelien tulokset */
  yhteiset?: Yhteistulos[];
}

export interface Yhteistulos {
  mode: ModeId;
  n: number;
  max: number;
}

/** Leirittömän pelin tulosrivi */
export interface HenkiloRow {
  uid: Uid;
  name: string;
  avatar: string;
  score: number;
  rank: number;
}

export interface TeamRow extends Team {
  score: number;
  delta: number;
  rank: number;
  /** leirin paras peli */
  best?: ModeId;
}

export interface RankRow {
  uid: Uid;
  score: number;
  delta: number;
  rank: number;
}

export function emptyStats(): GameStats {
  return { roundStartScores: {} };
}

export function stepKey(g: Pick<GameState, 'step'>): string {
  return `s${g.step}`;
}

function clone<T>(x: T): T {
  return structuredClone(x);
}

/**
 * Visakysymykset niin, että loistovuoro kiertää: aikuisten puolella vanhemmat ja isovanhemmat vuorotellen,
 * lasten puolella pienet ja isommat. Sisällössä tähtiä on epätasaisesti, joten jonosta katsotaan muutama
 * ensimmäinen ja otetaan aikaisin sopiva; näkemättömät pysyvät näin edelleen etusijalla.
 */
function vuorotellen(pool: VisaItem[], n: number, alku: number): VisaItem[] {
  const aikuiset = [...new Set(pool.map((x) => x.adults.star))].sort();
  const lapset = [...new Set(pool.map((x) => x.kids.star))].sort();
  const out: VisaItem[] = [];
  for (let k = 0; k < n && pool.length; k++) {
    const a = aikuiset[(k + alku) % aikuiset.length];
    const l = lapset[(Math.floor(k / 2) + k + alku) % lapset.length];
    let paras = 0;
    let pisteet = -1;
    for (let i = 0; i < Math.min(pool.length, 60); i++) {
      const p = (pool[i].adults.star === a ? 2 : 0) + (pool[i].kids.star === l ? 1 : 0);
      if (p > pisteet) [paras, pisteet] = [i, p];
      if (p === 3) break;
    }
    out.push(pool.splice(paras, 1)[0]);
  }
  return out;
}

/** Teemasisältö mukana vain, kun teema on päällä. */
const sallittu = (teemat: Teemat) => (x: { teema?: string }) => !x.teema || !!teemat[x.teema as keyof Teemat];

/** Oma paketti päällä: joka toinen tehtävä on paketista, kunnes sen tehtävät loppuvat. Järjestys säilyy muuten. */
export function painota<T extends { teema?: string }>(lista: T[], teemat: Teemat): T[] {
  if (!teemat.omaPaketti) return lista;
  const omat = lista.filter((x) => x.teema === 'omaPaketti');
  const muut = lista.filter((x) => x.teema !== 'omaPaketti');
  const out: T[] = [];
  for (let i = 0; i < Math.max(omat.length, muut.length); i++) {
    if (i < omat.length) out.push(omat[i]);
    if (i < muut.length) out.push(muut[i]);
  }
  return out;
}

/** Arpoo jokaiselle kierrokselle omat tehtävät ilman toistoa. */
export function drawQuestions(plan: PlanItem[], pack: QuestionPack, rng: ReturnType<typeof createRng>, teemat: Teemat = {}, nahdyt: readonly string[] = []): QuestionSet[] {
  const ok = sallittu(teemat);
  // Ennen näkemättömät ensin, sitten ne, joiden näkemisestä on eniten aikaa.
  const vanha = new Map(nahdyt.map((id, i) => [id, i]));
  const varasto = new Map<keyof LeiriContent, { id?: string }[]>();
  const ota = (key: keyof LeiriContent, n: number, count: number) => {
    if (!varasto.has(key)) {
      const all = (pack.leiri?.[key] ?? []) as { id?: string; teema?: string }[];
      const ika = (x: { id?: string }) => vanha.get(x.id ?? '') ?? -1;
      varasto.set(key, painota(rng.shuffle(all.filter(ok)).sort((x, y) => ika(x) - ika(y)), teemat));
    }
    const pool = varasto.get(key)!;
    if (key === 'visa' && n < 999) return vuorotellen(pool as unknown as VisaItem[], n, rng.int(2));
    if (n < 999) return pool.splice(0, n);
    // peli saa katsoa kaikkea; käytetyt siirtyvät jonon perään, jotta toinen kierros ei toista niitä
    const kaikki = [...pool];
    pool.push(...pool.splice(0, count * 2));
    return kaikki;
  };
  return plan.map((item) => {
    const l = MODES[item.mode].leiri;
    return l ? { items: [...ota(l.pool, l.take(item.count), item.count), ...(l.lisa ? ota(l.lisa, l.take(item.count), item.count) : [])] } : {};
  });
}

export function createGame(opts: {
  seed: number;
  plan: PlanItem[];
  pack: QuestionPack;
  players: Record<Uid, Player>;
  speed?: number;
  /** leirit; oletuksena kolme esimerkkileiriä */
  teams?: Team[];
  /** jouluteema päällä */
  joulu?: boolean;
  /** Oma paketti päällä */
  omaPaketti?: boolean;
  /** aiemmin näytettyjen tehtävien tunnukset, vanhin ensin */
  nahdyt?: readonly string[];
}): GameState {
  const holder = { rngState: opts.seed | 0 };
  const rng = createRng(holder);
  const players: Record<Uid, Player> = {};
  for (const p of Object.values(opts.players)) players[p.uid] = { ...p, score: 0, alive: true };
  const teams = opts.teams ?? LEIRIT;
  jaaLeireihin(players, teams);
  const teemat: Teemat = { joulu: !!opts.joulu, omaPaketti: !!opts.omaPaketti };
  const questions = drawQuestions(opts.plan, opts.pack, rng, teemat, opts.nahdyt);
  const l = opts.pack.leiri;
  const lisaa = (k: 'palat' | 'iskulauseet') => [...(teemat.omaPaketti ? (l?.teemaApu?.omaPaketti?.[k] ?? []) : []), ...(teemat.joulu ? (l?.teemaApu?.joulu?.[k] ?? []) : [])];
  return {
    version: 1,
    seed: opts.seed,
    rngState: holder.rngState,
    speed: opts.speed ?? 1,
    plan: opts.plan,
    questions,
    roundIndex: -1,
    stage: 'lobby',
    modeState: null,
    phase: null,
    step: 0,
    players,
    stats: emptyStats(),
    skipped: [],
    teams,
    teamScores: Object.fromEntries(teams.map((t) => [t.id, 0])),
    teamRounds: {},
    ...(l ? { apu: { palat: [...lisaa('palat'), ...l.palat], iskulauseet: [...lisaa('iskulauseet'), ...l.iskulauseet], esineet: l.esineet.filter(sallittu(teemat)) } } : {}),
  };
}

/** Leirittömät pelaajat pienimpään leiriin. */
function jaaLeireihin(players: Record<Uid, Player>, teams: Team[]) {
  const koko = (id: string) => Object.values(players).filter((p) => p.team === id).length;
  for (const p of Object.values(players)) {
    if (!teams.some((t) => t.id === p.team)) p.team = teams.reduce((a, b) => (koko(b.id) < koko(a.id) ? b : a)).id;
  }
}

function ctxOf(g: GameState): RoundContext {
  return {
    players: g.players,
    rng: createRng(g),
    stats: g.stats,
    round: g.roundIndex,
    teams: g.teams,
  };
}

function applyTeamResolution(g: GameState, res: Resolution) {
  const d: Record<string, number> = { ...(res.teamDeltas ?? {}) };
  // Yksilöpeli leiri-illassa: leiri saa laitteidensa keskiarvosta kymmenesosan (1 000 p ≈ 100 p)
  for (const t of g.teams) {
    const omat = Object.values(g.players).filter((p) => p.team === t.id && p.connected);
    const summa = omat.reduce((a, p) => a + (res.deltas[p.uid] ?? 0), 0);
    if (summa) d[t.id] = (d[t.id] ?? 0) + Math.round(summa / omat.length / 100) * 10;
  }
  const mode = g.plan[g.roundIndex]?.mode;
  for (const [id, n] of Object.entries(d)) {
    if (!n || !(id in g.teamScores)) continue;
    g.teamScores[id] = Math.max(0, g.teamScores[id] + n);
    const r = (g.teamRounds[id] ??= []);
    const nyt = r.find((x) => x.round === g.roundIndex);
    if (nyt) nyt.points += n;
    else if (mode) r.push({ round: g.roundIndex, mode, points: n });
  }
  for (const p of Object.values(g.players)) p.score = g.teamScores[p.team ?? ''] ?? 0;
}

function applyResolution(g: GameState, res: Resolution) {
  const mode = g.plan[g.roundIndex]?.mode;
  if (mode && onLeiriton(mode)) {
    const omat = (g.omat ??= {});
    for (const [uid, d] of Object.entries(res.deltas)) omat[uid] = (omat[uid] ?? 0) + d;
    res = { deltas: {}, patches: res.patches };
  } else if (g.teams?.length) {
    applyTeamResolution(g, res);
    res = { deltas: {}, patches: res.patches };
  }
  for (const [uid, d] of Object.entries(res.deltas)) {
    const p = g.players[uid];
    if (p) p.score = Math.max(0, Math.round(p.score + d));
  }
  for (const [uid, patch] of Object.entries(res.patches ?? {})) {
    const p = g.players[uid];
    if (p) Object.assign(p, patch);
  }
}

export function currentMode(g: GameState): GameMode | null {
  const item = g.plan[g.roundIndex];
  return item ? MODES[item.mode] : null;
}

export function connectedCount(g: GameState): number {
  return Object.values(g.players).filter((p) => p.connected).length;
}

/** Pystyykö kierroksen pelaamaan nykyisellä porukalla ja kysymyksillä. */
function playable(g: GameState, idx: number): boolean {
  const item = g.plan[idx];
  const mode = MODES[item.mode];
  // poistettu peli vanhassa, kesken jääneessä illassa
  if (!mode) return false;
  if (connectedCount(g) < mode.minPlayers) return false;
  const qs = g.questions[idx];
  return (!tarvitseeLeirit(item.mode) || mukana(ctxOf(g)).length > 1) && (!mode.leiri || (qs?.items?.length ?? 0) > 0);
}

export function ranking(g: GameState): RankRow[] {
  const rows = Object.values(g.players)
    .map((p) => ({ uid: p.uid, score: p.score, delta: p.score - (g.stats.roundStartScores[p.uid] ?? 0) }))
    .sort((a, b) => b.score - a.score || a.uid.localeCompare(b.uid));
  return rows.map((r) => ({ ...r, rank: 1 + rows.filter((o) => o.score > r.score).length }));
}

/** Tähän mennessä näytettyjen leiripelitehtävien tunnukset: host tallettaa ne, jotta seuraava ilta ei toista samoja. */
export function naytetyt(g: GameState): string[] {
  const ids = g.plan.slice(0, g.roundIndex + 1).flatMap((item, i) => {
    // näytellyt ja piirretyt kortit kirjataan erikseen (stats.kortit); paitojen aiheet kiertävät pelin sisällä
    if (['sanaton', 'paita', 'vakooja', 'vaarataulu', 'puhelin'].includes(item.mode)) return [];
    const items = (g.questions[i]?.items ?? []) as { id?: string }[];
    // Kartalla saa koko paikkalistan harhoja varten, mutta kysyy vain ensimmäiset
    return (item.mode === 'kartta' ? items.slice(0, item.count) : items).map((x) => x.id);
  });
  return [...new Set([...ids, ...(g.stats.kortit ?? [])].filter((x): x is string => !!x))];
}

/** Leirien tilanne paremmuusjärjestyksessä. */
export function teamRanking(g: GameState, round = g.roundIndex): TeamRow[] {
  const rows = mukana(ctxOf(g)).map((t) => {
    const r = g.teamRounds[t.id] ?? [];
    const best = [...r].sort((a, b) => b.points - a.points)[0]?.mode;
    return { ...t, score: g.teamScores[t.id] ?? 0, delta: r.find((x) => x.round === round)?.points ?? 0, ...(best ? { best } : {}) };
  });
  return rows.map((r) => ({ ...r, rank: 1 + rows.filter((o) => o.score > r.score).length })).sort((a, b) => a.rank - b.rank);
}

/** Omat pisteet parhaasta alkaen. */
export function henkiloRanking(g: GameState): HenkiloRow[] {
  const rows = Object.values(g.players)
    .filter((p) => p.connected || g.omat?.[p.uid])
    .map((p) => ({ uid: p.uid, name: p.name, avatar: p.avatar, score: g.omat?.[p.uid] ?? 0 }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'fi'));
  return rows.map((r) => ({ ...r, rank: 1 + rows.filter((o) => o.score > r.score).length }));
}

/** Leirittömien pelien tulokset: omat pisteet, jos niitä jaettiin, ja yhteispelien tulokset. */
function leirittomatTulokset(g: GameState, pelit: ModeId[], yhteiset: Yhteistulos[]) {
  return { ...(pelit.some((m) => !onYhteispeli(m)) ? { henkilot: henkiloRanking(g) } : {}), ...(yhteiset.length ? { yhteiset } : {}) };
}

function scaled(g: GameState, p: PhaseSpec): PhaseSpec {
  return { ...p, durationMs: Math.round(p.durationMs * g.speed) };
}

function introPhase(g: GameState): PhaseSpec {
  const item = g.plan[g.roundIndex];
  return {
    name: 'intro',
    durationMs: g.teams.length ? 0 : INTRO_MS,
    input: null,
    audience: 'all',
    view: {
      kind: 'intro',
      mode: item.mode,
      round: g.roundIndex,
      totalRounds: g.plan.length,
      final: g.plan.length > 1 && g.roundIndex === g.plan.length - 1,
    },
  };
}

function nextPlayable(g: GameState, from: number): number {
  for (let i = from; i < g.plan.length; i++) {
    if (playable(g, i)) return i;
    g.skipped.push(i);
  }
  return -1;
}

function startRound(g: GameState, idx: number): PhaseSpec {
  if (idx < 0) {
    g.stage = 'podium';
    g.roundIndex = g.plan.length;
    return {
      name: 'podium',
      durationMs: 0,
      input: null,
      audience: 'all',
      view: { kind: 'podium', ranking: ranking(g), ...(vainLeirittomia(g.plan) ? leirittomatTulokset(g, g.plan.map((x) => x.mode), g.yhteiset ?? []) : { teams: teamRanking(g) }) },
    };
  }
  g.roundIndex = idx;
  if (!vainLeirittomia(g.plan)) g.omat = {};
  g.stage = 'intro';
  g.modeState = null;
  g.stats.roundStartScores = Object.fromEntries(Object.values(g.players).map((p) => [p.uid, p.score]));
  return introPhase(g);
}

function finishRound(g: GameState): PhaseSpec {
  const mode = currentMode(g)!;
  if (mode.finish) applyResolution(g, mode.finish(g.modeState, ctxOf(g)));
  const { mode: id } = g.plan[g.roundIndex];
  const yhteinen = mode.yhteistulos ? [{ mode: id, ...mode.yhteistulos(g.modeState) }] : [];
  (g.yhteiset ??= []).push(...yhteinen);
  for (const p of Object.values(g.players)) p.alive = true;
  const next = nextPlayable(g, g.roundIndex + 1);
  if (next < 0) return startRound(g, -1);
  g.stage = 'scoreboard';
  return {
    name: 'scoreboard',
    durationMs: g.teams.length ? 0 : SCOREBOARD_MS,
    input: null,
    audience: 'all',
    view: {
      kind: 'scoreboard',
      round: g.roundIndex,
      totalRounds: g.plan.length,
      ranking: ranking(g),
      ...(onLeiriton(id) ? leirittomatTulokset(g, [id], yhteinen) : g.teams.length ? { teams: teamRanking(g) } : {}),
      nextMode: g.plan[next].mode,
      nextRound: next,
    },
  };
}

/** Tarkistaa yhden pelaajan syötteen nykyiseen vaiheeseen. */
export function validateInput(g: GameState, uid: Uid, raw: unknown): Validation {
  const p = g.players[uid];
  const phase = g.phase;
  if (!p || !phase || !phase.input || g.stage !== 'round') return { ok: false, reason: 'no-input' };
  if (!inAudience(phase.audience, p)) return { ok: false, reason: 'not-in-audience' };
  const mode = currentMode(g)!;
  return mode.validateInput(g.modeState, phase, raw, p, ctxOf(g));
}

/** Pelaajat, joiden vastausta odotetaan (yhdistetyt ja vaiheeseen osallistuvat). */
export function expectedResponders(g: GameState): Uid[] {
  if (!g.phase?.input || g.stage !== 'round') return [];
  const connected = Object.fromEntries(Object.entries(g.players).filter(([, p]) => p.connected));
  return audienceUids(g.phase.audience, connected);
}

export function isPhaseComplete(g: GameState, inputs: Record<Uid, unknown>): boolean {
  const expected = expectedResponders(g);
  if (!g.phase?.input) return false;
  return expected.length > 0 && expected.every((uid) => {
    const raw = inputs[uid];
    return raw !== undefined && onValmis(g, uid, raw);
  });
}

/** Onko pelaajan vastaus kelvollinen ja lopullinen. Kesken oleva vuoro kelpaa, mutta ei vielä päätä vaihetta. */
export function onValmis(g: GameState, uid: Uid, raw: unknown): boolean {
  const v = validateInput(g, uid, raw);
  return v.ok && !currentMode(g)?.kesken?.(g.modeState, g.phase!, v.value);
}

/**
 * Päättää nykyisen vaiheen annetuilla syötteillä ja siirtyy seuraavaan.
 * Puhdas funktio: palauttaa uuden tilan, alkuperäinen säilyy.
 */
export function advance(game: GameState, inputs: Record<Uid, TimedInput> = {}): GameState {
  const g = clone(game);
  if (g.stage === 'podium') return g;

  let saivat: Record<Uid, number> = {};
  if (g.stage === 'round' && g.phase) {
    const valid: Record<Uid, TimedInput> = {};
    if (g.phase.input) {
      for (const [uid, inp] of Object.entries(inputs)) {
        const v = validateInput(g, uid, inp.value);
        if (v.ok) valid[uid] = { value: v.value, ms: Math.max(0, inp.ms) };
      }
    }
    const res = currentMode(g)!.resolve(g.modeState, g.phase, valid, ctxOf(g));
    applyResolution(g, res);
    saivat = res.deltas;
  }

  let phase: PhaseSpec;
  switch (g.stage) {
    case 'lobby':
      phase = startRound(g, nextPlayable(g, 0));
      break;
    case 'scoreboard':
      phase = startRound(g, nextPlayable(g, g.roundIndex + 1));
      break;
    case 'intro': {
      const mode = currentMode(g)!;
      const item = g.plan[g.roundIndex];
      g.stage = 'round';
      g.modeState = mode.init({ ...ctxOf(g), questions: g.questions[g.roundIndex], count: item.count, apu: g.apu });
      const p = mode.nextPhase(g.modeState, ctxOf(g));
      phase = p === 'round-end' ? finishRound(g) : p;
      break;
    }
    case 'round': {
      const p = currentMode(g)!.nextPhase(g.modeState, ctxOf(g));
      phase = p === 'round-end' ? finishRound(g) : p;
      break;
    }
    default:
      throw new Error(`unknown stage ${g.stage}`);
  }
  // leirittömän pelin omat pisteet kulkevat näkymässä: puhelin näyttää ne ylälaidassa, ja tulosruutu kertoo, mitä juuri tuli
  const nyt = g.stage === 'round' ? g.plan[g.roundIndex].mode : null;
  if (nyt && onLeiriton(nyt) && !onYhteispeli(nyt)) phase = { ...phase, view: { ...phase.view, pisteet: { ...g.omat }, ...(Object.keys(saivat).length ? { saivat } : {}) } };
  g.phase = scaled(g, phase);
  g.step++;
  return g;
}

/** Hostin moderointi (esim. asiaton bluffi). Palauttaa uuden tilan. */
export function moderate(game: GameState, uid: Uid): GameState {
  const g = clone(game);
  const mode = currentMode(g);
  if (g.stage !== 'round' || !g.phase || !mode?.moderate) return g;
  const view = mode.moderate(g.modeState, g.phase, uid, ctxOf(g));
  if (view) g.phase = { ...g.phase, view };
  return g;
}

export function answerKey(g: GameState): unknown {
  const mode = currentMode(g);
  if (g.stage !== 'round' || !g.phase || !mode?.answerKey) return null;
  // oma satunnaisuus: avaimen lukeminen ei saa muuttaa pelin kulkua
  const ctx = { ...ctxOf(g), rng: createRng({ rngState: g.rngState ^ (g.step * 7919 + 13) }) };
  return mode.answerKey(g.modeState, g.phase, ctx) ?? null;
}

/** Liittyneet, nimen/avatarin muutokset ja yhteystila. Pisteet ja elossa-tila pysyvät moottorilla. */
export function syncPlayers(
  game: GameState,
  roster: Record<Uid, Pick<Player, 'name' | 'avatar' | 'connected' | 'team'>>,
): GameState {
  const g = clone(game);
  for (const [uid, r] of Object.entries(roster)) {
    const p = g.players[uid];
    if (p) Object.assign(p, { name: r.name, avatar: r.avatar, connected: r.connected, ...(r.team ? { team: r.team } : {}) });
    else g.players[uid] = { uid, name: r.name, avatar: r.avatar, connected: r.connected, score: 0, alive: true, ...(r.team ? { team: r.team } : {}) };
  }
  if (g.teams?.length) {
    jaaLeireihin(g.players, g.teams);
    for (const p of Object.values(g.players)) p.score = g.teamScores[p.team ?? ''] ?? 0;
  }
  for (const uid of Object.keys(g.players)) if (!(uid in roster)) g.players[uid].connected = false;
  return g;
}

export function removePlayer(game: GameState, uid: Uid): GameState {
  const g = clone(game);
  delete g.players[uid];
  return g;
}

/** "Pelaa uudestaan samalla porukalla" */
export function rematch(game: GameState, pack: QuestionPack, plan: PlanItem[] = game.plan, seed = game.seed + 1, teemat: Teemat = {}, nahdyt: readonly string[] = naytetyt(game)): GameState {
  return createGame({ seed, plan, pack, players: game.players, speed: game.speed, joulu: teemat.joulu, omaPaketti: teemat.omaPaketti, nahdyt, ...(game.teams?.length ? { teams: game.teams } : {}) });
}
