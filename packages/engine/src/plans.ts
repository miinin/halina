import type { PlanItem } from './types.ts';

export interface PlanTemplate {
  id: 'leirit' | 'leiritOmat' | 'leiritLyhyt' | 'quick' | 'full' | 'classroom';
  minutes: number;
  plan: PlanItem[];
}

/** Valmiit illan pohjat. Finaali on oletuksena Panos. */
export const PLAN_TEMPLATES: PlanTemplate[] = [
  // Leiri-ilta: kaikki leiripelit. Vauhdikkaat ja rauhalliset, omat jutut ja tiedolla ratkaistavat vuorottelevat.
  {
    id: 'leirit',
    minutes: 145,
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'eniten', count: 4 },
      { mode: 'lause', count: 3 },
      { mode: 'tasovisa', count: 4 },
      { mode: 'nayttele', count: 3 },
      { mode: 'sutaistu', count: 3 },
      { mode: 'lahin', count: 3 },
      { mode: 'sutkaus', count: 2 },
      { mode: 'suurennus', count: 3 },
      { mode: 'huijari', count: 3 },
      { mode: 'mittari', count: 3 },
      { mode: 'kartta', count: 3 },
      { mode: 'kuka', count: 2 },
      { mode: 'paita', count: 1 },
      { mode: 'kummitus', count: 5 },
    ],
  },
  // Vain pelejä, joissa pelaajat tuottavat sisällön
  {
    id: 'leiritOmat',
    minutes: 80,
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
    id: 'leiritLyhyt',
    minutes: 35,
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'lause', count: 3 },
      { mode: 'sutkaus', count: 1 },
      { mode: 'kummitus', count: 4 },
    ],
  },
  {
    id: 'quick',
    minutes: 20,
    plan: [
      { mode: 'classic', count: 6 },
      { mode: 'estimate', count: 5 },
      { mode: 'bluff', count: 3 },
      { mode: 'wager', count: 5 },
    ],
  },
  {
    id: 'full',
    minutes: 40,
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
    minutes: 15,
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
};
