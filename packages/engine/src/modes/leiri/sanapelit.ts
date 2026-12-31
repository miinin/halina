import { teko } from '../../muistot.ts';
import type { Apu, GameMode, RoundContext, SanaItem, Team, Uid } from '../../types.ts';
import { luettele, isInt, normalizeText } from '../../util.ts';
import { laskeAanet, siisti } from './luovat.ts';
import {
  arvo, bottiavain, hylkaa, hyvaksy, kaikkiLaitteet, kierto, laitteet, lapsena, mukana, muotoile, osallistujat, samaSana, TAYSI, vaihe,
} from './yhteiset.ts';

// ---------- Peiteoperaatio ----------

export type Vari = 'a' | 'b' | 'ei' | 'musta';
export type PuoliId = 'a' | 'b';
export interface Puoli {
  nimi: string;
  color: string;
  teams: string[];
}
export const PEITE_KORTTEJA = 20;
/** aloittajalla on yksi sana enemmän */
const OMIA = 7;
/** pelkkien lasten puoli aikuisia vastaan: aloitus ja vähemmän sanoja */
const LAPSILLA = 5;
/** vihjeitä enintään yhdessä erässä */
const VUOROJA = 16;

/**
 * Leirit kahteen puoleen niin, että laitteita on mahdollisimman tasan ja kummallakin puolella vihjeen antaja ja arvaaja.
 * Leiri pysyy aina koossa. Jos yhtä hyviä jakoja on useita, ne vuorottelevat eristä toiseen.
 */
export function jaaPuolet(ctx: RoundContext, era: number): Record<PuoliId, string[]> {
  const teams = mukana(ctx);
  const koko = (ts: Team[]) => ts.reduce((n, t) => n + laitteet(ctx, t.id).length, 0);
  const jaot: { a: Team[]; b: Team[]; ero: number }[] = [];
  // ensimmäinen leiri on aina a-puolella: jokainen jako tulee kerran
  for (let maski = 0; maski < 2 ** (teams.length - 1) - 1; maski++) {
    const a = teams.filter((_, i) => i === 0 || (maski >> (i - 1)) & 1);
    const b = teams.filter((t) => !a.includes(t));
    // lapset ja aikuiset samalla puolella vain, jos muuten tasan ei mene
    const seka = [a, b].filter((p) => new Set(p.map((t) => t.level)).size > 1).length;
    jaot.push({ a, b, ero: Math.abs(koko(a) - koko(b)) * 10 + (Math.min(koko(a), koko(b)) < 2 ? 100 : 0) + seka });
  }
  const paras = Math.min(...jaot.map((j) => j.ero));
  const hyvat = jaot.filter((j) => j.ero === paras);
  const { a, b } = hyvat[era % hyvat.length];
  return { a: a.map((t) => t.id), b: b.map((t) => t.id) };
}

interface PeiteState {
  pool: SanaItem[];
  n: number;
  i: number;
  stage: 'start' | 'vihje' | 'arvaa' | 'reveal';
  lauta: { text: string; pic: string; kuva?: string; vari: Vari; auki: boolean }[];
  puolet: Record<PuoliId, string[]>;
  vuoro: PuoliId;
  /** annetut vihjevuorot puolittain ja yhteensä */
  vuoroja: Record<PuoliId, number>;
  /** vuorossa olevan puolen vihjeen antaja */
  antaja: Uid;
  /** kummankin puolen vihjeen antaja: sama koko erän ajan */
  antajat: Record<PuoliId, Uid>;
  /** montako erää kukin on antanut vihjeitä: seuraavaksi vuorossa on se, joka on tehnyt sitä vähiten */
  annettu: Record<Uid, number>;
  vihje: { s: string; n: number } | null;
  /** arvauksia jäljellä tällä vihjeellä */
  jaljella: number;
  viime: { text: string; vari: Vari; puoli: PuoliId } | null;
  voittaja: PuoliId | null;
  loppu: boolean;
  /** löydettäviä sanoja erän alussa */
  sanoja: Record<PuoliId, number>;
}
const toinen = (p: PuoliId): PuoliId => (p === 'a' ? 'b' : 'a');
const jaljellaOlevat = (s: PeiteState, v: Vari) => s.lauta.filter((k) => k.vari === v && !k.auki).length;

