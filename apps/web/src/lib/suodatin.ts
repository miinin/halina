import { DEFAULT_COUNTS, KATEGORIAN_PELIT, KATEGORIAT, kestoArvio, KOODIPELIT, LEIRIPELIT, LUKEMATTA, onValikossa, pelaajiaVahintaan, tapaValittavissa, tarvitseeLeirit, type LeiriModeId, type Tapa } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import type { Valikko } from './shared.ts';

/** Muuta, minkä mukaan peliä etsitään: luokka kertoo jo, mitä pelissä tehdään. Sama peli voi olla useassa. */
export type Tyyli = 'tiimeina' | 'lapset' | 'sanat' | 'hiljaa';
export const TYYLIT: Record<Tyyli, LeiriModeId[]> = {
  /* voi pelata tiimeinä; useimpia voi pelata myös niin, että jokainen pelaa itse */
  tiimeina: LEIRIPELIT.filter(tarvitseeLeirit),
  /* lapsetkin pärjäävät: helpotuksia tai omia tehtäviä */
  lapset: ['sammakko', 'harakka', 'suurennus', 'mittari', 'eniten', 'kummitus', 'tasovisa', 'kartta', 'puhelin', 'kolme', 'koodikuvat'],
  sanat: ['peitesanat', 'koodikuvat', 'koodipari', 'samavihje', 'aalto', 'kolme', 'sutkaus', 'hukkasana'],
  /* pelataan puhumatta */
  hiljaa: ['vaisto', 'aalto', 'puhelin'],
};
/** Kestoluokat minuutteina: alaraja ei kuulu mukaan, yläraja kuuluu. */
export const KESTOT = { lyhyt: [0, 10], keski: [10, 20], pitka: [20, 999] } as const;
export type Kestoluokka = keyof typeof KESTOT;
/** Pelaajamäärät, joille pelin voi hakea. Viimeinen tarkoittaa sitä tai enemmän. */
export const PELAAJIA = [2, 3, 4, 5, 6] as const;

/** Tyhjä luettelo = ei rajausta. Jokaiselta riviltä voi valita useamman. */
export interface Suodatin {
  haku: string;
  /** peli sopii kaikille valituille määrille: iltaa voi suunnitella, vaikka osallistujat eivät ole vielä varmoja */
  pelaajia: number[];
  /** jokin valituista riittää */
  kesto: Kestoluokka[];
  /** jokin valituista riittää */
  tyyli: Tyyli[];
  lukematta: boolean;
}
export const TYHJA: Suodatin = { haku: '', pelaajia: [], kesto: [], tyyli: [], lukematta: false };
/** Montako valintaa on päällä hakusanan lisäksi. */
export const rajauksia = (s: Suodatin) => s.pelaajia.length + s.kesto.length + s.tyyli.length + Number(s.lukematta);

const siisti = (s: string) => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
/** Hakusanat, joilla pelin löytää nimen ja kuvauksen lisäksi: vanhat nimet ja tunnetut esikuvat. */
const MUUT_NIMET: Partial<Record<LeiriModeId, string>> = {
  vakooja: 'vakooja mökissä spyfall', peitesanat: 'peitesanat koodisanat koodinimet agentit vakoojat', koodikuvat: 'koodikuvat kuvat koodinimet agentit vakoojat', koodipari: 'koodipari agentit vakoojat koodinimet koodikuvat sanat kuvat', samavihje: 'sama vihje just one', ihmissusi: 'ihmissusi werewolf mafia', aalto: 'samalla aallolla mind meld',
  sutkaus: 'heitto quiplash', tasovisa: 'kolmen tason visa tietovisa', kolme: 'kolme kierrosta alias aikapommi hat', mittari: 'wavelength', huijari: 'fakin it', potypuhe: 'fibbage', puhelin: 'telestrations gartic piirtäminen piirrä',
  kummitus: 'trivia murder party tietovisa', verivisa: 'verivisa trivia murder party k-18 k18 aikuiset kauhu murha tietovisa jackbox', kartta: 'maantieto', eniten: 'most likely to', pommi: 'keep talking', suurennus: 'kuvat', harakka: 'muistipeli', lahin: 'arvaus luku', porukka: 'tietovisa meistä', saanto: 'psychiatrist', sammakko: 'myrkytyspeli myrkky taika lapset pikkulapset',
  hukkasana: 'werewords werewolf ihmissusi susi salainen sana 20 kysymystä', vaisto: 'the mind numerot kortit hiljaisuus',
  kuutamo: 'the crew miehistö avaruus raketti kuu tikkipeli kortit korttipeli', syvyys: 'the crew mission deep sea miehistö sukellus meri järvi tikkipeli kortit korttipeli',
};

