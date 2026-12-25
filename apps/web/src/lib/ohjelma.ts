import { DEFAULT_COUNTS, korjaaOhjelma, MODES, onLeiriton, sarjanPelit, type ModeId, type PlanItem } from '@halina/engine';

/** Verkon yli tullut ohjelma: vain tunnetut pelit ja järkevät määrät. Null, jos ohjelmaa ei voi lukea. */
export function luePlan(arvo: string | undefined): PlanItem[] | null {
  try {
    const v = JSON.parse(arvo ?? '') as unknown;
    if (!Array.isArray(v) || v.length > 24) return null;
    const p = korjaaOhjelma(v.filter((x) => typeof x?.mode === 'string' && Number.isInteger(x?.count)) as PlanItem[]);
    return p.map((x) => ({ mode: x.mode, count: Math.max(1, Math.min(12, x.count)) }));
  } catch {
    return null;
  }
}

export const EHDOTUKSIA = 3;
/**
 * Kolme peliä seuraavaksi: samaa sarjaa kuin äsken pelattu, ensin ne, joita ei ole tänään pelattu, ja sitten ne,
 * joista on eniten aikaa. pelatut on aikajärjestyksessä, viimeisin lopussa. Äsken pelattua ei ehdoteta.
 */
export function ehdota(pelatut: readonly ModeId[], pelaajia: number, siemen = 0): PlanItem[] {
  const viimeksi = pelatut[pelatut.length - 1];
  const sarja = sarjanPelit(viimeksi && !onLeiriton(viimeksi) ? 'kisat' : 'uudet');
  const alku = Math.abs(siemen) % sarja.length;
  // siemen vaihtaa aloituskohtaa, jotta samat kolme eivät ole aina ensimmäisinä
  return [...sarja.slice(alku), ...sarja.slice(0, alku)]
    .filter((m) => m !== viimeksi && MODES[m].minPlayers <= pelaajia)
    .sort((a, b) => pelatut.lastIndexOf(a) - pelatut.lastIndexOf(b))
    .slice(0, EHDOTUKSIA)
    .map((mode) => ({ mode, count: DEFAULT_COUNTS[mode] }));
}
