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
  Taidot,
  Tasot,
  Team,
  Teema,
  Teemat,
  TimedInput,
  Uid,
  Validation,
  VisaItem, KymppiValinta
} from './types.ts';
import {
  aalto, eniten, harakka, huijari, ihmissusi, kartta, kolme, kummitus, lahin, LEIRIT, mittari, mukana, PAIKKOJA_VAHINTAAN, PEITE_KORTTEJA, peitesanat, koodikuvat, koodipari, pommi, potypuhe, puhelin, saanto, samavihje, sammakko,
  hukkasana, porukka, suurennus, sutkaus, tasovisa, vaisto, vakooja, verivisa, kuutamo, syvyys, pokka, kaappi, karkuri, hiiri, apinoi, kymppi, sahke, lonkero,
} from './modes/leiri/index.ts';
import { KOODIKUVAT } from './koodikuvat.ts';
import { muistot, type Muisto } from './muistot.ts';
import { ISANTA } from './modes/leiri/veritekstit.ts';
import { asetaMatka, lopetaMatkat, onMatka } from './modes/leiri/tikkipelit.ts';
import { onLapsi } from './modes/leiri/yhteiset.ts';
import { audienceUids, createRng, inAudience } from './util.ts';

/** Kirjasto: uusi muoto lisätään tähän yhdellä rivillä. */
export const MODES: Record<ModeId, GameMode> = {
  harakka, tasovisa, suurennus, kummitus, sutkaus, kartta, lahin, huijari, eniten, mittari,
  vakooja, potypuhe, puhelin, peitesanat, koodikuvat, koodipari, samavihje, ihmissusi, pommi, aalto, kolme, saanto, porukka, verivisa, sammakko, hukkasana, vaisto, kuutamo, syvyys, pokka, kaappi, karkuri, hiiri, apinoi, kymppi, sahke, lonkero,
};

/** Pelin valinnan luokat sen mukaan, mitä pelissä tehdään. Sama peli voi olla useassa. Tämä on myös valikon järjestys. */
export type Kategoria = 'hauskanpito' | 'lapset' | 'visailu' | 'bluffi' | 'yhteistyo';
export const KATEGORIAT: Kategoria[] = ['hauskanpito', 'lapset', 'visailu', 'bluffi', 'yhteistyo'];
/**
 * Pelit luokittain siinä järjestyksessä, jossa valikko näyttää ne. Bluffi päättyy ja yhteistyö alkaa Operaatioilla, joten
 * perhe pysyy koossa.
 */
export const KATEGORIAN_PELIT: Record<Kategoria, LeiriModeId[]> = {
  hauskanpito: ['mittari', 'eniten', 'sutkaus', 'puhelin', 'potypuhe', 'porukka', 'saanto', 'sammakko', 'apinoi'],
  lapset: ['sammakko', 'hiiri', 'apinoi', 'harakka', 'suurennus', 'kartta'],
  visailu: ['kymppi', 'tasovisa', 'lahin', 'kummitus', 'porukka', 'kartta', 'suurennus', 'harakka', 'verivisa'],
  bluffi: ['huijari', 'potypuhe', 'vakooja', 'pokka', 'lonkero', 'kaappi', 'karkuri', 'hukkasana', 'ihmissusi', 'sahke', 'peitesanat', 'koodikuvat'],
  yhteistyo: ['koodipari', 'kuutamo', 'syvyys', 'vaisto', 'apinoi', 'aalto', 'saanto', 'samavihje', 'pommi', 'kolme'],
};
/**
 * Pelit, joita voi pelata ilman lukutaitoa. Ehto on tiukka: jokaisen vastauksen voi valita kuvasta, väristä tai asteikolta,
 * ja kaikki muu luetaan ääneen koko porukalle. Peli ei kuulu tänne, jos pelaajan pitää lukea oma salainen tehtävänsä tai
 * sanansa (Huijari joukossa, Kierroksilla), valita nimi tai sana tekstin perusteella (Kuka meistä?, visat, Kummitusmökki)
 * tai kirjoittaa.
 */
