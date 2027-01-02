import { kokeenKesto } from '../leiri/kokeet.tsx';
import {
  advance,
  answerKey,
  botAnswer,
  createGame,
  currentMode,
  inAudience,
  isPhaseComplete,
  valitseMatka,
  isSuspicious,
  moderate,
  naytetyt,
  rematch as rematchGame,
  removePlayer,
  syncPlayers,
  stepKey,
  validateInput,
  type GameState,
  type LeiriModeId,
  type Teemat,
  type PlanItem,
  type QuestionPack,
  type TimedInput,
  type Uid,
} from '@halina/engine';
import { ilmanJuhlaa } from '../lib/juhla.ts';
import type { FreeText, HostLike, RawInput, StartOptions } from '../host/controller.ts';
import { AVATAR_IDS, julkinenVaihe, lobbyState, pelaajiksi, siistiTiedot, type OmatTiedot, type PlayerRow, type StateRow } from '../lib/shared.ts';
import { jatketaanko, odotus, tauolle, tauolta, vaiheenTila } from '../lib/jatkuu.ts';
import { lisaaNahdyt, lueNahdyt, lueTasot } from '../lib/muisti.ts';
import type { JoukkueRow, Joukkueet } from '../lib/joukkueet.ts';

export const ME = 'me';
const BOT_NAMES = ['Botti Aino', 'Botti Eetu', 'Botti Siiri', 'Botti Onni', 'Botti Venla', 'Botti Leevi', 'Botti Helmi', 'Botti Topi'];
const ALL_ANSWERED_GRACE_MS = 700;

/**
 * Selaindemo: sama pelimoottori ja samat näkymät kuin oikeassa pelissä, mutta Firebasen
 * tilalla on muistissa pyörivä tila ja muut pelaajat ovat botteja.
 */
export class DemoController implements HostLike {
  readonly code: string;
  readonly accuracy: number;
  kicked = new Set<Uid>();
  game: GameState | null = null;
  roster: Record<Uid, PlayerRow> = {};
  joukkueet: Joukkueet = {};
  inputs: Record<Uid, RawInput> = {};
  state: StateRow | null = lobbyState();
  reviewed = new Set<Uid>();
  hiddenTexts = new Set<Uid>();
  error: string | null = null;
  pack: QuestionPack | null = null;

  protected listeners = new Set<() => void>();
  private timers: ReturnType<typeof setTimeout>[] = [];
  private loop: ReturnType<typeof setInterval>;
  private lastInputAt = 0;
  private teemat: Teemat = {};
  esittely: LeiriModeId | null = null;
  private esittelyTauko = false;
  /** laitteet, joiden puolesta botti ei vastaa (demossa itse ohjattu laite) */
  ohjattu = new Set<Uid>();

  /** kirjataanko näytetyt tehtävät muistiin (yksin kokeilu ei saa kuluttaa oikeiden iltojen tehtäviä) */
  private muistaa: boolean;

  constructor(opts: { me?: { name: string; avatar: string }; bots: number; accuracy?: number; code?: string; muistaa?: boolean }) {
    this.code = opts.code ?? 'DEMO';
    this.muistaa = opts.muistaa ?? true;
    this.accuracy = opts.accuracy ?? 0.55;
    if (opts.me) this.roster[ME] = { ...opts.me, score: 0, alive: true, connected: true, joinedAt: 0 };
    this.setBots(opts.bots);
    this.loop = setInterval(() => this.tick(), 200);
  }

  /** Bottien määrä aulassa (pelin aikana ei muuteta). */
  setBots(n: number) {
    if (this.game) return;
    const taken = new Set(Object.values(this.roster).map((r) => r.avatar));
    const roster = Object.fromEntries(Object.entries(this.roster).filter(([uid]) => !uid.startsWith('bot')));
    const colors = AVATAR_IDS.filter((a) => !taken.has(a));
    for (let i = 0; i < n; i++) {
      roster[`bot${i}`] = {
        name: BOT_NAMES[i % BOT_NAMES.length],
        avatar: colors[(i * 3) % Math.max(colors.length, 1)] ?? AVATAR_IDS[i],
        score: 0,
        alive: true,
        connected: true,
        joinedAt: 1000 + i,
      };
    }
    this.roster = roster;
    this.emit();
  }

