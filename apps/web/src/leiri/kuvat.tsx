import { Ikoni } from './osat.tsx';

/** Käyttäjän omat hahmot ja esineet (kansio kuvat/, tuodaan skriptillä scripts/logot.py). Selaindemossa ne ovat tyhjiä. */
const tiedostot = import.meta.glob('./kuvat/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export type KuvaNimi = 'susi' | 'tietaja' | 'tonttu' | 'kaksonen' | 'narri' | 'naapuri' | 'mokkilainen' | 'pommi' | 'pommi-purettu' | 'pommi-rajahti' | 'kummitus-nappaa';
export const omaKuva = (n: KuvaNimi): string | undefined => tiedostot[`./kuvat/${n}.webp`] || undefined;

/** Oma kuva, tai siluetti, jos kuvaa ei ole. */
export function Kuva({ n, ikoni, className = '', ikoniin = className }: { n: KuvaNimi; ikoni: string; className?: string; /** siluetin luokat, jos ne eroavat kuvan luokista */ ikoniin?: string }) {
  const src = omaKuva(n);
  return src ? <img src={src} alt="" draggable={false} className={`object-contain ${className}`} /> : <Ikoni n={ikoni} className={ikoniin} />;
}
