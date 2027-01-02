import { get, off, onChildAdded, onDisconnect, onValue, ref, remove, serverTimestamp, set, update, type Database } from 'firebase/database';
import {
  advance,
  answerKey,
  createGame,
  currentMode,
  isPhaseComplete,
  valitseMatka,
  onValmis,
  isSuspicious,
  MODES,
  moderate,
  naytetyt,
  rematch as rematchGame,
  removePlayer,
  syncPlayers,
  stepKey,
  LEIRIPELIT,
  type LeiriModeId,
  onK18,
  validateInput,
  type GameState, type KymppiValinta,
  type ModeId,
  type Muisto,
  type PlanItem,
  type Taidot,
  type QuestionPack,
  type Teemat,
  type TimedInput,
  type Team,
  type Uid,
} from '@halina/engine';
import { sisalto } from '../lib/sisalto.ts';
import { serverClock } from '../lib/hooks.ts';
import { NIMI_MAX, onVari, type JoukkueRow, type Joukkueet } from '../lib/joukkueet.ts';
import { ilmanJuhlaa } from '../lib/juhla.ts';
import { ehdota, ehdotusLuokka, luePlan, type Valinta } from '../lib/ohjelma.ts';
import { AVATAR_IDS, julkinenVaihe, koputtajat, type Koputtaja, type KoputusRow, lobbyState, paths, pelaajiksi, poistaHuone, reserveCode, ROOM_TTL_MS, siistiTiedot, vapaaVari, type AulaRow, type Komento, lueUni, type OmaIltaMuisto, type OmatTiedot, type PlayerRow, type SecretRow, type StateRow, type Uni } from '../lib/room.ts';
import { kuunteleePuhe, ohjeetOn, puheOn, setOhjeet, setPuhe } from '../lib/speech.ts';
import { animaatiotOn, kuunteleAnimaatiot, setAnimaatiot } from '../lib/animaatiot.ts';
import { automaattiOn, jatketaanko, kuunteleAutomaatti, odotus, setAutomaatti, suojattu, TYHJIA_ENINTAAN, tauolle, tauolta, vaiheenTila } from '../lib/jatkuu.ts';
import { setMuted } from '../lib/sound.ts';
import { lisaaNahdyt, lueNahdyt, lueTasot, talletaTasot } from '../lib/muisti.ts';

export interface RawInput {
  value: unknown;
  at: number;
}

/** kun kaikki ovat vastanneet, odotetaan hetki ennen vaiheen vaihtoa */
const ALL_ANSWERED_GRACE_MS = 700;
const RESUME_MIN_MS = 5_000;

export interface FreeText {
  uid: Uid;
  text: string;
  flagged: boolean;
  hidden: boolean;
}

export interface StartOptions {
  joulu?: boolean;
  /** Oma paketti */
  omaPaketti?: boolean;
  /** aikuisten tehtävät, jos kukaan ei pelaa lapsena */
  aikuiset?: boolean;
  /** Vakoojan pois jätetyt paikat */
  paikatPois?: string[];
  /** Täyden kympin pois jätetyt aiheet ja tasot */
  kymppiValinta?: KymppiValinta;
  /** tiimit nimineen ja tasoineen; vain tiimit, joissa on pelaajia */
  teams?: Team[];
  /** jokainen pelaa itse */
  yksin?: boolean;
  /** mistä valikosta peli valittiin: seuraavaksi ehdotetaan samanlaisia */
  luokka?: Luokka;
}

export type Luokka = Pick<Valinta, 'tapa' | 'kategoria'>;

/** Mitä ison näytön näkymät tarvitsevat: toteutuu sekä Firebase-hostilla että demolla. */
export interface HostLike {
  readonly code: string;
  game: GameState | null;
  roster: Record<Uid, PlayerRow>;
  inputs: Record<Uid, RawInput>;
  state: StateRow | null;
  reviewed: Set<Uid>;
  error: string | null;
  now(): number;
  subscribe(fn: () => void): () => void;
  next(): Promise<void>;
  /** vaihtaa Kuutamokeikan tai Syvissä vesissä -pelin matkan */
  vaihdaMatka(taso: number): Promise<void>;
  pause(minRemaining?: number): Promise<void>;
  resume(): Promise<void>;
  rematch(): Promise<void>;
  /** lopputuloksissa ehdotetut pelit ja suoraan ohjelmaan siirtyminen (ei Kokeile-tilassa) */
  ehdotukset?: PlanItem[];
  pelaa?(plan: PlanItem[]): Promise<void>;
  /** aula aloittaa tämän heti, kun se on mahdollista */
  odottava?: Valinta | null;
  /** peli, jonka esittely on auki televisiossa. Pelin kello pysähtyy siksi aikaa. */
  esittely: LeiriModeId | null;
  asetaEsittely(m: LeiriModeId | null): void;
  toLobby(): Promise<void>;
  kick(uid: Uid): Promise<void>;
  start(plan: PlanItem[], pack: QuestionPack, speed?: number, opts?: StartOptions): Promise<void>;
  setTeam(uid: Uid, team: string): Promise<void>;
  /** monta siirtoa kerralla (leirien jako) */
  setTeams(jako: Record<Uid, string>): Promise<void>;
  /** pelaajan nimi, väri tai helpotukset */
  muokkaa(uid: Uid, tiedot: OmatTiedot): Promise<void>;
  /** leirien itse valitsemat nimet */
  joukkueet: Joukkueet;
  asetaJoukkue(id: string, row: JoukkueRow): Promise<void>;
  freeTexts(): FreeText[];
  markReviewed(uid: Uid): void;
  hideText(uid: Uid): Promise<void>;
  /** puhelimesta ohjaava pelaaja (vain oikealla hostilla, ei demossa) */
  vetaja?: Uid | null;
  asetaVetaja?(uid: Uid): Promise<void>;
  /** vetäjän komennot, joita ohjain ei hoida itse (aulan asetukset, aloitus, lue uudelleen) */
  kuuntele?(fn: (k: Komento) => void): () => void;
  julkaiseAula?(a: Omit<AulaRow, 'puhe' | 'ohjeet' | 'animaatiot' | 'automaatti' | 'poistetut' | 'ekapeli'>): void;
  /** nukkumaan lähetetyt lapset (vain oikealla hostilla) */
  nukkumassa?: Record<Uid, Uni>;
  /** huoneen ovi ja sen takana odottavat (vain oikealla hostilla) */
  readonly ovi?: { kiinni: boolean; koputtajat: Koputtaja[] };
  asetaOvi?(kiinni: boolean): Promise<void>;
  paasta?(uid: Uid): Promise<void>;
  hylkaa?(uid: Uid): Promise<void>;
  /** illan aikana loppuun pelatut pelit, sama peli joka kerralta (vain oikealla hostilla) */
  readonly pelatut?: readonly ModeId[];
  /** kaikki lapset pois pelistä: puhelimet näyttävät hyvän yön toivotuksen */
  nukkumaan?(): Promise<void>;
  /** lapset lähtivät nukkumaan kesken pelin: aula näyttää toivotuksen, tasaa tiimit ja nollaa tämän */
  unille?: Uni[] | null;
  /** nukkumassa olevat pääsevät takaisin, kun puhelin on auki */
  herata?(): Promise<void>;
  /** poistaa huoneen kaikkine tietoineen (vain oikealla hostilla) */
  lopetaIlta?(): Promise<void>;
}

