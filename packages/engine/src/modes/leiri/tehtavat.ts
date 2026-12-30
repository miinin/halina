import type { Kuva, Rng, Uid, Validation, VeriItem, VeriMuu } from '../../types.ts';
import { isInt } from '../../util.ts';
import type { Varjopala } from './kokeet.ts';
import { hylkaa, hyvaksy, samaSana, sekoita, teksti, valinta } from './yhteiset.ts';

/**
 * Kuoppajaisvisan tehtävät. Osa on neljän vaihtoehdon kysymyksiä, loput arvotaan kuudesta muusta muodosta, eikä sama muoto
 * toistu samassa pelissä. Menetetty sormi haittaa jokaisessa tietotehtävässä omalla tavallaan.
 */
export const TEHTAVAMUODOT = ['jarjestys', 'leikkaus', 'arvio', 'kuka', 'rontgen', 'tuomio'] as const;
export type Tehtavamuoto = 'valinta' | (typeof TEHTAVAMUODOT)[number];

type Muoto<M extends string> = Extract<VeriMuu, { muoto: M }>;
export type Veritehtava =
  | (VeriItem & { muoto: 'valinta' })
  /** naytto[i] = monesko oikeassa järjestyksessä on ruudulla kohdassa i oleva */
  | (Muoto<'jarjestys'> & { naytto: number[] })
  | Muoto<'leikkaus'>
  | Muoto<'arvio'>
  | Muoto<'kuka'>
  | Muoto<'tuomio'>
  | { muoto: 'rontgen'; id: string; topic: string; prompt: string; osat: Varjopala[]; vaihtoehdot: Kuva[]; oikeat: number[] };

export const LEIKKAUSALA = [300, 600] as const;
/** kuvan yksikköinä: jokainen menetetty sormi pienentää osuma-alaa */
const TARINA = 0.72;
export const RONTGEN = { esineita: 4, vaihtoehtoja: 9, vahintaan: 3 } as const;
/** näin lähellä ei joudu kellariin, vaikka olisi kauimpana; yksin jäänyt saa enemmän anteeksi */
export const ARVIO = { lahella: 0.1, yksin: 0.25, enintaan: 999_999_999 } as const;
export const KUKA_PITUUS = 30;
/** tuomioon tarvitaan vähemmistö ja enemmistö */
const TUOMION_VAKI = 3;

export const TEHTAVANIMET: Record<Tehtavamuoto, string> = {
  valinta: '', jarjestys: 'Järjestys', leikkaus: 'Leikkauspöytä', arvio: 'Arvaa luku', kuka: 'Etsintäkuulutus', rontgen: 'Röntgenkuva', tuomio: 'Tuomio',
};
export const TEHTAVAOHJEET: Record<Tehtavamuoto, string> = {
  valinta: '',
  jarjestys: 'Kaksi vierekkäistä saa olla väärin päin.',
  leikkaus: 'Uhri makaa selällään. Osoita kohta puhelimen kuvasta.',
  arvio: 'Kauimpana totuudesta oleva puolisko joutuu kellariin.',
  kuka: 'Neljä vihjettä on puhelimessasi. Kirjoita, kuka tai mikä puhuu.',
  rontgen: 'Valitse neljä esinettä. Yksi saa mennä väärin.',
  tuomio: 'Äänestä, kuka teistä se on. Vähemmistö joutuu kellariin.',
};
/** Mitä menetetty sormi tekee tässä tehtävässä. Valinnassa puuttuva sormi näkyy vaihtoehdossa. */
export const SORMIHAITTA: Partial<Record<Tehtavamuoto, string>> = {
  jarjestys: 'Sormi poissa: sinulle ei sallita yhtään virhettä.',
  leikkaus: 'Sormi poissa: kätesi tärisee, joten sinun pitää osua tarkemmin.',
  arvio: 'Sormi poissa: kaksi numeroa puuttuu näppäimistöstäsi.',
  kuka: 'Sormi poissa: et näe kaikkia vihjeitä.',
  rontgen: 'Sormi poissa: saat valita vain kolme, eikä yksikään saa mennä väärin.',
};

