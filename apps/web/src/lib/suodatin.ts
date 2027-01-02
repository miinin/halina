import { DEFAULT_COUNTS, KATEGORIAN_PELIT, KATEGORIAT, kestoArvio, LEIRIPELIT, LUKEMATTA, onValikossa, pelaajiaVahintaan, pelinPerhe, tapaValittavissa, tarvitseeLeirit, type LeiriModeId, type Tapa } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import type { Valikko } from './shared.ts';

/** Muuta, minkä mukaan peliä etsitään: luokka kertoo jo, mitä pelissä tehdään. Sama peli voi olla useassa. */
export type Tyyli = 'tiimeina' | 'lapset' | 'sanat' | 'hiljaa';
export const TYYLIT: Record<Tyyli, LeiriModeId[]> = {
  /* voi pelata tiimeinä; useimpia voi pelata myös niin, että jokainen pelaa itse */
  tiimeina: LEIRIPELIT.filter(tarvitseeLeirit),
  /* lapsetkin pärjäävät: helpotuksia tai omia tehtäviä */
  lapset: ['sammakko', 'hiiri', 'apinoi', 'harakka', 'suurennus', 'mittari', 'eniten', 'kummitus', 'tasovisa', 'kartta', 'puhelin', 'kolme', 'koodikuvat', 'kaappi', 'karkuri', 'kymppi'],
  sanat: ['peitesanat', 'koodikuvat', 'koodipari', 'samavihje', 'aalto', 'kolme', 'sutkaus', 'hukkasana', 'sahke'],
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
/** Hakusanat, joilla pelin löytää nimen ja kuvauksen lisäksi: vanhat nimet ja aiheet. */
const MUUT_NIMET: Partial<Record<LeiriModeId, string>> = {
  vakooja: 'vakooja mökissä', peitesanat: 'peitesanat koodisanat koodinimet agentit vakoojat', koodikuvat: 'koodikuvat kuvat koodinimet agentit vakoojat', koodipari: 'koodipari agentit vakoojat koodinimet koodikuvat sanat kuvat', samavihje: 'sama vihje', ihmissusi: 'ihmissusi mafia', aalto: 'samalla aallolla',
  sutkaus: 'heitto', tasovisa: 'kolmen tason visa tietovisa', kolme: 'kolme kierrosta selitys aikapommi', mittari: 'asteikko', huijari: 'valehtelija', potypuhe: 'valhe keksitty vastaus', puhelin: 'piirtäminen piirrä',
  kummitus: 'tietovisa', verivisa: 'verivisa k-18 k18 aikuiset kauhu murha tietovisa', kartta: 'maantieto', eniten: 'kuka todennäköisimmin', pommi: 'johdot purkaminen', suurennus: 'kuvat', harakka: 'muistipeli', lahin: 'arvaus luku', porukka: 'tietovisa meistä', saanto: 'päättely arvaa sääntö', sammakko: 'myrkytyspeli myrkky taika lapset pikkulapset',
  hukkasana: 'ihmissusi susi salainen sana 20 kysymystä', vaisto: 'numerot kortit hiljaisuus',
  kuutamo: 'miehistö avaruus raketti kuu tikkipeli kortit korttipeli', syvyys: 'miehistö sukellus meri järvi tikkipeli kortit korttipeli',
  pokka: 'nopat noppapeli bluffi huijaus väite', kaappi: 'koodi murto päättely kuvat lukko', karkuri: 'pako takaa-ajo piilonen piiloleikki jäljet kartta', hiiri: 'mukit kupit piilo seuraa katse tarkkaavaisuus', apinoi: 'esittäminen näytteleminen pantomiimi eläimet matkiminen arvaa',
  kymppi: 'tietovisa visa kymmenen kohtaa riski lopeta ajoissa järjestys', sahke: 'koodi salasana vihjeet vakoilu sieppaus sähkösanoma numerot', lonkero: 'cthulhu kortit korttipeli päättely mustekala meri hirviö',
};

/** Tapa, jolla peli pelataan valikosta: jos tiimeihin ei riitä pelaajia mutta yksin riittää, pelataan yksin. */
export function pelinTapa(m: LeiriModeId, tapa: Tapa, pelaajia = 0): Tapa {
  if (!tapaValittavissa(m) || pelaajia < 2 || pelaajia >= pelaajiaVahintaan(m, tapa)) return tapa;
  return pelaajia >= pelaajiaVahintaan(m, 'yksin') ? 'yksin' : tapa;
}
/** Pienin pelaajamäärä valikossa: riittää, että peli onnistuu jommallakummalla tavalla. */
export const tarvitaanValikossa = (m: LeiriModeId): number =>
  tapaValittavissa(m) ? Math.min(pelaajiaVahintaan(m, 'tiimi'), pelaajiaVahintaan(m, 'yksin')) : pelaajiaVahintaan(m);

/**
 * Jokaisen perheen kortit samalle riville: jos perhe katkeaisi rivinvaihtoon, rivi täytetään myöhemmillä yksittäisillä
 * korteilla. Perheen kortit ovat listassa valmiiksi peräkkäin (perheittain).
 */
export function riveille<T>(kortit: readonly T[], perhe: (k: T) => string | undefined, sarakkeita: number): T[] {
  const jono: T[][] = [];
  for (const k of kortit) {
    const viime = jono.at(-1);
    if (viime && perhe(k) && perhe(viime[0]) === perhe(k)) viime.push(k);
    else jono.push([k]);
  }
  const valmiit: T[] = [];
  while (jono.length) {
    const ryhma = jono.shift()!;
    const tilaa = sarakkeita - (valmiit.length % sarakkeita);
    if (ryhma.length > tilaa && ryhma.length <= sarakkeita) {
      const taytteet = jono.filter((r) => r.length === 1).slice(0, tilaa);
      if (taytteet.length === tilaa) for (const r of taytteet) valmiit.push(...jono.splice(jono.indexOf(r), 1)[0]);
    }
    valmiit.push(...ryhma);
  }
  return valmiit;
}

/**
 * Avattu kortti levittäytyy koko riville siihen kohtaan, jossa se oli: ennen = sitä edeltävät täydet rivit,
 * jalkeen = loput. Ilman avattua korttia kaikki ovat ennen-listassa.
 */
export function avatunYmparilla<T>(kortit: readonly T[], avattu: (k: T) => boolean, perhe: (k: T) => string | undefined, sarakkeita: number): { ennen: T[]; jalkeen: T[] } {
  const rivit = riveille(kortit, perhe, sarakkeita);
  const i = rivit.findIndex(avattu);
  if (i < 0) return { ennen: rivit, jalkeen: [] };
  const alku = i - (i % sarakkeita);
  const muut = riveille(rivit.filter((_, j) => j !== i), perhe, sarakkeita);
  return { ennen: muut.slice(0, alku), jalkeen: muut.slice(alku) };
}

/** Saman perheen pelit yhdeksi ryhmäksi ensimmäisen paikalle, muut yksitellen. */
export function perheittain(pelit: LeiriModeId[]): LeiriModeId[][] {
  return pelit.flatMap((m) => {
    const p = pelinPerhe(m);
    const perhe = p ? pelit.filter((x) => pelinPerhe(x) === p) : [m];
    return m === perhe[0] ? [perhe] : [];
  });
}

/** Valikon sivun pelit rajattuina, siinä järjestyksessä kuin ne näytetään. */
export function suodata(sivu: Valikko, s: Suodatin, /** myös pelit, joista puuttuu vielä sisältöä (Kokeile-sivu) */ kaikki = false): LeiriModeId[] {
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