/** Puolen laitteet; aikuisten laitteet ensin, joten ensimmäisen vihjeen antaa aikuinen, jos puolella on aikuisia. */
function puolenLaitteet(ctx: RoundContext, ids: string[]): Uid[] {
  const teams = mukana(ctx).filter((t) => ids.includes(t.id));
  const uids = teams.flatMap((t) => laitteet(ctx, t.id));
  return [...uids.filter((u) => !lapsena(ctx, u)), ...uids.filter((u) => lapsena(ctx, u))];
}

/** Sama peli sanoilla (Peiteoperaatio) ja kuvilla (Kuvaoperaatio). */
const koodipeli = (kuvina: boolean): GameMode<PeiteState> => ({
  id: kuvina ? 'koodikuvat' : 'peitesanat',
  minPlayers: 4,
  // kuvia on rajallinen määrä: peli saa ne kaikki ja kierrättää niitä vasta, kun uudet loppuvat
  leiri: kuvina ? { pool: 'koodikuvat', take: () => 999 } : { pool: 'sanat', take: (n) => n * PEITE_KORTTEJA },
  init: (ctx) => ({
    pool: [...((ctx.questions.items ?? []) as SanaItem[])], n: ctx.count, i: -1, stage: 'start', lauta: [], puolet: { a: [], b: [] }, vuoro: 'a', vuoroja: { a: 0, b: 0 },
    antaja: '', antajat: { a: '', b: '' }, annettu: {}, vihje: null, jaljella: 0, viime: null, voittaja: null, loppu: false, sanoja: { a: 0, b: 0 },
  }),
  nextPhase(s, ctx) {
    const puoli = (p: PuoliId): Puoli => {
      const teams = ctx.teams.filter((t) => s.puolet[p].includes(t.id));
      return { nimi: luettele(teams.map((t) => t.name)), color: teams[0]?.color ?? '#fff', teams: teams.map((t) => t.id) };
    };
    const base = (auki = false) => ({
      ...(kuvina ? { kuvina } : {}), index: s.i, total: s.n, puolet: { a: puoli('a'), b: puoli('b') }, vuoro: s.vuoro, antaja: s.antaja, antajat: s.antajat, viime: s.viime,
      jaljella: { a: jaljellaOlevat(s, 'a'), b: jaljellaOlevat(s, 'b') },
      lauta: s.lauta.map((k) => ({ text: k.text, pic: k.pic, ...(k.kuva ? { kuva: k.kuva } : {}), auki: k.auki, vari: k.auki || auki ? k.vari : null })),
    });
    /** Kummankin puolen vihjeen antaja näkee kartan koko erän ajan, myös toisen vuorolla: seuraavaa vihjettä ehtii miettiä. */
    const kartta = () => {
      const varit = s.lauta.map((k) => k.vari);
      return Object.fromEntries([s.antajat.a, s.antajat.b].filter(Boolean).map((u) => [u, { varit }]));
    };
    /** Antaja vaihtuu kesken erän vain, jos hän on lähtenyt pelistä tai puolelta. Sammunutta puhelinta odotetaan. */
    const varmistaAntaja = (p: PuoliId) => {
      const nyt = ctx.players[s.antajat[p]];
      if (nyt && s.puolet[p].includes(nyt.team!)) return;
      const omat = puolenLaitteet(ctx, s.puolet[p]);
      const vahiten = Math.min(...omat.map((u) => s.annettu[u] ?? 0));
      const uusi = omat.find((u) => (s.annettu[u] ?? 0) === vahiten) ?? '';
      if (uusi) s.annettu[uusi] = vahiten + 1;
      s.antajat[p] = uusi;
    };
    const vihjevaihe = () => {
      varmistaAntaja('a');
      varmistaAntaja('b');
      s.stage = 'vihje';
      s.vihje = null;
      s.vuoroja[s.vuoro]++;
      s.antaja = s.antajat[s.vuoro];
      return vaihe('vihje', { kind: 'l-peite-vihje', ...base() }, { input: 'combo', audience: s.antaja ? [s.antaja] : [], secrets: kartta() });
    };
    if ((s.stage === 'vihje' || s.stage === 'arvaa') && !s.loppu) {
      if (s.vihje && s.jaljella > 0) {
        const eka = s.stage === 'vihje';
        s.stage = 'arvaa';
        const muut = puolenLaitteet(ctx, s.puolet[s.vuoro]).filter((u) => u !== s.antaja);
        const say = !eka ? '' : s.vihje.s ? 'Lukekaa vihje ääneen!' : 'Kuunnelkaa vihje!';
        // yhden laitteen puolella vihjeen antaja painaa itse sitä, mitä muut näyttävät ruudulta
        return vaihe('arvaa', { kind: 'l-peite-arvaa', ...base(), vihje: s.vihje, arvauksia: s.jaljella, yksin: !muut.length, say }, { input: 'choice', audience: muut.length ? osallistujat(ctx).filter((u) => u !== s.antaja && s.puolet[s.vuoro].includes(ctx.players[u].team!)) : [s.antaja], secrets: kartta() });
      }
      s.vuoro = toinen(s.vuoro);
      return vihjevaihe();
    }
    if (s.stage !== 'start' && s.stage !== 'reveal') {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-peite-reveal', ...base(true), voittaja: s.voittaja });
    }
    if (++s.i >= s.n || mukana(ctx).length < 2 || s.pool.length < PEITE_KORTTEJA) return 'round-end';
    s.puolet = jaaPuolet(ctx, s.i);
    const lapsia = (p: PuoliId) => s.puolet[p].every((id) => ctx.teams.find((t) => t.id === id)?.level === 'kids');
    const helpotus = lapsia('a') === lapsia('b') ? null : lapsia('a') ? 'a' : 'b';
    s.vuoro = helpotus ?? (s.i % 2 ? 'b' : 'a');
    s.sanoja = { a: OMIA - 1, b: OMIA - 1 };
    s.sanoja[s.vuoro] = helpotus ? LAPSILLA : OMIA;
    s.vuoroja = { a: 0, b: 0 };
    s.antajat = { a: '', b: '' };
    s.viime = null;
    s.voittaja = null;
    s.loppu = false;
    const varit = ctx.rng.shuffle<Vari>([
      ...Array<Vari>(s.sanoja.a).fill('a'), ...Array<Vari>(s.sanoja.b).fill('b'), 'musta', ...Array<Vari>(PEITE_KORTTEJA - 1 - s.sanoja.a - s.sanoja.b).fill('ei'),
    ]);
    const kortit = s.pool.splice(0, PEITE_KORTTEJA);
    if (kuvina) {
      s.pool.push(...kortit);
      (ctx.stats.kortit ??= []).push(...kortit.map((x) => x.id));
    }
    // samat kuvat voivat tulla uudelleen: paikat arvotaan aina
    s.lauta = (kuvina ? ctx.rng.shuffle(kortit) : kortit).map((x, j) => ({ text: x.text, pic: x.pic, ...(x.kuva ? { kuva: x.kuva } : {}), vari: varit[j], auki: false }));
    return vihjevaihe();
  },
  validateInput(s, phase, raw) {
    if (phase.input === 'combo') {
      const v = raw as { s?: unknown; n?: unknown } | null;
      if (!v || typeof v !== 'object' || !isInt(v.n) || v.n < 1 || v.n > 9 || typeof v.s !== 'string') return hylkaa('invalid');
      // tyhjä sana = vihje sanotaan ääneen
      if (!v.s.trim()) return hyvaksy({ s: '', n: v.n });
      const t = siisti(v.s, 30);
      if (!t.ok) return t;
      const vihje = muotoile(t.value as string);
      return !kuvina && s.lauta.some((k) => !k.auki && samaSana(k.text, vihje)) ? hylkaa('used') : hyvaksy({ s: vihje, n: v.n });
    }
    if (phase.input !== 'choice') return hylkaa('no-input');
    if (raw === 'ohi') return hyvaksy(raw);
    return typeof raw === 'string' && /^\d{1,2}$/.test(raw) && s.lauta[Number(raw)] && !s.lauta[Number(raw)].auki ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'vihje') {
      s.vihje = (arvo(inputs, s.antaja) as PeiteState['vihje'] | undefined) ?? null;
      // sääntö: yksi arvaus enemmän kuin vihjeen luku
      s.jaljella = s.vihje ? s.vihje.n + 1 : 0;
      s.viime = null;
    }
    if (phase.name === 'arvaa') {
      const aanet = laskeAanet(inputs);
      const max = Math.max(0, ...Object.values(aanet).map((x) => x.length));
      const karki = Object.keys(aanet).filter((x) => aanet[x].length === max);
      const valinta = karki.length ? ctx.rng.pick(karki) : 'ohi';
      if (valinta === 'ohi') {
        s.jaljella = 0;
        s.viime = null;
      } else {
        const k = s.lauta[Number(valinta)];
        k.auki = true;
        s.viime = { text: k.text, vari: k.vari, puoli: s.vuoro };
        s.jaljella = k.vari === s.vuoro ? s.jaljella - 1 : 0;
        if (k.vari === s.vuoro) teko(ctx, 'vihjemestari', s.antaja);
        if (k.vari === 'musta') s.voittaja = toinen(s.vuoro);
        else for (const p of ['a', 'b'] as const) if (!jaljellaOlevat(s, p)) s.voittaja = p;
        if (s.voittaja) s.loppu = true;
      }
    }
    if (phase.name !== 'vihje' && phase.name !== 'arvaa') return { deltas: {} };
    // vihjeet loppuivat: enemmän löytänyt voittaa
    if (!s.loppu && !(s.vihje && s.jaljella > 0) && s.vuoroja.a + s.vuoroja.b >= VUOROJA) {
      const [a, b] = [jaljellaOlevat(s, 'a'), jaljellaOlevat(s, 'b')];
      s.voittaja = a === b ? null : a < b ? 'a' : 'b';
      s.loppu = true;
    }
    if (!s.loppu) return { deltas: {} };
    // voitosta pisteet puolen jokaiselle laitteelle: puolet voivat vaihtua erästä toiseen
    return { deltas: Object.fromEntries(osallistujat(ctx).map((u) => [u, s.voittaja && s.puolet[s.voittaja].includes(ctx.players[u].team!) ? TAYSI : 0])) };
  },
  answerKey: bottiavain((s, p, _u, ctx) => {
    if (p.input === 'combo') return { s: ctx.rng.pick(['Kesäloma', 'Mummola', 'Kiireinen', 'Pehmeä', 'Hankala'].filter((x) => !s.lauta.some((k) => samaSana(k.text, x)))), n: 1 + ctx.rng.int(3) };
    const kiinni = s.lauta.map((k, i) => ({ ...k, i })).filter((k) => !k.auki);
    const omat = kiinni.filter((k) => k.vari === s.vuoro);
    return String((ctx.rng.next() < 0.65 && omat.length ? omat[0] : ctx.rng.pick(kiinni)).i);
  }),
});
export const peitesanat = koodipeli(false);
export const koodikuvat = koodipeli(true);

