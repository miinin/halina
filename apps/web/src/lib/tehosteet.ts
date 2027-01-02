import { lataaAani } from './aanivarasto.ts';
import { SAHKE_MS } from './animaatiot.ts';
import { aanikonteksti, AUTOMAATTI, isMuted } from './sound.ts';
import { luetteloLadattu, onValmis } from './valmiitAanet.ts';
import type { LeiriModeId } from '@halina/engine';

/**
 * Pelien omat äänet: löyly, morsetus, koulun kello, kirkaisu… Ne tulevat kertojan äänitteiden mukana kansiosta puhe/
 * (docs/PUHE.md) ja soivat kerran vaiheen alussa, eivät koskaan taustalla koko ajan. Jos äänitettä ei ole, peli käyttää
 * laskettua ääntä (sound.ts). Pelottavat äänet kuuluvat vain Kuoppajaisvisaan ja Susijahtiin.
 */
const KAUHUT = [
  'kello', 'kellot', 'ovi', 'askeleet', 'koputus', 'kirves', 'ukkonen', 'sydan', 'urut', 'pollo', 'varis', 'aave',
  'kirkaisu1', 'kirkaisu2', 'kirkaisu3', 'kuiskaus1', 'kuiskaus2', 'kuiskaus3', 'kuiskaus4',
] as const;
const TEEMAT = [
  'loyly', 'nauru', 'nappaimet', 'taputus', 'hiipii', 'hiipii2', 'morse1', 'morse2', 'morse3', 'morse4', 'rummut', 'kolikot',
  'natina', 'harakka', 'koulukello', 'kamera', 'laiva', 'juna', 'aallot', 'kaato', 'susi', 'kukko', 'sirkat', 'boing',
  'puhelin', 'harppu', 'lukko', 'gong', 'sytytys', 'pilli', 'kvaak',
] as const;
export type Tehoste = (typeof KAUHUT)[number] | (typeof TEEMAT)[number];
export const TEHOSTEET: readonly Tehoste[] = [...KAUHUT, ...TEEMAT];
/** nimi, voimakkuus 0–1 ja alkuviive millisekunteina */
export type Soitto = [nimi: Tehoste, voima: number, viive?: number];
/** puhe = kuinka monta millisekuntia kertoja odottaa. lisaksi = pelin tavallinen merkkiääni soi myös (oikein, väärin, tulos). */
export type VaiheenAani = { soi: Soitto[]; puhe: number; lisaksi?: true };

