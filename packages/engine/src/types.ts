export type Uid = string;

export type ClassicModeId = 'classic' | 'wager' | 'bluff' | 'survivor' | 'estimate' | 'duel';
/** Leiripelit: pelaajat ovat leireissä ja pisteet menevät leirille. */
export type LeiriModeId =
  | 'harakka'
  | 'tasovisa'
  | 'suurennus'
  | 'nayttele'
  | 'kummitus'
  | 'sutkaus'
  | 'paita'
  | 'kartta'
  | 'lahin'
  | 'huijari'
  | 'lause'
  | 'eniten'
  | 'mittari'
  | 'totta'
  | 'toherrys';
export type ModeId = ClassicModeId | LeiriModeId;

/** Leirin kysymystaso. */
export type Level = 'kids' | 'adults';

export interface Team {
  id: string;
  name: string;
  color: string;
  level: Level;
}

export interface Player {
  uid: Uid;
  name: string;
  avatar: string;
  score: number;
  /** false = haamu (Selviytyjä). Muissa muodoissa aina true. */
  alive: boolean;
  connected: boolean;
  /** leirin tunnus (leiripelit). Yksi pelaaja = yksi laite. */
  team?: string;
}

// ---------- Kysymykset ----------

export interface McQuestion {
  id: string;
  category: string;
  prompt: string;
  /** 2–4 vaihtoehtoa */
  options: string[];
  /** oikean vaihtoehdon indeksi options-taulukossa */
  correct: number;
  teema?: Teema;
}

export interface EstimateQuestion {
  id: string;
  teema?: Teema;
  category?: string;
  prompt: string;
  unit?: string;
  answer: number;
}

export interface BluffQuestion {
  id: string;
  teema?: Teema;
  category?: string;
  /** Kysymys, jossa aukko merkitään ____ */
  prompt: string;
  answer: string;
  /** Muut hyväksytyt muodot totuudesta (hylätään valheina) */
  accepted?: string[];
  /** Valmiit "talon valheet" */
  houseLies: string[];
}

export interface QuestionPack {
  id: string;
  name: string;
  language: string;
  classic: McQuestion[];
  estimate: EstimateQuestion[];
  bluff: BluffQuestion[];
  /** leiripelien sisältö */
  leiri?: LeiriContent;
}

// ---------- Leiripelien sisältö ----------

/** Kuvakortti: kuvan tunnus (leiri/ikonit.json) + nimi */
export interface Kuva {
  e: string;
  n: string;
  teema?: Teema;
}

export interface LevelQuestion {
  /** kuka pääsee loistamaan, esim. "5–6 v" tai "isovanhemmat" */
  star: string;
  prompt: string;
  options: string[];
  /** kuvat vaihtoehdoille (sama järjestys) */
  pics?: string[];
  correct: number;
}

/** Teemasisältö on mukana vain, kun teema on päällä. Oma paketti myös painottuu, kun se on päällä. */
export type Teema = 'joulu' | 'omaPaketti';
export type Teemat = Partial<Record<Teema, boolean>>;

interface Teemallinen {
  id: string;
  teema?: Teema;
}

