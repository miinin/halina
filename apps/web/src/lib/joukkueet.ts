import type { Level, Team } from '@halina/engine';

/** rooms/$code/joukkueet/$id: joukkueen itse valitsema nimi ja taso. Jäsenet muokkaavat omaansa. */
export interface JoukkueRow {
  nimi?: string;
  taso?: Level;
}
export type Joukkueet = Record<string, JoukkueRow>;

/** Leirit valitaan värin mukaan. Nimen ja tason leiri päättää itse. */
export const VARIT = [
  { id: 'keltainen', nimi: 'Keltaiset', color: '#ffb931' },
  { id: 'pinkki', nimi: 'Pinkit', color: '#ff7f95' },
  { id: 'turkoosi', nimi: 'Turkoosit', color: '#58cbe0' },
  { id: 'vihrea', nimi: 'Vihreät', color: '#8bd36b' },
  { id: 'sininen', nimi: 'Siniset', color: '#5a9cf0' },
] as const;

export const NIMI_MAX = 20;
export const onVari = (id: string | undefined): id is string => VARIT.some((v) => v.id === id);

/** Leiri sellaisena kuin peli sen näkee. Tasoa valitsematon leiri lasketaan aikuisiksi. */
export function joukkue(id: string, rivit: Joukkueet | null | undefined): Team {
  const v = VARIT.find((x) => x.id === id) ?? VARIT[0];
  const r = rivit?.[id];
  return { id: v.id, name: r?.nimi?.trim() || v.nimi, color: v.color, level: r?.taso ?? 'adults' };
}

/** Leirit, joissa on pelaajia, värien järjestyksessä. */
export function pelaavat(rivit: Joukkueet | null | undefined, pelaajat: { team?: string }[]): Team[] {
  const kaytossa = new Set(pelaajat.map((p) => p.team));
  return VARIT.filter((v) => kaytossa.has(v.id)).map((v) => joukkue(v.id, rivit));
}

/** Leirit, joilla on pelaajia mutta ei vielä valittua tasoa (lapset vai aikuiset). */
export function tasotta(rivit: Joukkueet | null | undefined, pelaajat: { team?: string }[]): Team[] {
  return pelaavat(rivit, pelaajat).filter((t) => !rivit?.[t.id]?.taso);
}

/** Kaikki värit nimineen: liittyessä ja leiriä vaihtaessa. */
export const kaikkiLeirit = (rivit: Joukkueet | null | undefined): Team[] => VARIT.map((v) => joukkue(v.id, rivit));
