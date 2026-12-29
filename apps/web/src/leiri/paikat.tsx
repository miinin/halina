import { useState } from 'react';
import type { PaikkaItem } from '@halina/engine';
import { Ikoni } from './osat.tsx';

/**
 * Vakoojan paikkojen kuvat: src/assets/paikat/<tunnus>.webp (tai .jpg, .png). Tiedosto riittää, koodia ei tarvitse
 * muuttaa. Ohje ja nimet: src/assets/paikat/LUEMINUT.md. Jos kuvaa ei ole, paikalla näkyy siluetti.
 */
const TIEDOSTOT = import.meta.glob('../assets/paikat/*.{webp,jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const KUVAT = Object.fromEntries(Object.entries(TIEDOSTOT).map(([p, url]) => [p.split('/').pop()!.replace(/\.\w+$/, '').toLowerCase(), url]));

/** Luetteloihin ja television kuvanauhaan riittää kolmasosa tavuista (scripts/paikat.py). */
const PIENET = Object.fromEntries(Object.entries(import.meta.glob<string>('../assets/paikat/pieni/*.webp', { eager: true, query: '?url', import: 'default' })).map(([p, url]) => [p.split('/').pop()!.replace(/\.\w+$/, ''), url]));

const kuvaOf = (id: string, pieni = false): string | undefined => (pieni && PIENET[id.replace(/^paikka-/, '')]) || KUVAT[id.replace(/^paikka-/, '')];
export const haeKuva = (id: string) => {
  const url = kuvaOf(id);
  if (url) new Image().src = url;
};

export type Paikka = Pick<PaikkaItem, 'id' | 'nimi' | 'pic'>;
const VARIT = ['#c98a5a', '#6f9fa8', '#d9a441', '#7fa36b', '#c96f5a', '#5f8fb8'];

/**
 * Paikan kuva kokonaisena, aina 3:4. Leveys tai korkeus tulee ulkopuolelta. Nimi on kuvaan piirretyssä kyltissä,
 * joten sitä ei toisteta. Jos kuvaa ei ole tai sitä ei saada, näkyy siluetti ja nimi.
 */
export function PaikkaKuva({ p, className = '', laiska = false, koriste = false, pieni = false }: { p: Paikka; className?: string; /** monta kuvaa yhtä aikaa: kevyempi tiedosto riittää */ pieni?: boolean; /** nimi lukee jo kuvan vieressä tai napissa */ koriste?: boolean; /** haetaan vasta, kun kuva on tulossa näkyviin */ laiska?: boolean }) {
  const [rikki, setRikki] = useState<string>();
  const url = kuvaOf(p.id, pieni);
  const kuva = url === rikki ? undefined : url;
  const vari = VARIT[[...p.id].reduce((a, c) => a + c.charCodeAt(0), 0) % VARIT.length];
  return (
    <span className={`@container relative block aspect-[3/4] shrink-0 overflow-hidden text-muste ${className}`} style={{ background: `linear-gradient(180deg, #fff6e6, ${vari})` }}>
      {kuva
        ? <img src={kuva} alt={koriste ? '' : p.nimi} loading={laiska ? 'lazy' : undefined} decoding="async" draggable={false} onError={() => setRikki(kuva)} className="absolute inset-0 h-full w-full object-cover" />
        : <span className="absolute inset-0 flex flex-col items-center justify-center gap-[6cqw] p-[5cqw] text-center text-[10cqw] leading-tight font-extrabold"><Ikoni n={p.pic} className="h-[45cqw] w-[45cqw]" />{p.nimi}</span>}
    </span>
  );
}

/** Kuva niin isona kuin se kokonaisena mahtuu ympäröivään laatikkoon. */
export const SovitettuKuva = ({ p, className = '' }: { p: Paikka; className?: string }) => (
  <span className="grid min-h-0 w-full flex-1 place-items-center [container-type:size]">
    <span className="block w-[min(100cqw,75cqh)]"><PaikkaKuva p={p} className={`w-full ${className}`} /></span>
  </span>
);

/** Sama kuva sumeana taustana: kuva jatkuu ruudun reunoihin asti. */
export function KuvaTausta({ p }: { p: Paikka }) {
  const url = kuvaOf(p.id);
  return url ? <img src={url} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full scale-125 object-cover opacity-55 blur-2xl" /> : null;
}