/** Pelin omat äänet: haetaan muistiin, kun peli alkaa. */
export const PELIN_AANET: Record<LeiriModeId, readonly Tehoste[]> = {
  mittari: ['loyly'], eniten: ['nauru', 'taputus'], sutkaus: ['nappaimet', 'taputus'], huijari: ['hiipii', 'rummut'], vakooja: ['hiipii2', 'rummut', 'morse2', 'morse3', 'morse4'],
  peitesanat: ['morse1', 'morse2', 'morse3', 'morse4'], koodikuvat: ['morse1', 'morse2', 'morse3', 'morse4'], koodipari: ['morse1', 'morse2', 'morse3', 'morse4'],
  lahin: ['rummut', 'kolikot'], kummitus: ['pollo', 'natina', 'harppu'], harakka: ['harakka'], tasovisa: ['koulukello'], suurennus: ['kamera'],
  kartta: ['laiva', 'juna', 'aallot'], porukka: ['kaato'], ihmissusi: ['susi', 'pollo', 'sirkat', 'kukko', 'varis', 'kello'], potypuhe: ['boing'],
  puhelin: ['puhelin'], aalto: ['harppu'], saanto: ['lukko'], samavihje: ['gong'], pommi: ['sytytys'], kolme: ['pilli'], verivisa: KAUHUT, sammakko: ['kvaak', 'harppu'], hukkasana: ['sirkat', 'rummut'], vaisto: ['gong'], kuutamo: ['sytytys', 'harppu'], syvyys: ['aallot', 'harppu'], pokka: ['kaato', 'rummut'], kaappi: ['lukko'], karkuri: ['hiipii', 'harppu'], hiiri: ['hiipii'], apinoi: ['nauru', 'taputus'], kymppi: ['rummut', 'taputus'], sahke: ['morse1', 'morse2', 'morse3', 'morse4'], lonkero: ['aallot', 'gong'],
};
/** Pelin alku: ääni kuuluu ennen kuin kertoja sanoo pelin nimen. Kartalla vaihtaa kulkuneuvoa. */
const ALUT: Partial<Record<LeiriModeId, VaiheenAani | ((vuoro: number) => VaiheenAani)>> = {
  mittari: alku('loyly', 0.55, 1700), eniten: alku('nauru', 0.4, 1700), sutkaus: alku('nappaimet', 0.6, 1600), huijari: alku('hiipii', 0.5, 2100), vakooja: alku('hiipii2', 0.5, 2100),
  peitesanat: alku('morse1', 0.35, 2500), koodikuvat: alku('morse1', 0.35, 2500), koodipari: alku('morse1', 0.35, 2500),
  lahin: alku('rummut', 0.45, 1500), kummitus: alku('pollo', 0.45, 1700), harakka: alku('harakka', 0.45, 1000), tasovisa: alku('koulukello', 0.4, 1600), suurennus: alku('kamera', 0.6, 600),
  kartta: (vuoro) => alku(kiertaen(['laiva', 'juna', 'aallot'], vuoro), 0.5, 2200), porukka: alku('kaato', 0.6, 2000), ihmissusi: alku('susi', 0.5, 2800), potypuhe: alku('boing', 0.45, 1000),
  puhelin: alku('puhelin', 0.4, 1200), aalto: alku('harppu', 0.5, 1500), saanto: alku('lukko', 0.7, 1500), samavihje: alku('gong', 0.45, 1000), pommi: alku('sytytys', 0.45, 1900), kolme: alku('pilli', 0.4, 1100), sammakko: alku('kvaak', 0.5, 1300), hukkasana: alku('sirkat', 0.45, 1700), vaisto: alku('gong', 0.45, 1300), kuutamo: alku('sytytys', 0.35, 1900), syvyys: alku('aallot', 0.5, 2200), pokka: alku('kaato', 0.5, 2000), kaappi: alku('lukko', 0.7, 1500), karkuri: alku('hiipii', 0.5, 2100), hiiri: alku('hiipii', 0.5, 2100), apinoi: alku('nauru', 0.4, 1700), kymppi: alku('rummut', 0.45, 1500), sahke: alku('morse1', 0.35, 2500), lonkero: alku('aallot', 0.5, 2200),
};
function alku(n: Tehoste, voima: number, puhe: number): VaiheenAani {
  return { soi: [[n, voima]], puhe };
}

const HILJAA = 0.4;
/** kysymyksiä ei lueta ääneen: motellista kuuluu silloin jotain vaimeaa, joka kerralla eri ääni */
const TAUSTALTA: Tehoste[] = ['kuiskaus1', 'pollo', 'askeleet', 'kuiskaus2', 'ovi', 'ukkonen', 'kuiskaus3', 'varis'];
const KELLARISTA: Tehoste[] = ['askeleet', 'kuiskaus4', 'koputus'];
function kiertaen(l: readonly Tehoste[], i: number): Tehoste {
  return l[i % l.length];
}

