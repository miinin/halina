import type { Level, Team } from '@halina/engine';

/** rooms/$code/joukkueet/$id: tiimin itse valitsema nimi. Taso on vain esimerkkileireillä: muuten sen ratkaisevat pelaajat. */
export interface JoukkueRow {
  nimi?: string;
  taso?: Level;
}
export type Joukkueet = Record<string, JoukkueRow>;

/** Pelipaidan värit. color on tiimin väri teksteissä ja palkeissa, joten se on vaalea myös tummalla paidalla. */
export interface Paitamalli {
  runko: string;
  /** kaulus ja hihansuut */
  reunus: string;
  hihat?: string;
  raidat?: string;
}
/** Tiimien paidat suurseurojen tyyliin. Nimen tiimi päättää itse. Jako käyttää niitä tässä järjestyksessä. */
export const VARIT: readonly { id: string; nimi: string; color: string; paita: Paitamalli }[] = [
  { id: 'punainen', nimi: 'Punaiset', color: '#ff6259', paita: { runko: '#d8202c', hihat: '#f7f4ee', reunus: '#f7f4ee' } },
  { id: 'sininen', nimi: 'Siniset', color: '#6f9bff', paita: { runko: '#173a8f', reunus: '#ffffff' } },
  { id: 'keltainen', nimi: 'Keltaiset', color: '#ffd23f', paita: { runko: '#fdd200', reunus: '#161616' } },
  { id: 'raidalliset', nimi: 'Raidalliset', color: '#ff9a86', paita: { runko: '#f7f5ef', raidat: '#d8202c', reunus: '#d8202c' } },
  { id: 'valkoinen', nimi: 'Valkoiset', color: '#ece8dc', paita: { runko: '#f7f5ef', reunus: '#c3a041' } },
  { id: 'vaaleansininen', nimi: 'Vaaleansiniset', color: '#86d3f4', paita: { runko: '#86c9ee', reunus: '#ffffff' } },
  { id: 'pinkki', nimi: 'Pinkit', color: '#ffacd0', paita: { runko: '#f6a5c6', reunus: '#1b1b1f' } },
  { id: 'sinimusta', nimi: 'Sinimustat', color: '#4d86e0', paita: { runko: '#185cbe', raidat: '#17191f', reunus: '#185cbe' } },
  { id: 'sinivalkoinen', nimi: 'Sinivalkoiset', color: '#c3e6fa', paita: { runko: '#f7f5ef', raidat: '#74b8e2', reunus: '#74b8e2' } },
  { id: 'blaugrana', nimi: 'Blaugranat', color: '#d8678f', paita: { runko: '#1d4a93', raidat: '#a3093f', reunus: '#edbb1a' } },
];
/** Näin moneen tiimiin peli jakaa enintään. Paitoja on enemmän, jotta jokainen saa mieleisensä. */
export const TIIMEJA_ENINTAAN = 5;

export const NIMI_MAX = 20;
export const onVari = (id: string | undefined): id is string => VARIT.some((v) => v.id === id);

/** Leiri sellaisena kuin peli sen näkee. */
export function joukkue(id: string, rivit: Joukkueet | null | undefined): Team {
  const v = VARIT.find((x) => x.id === id) ?? VARIT[0];
  const r = rivit?.[id];
  return { id: v.id, name: r?.nimi?.trim() || v.nimi, color: v.color, level: r?.taso ?? 'adults' };
}

type Leirilainen = { team?: string; lapsi?: boolean };

/** Leirit, joissa on pelaajia, värien järjestyksessä. Lasten leiri on se, jossa yli puolet laitteista on lapsilla. */
export function pelaavat(rivit: Joukkueet | null | undefined, pelaajat: Leirilainen[]): Team[] {
  return VARIT.flatMap((v) => {
    const omat = pelaajat.filter((p) => p.team === v.id);
    if (!omat.length) return [];
    const l = joukkue(v.id, rivit);
    if (omat.every((p) => p.lapsi === undefined)) return [l];
    return [{ ...l, level: omat.filter((p) => p.lapsi).length * 2 > omat.length ? ('kids' as const) : ('adults' as const) }];
  });
}

