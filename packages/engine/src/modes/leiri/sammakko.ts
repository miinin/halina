import { teko } from '../../muistot.ts';
import type { GameMode, RoundContext, Uid } from '../../types.ts';
import { isInt } from '../../util.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, osallistujat, TAYSI, vaihe } from './yhteiset.ts';

/**
 * Hups, sammakko! Jokainen taikoo salaa yhden herkun. Sitten herkkuja otetaan vuorotellen ja taiotun ottaja muuttuu sammakoksi.
 * Sen jälkeen vanhat taiat raukeavat ja kaikki taikovat uudet, myös sammakot: pienimmänkään ei tarvitse istua sivussa.
 * Viimeinen, joka ei ole sammakko, voittaa.
 */
export const HERKUT: readonly { id: string; n: string }[] = [
  ['mansikka', 'Mansikka'], ['donitsi', 'Donitsi'], ['jaatelo', 'Jäätelö'], ['keksi', 'Keksi'], ['omena', 'Omena'], ['kuppikakku', 'Kuppikakku'], ['banaani', 'Banaani'], ['karkki', 'Karkki'],
  ['tikkari', 'Tikkari'], ['porkkana', 'Porkkana'], ['juusto', 'Juusto'], ['vesimeloni', 'Vesimeloni'], ['paaryna', 'Päärynä'], ['appelsiini', 'Appelsiini'], ['rypaleet', 'Viinirypäleet'],
  ['pannukakku', 'Pannukakut'], ['popcorn', 'Popcorn'], ['kirsikat', 'Kirsikat'], ['ananas', 'Ananas'], ['suklaa', 'Suklaa'], ['hillo', 'Hillo'], ['mehu', 'Mehu'], ['pizza', 'Pizza'],
  ['kakku', 'Kakku'], ['pulla', 'Pulla'], ['herneet', 'Herneet'], ['muna', 'Kananmuna'], ['mehujaa', 'Mehujää'], ['mustikka', 'Mustikka'], ['maissi', 'Maissi'],
].map(([id, n]) => ({ id, n }));

/** Luetaan ääneen: ensimmäinen taika ja taika sammakon jälkeen. */
export const SAMMAKON_OHJEET = ['Valitse puhelimesta salaa yksi herkku ja taio se. Älä näytä muille!', 'Vanhat taiat raukesivat. Taio uusi herkku!'] as const;

/** Herkkuja pöydässä: isommalle porukalle isompi pöytä. Noin joka kolmas herkku on taiottu, joten vuoroa ei tarvitse odottaa kauan. */
export const herkkujaPoydassa = (pelaajia: number): number => (pelaajia <= 6 ? 12 : pelaajia <= 11 ? 18 : 24);
/** Ensimmäinen sammakko saa 0 ja viimeiseksi jäänyt 100 pistettä. */
export const sammakkoPisteet = (monesko: number, pelaajia: number): number => (pelaajia < 2 ? 0 : Math.round((monesko / (pelaajia - 1)) * (TAYSI / 10)) * 10);

interface SammakkoState {
  n: number;
  i: number;
  stage: 'start' | 'taio' | 'vuoro' | 'tulos' | 'loppu';
  /** herkkujen tunnukset; null = syöty */
  poyta: (string | null)[];
  /** vuorojärjestys */
  jono: Uid[];
  vuoro: number;
  nyt: Uid;
  /** tavalliset pelaajat ja sammakot muuttumisjärjestyksessä */
  mukana: Uid[];
  sammakot: Uid[];
  /** taikoja → herkun paikka. Jos kukaan ei ehtinyt taikoa, peli arpoo yhden. */
  taiat: Record<Uid, number>;
  arvottu: number | null;
  ekataika: boolean;
  tulos: { uid: Uid; herkku: string; hups: boolean; taikojat: Uid[]; muut: string[] } | null;
}

const vapaat = (s: SammakkoState) => s.poyta.flatMap((x, i) => (x ? [i] : []));
/** Omaa taiottua herkkua ei voi ottaa vahingossa. Jos muita ei ole jäljellä, sekin käy. */
export const saaOttaa = (poyta: readonly (string | null)[], oma: number | undefined): number[] => {
  const kaikki = poyta.flatMap((x, i) => (x ? [i] : []));
  const muut = kaikki.filter((i) => i !== oma);
  return muut.length ? muut : kaikki;
};
function katetaan(s: SammakkoState, ctx: RoundContext) {
  const uudet = ctx.rng.shuffle(HERKUT.map((x) => x.id).filter((x) => !s.poyta.includes(x)));
  s.poyta = s.poyta.map((x) => x ?? uudet.pop()!);
}

