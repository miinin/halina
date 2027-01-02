import { KATEGORIAN_PELIT, LEIRIPELIT, ohjelmanTapa, onK18, onValikossa, pelaajiaVahintaan, vaatiiTiimit, type Kategoria, type Tapa } from './game.ts';
import { createRng } from './util.ts';
import type { ModeId, PlanItem } from './types.ts';

export type KokoelmaId = 'aarre' | 'sauna' | 'valehtelijat' | 'yhdessa' | 'nauru' | 'tietaja' | 'pikkuvaki' | 'vartti' | 'kahdestaan' | 'ottelu';
/**
 * Valmis kokoelma on pieni ilta, jolla on juoni: jokaisella pelillä on siinä oma osansa (nimet fi.ts: kokoelmat).
 * Kokoelmassa pelataan alusta loppuun samalla tavalla, joten lopussa on yksi selvä tulos.
 */
export interface PlanTemplate {
  id: KokoelmaId;
  tapa: Tapa;
  plan: PlanItem[];
}

export const PLAN_TEMPLATES: PlanTemplate[] = [
  { id: 'aarre', tapa: 'tiimi', plan: [{ mode: 'kartta', count: 3 }, { mode: 'harakka', count: 3 }, { mode: 'suurennus', count: 4 }, { mode: 'kummitus', count: 6 }] },
  { id: 'sauna', tapa: 'tiimi', plan: [{ mode: 'mittari', count: 4 }, { mode: 'eniten', count: 5 }, { mode: 'sutkaus', count: 3 }, { mode: 'lahin', count: 3 }] },
  { id: 'valehtelijat', tapa: 'yksin', plan: [{ mode: 'potypuhe', count: 4 }, { mode: 'huijari', count: 4 }, { mode: 'vakooja', count: 3 }, { mode: 'ihmissusi', count: 1 }] },
  { id: 'yhdessa', tapa: 'yksin', plan: [{ mode: 'samavihje', count: 8 }, { mode: 'kolme', count: 12 }, { mode: 'saanto', count: 3 }, { mode: 'pommi', count: 2 }] },
  // pelaajat tekevät kaiken sisällön itse
  { id: 'nauru', tapa: 'yksin', plan: [{ mode: 'eniten', count: 5 }, { mode: 'sutkaus', count: 3 }, { mode: 'potypuhe', count: 3 }, { mode: 'puhelin', count: 1 }] },
  { id: 'tietaja', tapa: 'yksin', plan: [{ mode: 'tasovisa', count: 7 }, { mode: 'suurennus', count: 4 }, { mode: 'kartta', count: 4 }, { mode: 'lahin', count: 4 }] },
  // pienimmätkin pärjäävät itse: kuvia, muistamista ja äänestämistä, ei kirjoittamista
  { id: 'pikkuvaki', tapa: 'tiimi', plan: [{ mode: 'harakka', count: 3 }, { mode: 'suurennus', count: 4 }, { mode: 'eniten', count: 5 }, { mode: 'kummitus', count: 6 }] },
  { id: 'vartti', tapa: 'yksin', plan: [{ mode: 'suurennus', count: 3 }, { mode: 'eniten', count: 4 }, { mode: 'lahin', count: 3 }] },
  { id: 'kahdestaan', tapa: 'yksin', plan: [{ mode: 'aalto', count: 3 }, { mode: 'kartta', count: 4 }, { mode: 'lahin', count: 4 }, { mode: 'kolme', count: 12 }] },
  {
    id: 'ottelu',
    tapa: 'tiimi',
    plan: [
      { mode: 'harakka', count: 3 }, { mode: 'eniten', count: 4 }, { mode: 'tasovisa', count: 5 }, { mode: 'sutkaus', count: 2 }, { mode: 'lahin', count: 3 },
      { mode: 'mittari', count: 4 }, { mode: 'suurennus', count: 4 }, { mode: 'huijari', count: 3 }, { mode: 'kartta', count: 4 }, { mode: 'kummitus', count: 6 },
    ],
  },
];

/** Kokoelma, jota ohjelma noudattaa: samat pelit samassa järjestyksessä. Kierrosmääriä saa muuttaa. */
export const kokoelmaOf = (plan: readonly PlanItem[]): PlanTemplate | undefined =>
  PLAN_TEMPLATES.find((x) => x.plan.length === plan.length && x.plan.every((p, i) => p.mode === plan[i].mode));

/** Montako pelaajaa ohjelmaan tarvitaan, jotta jokaisen pelin voi pelata. */
export const ohjelmanPelaajat = (plan: readonly PlanItem[], tapa: Tapa): number =>
  Math.max(2, ...plan.map((x) => pelaajiaVahintaan(x.mode, ohjelmanTapa(plan, tapa))));

