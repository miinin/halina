import type { QuestionPack } from '@halina/engine';
import fiPerus from './packs/fi-perus.json';
import { leiriPerus } from './packs/leiri.ts';
import * as omaPaketti from './packs/oma.ts';

export * from './schema.ts';
export { leiriPerus } from './packs/leiri.ts';

const perus = fiPerus as QuestionPack;

/**
 * Leiripelien sisältö kulkee jokaisen paketin mukana (tuodussa paketissa ei tarvitse olla omaa).
 * oman paketin kysymykset ovat mukana vain, kun paketti on päällä (teema 'omaPaketti').
 */
export const BUILTIN_PACKS: QuestionPack[] = [
  {
    ...perus,
    classic: [...perus.classic, ...omaPaketti.CLASSIC],
    estimate: [...perus.estimate, ...omaPaketti.ESTIMATE],
    bluff: [...perus.bluff, ...omaPaketti.BLUFF],
    leiri: leiriPerus,
  },
];
