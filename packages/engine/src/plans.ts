import { KATEGORIAN_PELIT, ohjelmanTapa, pelaajiaVahintaan, type Kategoria, type Tapa } from './game.ts';
import { createRng } from './util.ts';
import type { ModeId, PlanItem } from './types.ts';

export type KokoelmaId = 'aarre' | 'sauna' | 'valehtelijat' | 'yhdessa' | 'nauru' | 'tietaja' | 'pikkuvaki' | 'vartti' | 'kahdestaan' | 'ottelu';
/**
 * Valmis kokoelma on pieni ilta, jolla on juoni: jokaisella pelillä on siinä oma osansa (nimet fi.ts: kokoelmat).
 * Kokoelmassa pelataan alusta loppuun samalla tavalla, joten lopussa on yksi selvä tulos.
 */
export interface PlanTemplate {
  id: KokoelmaId;
  tapa: Tapa;
  plan: PlanItem[];
}

export const PLAN_TEMPLATES: PlanTemplate[] = [
  { id: 'aarre', tapa: 'tiimi', plan: [{ mode: 'kartta', count: 2 }, { mode: 'harakka', count: 2 }, { mode: 'suurennus', count: 3 }, { mode: 'kummitus', count: 5 }] },
  { id: 'sauna', tapa: 'tiimi', plan: [{ mode: 'mittari', count: 3 }, { mode: 'eniten', count: 4 }, { mode: 'sutkaus', count: 2 }, { mode: 'lahin', count: 2 }] },
  { id: 'valehtelijat', tapa: 'yksin', plan: [{ mode: 'potypuhe', count: 3 }, { mode: 'huijari', count: 3 }, { mode: 'vakooja', count: 2 }, { mode: 'ihmissusi', count: 1 }] },
  { id: 'yhdessa', tapa: 'yksin', plan: [{ mode: 'samavihje', count: 6 }, { mode: 'kolme', count: 6 }, { mode: 'saanto', count: 2 }, { mode: 'pommi', count: 1 }] },
  // pelaajat tekevät kaiken sisällön itse
  { id: 'nauru', tapa: 'yksin', plan: [{ mode: 'eniten', count: 3 }, { mode: 'sutkaus', count: 2 }, { mode: 'potypuhe', count: 2 }, { mode: 'puhelin', count: 1 }] },
  { id: 'tietaja', tapa: 'yksin', plan: [{ mode: 'tasovisa', count: 5 }, { mode: 'suurennus', count: 3 }, { mode: 'kartta', count: 3 }, { mode: 'lahin', count: 3 }] },
  // pienimmätkin pärjäävät itse: kuvia, muistamista ja äänestämistä, ei kirjoittamista
  { id: 'pikkuvaki', tapa: 'tiimi', plan: [{ mode: 'harakka', count: 2 }, { mode: 'suurennus', count: 3 }, { mode: 'eniten', count: 3 }, { mode: 'kummitus', count: 4 }] },
  { id: 'vartti', tapa: 'yksin', plan: [{ mode: 'suurennus', count: 2 }, { mode: 'eniten', count: 3 }, { mode: 'lahin', count: 2 }] },
  { id: 'kahdestaan', tapa: 'yksin', plan: [{ mode: 'aalto', count: 2 }, { mode: 'kartta', count: 3 }, { mode: 'lahin', count: 3 }, { mode: 'pommi', count: 1 }] },
  {
    id: 'ottelu',
    tapa: 'tiimi',
    plan: [
      { mode: 'harakka', count: 2 }, { mode: 'eniten', count: 3 }, { mode: 'tasovisa', count: 3 }, { mode: 'sutkaus', count: 2 }, { mode: 'lahin', count: 3 },
      { mode: 'mittari', count: 3 }, { mode: 'suurennus', count: 3 }, { mode: 'huijari', count: 3 }, { mode: 'kartta', count: 3 }, { mode: 'kummitus', count: 5 },
    ],
  },
];

/** Kokoelma, jota ohjelma noudattaa: samat pelit samassa järjestyksessä. Kierrosmääriä saa muuttaa. */
export const kokoelmaOf = (plan: readonly PlanItem[]): PlanTemplate | undefined =>
  PLAN_TEMPLATES.find((x) => x.plan.length === plan.length && x.plan.every((p, i) => p.mode === plan[i].mode));

/** Montako pelaajaa ohjelmaan tarvitaan, jotta jokaisen pelin voi pelata. */
export const ohjelmanPelaajat = (plan: readonly PlanItem[], tapa: Tapa): number =>
  Math.max(2, ...plan.map((x) => pelaajiaVahintaan(x.mode, ohjelmanTapa(plan, tapa))));

