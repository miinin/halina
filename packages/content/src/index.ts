import type { QuestionPack } from '@halina/engine';
import { leiriPerus } from './packs/leiri.ts';

export { leiriPerus } from './packs/leiri.ts';

/**
 * Pelin sisältö. oman paketin tehtävät ovat mukana vain, kun paketti on päällä (teema 'omaPaketti'),
 * ja joulutehtävät vain jouluteeman kanssa.
 */
export const BUILTIN_PACKS: QuestionPack[] = [{ id: 'fi-perus', name: 'Mansikkaniemi', language: 'fi', leiri: leiriPerus }];
