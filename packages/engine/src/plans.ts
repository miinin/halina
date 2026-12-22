import { createRng } from './util.ts';
import type { ModeId, PlanItem } from './types.ts';

export interface PlanTemplate {
  id: 'leirit' | 'leiritLyhyt' | 'leiritOmat' | 'nauru' | 'tieto' | 'piirros' | 'pikkuvaki' | 'quick' | 'full' | 'classroom';
  plan: PlanItem[];
}

/** Valmiit kokoelmat. Kestot lasketaan funktiolla arvioMinuutit. */
export const PLAN_TEMPLATES: PlanTemplate[] = [
  // Leiri-ilta: kaikki leiripelit. Vauhdikkaat ja rauhalliset, omat jutut ja tiedolla ratkaistavat vuorottelevat.
  {
    id: 'leirit',
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'eniten', count: 3 },
      { mode: 'toherrys', count: 6 },
      { mode: 'tasovisa', count: 3 },
      { mode: 'lause', count: 4 },
      { mode: 'lahin', count: 4 },
      { mode: 'nayttele', count: 3 },
      { mode: 'suurennus', count: 3 },
      { mode: 'mittari', count: 6 },
      { mode: 'totta', count: 3 },
      { mode: 'sutkaus', count: 2 },
      { mode: 'kartta', count: 3 },
      { mode: 'huijari', count: 3 },
      { mode: 'paita', count: 1 },
      { mode: 'kummitus', count: 5 },
    ],
  },
  {
    id: 'leiritLyhyt',
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'mittari', count: 3 },
      { mode: 'totta', count: 3 },
      { mode: 'toherrys', count: 3 },
      { mode: 'kummitus', count: 4 },
    ],
  },
  // Vain pelejä, joissa pelaajat tuottavat sisällön
  {
    id: 'leiritOmat',
    plan: [
      { mode: 'eniten', count: 4 },
      { mode: 'lause', count: 4 },
      { mode: 'mittari', count: 6 },
      { mode: 'sutkaus', count: 2 },
      { mode: 'huijari', count: 3 },
      { mode: 'paita', count: 1 },
    ],
  },
  {
    id: 'nauru',
    plan: [
      { mode: 'mittari', count: 3 },
      { mode: 'sutkaus', count: 2 },
      { mode: 'huijari', count: 3 },
      { mode: 'eniten', count: 4 },
      { mode: 'nayttele', count: 3 },
      { mode: 'paita', count: 1 },
    ],
  },
  {
    id: 'tieto',
    plan: [
      { mode: 'lahin', count: 3 },
      { mode: 'tasovisa', count: 5 },
      { mode: 'kartta', count: 3 },
      { mode: 'suurennus', count: 3 },
      { mode: 'totta', count: 3 },
      { mode: 'kummitus', count: 5 },
    ],
  },
  {
    id: 'piirros',
    plan: [
      { mode: 'toherrys', count: 9 },
      { mode: 'paita', count: 1 },
    ],
  },
  // Pienimmätkin pärjäävät itse: kuvia, piirtämistä ja näyttelemistä, ei kirjoittamista (mittarin vihjeen voi sanoa ääneen)
  {
    id: 'pikkuvaki',
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'toherrys', count: 3 },
      { mode: 'suurennus', count: 3 },
      { mode: 'nayttele', count: 3 },
      { mode: 'mittari', count: 3 },
      { mode: 'eniten', count: 3 },
      { mode: 'kummitus', count: 4 },
    ],
  },
  {
    id: 'quick',
    plan: [
      { mode: 'classic', count: 6 },
      { mode: 'estimate', count: 5 },
      { mode: 'bluff', count: 3 },
      { mode: 'wager', count: 5 },
    ],
  },
  {
    id: 'full',
    plan: [
      { mode: 'classic', count: 6 },
      { mode: 'bluff', count: 3 },
      { mode: 'survivor', count: 8 },
      { mode: 'estimate', count: 5 },
      { mode: 'duel', count: 3 },
      { mode: 'wager', count: 5 },
    ],
  },
  {
    id: 'classroom',
    plan: [
      { mode: 'classic', count: 8 },
      { mode: 'estimate', count: 5 },
      { mode: 'survivor', count: 8 },
    ],
  },
];

export const DEFAULT_COUNTS: Record<PlanItem['mode'], number> = {
  classic: 6,
  wager: 5,
  bluff: 3,
  survivor: 8,
  estimate: 5,
  duel: 3,
  harakka: 2,
  tasovisa: 5,
  suurennus: 3,
  nayttele: 3,
  kummitus: 5,
  sutkaus: 2,
  paita: 1,
  kartta: 3,
  lahin: 3,
  huijari: 3,
  lause: 4,
  eniten: 4,
  mittari: 3,
  totta: 3,
  toherrys: 3,
};