/** Mitä illan aikana on tapahtunut. Säilyy sivun päivityksen yli, mutta häviää huoneen mukana. */
interface Ilta {
  /** aloitetut pelit ehdotuksia varten */
  pelatut: ModeId[];
  /** pelatut aikajärjestyksessä, sama peli niin monta kertaa kuin se on pelattu */
  valmiit?: ModeId[];
  /** meneillään olevan pelin vaiheet, joissa joku on vastannut */
  vastattu?: number;
  pelaajat: Record<Uid, { pelit: number; muistot: OmaIltaMuisto[] }>;
  /** illan aikana näytetyt tehtävät: ne eivät toistu, vaikka ruutu vaihtuu toiseen laitteeseen */
  nahdyt?: string[];
  /** ensimmäinen peli on alkanut ja ovi on sulkeutunut sen mukana kerran */
  alkanut?: boolean;
  /** vetäjän poistamat pelaajat nimineen */
  poistetut?: Record<Uid, string>;
  /** mukautuva vaikeus: seuraava peli jatkaa siitä, mihin edellisessä päästiin */
  taidot?: Taidot;
}

/** Kesken lopetettu peli on pelattu, kun siinä on vastattu näin monessa vaiheessa. */
const VASTATTU_VAHINTAAN = 3;

/** Vanhempia komentoja ei suoriteta (esim. jono jäi talteen, kun iso näyttö oli kiinni). */
const KOMENTO_VANHENEE_MS = 30_000;

/**
 * Hostin ajosilmukka: hostin selain on pelin ainoa tuomari. Moottori (puhdas TS) laskee,
 * tämä luokka kirjoittaa tilan Firebaseen ja kuuntelee pelaajien syötteitä.
 */
export class HostController implements HostLike {
  game: GameState | null = null;
  roster: Record<Uid, PlayerRow> = {};
  inputs: Record<Uid, RawInput> = {};
  state: StateRow | null = null;
  pack: QuestionPack | null = null;
  hiddenTexts = new Set<Uid>();
  /** host on tarkistanut epäilyttävät tekstit tässä vaiheessa */
  reviewed = new Set<Uid>();
  error: string | null = null;
  vetaja: Uid | null = null;
  joukkueet: Joukkueet = {};
  ehdotukset: PlanItem[] = [];
  odottava: Valinta | null = null;
  esittely: LeiriModeId | null = null;
  lopetettu = false;
  /** peli jatkuu toisella ruudulla: tämä ruutu ei enää ohjaa sitä */
  siirtynyt = false;
  nukkumassa: Record<Uid, Uni> = {};
  unille: Uni[] | null = null;
  ovi: { kiinni: boolean; koputtajat: Koputtaja[] } = { kiinni: false, koputtajat: [] };

  /** pelatut pelit, viimeisin lopussa, ja jokaisen pelaajan ilta */
  private ilta: Ilta = { pelatut: [], pelaajat: {} };
  private vetajaLadattu = false;
  private komentoKuuntelijat = new Set<(k: Komento) => void>();
  private aulaJson = '';
  private listeners = new Set<() => void>();
  private unsubs: (() => void)[] = [];
  private inputUnsub: (() => void) | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private busy = false;
  private lastInputAt = 0;
  /** peräkkäiset vaiheet, joihin kukaan ei vastannut */
  private tyhjia = 0;
  private feedbackSent: Record<Uid, string> = {};
  private answeredSent = '';
  private clock;
  private teemat: Teemat = {};
  private luokka: Luokka = { tapa: 'tiimi', kategoria: 'kaikki' };
  /** esittely pysäytti kellon: se jatkuu, kun esittely suljetaan */
  private esittelyTauko = false;

  private constructor(
    readonly db: Database,
    readonly uid: string,
    readonly code: string,
  ) {
    this.clock = serverClock(db);
  }

  // ---------- luonti ja palautus ----------

  static async create(db: Database, uid: string): Promise<HostController> {
    const code = await reserveCode(db, uid, (koodi) => [
      set(ref(db, paths.room(koodi)), {
        meta: { hostUid: uid, status: 'lobby', createdAt: serverTimestamp(), hostConnected: true },
        state: lobbyState(),
      }),
      set(ref(db, paths.hostOnly(koodi)), { createdAt: serverTimestamp() }),
    ]);
    const c = new HostController(db, uid, code);
    c.attach();
    return c;
  }

