import type { InputKind, Uid } from './types.ts';

/**
 * Bottipelaajan päätös. Jokainen peli antaa bottien vastaukset valmiina hostin avaimessa
 * (answerKey → { bots: { uid: vastaus } }). Käytössä yksin testaamisessa ja emulaattoriboteissa.
 * Muut parametrit ovat vanhan rajapinnan muotoa, eikä niitä enää tarvita.
 */
export function botAnswer(
  _input: InputKind,
  _view: Record<string, any>,
  uid: Uid,
  _score: number,
  answer: unknown,
  _accuracy?: number,
  _random?: () => number,
): unknown {
  const bots = (answer as { bots?: Record<Uid, unknown> } | null)?.bots;
  return bots ? (bots[uid] ?? null) : null;
}