export const sammakko: GameMode<SammakkoState> = {
  id: 'sammakko',
  minPlayers: 3,
  init: (ctx) => ({ n: ctx.count, i: -1, stage: 'start', poyta: [], jono: [], vuoro: -1, nyt: '', mukana: [], sammakot: [], taiat: {}, arvottu: null, ekataika: true, tulos: null }),
  nextPhase(s, ctx) {
    s.mukana = s.mukana.filter((u) => ctx.players[u]);
    const base = () => ({ index: s.i, total: s.n, poyta: s.poyta, mukana: s.mukana, sammakot: s.sammakot.filter((u) => ctx.players[u]) });
    if (s.stage !== 'start' && s.stage !== 'loppu' && s.mukana.length <= 1) {
      s.stage = 'loppu';
      return vaihe('loppu', { kind: 'l-sammakko-loppu', ...base(), voittaja: s.mukana[0] ?? null });
    }
    const uusiPeli = s.stage === 'start' || s.stage === 'loppu';
    if (uusiPeli) {
      const uids = osallistujat(ctx);
      if (++s.i >= s.n || uids.length < 2) return 'round-end';
      s.jono = ctx.rng.shuffle(uids);
      s.mukana = [...s.jono];
      s.sammakot = [];
      s.vuoro = -1;
      s.poyta = Array(herkkujaPoydassa(uids.length)).fill(null);
    }
    if (uusiPeli || (s.stage === 'tulos' && s.tulos?.hups)) {
      s.stage = 'taio';
      s.taiat = {};
      s.arvottu = null;
      katetaan(s, ctx);
      const say = SAMMAKON_OHJEET[s.ekataika ? 0 : 1];
      s.ekataika = false;
      return vaihe('taio', { kind: 'l-sammakko-taio', ...base(), say }, { input: 'mc', audience: osallistujat(ctx) });
    }
    if (s.stage === 'vuoro') {
      s.stage = 'tulos';
      const { hups } = s.tulos!;
      return vaihe('tulos', { kind: hups ? 'l-sammakko-hups' : 'l-sammakko-nam', ...base(), ...s.tulos!, taikojat: s.tulos!.taikojat.filter((u) => ctx.players[u]) });
    }
    s.stage = 'vuoro';
    do s.vuoro++;
    while (!s.mukana.includes(s.jono[s.vuoro % s.jono.length]));
    s.nyt = s.jono[s.vuoro % s.jono.length];
    const secrets = Object.fromEntries(Object.entries(s.taiat).filter(([u]) => ctx.players[u]).map(([u, i]) => [u, { oma: i }]));
    return vaihe('vuoro', { kind: 'l-sammakko-vuoro', ...base(), uid: s.nyt }, { input: 'mc', audience: [s.nyt], secrets });
  },
  validateInput(s, phase, raw, p) {
    if (phase.input !== 'mc') return hylkaa('no-input');
    if (!isInt(raw) || !s.poyta[raw]) return hylkaa('invalid');
    return phase.name === 'taio' || saaOttaa(s.poyta, s.taiat[p.uid]).includes(raw) ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'taio') {
      s.taiat = Object.fromEntries(Object.entries(inputs).map(([u, x]) => [u, x.value as number]));
      if (!Object.keys(s.taiat).length) s.arvottu = ctx.rng.pick(vapaat(s));
      return { deltas: {} };
    }
    if (phase.name !== 'vuoro') return { deltas: {} };
    // vetäjä ohitti vuoron, koska puhelin nukkuu: herkku arvotaan
    const i = (arvo(inputs, s.nyt) as number | undefined) ?? ctx.rng.pick(saaOttaa(s.poyta, s.taiat[s.nyt]));
    const taikojat = Object.keys(s.taiat).filter((u) => s.taiat[u] === i);
    const hups = taikojat.length > 0 || s.arvottu === i;
    // sammakon jälkeen paljastuvat myös muut taiotut herkut
    const muut = [...new Set(Object.values(s.taiat))].flatMap((k) => (hups && k !== i && s.poyta[k] ? [s.poyta[k]!] : []));
    s.tulos = { uid: s.nyt, herkku: s.poyta[i]!, hups, taikojat, muut };
    s.poyta[i] = null;
    if (!hups) return { deltas: {} };
    for (const u of taikojat) if (u !== s.nyt) teko(ctx, 'taikuri', u);
    s.mukana = s.mukana.filter((u) => u !== s.nyt);
    const deltas: Record<Uid, number> = { [s.nyt]: sammakkoPisteet(s.sammakot.length, s.jono.length) };
    s.sammakot.push(s.nyt);
    if (s.mukana.length === 1) deltas[s.mukana[0]] = TAYSI;
    return { deltas };
  },
  answerKey: bottiavain((s, phase, u, ctx) => ctx.rng.pick(phase.name === 'taio' ? vapaat(s) : saaOttaa(s.poyta, s.taiat[u]))),
};