  /** Jatkaa huonetta sivun päivityksen jälkeen. Peli palautetaan tauolle. */
  static async resume(db: Database, uid: string, code: string): Promise<HostController | null> {
    const owner = await get(ref(db, `${paths.code(code)}/hostUid`)).catch(() => null);
    if (!owner || owner.val() !== uid) return null;
    const [hostOnly, state] = await Promise.all([get(ref(db, paths.hostOnly(code))), get(ref(db, paths.state(code)))]);
    if (!hostOnly.exists()) return null;
    const c = new HostController(db, uid, code);
    const json = hostOnly.child('gameJson').val() as string | null;
    if (json) {
      c.game = JSON.parse(json);
      // paketti on jo tällä sivulla: sitä (yli 600 kt) ei kierrätetä verkon kautta, koska se hidastaisi joka aloitusta
      c.pack = await sisalto();
    }
    const ilta = hostOnly.child('ilta').val() as string | null;
    if (ilta) c.ilta = JSON.parse(ilta);
    if (c.ilta.nahdyt) lisaaNahdyt(c.ilta.nahdyt);
    c.state = state.val();
    c.attach();
    // kesken jääneessä illassa on peli, joka on sittemmin poistettu: jatketaan aulasta
    if (c.game?.plan.some((x) => !(x.mode in MODES))) {
      await c.toLobby();
      return c;
    }
    if (c.game) {
      const tapa = c.game.yksin ? 'yksin' : 'tiimi';
      c.luokka = { tapa, kategoria: 'kaikki' };
      if (!c.ilta.pelatut.length) c.ilta.pelatut = c.game.plan.map((x) => x.mode);
      if (c.game.stage === 'podium') c.ehdotukset = luePlan((await get(ref(db, `${paths.aula(code)}/ehdotukset`))).val() as string) ?? [];
    }
    if (c.game && c.state && c.game.stage !== 'podium' && !c.state.paused && c.state.stepKey === stepKey(c.game)) {
      await c.pause(RESUME_MIN_MS);
    }
    return c;
  }

  /** Vetäjä on hyväksynyt tämän ruudun: huone omiin nimiin ja peli jatkuu tauolta. */
  static async otaHuone(db: Database, uid: string, code: string): Promise<HostController | null> {
    await update(ref(db), { [`${paths.meta(code)}/hostUid`]: uid, [paths.siirto(code)]: null });
    return HostController.resume(db, uid, code);
  }

  /** Toinen ruutu on saanut huoneen. Tämä lakkaa kirjoittamasta eikä ilmoita huonetta yhteydettömäksi sulkeutuessaan. */
  private luovuta() {
    if (this.siirtynyt) return;
    this.siirtynyt = true;
    this.game = null;
    this.dispose();
    void onDisconnect(ref(this.db, `${paths.meta(this.code)}/hostConnected`)).cancel().catch(() => {});
    this.emit();
  }

  /** Siivous: hostin omat yli 24 h vanhat huoneet */
  static async cleanup(db: Database, codes: { code: string; createdAt: number }[]) {
    const now = Date.now();
    for (const c of codes) {
      if (now - c.createdAt < ROOM_TTL_MS) continue;
      // säännöt päästävät vain koodin varanneen: jo poistettu tai muille siirtynyt huone jää rauhaan
      await poistaHuone(db, c.code).catch(() => {});
    }
  }

  /** Ilta loppuu: huone ja kaikki sen tiedot poistuvat palvelimelta. Puhelimet näkevät, että peli on päättynyt. */
  async lopetaIlta() {
    this.dispose();
    await onDisconnect(ref(this.db, `${paths.meta(this.code)}/hostConnected`)).cancel().catch(() => {});
    try {
      await poistaHuone(this.db, this.code);
      this.lopetettu = true;
      this.emit();
    } catch (e) {
      this.fail(e);
    }
  }

  private attach() {
    const metaPath = paths.meta(this.code);
    this.unsubs.push(
      onValue(ref(this.db, '.info/connected'), (snap) => {
        if (snap.val() !== true) return;
        onDisconnect(ref(this.db, `${metaPath}/hostConnected`))
          .set(false)
          .then(() => set(ref(this.db, `${metaPath}/hostConnected`), true))
          .catch(() => {});
      }),
    );
    this.unsubs.push(
      onValue(ref(this.db, `${metaPath}/hostUid`), (snap) => {
        if (snap.val() && snap.val() !== this.uid) this.luovuta();
      }),
    );
    this.unsubs.push(
      onValue(ref(this.db, paths.players(this.code)), (snap) => {
        this.roster = (snap.val() as Record<Uid, PlayerRow>) ?? {};
        void this.varmistaVetaja();
        this.erotaVarit();
        if (this.game) {
          this.game = syncPlayers(this.game, pelaajiksi(this.roster, this.game.players));
        }
        this.emit();
      }),
    );
    this.unsubs.push(
      onValue(ref(this.db, paths.state(this.code)), (snap) => {
        this.state = snap.val();
        this.listenInputs();
        this.emit();
      }),
    );
    this.unsubs.push(
      onValue(ref(this.db, `${metaPath}/vetaja`), (snap) => {
        this.vetaja = (snap.val() as Uid | null) ?? null;
        this.vetajaLadattu = true;
        void this.varmistaVetaja();
        this.emit();
      }),
    );
    this.unsubs.push(
      onValue(ref(this.db, paths.joukkueet(this.code)), (snap) => {
        this.joukkueet = (snap.val() as Joukkueet | null) ?? {};
        this.emit();
      }),
    );
    this.unsubs.push(
      onValue(ref(this.db, `${paths.room(this.code)}/kicked`), (snap) => {
        this.nukkumassa = Object.fromEntries(Object.entries((snap.val() ?? {}) as Record<Uid, unknown>).flatMap(([u, x]) => { const uni = lueUni(x); return uni ? [[u, uni]] : []; }));
        this.emit();
      }),
    );
    this.unsubs.push(
      onValue(ref(this.db, `${metaPath}/ovi`), (snap) => {
        this.ovi = { ...this.ovi, kiinni: snap.val() === 'kiinni' };
        this.emit();
      }),
    );
    this.unsubs.push(
      onValue(ref(this.db, paths.koputukset(this.code)), (snap) => {
        this.ovi = { ...this.ovi, koputtajat: koputtajat(snap.val() as Record<Uid, KoputusRow> | null) };
        this.emit();
      }),
    );
    // vetäjän komennot: suoritetaan ja poistetaan jonosta
    this.unsubs.push(
      onChildAdded(ref(this.db, paths.ohjaus(this.code)), (snap) => {
        const k = snap.val() as (Komento & { at?: number }) | null;
        void remove(snap.ref).catch(() => {});
        if (k && this.now() - (k.at ?? 0) < KOMENTO_VANHENEE_MS) this.suorita(k);
      }),
    );
    // ääneen lukemisen tila näkyy vetäjälle
    this.unsubs.push(kuunteleePuhe(() => void update(ref(this.db, paths.aula(this.code)), { puhe: puheOn(), ohjeet: ohjeetOn() }).catch(() => {})));
    this.unsubs.push(kuunteleAnimaatiot(() => void update(ref(this.db, paths.aula(this.code)), { animaatiot: animaatiotOn() }).catch(() => {})));
    this.unsubs.push(kuunteleAutomaatti(() => {
      void update(ref(this.db, paths.aula(this.code)), { automaatti: automaattiOn() }).catch(() => {});
      // kesken vaiheen päälle kytketty ei hyppää heti eteenpäin
      if (automaattiOn() && this.state?.jatkoMs && !this.state.paused) void update(ref(this.db, paths.state(this.code)), { jatkuu: this.now() + this.state.jatkoMs }).catch(() => {});
    }));
    this.timer = setInterval(() => this.tick(), 200);
  }