/** Karkea kesto minuutteina kierrosta kohti (Kierroksilla-pelissä sanaa kohti). */
const KESTO: Record<ModeId, number> = {
  harakka: 1.5, tasovisa: 1, suurennus: 1, kummitus: 1.8, sutkaus: 2.5, kartta: 1.3, lahin: 1.5, huijari: 2, eniten: 1, mittari: 1.8,
  vakooja: 7, porukka: 0.6, potypuhe: 3, puhelin: 9, peitesanat: 12, samavihje: 1.5, ihmissusi: 15, pommi: 5, aalto: 3, kolme: 1.3, saanto: 5,
};
/** Arvio kestosta viiden minuutin tarkkuudella, ohjeineen. */
export const kestoArvio = (plan: readonly PlanItem[]): number => Math.max(5, Math.round(plan.reduce((a, x) => a + 1 + KESTO[x.mode] * x.count, 0) / 5) * 5);

export const DEFAULT_COUNTS: Record<ModeId, number> = {
  harakka: 2,
  tasovisa: 5,
  suurennus: 3,
  kummitus: 5,
  sutkaus: 2,
  kartta: 3,
  lahin: 3,
  huijari: 3,
  eniten: 4,
  mittari: 3,
  vakooja: 3,
  potypuhe: 3,
  puhelin: 1,
  peitesanat: 1,
  samavihje: 6,
  ihmissusi: 1,
  pommi: 3,
  aalto: 3,
  kolme: 9,
  saanto: 3,
  porukka: 12,
};

/**
 * Lyhyt, normaali ja pitkä. Pelit, joissa yksi tiimi on vuorollaan pääosassa, menevät kolmella jaollisina,
 * jotta jokainen tiimi saa yhtä monta vuoroa.
 */
export const PITUUDET: Record<ModeId, [number, number, number]> = {
  harakka: [1, 2, 3], tasovisa: [3, 5, 8], suurennus: [2, 3, 5], kummitus: [4, 5, 8], sutkaus: [1, 2, 4], kartta: [2, 3, 5],
  lahin: [2, 3, 5], huijari: [2, 3, 5], eniten: [3, 4, 8], mittari: [3, 6, 9],
  vakooja: [1, 3, 6], potypuhe: [2, 3, 5], puhelin: [1, 2, 3], peitesanat: [1, 2, 3], samavihje: [3, 6, 9], ihmissusi: [1, 2, 3], pommi: [1, 3, 6],
  // Kierroksilla-pelissä luku on sanojen määrä: samat sanat pelataan aina kolmesti
  // Ajatustenlukija vähintään kaksi kierrosta: ensimmäisellä tauolla ollut pääsee varmasti pelaamaan
  aalto: [2, 3, 5], kolme: [6, 9, 12], saanto: [2, 3, 6],
  // luku on suuntaa antava: jokainen on aina kohteena yhtä monta kertaa
  porukka: [8, 12, 18],
};

/** Rauhalliset ja vauhdikkaat pelit vuorottelevat arvotussa illassa. */
const RAUHALLISET: ModeId[] = ['tasovisa', 'kartta', 'lahin', 'suurennus', 'harakka', 'samavihje', 'aalto', 'saanto', 'potypuhe', 'porukka'];
/** Näistä yksi päättää arvotun illan, jos pelejä on vähintään neljä: pako, viimeinen yö tai viimeinen pommi. */
const LOPETUKSET: ModeId[] = ['kummitus', 'ihmissusi', 'pommi'];

/** Arpoo annetun määrän eri pelejä normaalin pituisina: vain pelejä, joihin pelaajat riittävät. */
export function arvoPelit(maara: number, seed: number, { kategoria = 'tiimi', pelaajia = 99 }: { kategoria?: Kategoria; pelaajia?: number } = {}): PlanItem[] {
  const rng = createRng({ rngState: seed | 0 });
  const tapa: Tapa = kategoria === 'tiimi' || kategoria === 'lapset' ? 'tiimi' : 'yksin';
  const sopivat = rng.shuffle((KATEGORIAN_PELIT[kategoria] as ModeId[]).filter((m) => pelaajiaVahintaan(m, tapa) <= pelaajia));
  const n = Math.min(Math.max(1, maara), sopivat.length);
  const loppu = n >= 4 ? sopivat.filter((m) => LOPETUKSET.includes(m)).slice(0, 1) : [];
  const muut = sopivat.filter((m) => !loppu.includes(m));
  const jonot = [muut.filter((m) => RAUHALLISET.includes(m)), muut.filter((m) => !RAUHALLISET.includes(m))];
  const out: ModeId[] = [];
  for (let k = rng.int(2); out.length < n - loppu.length; k++) out.push((jonot[k % 2].length ? jonot[k % 2] : jonot[(k + 1) % 2]).shift()!);
  return [...out, ...loppu].map((mode) => ({ mode, count: DEFAULT_COUNTS[mode] }));
}
