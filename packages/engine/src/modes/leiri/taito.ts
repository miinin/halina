import type { Ika, RoundContext, TaitoLaji, Uid } from '../../types.ts';
import { lapsena } from './yhteiset.ts';

/**
 * Mukautuva vaikeus. Kun tehtävät menevät toistuvasti oikein, seuraava on hieman vaikeampi ja päinvastoin. Taso on
 * yhteinen kaikille saman ikäryhmän pelaajille, joten se ei suosi mitään tiimiä. Peli ei kerro siitä: hyvin pelannut
 * ei saa rangaistukselta tuntuvaa ilmoitusta eikä huonosti pelannut säälipistettä.
 *
 * Mitataan vain sitä, missä vaikeuden voi oikeasti mitata: visakysymykset (`tieto`) sekä Kummitusmökin kokeet ja
 * Harakan pöytä (`muisti`). Taso siirtyy illan seuraavaan peliin ja unohtuu, kun ilta loppuu.
 */
export const TASO_ENINTAAN = 2;
/** Tason vaihtoon tarvitaan vähintään kaksi samaan suuntaan osoittavaa tehtävää. */
const TARPEEKSI = 2;
const HELPPOA = 0.75;
/** Neljästä vaihtoehdosta arvaamalla osuu 0,25 ja kolmesta 0,33. */
const VAIKEAA = 0.35;

export const taitotaso = (ctx: Pick<RoundContext, 'stats'>, laji: TaitoLaji, ika: Ika): number => ctx.stats.taidot?.[`${laji}-${ika}`]?.taso ?? 0;
export const taitotasot = (ctx: Pick<RoundContext, 'stats'>, laji: TaitoLaji): Record<Ika, number> => ({ kids: taitotaso(ctx, laji, 'kids'), adults: taitotaso(ctx, laji, 'adults') });

/** Kirjaa tehtävän tuloksen. `uids` = vastanneet: nukkuva puhelin ei tee pelistä helpompaa. */
export function mittaa(ctx: RoundContext, laji: TaitoLaji, uids: Uid[], onnistui: (u: Uid) => boolean) {
  for (const ika of ['kids', 'adults'] as const) {
    const omat = uids.filter((u) => ctx.players[u] && lapsena(ctx, u) === (ika === 'kids'));
    if (!omat.length) continue;
    const t = ((ctx.stats.taidot ??= {})[`${laji}-${ika}`] ??= { taso: 0, viime: [] });
    t.viime = [...t.viime, omat.filter(onnistui).length / omat.length].slice(-3);
    if (t.viime.length < TARPEEKSI) continue;
    const ka = t.viime.reduce((a, b) => a + b, 0) / t.viime.length;
    const suunta = ka >= HELPPOA ? 1 : ka <= VAIKEAA ? -1 : 0;
    if (!suunta) continue;
    t.taso = Math.max(-TASO_ENINTAAN, Math.min(TASO_ENINTAAN, t.taso + suunta));
    t.viime = [];
  }
}