  // ---------- vetäjä ----------

  /** Ensimmäisenä liittynyt on vetäjä. Jos vetäjä poistetaan, tehtävä siirtyy seuraavalle. */
  private async varmistaVetaja() {
    if (!this.vetajaLadattu || (this.vetaja && this.roster[this.vetaja])) return;
    const jono = Object.entries(this.roster).sort((a, b) => (a[1].joinedAt ?? 0) - (b[1].joinedAt ?? 0));
    const uusi = (jono.find(([, p]) => p.connected !== false) ?? jono[0])?.[0] ?? null;
    if (uusi !== this.vetaja) await this.asetaVetaja(uusi).catch((e) => this.fail(e));
  }

  /** Kaksi yhtä aikaa liittynyttä on voinut saada saman värin: myöhemmin tullut vaihtaa. */
  private erotaVarit() {
    const jono = Object.entries(this.roster).sort((a, b) => (a[1].joinedAt ?? 0) - (b[1].joinedAt ?? 0) || (a[0] < b[0] ? -1 : 1));
    if (jono.length > AVATAR_IDS.length) return;
    const varatut: string[] = [];
    for (const [uid, p] of jono) {
      if (varatut.includes(p.avatar)) {
        void this.muokkaa(uid, { avatar: vapaaVari(Object.values(this.roster).map((x) => x.avatar)) });
        return;
      }
      varatut.push(p.avatar);
    }
  }

  async asetaVetaja(uid: Uid | null) {
    this.vetaja = uid;
    await set(ref(this.db, `${paths.meta(this.code)}/vetaja`), uid);
    this.emit();
  }

  kuuntele(fn: (k: Komento) => void) {
    this.komentoKuuntelijat.add(fn);
    return () => void this.komentoKuuntelijat.delete(fn);
  }

  julkaiseAula(a: Omit<AulaRow, 'puhe' | 'ohjeet' | 'animaatiot' | 'automaatti' | 'poistetut' | 'ekapeli'>) {
    const row: AulaRow = { ...a, puhe: puheOn(), ohjeet: ohjeetOn(), animaatiot: animaatiotOn(), automaatti: automaattiOn(), poistetut: this.poistetut(), ...(this.ilta.alkanut ? {} : { ekapeli: true }), ...(this.esittely ? { esittely: this.esittely } : {}) };
    const json = JSON.stringify(row);
    if (json === this.aulaJson) return;
    this.aulaJson = json;
    void set(ref(this.db, paths.aula(this.code)), row).catch((e) => this.fail(e));
  }

  asetaEsittely(m: LeiriModeId | null) {
    if (m === this.esittely) return;
    this.esittely = m;
    this.aulaJson = '';
    void update(ref(this.db, paths.aula(this.code)), { esittely: m }).catch((e) => this.fail(e));
    if (m && this.game && this.state && !this.state.paused && (this.state.durationMs > 0 || this.state.jatkoMs)) {
      this.esittelyTauko = true;
      void this.pause();
    } else if (!m && this.esittelyTauko) {
      this.esittelyTauko = false;
      void this.resume();
    }
    this.emit();
  }

