import type { QuestionPack } from '@halina/engine';

let lataus: Promise<QuestionPack> | null = null;
/** Tehtävät ladataan erikseen: aula näkyy heti, ja tehtäviä tarvitaan vasta, kun peli alkaa. */
export function sisalto(): Promise<QuestionPack> {
  lataus ??= import('@halina/content').then((m) => m.BUILTIN_PACKS[0]);
  // epäonnistunutta latausta yritetään seuraavalla kerralla uudelleen
  lataus.catch(() => void (lataus = null));
  return lataus;
}
