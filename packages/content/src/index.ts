import type { QuestionPack } from '@halina/engine';
import fiPerus from './packs/fi-perus.json';
import { leiriPerus } from './packs/leiri.ts';

export * from './schema.ts';
export { leiriPerus } from './packs/leiri.ts';

/** Leiripelien sisältö kulkee jokaisen paketin mukana (tuodussa paketissa ei tarvitse olla omaa). */
export const BUILTIN_PACKS: QuestionPack[] = [{ ...(fiPerus as QuestionPack), leiri: leiriPerus }];
