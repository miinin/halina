import { teko } from '../../muistot.ts';
import type { GameMode, RoundContext, Uid } from '../../types.ts';
import { isInt } from '../../util.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, lomittain, osallistujat, TAYSI, vaihe } from './yhteiset.ts';

/**
 * Pokkanoppa. Jokaisella on omat noppansa, jotka vain hän näkee. Vuorossa oleva väittää, montako samaa silmälukua on kaikilla
 * yhteensä. Ykköset ovat jokereita: ne lasketaan aina mukaan väitettyyn silmälukuun, eikä niistä voi väittää. Seuraava korottaa tai epäilee. Kun joku epäilee, nopat paljastetaan ja väärässä ollut menettää yhden nopan.
 * Viimeinen, jolla on noppia, voittaa.
 */
export interface Vaite {
  /** montako noppaa */
  n: number;
  /** silmäluku 2–6 */
  s: number;
}
/** Ykkönen käy miksi tahansa silmäluvuksi. */
export const POKKAJOKERI = 1;
export const pokkaKay = (noppa: number, silma: number): boolean => noppa === silma || noppa === POKKAJOKERI;
/** Noppia alussa: isolla porukalla vähemmän, jotta peli ei veny. */
export const pokkaNoppia = (pelaajia: number): number => (pelaajia <= 2 ? 5 : pelaajia <= 4 ? 4 : pelaajia <= 6 ? 3 : 2);
/** Ensimmäisen väitteen silmäluku ehdotukseksi: oma isoin noppa, joka ei ole jokeri. */
export const pokkaOletus = (omat: number[] = []): number => Math.max(...omat) > POKKAJOKERI ? Math.max(...omat) : 6;
/** Korotus: enemmän noppia, tai yhtä monta mutta isompi silmäluku. */
export const korottaa = (uusi: Vaite, vanha: Vaite | null): boolean => !vanha || uusi.n > vanha.n || (uusi.n === vanha.n && uusi.s > vanha.s);
/** Viimeinen saa täydet pisteet ja muut sitä enemmän, mitä pidempään he pysyivät mukana. sija = 0, jos putosi ensimmäisenä. */
export const pokkaPisteet = (sija: number, pelaajia: number): number => (pelaajia < 2 ? 0 : Math.round((sija / (pelaajia - 1)) * 10) * (TAYSI / 10));

export const POKKA_SANOO = {
  alku: 'Ykköset ovat jokereita. Katsokaa noppanne puhelimesta. Älkää näyttäkö niitä muille!',
  piti: 'Väite piti paikkansa!',
  potya: 'Väite oli pötyä!',
} as const;

interface PokkaTulos {
  vaittaja: Uid;
  epailija: Uid;
  vaite: Vaite;
  /** montako oikeasti oli */
  maara: number;
  piti: boolean;
  /** nopan menettänyt; tyhjä, jos hän lähti pelistä */
  havisi: Uid;
  putosi: boolean;
}
interface PokkaState {
  stage: 'start' | 'vaite' | 'tulos';
  /** istumajärjestys */
  jono: Uid[];
  /** noppia jäljellä */
  maarat: Record<Uid, number>;
  /** tämän kierroksen heitot */
  nopat: Record<Uid, number[]>;
  vuoro: Uid;
  vaitteet: (Vaite & { uid: Uid })[];
  tulos: PokkaTulos | null;
  /** pudonneet siinä järjestyksessä kuin putosivat */
  ulkona: Uid[];
}

const mukana = (s: PokkaState, ctx: RoundContext): Uid[] => s.jono.filter((u) => ctx.players[u] && s.maarat[u] > 0);
const laske = (s: PokkaState, silma: number): number => Object.values(s.nopat).flat().filter((x) => pokkaKay(x, silma)).length;
const kaikkiaan = (s: PokkaState): number => Object.values(s.nopat).flat().length;
/** Seuraava istumajärjestyksessä, jolla on noppia. */
function seuraava(s: PokkaState, ctx: RoundContext, uid: Uid): Uid {
  const i = s.jono.indexOf(uid);
  return [...s.jono.slice(i + 1), ...s.jono.slice(0, i + 1)].find((u) => ctx.players[u] && s.maarat[u] > 0) ?? uid;
}
const viimeVaite = (s: PokkaState) => s.vaitteet.at(-1) ?? null;

/** Todennäköisyys, että m tuntemattomasta nopasta vähintään k käy väitteeseen: joka kolmas käy, koska ykkönen on jokeri. */
function varmuus(k: number, m: number): number {
  if (k <= 0) return 1;
  let p = (2 / 3) ** m;
  let alle = 0;
  for (let i = 0; i < k && i <= m; i++) {
    alle += p;
    p *= ((m - i) / (i + 1)) * 0.5;
  }
  return Math.max(0, 1 - alle);
}