export const LUKEMATTA: LeiriModeId[] = ['harakka', 'suurennus', 'mittari', 'kartta', 'koodikuvat', 'sammakko', 'kaappi', 'hiiri', 'apinoi'];
/** Pelit, joissa perheen pieninkin pärjää: ei lukemista, selvä idea ja lyhyt vuoro. Valikossa näillä on oma väri ja nauha. */
export const PIENIMMILLE: LeiriModeId[] = KATEGORIAN_PELIT.lapset;
/** Saman pelin muunnelmat. Valikko näyttää ne aina peräkkäin ja samassa kehyksessä. */
export const KOODIPELIT: LeiriModeId[] = ['peitesanat', 'koodikuvat', 'koodipari'];
/** Saman pelin muunnelmat: valikossa vierekkäin ja samalla nauhalla. */
export const PERHEET = { koodi: KOODIPELIT, matka: ['kuutamo', 'syvyys'] as LeiriModeId[] };
export type Perhe = keyof typeof PERHEET;
export const pelinPerhe = (m: LeiriModeId): Perhe | undefined => (Object.keys(PERHEET) as Perhe[]).find((p) => PERHEET[p].includes(m));
/** Vain aikuisille (K-18): peli on valikossa viimeisenä ja kokonaan piilossa, jos joku pelaa lapsena. Se ei myöskään tule mukaan arvottuun iltaan. */
export const K18: readonly ModeId[] = ['verivisa'];
export const onK18 = (m: ModeId): boolean => K18.includes(m);
export const k18Viimeisena = <T extends ModeId>(pelit: readonly T[]): T[] => [...pelit.filter((m) => !onK18(m)), ...pelit.filter(onK18)];
/** Luokka, jonka kortin väri kertoo valikossa. Peli voi olla monessa luokassa, mutta väri on yksi: ensimmäinen näistä. */
const VARIN_JARJESTYS: Kategoria[] = ['lapset', 'yhteistyo', 'bluffi', 'visailu', 'hauskanpito'];
export const pelinTyyppi = (m: LeiriModeId): Kategoria => VARIN_JARJESTYS.find((k) => KATEGORIAN_PELIT[k].includes(m))!;
/** Kaikki pelit siinä järjestyksessä, jossa valikko näyttää ne: samanväriset peräkkäin. */
export const LEIRIPELIT: LeiriModeId[] = k18Viimeisena(KATEGORIAT.flatMap((k) => KATEGORIAN_PELIT[k].filter((m) => pelinTyyppi(m) === k)));
/** Pelit, joissa on omat tehtävät aikuisille, naurattavimmat ensin. Ne nousevat valikon kärkeen, kun lapset ovat nukkumassa. */
export const AIKUISTEN_PELIT: LeiriModeId[] = ['sutkaus', 'eniten', 'porukka', 'mittari', 'huijari', 'potypuhe', 'saanto', 'puhelin'];
export const aikuistenKarki = (pelit: readonly LeiriModeId[]): LeiriModeId[] => [...AIKUISTEN_PELIT.filter((m) => pelit.includes(m)), ...pelit.filter((m) => !AIKUISTEN_PELIT.includes(m))];
export const onLeiripeli = (m: ModeId): boolean => (LEIRIPELIT as ModeId[]).includes(m);

/** Näkyykö peli valikossa. Kuvaoperaatio tulee mukaan itsestään, kun kuvia on yhteen pöytään. */
export const onValikossa = (m: ModeId): boolean => m !== 'koodikuvat' || KOODIKUVAT.length >= PEITE_KORTTEJA;

/** Pelit, joissa ei ole koskaan tiimipisteitä: jokainen laite kerää omat pisteensä tai tulos on yhteinen. */
const LEIRITTOMAT: ModeId[] = ['vakooja', 'porukka', 'ihmissusi', 'potypuhe', 'puhelin', 'aalto', 'peitesanat', 'koodikuvat', 'koodipari', 'saanto', 'pommi', 'samavihje', 'kolme', 'verivisa', 'sammakko', 'hukkasana', 'vaisto', 'kuutamo', 'syvyys', 'pokka', 'kaappi', 'karkuri', 'hiiri', 'apinoi', 'kymppi', 'sahke', 'lonkero'];
export const onLeiriton = (m: ModeId): boolean => LEIRITTOMAT.includes(m);
/** Yhteispeli: pisteitä ei jaeta, vaan kaikki onnistuvat yhdessä. */
export const onYhteispeli = (m: ModeId): boolean => !!MODES[m]?.yhteistulos;
/** Peiteoperaatio ja Kuvaoperaatio: sama peli sanoilla ja kuvilla. */
export const onKoodipeli = (m: ModeId): boolean => m === 'peitesanat' || m === 'koodikuvat';
/** Kaksi puolta vastakkain: tiimit jaetaan puoliin ja pisteet ovat silti omia. */
export const onPuolipeli = (m: ModeId): boolean => onKoodipeli(m) || m === 'sahke';
/** Peli, jota pelataan tiimeinä. Peiteoperaatiossa ja Salasähkeessä tiimit muodostavat kaksi puolta, vaikka pisteet ovat omia. */
export const tarvitseeLeirit = (m: ModeId): boolean => !onLeiriton(m) || onPuolipeli(m);
/** Peli, joka ei toimi ilman tiimejä. Muut tiimipelit voi pelata myös jokainen itse. */
export const vaatiiTiimit = (m: ModeId): boolean => onPuolipeli(m) || m === 'kummitus';
/** Voiko pelaajat valita, pelataanko tätä tiimeinä vai jokainen itse. */
export const tapaValittavissa = (m: ModeId): boolean => tarvitseeLeirit(m) && !vaatiiTiimit(m);

