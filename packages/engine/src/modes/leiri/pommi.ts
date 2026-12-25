import type { GameMode, Rng, RoundContext, Uid } from '../../types.ts';
import { bottiavain, hylkaa, hyvaksy, kaikkiLaitteet, kiertava, leiri, mukana, pisteet, TAYSI, tulosrivit, vaihe, type LeiriTulos } from './yhteiset.ts';

/**
 * Pommi saunassa: purkaja näkee laitteen puhelimessaan, ja muiden puhelimissa on purkuohjeen sivut. Kaikki
 * voittavat tai häviävät yhdessä. Ohjeet arvotaan joka pommiin, joten niitä ei voi opetella ulkoa.
 */

export const POMMI_VIRHEITA = 3;
export const POMMI_MODUULEJA = 5;
const AIKA_MS = 300_000;
/** lapsipurkaja saa lisäaikaa */
const LAPSILLE_LISAA_MS = 60_000;
const VIRHE_MS = 15_000;

export const POMMI_VARIT = [
  { nimi: 'punainen', monikko: 'punaisia', alin: 'alin punainen', hex: '#e0392f' },
  { nimi: 'keltainen', monikko: 'keltaisia', alin: 'alin keltainen', hex: '#f2c71f' },
  { nimi: 'sininen', monikko: 'sinisiä', alin: 'alin sininen', hex: '#2f78d0' },
  { nimi: 'vihreä', monikko: 'vihreitä', alin: 'alin vihreä', hex: '#3a9d4c' },
];
const KUVAT = [
  ['frog', 'Sammakko'], ['key', 'Avain'], ['mushroom', 'Sieni'], ['anchor', 'Ankkuri'], ['owl', 'Pöllö'], ['socks', 'Sukat'],
  ['water-drop', 'Pisara'], ['ringing-bell', 'Kello'], ['strawberry', 'Mansikka'], ['crown', 'Kruunu'], ['snail', 'Etana'], ['umbrella', 'Sateenvarjo'],
].map(([e, n]) => ({ e, n }));
const ELAIMET = [['bear-face', 'Karhu'], ['fox', 'Kettu'], ['hedgehog', 'Siili'], ['duck', 'Ankka']].map(([e, n]) => ({ e, n }));

type Kuvake = { e: string; n: string };
/** Purkajan näkemä laite. Värit ovat POMMI_VARIT-taulukon indeksejä. */
export type Moduuli =
  | { laji: 'johdot'; johdot: number[] }
  | { laji: 'kuvat'; kuvat: Kuvake[] }
  | { laji: 'taulukko'; vari: number; elain: Kuvake }
  | { laji: 'koodi'; valot: number[] };
/** Ohjeen sivu, joka näkyy muille */
export type Sivu =
  | { laji: 'johdot'; useita: number; puuttuu: number; alin: number }
  | { laji: 'kuvat'; jarjestys: Kuvake[] }
  | { laji: 'taulukko'; elaimet: Kuvake[]; rivit: number[][] }
  | { laji: 'koodi'; vaihto: number[] };
const LAJIT: Moduuli['laji'][] = ['johdot', 'kuvat', 'taulukko', 'koodi'];
const VARI_IDT = [0, 1, 2, 3];

function teeSivut(rng: Rng): Sivu[] {
  const [useita, puuttuu, alin] = rng.shuffle(VARI_IDT);
  // jokainen väri vaihtuu toiseksi: kierto sekoitetussa järjestyksessä
  const kierto = rng.shuffle(VARI_IDT);
  const vaihto = VARI_IDT.map((c) => kierto[(kierto.indexOf(c) + 1) % 4]);
  return [
    { laji: 'johdot', useita, puuttuu, alin },
    { laji: 'kuvat', jarjestys: rng.shuffle(KUVAT) },
    { laji: 'taulukko', elaimet: ELAIMET, rivit: VARI_IDT.map(() => rng.shuffle([1, 2, 3, 4])) },
    { laji: 'koodi', vaihto },
  ];
}