export interface VisaItem extends Teemallinen {
  topic: string;
  kids: LevelQuestion;
  adults: LevelQuestion;
}
export interface SuurennusItem extends Teemallinen, Kuva {
  /** viisi samanväristä tai -muotoista harhautusta */
  harhat: Kuva[];
}
export interface PiirraItem extends Teemallinen {
  title: string;
  pic: string;
}
export interface NaytteleItem extends Teemallinen {
  text: string;
  pic: string;
  for: Level | 'all';
  /** voi esittää istuen */
  istuen?: boolean;
}
export interface SutkausItem extends Teemallinen {
  prompt: string;
}
/** Lauseen alku, jonka pelaaja täydentää itsestään. Aukko merkitään ____ */
export interface LauseItem extends Teemallinen {
  prompt: string;
}
/** Kuka meistä… ; `prompt` on lauseen loppu kysymysmerkkeineen */
export interface EnitenItem extends Teemallinen {
  prompt: string;
}
/** Asteikon päät: ala = 0, yla = 100 */
export interface MittariItem extends Teemallinen {
  ala: string;
  yla: string;
  /** false = asteikko ei sovi tavaroille (Saunamittarin tavarakierros ohittaa sen) */
  tavaroille?: false;
}
export interface KarttaItem extends Teemallinen {
  map: string;
  name: string;
  pic: string;
  hint: string;
  lon: number;
  lat: number;
}
export interface LahinItem extends Teemallinen {
  prompt: string;
  unit: string;
  answer: number;
  /** liukusäätimen yläraja */
  max: number;
}
/** Paitapajan piirustusaihe */
export interface PaitaIdea extends Teemallinen {
  aihe: string;
  pic: string;
}
export interface HuijariItem extends Teemallinen {
  tapa: 'kasi' | 'sormet' | 'osoita' | 'ilme';
  task: string;
  pic: string;
}

export interface LeiriContent {
  esineet: Kuva[];
  visa: VisaItem[];
  suurennus: SuurennusItem[];
  piirra: PiirraItem[];
  nayttele: NaytteleItem[];
  sutkaus: SutkausItem[];
  lauseet: LauseItem[];
  eniten: EnitenItem[];
  mittari: MittariItem[];
  kartta: KarttaItem[];
  lahin: LahinItem[];
  huijari: HuijariItem[];
  /** bottien vastaukset Sutkauksessa (ihmiset kirjoittavat aina itse) */
  palat: string[];
  /** valmiita paitatekstejä */
  iskulauseet: string[];
  /** Paitapajan piirustusaiheet */
  paitaideat: PaitaIdea[];
  /** teemojen omat palat ja paitatekstit */
  teemaApu?: Partial<Record<Teema, Partial<Pick<LeiriContent, 'palat' | 'iskulauseet'>>>>;
}

export type Apu = Pick<LeiriContent, 'palat' | 'iskulauseet' | 'esineet'>;

export interface QuestionNeeds {
  classic: number;
  estimate: number;
  bluff: number;
}

export interface QuestionSet {
  classic: McQuestion[];
  estimate: EstimateQuestion[];
  bluff: BluffQuestion[];
  /** leiripelin sisältö tälle kierrokselle */
  items?: unknown[];
}

// ---------- Kierrokset ----------

export type DuelPairing = 'top-vs-random' | 'bottom-two' | 'random';

export interface RoundOptions {
  /** Arvio: "Ylittämättä"-variantti */
  estimateVariant?: 'closest' | 'under';
  duelPairing?: DuelPairing;
}

export interface PlanItem {
  mode: ModeId;
  /** kysymysten (tai kaksintaistelujen) määrä */
  count: number;
  options?: RoundOptions;
}

// ---------- Vaiheet ----------

export type InputKind =
  | 'mc' // number: vaihtoehdon indeksi
  | 'wager' // number: panos
  | 'number' // number: arvio
  | 'text' // string: bluffi
  | 'choice' // string: vaihtoehdon id
  | 'door' // number 0..2
  | 'math' // number[3]
  | 'vote' // string: uid
  | 'bet' // string: uid
  | 'draw' // string: piirros (leiri/piirros.ts)
  | 'card' // string: leirin id | 'ohi' | 'vaihda'
  | 'combo' // { d: piirroksen id, s: tekstin id }
  | 'point' // [lon, lat]
  | 'ready'; // true

export type Audience = 'all' | 'alive' | Uid[];

export interface PhaseSpec<V = PhaseView> {
  /** vaiheen nimi, esim. 'question', 'reveal' */
  name: string;
  /** 0 = ei aikarajaa */
  durationMs: number;
  input: InputKind | null;
  audience: Audience;
  view: V;
  /** vain yhdelle laitteelle näkyvä tieto (esim. piirrettävä aihe) */
  secrets?: Record<Uid, Record<string, unknown>>;
}

/** Julkinen näkymä: kaikki pelaajat ja iso näyttö näkevät tämän. Ei saa sisältää salaisuuksia. */
export type PhaseView = { kind: string } & Record<string, unknown>;

