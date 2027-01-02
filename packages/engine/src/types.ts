export type Uid = string;

/** Leiripelit: pelaajat ovat leireissä ja pisteet menevät leirille. Kaikki pelit ovat leiripelejä. */
export type LeiriModeId =
  | 'harakka'
  | 'tasovisa'
  | 'suurennus'
  | 'kummitus'
  | 'sutkaus'
  | 'kartta'
  | 'lahin'
  | 'huijari'
  | 'eniten'
  | 'mittari'
  | 'vakooja'
  | 'potypuhe'
  | 'puhelin'
  | 'peitesanat'
  | 'koodikuvat'
  | 'koodipari'
  | 'samavihje'
  | 'ihmissusi'
  | 'pommi'
  | 'aalto'
  | 'kolme'
  | 'saanto'
  | 'porukka'
  | 'verivisa'
  | 'sammakko'
  | 'hukkasana'
  | 'vaisto'
  | 'kuutamo'
  | 'syvyys'
  | 'pokka'
  | 'kaappi'
  | 'karkuri'
  | 'hiiri'
  | 'apinoi'
  | 'kymppi'
  | 'sahke'
  | 'lonkero';
export type ModeId = LeiriModeId;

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
  /** aina true (vanhojen tallennettujen tilojen yhteensopivuus) */
  alive: boolean;
  connected: boolean;
  /** leirin tunnus (leiripelit). Yksi pelaaja = yksi laite. */
  team?: string;
  /** lapsi pelaa tällä laitteella: helpotukset. Jos tieto puuttuu, ratkaisee leirin taso. */
  lapsi?: boolean;
}

// ---------- Sisältö ----------