export const pokka: GameMode<PokkaState> = {
  id: 'pokka',
  minPlayers: 2,
  init: (ctx) => {
    const istuu = lomittain(ctx);
    const jono = [...istuu, ...osallistujat(ctx).filter((u) => !istuu.includes(u))];
    return { stage: 'start', jono, maarat: Object.fromEntries(jono.map((u) => [u, pokkaNoppia(jono.length)])), nopat: {}, vuoro: jono.length ? jono[ctx.rng.int(jono.length)] : '', vaitteet: [], tulos: null, ulkona: [] };
  },
  nextPhase(s, ctx) {
    const uids = mukana(s, ctx);
    if (s.stage === 'vaite' && s.tulos) {
      s.stage = 'tulos';
      return vaihe('tulos', { kind: 'l-pokka-tulos', jono: s.jono.filter((u) => ctx.players[u]), ...s.tulos, nopat: s.nopat, maarat: s.maarat, jatkaa: uids.length, say: s.tulos.piti ? POKKA_SANOO.piti : POKKA_SANOO.potya });
    }
    if (uids.length < 2) return 'round-end';
    const ensin = s.stage === 'start';
    if (s.stage !== 'vaite') {
      s.stage = 'vaite';
      s.vaitteet = [];
      s.tulos = null;
      s.nopat = Object.fromEntries(uids.map((u) => [u, Array.from({ length: s.maarat[u] }, () => 1 + ctx.rng.int(6)).sort((a, b) => a - b)]));
    }
    if (!uids.includes(s.vuoro)) s.vuoro = seuraava(s, ctx, s.vuoro);
    // pudonnut saa katsoa kaikkien nopat: odottaminen on hauskempaa, kun tietää, kuka bluffaa
    const secrets = Object.fromEntries(s.jono.filter((u) => ctx.players[u]).map((u) => [u, uids.includes(u) ? { nopat: s.nopat[u] ?? [] } : { kaikki: s.nopat }]));
    return vaihe(
      'vaite',
      { kind: 'l-pokka-vaite', jono: s.jono.filter((u) => ctx.players[u]), vuoro: s.vuoro, vaite: viimeVaite(s), maarat: s.maarat, yhteensa: kaikkiaan(s), ...(ensin ? { say: POKKA_SANOO.alku } : {}) },
      { input: 'choice', audience: [s.vuoro], secrets },
    );
  },
  /** väite tai 'epaile' */
  validateInput(s, phase, raw) {
    if (phase.input !== 'choice') return hylkaa('no-input');
    const vanha = viimeVaite(s);
    if (raw === 'epaile') return vanha ? hyvaksy(raw) : hylkaa('invalid');
    const x = raw as Vaite | null;
    if (!x || typeof x !== 'object' || !isInt(x.n) || !isInt(x.s) || x.s <= POKKAJOKERI || x.s > 6 || x.n < 1 || x.n > kaikkiaan(s)) return hylkaa('invalid');
    return korottaa(x, vanha) ? hyvaksy({ n: x.n, s: x.s }) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name !== 'vaite') return { deltas: {} };
    const uid = s.vuoro;
    // vuorossa ollut poistettiin pelistä: vuoro siirtyy
    if (!ctx.players[uid]) {
      s.vuoro = seuraava(s, ctx, uid);
      return { deltas: {} };
    }
    const vanha = viimeVaite(s);
    // vetäjä ohitti: epäillään, tai väitetään varovasti omien noppien mukaan
    const v = arvo(inputs, uid) ?? (vanha ? 'epaile' : { n: 1, s: pokkaOletus(s.nopat[uid]) });
    if (v !== 'epaile') {
      s.vaitteet.push({ ...(v as Vaite), uid });
      s.vuoro = seuraava(s, ctx, uid);
      return { deltas: {} };
    }
    if (!vanha) return { deltas: {} };
    const maara = laske(s, vanha.s);
    const piti = maara >= vanha.n;
    const havisi = piti ? uid : vanha.uid;
    const paikalla = !!ctx.players[havisi];
    if (paikalla) s.maarat[havisi] = Math.max(0, s.maarat[havisi] - 1);
    const putosi = paikalla && s.maarat[havisi] === 0;
    if (putosi) s.ulkona.push(havisi);
    if (!piti) teko(ctx, 'huijausvainu', uid);
    // väärä väite meni läpi, jos joku korotti sen päälle
    for (const x of s.vaitteet.slice(0, -1)) if (laske(s, x.s) < x.n && ctx.players[x.uid]) teko(ctx, 'pokerinaama', x.uid);
    s.tulos = { vaittaja: vanha.uid, epailija: uid, vaite: { n: vanha.n, s: vanha.s }, maara, piti, havisi: paikalla ? havisi : '', putosi };
    // hävinnyt aloittaa seuraavan kierroksen
    s.vuoro = putosi || !paikalla ? seuraava(s, ctx, havisi) : havisi;
    return { deltas: {} };
  },
  finish(s, ctx) {
    const loput = mukana(s, ctx).sort((a, b) => s.maarat[a] - s.maarat[b]);
    const sijat = [...s.ulkona.filter((u) => ctx.players[u]), ...loput];
    return { deltas: Object.fromEntries(sijat.map((u, i) => [u, pokkaPisteet(i, sijat.length)])) };
  },
  answerKey: bottiavain((s, _p, u, ctx) => {
    if (u !== s.vuoro) return null;
    const omat = s.nopat[u] ?? [];
    const kaikki = kaikkiaan(s);
    const muita = kaikki - omat.length;
    const p = (v: Vaite) => varmuus(v.n - omat.filter((x) => pokkaKay(x, v.s)).length, muita);
    const vanha = viimeVaite(s);
    const ehdot: Vaite[] = [];
    for (let silma = POKKAJOKERI + 1; silma <= 6; silma++) {
      const n = !vanha ? Math.max(1, Math.round(muita / 3)) : silma > vanha.s ? vanha.n : vanha.n + 1;
      if (n <= kaikki) ehdot.push({ n, s: silma });
    }
    if (!ehdot.length) return 'epaile';
    const paras = ehdot.reduce((a, b) => (p(b) > p(a) ? b : a));
    // joskus bluffataan: muuten botin väitteestä näkisi suoraan, mitä sillä on
    const vaite = ctx.rng.next() < 0.2 ? ctx.rng.pick(ehdot) : paras;
    return vanha && 1 - p(vanha) > p(vaite) ? 'epaile' : vaite;
  }),
};