function teeModuuli(laji: Moduuli['laji'], rng: Rng): Moduuli {
  switch (laji) {
    case 'johdot':
      return { laji, johdot: Array.from({ length: 4 }, () => rng.int(4)) };
    case 'kuvat':
      return { laji, kuvat: rng.shuffle(KUVAT).slice(0, 4) };
    case 'taulukko':
      return { laji, vari: rng.int(4), elain: rng.pick(ELAIMET) };
    case 'koodi':
      return { laji, valot: Array.from({ length: 3 }, () => rng.int(4)) };
  }
}

/** Oikea vastaus ohjeen mukaan: johdon tai napin järjestysnumero, taulukon luku tai värikoodi. */
export function ratkaisu(m: Moduuli, sivut: Sivu[]): string {
  const sivu = sivut.find((x) => x.laji === m.laji)!;
  if (m.laji === 'johdot' && sivu.laji === 'johdot') {
    // ensimmäinen sopiva sääntö pätee
    if (m.johdot.filter((c) => c === sivu.useita).length >= 2) return String(m.johdot.lastIndexOf(sivu.useita));
    if (!m.johdot.includes(sivu.puuttuu)) return '0';
    if (m.johdot[m.johdot.length - 1] === sivu.alin) return '1';
    return String(m.johdot.length - 1);
  }
  if (m.laji === 'kuvat' && sivu.laji === 'kuvat') {
    const sija = m.kuvat.map((k) => sivu.jarjestys.findIndex((x) => x.e === k.e));
    return String(sija.indexOf(Math.min(...sija)));
  }
  if (m.laji === 'taulukko' && sivu.laji === 'taulukko') return String(sivu.rivit[m.vari][sivu.elaimet.findIndex((x) => x.e === m.elain.e)]);
  if (m.laji === 'koodi' && sivu.laji === 'koodi') return m.valot.map((c) => sivu.vaihto[c]).join('');
  throw new Error('sivu puuttuu');
}
const MUOTO: Record<Moduuli['laji'], RegExp> = { johdot: /^[0-3]$/, kuvat: /^[0-3]$/, taulukko: /^[1-4]$/, koodi: /^[0-3]{3}$/ };

interface PommiState {
  n: number;
  i: number;
  stage: 'start' | 'valmis' | 'purku' | 'reveal';
  purkaja: Uid;
  sivut: Sivu[];
  /** laitteen sivut (indeksit) */
  jako: Record<Uid, number[]>;
  lajit: Moduuli['laji'][];
  moduuli: Moduuli | null;
  k: number;
  /** aikaa jäljellä, ms */
  aika: number;
  virheet: number;
  viime: 'oikein' | 'vaarin' | null;
  loppu: 'purettu' | 'pamahti' | null;
  tulos: LeiriTulos[];
}

/** Jokainen sivu on ainakin yhdellä, ja jokaisella on ainakin yksi sivu. */
function jaaSivut(ctx: RoundContext, muut: Uid[]): Record<Uid, number[]> {
  const jono = ctx.rng.shuffle(muut);
  const out: Record<Uid, number[]> = {};
  for (let k = 0; jono.length && k < Math.max(LAJIT.length, jono.length); k++) (out[jono[k % jono.length]] ??= []).push(k % LAJIT.length);
  return out;
}

