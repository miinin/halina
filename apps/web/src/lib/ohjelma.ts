import { aikuistenKarki, DEFAULT_COUNTS, KATEGORIAN_PELIT, KATEGORIAT, korjaaOhjelma, onK18, onValikossa, onYhteispeli, pelaajiaVahintaan, rajaaKierrokset, vakiomitat, type Kategoria, type ModeId, type PlanItem, type Tapa } from '@halina/engine';
import type { Valikko } from './shared.ts';

/** Verkon yli tullut ohjelma: vain tunnetut pelit ja järkevät määrät. Null, jos ohjelmaa ei voi lukea. */
export function luePlan(arvo: string | undefined): PlanItem[] | null {
  try {
    return siistiPlan(JSON.parse(arvo ?? ''));
  } catch {
    return null;
  }
}
function siistiPlan(v: unknown): PlanItem[] | null {
  if (!Array.isArray(v) || v.length > 24) return null;
  const p = korjaaOhjelma(v.filter((x) => typeof x?.mode === 'string' && Number.isInteger(x?.count)) as PlanItem[]);
  return vakiomitat(p.map((x) => ({ mode: x.mode, count: rajaaKierrokset(x.count) })));
}

/** Aulassa valittu ohjelma: pelit, tapa ja välilehti, jolta valinta tehtiin. */
export interface Valinta {
  plan: PlanItem[];
  tapa: Tapa;
  kategoria: Valikko;
}
export const ALKUVALINTA: Valinta = { plan: [], tapa: 'tiimi', kategoria: 'kaikki' };
const onTapa = (x: unknown): x is Tapa => x === 'tiimi' || x === 'yksin';
const onValikko = (x: unknown): x is Valikko => x === 'kokoelma' || x === 'kaikki' || (KATEGORIAT as unknown[]).includes(x);

/** Vetäjän puhelimesta tullut valinta. Null, jos sitä ei voi lukea. */
export function lueValinta(arvo: string | undefined): Valinta | null {
  try {
    const v = JSON.parse(arvo ?? '') as Record<string, unknown>;
    const plan = siistiPlan(v?.plan);
    return plan && { plan, tapa: onTapa(v.tapa) ? v.tapa : 'tiimi', kategoria: onValikko(v.kategoria) ? v.kategoria : 'kaikki' };
  } catch {
    return null;
  }
}

/** Tapa, jolla välilehden pelit pelataan, kun siltä valitaan peli. */
export const kategorianTapa = (k: Valikko, nyt: Tapa): Tapa => (k === 'tiimi' ? 'tiimi' : k === 'yksin' ? 'yksin' : nyt);

export const EHDOTUKSIA = 3;
/**
 * Kolme peliä seuraavaksi: samasta luokasta kuin äsken pelattu, ensin ne, joita ei ole tänään pelattu ja sitten ne,
 * joista on eniten aikaa. pelatut on aikajärjestyksessä, viimeisin lopussa. Äsken pelattua ei ehdoteta.
 */
export function ehdota(pelatut: readonly ModeId[], pelaajia: number, siemen = 0, kategoria: Kategoria = 'tiimi', tapa: Tapa = 'tiimi', /** lapset ovat nukkumassa: aikuisten pelit ensin */ karkeen = false, /** K-18-peliä ei ehdoteta */ lapsia = false): PlanItem[] {
  const viimeksi = pelatut[pelatut.length - 1];
  const jarjesta = (k: Kategoria): ModeId[] => {
    const pelit = KATEGORIAN_PELIT[k];
    const alku = Math.abs(siemen) % pelit.length;
    // siemen vaihtaa aloituskohtaa, jotta samat kolme eivät ole aina ensimmäisinä
    return [...pelit.slice(alku), ...pelit.slice(0, alku)]
      .filter((m) => onValikossa(m) && m !== viimeksi && !(lapsia && onK18(m)) && pelaajiaVahintaan(m, kategorianTapa(k, tapa)) <= pelaajia)
      .sort((a, b) => pelatut.lastIndexOf(a) - pelatut.lastIndexOf(b));
  };
  // yhteistyöpelejä on vähän: jos ne loppuvat kesken, täydennetään yksinpeleillä
  const loydetyt = [...new Set([...jarjesta(kategoria), ...(kategoria === 'yhteistyo' ? jarjesta('yksin') : [])])];
  const pelit = karkeen ? [...aikuistenKarki(loydetyt.filter((m) => !pelatut.includes(m))), ...loydetyt.filter((m) => pelatut.includes(m))] : loydetyt;
  return pelit.slice(0, EHDOTUKSIA).map((mode) => ({ mode, count: DEFAULT_COUNTS[mode] }));
}

/** Luokka, josta seuraavaa peliä ehdotetaan: valinnan välilehti, tai Kaikki-sivun ja kokoelman jälkeen se, mitä viimeksi pelattiin. */
export const ehdotusLuokka = (valikko: Valikko, viimeksi: ModeId | undefined, tapa: Tapa): Kategoria =>
  valikko !== 'kokoelma' && valikko !== 'kaikki' ? valikko : viimeksi && onYhteispeli(viimeksi) ? 'yhteistyo' : tapa;