/** Tapa, jolla peli pelataan valikosta: jos tiimeihin ei riitä pelaajia mutta yksin riittää, pelataan yksin. */
export function pelinTapa(m: LeiriModeId, tapa: Tapa, pelaajia = 0): Tapa {
  if (!tapaValittavissa(m) || pelaajia < 2 || pelaajia >= pelaajiaVahintaan(m, tapa)) return tapa;
  return pelaajia >= pelaajiaVahintaan(m, 'yksin') ? 'yksin' : tapa;
}
/** Pienin pelaajamäärä valikossa: riittää, että peli onnistuu jommallakummalla tavalla. */
export const tarvitaanValikossa = (m: LeiriModeId): number =>
  tapaValittavissa(m) ? Math.min(pelaajiaVahintaan(m, 'tiimi'), pelaajiaVahintaan(m, 'yksin')) : pelaajiaVahintaan(m);

/** Operaatiot omaksi ryhmäkseen ensimmäisen paikalle, muut yksitellen. Yksinäinen koodipeli on tavallinen kortti. */
/**
 * Perheen kortit samalle riville: jos perhe katkeaisi rivinvaihtoon, sen jälkeisiä kortteja siirretään edelle.
 * Perheen kortit ovat listassa valmiiksi peräkkäin (perheittain).
 */
export function riveille<T>(kortit: readonly T[], perheessa: (k: T) => boolean, sarakkeita: number): T[] {
  const i = kortit.findIndex(perheessa);
  const pituus = kortit.filter(perheessa).length;
  const tilaa = sarakkeita - (i % sarakkeita);
  const jalkeen = kortit.slice(i + pituus);
  if (i < 0 || pituus > sarakkeita || pituus <= tilaa || jalkeen.length < tilaa) return [...kortit];
  return [...kortit.slice(0, i), ...jalkeen.slice(0, tilaa), ...kortit.slice(i, i + pituus), ...jalkeen.slice(tilaa)];
}

/**
 * Avattu kortti levittäytyy koko riville siihen kohtaan, jossa se oli: ennen = sitä edeltävät täydet rivit,
 * jalkeen = loput. Ilman avattua korttia kaikki ovat ennen-listassa.
 */
export function avatunYmparilla<T>(kortit: readonly T[], avattu: (k: T) => boolean, perheessa: (k: T) => boolean, sarakkeita: number): { ennen: T[]; jalkeen: T[] } {
  const rivit = riveille(kortit, perheessa, sarakkeita);
  const i = rivit.findIndex(avattu);
  if (i < 0) return { ennen: rivit, jalkeen: [] };
  const alku = i - (i % sarakkeita);
  const muut = riveille(rivit.filter((_, j) => j !== i), perheessa, sarakkeita);
  return { ennen: muut.slice(0, alku), jalkeen: muut.slice(alku) };
}

export function perheittain(pelit: LeiriModeId[]): LeiriModeId[][] {
  const perhe = pelit.filter((m) => KOODIPELIT.includes(m));
  return pelit.flatMap((m) => (!perhe.includes(m) ? [[m]] : m === perhe[0] ? [perhe] : []));
}

/** Valikon sivun pelit rajattuina, siinä järjestyksessä kuin ne näytetään. */
export function suodata(sivu: Exclude<Valikko, 'kokoelma'>, s: Suodatin, /** myös pelit, joista puuttuu vielä sisältöä (Kokeile-sivu) */ kaikki = false): LeiriModeId[] {
  const sanat = siisti(s.haku).split(/\s+/).filter(Boolean);
  return (sivu === 'kaikki' ? LEIRIPELIT : KATEGORIAN_PELIT[sivu]).filter((m) => {
    if (!kaikki && !onValikossa(m)) return false;
    if (s.lukematta && !LUKEMATTA.includes(m)) return false;
    if (s.tyyli.length && !s.tyyli.some((x) => TYYLIT[x].includes(m))) return false;
    if (s.pelaajia.some((n) => tarvitaanValikossa(m) > n)) return false;
    const min = kestoArvio([{ mode: m, count: DEFAULT_COUNTS[m] }]);
    if (s.kesto.length && !s.kesto.some((k) => min > KESTOT[k][0] && min <= KESTOT[k][1])) return false;
    if (!sanat.length) return true;
    const teksti = siisti([t.modes[m].name, t.kuvaukset[m], MUUT_NIMET[m] ?? '', ...KATEGORIAT.filter((k) => KATEGORIAN_PELIT[k].includes(m)).map((k) => t.kategoriat[k].nimi)].join(' '));
    return sanat.every((x) => teksti.includes(x));
  });
}