/** Karkea kesto minuutteina kierrosta kohti (Kierroksilla-pelissä sanaa kohti). */
const KESTO: Record<ModeId, number> = {
  harakka: 1.5, tasovisa: 1, suurennus: 1, kummitus: 2.1, sutkaus: 2.5, kartta: 1.3, lahin: 1.5, huijari: 2, eniten: 1, mittari: 1.8,
  vakooja: 7, porukka: 0.6, potypuhe: 3, puhelin: 9, peitesanat: 12, koodikuvat: 12, koodipari: 10, samavihje: 1.5, ihmissusi: 15, pommi: 5, aalto: 3, kolme: 1.3, saanto: 5, verivisa: 2.6, sammakko: 5, hukkasana: 6, vaisto: 9, kuutamo: 5, syvyys: 5.5,
};
/** Arvio kestosta viiden minuutin tarkkuudella, ohjeineen. */
export const kestoArvio = (plan: readonly PlanItem[]): number => Math.max(5, Math.round(plan.reduce((a, x) => a + 1 + KESTO[x.mode] * x.count, 0) / 5) * 5);

/** Kierrosmäärä, jota valikko ehdottaa. Vetäjä vaihtaa sen haluamakseen. */
export const DEFAULT_COUNTS: Record<ModeId, number> = {
  harakka: 3, tasovisa: 7, suurennus: 5, kummitus: 8, sutkaus: 3, kartta: 5, lahin: 4, huijari: 4, eniten: 6,
  // Saunamittarissa yksi tiimi on vuorollaan pääosassa: kuusi menee tasan kahdelle ja kolmelle tiimille
  mittari: 6,
  vakooja: 4, potypuhe: 4, puhelin: 2, peitesanat: 2, koodikuvat: 2, koodipari: 2, samavihje: 8, ihmissusi: 2, pommi: 4, aalto: 4, saanto: 4, verivisa: 7, sammakko: 2, hukkasana: 3, vaisto: 1, kuutamo: 5, syvyys: 5,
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
 * Matkapeleissä jatketaan matka kerrallaan niin kauan kuin halutaan.
 */
export const VAKIOMITTAISET: readonly ModeId[] = ['kummitus', 'verivisa', 'porukka', 'kolme', 'vaisto', 'kuutamo', 'syvyys'];
export const onVakiomittainen = (m: ModeId): boolean => VAKIOMITTAISET.includes(m);
/** Vakiomittaisille pelille oikea pituus: valmiissa kokoelmassa kokoelman oma, muuten tavallinen. */
export function vakiomitat(plan: readonly PlanItem[]): PlanItem[] {
  const malli = kokoelmaOf(plan)?.plan;
  return plan.map((x, i) => (onVakiomittainen(x.mode) ? { ...x, count: malli?.[i].count ?? DEFAULT_COUNTS[x.mode] } : x));
}

/** Rauhalliset ja vauhdikkaat pelit vuorottelevat arvotussa illassa. */
const RAUHALLISET: ModeId[] = ['tasovisa', 'kartta', 'lahin', 'suurennus', 'harakka', 'samavihje', 'aalto', 'saanto', 'potypuhe', 'porukka', 'vaisto'];
/** Näistä yksi päättää arvotun illan, jos pelejä on vähintään neljä: pako, viimeinen yö tai viimeinen pommi. */
const LOPETUKSET: ModeId[] = ['kummitus', 'ihmissusi', 'pommi'];

/** Arpoo annetun määrän eri pelejä tavallisilla kierrosmäärillä: vain pelejä, joihin pelaajat riittävät. */
export function arvoPelit(maara: number, seed: number, { kategoria = 'kaikki', pelaajia = 99, tapa = 'tiimi' }: { kategoria?: Kategoria | 'kaikki'; pelaajia?: number; tapa?: Tapa } = {}): PlanItem[] {
  const rng = createRng({ rngState: seed | 0 });
  const sopivat = rng.shuffle(((kategoria === 'kaikki' ? LEIRIPELIT : KATEGORIAN_PELIT[kategoria]) as ModeId[]).filter((m) => onValikossa(m) && !onK18(m) && !(tapa === 'yksin' && vaatiiTiimit(m)) && pelaajiaVahintaan(m, tapa) <= pelaajia));
  const n = Math.min(Math.max(1, maara), sopivat.length);
  const loppu = n >= 4 ? sopivat.filter((m) => LOPETUKSET.includes(m)).slice(0, 1) : [];
  const muut = sopivat.filter((m) => !loppu.includes(m));
  const jonot = [muut.filter((m) => RAUHALLISET.includes(m)), muut.filter((m) => !RAUHALLISET.includes(m))];
  const out: ModeId[] = [];
  for (let k = rng.int(2); out.length < n - loppu.length; k++) out.push((jonot[k % 2].length ? jonot[k % 2] : jonot[(k + 1) % 2]).shift()!);
  return [...out, ...loppu].map((mode) => ({ mode, count: DEFAULT_COUNTS[mode] }));
}
