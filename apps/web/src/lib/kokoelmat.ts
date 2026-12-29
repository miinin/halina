import { korjaaOhjelma, vakiomitat, type PlanItem, type Tapa } from '@halina/engine';

/** Omat kokoelmat talletetaan tämän selaimen muistiin. */
const KEY = 'halina.kokoelmat';
export interface OmaKokoelma {
  nimi: string;
  plan: PlanItem[];
  /** puuttuu ennen luokkia talletetuista: ne pelattiin aina tiimeinä */
  tapa?: Tapa;
}

export function lueKokoelmat(): OmaKokoelma[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]') as unknown;
    // vanhoissa kokoelmissa voi olla myöhemmin yhdistettyjä pelejä ja kierrosmääriä, joita ei enää valita
    return Array.isArray(v) ? v.filter((x): x is OmaKokoelma => typeof x?.nimi === 'string' && Array.isArray(x?.plan)).map((x) => ({ ...x, plan: vakiomitat(korjaaOhjelma(x.plan)) })).filter((x) => x.plan.length) : [];
  } catch {
    return [];
  }
}

function kirjoita(k: OmaKokoelma[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(k));
  } catch {
    /* ei tallennusta */
  }
}

/** Saman niminen korvataan. */
export function tallennaKokoelma(nimi: string, plan: PlanItem[], tapa: Tapa): OmaKokoelma[] {
  const k = [...lueKokoelmat().filter((x) => x.nimi !== nimi), { nimi, plan, tapa }];
  kirjoita(k);
  return k;
}

export function poistaKokoelma(nimi: string): OmaKokoelma[] {
  const k = lueKokoelmat().filter((x) => x.nimi !== nimi);
  kirjoita(k);
  return k;
}