// ---------- Ykkösvihje ----------

interface SamaVihjeState {
  q: SanaItem[];
  i: number;
  stage: 'start' | 'clue' | 'guess' | 'judge' | 'reveal';
  arvaaja: Uid;
  tuomari: Uid;
  vihjeet: { uid: Uid; text: string; pois: boolean }[];
  /** null = ei arvausta, true = sanoi ääneen */
  arvaus: string | true | null;
  oikein: boolean;
  /** yhdessä arvattuja sanoja */
  yhteensa: number;
}

/** Vihje paljastaa sanan, jos se on sama sana, sen osa tai sisältää sen. */
export function paljastaa(vihje: string, sana: string): boolean {
  const v = normalizeText(vihje).replace(/ /g, '');
  const s = normalizeText(sana).replace(/ /g, '');
  return samaSana(v, s) || (v.length >= 3 && s.includes(v)) || (s.length >= 3 && v.includes(s));
}

export const samavihje: GameMode<SamaVihjeState> = {
  id: 'samavihje',
  minPlayers: 3,
  leiri: { pool: 'sanat', take: (n) => n },
  init: (ctx) => ({
    q: ((ctx.questions.items ?? []) as SanaItem[]).slice(0, ctx.count), i: -1, stage: 'start', arvaaja: '', tuomari: '', vihjeet: [], arvaus: null, oikein: false, yhteensa: 0,
  }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.q.length, arvaaja: s.arvaaja, yhteensa: s.yhteensa });
    if (s.stage === 'clue') {
      s.stage = 'guess';
      const jaivat = s.vihjeet.filter((v) => !v.pois);
      return vaihe(
        'guess',
        { kind: 'l-samavihje-guess', ...base(), vihjeet: jaivat.map((v) => v.text), poistui: s.vihjeet.length - jaivat.length, say: jaivat.length ? 'Vihjeet näkyvät ruudulla.' : '' },
        { input: 'text', audience: [s.arvaaja] },
      );
    }
    // väärältä näyttävän arvauksen hyväksyy tai hylkää toinen pelaaja: monikko tai kirjoitusvirhe ei kaada
    if (s.stage === 'guess' && s.arvaus !== null && !s.oikein) {
      s.stage = 'judge';
      const { text, pic } = s.q[s.i];
      return vaihe('judge', { kind: 'l-samavihje-judge', ...base(), arvaus: s.arvaus === true ? '' : s.arvaus, tuomari: s.tuomari }, { input: 'mc', audience: [s.tuomari], secrets: { [s.tuomari]: { text, pic } } });
    }
    if (s.stage === 'guess' || s.stage === 'judge') {
      s.stage = 'reveal';
      const { text, pic } = s.q[s.i];
      return vaihe('reveal', { kind: 'l-samavihje-reveal', ...base(), text, pic, vihjeet: s.vihjeet, arvaus: s.arvaus === true ? '' : s.arvaus, oikein: s.oikein });
    }
    const uids = kaikkiLaitteet(ctx);
    if (++s.i >= s.q.length || uids.length < 2) return 'round-end';
    s.stage = 'clue';
    s.arvaaja = kierto(ctx, s.i);
    const muut = uids.filter((u) => u !== s.arvaaja);
    s.tuomari = ctx.rng.pick(muut);
    s.vihjeet = [];
    s.arvaus = null;
    s.oikein = false;
    const { text, pic } = s.q[s.i];
    const vihjaajat = osallistujat(ctx).filter((u) => u !== s.arvaaja);
    return vaihe('clue', { kind: 'l-samavihje-clue', ...base() }, { input: 'text', audience: vihjaajat, secrets: Object.fromEntries(vihjaajat.map((u) => [u, { text, pic }])) });
  },
  validateInput(s, phase, raw) {
    if (phase.name === 'clue') {
      const v = siisti(raw, 30);
      return v.ok && paljastaa(v.value as string, s.q[s.i].text) ? hylkaa('too-close') : v;
    }
    // true = arvaus sanotaan ääneen, false = en tiedä
    if (phase.name === 'guess') return typeof raw === 'boolean' ? hyvaksy(raw) : siisti(raw, 40);
    return phase.name === 'judge' && (raw === 0 || raw === 1) ? hyvaksy(raw) : hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'clue') {
      const v = Object.entries(inputs).map(([uid, i]) => ({ uid, text: muotoile(i.value as string) }));
      s.vihjeet = ctx.rng.shuffle(v.map((x) => ({ ...x, pois: v.some((y) => y.uid !== x.uid && samaSana(x.text, y.text)) })));
      for (const x of s.vihjeet) if (!x.pois) teko(ctx, 'omaperainen', x.uid);
      return { deltas: {} };
    }
    if (phase.name !== 'guess' && phase.name !== 'judge') return { deltas: {} };
    if (phase.name === 'guess') {
      const v = arvo(inputs, s.arvaaja);
      s.arvaus = v === true ? true : typeof v === 'string' ? muotoile(v) : null;
      s.oikein = typeof s.arvaus === 'string' && samaSana(s.arvaus, s.q[s.i].text);
      if (!s.oikein && s.arvaus !== null) return { deltas: {} };
    } else s.oikein = arvo(inputs, s.tuomari) === 1;
    if (s.oikein) s.yhteensa++;
    return { deltas: {} };
  },
  yhteistulos: (s) => ({ n: s.yhteensa, max: s.q.length }),
  answerKey: bottiavain((s, p, _u, ctx) => {
    if (p.name === 'judge') return 0;
    if (p.name === 'guess') return s.i === 0 || ctx.rng.next() < 0.6 ? s.q[s.i].text : false;
    const pool = ['Iso', 'Pieni', 'Hauska', 'Mummola', 'Kesä', 'Talvi', 'Kaunis', 'Vanha', 'Ulkona', 'Yllättävä'].filter((x) => !paljastaa(x, s.q[s.i].text));
    return ctx.rng.pick(pool);
  }),
};

