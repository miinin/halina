import type { GameMode, RoundContext, Uid } from '../../types.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, osallistujat, vaihe } from './yhteiset.ts';

/**
 * Vaiston varassa. Jokaisella on omat numerokorttinsa ja kaikki kortit lasketaan samaan pinoon pienimmästä suurimpaan,
 * ilman vuoroja, puhetta ja merkkejä. Tasolla kolme jokaisella on kolme korttia. Väärässä järjestyksessä laskettu kortti
 * vie elämän. Tähdellä jokainen laskee pienimmän korttinsa pois, jos kaikki haluavat sitä.
 */
export const VAISTO_KORTTEJA = 100;
/** Tasoja pelissä: isolla porukalla kortteja on joka tasolla enemmän, joten tasoja on vähemmän. */
export const vaistoTasoja = (pelaajia: number): number =>
  Math.max(1, Math.min(Math.floor(VAISTO_KORTTEJA / Math.max(1, pelaajia)), pelaajia <= 2 ? 12 : pelaajia === 3 ? 10 : pelaajia === 4 ? 8 : pelaajia === 5 ? 7 : pelaajia === 6 ? 6 : pelaajia <= 9 ? 5 : 4));
export const vaistoElamia = (pelaajia: number): number => Math.max(2, Math.min(5, pelaajia));
/** Näiden tasojen jälkeen saa palkinnon. */
export const vaistoPalkinto = (taso: number): 'tahti' | 'elama' | null => ([2, 5, 8].includes(taso) ? 'tahti' : [3, 6, 9].includes(taso) ? 'elama' : null);

export const VAISTO_SANOO = {
  alku: 'Laskekaa kortit samaan pinoon pienimmästä suurimpaan. Älkää puhuko älkääkä näyttäkö merkkejä!',
  virhe: 'Hups! Jollakin oli vielä pienempi kortti.',
  lapi: 'Mahtavaa! Pääsitte läpi kaikista tasoista!',
  ohi: 'Elämät loppuivat. Hyvin pelattu!',
} as const;

interface Lasku {
  uid: Uid;
  kortti: number;
}
interface VaistoState {
  stage: 'start' | 'taso' | 'peli' | 'virhe' | 'loppu';
  taso: number;
  tasoja: number;
  elamat: number;
  tahdet: number;
  /** pelaajan kortit pienimmästä suurimpaan */
  kadet: Record<Uid, number[]>;
  /** pinon päällimmäinen kortti ja sen laskija; null = tason alku */
  pino: Lasku | null;
  /** tällä kertaa lasketut, kun ne tulivat käytännössä yhtä aikaa */
  lasketut: Lasku[];
  /** tähdellä pois lasketut tai virheen takia pois joutuneet kortit */
  pois: Lasku[];
  virhe: Lasku | null;
  tahdella: boolean;
  /** edellisen tason palkinto ja viimeiset kortit, jotka menivät itsestään */
  palkinto: 'tahti' | 'elama' | null;
  loput: Lasku[];
}

const pelaajat = (s: VaistoState, ctx: RoundContext): Uid[] => Object.keys(s.kadet).filter((u) => ctx.players[u]);
const korteilla = (s: VaistoState, ctx: RoundContext): Uid[] => pelaajat(s, ctx).filter((u) => s.kadet[u].length);
const pienin = (s: VaistoState, uids: Uid[]): Lasku | null => uids.reduce<Lasku | null>((a, u) => (!a || s.kadet[u][0] < a.kortti ? { uid: u, kortti: s.kadet[u][0] } : a), null);

/** Kortti pinoon. Pienemmät kortit muiden käsistä joutuvat pois ja koko porukka menettää elämän. */
function laske(s: VaistoState, ctx: RoundContext, x: Lasku) {
  s.kadet[x.uid] = s.kadet[x.uid].filter((k) => k !== x.kortti);
  const jaaneet = korteilla(s, ctx).flatMap((uid) => s.kadet[uid].filter((k) => k < x.kortti).map((kortti) => ({ uid, kortti })));
  s.pino = x;
  s.lasketut.push(x);
  if (!jaaneet.length) return;
  for (const u of Object.keys(s.kadet)) s.kadet[u] = s.kadet[u].filter((k) => k > x.kortti);
  s.pois = jaaneet.sort((a, b) => a.kortti - b.kortti);
  s.virhe = x;
  s.elamat--;
}