  private suorita(k: Komento) {
    const s = this.state;
    const g = this.game;
    switch (k.tyyppi) {
      case 'jatka':
        // vain se vaihe, jonka vetäjä näki: tuplapainallus tai viive ei hyppää seuraavan yli. Esittelyn Pelaa on aina tarkoituksellinen.
        if (g && s && g.stage !== 'podium' && k.arvo === s.stepKey && (this.esittely || !suojattu(s, this.now()))) void this.next();
        return;
      case 'hoputa':
        if (g && s?.input && !s.paused && k.arvo === s.stepKey) void update(ref(this.db, paths.state(this.code)), { hoputus: this.now() }).catch(() => {});
        return;
      case 'tauko':
        void this.pause();
        return;
      case 'jatkaTauko':
        void this.resume();
        return;
      case 'esittely':
        this.asetaEsittely((LEIRIPELIT as string[]).includes(k.arvo ?? '') ? (k.arvo as LeiriModeId) : null);
        return;
      case 'lopeta':
        if (g) void this.toLobby();
        return;
      case 'pelaa': {
        const plan = luePlan(k.arvo);
        if (g?.stage === 'podium' && plan?.length) void this.pelaa(plan);
        return;
      }
      case 'nukkumaan':
        // aulassa saman tekee aula, joka jakaa myös tiimit
        if (g) void this.unilleKesken();
        else this.komentoKuuntelijat.forEach((f) => f(k));
        return;
      case 'uusinta':
        if (g?.stage === 'podium') void this.rematch();
        return;
      case 'vetaja':
        if (k.arvo && this.roster[k.arvo]) void this.asetaVetaja(k.arvo);
        return;
      case 'puhe':
        setPuhe(k.arvo === '1');
        return;
      case 'aanet':
        setMuted(k.arvo !== '1');
        return;
      case 'ohjeet':
        setOhjeet(k.arvo === '1');
        return;
      case 'animaatiot':
        setAnimaatiot(k.arvo === '1');
        return;
      case 'automaatti':
        setAutomaatti(k.arvo === '1');
        return;
      case 'leiri': {
        try {
          const { uid, team } = JSON.parse(k.arvo ?? '') as { uid: Uid; team: string };
          if (!this.roster[uid] || !onVari(team)) return;
          if (g) {
            // kesken pelin vain käynnissä olevan pelin tiimien välillä, eikä yksikään tiimi jää tyhjäksi
            const vanha = this.roster[uid].team;
            if (!g.yksin && g.teams.some((x) => x.id === team) && Object.entries(this.roster).some(([u, p]) => u !== uid && p.team === vanha)) void this.setTeam(uid, team);
            return;
          }
          // aula lukitsee jaon ennen siirtoa, ettei se jaa leirejä uudelleen
          this.komentoKuuntelijat.forEach((f) => f(k));
          void this.setTeam(uid, team);
        } catch {
          /* rikkinäinen komento */
        }
        return;
      }
      case 'joukkue': {
        try {
          const { id, nimi } = JSON.parse(k.arvo ?? '') as { id: string } & JoukkueRow;
          const row: JoukkueRow = typeof nimi === 'string' && nimi.trim() ? { nimi: nimi.trim().slice(0, NIMI_MAX) } : {};
          if (Object.keys(row).length) void this.asetaJoukkue(id, row);
        } catch {
          /* rikkinäinen komento */
        }
        return;
      }
      case 'poista':
        if (k.arvo && this.roster[k.arvo] && k.arvo !== this.vetaja) void this.kick(k.arvo).catch((e) => this.fail(e));
        return;
      case 'ovi':
        void this.asetaOvi(k.arvo === '1');
        return;
      case 'paasta':
        if (k.arvo) void this.paasta(k.arvo);
        return;
      case 'hylkaa':
        if (k.arvo) void this.hylkaa(k.arvo);
        return;
      case 'matka':
        void this.vaihdaMatka(Number(k.arvo));
        return;
      case 'palauta':
        if (k.arvo) void this.palauta(k.arvo).catch((e) => this.fail(e));
        return;
      case 'tiedot': {
        try {
          const { uid, ...tiedot } = JSON.parse(k.arvo ?? '') as { uid: Uid } & Record<string, unknown>;
          void this.muokkaa(uid, tiedot);
        } catch {
          /* rikkinäinen komento */
        }
        return;
      }
      default:
        this.komentoKuuntelijat.forEach((f) => f(k));
    }
  }

  dispose() {
    this.unsubs.forEach((u) => u());
    this.inputUnsub?.();
    if (this.timer) clearInterval(this.timer);
    off(ref(this.db, paths.players(this.code)));
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => void this.listeners.delete(fn);
  }

  private emit() {
    this.listeners.forEach((f) => f());
  }

  now() {
    return this.clock.now();
  }

  // ---------- syötteet ----------

  private listenedStep = '';

  private listenInputs() {
    const step = this.state?.stepKey ?? '';
    if (step === this.listenedStep) return;
    this.listenedStep = step;
    this.inputUnsub?.();
    this.inputs = {};
    this.feedbackSent = {};
    this.answeredSent = '';
    this.reviewed = new Set();
    this.hiddenTexts = new Set();
    if (!step || step === 'lobby' || !this.state?.input) return;
    this.inputUnsub = onValue(ref(this.db, paths.inputs(this.code, step)), (snap) => {
      if (this.state?.stepKey !== step) return;
      this.inputs = (snap.val() as Record<Uid, RawInput>) ?? {};
      this.lastInputAt = Date.now();
      void this.onInputs(step);
      this.emit();
    });
  }

  /** Moottori on toinen suoja: hylätyistä syötteistä palaute pelaajalle (esim. "Liian lähellä totuutta!") */
  private async onInputs(step: string) {
    const g = this.game;
    if (!g || stepKey(g) !== step) return;
    const updates: Record<string, unknown> = {};
    const answered: Record<Uid, true> = {};
    for (const [uid, inp] of Object.entries(this.inputs)) {
      const v = validateInput(g, uid, inp.value);
      const reason = v.ok ? '' : v.reason;
      // kesken oleva vuoro (Kierroksilla) kelpaa mutta ei ole vielä vastaus
      if (onValmis(g, uid, inp.value)) answered[uid] = true;
      if ((this.feedbackSent[uid] ?? '') !== reason) {
        this.feedbackSent[uid] = reason;
        updates[paths.feedback(this.code, uid)] = reason ? { stepKey: step, reason } : null;
      }
    }
    const key = Object.keys(answered).sort().join(',');
    if (key !== this.answeredSent) {
      this.answeredSent = key;
      updates[paths.progress(this.code)] = { stepKey: step, answered };
    }
    if (Object.keys(updates).length) await update(ref(this.db), updates).catch((e) => this.fail(e));
  }

  /** Vapaatekstit moderointia varten (Bluffi) */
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

  private unreviewedFlags(): boolean {
    return this.freeTexts().some((f) => f.flagged && !f.hidden && !this.reviewed.has(f.uid));
  }

