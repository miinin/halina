import { aikuistenKarki, DEFAULT_COUNTS, KATEGORIAN_PELIT, KATEGORIAT, korjaaOhjelma, LEIRIPELIT, onK18, onValikossa, pelaajiaVahintaan, pelinTyyppi, rajaaKierrokset, tarvitseeLeirit, vaatiiTiimit, vakiomitat, type Kategoria, type LeiriModeId, type ModeId, type PlanItem, type Tapa } from '@halina/engine';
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

/** Aulassa valittu peli (tai ei mitään), tapa ja välilehti, jolta valinta tehtiin. */
export interface Valinta {
  plan: PlanItem[];
  tapa: Tapa;
  kategoria: Valikko;
}
export const ALKUVALINTA: Valinta = { plan: [], tapa: 'tiimi', kategoria: 'kaikki' };
const onTapa = (x: unknown): x is Tapa => x === 'tiimi' || x === 'yksin';
/** Vanhan version luokka ei kelpaa: silloin näytetään kaikki pelit. */
export const onValikko = (x: unknown): x is Valikko => x === 'kaikki' || (KATEGORIAT as unknown[]).includes(x);

/** Vetäjän puhelimesta tullut valinta. Null, jos sitä ei voi lukea. */
export function lueValinta(arvo: string | undefined): Valinta | null {
  try {
    const v = JSON.parse(arvo ?? '') as Record<string, unknown>;
    const plan = siistiPlan(v?.plan);
    // vanhan version ohjelmassa voi olla monta peliä: silloin valitaan uudestaan
    return plan && { plan: plan.length > 1 ? [] : plan, tapa: onTapa(v.tapa) ? v.tapa : 'tiimi', kategoria: onValikko(v.kategoria) ? v.kategoria : 'kaikki' };
  } catch {
    return null;
  }
}

/** Illan pelit ja montako kertaa kukin on pelattu loppuun: eniten pelattu ensin, tasatilanteessa viimeksi pelattu. */
export function pelikerrat(pelatut: readonly string[]): { mode: LeiriModeId; n: number }[] {
  const tutut = pelatut.filter((m): m is LeiriModeId => (LEIRIPELIT as string[]).includes(m));
  return [...new Set(tutut)]
    .map((mode) => ({ mode, n: tutut.filter((m) => m === mode).length }))
    .sort((a, b) => b.n - a.n || tutut.lastIndexOf(b.mode) - tutut.lastIndexOf(a.mode));
}

export const EHDOTUKSIA = 3;
/**
 * Kolme peliä seuraavaksi: samasta luokasta kuin äsken pelattu, ensin ne, joita ei ole tänään pelattu ja sitten ne,
 * joista on eniten aikaa. pelatut on aikajärjestyksessä, viimeisin lopussa. Äsken pelattua ei ehdoteta.
 */
export function ehdota(pelatut: readonly ModeId[], pelaajia: number, siemen = 0, kategoria: Kategoria = 'hauskanpito', tapa: Tapa = 'tiimi', /** lapset ovat nukkumassa: aikuisten pelit ensin */ karkeen = false, /** K-18-peliä ei ehdoteta */ lapsia = false): PlanItem[] {
  const viimeksi = pelatut[pelatut.length - 1];
  // tiimipelin jälkeen jatketaan mieluiten samoilla tiimeillä
  const tiimeina = tapa === 'tiimi' && !!viimeksi && tarvitseeLeirit(viimeksi);
  const jarjesta = (pelit: readonly ModeId[]): ModeId[] => {
    const alku = Math.abs(siemen) % pelit.length;
    // siemen vaihtaa aloituskohtaa, jotta samat kolme eivät ole aina ensimmäisinä
    return [...pelit.slice(alku), ...pelit.slice(0, alku)]
      .filter((m) => onValikossa(m as LeiriModeId) && m !== viimeksi && !(lapsia && onK18(m)) && !(tapa === 'yksin' && vaatiiTiimit(m)) && pelaajiaVahintaan(m, tapa) <= pelaajia)
      .sort((a, b) => pelatut.lastIndexOf(a) - pelatut.lastIndexOf(b) || (tiimeina ? Number(tarvitseeLeirit(b)) - Number(tarvitseeLeirit(a)) : 0));
  };
  // jos luokan pelit loppuvat kesken, täydennetään muilla; K-18-peli tulee vain omasta luokastaan
  const loydetyt = [...new Set([...jarjesta(KATEGORIAN_PELIT[kategoria]), ...jarjesta(LEIRIPELIT.filter((m) => !onK18(m)))])];
  const pelit = karkeen ? [...aikuistenKarki(loydetyt.filter((m) => !pelatut.includes(m)) as LeiriModeId[]), ...loydetyt.filter((m) => pelatut.includes(m))] : loydetyt;
  return pelit.slice(0, EHDOTUKSIA).map((mode) => ({ mode, count: DEFAULT_COUNTS[mode] }));
}

/** Luokka, josta seuraavaa peliä ehdotetaan: valittu luokka, tai kaikkien pelien jälkeen viimeksi pelatun pelin luokka. */
export const ehdotusLuokka = (valikko: Valikko, viimeksi: ModeId | undefined): Kategoria =>
  valikko !== 'kaikki' ? valikko : viimeksi ? pelinTyyppi(viimeksi as LeiriModeId) : 'hauskanpito';
