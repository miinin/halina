import { advance, type GameState } from '@halina/engine';
import { animaatiotOn } from './animaatiot.ts';
import { VARIT } from './joukkueet.ts';

/**
 * Palkintojenjaon aikataulu: osuudet koko kestosta. Televisio ja puhelimet laskevat vaiheen samasta kellosta, joten
 * kenenkään puhelin ei kerro sijoitusta ennen televisiota.
 */
const HETKET: Record<number, number[]> = { 3: [0.08, 0.3, 0.58], 2: [0.16, 0.58], 1: [0.4] };
/** rummutus alkaa hieman ennen voittajaa */
const JANNITYS = 0.17;

export interface Juhlavaihe {
  /** sijat, jotka on jo paljastettu */
  nakyvat: number[];
  jannitys: boolean;
}

/** sijat paljastusjärjestyksessä, esim. [3, 2, 1] */
export function juhlavaihe(sijat: readonly number[], kulunut: number, kesto: number): Juhlavaihe {
  const hetket = HETKET[sijat.length] ?? HETKET[1];
  const osuus = kesto > 0 ? kulunut / kesto : 1;
  const voitto = hetket[hetket.length - 1];
  return { nakyvat: sijat.filter((_, i) => osuus >= hetket[i]), jannitys: osuus >= voitto - JANNITYS && osuus < voitto };
}

/** Kun animaatiot ovat pois, palkintojenjako jää väliin ja tulokset näkyvät heti. */
export const ilmanJuhlaa = (g: GameState): GameState => (g.stage === 'palkinnot' && !animaatiotOn() ? advance(g) : g);

/** Kertojan lauseet. Tiimin itse keksimästä nimestä ja pelaajista ei ole äänitettä: nimi näkyy ruudulla. */
export const JUHLAPUHE = { alku: 'Palkintojenjako alkaa!', yksi: 'Meillä on voittaja!', monta: 'Voitto jaetaan!' };
const tiimiVoittaa = (nimi: string) => `${nimi} voittavat!`;
export const JUHLALAUSEET: readonly string[] = [...Object.values(JUHLAPUHE), ...VARIT.map((v) => tiimiVoittaa(v.nimi))];
export function voittajanLause(nimet: readonly string[]): string {
  if (nimet.length > 1) return JUHLAPUHE.monta;
  const lause = tiimiVoittaa(nimet[0] ?? '');
  return JUHLALAUSEET.includes(lause) ? lause : JUHLAPUHE.yksi;
}