/** Jokainen sormi painaa kahta numeroa. Peukalo jää aina, joten 9 ja 0 säilyvät. */
export const puuttuvatNumerot = (sormet: readonly number[]): number[] => sormet.flatMap((s) => [2 * s + 1, 2 * s + 2]);
export const rontgenValintoja = (sormet: readonly number[]): number => Math.max(RONTGEN.vahintaan, RONTGEN.esineita - sormet.length);
export const osumaKerroin = (sormet: readonly number[]): number => TARINA ** sormet.length;

/** Vainajan vatsasta löytyvät esineet: ääriviiva riittää tunnistamiseen, mutta osa muistuttaa toisiaan. */
export const RONTGENESINEET: readonly Kuva[] = `key|Avain
ring|Sormus
coins|Kolikoita
watch|Kello
spoon|Lusikka
scissors|Sakset
safety-pin|Hakaneula
tooth|Hammas
pill|Pilleri
dice-six-faces-five|Noppa
paper-clip|Klemmari
nails|Nauloja
light-bulb|Hehkulamppu
medal|Mitali
spectacles|Silmälasit
padlock|Munalukko
comb|Kampa
toothbrush|Hammasharja
screwdriver|Ruuvimeisseli
corkscrew|Korkkiruuvi
whistle|Pilli
fishing-hook|Ongenkoukku
magnet|Magneetti
chess-knight|Shakkihevonen
pencil|Lyijykynä
necklace|Kaulakoru
syringe|Ruisku
sewing-needle|Neula
magnifying-glass|Suurennuslasi
battery-pack|Paristo`.split('\n').map((r) => {
  const [e, n] = r.split('|');
  return { e, n };
});
const RONTGENPAIKAT: readonly [number, number][] = [[-9, -12], [9, -10], [-8, 11], [10, 12]];

function uusiRontgen(rng: Rng): Veritehtava {
  const kuvat = rng.shuffle(RONTGENESINEET).slice(0, RONTGEN.vaihtoehtoja);
  const niellyt = kuvat.slice(0, RONTGEN.esineita);
  const vaihtoehdot = rng.shuffle(kuvat);
  const paikat = rng.shuffle(RONTGENPAIKAT);
  return {
    muoto: 'rontgen', id: '', topic: 'Röntgenkuva', prompt: 'Vainaja ehti niellä neljä esinettä. Mitkä?',
    osat: niellyt.map((k, i) => ({ e: k.e, x: paikat[i][0], y: paikat[i][1], kulma: rng.int(360), peili: rng.next() < 0.5 })),
    vaihtoehdot, oikeat: niellyt.map((k) => vaihtoehdot.indexOf(k)).sort((a, b) => a - b),
  };
}

/** Seitsemässä tehtävässä kolme on neljän vaihtoehdon kysymyksiä: ensimmäinen, neljäs ja kuudes. */
const VALINNAT = [0, 3, 5];
const onValinta = (i: number) => VALINNAT.includes(i % 7);
export const valintoja = (n: number): number => Array.from({ length: n }, (_, i) => i).filter(onValinta).length;

/** Pelin tehtävät. `muut` tulee järjestyksessä, jossa ennen näkemättömät ovat ensin. */
export function kokoaTehtavat(rng: Rng, kysymykset: readonly VeriItem[], muut: readonly VeriMuu[], n: number, vaki: number): Veritehtava[] {
  const valinnat = kysymykset.map((x): Veritehtava => ({ ...sekoita(x, rng), muoto: 'valinta' as const }));
  const muodot = rng.shuffle(TEHTAVAMUODOT.filter((m) => m === 'rontgen' || ((m !== 'tuomio' || vaki >= TUOMION_VAKI) && muut.some((x) => x.muoto === m))));
  const jaljella = [...muut];
  const uusi = (m: (typeof TEHTAVAMUODOT)[number]): Veritehtava | undefined => {
    if (m === 'rontgen') return uusiRontgen(rng);
    const i = jaljella.findIndex((x) => x.muoto === m);
    if (i < 0) return undefined;
    const [x] = jaljella.splice(i, 1);
    if (x.muoto !== 'jarjestys') return x;
    let naytto = rng.shuffle(x.items.map((_, k) => k));
    // valmiiksi oikea tai lähes oikea järjestys ei saa olla ruudulla
    while (kaannoksia(naytto) < 2) naytto = rng.shuffle(naytto);
    return { ...x, naytto };
  };
  const tulos: Veritehtava[] = [];
  let k = 0;
  for (let i = 0; i < n; i++) {
    const x = onValinta(i) ? valinnat.shift() : muodot.length ? uusi(muodot[k++ % muodot.length]) : undefined;
    if (x ?? valinnat[0]) tulos.push(x ?? valinnat.shift()!);
  }
  return tulos;
}