// ---------- Ajatustenlukija ----------

export const AALTO_YRITYKSIA = 7;
/** Pisteet sen mukaan, monennellako yrityksellä sanat osuivat yhteen */
const AALTO_PISTEET = [150, 120, 100, 80, 60, 40, 20];

export interface AaltoPari {
  uids: Uid[];
  /** sanat yrityksittäin */
  sanat: Record<Uid, string>[];
  /** monesko yritys osui (1–7) */
  osuma: number | null;
  sana: string;
}
interface AaltoState {
  apu: Apu | null;
  n: number;
  i: number;
  stage: 'start' | 'sana' | 'reveal';
  yritys: number;
  parit: AaltoPari[];
  /** laite, joka jäi tällä kierroksella ilman paria ja aiemmat tauot laitteittain */
  tauolla: Uid | null;
  tauot: Record<Uid, number>;
}

/**
 * Parit arvotaan kaikista joka kierrokselle uudelleen. Parissa on aina kaksi laitetta.
 * Jos laitteita on pariton määrä, yksi pitää taukoa: vuoro menee sille, joka on levännyt vähiten.
 */
export function aaltoParit(ctx: RoundContext, tauot: Record<Uid, number> = {}): { parit: Uid[][]; tauolla: Uid | null } {
  const d = ctx.rng.shuffle(kaikkiLaitteet(ctx));
  let tauolla: Uid | null = null;
  if (d.length % 2) {
    const vahiten = Math.min(...d.map((u) => tauot[u] ?? 0));
    tauolla = d.splice(d.findIndex((u) => (tauot[u] ?? 0) === vahiten), 1)[0];
  }
  return { parit: d.flatMap((u, i) => (i % 2 ? [[d[i - 1], u]] : [])), tauolla };
}
const kaytetyt = (r: AaltoPari) => r.sanat.flatMap((x) => Object.values(x));