export interface QuestionPack {
  id: string;
  name: string;
  language: string;
  /** leiripelien sisältö */
  leiri: LeiriContent;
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

/**
 * Teemasisältö on mukana vain, kun teema on päällä. Oma paketti ja aikuisten tehtävät myös painottuvat.
 * `aikuiset` = rajummat tehtävät, joita ei näytetä, jos yksikin pelaaja on lapsi.
 */
export type Teema = 'joulu' | 'omaPaketti' | 'aikuiset';
export type Teemat = Partial<Record<Teema, boolean>>;

interface Teemallinen {
  id: string;
  teema?: Teema;
}

export interface VisaItem extends Teemallinen {
  topic: string;
  /** arvio 1–3 kummankin ikäryhmän kysymyksestä: 1 = useimmat tietävät, 3 = harva tietää */
  vaikeus?: { kids: number; adults: number };
  kids: LevelQuestion;
  adults: LevelQuestion;
}
/** Kuoppajaisvisan (K-18) kysymys: neljä vaihtoehtoa, joista jokaista vastaa yksi sormi */
export interface VeriItem extends Teemallinen {
  topic: string;
  prompt: string;
  options: string[];
  correct: number;
  /** 1–3: peli etenee helpoimmasta vaikeimpaan */
  vaikeus: number;
}
/** Kuoppajaisvisan muut tehtävät kuin neljän vaihtoehdon kysymykset */
export type VeriMuu = Teemallinen & { topic: string; prompt: string } & (
  /** items oikeassa järjestyksessä, paat = ensimmäisen ja viimeisen paikan nimi */
  | { muoto: 'jarjestys'; paat: [string, string]; items: { n: string; tieto?: string }[] }
  /** kohdat [x, y, säde] ruumiin ääriviivoissa (300 × 600): mikä tahansa niistä kelpaa */
  | { muoto: 'leikkaus'; vastaus: string; kohdat: [number, number, number][] }
  | { muoto: 'arvio'; vastaus: number; yksikko: string }
  | { muoto: 'kuka'; vastaus: string; hyvaksy: string[]; vihjeet: string[] }
  /** prompt jatkaa lausetta ”Kuka teistä…” */
  | { muoto: 'tuomio' }
);
export interface SuurennusItem extends Teemallinen, Kuva {
  /** oikean lähikuvan tunnus (web: assets/lahikuvat); ilman sitä suurennetaan piirroskuvaa */
  kuva?: string;
  /** viisi samanväristä tai -muotoista harhautusta */
  harhat: Kuva[];
}
export interface PiirraItem extends Teemallinen {
  title: string;
  pic: string;
}
export interface SutkausItem extends Teemallinen {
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
/** Täyden kympin aiheet ja vaikeustasot siinä järjestyksessä, jossa ne valitaan. */
export const KYMPPI_AIHEET = ['yleis', 'jalkapallo', 'musiikki', 'elokuvat', 'sarjat', 'cthulhu', 'lautapelit'] as const;
export type KymppiAihe = (typeof KYMPPI_AIHEET)[number];
/** t1 lapset, t2 helpot, t3 keskivaikeat, t4 haastavat */
export const KYMPPI_TASOT = ['t1', 't2', 't3', 't4'] as const;
export type KymppiTaso = (typeof KYMPPI_TASOT)[number];
/** Vetäjän valinta: aiheen paino 0–10 (0 = ei mukana) ja mukana olevat tasot. Osuus on paino jaettuna painojen summalla. */
export interface KymppiValinta { painot: Record<KymppiAihe, number>; tasot: KymppiTaso[] }
/** Täysi kymppi: kysymys ja kymmenen kohtaa. `v` on oikean vaihtoehdon järjestysnumero nollasta alkaen. */
export interface KymppiItem extends Teemallinen {
  prompt: string;
  /** totta: kyllä tai ei, valinta: annetut vaihtoehdot, jarjestys: sijat 1–10 */
  tyyppi: 'totta' | 'valinta' | 'jarjestys';
  vaihtoehdot?: string[];
  kohdat: { n: string; v: number }[];
  aihe: KymppiAihe;
  taso: KymppiTaso;
}
export interface HuijariItem extends Teemallinen {
  tapa: 'kasi' | 'sormet' | 'osoita' | 'ilme';
  task: string;
  pic: string;
}

/** Kuvallinen sana sanapeleihin (Peiteoperaatio, Ykkösvihje, Kierroksilla) */
export interface SanaItem extends Teemallinen {
  text: string;
  pic: string;
  /** Kuvaoperaatio: kuvan tunnus. Jos se puuttuu, kuvaa ei ole vielä tehty. */
  kuva?: string;
}
/** Kaksoisagentti: paikka. Valokuva haetaan tunnuksella, `pic` on varakuva. */
export interface PaikkaItem extends Teemallinen {
  /** paikka pelaajien omilta seuduilta: ne saa valinnassa pois kerralla */
  paikallinen?: boolean;
  nimi: string;
  pic: string;
}
/** Salainen sääntö: ohje vastaajille siitä, mitä vastataan. */
export interface SaantoItem extends Teemallinen {
  /** kenen suulla puhutaan, kuinka totta puhutaan, mihin vastataan tai missä tilanteessa ollaan */
  laji: 'kenen' | 'totuus' | 'logiikka' | 'maailma';
  text: string;
  pic: string;
  /** vastaajan apu: miten sääntöä noudatetaan */
  esim: string;
  /** lapsikin voi arvata tämän */
  helppo?: boolean;
}
/** Pötypuhetta: outo mutta tosi kysymys, oikea vastaus ja talon omat valheet */
export interface PotyItem extends Teemallinen {
  prompt: string;
  truth: string;
  talon: string[];
}

/** Meidän porukan visa: kysymys, johon pelaaja vastaa itsestään */
export interface PorukkaItem extends Teemallinen {
  /** valinta = valmiit vaihtoehdot, moni = kyllä vai ei (nimettömänä), teksti = omin sanoin */
  laji: 'valinta' | 'moni' | 'teksti';
  prompt: string;
  options?: string[];
  /** sama asia muista kerrottuna: "kuinka moni on valehdellut ikänsä" */
  muista?: string;
  /** sopii myös lapsen vastattavaksi */
  lapsi?: true;
}

export interface LeiriContent {
  sanat: SanaItem[];
  koodikuvat: SanaItem[];
  paikat: PaikkaItem[];
  poty: PotyItem[];
  saannot: SaantoItem[];
  porukka: PorukkaItem[];
  esineet: Kuva[];
  visa: VisaItem[];
  veri: VeriItem[];
  veriMuut: VeriMuu[];
  suurennus: SuurennusItem[];
  piirra: PiirraItem[];
  sutkaus: SutkausItem[];
  eniten: EnitenItem[];
  mittari: MittariItem[];
  kartta: KarttaItem[];
  lahin: LahinItem[];
  huijari: HuijariItem[];
  kymppi: KymppiItem[];
  /** Karkuri: koirankopin nimikyltit. Tyhjä, kun omaa pakettia ei ole. */
  koirat: { id: string; nimi: string }[];
  /** bottien vastaukset Sutkauksessa (ihmiset kirjoittavat aina itse) */
  palat: string[];
  /** teemojen omat palat */
  teemaApu?: Partial<Record<Teema, Partial<Pick<LeiriContent, 'palat'>>>>;
}

export type Apu = Pick<LeiriContent, 'palat' | 'esineet'>;

export interface QuestionSet {
  /** leiripelin sisältö tälle kierrokselle */
  items?: unknown[];
  /** toinen sisältö, kun pelaajat valitsevat itse (Parioperaatio: sanat tai kuvat) */
  lisa?: unknown[];
  /** kaikille sopivat tehtävät aikuisten tehtävien tilalle, jos lapsi liittyy kesken pelin */
  vara?: unknown[];
}

// ---------- Kierrokset ----------

export interface PlanItem {
  mode: ModeId;
  /** kierrosten tai tehtävien määrä */
  count: number;
}

// ---------- Vaiheet ----------

export type InputKind =
  | 'mc' // number: vaihtoehdon indeksi
  | 'number' // number: arvaus
  | 'text' // string: vapaa teksti
  | 'choice' // string: vaihtoehdon id
  | 'vote' // string: uid
  | 'bet' // string: uid
  | 'draw' // string: piirros (leiri/piirros.ts)
  | 'combo' // { s: vihjesana, n: korttien määrä }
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
  | 'used'
  | 'own-team';

export interface Resolution {
  deltas: Record<Uid, number>;
  /** leirien pisteet (leiripelit) */
  teamDeltas?: Record<string, number>;
  patches?: Record<Uid, Partial<Pick<Player, 'alive'>>>;
}

export type Ika = 'kids' | 'adults';
/** visakysymykset, muistitehtävät (Kummitusmökin kokeet ja Harakan pöytä) tai Kuoppajaisvisan kellari */
export type TaitoLaji = 'tieto' | 'muisti' | 'kellari';
export interface Taito {
  /** −2 = helpoin, 0 = tavallinen, 2 = vaikein */
  taso: number;
  /** viimeisimpien tehtävien onnistuneet osuudet edellisen tason muutoksen jälkeen */
  viime: number[];
}
export type Taidot = Partial<Record<`${TaitoLaji}-${Ika}`, Taito>>;

/** Kuutamokeikan ja Syvissä vesissä -pelin eteneminen: pelin tunnus → seuraava matka */
export type Tasot = Partial<Record<LeiriModeId, number>>;

export interface GameStats {
  /** pisteet kierroksen alussa (välitulostaulua varten) */
  roundStartScores: Record<Uid, number>;
  /** pelin aikana nostetut kortit, joita ei voi päätellä kysymyslistasta (piirrosaiheet, paikat) */
  kortit?: string[];
  /** onnistumiset illan muistoihin: teko → laite → montako kertaa */
  teot?: Record<string, Record<Uid, number>>;
  /** mukautuva vaikeus: ikäryhmien tasot (modes/leiri/taito.ts) */
  taidot?: Taidot;
  /** retkikuntapelit: taso, jolta seuraava peli voi jatkaa */
  tasot?: Tasot;
  /** hauskin teksti: teko → laite → eniten ääniä tai uhreja kerännyt vastaus */
  sanat?: Record<string, Record<Uid, { n: number; teksti: string }>>;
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
  /** ohjelmassa ei ole muita pelejä */
  ainoa?: boolean;
}

/**
 * Pelimuoto. Moottori kloonaa koko pelitilan ennen jokaista kutsua, joten
 * moduuli saa muokata omaa tilaansa (s) suoraan.
 */
export interface GameMode<S = any> {
  id: ModeId;
  minPlayers: number;
  /** leiripeli: mistä sisällöstä ja montako kohtaa kierros ottaa (999 = saa katsoa kaikkia) */
  leiri?: { pool: keyof LeiriContent; take(count: number): number; /** toinen sisältö kokonaan (questions.lisa) */ lisa?: keyof LeiriContent; /** poimii koko varastosta vain pelin tarvitsemat, ettei pelin tila kasva varaston mukana */ poimi?(kaikki: readonly unknown[], count: number, rng: Rng, valinta?: unknown): unknown[] };
  init(ctx: RoundInit): S;
  nextPhase(s: S, ctx: RoundContext): PhaseSpec | 'round-end';
  validateInput(s: S, phase: PhaseSpec, raw: unknown, p: Player, ctx: RoundContext): Validation;
  resolve(s: S, phase: PhaseSpec, inputs: Record<Uid, TimedInput>, ctx: RoundContext): Resolution;
  /** vastaus kelpaa, mutta pelaaja jatkaa vielä: vaihe ei pääty siihen (esim. selittäjän kesken oleva vuoro) */
  kesken?(s: S, phase: PhaseSpec, value: unknown, uid?: Uid): boolean;
  /** tämä vastaus päättää vaiheen heti, vaikka muut eivät ole vastanneet (vakoojan arvaus kesken pelin) */
  ratkaisee?(s: S, phase: PhaseSpec, value: unknown, uid?: Uid): boolean;
  /** vaihe päättyy jo ennen kuin kaikki ovat vastanneet, esim. kun enemmistö on samaa mieltä */
  riittaa?(s: S, phase: PhaseSpec, vastaukset: Record<Uid, unknown>, odotetut: Uid[]): boolean;
  /** odotus vaiheen ratkettua ennen seuraavaa (ms), jos tavallinen on pelin rytmille liian pitkä */
  viive?: number;
  /** kierroksen lopun bonukset (esim. selviytymisbonus) */
  finish?(s: S, ctx: RoundContext): Resolution;
  /** yhteispelin tulos kierroksen lopussa: kaikki voittavat tai häviävät yhdessä, eikä kukaan saa pisteitä */
  yhteistulos?(s: S): { n: number; max: number };
  /** oikea vastaus nykyiseen vaiheeseen – vain hostOnly-puuhun (botit ja debug) */
  answerKey?(s: S, phase: PhaseSpec, ctx: RoundContext): unknown;
  /** hostin moderointi: piilota pelaajan vapaateksti. Palauttaa uuden näkymän, jos se muuttui. */
  moderate?(s: S, phase: PhaseSpec, uid: Uid, ctx: RoundContext): PhaseView | null;
}