  /** Etäpelaaja liittyi, vaihtoi nimeä tai yhteys katkesi/palasi. */
  upsertPlayer(uid: Uid, info: { name: string; avatar: string; team?: string }, connected: boolean) {
    const cur = this.roster[uid];
    if (cur && cur.name === info.name && cur.avatar === info.avatar && cur.connected === connected && (!info.team || cur.team === info.team)) return;
    this.roster = {
      ...this.roster,
      [uid]: cur ? { ...cur, ...info, connected } : { ...info, score: 0, alive: true, connected, joinedAt: Date.now() },
    };
    if (this.game) {
      this.game = syncPlayers(this.game, pelaajiksi(this.roster, this.game.players));
    }
    this.emit();
  }

  setConnected(uid: Uid, connected: boolean) {
    const cur = this.roster[uid];
    if (cur) this.upsertPlayer(uid, { name: cur.name, avatar: cur.avatar }, connected);
  }

  dispose() {
    clearInterval(this.loop);
    this.clearTimers();
  }

  now() {
    return Date.now();
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => void this.listeners.delete(fn);
  }

  protected emit() {
    this.listeners.forEach((f) => f());
  }

  private clearTimers() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }

  // ---------- syötteet ----------

  /** Pelaajan (tai botin) vastaus – vastaa sääntöjä: vain nykyiseen vaiheeseen, ei tauolla, ei aikarajan jälkeen. */
  input(uid: Uid, value: unknown) {
    const s = this.state;
    if (!s?.input || s.paused || (s.deadline && this.now() > s.deadline + 1000)) return;
    this.inputs = { ...this.inputs, [uid]: { value, at: this.now() } };
    this.lastInputAt = Date.now();
    // Vaiston varassa: botit suostuvat ihmisen ehdottamaan tähteen
    const g = this.game;
    if (value === 'tahti' && !uid.startsWith('bot') && g?.phase?.view.kind === 'l-vaisto-peli')
      for (const p of Object.values(g.players)) if (p.uid.startsWith('bot') && inAudience(g.phase.audience, p)) this.bottiVastaa(p.uid, s.stepKey, { bots: { [p.uid]: 'tahti' } }, 700 + Math.random() * 900);
    this.emit();
  }

  /** Hylätyn syötteen syy (esim. "too-close") – näytetään pelaajalle. */
  feedback(uid: Uid): string | null {
    const inp = this.inputs[uid];
    if (!inp || !this.game) return null;
    const v = validateInput(this.game, uid, inp.value);
    return v.ok ? null : v.reason;
  }

  private scheduleBots(g: GameState) {
    const phase = g.phase;
    if (!phase?.input) return;
    const step = stepKey(g);
    const key = answerKey(g);
    for (const p of Object.values(g.players)) {
      if (!p.uid.startsWith('bot') || !inAudience(phase.audience, p)) continue;
      // ilman aikarajaa botit miettivät hetken, jotta ihminen ehtii ottaa laitteen itselleen
      const kind = phase.view.kind;
      // pommissa ja Kierroksilla-pelissä botti vastaa muutamassa sekunnissa: aikaraja on ihmisille
      // Vaiston varassa: botti odottaa sitä kauemmin, mitä suurempi hyppy pinosta sen korttiin on, ja arvioi välillä väärin
      const kortti = (key as { bots?: Record<Uid, unknown> } | null)?.bots?.[p.uid];
      const delay = kind === 'l-vaisto-peli' ? 1500 + (Number(kortti) - (key as { pino: number }).pino) * 240 * (0.85 + Math.random() * 0.3) : kind === 'l-tikki-peli' ? 1000 + Math.random() * 900 : kind === 'l-tikki-valinta' ? 1800 + Math.random() * 1200 : kind === 'l-hukka-kysely' ? 11_000 + Math.random() * 4000 : (key as { yhdessa?: boolean } | null)?.yhdessa ? 5000 + Math.random() * 700 : kind === 'l-pommi-purku' ? 8000 + Math.random() * 6000 : kind === 'l-kolme-selita' ? 5000 + Math.random() * 4000 : kind === 'l-koe' ? kokeenKesto(phase.view) + 3500 + Math.random() * 3500 : phase.durationMs <= 0 ? 2500 + Math.random() * 4000 : Math.min(700 + Math.random() * phase.durationMs * 0.55, Math.max(300, phase.durationMs - 1200));
      this.bottiVastaa(p.uid, step, key, delay);
    }
  }

  private bottiVastaa(uid: Uid, step: string, key: unknown, delay: number) {
    const fire = () => {
      const phase = this.game?.phase;
      if (this.state?.stepKey !== step || !this.game || !phase?.input) return;
      if (this.state.paused) {
        this.timers.push(setTimeout(fire, 500));
        return;
      }
      const me = this.game.players[uid];
      if (!me || this.ohjattu.has(uid) || this.inputs[uid]) return;
      // Pommin yhteiset tehtävät: botti odottaa vuoroaan ja painaa yhtä aikaa vasta ihmisen jälkeen
      // Kaksoisagentissa botit eivät aloita äänestystä ihmisen puolesta
      const { jono, yhdessa = phase.view.kind === 'l-vakooja-ask' } = (key ?? {}) as { jono?: Uid[]; yhdessa?: boolean };
      const edella = jono ? jono.slice(0, jono.indexOf(uid)) : yhdessa ? Object.keys(this.game.players).filter((u) => !u.startsWith('bot') || this.ohjattu.has(u)) : [];
      if (edella.some((u) => this.game!.players[u] && inAudience(phase.audience, this.game!.players[u]) && !this.inputs[u])) {
        this.timers.push(setTimeout(fire, 200 + Math.random() * 400));
        return;
      }
      this.input(uid, botAnswer(phase.input, phase.view, uid, me.score, key, this.accuracy));
    };
    this.timers.push(setTimeout(fire, delay));
  }

  /** Vastaa heti kaikkien puuttuvien laitteiden puolesta (selaintestit). */
  vastaaHeti() {
    const g = this.game;
    if (!g?.phase?.input) return;
    const key = answerKey(g);
    const jono = (key as { jono?: Uid[] } | null)?.jono ?? [];
    for (const p of Object.values(g.players).sort((a, b) => jono.indexOf(a.uid) - jono.indexOf(b.uid))) {
      if (inAudience(g.phase.audience, p) && !this.inputs[p.uid]) this.input(p.uid, botAnswer(g.phase.input, g.phase.view, p.uid, p.score, key, this.accuracy));
    }
  }

  /** Valitsee laitteet, joita ihminen ohjaa. Vapautunut laite siirtyy takaisin botille. */
  ohjaa(uids: Uid[]) {
    const vapautuvat = [...this.ohjattu].filter((u) => !uids.includes(u));
    this.ohjattu = new Set(uids);
    const g = this.game;
    if (!g?.phase?.input) return;
    const key = answerKey(g);
    for (const u of vapautuvat) {
      if (g.players[u] && inAudience(g.phase.audience, g.players[u])) this.bottiVastaa(u, stepKey(g), key, 2500 + Math.random() * 2500);
    }
  }

  freeTexts(): FreeText[] {
    if (this.state?.input !== 'text') return [];
    return Object.entries(this.inputs)
      .filter(([, i]) => typeof i.value === 'string')
      .map(([uid, i]) => ({
        uid,
        text: String(i.value),
        flagged: isSuspicious(String(i.value)),
        hidden: this.hiddenTexts.has(uid),
      }));
  }

  markReviewed(uid: Uid) {
    this.reviewed.add(uid);
    this.emit();
  }

  asetaEsittely(m: LeiriModeId | null) {
    if (m === this.esittely) return;
    this.esittely = m;
    if (m && this.game && this.state && !this.state.paused && (this.state.durationMs > 0 || this.state.jatkoMs)) {
      this.esittelyTauko = true;
      void this.pause();
    } else if (!m && this.esittelyTauko) {
      this.esittelyTauko = false;
      void this.resume();
    }
    this.emit();
  }

  // ---------- ajosilmukka ----------

  private tick() {
    const g = this.game;
    const s = this.state;
    if (!g || !s || s.paused || this.esittely || g.stage === 'podium') return;
    if ((s.durationMs > 0 && this.now() >= s.deadline) || jatketaanko(s, this.now())) {
      void this.next(true);
      return;
    }
    if (s.input) {
      const raw = Object.fromEntries(Object.entries(this.inputs).map(([u, i]) => [u, i.value]));
      const muutos = odotus(g, s, this.lastInputAt + this.now() - Date.now(), this.now());
      if (muutos) {
        this.state = { ...s, ...muutos };
        this.emit();
      }
      const flagged = this.freeTexts().some((f) => f.flagged && !f.hidden && !this.reviewed.has(f.uid));
      if (isPhaseComplete(g, raw) && Date.now() - this.lastInputAt > (currentMode(g)?.viive ?? ALL_ANSWERED_GRACE_MS) && !flagged) void this.next(true);
    }
  }

  async next(itsestaan = false) {
    if (!this.game) return;
    this.esittelyTauko = false;
    this.asetaEsittely(null);
    const started = this.state?.startedAt ?? 0;
    const timed: Record<Uid, TimedInput> = {};
    const mode = currentMode(this.game);
    for (const [uid, inp] of Object.entries(this.inputs)) if (!this.hiddenTexts.has(uid) || mode?.moderate) timed[uid] = { value: inp.value, ms: Math.max(0, inp.at - started) };
    try {
      this.write(ilmanJuhlaa(advance(this.game, timed)), itsestaan);
    } catch (e) {
      console.error(e);
      this.error = String(e);
      this.emit();
    }
  }

  async vaihdaMatka(taso: number) {
    const g = this.game && valitseMatka(this.game, taso);
    if (g && g !== this.game) this.write(g, false);
  }

  private write(g: GameState, itsestaan: boolean) {
    this.clearTimers();
    this.game = g;
    if (g.teams?.length && this.muistaa) lisaaNahdyt(naytetyt(g));
    this.inputs = {};
    this.reviewed = new Set();
    this.hiddenTexts = new Set();
    this.state = vaiheenTila(g, this.now(), itsestaan);
    const roster = { ...this.roster };
    for (const p of Object.values(g.players)) {
      if (roster[p.uid]) roster[p.uid] = { ...roster[p.uid], score: p.score, alive: p.alive, ...(p.team && !g.yksin ? { team: p.team } : {}) };
    }
    this.roster = roster;
    this.scheduleBots(g);
    this.emit();
  }

  // ---------- hostin toiminnot ----------

  private players() {
    return pelaajiksi(this.roster);
  }

  async setTeam(uid: Uid, team: string) {
    const cur = this.roster[uid];
    if (cur) this.upsertPlayer(uid, { name: cur.name, avatar: cur.avatar, team }, cur.connected !== false);
  }

  async setTeams(jako: Record<Uid, string>) {
    this.roster = Object.fromEntries(Object.entries(this.roster).map(([u, r]) => [u, jako[u] ? { ...r, team: jako[u] } : r]));
    this.emit();
  }

  async muokkaa(uid: Uid, tiedot: OmatTiedot) {
    if (this.roster[uid]) this.roster = { ...this.roster, [uid]: { ...this.roster[uid], ...siistiTiedot(tiedot) } };
    this.emit();
  }

  async asetaJoukkue(id: string, row: JoukkueRow) {
    this.joukkueet = { ...this.joukkueet, [id]: { ...this.joukkueet[id], ...row } };
    this.emit();
  }

  secretFor(uid: Uid): Record<string, unknown> | null {
    return this.game?.phase?.secrets?.[uid] ?? null;
  }

  async start(plan: PlanItem[], pack: QuestionPack, speed = 1, opts: StartOptions = {}) {
    this.pack = pack;
    this.teemat = { joulu: !!opts.joulu, omaPaketti: !!opts.omaPaketti, aikuiset: !!opts.aikuiset };
    this.game = createGame({ seed: (Math.random() * 2 ** 31) | 0, plan, pack, players: this.players(), speed, ...this.teemat, paikatPois: opts.paikatPois, kymppiValinta: opts.kymppiValinta, nahdyt: lueNahdyt(), tasot: lueTasot(), yksin: opts.yksin, ...(opts.teams?.length ? { teams: opts.teams } : {}) });
    await this.next();
  }

  async pause() {
    const s = this.state;
    if (!s || s.paused || !this.game) return;
    this.state = { ...s, ...tauolle(s, this.now()) };
    this.emit();
  }

  async resume() {
    const s = this.state;
    if (!s?.paused) return;
    this.lastInputAt = Date.now();
    this.state = { ...s, ...tauolta(s, this.now()) };
    this.emit();
  }

  async kick(uid: Uid) {
    const { [uid]: _, ...rest } = this.roster;
    this.roster = rest;
    this.kicked.add(uid);
    if (this.game) this.game = removePlayer(this.game, uid);
    this.emit();
  }

  async hideText(uid: Uid) {
    if (!this.game) return;
    this.hiddenTexts.add(uid);
    this.reviewed.add(uid);
    this.game = moderate(this.game, uid);
    if (this.state && this.game.phase) {
      this.state = { ...this.state, data: julkinenVaihe(this.game) };
    }
    this.emit();
  }

  async rematch() {
    if (!this.game || !this.pack) return;
    this.game = rematchGame({ ...this.game, players: this.players() }, this.pack, undefined, undefined, this.teemat, lueNahdyt());
    await this.next();
  }

  async toLobby() {
    this.clearTimers();
    this.game = null;
    this.esittelyTauko = false;
    this.esittely = null;
    this.inputs = {};
    this.state = lobbyState();
    for (const uid of Object.keys(this.roster)) this.roster[uid] = { ...this.roster[uid], score: 0, alive: true };
    this.emit();
  }
}