export const aalto: GameMode<AaltoState> = {
  id: 'aalto',
  minPlayers: 2,
  init: (ctx) => ({ apu: ctx.apu ?? null, n: ctx.count, i: -1, stage: 'start', yritys: 0, parit: [], tauolla: null, tauot: {} }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.n, parit: s.parit, tauolla: s.tauolla, yritys: s.yritys, yrityksia: AALTO_YRITYKSIA });
    if (s.stage === 'sana' && (s.yritys >= AALTO_YRITYKSIA || s.parit.every((r) => r.osuma || r.uids.some((u) => !ctx.players[u])))) {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-aalto-reveal', ...base() });
    }
    if (s.stage !== 'sana') {
      if (++s.i >= s.n) return 'round-end';
      const { parit, tauolla } = aaltoParit(ctx, s.tauot);
      s.parit = parit.map((uids) => ({ uids, sanat: [], osuma: null, sana: '' }));
      s.tauolla = tauolla;
      if (tauolla) s.tauot[tauolla] = (s.tauot[tauolla] ?? 0) + 1;
      if (!s.parit.length) return 'round-end';
      s.yritys = 0;
      s.stage = 'sana';
    }
    s.yritys++;
    const uids = s.parit.filter((r) => !r.osuma).flatMap((r) => r.uids).filter((u) => ctx.players[u]);
    // ensimmäinen sana on vapaa: lapset voivat valita sen valmiista
    const lapset = s.yritys === 1 ? uids.filter((u) => lapsena(ctx, u)) : [];
    const secrets = Object.fromEntries(lapset.map((u) => [u, { palat: ctx.rng.shuffle((s.apu?.esineet ?? []).filter((x) => x.n.length <= 12)).slice(0, 6).map((x) => x.n) }]));
    const say = s.yritys === 1 ? 'Kirjoittakaa mikä tahansa sana.' : 'Mikä sana on näiden kahden välissä?';
    return vaihe('sana', { kind: 'l-aalto-sana', ...base(), say }, { input: 'text', audience: uids, ...(lapset.length ? { secrets } : {}) });
  },
  validateInput(s, phase, raw, p) {
    if (phase.input !== 'text') return hylkaa('no-input');
    const v = siisti(raw, 30);
    const r = s.parit.find((x) => x.uids.includes(p.uid));
    // jo sanottua sanaa ei saa toistaa
    return v.ok && r && kaytetyt(r).some((x) => normalizeText(x) === normalizeText(v.value as string)) ? hylkaa('used') : v;
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name !== 'sana') return { deltas: {} };
    for (const r of s.parit) {
      if (r.osuma) continue;
      const sanat = Object.fromEntries(r.uids.filter((u) => inputs[u]).map((u) => [u, muotoile(inputs[u].value as string)]));
      r.sanat.push(sanat);
      const [x, y] = Object.values(sanat);
      if (x && y && samaSana(x, y)) {
        r.osuma = s.yritys;
        r.sana = x;
        // nopein yhteinen sana: kumpikin parista saa saman muiston
        for (const u of r.uids) teko(ctx, 'ajatustenlukija', u, AALTO_YRITYKSIA + 1 - s.yritys);
      }
    }
    if (s.yritys < AALTO_YRITYKSIA && !s.parit.every((r) => r.osuma)) return { deltas: {} };
    return { deltas: Object.fromEntries(s.parit.flatMap((r) => r.uids.map((u) => [u, r.osuma ? AALTO_PISTEET[r.osuma - 1] : 0]))) };
  },
  answerKey: bottiavain((s, _p, u, ctx) => {
    const r = s.parit.find((x) => x.uids.includes(u));
    const vanhat = (r ? kaytetyt(r) : []).map(normalizeText);
    const sanat = (s.apu?.esineet ?? []).map((x) => x.n).filter((x) => x.length <= 30 && !vanhat.includes(normalizeText(x)));
    if (!sanat.length) return `Sana ${u.length} ${ctx.rng.int(9999)}`;
    // saman parin botit päätyvät välillä samaan sanaan
    return s.yritys > 1 && ctx.rng.next() < 0.6 ? sanat[(s.yritys * 37 + s.i * 11 + (r?.uids[0].length ?? 0)) % sanat.length] : ctx.rng.pick(sanat);
  }),
};

