import { createRng } from './util.ts';
import type { Sarja } from './game.ts';
import type { ModeId, PlanItem } from './types.ts';

export interface PlanTemplate {
  id: 'uudet' | 'huijarit' | 'yhdessa' | 'leirit' | 'leiritLyhyt' | 'nauru' | 'tieto' | 'pikkuvaki';
  sarja: Sarja;
  plan: PlanItem[];
}

/** Valmiit kokoelmat. */
export const PLAN_TEMPLATES: PlanTemplate[] = [
  // Uudet pelit: omat pisteet tai yhteinen tulos, ei leirien kisaa
  {
    id: 'uudet',
    sarja: 'uudet',
    plan: [
      { mode: 'saanto', count: 2 },
      { mode: 'aalto', count: 2 },
      { mode: 'vakooja', count: 2 },
      { mode: 'puhelin', count: 1 },
      { mode: 'samavihje', count: 3 },
      { mode: 'potypuhe', count: 3 },
      { mode: 'peitesanat', count: 1 },
      { mode: 'pommi', count: 1 },
      { mode: 'kolme', count: 6 },
      { mode: 'ihmissusi', count: 1 },
    ],
  },
  {
    id: 'huijarit',
    sarja: 'uudet',
    plan: [
      { mode: 'potypuhe', count: 3 },
      { mode: 'vakooja', count: 3 },
      { mode: 'ihmissusi', count: 1 },
    ],
  },
  {
    id: 'yhdessa',
    sarja: 'uudet',
    plan: [
      { mode: 'saanto', count: 3 },
      { mode: 'samavihje', count: 6 },
      { mode: 'pommi', count: 3 },
      { mode: 'kolme', count: 9 },
    ],
  },
  // Leiri-ilta: kaikki leirien kisat. Vauhdikkaat ja rauhalliset, omat jutut ja tiedolla ratkaistavat vuorottelevat.
  {
    id: 'leirit',
    sarja: 'kisat',
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'eniten', count: 3 },
      { mode: 'tasovisa', count: 3 },
      { mode: 'sutkaus', count: 2 },
      { mode: 'lahin', count: 4 },
      { mode: 'mittari', count: 6 },
      { mode: 'suurennus', count: 3 },
      { mode: 'huijari', count: 3 },
      { mode: 'kartta', count: 3 },
      { mode: 'kummitus', count: 5 },
    ],
  },
  {
    id: 'leiritLyhyt',
    sarja: 'kisat',
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'mittari', count: 3 },
      { mode: 'eniten', count: 3 },
      { mode: 'kummitus', count: 4 },
    ],
  },
  // Vain pelejä, joissa pelaajat tuottavat sisällön
  {
    id: 'nauru',
    sarja: 'kisat',
    plan: [
      { mode: 'mittari', count: 3 },
      { mode: 'sutkaus', count: 2 },
      { mode: 'huijari', count: 3 },
      { mode: 'eniten', count: 4 },
    ],
  },
  {
    id: 'tieto',
    sarja: 'kisat',
    plan: [
      { mode: 'lahin', count: 3 },
      { mode: 'tasovisa', count: 5 },
      { mode: 'kartta', count: 3 },
      { mode: 'suurennus', count: 3 },
      { mode: 'kummitus', count: 5 },
    ],
  },
  // Pienimmätkin pärjäävät itse: kuvia, muistamista ja äänestämistä, ei kirjoittamista (mittarin vihjeen voi sanoa ääneen)
  {
    id: 'pikkuvaki',
    sarja: 'kisat',
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'suurennus', count: 3 },
      { mode: 'mittari', count: 3 },
      { mode: 'eniten', count: 3 },
      { mode: 'kummitus', count: 4 },
    ],
  },
];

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
};

/**
 * Lyhyt, normaali ja pitkä. Pelit, joissa yksi leiri on vuorollaan pääosassa, menevät kolmella jaollisina,
 * jotta jokainen leiri saa yhtä monta vuoroa.
 */
export const PITUUDET: Record<ModeId, [number, number, number]> = {
  harakka: [1, 2, 3], tasovisa: [3, 5, 8], suurennus: [2, 3, 5], kummitus: [4, 5, 8], sutkaus: [1, 2, 4], kartta: [2, 3, 5],
  lahin: [2, 3, 5], huijari: [2, 3, 5], eniten: [3, 4, 8], mittari: [3, 6, 9],
  vakooja: [1, 3, 6], potypuhe: [2, 3, 5], puhelin: [1, 2, 3], peitesanat: [1, 2, 3], samavihje: [3, 6, 9], ihmissusi: [1, 2, 3], pommi: [1, 3, 6],
  // Kolmessa kierroksessa luku on sanojen määrä: samat sanat pelataan aina kolmesti
  // Samalla aallolla vähintään kaksi kierrosta: ensimmäisellä tauolla ollut pääsee varmasti pelaamaan
  aalto: [2, 3, 5], kolme: [6, 9, 12], saanto: [2, 3, 6],
};

/** Arvonnassa ovat leirien kisat: niistä kertyy yhteinen tilanne koko illalle. */
/** Rauhalliset (tieto) ja vauhdikkaat (luovat) pelit vuorottelevat arvotussa illassa. */
const TIETOPELIT: ModeId[] = ['tasovisa', 'kartta', 'lahin', 'suurennus', 'harakka'];
const LUOVAT: ModeId[] = ['sutkaus', 'huijari', 'mittari', 'eniten'];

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
