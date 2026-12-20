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
      { mode: 'toherrys', count: 3 },
      { mode: 'tasovisa', count: 3 },
      { mode: 'lause', count: 3 },
      { mode: 'yliali', count: 4 },
      { mode: 'nayttele', count: 3 },
      { mode: 'keskitie', count: 3 },
      { mode: 'suurennus', count: 3 },
      { mode: 'sutkaus', count: 2 },
      { mode: 'totta', count: 3 },
      { mode: 'sutaistu', count: 3 },
      { mode: 'kartta', count: 3 },
      { mode: 'huijari', count: 3 },
      { mode: 'lahin', count: 2 },
      { mode: 'mittari', count: 3 },
      { mode: 'kuka', count: 1 },
      { mode: 'paita', count: 1 },
      { mode: 'kummitus', count: 5 },
    ],
  },
  {
    id: 'leiritLyhyt',
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'totta', count: 3 },
      { mode: 'sutkaus', count: 1 },
      { mode: 'toherrys', count: 3 },
      { mode: 'kummitus', count: 4 },
    ],
  },
  // Vain pelejä, joissa pelaajat tuottavat sisällön
  {
    id: 'leiritOmat',
    plan: [
      { mode: 'eniten', count: 4 },
      { mode: 'lause', count: 3 },
      { mode: 'sutaistu', count: 3 },
      { mode: 'sutkaus', count: 2 },
      { mode: 'mittari', count: 3 },
      { mode: 'huijari', count: 3 },
      { mode: 'kuka', count: 2 },
      { mode: 'paita', count: 1 },
    ],
  },
  {
    id: 'nauru',
    plan: [
      { mode: 'keskitie', count: 4 },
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
      { mode: 'yliali', count: 5 },
      { mode: 'tasovisa', count: 5 },
      { mode: 'kartta', count: 3 },
      { mode: 'totta', count: 3 },
      { mode: 'lahin', count: 3 },
      { mode: 'kummitus', count: 5 },
    ],
  },
  {
    id: 'piirros',
    plan: [
      { mode: 'toherrys', count: 6 },
      { mode: 'sutaistu', count: 3 },
      { mode: 'paita', count: 1 },
    ],
  },
  // Pienimmätkin pärjäävät itse: kuvia, piirtämistä ja näyttelemistä, ei kirjoittamista
  {
    id: 'pikkuvaki',
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'toherrys', count: 3 },
      { mode: 'suurennus', count: 3 },
      { mode: 'nayttele', count: 3 },
      { mode: 'keskitie', count: 3 },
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
  sutaistu: 3,
  nayttele: 3,
  kummitus: 5,
  sutkaus: 2,
  paita: 1,
  kartta: 3,
  lahin: 3,
  huijari: 3,
  lause: 3,
  kuka: 2,
  eniten: 4,
  mittari: 3,
  yliali: 5,
  totta: 3,
  toherrys: 3,
  keskitie: 4,
};

/** Pelin kesto: [aloitus ja tilanne, minuuttia kohtaa kohti]. Arvioita, ei mittauksia. */
const KESTO: Record<ModeId, [number, number]> = {
  classic: [1, 0.6], wager: [1, 0.9], bluff: [1, 1.7], survivor: [1, 0.9], estimate: [1, 0.8], duel: [1, 1.7],
  harakka: [1, 2.5], tasovisa: [1, 2], suurennus: [1, 2], sutaistu: [2, 4], nayttele: [1, 3], kummitus: [2, 2.5], sutkaus: [1, 4], paita: [1, 12], kartta: [1, 2],
  lahin: [1, 2.5], huijari: [1, 3], lause: [1, 3.3], kuka: [1, 5], eniten: [1, 1.5], mittari: [1, 3], yliali: [1, 1], totta: [1, 2.5], toherrys: [1, 2], keskitie: [1, 1.3],
};
export const arvioPeli = (x: PlanItem): number => Math.round(KESTO[x.mode][0] + KESTO[x.mode][1] * x.count);
export const arvioMinuutit = (plan: PlanItem[]): number => Math.round(plan.reduce((a, x) => a + KESTO[x.mode][0] + KESTO[x.mode][1] * x.count, 0) / 5) * 5;

/**
 * Lyhyt, normaali ja pitkä. Pelit, joissa yksi leiri on vuorollaan pääosassa, menevät kolmella jaollisina,
 * jotta jokainen leiri saa yhtä monta vuoroa.
 */
export const PITUUDET: Record<ModeId, [number, number, number]> = {
  classic: [4, 6, 10], wager: [3, 5, 8], bluff: [2, 3, 5], survivor: [5, 8, 12], estimate: [3, 5, 8], duel: [2, 3, 5],
  harakka: [1, 2, 3], tasovisa: [3, 5, 8], suurennus: [2, 3, 5], sutaistu: [3, 6, 9], nayttele: [3, 6, 9], kummitus: [4, 5, 8], sutkaus: [1, 2, 4], paita: [1, 2, 3], kartta: [2, 3, 5],
  lahin: [2, 3, 5], huijari: [2, 3, 5], lause: [3, 6, 9], kuka: [1, 2, 3], eniten: [3, 4, 8], mittari: [3, 6, 9], yliali: [3, 5, 8], totta: [3, 6, 9], toherrys: [3, 6, 9], keskitie: [3, 4, 8],
};

/** Rauhalliset (tieto) ja vauhdikkaat (luovat, yhteiset) pelit vuorottelevat arvotussa illassa. */
const TIETOPELIT: ModeId[] = ['tasovisa', 'yliali', 'kartta', 'lahin', 'suurennus', 'harakka', 'totta'];
const LUOVAT: ModeId[] = ['toherrys', 'lause', 'nayttele', 'keskitie', 'sutkaus', 'sutaistu', 'huijari', 'mittari', 'kuka', 'paita', 'eniten'];

/** Arpoo annetun mittaisen illan. Kummitusmökki on aina viimeisenä, jos aikaa on vähintään 40 minuuttia. */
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