/** Pelin kesto: [aloitus ja tilanne, minuuttia kohtaa kohti]. Arvioita, ei mittauksia. */
const KESTO: Record<ModeId, [number, number]> = {
  classic: [1, 0.6], wager: [1, 0.9], bluff: [1, 1.7], survivor: [1, 0.9], estimate: [1, 0.8], duel: [1, 1.7],
  harakka: [1, 2.5], tasovisa: [1, 2], suurennus: [1, 2], nayttele: [1, 3], kummitus: [2, 3], sutkaus: [1, 4], paita: [1, 12], kartta: [1, 2],
  lahin: [1, 2.5], huijari: [1, 3], lause: [1, 3], eniten: [1, 1.5], mittari: [1, 3.5], totta: [1, 2.5], toherrys: [1, 2],
};
export const arvioPeli = (x: PlanItem): number => Math.round(KESTO[x.mode][0] + KESTO[x.mode][1] * x.count);
export const arvioMinuutit = (plan: PlanItem[]): number => Math.round(plan.reduce((a, x) => a + KESTO[x.mode][0] + KESTO[x.mode][1] * x.count, 0) / 5) * 5;

/**
 * Lyhyt, normaali ja pitkä. Pelit, joissa yksi leiri on vuorollaan pääosassa, menevät kolmella jaollisina,
 * jotta jokainen leiri saa yhtä monta vuoroa. Lause loppuun kahdella: siinä vuorossa ovat vain aikuisleirit.
 */
export const PITUUDET: Record<ModeId, [number, number, number]> = {
  classic: [4, 6, 10], wager: [3, 5, 8], bluff: [2, 3, 5], survivor: [5, 8, 12], estimate: [3, 5, 8], duel: [2, 3, 5],
  harakka: [1, 2, 3], tasovisa: [3, 5, 8], suurennus: [2, 3, 5], nayttele: [3, 6, 9], kummitus: [4, 5, 8], sutkaus: [1, 2, 4], paita: [1, 2, 3], kartta: [2, 3, 5],
  lahin: [2, 3, 5], huijari: [2, 3, 5], lause: [2, 4, 6], eniten: [3, 4, 8], mittari: [3, 6, 9], totta: [3, 6, 9], toherrys: [3, 6, 9],
};

/** Rauhalliset (tieto) ja vauhdikkaat (luovat, yhteiset) pelit vuorottelevat arvotussa illassa. */
const TIETOPELIT: ModeId[] = ['tasovisa', 'kartta', 'lahin', 'suurennus', 'harakka', 'totta'];
const LUOVAT: ModeId[] = ['toherrys', 'lause', 'nayttele', 'sutkaus', 'huijari', 'mittari', 'paita', 'eniten'];

/** Arpoo annetun mittaisen illan. Kummitusmökki on aina viimeisenä, jos aikaa on vähintään 40 minuuttia. */
/** Arpoo annetun määrän eri leiripelejä normaalin pituisina. Kummitusmökki on viimeisenä, jos pelejä on vähintään neljä. */
export function arvoPelit(maara: number, seed: number): PlanItem[] {
  const rng = createRng({ rngState: seed | 0 });
  const n = Math.max(1, Math.min(maara, TIETOPELIT.length + LUOVAT.length + 1));
  const loppu: PlanItem[] = n >= 4 ? [{ mode: 'kummitus', count: DEFAULT_COUNTS.kummitus }] : [];
  const jonot = [rng.shuffle(LUOVAT), rng.shuffle(TIETOPELIT)];
  const plan: PlanItem[] = [];
  for (let k = rng.int(2); plan.length < n - loppu.length; k++) {
    const mode = (jonot[k % 2].length ? jonot[k % 2] : jonot[(k + 1) % 2]).shift()!;
    plan.push({ mode, count: DEFAULT_COUNTS[mode] });
  }
  return [...plan, ...loppu];
}

export function arvoIlta(minuutit: number, seed: number): PlanItem[] {
  const rng = createRng({ rngState: seed | 0 });
  const loppu: PlanItem[] = minuutit >= 40 ? [{ mode: 'kummitus', count: DEFAULT_COUNTS.kummitus }] : [];
  const jonot = [rng.shuffle(LUOVAT), rng.shuffle(TIETOPELIT)];
  const kesto = (p: PlanItem[]) => p.reduce((a, x) => a + KESTO[x.mode][0] + KESTO[x.mode][1] * x.count, 0);
  const plan: PlanItem[] = [];
  for (let k = rng.int(2); jonot[0].length + jonot[1].length > 0; k++) {
    const mode = (jonot[k % 2].length ? jonot[k % 2] : jonot[(k + 1) % 2]).shift()!;
    const x: PlanItem = { mode, count: DEFAULT_COUNTS[mode] };
    if (kesto([...plan, x, ...loppu]) <= minuutit + 2) plan.push(x);
  }
  // pitkä ilta: kasvatetaan pelejä, kunnes aika on käytetty
  for (const x of rng.shuffle(plan)) {
    const isompi = PITUUDET[x.mode].find((n) => n > x.count);
    if (isompi && kesto([...plan, ...loppu]) + KESTO[x.mode][1] * (isompi - x.count) <= minuutit + 2) x.count = isompi;
  }
  return [...plan, ...loppu];
}