/** Sama tunnus ja siemen antavat aina saman luvun: jako ei vaihdu itsestään. */
function arpa(uid: string, siemen: number): number {
  let h = 2166136261 ^ siemen;
  for (const c of uid) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return (h ^ (h >>> 13)) >>> 0;
}

/**
 * Valmis jako: lapset omaan leiriinsä ja aikuiset niin moneen leiriin, että leirit ovat suunnilleen samankokoisia
 * eikä aikuisia jää turhaan yksin.
 * Jos lapsia tai aikuisia ei ole lainkaan, kaikki jaetaan tasan.
 * Määrän voi toivoa itse (0 = peli päättää) ja lapset voi jakaa omaan tiimiinsä sijasta tasan kaikkiin.
 */
export function jaaLeirit(pelaajat: Record<string, Leirilainen>, siemen: number, { maara = 0, lapsetOmaan = true }: { maara?: number; lapsetOmaan?: boolean } = {}): Record<string, string> {
  const uids = Object.keys(pelaajat).sort((a, b) => arpa(a, siemen) - arpa(b, siemen) || (a < b ? -1 : 1));
  if (uids.length < 2) return {};
  const lapset = uids.filter((u) => pelaajat[u].lapsi);
  const muut = uids.filter((u) => !pelaajat[u].lapsi);
  const ryhmat: { uids: string[]; leireja: number }[] = [];
  const toive = maara ? Math.max(2, Math.min(TIIMEJA_ENINTAAN, uids.length, maara)) : 0;
  if (!lapsetOmaan) {
    // lapset ensin vuorotellen joka tiimiin ja aikuiset jatkavat siitä, mihin lapset jäivät
    ryhmat.push({ uids: [...lapset, ...muut], leireja: toive || (uids.length === 3 || uids.length >= 6 ? 3 : 2) });
  } else if (lapset.length && muut.length && toive) {
    const omia = Math.max(1, Math.min(lapset.length, toive - 1, Math.max(toive - muut.length, Math.round((toive * lapset.length) / uids.length))));
    ryhmat.push({ uids: lapset, leireja: omia }, { uids: muut, leireja: toive - omia });
  } else if (lapset.length && muut.length) {
    const omia = lapset.length >= 6 ? 2 : 1;
    ryhmat.push({ uids: lapset, leireja: omia }, { uids: muut, leireja: Math.max(1, Math.min(3, Math.ceil(muut.length / 2), Math.round((muut.length * omia) / lapset.length))) });
  } else {
    const n = uids.length;
    ryhmat.push({ uids, leireja: toive || (n === 3 || n >= 6 ? 3 : 2) });
  }
  const out: Record<string, string> = {};
  let vari = 0;
  for (const r of ryhmat) {
    r.uids.forEach((u, i) => (out[u] = VARIT[vari + (i % r.leireja)].id));
    vari += r.leireja;
  }
  return out;
}

/** Myöhemmin tulleet valmiisiin leireihin: lapsi lasten leiriin ja aikuinen aikuisten, pienimpään sopivaan. */
export function sijoitaUudet(pelaajat: Record<string, Leirilainen>): Record<string, string> {
  const nyt = Object.fromEntries(Object.entries(pelaajat).map(([u, p]) => [u, { ...p }]));
  const out: Record<string, string> = {};
  for (const u of Object.keys(nyt).sort()) {
    if (onVari(nyt[u].team)) continue;
    const leirit = pelaavat(null, Object.values(nyt));
    const koko = (id: string) => Object.values(nyt).filter((p) => p.team === id).length;
    const samat = leirit.filter((l) => (l.level === 'kids') === !!nyt[u].lapsi);
    const vapaa = VARIT.find((v) => !koko(v.id));
    // yhdestä leiristä ei synny kisaa: seuraava tulija perustaa toisen
    const id = leirit.length < 2 && vapaa ? vapaa.id : [...(samat.length ? samat : leirit)].sort((a, b) => koko(a.id) - koko(b.id))[0].id;
    out[u] = id;
    nyt[u].team = id;
  }
  return out;
}

/** Kaikki värit nimineen: pelaajaa siirrettäessä. */
export const kaikkiLeirit = (rivit: Joukkueet | null | undefined): Team[] => VARIT.map((v) => joukkue(v.id, rivit));