/** Pelataanko tiimeinä vai jokainen itse. */
export type Tapa = 'tiimi' | 'yksin';
/** Ohjelman todellinen tapa: osa peleistä ratkaisee sen itse, muuten pelataan niin kuin on toivottu. */
export function ohjelmanTapa(plan: readonly PlanItem[], toive: Tapa): Tapa {
  if (plan.some((x) => vaatiiTiimit(x.mode))) return 'tiimi';
  return plan.some((x) => tarvitseeLeirit(x.mode)) ? toive : 'yksin';
}
/** Pienin pelaajamäärä. Yksin pelattaessa äänestykseen tarvitaan kolmas: kahdesta vaihtoehdosta toinen on aina oma. */
export const pelaajiaVahintaan = (m: ModeId, tapa: Tapa = 'tiimi'): number => (m === 'sutkaus' && tapa === 'yksin' ? 3 : MODES[m].minPlayers);
/** Onko ohjelmassa vain leirittömiä pelejä: silloin lopussa ei ole leirien tilannetta. */
export const vainLeirittomia = (plan: readonly PlanItem[]): boolean => plan.length > 0 && plan.every((x) => onLeiriton(x.mode));

/** Yksin pelattaessa jokainen pelaaja on oma tiiminsä: samat pelit toimivat sellaisinaan. Tiimin tunnus on pelaajan tunnus. */
const YKSIN_VARIT = ['#ffb931', '#58cbe0', '#ff7f95', '#8bd36b', '#ff9b57', '#e8dcc0', '#6fb1ff', '#e6d36a', '#5fd6b0', '#f2a0d8', '#b9c98a', '#d8a27c'];
const omaTiimi = (p: Player, i: number): Team => ({ id: p.uid, name: p.name, color: YKSIN_VARIT[i % YKSIN_VARIT.length], level: p.lapsi ? 'kids' : 'adults' });

/** Yhdistetyt pelit: vanhaan valintaan jäänyt peli vaihtuu siihen, johon se yhdistettiin. */
const YHDISTETYT: Record<string, ModeId> = { yliali: 'lahin', keskitie: 'mittari' };

/** Korjaa vanhan ohjelman: yhdistetyt pelit vaihdetaan, tuntemattomat jätetään pois ja peräkkäiset samat yhdistetään. */
export function korjaaOhjelma(plan: readonly PlanItem[]): PlanItem[] {
  const out: PlanItem[] = [];
  for (const x of plan) {
    const mode = (x.mode in MODES ? x.mode : YHDISTETYT[x.mode]) as ModeId | undefined;
    if (!mode) continue;
    const ed = out[out.length - 1];
    if (ed?.mode === mode) ed.count = Math.min(30, ed.count + x.count);
    else out.push({ ...x, mode });
  }
  return out;
}

export const INTRO_MS = 10_000;
export const SCOREBOARD_MS = 12_000;