/** Montako paria on väärin päin. */
const kaannoksia = (xs: readonly number[]): number => xs.reduce((a, x, i) => a + xs.slice(i + 1).filter((y) => y < x).length, 0);

/** Näkymä ennen vastauksia: ratkaisu ei ole mukana. */
export function julkinenTehtava(t: Veritehtava): Record<string, unknown> {
  const perus = { muoto: t.muoto, topic: t.topic, prompt: t.prompt };
  switch (t.muoto) {
    case 'valinta': return { ...perus, options: t.options };
    case 'jarjestys': return { ...perus, paat: t.paat, items: t.naytto.map((i) => t.items[i].n) };
    case 'arvio': return { ...perus, yksikko: t.yksikko };
    case 'rontgen': return { ...perus, osat: t.osat, vaihtoehdot: t.vaihtoehdot };
    default: return perus;
  }
}
/** Ratkaisu, joka lisätään näkymään vastausten jälkeen. */
export function tehtavanRatkaisu(t: Veritehtava, saatu: Record<Uid, unknown>): Record<string, unknown> {
  switch (t.muoto) {
    case 'valinta': return { correct: t.correct };
    // ruudun kohdat oikeassa järjestyksessä
    case 'jarjestys': return { oikea: t.items.map((_, i) => t.naytto.indexOf(i)), tiedot: t.naytto.map((i) => t.items[i].tieto ?? '') };
    case 'leikkaus': return { vastaus: t.vastaus, kohdat: t.kohdat };
    case 'arvio': return { vastaus: t.vastaus };
    case 'kuka': return { vastaus: t.vastaus, vihjeet: t.vihjeet };
    case 'rontgen': return { oikeat: t.oikeat };
    case 'tuomio': return { valitut: eniten(saatu) };
  }
}
/** Vihjeet näkyvät vain omassa puhelimessa ja menetetty sormi vie niistä yhden. */
export const tehtavanSalaisuus = (t: Veritehtava, sormet: readonly number[]): Record<string, unknown> | undefined =>
  t.muoto === 'kuka' ? { vihjeet: t.vihjeet.map((x, i) => (sormet.includes(i) ? '' : x)) } : undefined;

/** Eniten ääniä saaneet. Tasatilanteessa kaikki kärjessä olevat. */
function eniten(saatu: Record<Uid, unknown>): Uid[] {
  const aania = new Map<string, number>();
  for (const x of Object.values(saatu)) if (typeof x === 'string') aania.set(x, (aania.get(x) ?? 0) + 1);
  const max = Math.max(0, ...aania.values());
  return [...aania.keys()].filter((x) => aania.get(x) === max);
}

export function kelpaaTehtavaan(t: Veritehtava, raw: unknown, sormet: readonly number[], vaki: readonly Uid[]): Validation {
  switch (t.muoto) {
    case 'valinta': return sormet.includes(raw as number) ? hylkaa('used') : valinta(raw, t.options.length);
    case 'jarjestys': return Array.isArray(raw) && raw.length === t.items.length && t.items.every((_, i) => raw.includes(i)) ? hyvaksy(raw) : hylkaa('invalid');
    case 'leikkaus': return Array.isArray(raw) && raw.length === 2 && raw.every((x, i) => isInt(x) && x >= 0 && x <= LEIKKAUSALA[i]) ? hyvaksy(raw) : hylkaa('invalid');
    case 'arvio': return isInt(raw) && raw >= 0 && raw <= ARVIO.enintaan && !puuttuvatNumerot(sormet).some((n) => String(raw).includes(String(n))) ? hyvaksy(raw) : hylkaa('invalid');
    case 'kuka': return teksti(raw, KUKA_PITUUS);
    case 'rontgen': return Array.isArray(raw) && raw.length === rontgenValintoja(sormet) && new Set(raw).size === raw.length && raw.every((x) => isInt(x) && x >= 0 && x < t.vaihtoehdot.length) ? hyvaksy(raw) : hylkaa('invalid');
    case 'tuomio': return typeof raw === 'string' && vaki.includes(raw) ? hyvaksy(raw) : hylkaa('invalid');
  }
}