  markReviewed(uid: Uid) {
    this.reviewed.add(uid);
    this.emit();
  }

  // ---------- ajosilmukka ----------

  private tick() {
    const g = this.game;
    const s = this.state;
    if (!g || !s || this.busy || s.paused || this.esittely || g.stage === 'podium') return;
    if (s.stepKey !== stepKey(g)) return;
    const now = this.now();
    if (s.durationMs > 0 && now >= s.deadline) return void this.next(true);
    if (jatketaanko(s, now)) {
      if (!s.input) return void this.next(true);
      // tarkistamaton teksti ei pääse ruudulle, eikä myöskään pysäytä peliä
      const tarkistettavat = this.freeTexts().filter((f) => f.flagged && !f.hidden && !this.reviewed.has(f.uid));
      if (tarkistettavat.length) return tarkistettavat.forEach((f) => void this.hideText(f.uid));
      this.tyhjia = Object.keys(this.inputs).length ? 0 : this.tyhjia + 1;
      // kukaan ei ole vastannut pitkään aikaan: peli odottaa tauolla eikä pelaa itseään loppuun
      if (this.tyhjia >= TYHJIA_ENINTAAN) {
        this.tyhjia = 0;
        return void this.pause();
      }
      return void this.next(true);
    }
    if (s.input) {
      const raw = Object.fromEntries(Object.entries(this.inputs).map(([u, i]) => [u, i.value]));
      const muutos = odotus(g, s, this.lastInputAt + now - Date.now(), now);
      if (muutos) void update(ref(this.db, paths.state(this.code)), muutos).catch(() => {});
      if (isPhaseComplete(g, raw) && Date.now() - this.lastInputAt > (currentMode(g)?.viive ?? ALL_ANSWERED_GRACE_MS) && !this.unreviewedFlags()) {
        void this.next(true);
      }
    }
  }

  private timedInputs(): Record<Uid, TimedInput> {
    const started = this.state?.startedAt ?? 0;
    const out: Record<Uid, TimedInput> = {};
    const mode = this.game && currentMode(this.game);
    for (const [uid, inp] of Object.entries(this.inputs)) {
      // piilotettu teksti: Bluffi korvaa sen itse, muissa peleissä vastaus jää pois
      if (this.hiddenTexts.has(uid) && !mode?.moderate) continue;
      out[uid] = { value: inp.value, ms: Math.max(0, (Number(inp.at) || started) - started) };
    }
    return out;
  }

  /** Päättää nykyisen vaiheen ja kirjoittaa seuraavan (myös "Ohita"). itsestaan = kukaan ei painanut nappia. */
  async next(itsestaan = false) {
    if (!this.game || this.busy) return;
    this.busy = true;
    this.esittelyTauko = false;
    this.asetaEsittely(null);
    try {
      const g = ilmanJuhlaa(advance(this.game, this.timedInputs()));
      await this.write(g, itsestaan);
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy = false;
    }
  }

  async vaihdaMatka(taso: number) {
    for (let i = 0; i < 20 && this.busy; i++) await new Promise((r) => setTimeout(r, 150));
    if (!this.game || this.busy) return;
    const g = valitseMatka(this.game, taso);
    if (g === this.game) return;
    this.busy = true;
    try {
      await this.write(g, false);
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy = false;
    }
  }

  private async write(g: GameState, itsestaan: boolean) {
    const phase = g.phase!;
    const state = vaiheenTila(g, this.now(), itsestaan);
    const c = this.code;
    const updates: Record<string, unknown> = {
      [paths.state(c)]: state,
      [paths.progress(c)]: { stepKey: state.stepKey },
      [`rooms/${c}/inputs`]: null,
      [`rooms/${c}/feedback`]: null,
      [`rooms/${c}/secret`]: phase.secrets
        ? Object.fromEntries(Object.entries(phase.secrets).map(([u, x]) => [u, { stepKey: state.stepKey, data: JSON.stringify(x) } satisfies SecretRow]))
        : null,
      [`${paths.meta(c)}/status`]: g.stage === 'podium' ? 'finished' : 'playing',
      [`${paths.hostOnly(c)}/gameJson`]: JSON.stringify(g),
      [`${paths.hostOnly(c)}/answerKey`]: { stepKey: state.stepKey, value: JSON.stringify(answerKey(g)) },
    };
    for (const p of Object.values(g.players)) {
      if (!this.roster[p.uid]) continue;
      updates[`${paths.player(c, p.uid)}/score`] = p.score;
      updates[`${paths.player(c, p.uid)}/alive`] = p.alive;
      // yksin pelattaessa tiimi on pelaajan oma tunnus: valitut tiimit jäävät talteen seuraavaa tiimipeliä varten
      if (!g.yksin && onVari(p.team)) updates[`${paths.player(c, p.uid)}/team`] = p.team;
    }
    const mode = g.plan[g.roundIndex]?.mode;
    if (mode && mode !== this.ilta.pelatut.at(-1)) this.ilta.pelatut.push(mode);
    // kuinka pitkälle peliä on pelattu: keskenkin lopetettu saa Pelattu-merkin, mutta pelkkä vilkaisu ei
    if (g.stage !== this.game?.stage || g.roundIndex !== this.game?.roundIndex) {
      this.merkitsePelatuksi(g.stage !== 'round' && this.game?.stage === 'round');
      this.ilta.vastattu = 0;
    } else if (this.state?.input && Object.keys(this.inputs).length) this.ilta.vastattu = (this.ilta.vastattu ?? 0) + 1;
    // peli päättyi: jokaiselle merkintä iltaan
    if (this.game?.stage === 'round' && g.stage !== 'round') for (const u of Object.keys(g.players)) (this.ilta.pelaajat[u] ??= { pelit: 0, muistot: [] }).pelit++;
    if (g.stage === 'podium' && this.game?.stage !== 'podium') this.kirjaaMuistot(g);
    if (g.stats.taidot) this.ilta.taidot = g.stats.taidot;
    if (g.stats.tasot) talletaTasot(g.stats.tasot);
    if (g.teams?.length) {
      const ids = naytetyt(g);
      lisaaNahdyt(ids);
      this.ilta.nahdyt = [...new Set([...(this.ilta.nahdyt ?? []), ...ids])];
    }
    updates[`${paths.hostOnly(c)}/ilta`] = JSON.stringify(this.ilta);
    if (g.stage === 'podium') {
      this.ehdotukset = this.uudetEhdotukset(g);
      updates[`${paths.aula(c)}/ehdotukset`] = JSON.stringify(this.ehdotukset);
    }
    this.game = g;
    await update(ref(this.db), updates);
  }