export const pommi: GameMode<PommiState> = {
  id: 'pommi',
  minPlayers: 2,
  init: (ctx) => ({ n: ctx.count, i: -1, stage: 'start', purkaja: '', sivut: [], jako: {}, lajit: [], moduuli: null, k: 0, aika: 0, virheet: 0, viime: null, loppu: null, tulos: [] }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.n, purkaja: s.purkaja, k: s.k, maara: POMMI_MODUULEJA, virheet: s.virheet, virheita: POMMI_VIRHEITA });
    const ohjeet = () => Object.fromEntries(Object.entries(s.jako).map(([u, x]) => [u, { sivut: x.map((j) => s.sivut[j]) }]));
    if ((s.stage === 'valmis' || s.stage === 'purku') && !s.loppu) {
      s.stage = 'purku';
      return vaihe('purku', { kind: 'l-pommi-purku', ...base(), viime: s.viime }, { input: 'choice', audience: [s.purkaja], ms: Math.max(1000, Math.round(s.aika)), secrets: { ...ohjeet(), [s.purkaja]: { moduuli: s.moduuli } } });
    }
    if (s.stage === 'purku') {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-pommi-reveal', ...base(), purettu: s.loppu === 'purettu', aika: Math.round(s.aika / 1000), tulos: s.tulos });
    }
    const uids = kaikkiLaitteet(ctx);
    if (++s.i >= s.n || uids.length < 2) return 'round-end';
    s.stage = 'valmis';
    s.purkaja = kiertava(ctx, s.i).uid;
    s.sivut = teeSivut(ctx.rng);
    s.jako = jaaSivut(ctx, uids.filter((u) => u !== s.purkaja));
    s.lajit = [...ctx.rng.shuffle(LAJIT), ctx.rng.pick(LAJIT)].slice(0, POMMI_MODUULEJA);
    s.moduuli = teeModuuli(s.lajit[0], ctx.rng);
    s.k = 0;
    s.virheet = 0;
    s.viime = null;
    s.loppu = null;
    s.aika = AIKA_MS + (leiri(ctx, s.purkaja)?.level === 'kids' ? LAPSILLE_LISAA_MS : 0);
    return vaihe('valmis', { kind: 'l-pommi-valmis', ...base(), aika: s.aika / 1000 }, { input: 'ready', audience: uids, secrets: ohjeet() });
  },
  validateInput(s, phase, raw) {
    if (phase.input === 'ready') return raw === true ? hyvaksy(true) : hylkaa('invalid');
    return phase.input === 'choice' && s.moduuli && typeof raw === 'string' && MUOTO[s.moduuli.laji].test(raw) ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name !== 'purku') return { deltas: {} };
    const v = inputs[s.purkaja];
    if (!v) {
      s.aika = 0;
      s.loppu = 'pamahti';
    } else {
      // vaiheen kesto voi olla nopeutettu testejä varten
      s.aika = Math.max(0, s.aika * (1 - v.ms / Math.max(1, phase.durationMs)));
      if (v.value === ratkaisu(s.moduuli!, s.sivut)) {
        s.viime = 'oikein';
        if (++s.k >= POMMI_MODUULEJA) s.loppu = 'purettu';
        else s.moduuli = teeModuuli(s.lajit[s.k], ctx.rng);
      } else {
        // virheestä menee aikaa, ja sama kohta arvotaan uudelleen
        s.viime = 'vaarin';
        s.aika -= VIRHE_MS;
        if (++s.virheet >= POMMI_VIRHEITA || s.aika <= 0) s.loppu = 'pamahti';
        else s.moduuli = teeModuuli(s.lajit[s.k], ctx.rng);
      }
    }
    if (!s.loppu) return { deltas: {} };
    s.aika = Math.max(0, s.aika);
    // yhteispeli: kaikki leirit saavat saman verran
    const p = s.loppu === 'purettu' ? TAYSI : pisteet(s.k / POMMI_MODUULEJA, 50);
    const teamDeltas = Object.fromEntries(mukana(ctx).map((t) => [t.id, p]));
    s.tulos = tulosrivit(ctx, teamDeltas);
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, _u, ctx) => {
    if (p.input === 'ready') return true;
    const oikea = ratkaisu(s.moduuli!, s.sivut);
    return ctx.rng.next() < 0.85 ? oikea : s.moduuli!.laji === 'koodi' ? '000' : s.moduuli!.laji === 'taulukko' ? '1' : '0';
  }),
};
