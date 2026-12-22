import type { QuestionPack } from '@halina/engine';
import fiPerus from './packs/fi-perus.json';
import { leiriPerus } from './packs/leiri.ts';
import * as miinin from './packs/miinin.ts';

export * from './schema.ts';
export { leiriPerus } from './packs/leiri.ts';

const perus = fiPerus as QuestionPack;

/**
 * Leiripelien sisältö kulkee jokaisen paketin mukana (tuodussa paketissa ei tarvitse olla omaa).
 * Miinin-paketin kysymykset ovat mukana vain, kun paketti on päällä (teema 'miinin').
 */
export const BUILTIN_PACKS: QuestionPack[] = [
  {
    ...perus,
    classic: [...perus.classic, ...miinin.CLASSIC],
    estimate: [...perus.estimate, ...miinin.ESTIMATE],
    bluff: [...perus.bluff, ...miinin.BLUFF],
    leiri: leiriPerus,
  },
];