  /** Lopputuloksissa saadut muistot jokaisen omaan iltaan. */
  private kirjaaMuistot(g: GameState) {
    const muistot = ((g.phase?.view.muistot ?? []) as Muisto[]);
    for (const u of Object.keys(g.players)) {
      const oma = (this.ilta.pelaajat[u] ??= { pelit: 0, muistot: [] });
      for (const { uids, ...m } of muistot) if (uids.includes(u)) oma.muistot = [...oma.muistot.filter((x) => x.id !== m.id), m];
    }
  }

  // ---------- hostin toiminnot ----------

  async setTeam(uid: Uid, team: string) {
    await update(ref(this.db, paths.player(this.code, uid)), { team });
  }

  async setTeams(jako: Record<Uid, string>) {
    const updates = Object.fromEntries(Object.entries(jako).filter(([u, x]) => this.roster[u] && onVari(x)).map(([u, x]) => [`${paths.player(this.code, u)}/team`, x]));
    if (Object.keys(updates).length) await update(ref(this.db), updates).catch((e) => this.fail(e));
  }

  async muokkaa(uid: Uid, tiedot: OmatTiedot) {
    const row = siistiTiedot(tiedot);
    if (this.roster[uid] && Object.keys(row).length) await update(ref(this.db, paths.player(this.code, uid)), row).catch((e) => this.fail(e));
  }

  async asetaJoukkue(id: string, row: JoukkueRow) {
    if (onVari(id)) await update(ref(this.db, paths.joukkue(this.code, id)), row);
  }

  // ---------- ovi ----------

  /** Ovi kiinni: uusi tulija koputtaa. Mukana olevat pääsevät aina takaisin, vaikka poistuisivat välillä itse. */
  async asetaOvi(kiinni: boolean) {
    const updates: Record<string, unknown> = { [`${paths.meta(this.code)}/ovi`]: kiinni ? 'kiinni' : null };
    if (kiinni) for (const u of Object.keys(this.roster)) updates[paths.paasy(this.code, u)] = true;
    await update(ref(this.db), updates).catch((e) => this.fail(e));
  }

  /** Koputtanut puhelin liittyy itse heti luvan saatuaan. */
  async paasta(uid: Uid) {
    if (!this.ovi.koputtajat.some((x) => x.uid === uid)) return;
    await update(ref(this.db), { [paths.paasy(this.code, uid)]: true, [paths.koputus(this.code, uid)]: null }).catch((e) => this.fail(e));
  }

  /** Ei päästetä: tulija menee poistettujen listaan, josta vahingossa hylätyn saa takaisin. '*' = kaikki koputtajat. */
  async hylkaa(uid: Uid) {
    const pois = this.ovi.koputtajat.filter((x) => uid === '*' || x.uid === uid);
    if (!pois.length) return;
    this.ilta.poistetut = { ...this.ilta.poistetut, ...Object.fromEntries(pois.map((x) => [x.uid, x.name])) };
    await update(ref(this.db), { ...Object.fromEntries(pois.flatMap((x) => [[paths.kicked(this.code, x.uid), true], [paths.koputus(this.code, x.uid), null]])), ...this.poistetutRivi() }).catch((e) => this.fail(e));
  }

  async start(plan: PlanItem[], pack: QuestionPack, speed = 1, opts: StartOptions = {}) {
    if (!this.ilta.alkanut) {
      this.ilta.alkanut = true;
      void this.asetaOvi(true);
    }
    const players = pelaajiksi(this.roster);
    this.pack = pack;
    this.teemat = { joulu: !!opts.joulu, omaPaketti: !!opts.omaPaketti, aikuiset: !!opts.aikuiset };
    if (opts.luokka) this.luokka = opts.luokka;
    const seed = crypto.getRandomValues(new Uint32Array(1))[0] | 0;
    this.game = createGame({ seed, plan, pack, players, speed, ...this.teemat, paikatPois: opts.paikatPois, kymppiValinta: opts.kymppiValinta, nahdyt: lueNahdyt(), taidot: this.ilta.taidot, tasot: lueTasot(), yksin: opts.yksin, ...(opts.teams?.length ? { teams: opts.teams } : {}) });
    await this.next();
  }

  async pause(minRemaining = 0) {
    const s = this.state;
    if (!s || s.paused || !this.game) return;
    await update(ref(this.db, paths.state(this.code)), tauolle(s, this.now(), minRemaining));
  }

  async resume() {
    const s = this.state;
    if (!s || !s.paused) return;
    this.lastInputAt = Date.now();
    await update(ref(this.db, paths.state(this.code)), tauolta(s, this.now()));
  }

  async kick(uid: Uid) {
    this.ilta.poistetut = { ...this.ilta.poistetut, [uid]: this.roster[uid]?.name ?? '' };
    delete this.ilta.pelaajat[uid];
    await update(ref(this.db), { [paths.kicked(this.code, uid)]: true, [paths.player(this.code, uid)]: null, [paths.paasy(this.code, uid)]: null, ...this.poistetutRivi() });
    if (this.game) this.game = removePlayer(this.game, uid);
  }