export type Stage = 'lobby' | 'intro' | 'round' | 'scoreboard' | 'palkinnot' | 'podium';
/** Peli on pelattu: palkintojenjako tai lopputulokset. */
export const onLoppu = (s: Stage): boolean => s === 'palkinnot' || s === 'podium';
/** Palkintojenjaon kesto. Sen saa aina ohittaa. */
export const JUHLA_MS = 5200;
/** Näin monta voittajaa mahtuu korkeimmalle askelmalle. Jos voitto menee useammalle, siirrytään suoraan tuloksiin. */
const VOITTAJIA_ENINTAAN = 3;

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
  /** jokainen pelaa itse: tiiminä on aina yksi pelaaja ja tulokset ovat henkilökohtaisia */
  yksin?: boolean;
  /** leirittömien pelien henkilökohtaiset pisteet */
  omat?: Record<Uid, number>;
  /** yhteispelien tulokset */
  yhteiset?: Yhteistulos[];
  /** Vakoojan pois jätetyt paikat: uusinta pelataan samoilla */
  paikatPois?: string[];
  /** Täyden kympin aiheiden osuudet ja tasot: uusinta pelataan samoilla */
  kymppiValinta?: KymppiValinta;
  /** aikuisten tehtävät ovat mukana, koska kukaan ei pelaa lapsena */
  aikuiset?: boolean;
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

/** Vakoojan paikat valinnan mukaan. Liian pientä valintaa ei noudateta. */
function ilmanPaikkoja(pack: QuestionPack, pois: readonly string[] = []): QuestionPack {
  const paikat = pack.leiri?.paikat.filter((x) => !pois.includes(x.id)) ?? [];
  return pack.leiri && pois.length && paikat.length >= PAIKKOJA_VAHINTAAN ? { ...pack, leiri: { ...pack.leiri, paikat } } : pack;
}

/** Teemasisältö mukana vain, kun teema on päällä. */
const sallittu = (teemat: Teemat) => (x: { teema?: string }) => !x.teema || !!teemat[x.teema as keyof Teemat];

/** Teema päällä: joka toinen tehtävä on siitä, kunnes sen tehtävät loppuvat. Järjestys säilyy muuten. */
export function painota<T extends { teema?: string }>(lista: T[], teemat: Teemat, teema: Teema = 'omaPaketti'): T[] {
  return teemat[teema] ? lomita(lista, (x) => x.teema === teema) : lista;
}

/** Joka toinen on ehdon täyttävä, niin kauan kuin niitä riittää. */
function lomita<T>(lista: T[], ehto: (x: T) => boolean): T[] {
  const omat = lista.filter(ehto);
  const muut = lista.filter((x) => !ehto(x));
  const out: T[] = [];
  for (let i = 0; i < Math.max(omat.length, muut.length); i++) {
    if (i < omat.length) out.push(omat[i]);
    if (i < muut.length) out.push(muut[i]);
  }
  return out;
}

/** Arpoo jokaiselle kierrokselle omat tehtävät ilman toistoa. */
export function drawQuestions(plan: PlanItem[], pack: QuestionPack, rng: ReturnType<typeof createRng>, teemat: Teemat = {}, nahdyt: readonly string[] = [], valinta?: unknown): QuestionSet[] {
  const ok = sallittu(teemat);
  // Ennen näkemättömät ensin, sitten ne, joiden näkemisestä on eniten aikaa.
  const vanha = new Map(nahdyt.map((id, i) => [id, i]));
  const varasto = new Map<keyof LeiriContent, { id?: string }[]>();
  const ota = (key: keyof LeiriContent, n: number, count: number) => {
    if (!varasto.has(key)) {
      const all = (pack.leiri?.[key] ?? []) as { id?: string; teema?: string }[];
      const ika = (x: { id?: string }) => vanha.get(x.id ?? '') ?? -1;
      const arvottu = rng.shuffle(all.filter(ok));
      // Suurennuslasi: joka toinen tehtävä on oikea valokuva
      const jono = (key === 'suurennus' ? lomita(arvottu, (x) => 'kuva' in x) : arvottu).sort((x, y) => ika(x) - ika(y));
      // aikuisten tehtäviä painotetaan vain, kun ne ovat uusia: nähtyjä ei toisteta tavallisten uusien edellä
      const uusia = jono.filter((x) => ika(x) < 0).length;
      varasto.set(key, painota([...painota(jono.slice(0, uusia), teemat, 'aikuiset'), ...jono.slice(uusia)], teemat));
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
    if (!l) return {};
    const items = l.poimi ? l.poimi(ota(l.pool, 999, 0), item.count, rng, valinta) : ota(l.pool, l.take(item.count), item.count);
    if (l.poimi) {
      // poimitut siirtyvät jonon perään, jotta toinen kierros ei toista niitä
      const omat = new Set<unknown>(items);
      const pool = varasto.get(l.pool)!;
      varasto.set(l.pool, [...pool.filter((x) => !omat.has(x)), ...pool.filter((x) => omat.has(x))]);
    }
    // koko varaston saavista peleistä aikuisten tehtävät voi vain suodattaa pois
    const vara: unknown[] = [];
    if (l.take(item.count) < 999) {
      const pool = varasto.get(l.pool)!;
      for (const x of items) {
        const i = onAikuisten(x) ? pool.findIndex((y) => !onAikuisten(y)) : -1;
        if (i >= 0) vara.push(...pool.splice(i, 1));
      }
    }
    return { items, ...(vara.length ? { vara } : {}), ...(l.lisa ? { lisa: ota(l.lisa, 999, 0) } : {}) };
  });
}

