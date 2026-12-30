import { lataaAani } from './aanivarasto.ts';
import { aanikonteksti, AUTOMAATTI, isMuted } from './sound.ts';
import { luetteloLadattu, onValmis } from './valmiitAanet.ts';

/**
 * Kuoppajaisvisan kauhuäänet: kello, narina, kirkaisu, kuiskinta… Ne tulevat kertojan äänitteiden mukana kansiosta puhe/
 * (docs/PUHE.md) ja soivat kerran vaiheen alussa, eivät koskaan taustalla koko ajan. Jos äänitettä ei ole, peli käyttää
 * laskettua ääntä (sound.ts).
 */
export const TEHOSTEET = [
  'kello', 'kellot', 'ovi', 'askeleet', 'koputus', 'kirves', 'ukkonen', 'sydan', 'urut', 'pollo', 'varis', 'aave',
  'kirkaisu1', 'kirkaisu2', 'kirkaisu3', 'kuiskaus1', 'kuiskaus2', 'kuiskaus3', 'kuiskaus4',
] as const;
export type Tehoste = (typeof TEHOSTEET)[number];
/** nimi, voimakkuus 0–1 ja alkuviive millisekunteina */
export type Soitto = [nimi: Tehoste, voima: number, viive?: number];

const HILJAA = 0.4;
/** kysymyksiä ei lueta ääneen: motellista kuuluu silloin jotain vaimeaa, joka kerralla eri ääni */
const TAUSTALTA: Tehoste[] = ['kuiskaus1', 'pollo', 'askeleet', 'kuiskaus2', 'ovi', 'ukkonen', 'kuiskaus3', 'varis'];
const KELLARISTA: Tehoste[] = ['askeleet', 'kuiskaus4', 'koputus'];
const kiertaen = (l: readonly Tehoste[], i: number): Tehoste => l[i % l.length];

/** Mitä vaiheen alussa kuuluu ja kuinka monta millisekuntia Isäntä odottaa ennen puhetta. null = ei omaa kauhuääntä. vuoro vaihtelee ääniä. */
export function kauhu(v: Record<string, any>, vuoro = 0): { soi: Soitto[]; puhe: number } | null {
  switch (v.kind) {
    case 'l-veri-varoitus': return { soi: [['kello', 0.9]], puhe: 2200 };
    case 'intro': return v.mode === 'verivisa' ? { soi: [['ukkonen', 0.8]], puhe: 1600 } : null;
    case 'l-veri-alku': return { soi: [['urut', 0.75]], puhe: 3700 };
    case 'l-veri-kysymys': return { soi: [[kiertaen(TAUSTALTA, Number(v.index) || 0), HILJAA]], puhe: 0 };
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
const saatavilla = (k: ReturnType<typeof kauhu>) => !!k && !AUTOMAATTI && !isMuted() && k.soi.every(([n]) => onValmis(avain(n)));
/** Kuinka kauan puhe odottaa tehostetta. 0, jos tehoste ei soi. */
export const kauhuviive = (v: Record<string, any>): number => {
  const k = kauhu(v);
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
/** Haetaan pelin alussa yksitellen, jotta äänet osuvat ruudun tapahtumiin. */
export async function esilataaTehosteet(): Promise<void> {
  if (AUTOMAATTI) return;
  await luetteloLadattu;
  for (const n of TEHOSTEET) if (onValmis(avain(n))) await lataa(n);
}

let soivat: GainNode[] = [];
/** Vaiheen kauhuääni. Edellisen vaiheen ääni häipyy alta. Palauttaa false, jos äänitettä ei ole. */
export function soitaKauhu(v: Record<string, any>, vuoro: number): boolean {
  const k = kauhu(v, vuoro);
  if (!saatavilla(k)) return false;
  const c = aanikonteksti();
  if (c.state !== 'running') return true;
  for (const g of soivat) g.gain.setTargetAtTime(0, c.currentTime, 0.12);
  soivat = [];
  const alku = c.currentTime + 0.02;
  const omat = soivat;
  for (const [n, voima, viive = 0] of k!.soi)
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
  return true;
}
/** Äänet pois: mykistys tai peli loppui kesken. */
export function kauhuVaiti() {
  if (!soivat.length) return;
  const c = aanikonteksti();
  for (const g of soivat) g.gain.setTargetAtTime(0, c.currentTime, 0.05);
  soivat = [];
}