/** Mitä vaiheen alussa kuuluu ja kuinka monta millisekuntia kertoja odottaa ennen puhetta. null = ei omaa ääntä. vuoro vaihtelee ääniä. */
export function vaiheenAani(v: Record<string, any>, vuoro = 0): VaiheenAani | null {
  switch (v.kind) {
    case 'l-veri-varoitus': return { soi: [['kello', 0.9]], puhe: 2200 };
    case 'intro': {
      if (v.mode === 'verivisa') return { soi: [['ukkonen', 0.8]], puhe: 1600 };
      const a = ALUT[v.mode as LeiriModeId];
      return typeof a === 'function' ? a(vuoro) : (a ?? null);
    }
    // kiuas sihahtaa, kun mittari aukeaa
    case 'l-mittari-reveal': return { soi: [['loyly', 0.25]], puhe: 0, lisaksi: true };
    case 'l-eniten-reveal': case 'l-sutkaus-reveal': return { soi: [['taputus', 0.35, 400]], puhe: 0, lisaksi: true };
    case 'l-huijari-vote': case 'l-vakooja-vote': case 'l-hukka-hukat': case 'l-hukka-aanestys': return { soi: [['rummut', 0.4]], puhe: 1500 };
    // vakoojan arvaus naputetaan sähkeenä, ja kertoja odottaa tulosta; merkkiääni kuuluu tuloksen kohdalla (sounds.ts)
    case 'l-vakooja-reveal': return v.arvaus ? { soi: [[kiertaen(['morse2', 'morse3', 'morse4'], vuoro), 0.45, 150]], puhe: SAHKE_MS + 300, lisaksi: true } : null;
    case 'l-lahin-bet': return { soi: [['kolikot', 0.4]], puhe: 1200 };
    // uusi vihje on tulossa: vaimea sähkötys, joka väistää edellisen arvauksen merkkiääntä
    case 'l-peite-vihje': case 'l-pari-vihje': return { soi: [[kiertaen(['morse2', 'morse3', 'morse4'], vuoro), 0.18, v.viime ? 700 : 200]], puhe: 0, lisaksi: true };
    case 'l-harakka-ask': return { soi: [['harakka', 0.45]], puhe: 1000 };
    case 'l-suurennus': return { soi: [['kamera', 0.6]], puhe: 400 };
    // Kummitusmökissä äänet ovat kevyitä: ovi natisee ja lopussa soi harppu
    case 'l-ovi': return { soi: [['natina', 0.45]], puhe: 1500 };
    case 'l-pako-loppu': return { soi: [['harppu', 0.5]], puhe: 0, lisaksi: true };
    // kvaakahdus kuuluu vasta, kun televisiossa näkyy sammakko
    case 'l-sammakko-hups': return { soi: [['kvaak', 0.55, 1100]], puhe: 0, lisaksi: true };
    // hiljaisuus päättyy samaan ääneen, josta se alkoi
    case 'l-vaisto-loppu': return { soi: [['gong', 0.4]], puhe: 0, lisaksi: true };
    // kertoja odottaa, että nopat on laskettu ruudulla
    case 'l-pokka-tulos': return { soi: [['rummut', 0.35]], puhe: 1500, lisaksi: true };
    case 'l-kaappi-auki': return { soi: [['lukko', 0.7]], puhe: 1300, lisaksi: true };
    case 'l-karkuri-tulos': return v.loytaja ? null : { soi: [['harppu', 0.45]], puhe: 1300 };
    case 'l-karkuri-piilo': return v.index ? { soi: [['hiipii', 0.4]], puhe: 1800 } : null;
    case 'l-apinoi-tulos': return v.onnistui ? { soi: [['taputus', 0.35, 300]], puhe: 300, lisaksi: true } : null;
    case 'l-kymppi-tulos': return { soi: [['taputus', 0.35]], puhe: 0, lisaksi: true };
    // sähkeet saapuvat
    case 'l-sahke-arvaus': return { soi: [[kiertaen(['morse2', 'morse3', 'morse4'], vuoro), 0.3]], puhe: 1700 };
    case 'l-lonkero-tulos': return { soi: [['gong', 0.4]], puhe: 900, lisaksi: true };
    case 'l-tikki-loppu': return v.onnistui ? { soi: [['harppu', 0.45]], puhe: 0, lisaksi: true } : null;
    case 'l-sammakko-loppu': return { soi: [['harppu', 0.45]], puhe: 0, lisaksi: true };
    case 'l-susi-yo': return { soi: [[kiertaen(['susi', 'pollo', 'sirkat'], vuoro), 0.5]], puhe: 2400 };
    // kukko kiekuu, kun kaikki ovat tallella; varis raakkuu, kun joku on viety
    case 'l-susi-aamu': return { soi: [v.uhri ? ['varis', 0.6] : ['kukko', 0.4]], puhe: 2000 };
    case 'l-susi-tuomio': return { soi: [['kello', 0.6]], puhe: 1800 };
    case 'podium': return v.juhlittu ? null : { soi: [['taputus', 0.4, 300]], puhe: 0, lisaksi: true };
    case 'l-veri-alku': return { soi: [['urut', 0.75]], puhe: 3700 };
    // uuden tehtävän Isäntä esittelee: kolme koputusta ensin
    case 'l-veri-kysymys': return v.say ? { soi: [['koputus', 0.6]], puhe: 1400 } : { soi: [[kiertaen(TAUSTALTA, vuoro + String(v.prompt ?? '').length), HILJAA]], puhe: 0 };
    case 'l-veri-vastaus': return v.kellarissa?.length ? { soi: [['ovi', 0.8]], puhe: 2000 } : null;
    case 'l-veri-ansa': return { soi: [['koputus', 0.7]], puhe: 1500 };
    case 'l-veri-koe': return { soi: [[kiertaen(KELLARISTA, vuoro), 0.6]], puhe: 1500 };
    case 'l-veri-aanestys': return { soi: [['sydan', 0.8]], puhe: 1000 };
    case 'l-veri-tulos': {
      const kohtalot = Object.values((v.kohtalot ?? {}) as Record<string, { elossa: boolean; sormi?: number }>);
      if (kohtalot.some((k) => !k.elossa)) return { soi: [[vuoro % 2 ? 'kirkaisu3' : 'kirkaisu1', 0.75], ['kello', 0.5, 1900]], puhe: 3100 };
      // kirves osuu pöytään samalla hetkellä kuin ruudulla
      if (kohtalot.some((k) => k.sormi !== undefined)) return { soi: [['kirves', 1], ['kirkaisu2', 0.6, 750]], puhe: 2500 };
      return null;
    }
    case 'l-veri-ovi': return { soi: [['ovi', 0.9], ['ukkonen', 0.6, 2700]], puhe: 2400 };
    case 'l-veri-pako': return { soi: [['sydan', 0.6]], puhe: 0 };
    case 'l-veri-pako-tulos': return v.vaihdot?.length ? { soi: [['aave', 0.7]], puhe: 1700 } : { soi: [['askeleet', 0.5]], puhe: 0 };
    case 'l-veri-loppu': return { soi: [['kellot', 0.8]], puhe: 2600 };
    default: return null;
  }
}