export interface TimedInput<T = unknown> {
  value: T;
  /** millisekunteja vaiheen alusta */
  ms: number;
}

export type Rejection = { ok: false; reason: RejectReason };
export type Accepted<T> = { ok: true; value: T };
export type Validation<T = unknown> = Accepted<T> | Rejection;

export type RejectReason =
  | 'no-input'
  | 'not-in-audience'
  | 'invalid'
  | 'too-close'
  | 'too-long'
  | 'empty'
  | 'own-lie'
  | 'out-of-range'
  | 'self-vote'
  | 'own-team';

export interface Resolution {
  deltas: Record<Uid, number>;
  /** leirien pisteet (leiripelit) */
  teamDeltas?: Record<string, number>;
  patches?: Record<Uid, Partial<Pick<Player, 'alive'>>>;
}

export interface GameStats {
  /** perusvisan putki */
  streak: Record<Uid, number>;
  /** kuinka monta kertaa pelaaja lankesi bluffiin */
  fooled: Record<Uid, number>;
  /** kuinka monta pelaajaa pelaaja huijasi */
  fooledOthers: Record<Uid, number>;
  /** suurin yksittäinen panos suhteessa pisteisiin (0..1+) */
  bravest: Record<Uid, number>;
  /** selvityt kellarit */
  cellarSurvived: Record<Uid, number>;
  /** pisteet kierroksen alussa (välitulostaulua varten) */
  roundStartScores: Record<Uid, number>;
  /** näytetyt näyttelykortit (vaihdettuja on vaikea päätellä jälkikäteen) */
  kortit?: string[];
}

export interface Rng {
  next(): number;
  int(maxExclusive: number): number;
  pick<T>(arr: readonly T[]): T;
  shuffle<T>(arr: readonly T[]): T[];
}

export interface RoundContext {
  players: Record<Uid, Player>;
  rng: Rng;
  stats: GameStats;
  options: RoundOptions;
  /** kierroksen järjestysnumero (0-pohjainen) – stepKey-tunnisteisiin */
  round: number;
  /** leirit; tyhjä, jos peliä pelataan ilman leirejä */
  teams: Team[];
}

export interface RoundInit extends RoundContext {
  /** valmiit palat, nimet ja tavarat (eivät kulu kierroksissa) */
  apu?: Apu;
  questions: QuestionSet;
  count: number;
}

/**
 * Pelimuoto. Moottori kloonaa koko pelitilan ennen jokaista kutsua, joten
 * moduuli saa muokata omaa tilaansa (s) suoraan.
 */
export interface GameMode<S = any> {
  id: ModeId;
  minPlayers: number;
  needs(count: number, playerCount: number): QuestionNeeds;
  /** leiripeli: mistä sisällöstä ja montako kohtaa kierros ottaa (999 = saa katsoa kaikkia); lisa = toinen sisältö samalla määrällä */
  leiri?: { pool: keyof LeiriContent; lisa?: keyof LeiriContent; take(count: number): number };
  init(ctx: RoundInit): S;
  nextPhase(s: S, ctx: RoundContext): PhaseSpec | 'round-end';
  validateInput(s: S, phase: PhaseSpec, raw: unknown, p: Player, ctx: RoundContext): Validation;
  resolve(s: S, phase: PhaseSpec, inputs: Record<Uid, TimedInput>, ctx: RoundContext): Resolution;
  /** kierroksen lopun bonukset (esim. selviytymisbonus) */
  finish?(s: S, ctx: RoundContext): Resolution;
  /** oikea vastaus nykyiseen vaiheeseen – vain hostOnly-puuhun (botit ja debug) */
  answerKey?(s: S, phase: PhaseSpec, ctx: RoundContext): unknown;
  /** hostin moderointi: piilota pelaajan vapaateksti. Palauttaa uuden näkymän, jos se muuttui. */
  moderate?(s: S, phase: PhaseSpec, uid: Uid, ctx: RoundContext): PhaseView | null;
}