/** Ketkä vastasivat oikein. `elavat` = ne, jotka voivat joutua kellariin: arviossa heistä kauimpana oleva puolisko häviää. */
export function tehtavanOikein(t: Veritehtava, saatu: Record<Uid, unknown>, elavat: readonly Uid[], sormet: Record<Uid, readonly number[]>): (u: Uid) => boolean {
  const oma = (u: Uid) => sormet[u] ?? [];
  switch (t.muoto) {
    case 'valinta': return (u) => saatu[u] === t.correct;
    case 'jarjestys': return (u) => Array.isArray(saatu[u]) && kaannoksia((saatu[u] as number[]).map((i) => t.naytto[i])) <= (oma(u).length ? 0 : 1);
    case 'leikkaus': return (u) => {
      const p = saatu[u] as [number, number] | undefined;
      return !!p && t.kohdat.some(([x, y, r]) => Math.hypot(p[0] - x, p[1] - y) <= r * osumaKerroin(oma(u)));
    };
    case 'arvio': {
      const ero = (u: Uid) => (typeof saatu[u] === 'number' ? Math.abs((saatu[u] as number) - t.vastaus) : Infinity);
      const erot = elavat.map(ero).sort((a, b) => a - b);
      const raja = erot.length > 1 ? Math.max(erot[Math.ceil(erot.length / 2) - 1], t.vastaus * ARVIO.lahella) : t.vastaus * ARVIO.yksin;
      return (u) => ero(u) < Infinity && ero(u) <= raja;
    }
    case 'kuka': return (u) => typeof saatu[u] === 'string' && [t.vastaus, ...t.hyvaksy].some((x) => samaSana(x, saatu[u] as string));
    case 'rontgen': return (u) => Array.isArray(saatu[u]) && (saatu[u] as number[]).filter((x) => t.oikeat.includes(x)).length >= RONTGEN.vahintaan;
    case 'tuomio': {
      const valitut = eniten(saatu);
      return (u) => valitut.includes(saatu[u] as Uid);
    }
  }
}
/** Mittaako tehtävä tietoa: äänestys ja kuvan tuijottaminen eivät nosta kysymysten vaikeutta. */
export const onTietoa = (t: Veritehtava): boolean => t.muoto !== 'tuomio' && t.muoto !== 'rontgen';

export function botinTehtava(t: Veritehtava, sormet: readonly number[], vaki: readonly Uid[], rng: Rng): unknown {
  const osaa = rng.next() < 0.5;
  switch (t.muoto) {
    case 'valinta': {
      const vapaat = [0, 1, 2, 3].filter((x) => !sormet.includes(x));
      return vapaat.includes(t.correct) && osaa ? t.correct : rng.pick(vapaat);
    }
    case 'jarjestys': return osaa ? t.items.map((_, i) => t.naytto.indexOf(i)) : rng.shuffle(t.items.map((_, i) => i));
    case 'leikkaus': {
      const [x, y] = rng.pick(t.kohdat);
      const heitto = (n: number, max: number) => Math.min(max, Math.max(0, n + (osaa ? rng.int(13) - 6 : rng.int(181) - 90)));
      return [heitto(x, LEIKKAUSALA[0]), heitto(y, LEIKKAUSALA[1])];
    }
    case 'arvio': {
      const poissa = puuttuvatNumerot(sormet).map(String);
      const n = Math.round(t.vastaus * (0.6 + rng.next() * 0.9));
      return Number([...String(n)].map((x) => (poissa.includes(x) ? '9' : x)).join(''));
    }
    case 'kuka': return osaa ? t.vastaus : rng.pick(['Mörkö', 'Isäntä', 'Naapuri']);
    case 'rontgen': return rng.shuffle([...rng.shuffle(t.oikeat).slice(0, osaa ? rontgenValintoja(sormet) : 2), ...rng.shuffle(t.vaihtoehdot.map((_, i) => i).filter((i) => !t.oikeat.includes(i)))].slice(0, rontgenValintoja(sormet)));
    case 'tuomio': return rng.pick(vaki.slice(0, 2));
  }
}
