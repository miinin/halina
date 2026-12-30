import { AUTOMAATTI } from './sound.ts';

/**
 * Luettelo kertojan valmiista äänistä. Äänet ovat palvelimella kansiossa puhe/ ja luettelo kertoo, mitä siellä on.
 * Ilman luetteloa (esim. yhden tiedoston demo) mitään ei lueta ääneen.
 */
const KANSIO = `${import.meta.env.BASE_URL}puhe/`;
let avaimet: ReadonlySet<string> = new Set();
const kuuntelijat = new Set<() => void>();

export const onValmis = (avain: string) => avaimet.has(avain);
export const valmiitaOn = () => avaimet.size > 0;
/** Kasvata, kun samoja lauseita äänitetään uudestaan: selain pitää vanhat äänet muistissa viikon. */
const VERSIO = 2;
export const aanenOsoite = (avain: string) => `${KANSIO}${avain}.mp3?v=${VERSIO}`;
export function kuunteleValmiita(fn: () => void): () => void {
  kuuntelijat.add(fn);
  return () => void kuuntelijat.delete(fn);
}

/** Ladataan heti sivun auetessa: napin painalluksesta alkava puhe ei saa jäädä odottamaan. Ratkeaa aina. */
export const luetteloLadattu: Promise<void> =
  AUTOMAATTI || typeof window === 'undefined' || !location.protocol.startsWith('http')
    ? Promise.resolve()
    : fetch(`${KANSIO}avaimet.json`, { priority: 'high' })
        .then((r) => (r.ok && r.headers.get('content-type')?.includes('json') ? r.json() : []))
        .then((x: unknown) => {
          if (!Array.isArray(x)) return;
          avaimet = new Set(x.filter((k): k is string => typeof k === 'string'));
          kuuntelijat.forEach((f) => f());
        })
        .catch(() => {});
