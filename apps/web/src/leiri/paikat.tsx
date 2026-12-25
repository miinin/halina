import { useState } from 'react';
import type { PaikkaItem } from '@halina/engine';
import { Ikoni } from './osat.tsx';

/**
 * Vakoojan paikkojen kuvat: src/assets/paikat/<tunnus>.webp (tai .jpg, .png). Tiedosto riittää, koodia ei tarvitse
 * muuttaa. Ohje ja nimet: src/assets/paikat/LUEMINUT.md. Jos kuvaa ei ole, paikalla näkyy siluetti.
 */
const TIEDOSTOT = import.meta.glob('../assets/paikat/*.{webp,jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const KUVAT = Object.fromEntries(Object.entries(TIEDOSTOT).map(([p, url]) => [p.split('/').pop()!.replace(/\.\w+$/, '').toLowerCase(), url]));

const kuvaOf = (id: string): string | undefined => KUVAT[id.replace(/^paikka-/, '')];
export const haeKuva = (id: string) => {
  const url = kuvaOf(id);
  if (url) new Image().src = url;
};

export type Paikka = Pick<PaikkaItem, 'id' | 'nimi' | 'pic'>;
const VARIT = ['#c98a5a', '#6f9fa8', '#d9a441', '#7fa36b', '#c96f5a', '#5f8fb8'];

/** Paikan kuva ja nimi. Koko tulee ulkopuolelta. Rivi: nimi mahtuu aina yhdelle riville, ja kuva saa kaiken muun tilan. */
export function PaikkaKuva({ p, className = '', teksti = 'text-base', ikoni = 'h-12 w-12', rivi = false }: { p: Paikka; className?: string; teksti?: string; ikoni?: string; rivi?: boolean }) {
  // jos kuvaa ei saada (yhteys poikki, vanha versio), näkyy siluetti eikä tyhjä kohta
  const [rikki, setRikki] = useState<string>();
  const url = kuvaOf(p.id);
  const kuva = url === rikki ? undefined : url;
  const vari = VARIT[[...p.id].reduce((a, c) => a + c.charCodeAt(0), 0) % VARIT.length];
  return (
    <span className={`relative flex flex-col overflow-hidden text-muste ${rivi ? '@container rounded-md' : 'rounded-xl shadow-lg'} ${className}`} style={{ background: `linear-gradient(180deg, #fff6e6, ${vari})` }}>
      {kuva ? <span className="relative min-h-0 flex-1"><img src={kuva} alt="" onError={() => setRikki(kuva)} className="absolute inset-0 h-full w-full object-cover object-[50%_50%]" /></span> : <span className="grid min-h-0 flex-1 place-items-center"><Ikoni n={p.pic} className={ikoni} /></span>}
      {rivi
        ? <span className="bg-paperi text-center font-extrabold whitespace-nowrap" style={{ fontSize: `min(10.5cqw, ${(178 / p.nimi.length).toFixed(2)}cqw)`, lineHeight: '13.5cqw' }}>{p.nimi}</span>
        : <span className={`relative mt-auto bg-paperi/95 px-1 py-0.5 text-center leading-tight font-extrabold ${teksti}`}>{p.nimi}</span>}
    </span>
  );
}