  /** Vahingossa poistettu saa liittyä uudelleen. */
  private async palauta(uid: Uid) {
    if (!this.ilta.poistetut?.[uid]) return;
    delete this.ilta.poistetut[uid];
    await update(ref(this.db), { [paths.kicked(this.code, uid)]: null, [paths.paasy(this.code, uid)]: true, ...this.poistetutRivi() });
  }

  /** Merkintä illan pelattuihin: loppuun pelattu aina, kesken jäänyt kun siinä on ehditty vastata useamman kerran. */
  private merkitsePelatuksi(loppuun = false) {
    const g = this.game;
    const mode = g?.stage === 'round' && g.plan[g.roundIndex]?.mode;
    if (mode && (loppuun || (this.ilta.vastattu ?? 0) >= VASTATTU_VAHINTAAN)) this.ilta.valmiit = [...(this.ilta.valmiit ?? []), mode];
    this.ilta.vastattu = 0;
  }

  get pelatut(): readonly ModeId[] {
    return this.ilta.valmiit ?? [];
  }

  private poistetut = () => JSON.stringify(Object.entries(this.ilta.poistetut ?? {}).map(([uid, nimi]) => ({ uid, nimi })));
  private poistetutRivi = () => ({ [`${paths.aula(this.code)}/poistetut`]: this.poistetut(), [`${paths.hostOnly(this.code)}/ilta`]: JSON.stringify(this.ilta) });

  /** Lapset nukkumaan: rivi poistuu pelistä ja tilalle tulee illan yhteenveto, jonka puhelin näyttää. */
  async nukkumaan() {
    const updates: Record<string, unknown> = {};
    for (const [u, p] of Object.entries(this.roster)) {
      if (!p.lapsi) continue;
      const { pelit = 0, muistot = [] } = this.ilta.pelaajat[u] ?? {};
      updates[paths.kicked(this.code, u)] = JSON.stringify({ nimi: p.name, avatar: p.avatar, pelit, muistot: muistot.slice(-2) } satisfies Uni);
      updates[paths.player(this.code, u)] = null;
      if (this.game) this.game = removePlayer(this.game, u);
    }
    if (Object.keys(updates).length) await update(ref(this.db), updates).catch((e) => this.fail(e));
  }

  /** Kesken pelin tai lopputuloksissa: peli päättyy, sillä tiimit jaetaan uudelleen jäljelle jääneille. */
  private async unilleKesken() {
    const vaki = Object.values(this.roster);
    if (!vaki.some((p) => p.lapsi) || vaki.every((p) => p.lapsi)) return;
    await this.nukkumaan();
    this.unille = Object.values(this.nukkumassa);
    await this.toLobby();
  }

  async herata() {
    const updates = Object.fromEntries(Object.keys(this.nukkumassa).flatMap((u) => [[paths.kicked(this.code, u), null], [paths.paasy(this.code, u), true]]));
    if (Object.keys(updates).length) await update(ref(this.db), updates).catch((e) => this.fail(e));
  }

  /** Piilota asiaton vapaateksti – korvautuu talon valheella. */
  async hideText(uid: Uid) {
    if (!this.game) return;
    this.hiddenTexts.add(uid);
    this.reviewed.add(uid);
    const g = moderate(this.game, uid);
    this.game = g;
    const updates: Record<string, unknown> = { [`${paths.hostOnly(this.code)}/gameJson`]: JSON.stringify(g) };
    if (this.state && g.phase) {
      updates[`${paths.state(this.code)}/data`] = julkinenVaihe(g);
    }
    await update(ref(this.db), updates);
    this.emit();
  }

  async rematch() {
    if (!this.game || !this.pack) return;
    // lapsi on tullut mukaan: K-18-peli ei ala uudestaan, vaan palataan valikkoon, jossa sitä ei ole
    if (this.lapsia() && this.game.plan.some((x) => onK18(x.mode))) return this.toLobby();
    const players = pelaajiksi(this.roster);
    const fresh = rematchGame({ ...this.game, players }, this.pack, undefined, undefined, this.teemat, lueNahdyt());
    this.game = fresh;
    await this.next();
  }

  private lapsia(): boolean {
    return Object.values(this.roster).some((p) => p.lapsi);
  }

  private uudetEhdotukset(g: GameState): PlanItem[] {
    const { kategoria, tapa } = this.luokka;
    const { pelatut } = this.ilta;
    const lapsia = this.lapsia();
    const karkeen = Object.keys(this.nukkumassa).length > 0 && !lapsia;
    return ehdota(pelatut, Object.keys(this.roster).length, g.seed, ehdotusLuokka(kategoria, pelatut.at(-1)), tapa, karkeen, lapsia);
  }

  /** Lopputuloksista suoraan seuraavaan peliin: aula jakaa tarvittaessa tiimit ja aloittaa. */
  async pelaa(plan: PlanItem[]) {
    this.odottava = { ...this.luokka, plan };
    await this.toLobby();
  }

  async toLobby() {
    this.merkitsePelatuksi();
    this.game = null;
    this.esittelyTauko = false;
    this.asetaEsittely(null);
    const updates: Record<string, unknown> = {
      [paths.state(this.code)]: lobbyState(),
      [paths.progress(this.code)]: null,
      [`rooms/${this.code}/inputs`]: null,
      [`rooms/${this.code}/secret`]: null,
      [`${paths.meta(this.code)}/status`]: 'lobby',
      [`${paths.hostOnly(this.code)}/gameJson`]: null,
      [`${paths.hostOnly(this.code)}/ilta`]: JSON.stringify(this.ilta),
    };
    for (const uid of Object.keys(this.roster)) {
      updates[`${paths.player(this.code, uid)}/score`] = 0;
      updates[`${paths.player(this.code, uid)}/alive`] = true;
    }
    await update(ref(this.db), updates);
  }

  private fail(e: unknown) {
    console.error(e);
    this.error = e instanceof Error ? e.message : String(e);
    this.emit();
  }

  kuittaaVirhe() {
    this.error = null;
    this.emit();
  }
}
