import { createRng } from './util.ts';
import type { ModeId, PlanItem } from './types.ts';

export interface PlanTemplate {
  id: 'leirit' | 'leiritLyhyt' | 'leiritOmat' | 'nauru' | 'tieto' | 'piirros' | 'pikkuvaki' | 'uudet' | 'joukkueet';
  plan: PlanItem[];
}

/** Valmiit kokoelmat. */
export const PLAN_TEMPLATES: PlanTemplate[] = [
  // Leiri-ilta: kaikki pelit. Vauhdikkaat ja rauhalliset, omat jutut ja tiedolla ratkaistavat vuorottelevat.
  {
    id: 'leirit',
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'eniten', count: 3 },
      { mode: 'samavihje', count: 3 },
      { mode: 'sanaton', count: 4 },
      { mode: 'tasovisa', count: 3 },
      { mode: 'vakooja', count: 1 },
      { mode: 'sutkaus', count: 2 },
      { mode: 'lahin', count: 4 },
      { mode: 'puhelin', count: 1 },
      { mode: 'mittari', count: 6 },
      { mode: 'potypuhe', count: 2 },
      { mode: 'aalto', count: 1 },
      { mode: 'suurennus', count: 3 },
      { mode: 'huijari', count: 3 },
      { mode: 'peitesanat', count: 1 },
      { mode: 'kartta', count: 3 },
      { mode: 'vaarataulu', count: 1 },
      { mode: 'pommi', count: 1 },
      { mode: 'kolme', count: 6 },
      { mode: 'paita', count: 1 },
      { mode: 'ihmissusi', count: 1 },
      { mode: 'kummitus', count: 5 },
    ],
  },
  {
    id: 'leiritLyhyt',
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'mittari', count: 3 },
      { mode: 'sanaton', count: 2 },
      { mode: 'kummitus', count: 4 },
    ],
  },
  // Vain pelejä, joissa pelaajat tuottavat sisällön
  {
    id: 'leiritOmat',
    plan: [
      { mode: 'eniten', count: 4 },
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
      { mode: 'sanaton', count: 2 },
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
      { mode: 'kummitus', count: 5 },
    ],
  },
  {
    id: 'piirros',
    plan: [
      { mode: 'puhelin', count: 1 },
      { mode: 'sanaton', count: 4 },
      { mode: 'vaarataulu', count: 1 },
      { mode: 'paita', count: 1 },
    ],
  },
  // Selvät joukkue- ja yhteispelit
  {
    id: 'joukkueet',
    plan: [
      { mode: 'aalto', count: 2 },
      { mode: 'peitesanat', count: 1 },
      { mode: 'samavihje', count: 3 },
      { mode: 'pommi', count: 2 },
      { mode: 'kolme', count: 9 },
    ],
  },
  // Joulukuun 2026 uutuudet
  {
    id: 'uudet',
    plan: [
      { mode: 'aalto', count: 1 },
      { mode: 'vakooja', count: 2 },
      { mode: 'puhelin', count: 1 },
      { mode: 'samavihje', count: 3 },
      { mode: 'potypuhe', count: 3 },
      { mode: 'peitesanat', count: 1 },
      { mode: 'vaarataulu', count: 1 },
      { mode: 'pommi', count: 1 },
      { mode: 'kolme', count: 6 },
      { mode: 'ihmissusi', count: 1 },
    ],
  },
  // Pienimmätkin pärjäävät itse: kuvia, piirtämistä ja näyttelemistä, ei kirjoittamista (mittarin vihjeen voi sanoa ääneen)
  {
    id: 'pikkuvaki',
    plan: [
      { mode: 'harakka', count: 2 },
      { mode: 'sanaton', count: 4 },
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
  sanaton: 4,
  kummitus: 5,
  sutkaus: 2,
  paita: 1,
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
  vaarataulu: 1,
  ihmissusi: 1,
  pommi: 3,
  aalto: 2,
  kolme: 9,
};

/**
 * Lyhyt, normaali ja pitkä. Pelit, joissa yksi leiri on vuorollaan pääosassa, menevät kolmella jaollisina,
 * jotta jokainen leiri saa yhtä monta vuoroa. Sanattomassa yksi kierros on jo jokaisen leirin vuoro.
 */
export const PITUUDET: Record<ModeId, [number, number, number]> = {
  harakka: [1, 2, 3], tasovisa: [3, 5, 8], suurennus: [2, 3, 5], sanaton: [2, 4, 6], kummitus: [4, 5, 8], sutkaus: [1, 2, 4], paita: [1, 2, 3], kartta: [2, 3, 5],
  lahin: [2, 3, 5], huijari: [2, 3, 5], eniten: [3, 4, 8], mittari: [3, 6, 9],
  vakooja: [1, 3, 6], potypuhe: [2, 3, 5], puhelin: [1, 2, 3], peitesanat: [1, 2, 3], samavihje: [3, 6, 9], vaarataulu: [1, 2, 3], ihmissusi: [1, 2, 3], pommi: [1, 3, 6],
  // Kolmessa kierroksessa luku on sanojen määrä: samat sanat pelataan aina kolmesti
  aalto: [1, 2, 4], kolme: [6, 9, 12],
};

/** Ihmissusi ei ole mukana arvonnassa, koska se tarvitsee vähintään kuusi laitetta. */
/** Rauhalliset (tieto) ja vauhdikkaat (luovat, yhteiset) pelit vuorottelevat arvotussa illassa. */
const TIETOPELIT: ModeId[] = ['tasovisa', 'kartta', 'lahin', 'suurennus', 'harakka', 'potypuhe', 'samavihje', 'peitesanat'];
const LUOVAT: ModeId[] = ['sanaton', 'sutkaus', 'huijari', 'mittari', 'paita', 'eniten', 'vakooja', 'puhelin', 'vaarataulu', 'pommi', 'aalto', 'kolme'];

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