const avain = (n: Tehoste) => `t-${n}`;
const saatavilla = (k: VaiheenAani | null) => !!k && !AUTOMAATTI && !isMuted() && k.soi.every(([n]) => onValmis(avain(n)));
/** Kuinka kauan puhe odottaa tehostetta. 0, jos tehoste ei soi. */
export const tehosteviive = (v: Record<string, any>): number => {
  const k = vaiheenAani(v);
  return saatavilla(k) ? k!.puhe : 0;
};

const puskurit = new Map<Tehoste, Promise<AudioBuffer | null>>();
function lataa(n: Tehoste): Promise<AudioBuffer | null> {
  const vanha = puskurit.get(n);
  if (vanha) return vanha;
  const p = lataaAani(avain(n))
    .then(async (b) => (b ? await aanikonteksti().decodeAudioData(await b.arrayBuffer()) : null))
    .catch(() => null)
    .then((b) => {
      if (!b) puskurit.delete(n);
      return b;
    });
  puskurit.set(n, p);
  return p;
}
/** Haetaan yksitellen etukäteen, jotta äänet osuvat ruudun tapahtumiin: tämän pelin äänet ja seuraavan pelin alku. */
export async function esilataaTehosteet(peli: string | undefined, seuraava?: string): Promise<void> {
  if (AUTOMAATTI) return;
  await luetteloLadattu;
  const omat = PELIN_AANET[peli as LeiriModeId] ?? [];
  const tuleva = PELIN_AANET[seuraava as LeiriModeId] ?? [];
  for (const n of new Set([...omat, ...tuleva.slice(0, 3), 'taputus' as const])) if (onValmis(avain(n))) await lataa(n);
}

let soivat: GainNode[] = [];
/** Vaiheen oma ääni. Edellisen vaiheen ääni häipyy alta. Palauttaa false, jos tavallinen merkkiääni soi: äänitettä ei ole tai molemmat kuuluvat asiaan. */
export function soitaTehoste(v: Record<string, any>, vuoro: number): boolean {
  const k = vaiheenAani(v, vuoro);
  if (!saatavilla(k)) return false;
  soita(k!.soi);
  return !k!.lisaksi;
}
/** Voittaja selvisi palkintojenjaossa. */
export const taputukset = () => {
  if (!AUTOMAATTI && !isMuted() && onValmis(avain('taputus'))) soita([['taputus', 0.3, 300]]);
};
function soita(soi: Soitto[]) {
  const c = aanikonteksti();
  if (c.state !== 'running') return;
  for (const g of soivat) g.gain.setTargetAtTime(0, c.currentTime, 0.12);
  soivat = [];
  const alku = c.currentTime + 0.02;
  const omat = soivat;
  for (const [n, voima, viive = 0] of soi)
    void lataa(n).then((b) => {
      const hetki = Math.max(alku + viive / 1000, c.currentTime);
      // verkko oli hidas tai vaihe ehti vaihtua: myöhässä soiva kirkaisu ei kuuluisi enää mihinkään
      if (!b || soivat !== omat || isMuted() || hetki - alku - viive / 1000 > 1) return;
      const g = c.createGain();
      g.gain.value = voima;
      const s = c.createBufferSource();
      s.buffer = b;
      s.connect(g).connect(c.destination);
      s.start(hetki);
      omat.push(g);
    });
}
/** Äänet pois: mykistys tai peli loppui kesken. */
export function tehosteetVaiti() {
  if (!soivat.length) return;
  const c = aanikonteksti();
  for (const g of soivat) g.gain.setTargetAtTime(0, c.currentTime, 0.05);
  soivat = [];
}