// ---------- Kierroksilla ----------

export const KOLME_MS = { adults: 60_000, kids: 90_000 };
/** Jos pakka tyhjenee kesken vuoron, sama selittäjä jatkaa seuraavaa osaa. Tätä lyhyempi loppuaika jää käyttämättä. */
export const KOLME_JATKO_MS = 15_000;
/** vuoroja enintään yhdessä osassa, jos sanoja ei arvata */
const KOLME_VUOROJA = 12;

interface KolmeState {
  sanat: SanaItem[];
  stage: 'start' | 'vuoro' | 'selita' | 'reveal';
  /** 0 = vapaasti, 1 = yhdellä sanalla, 2 = esittäen */
  osa: number;
  /** pakassa olevat sanat (indeksit) */
  pakka: number[];
  /** selittäjän pakka tällä vuorolla */
  kasi: number[];
  vuoro: number;
  /** vuoroja tässä osassa */
  vuoroja: number;
  /** tälle vuorolle jäänyt aika, kun pakka tyhjeni ennen kellon loppumista */
  jatko: number | null;
  uid: Uid;
  viime: { uid: Uid; sanat: string[] } | null;
  /** arvatut sanat osittain */
  saalis: [number, number, number];
  /** tässä osassa arvatut sanat arvausjärjestyksessä: ne kertyvät televisioon */
  loydetyt: string[];
  /** montako kertaa sana tuli selittäjälle eteen mutta jäi arvaamatta, kaikki osat yhteensä */
  ohitukset: number[];
}

