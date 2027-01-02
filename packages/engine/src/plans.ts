import { ohjelmanTapa, pelaajiaVahintaan, type Tapa } from './game.ts';
import type { ModeId, PlanItem } from './types.ts';

/** Montako pelaajaa ohjelmaan tarvitaan, jotta jokaisen pelin voi pelata. */
export const ohjelmanPelaajat = (plan: readonly PlanItem[], tapa: Tapa): number =>
  Math.max(2, ...plan.map((x) => pelaajiaVahintaan(x.mode, ohjelmanTapa(plan, tapa))));

/** Karkea kesto minuutteina kierrosta kohti (Kierroksilla-pelissä sanaa kohti). */
const KESTO: Record<ModeId, number> = {
  harakka: 1.5, tasovisa: 1, suurennus: 1, kummitus: 2.1, sutkaus: 2.5, kartta: 1.3, lahin: 1.5, huijari: 2, eniten: 1, mittari: 1.8,
  vakooja: 7, porukka: 0.6, potypuhe: 3, puhelin: 9, peitesanat: 12, koodikuvat: 12, koodipari: 10, samavihje: 1.5, ihmissusi: 15, pommi: 5, aalto: 3, kolme: 1.3, saanto: 5, verivisa: 2.6, sammakko: 5, hukkasana: 6, vaisto: 9, kuutamo: 5, syvyys: 5.5, pokka: 9, kaappi: 3.5, karkuri: 3.5, hiiri: 0.7, apinoi: 1.2, kymppi: 2, sahke: 16, lonkero: 3.5,
};
/** Arvio kestosta viiden minuutin tarkkuudella, ohjeineen. */
export const kestoArvio = (plan: readonly PlanItem[]): number => Math.max(5, Math.round(plan.reduce((a, x) => a + 1 + KESTO[x.mode] * x.count, 0) / 5) * 5);

/** Kierrosmäärä, jota valikko ehdottaa. Vetäjä vaihtaa sen haluamakseen. */
export const DEFAULT_COUNTS: Record<ModeId, number> = {
  harakka: 3, tasovisa: 7, suurennus: 5, kummitus: 8, sutkaus: 3, kartta: 5, lahin: 4, huijari: 4, eniten: 6,
  // Saunamittarissa yksi tiimi on vuorollaan pääosassa: kuusi menee tasan kahdelle ja kolmelle tiimille
  mittari: 6,
  vakooja: 4, potypuhe: 4, puhelin: 2, peitesanat: 2, koodikuvat: 2, koodipari: 2, samavihje: 8, ihmissusi: 2, pommi: 4, aalto: 4, saanto: 4, verivisa: 7, sammakko: 2, hukkasana: 3, vaisto: 1, kuutamo: 5, syvyys: 5, pokka: 1, kaappi: 3, karkuri: 4, hiiri: 6, apinoi: 6, kymppi: 6, sahke: 1, lonkero: 4,
  // Kierroksilla-pelissä luku on sanojen määrä: samat sanat pelataan aina kolmesti
  kolme: 12,
  // luku on suuntaa antava: jokainen on aina kohteena yhtä monta kertaa
  porukka: 16,
};
/** Näin monta kierrosta samaa peliä voi enintään valita. */
export const MAX_KIERROKSIA = 30;
export const rajaaKierrokset = (n: number): number => Math.max(1, Math.min(MAX_KIERROKSIA, Math.round(n) || 1));

/**
 * Pelit, joilla on oma alkunsa ja loppunsa: pituus on sovitettu valmiiksi, joten sitä ei kysytä vetäjältä.
 * Kummitusmökissä luku on huoneiden ja Kuoppajaisvisassa kysymysten määrä ennen loppupakoa, Meidän porukan visa laskee pituutensa
 * pelaajamäärästä, Kierroksilla-pelissä samat sanat pelataan aina kolmesti ja Vaiston varassa on yksi peli, jossa tasot vaikeutuvat.
 * Pokkanopassa pelataan, kunnes yhdellä on noppia, ja Karkurissa jokainen on vuorollaan karkuri. Apinoi!-pelissä jokainen esittää yhtä monta kertaa.
 * Salasähkeessä yksi peli päättyy sieppauksiin tai virheisiin.
 * Retkikuntapeleissä jatketaan matka kerrallaan niin kauan kuin halutaan.
 */
export const VAKIOMITTAISET: readonly ModeId[] = ['kummitus', 'verivisa', 'porukka', 'kolme', 'vaisto', 'kuutamo', 'syvyys', 'pokka', 'karkuri', 'apinoi', 'sahke'];
export const onVakiomittainen = (m: ModeId): boolean => VAKIOMITTAISET.includes(m);
/** Vakiomittaisille peleille oikea pituus. */
export const vakiomitat = (plan: readonly PlanItem[]): PlanItem[] => plan.map((x) => (onVakiomittainen(x.mode) ? { ...x, count: DEFAULT_COUNTS[x.mode] } : x));