const onAikuisten = (x: unknown): boolean => (x as { teema?: string }).teema === 'aikuiset';
const lapsiaMukana = (players: Record<Uid, Player>, teams: Team[]): boolean => Object.values(players).some((p) => p.connected && onLapsi(p, teams));

/** Lapsi liittyi kesken pelin: aikuisten tehtävät vaihtuvat kaikille sopiviin. Esillä oleva tehtävä pelataan loppuun. */
function siistiLapsille(g: GameState) {
  delete g.aikuiset;
  const tila = g.modeState as { q?: object[]; i?: number; pool?: object[] } | null;
  const vaihda = (xs: unknown[], vara: unknown[]) =>
    xs.flatMap((x) => {
      if (!onAikuisten(x)) return [x];
      const uusi = vara.shift();
      if (!uusi) return [];
      // kierroksen omat tiedot (esim. huijari ja vihjeen antaja) säilyvät
      const { teema: _pois, ...muu } = x as Record<string, unknown>;
      return [{ ...muu, ...(uusi as object) }];
    });
  g.questions.forEach((q, r) => {
    if (r < g.roundIndex || !q.items) return;
    const vara = [...(q.vara ?? [])];
    delete q.vara;
    if (r > g.roundIndex || !tila) q.items = vaihda(q.items, vara);
    else if (Array.isArray(tila.q)) {
      const i = (tila.i ?? -1) + 1;
      tila.q = [...tila.q.slice(0, i), ...(vaihda(tila.q.slice(i), vara) as object[])];
    } else if (Array.isArray(tila.pool)) tila.pool = tila.pool.filter((x) => !onAikuisten(x));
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
  /** jokainen pelaa itse, ei tiimejä */
  yksin?: boolean;
  /** jouluteema päällä */
  joulu?: boolean;
  /** Oma paketti päällä */
  omaPaketti?: boolean;
  /** aikuisten tehtävät toivottu; ne tulevat mukaan vain, jos kukaan ei pelaa lapsena */
  aikuiset?: boolean;
  /** Vakoojan paikat, jotka vetäjä on jättänyt pois (tunnukset) */
  paikatPois?: readonly string[];
  /** Täyden kympin aiheiden osuudet ja tasot */
  kymppiValinta?: KymppiValinta;
  /** aiemmin näytettyjen tehtävien tunnukset, vanhin ensin */
  nahdyt?: readonly string[];
  /** illan aiemmista peleistä mitatut taidot */
  taidot?: Taidot;
  /** retkikuntapelien eteneminen */
  tasot?: Tasot;
}): GameState {
  const holder = { rngState: opts.seed | 0 };
  const rng = createRng(holder);
  const players: Record<Uid, Player> = {};
  for (const p of Object.values(opts.players)) players[p.uid] = { ...p, score: 0, alive: true };
  const teams = opts.yksin ? Object.values(players).map(omaTiimi) : (opts.teams ?? LEIRIT);
  if (opts.yksin) for (const p of Object.values(players)) p.team = p.uid;
  else jaaLeireihin(players, teams);
  const teemat: Teemat = { joulu: !!opts.joulu, omaPaketti: !!opts.omaPaketti, aikuiset: !!opts.aikuiset && !lapsiaMukana(players, teams) };
  const pack = ilmanPaikkoja(opts.pack, opts.paikatPois);
  const questions = drawQuestions(opts.plan, pack, rng, teemat, opts.nahdyt, opts.kymppiValinta);
  const l = pack.leiri;
  const palat = [...(teemat.omaPaketti ? (l?.teemaApu?.omaPaketti?.palat ?? []) : []), ...(teemat.joulu ? (l?.teemaApu?.joulu?.palat ?? []) : [])];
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
    stats: { ...emptyStats(), ...(opts.taidot ? { taidot: clone(opts.taidot) } : {}), ...(opts.tasot ? { tasot: { ...opts.tasot } } : {}) },
    skipped: [],
    teams,
    teamScores: Object.fromEntries(teams.map((t) => [t.id, 0])),
    teamRounds: {},
    ...(opts.yksin ? { yksin: true } : {}),
    ...(opts.paikatPois?.length ? { paikatPois: [...opts.paikatPois] } : {}),
    ...(opts.kymppiValinta ? { kymppiValinta: clone(opts.kymppiValinta) } : {}),
    ...(teemat.aikuiset ? { aikuiset: true } : {}),
    ...(l ? { apu: { palat: [...palat, ...l.palat], esineet: l.esineet.filter(sallittu(teemat)) } } : {}),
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
  if (mode && (g.yksin || onLeiriton(mode))) {
    const omat = (g.omat ??= {});
    // yksin pelattaessa tiimin tunnus on pelaajan tunnus
    for (const [uid, d] of [...Object.entries(res.deltas), ...(g.yksin ? Object.entries(res.teamDeltas ?? {}) : [])]) omat[uid] = (omat[uid] ?? 0) + d;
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
  if (connectedCount(g) < pelaajiaVahintaan(item.mode, g.yksin ? 'yksin' : 'tiimi')) return false;
  if (g.yksin && vaatiiTiimit(item.mode)) return false;
  if (onK18(item.mode) && lapsiaMukana(g.players, g.teams)) return false;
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
    // piirrosaiheet, paikat, säännöt, visakysymykset ja Parioperaation sanat kirjataan erikseen (stats.kortit), Kuvaoperaation kuvia ei lainkaan
    if (['vakooja', 'puhelin', 'saanto', 'porukka', 'koodikuvat', 'koodipari', 'tasovisa', 'kummitus', 'sammakko', 'kymppi'].includes(item.mode)) return [];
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

/** Leirittömien pelien tulokset: omat pisteet, jos niitä jaettiin ja yhteispelien tulokset. */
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

/** Sisältövaroitus ennen K-18-pelin sääntöjä. Peli ei jatku siitä itsestään. */
function varoitus(g: GameState): PhaseSpec {
  return { ...introPhase(g), name: 'varoitus', view: { kind: 'l-veri-varoitus', say: ISANTA.varoitus[0] } };
}

function nextPlayable(g: GameState, from: number): number {
  for (let i = from; i < g.plan.length; i++) {
    if (playable(g, i)) return i;
    g.skipped.push(i);
  }
  return -1;
}

function palkinnot(g: GameState): { muistot?: Muisto[] } {
  const m = muistot(g.stats, g.players);
  return m.length ? { muistot: m } : {};
}

const lopunTulokset = (g: GameState) =>
  g.yksin || vainLeirittomia(g.plan) ? leirittomatTulokset(g, g.plan.map((x) => x.mode), g.yhteiset ?? []) : { teams: teamRanking(g) };

function podium(g: GameState, juhlittu: boolean): PhaseSpec {
  g.stage = 'podium';
  return { name: 'podium', durationMs: 0, input: null, audience: 'all', view: { kind: 'podium', ranking: ranking(g), ...palkinnot(g), ...lopunTulokset(g), ...(juhlittu ? { juhlittu } : {}) } };
}

/** Kolmannesta ensimmäiseen. Yhteispelissä, tasapelissä ja nollatuloksessa ei ole sijoituksia, joita jakaa. */
function palkintojenjako(g: GameState): PhaseSpec {
  g.roundIndex = g.plan.length;
  const tulokset = lopunTulokset(g) as { teams?: TeamRow[]; henkilot?: HenkiloRow[] };
  const rivit: { rank: number; score: number }[] = tulokset.teams ?? tulokset.henkilot ?? [];
  const voittajia = rivit.filter((r) => r.rank === 1 && r.score > 0).length;
  if (!voittajia || voittajia > VOITTAJIA_ENINTAAN || voittajia === rivit.length) return podium(g, false);
  g.stage = 'palkinnot';
  const sijat = [3, 2, 1].filter((s) => rivit.some((r) => r.rank === s));
  return { name: 'palkinnot', durationMs: JUHLA_MS, input: null, audience: 'all', view: { kind: 'palkinnot', sijat, ...tulokset } };
}

function startRound(g: GameState, idx: number): PhaseSpec {
  if (idx < 0) return palkintojenjako(g);
  g.roundIndex = idx;
  if (!g.yksin && !vainLeirittomia(g.plan)) g.omat = {};
  g.stage = 'intro';
  g.modeState = null;
  g.stats.roundStartScores = Object.fromEntries(Object.values(g.players).map((p) => [p.uid, p.score]));
  return onK18(g.plan[idx].mode) ? varoitus(g) : introPhase(g);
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
      ...(g.yksin || onLeiriton(id) ? leirittomatTulokset(g, [id], yhteinen) : g.teams.length ? { teams: teamRanking(g) } : {}),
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

/** Vaihe, johon kukaan ei voi enää vastata: vastaajat on poistettu pelistä. Nukkuvaa puhelinta sen sijaan odotetaan. */
const eiVastaajia = (g: GameState, p: PhaseSpec | null): boolean => !!p?.input && Array.isArray(p.audience) && !p.audience.some((u) => g.players[u]);

/** Pelaajat, joiden vuoro on mutta joiden puhelin ei ole yhteydessä, kun kukaan muukaan ei voi vastata. */
export function nukkuvat(g: GameState): Uid[] {
  if (!g.phase?.input || g.stage !== 'round' || !Array.isArray(g.phase.audience) || expectedResponders(g).length) return [];
  return g.phase.audience.filter((u) => g.players[u]);
}

export function isPhaseComplete(g: GameState, inputs: Record<Uid, unknown>): boolean {
  const expected = expectedResponders(g);
  if (!g.phase?.input) return false;
  if (g.stage === 'round' && eiVastaajia(g, g.phase)) return true;
  // yksi vastaus voi ratkaista koko vaiheen: vakooja arvaa paikan kesken kaiken
  const ratkaisee = currentMode(g)?.ratkaisee;
  if (ratkaisee && Object.entries(inputs).some(([uid, raw]) => {
    const v = validateInput(g, uid, raw);
    return v.ok && ratkaisee(g.modeState, g.phase!, v.value, uid);
  })) return true;
  const riittaa = currentMode(g)?.riittaa;
  if (riittaa) {
    const kelvolliset = Object.fromEntries(Object.entries(inputs).flatMap(([uid, raw]) => {
      const v = validateInput(g, uid, raw);
      return v.ok ? [[uid, v.value]] : [];
    }));
    if (riittaa(g.modeState, g.phase, kelvolliset, expected)) return true;
  }
  return expected.length > 0 && expected.every((uid) => {
    const raw = inputs[uid];
    return raw !== undefined && onValmis(g, uid, raw);
  });
}

/** Onko pelaajan vastaus kelvollinen ja lopullinen. Kesken oleva vuoro kelpaa, mutta ei vielä päätä vaihetta. */
export function onValmis(g: GameState, uid: Uid, raw: unknown): boolean {
  const v = validateInput(g, uid, raw);
  return v.ok && !currentMode(g)?.kesken?.(g.modeState, g.phase!, v.value, uid);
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
    saivat = { ...res.deltas };
  }

  let phase: PhaseSpec;
  switch (g.stage) {
    case 'lobby':
      phase = startRound(g, nextPlayable(g, 0));
      break;
    case 'palkinnot':
      phase = podium(g, true);
      break;
    case 'scoreboard':
      phase = startRound(g, nextPlayable(g, g.roundIndex + 1));
      break;
    case 'intro': {
      if (g.phase?.name === 'varoitus') {
        phase = introPhase(g);
        break;
      }
      const mode = currentMode(g)!;
      const item = g.plan[g.roundIndex];
      g.stage = 'round';
      g.modeState = mode.init({ ...ctxOf(g), questions: g.questions[g.roundIndex], count: item.count, ainoa: g.plan.length === 1, apu: g.apu });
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
  // vaihe, jossa kenelläkään ei ole vastattavaa, ohitetaan saman tien
  for (let i = 0; i < 50 && g.stage === 'round' && eiVastaajia(g, phase); i++) {
    const res = currentMode(g)!.resolve(g.modeState, phase, {}, ctxOf(g));
    applyResolution(g, res);
    for (const [u, d] of Object.entries(res.deltas)) saivat[u] = (saivat[u] ?? 0) + d;
    const p = currentMode(g)!.nextPhase(g.modeState, ctxOf(g));
    phase = p === 'round-end' ? finishRound(g) : p;
  }
  // leirittömän pelin omat pisteet kulkevat näkymässä: puhelin näyttää ne ylälaidassa ja tulosruutu kertoo, mitä juuri tuli
  const nyt = g.stage === 'round' ? g.plan[g.roundIndex].mode : null;
  if (nyt && (g.yksin || onLeiriton(nyt)) && !onYhteispeli(nyt)) phase = { ...phase, view: { ...phase.view, pisteet: { ...g.omat }, ...(Object.keys(saivat).length ? { saivat } : {}) } };
  g.phase = scaled(g, phase);
  g.step++;
  return g;
}

/** Vaihtaa Kuutamokeikan tai Syvissä vesissä -pelin matkan missä vaiheessa tahansa. Matkan tuloksissa 0 lopettaa pelin. Muissa peleissä mikään ei muutu. */
export function valitseMatka(game: GameState, taso: number): GameState {
  const mode = currentMode(game);
  if (game.stage !== 'round' || !game.phase || !(mode?.id === 'kuutamo' || mode?.id === 'syvyys') || !(onMatka(mode.id, taso) || (taso === 0 && game.phase.name === 'tulos'))) return game;
  const g = clone(game);
  if (taso) asetaMatka(g.modeState, taso);
  else lopetaMatkat(g.modeState);
  g.phase = { ...g.phase!, name: 'matkanvaihto', input: null };
  return advance(g);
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
  roster: Record<Uid, Pick<Player, 'name' | 'avatar' | 'connected' | 'team' | 'lapsi'>>,
): GameState {
  const g = clone(game);
  for (const [uid, rivi] of Object.entries(roster)) {
    const r = g.yksin ? { ...rivi, team: uid } : rivi;
    const p = g.players[uid];
    if (p) Object.assign(p, { name: r.name, avatar: r.avatar, connected: r.connected, ...(r.team ? { team: r.team } : {}), ...(r.lapsi !== undefined ? { lapsi: r.lapsi } : {}) });
    else g.players[uid] = { uid, name: r.name, avatar: r.avatar, connected: r.connected, score: 0, alive: true, ...(r.team ? { team: r.team } : {}), ...(r.lapsi !== undefined ? { lapsi: r.lapsi } : {}) };
  }
  if (g.yksin) {
    // kesken pelin tullut saa oman paikkansa ja nimen muutos näkyy heti
    for (const p of Object.values(g.players)) {
      const oma = g.teams.find((x) => x.id === p.uid);
      if (oma) oma.name = p.name;
      else {
        g.teams.push(omaTiimi(p, g.teams.length));
        g.teamScores[p.uid] = 0;
      }
    }
  } else if (g.teams?.length) {
    jaaLeireihin(g.players, g.teams);
    for (const p of Object.values(g.players)) p.score = g.teamScores[p.team ?? ''] ?? 0;
  }
  for (const uid of Object.keys(g.players)) if (!(uid in roster)) g.players[uid].connected = false;
  if (g.aikuiset && lapsiaMukana(g.players, g.teams)) siistiLapsille(g);
  return g;
}

export function removePlayer(game: GameState, uid: Uid): GameState {
  const g = clone(game);
  delete g.players[uid];
  // yksin pelattaessa pelaaja on oma tiiminsä: poistettu ei jää tulostaulukkoon
  if (g.yksin && g.teams.length > 1) {
    g.teams = g.teams.filter((x) => x.id !== uid);
    delete g.teamScores[uid];
  }
  return g;
}

/** "Pelaa uudestaan samalla porukalla" */
export function rematch(game: GameState, pack: QuestionPack, plan: PlanItem[] = game.plan, seed = game.seed + 1, teemat: Teemat = {}, nahdyt: readonly string[] = naytetyt(game)): GameState {
  return createGame({ seed, plan, pack, players: game.players, speed: game.speed, joulu: teemat.joulu, omaPaketti: teemat.omaPaketti, aikuiset: teemat.aikuiset, paikatPois: game.paikatPois, kymppiValinta: game.kymppiValinta, nahdyt, taidot: game.stats.taidot, tasot: game.stats.tasot, ...(game.yksin ? { yksin: true } : game.teams?.length ? { teams: game.teams } : {}) });
}