export const vaisto: GameMode<VaistoState> = {
  id: 'vaisto',
  minPlayers: 2,
  // kortit lasketaan nopeasti peräkkäin: seuraava saa laskea melkein heti
  viive: 250,
  init: (ctx) => {
    const n = osallistujat(ctx).length;
    return { stage: 'start', taso: 0, tasoja: vaistoTasoja(n), elamat: vaistoElamia(n), tahdet: 1, kadet: {}, pino: null, lasketut: [], pois: [], virhe: null, tahdella: false, palkinto: null, loput: [] };
  },
  nextPhase(s, ctx) {
    const base = () => ({
      taso: s.taso, tasoja: s.tasoja, elamat: s.elamat, tahdet: s.tahdet, pino: s.pino,
      kortteja: Object.fromEntries(pelaajat(s, ctx).map((u) => [u, s.kadet[u].length])),
    });
    const kortit = () => Object.fromEntries(pelaajat(s, ctx).map((u) => [u, { kortit: s.kadet[u] }]));
    if (s.stage === 'loppu' || osallistujat(ctx).length < 2) return 'round-end';
    if (s.stage === 'peli' && s.virhe) {
      s.stage = 'virhe';
      return vaihe('virhe', { kind: 'l-vaisto-virhe', ...base(), virhe: s.virhe, pois: s.pois, say: VAISTO_SANOO.virhe });
    }
    const jaljella = korteilla(s, ctx);
    const alku = s.stage === 'start';
    // kun kortteja on enää yhdellä, järjestys on varma: loput menevät pinoon itsestään
    const lapi = !alku && s.stage !== 'taso' && s.elamat > 0 && jaljella.length <= 1;
    if (s.elamat <= 0 || (lapi && s.taso >= s.tasoja)) {
      s.stage = 'loppu';
      const voitto = s.elamat > 0;
      if (voitto) s.taso = s.tasoja + 1;
      return vaihe('loppu', { kind: 'l-vaisto-loppu', ...base(), voitto, lapaisty: s.taso - 1, say: voitto ? VAISTO_SANOO.lapi : VAISTO_SANOO.ohi });
    }
    if (alku || lapi) {
      s.loput = jaljella.flatMap((uid) => s.kadet[uid].map((kortti) => ({ uid, kortti })));
      s.palkinto = alku ? null : vaistoPalkinto(s.taso);
      if (s.palkinto === 'tahti') s.tahdet++;
      if (s.palkinto === 'elama') s.elamat++;
      s.stage = 'taso';
      s.taso++;
      const uids = osallistujat(ctx);
      const pakka = ctx.rng.shuffle(Array.from({ length: VAISTO_KORTTEJA }, (_, i) => i + 1));
      // kesken tulleet pääsevät mukaan tason vaihtuessa, kunhan kortteja riittää kaikille
      const n = Math.min(s.taso, Math.floor(VAISTO_KORTTEJA / uids.length));
      s.kadet = Object.fromEntries(uids.map((u) => [u, pakka.splice(0, n).sort((a, b) => a - b)]));
      const viime = s.pino;
      s.pino = null;
      return vaihe('taso', { kind: 'l-vaisto-taso', ...base(), lapi: !alku, palkinto: s.palkinto, loput: s.loput, viime, ...(alku ? { say: VAISTO_SANOO.alku } : {}) }, { input: 'ready', audience: uids, secrets: kortit() });
    }
    if (s.stage !== 'peli') s.lasketut = [];
    s.stage = 'peli';
    const view = { kind: 'l-vaisto-peli', ...base(), lasketut: s.lasketut, tahdella: s.tahdella, pois: s.tahdella ? s.pois : [] };
    s.lasketut = [];
    return vaihe('peli', view, { input: 'choice', audience: jaljella, secrets: kortit() });
  },
  /** oma pienin kortti, 'tahti' eli ehdotus tähden käytöstä tai 'ei' eli ehdotuksen peruminen */
  validateInput(s, phase, raw, p) {
    if (phase.input === 'ready') return raw === true ? hyvaksy(true) : hylkaa('invalid');
    if (phase.input !== 'choice') return hylkaa('no-input');
    if (raw === 'ei' || (raw === 'tahti' && s.tahdet > 0)) return hyvaksy(raw);
    return typeof raw === 'number' && s.kadet[p.uid]?.[0] === raw ? hyvaksy(raw) : hylkaa('invalid');
  },
  kesken: (_s, phase, value) => phase.name === 'peli' && value === 'ei',
  ratkaisee: (_s, phase, value) => phase.name === 'peli' && typeof value === 'number',
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'virhe') {
      s.virhe = null;
      s.pois = [];
    }
    if (phase.name !== 'peli') return { deltas: {} };
    s.tahdella = false;
    s.pois = [];
    const uids = korteilla(s, ctx);
    // käytännössä yhtä aikaa lasketut menevät pinoon pienimmästä alkaen: verkon viive ei ole pelaajan syy
    const laskut = uids.filter((u) => typeof arvo(inputs, u) === 'number').map((uid) => ({ uid, kortti: arvo(inputs, uid) as number })).sort((a, b) => a.kortti - b.kortti);
    for (const x of laskut) if (!s.virhe) laske(s, ctx, x);
    if (laskut.length) return { deltas: {} };
    const ehdottajat = uids.filter((u) => arvo(inputs, u) === 'tahti');
    const valveilla = uids.filter((u) => ctx.players[u].connected);
    if (s.tahdet > 0 && ehdottajat.length && valveilla.every((u) => ehdottajat.includes(u))) {
      s.tahdet--;
      s.tahdella = true;
      s.pois = uids.map((uid) => ({ uid, kortti: s.kadet[uid].shift()! })).sort((a, b) => a.kortti - b.kortti);
      return { deltas: {} };
    }
    // vetäjä ohitti: pienin kortti menee pinoon, jotta nukkuva puhelin ei pysäytä peliä
    const x = pienin(s, uids);
    if (x) laske(s, ctx, x);
    return { deltas: {} };
  },
  yhteistulos: (s) => ({ n: Math.max(0, Math.min(s.tasoja, s.taso - 1)), max: s.tasoja }),
  // botti laskee aina pienimmän korttinsa. Milloin, se riippuu hypystä pinosta (DemoController), joten virheitäkin tulee
  answerKey: (s, phase, ctx) => {
    if (phase.input === 'ready') return bottiavain<VaistoState>(() => true)(s, phase, ctx);
    if (phase.input !== 'choice') return null;
    return { bots: Object.fromEntries(korteilla(s, ctx).map((u) => [u, s.kadet[u][0]])), pino: s.pino?.kortti ?? 0 };
  },
};