/** Selittäjän viesti auki: arvatut ja nähdyt mutta arvaamatta jääneet, sanojen indekseinä. */
function lueKasi(s: Pick<KolmeState, 'kasi'>, raw: unknown): { arvatut: number[]; ohi: number[] } {
  const [a = '', o = ''] = typeof raw === 'string' ? raw.slice(1).split('-') : [];
  const sanat = (x: string) => [...x].map((c) => s.kasi[c.charCodeAt(0) - 97]).filter((i) => i !== undefined);
  return { arvatut: sanat(a), ohi: sanat(o) };
}
/** Tällä vuorolla jo arvatut sanat televisioon, vaikka vuoro on vielä kesken. */
export function kolmeArvatut(modeState: unknown, raw: unknown): string[] {
  const s = modeState as KolmeState;
  return lueKasi(s, raw).arvatut.map((i) => s.sanat[i].text);
}

/** Botti arvauttaa n ensimmäistä sanaa ja jää jumiin seuraavaan. */
const bottikasi = (kortteja: number, n: number) => {
  const k = Array.from({ length: kortteja }, (_, i) => String.fromCharCode(97 + i));
  return `1${k.slice(0, n).join('')}${k[n] ? `-${k[n]}` : ''}`;
};

export const kolme: GameMode<KolmeState> = {
  id: 'kolme',
  minPlayers: 2,
  // kierrosmäärä = sanojen määrä
  leiri: { pool: 'sanat', take: (n) => n },
  init: (ctx) => {
    const sanat = ((ctx.questions.items ?? []) as SanaItem[]).slice(0, ctx.count);
    return { sanat, stage: 'start', osa: 0, pakka: sanat.map((_, i) => i), kasi: [], vuoro: -1, vuoroja: 0, jatko: null, uid: '', viime: null, saalis: [0, 0, 0], loydetyt: [], ohitukset: sanat.map(() => 0) };
  },
  nextPhase(s, ctx) {
    const base = () => ({ osa: s.osa, uid: s.uid, jaljella: s.pakka.length, sanoja: s.sanat.length, saalis: s.saalis, loydetyt: s.loydetyt });
    if (s.stage === 'reveal' || kaikkiLaitteet(ctx).length < 2) return 'round-end';
    if (s.stage === 'vuoro') {
      s.stage = 'selita';
      s.kasi = ctx.rng.shuffle(s.pakka);
      const taso = lapsena(ctx, s.uid) ? 'kids' : 'adults';
      return vaihe(
        'selita',
        { kind: 'l-kolme-selita', ...base() },
        { input: 'choice', audience: [s.uid], ms: s.jatko ?? KOLME_MS[taso], secrets: { [s.uid]: { sanat: s.kasi.map((i) => ({ text: s.sanat[i].text, pic: s.sanat[i].pic })) } } },
      );
    }
    // osa loppuu, kun pakka on tyhjä (tai kun vuoroja on kulunut kohtuuttomasti)
    if (!s.pakka.length || s.vuoroja >= KOLME_VUOROJA) {
      if (s.osa === 2) {
        s.stage = 'reveal';
        const eniten = Math.max(...s.ohitukset);
        // vaikein sana jäi useimmin arvaamatta; tasatilanteessa ensimmäinen
        const vaikein = eniten > 0 ? s.sanat[s.ohitukset.indexOf(eniten)] : null;
        return vaihe('reveal', { kind: 'l-kolme-reveal', ...base(), vaikein: vaikein && { text: vaikein.text, pic: vaikein.pic, n: eniten }, sanat: s.sanat.map(({ text, pic }) => ({ text, pic })), viime: s.viime, yhteensaVuoroja: s.vuoro + 1 });
      }
      s.osa++;
      s.vuoroja = 0;
      s.loydetyt = [];
      s.pakka = s.sanat.map((_, i) => i);
    }
    s.stage = 'vuoro';
    s.vuoroja++;
    // vuoro on aina täysimittainen: kaksi viimeistä sanaa ei ole kenenkään koko vuoro
    if (s.vuoroja > 1 || !ctx.players[s.uid]?.connected) s.jatko = null;
    if (s.jatko === null) s.uid = kierto(ctx, ++s.vuoro);
    return vaihe('vuoro', { kind: 'l-kolme-vuoro', ...base(), viime: s.viime, uusi: s.vuoroja === 1, jatko: s.jatko }, { input: 'ready', audience: [s.uid] });
  },
  /** '1' tai '0' (vuoro ohi tai kesken), arvattujen sanojen kirjaimet käden järjestyksessä ja viivan jälkeen nähdyt mutta arvaamatta jääneet */
  validateInput(s, phase, raw) {
    if (phase.input === 'ready') return raw === true ? hyvaksy(true) : hylkaa('invalid');
    if (phase.input !== 'choice' || typeof raw !== 'string' || !/^[01][a-z]{0,26}(-[a-z]{0,26})?$/.test(raw)) return hylkaa('invalid');
    const k = [...raw.slice(1).replace('-', '')].map((c) => c.charCodeAt(0) - 97);
    return new Set(k).size === k.length && k.every((i) => i < s.kasi.length) ? hyvaksy(raw) : hylkaa('invalid');
  },
  kesken: (_s, phase, value) => phase.name === 'selita' && typeof value === 'string' && value[0] === '0',
  resolve(s, phase, inputs, ctx) {
    if (phase.name !== 'selita') return { deltas: {} };
    const { arvatut, ohi } = lueKasi(s, arvo(inputs, s.uid));
    // osuutena vuorosta: pelin yleinen nopeuskerroin on jo mukana vaiheen kestossa
    const kaytetty = phase.durationMs ? (inputs[s.uid]?.ms ?? phase.durationMs) / phase.durationMs : 1;
    const aikaa = Math.floor(((s.jatko ?? KOLME_MS[lapsena(ctx, s.uid) ? 'kids' : 'adults']) * (1 - kaytetty)) / 5000) * 5000;
    for (const i of ohi) s.ohitukset[i]++;
    teko(ctx, 'selittaja', s.uid, arvatut.length);
    s.pakka = s.pakka.filter((i) => !arvatut.includes(i));
    s.jatko = !s.pakka.length && aikaa >= KOLME_JATKO_MS ? aikaa : null;
    s.viime = { uid: s.uid, sanat: arvatut.map((i) => s.sanat[i].text) };
    s.saalis[s.osa] += arvatut.length;
    s.loydetyt.push(...s.viime.sanat);
    return { deltas: {} };
  },
  yhteistulos: (s) => ({ n: s.saalis.reduce((a, b) => a + b, 0), max: s.sanat.length * 3 }),
  answerKey: bottiavain((s, p, _u, ctx) => (p.input === 'ready' ? true : bottikasi(s.kasi.length, 1 + ctx.rng.int(4)))),
};
