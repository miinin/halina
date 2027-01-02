import type { GameStats, Player, RoundContext, Uid } from './types.ts';

/**
 * Illan muistot: pieniä kunniamainintoja lopputuloksiin. Pelit kirjaavat onnistumisia `teko`-funktiolla ja lopussa
 * jokaisesta teosta palkitaan se, joka onnistui useimmin. Kaikki muistot ovat myönteisiä: huonoimmasta ei kerrota.
 */

/** Teko ja pienin määrä, josta muiston voi saada. Järjestys ratkaisee, mitkä näytetään ensin. */
export const MUISTOT = {
  satuilija: 3,
  vitsiniekka: 3,
  pokerinaama: 1,
  salapoliisi: 2,
  taiteilija: 2,
  sanaseppo: 2,
  ajatustenlukija: 1,
  purkumestari: 2,
  selviytyja: 2,
  ruumiinryosto: 1,
  myrkyttaja: 1,
  selittaja: 4,
  vihjemestari: 3,
  omaperainen: 2,
  karttamestari: 2,
  nappituntuma: 2,
  haukansilma: 2,
  salamasilma: 2,
  tietopankki: 3,
  saunavaisto: 2,
  porukanaani: 3,
  porukantuntija: 3,
  huijausvainu: 2,
  taikuri: 2,
  karkulainen: 1,
  vainukoira: 2,
  hiirenvahti: 3,
  nayttelija: 2,
  salakuuntelija: 1,
  mielenlukija: 2,
} as const;
export type MuistoId = keyof typeof MUISTOT;

export interface Muisto {
  id: MuistoId;
  uids: Uid[];
  n: number;
  /** palkittu vastaus, esim. eniten ääniä kerännyt vitsi */
  teksti?: string;
}

/** Kirjaa onnistumisen. `teksti` jää talteen, jos se on tekijän paras tähän asti. */
export function teko(ctx: Pick<RoundContext, 'stats'>, id: MuistoId, uid: Uid, n = 1, teksti?: string) {
  if (n <= 0) return;
  const t = ((ctx.stats.teot ??= {})[id] ??= {});
  t[uid] = (t[uid] ?? 0) + n;
  if (!teksti) return;
  const s = ((ctx.stats.sanat ??= {})[id] ??= {});
  if (n > (s[uid]?.n ?? 0)) s[uid] = { n, teksti };
}

/** Lopputuloksissa näytettävät muistot: enintään `max` ja sama pelaaja saa toisen vasta, kun muille ei riitä. */
export function muistot(stats: GameStats, players: Record<Uid, Player>, max = 4): Muisto[] {
  const kaikki = (Object.keys(MUISTOT) as MuistoId[]).flatMap((id): Muisto[] => {
    const rivit = Object.entries(stats.teot?.[id] ?? {}).filter(([u]) => players[u]);
    const n = Math.max(0, ...rivit.map(([, x]) => x));
    const uids = rivit.filter(([, x]) => x === n).map(([u]) => u);
    // jos moni on yhtä hyvä, kukaan ei erotu; ajatustenlukijoita on aina kaksi
    if (n < MUISTOT[id] || uids.length > 2) return [];
    const teksti = uids.length === 1 ? stats.sanat?.[id]?.[uids[0]]?.teksti : undefined;
    return [{ id, uids, n, ...(teksti ? { teksti } : {}) }];
  });
  const saaneet = new Set<Uid>();
  const ensin = kaikki.filter((m) => {
    if (m.uids.some((u) => saaneet.has(u))) return false;
    m.uids.forEach((u) => saaneet.add(u));
    return true;
  });
  return [...ensin, ...kaikki.filter((m) => !ensin.includes(m))].slice(0, max);
}
