import type { ReactNode } from 'react';
import { luettele, type GameState } from '@halina/engine';
import { Avatar, initials } from '../components/ui.tsx';
import { HAHMOJA_ON } from '../lib/hahmot.ts';
import { AVATARS } from '../lib/shared.ts';
import type { V } from './palikat.tsx';

/** Kuoppajaisvisan televisionäkymien yhteiset osat. */

export interface Vieras { uid: string; raha: number; kuollut: boolean; sormet: number[] }
export const vakiOf = (v: V) => (v.vaki ?? []) as Vieras[];
export const nimet = (g: GameState, ids: readonly string[]) => luettele(ids.map((u) => g.players[u]?.name ?? ''));

/** Pelin otsikko: kapea ja iso, tehtävän nimi verenpunaisena. */
export const Iso = ({ children, className = 'text-4xl @3xl:text-6xl @7xl:text-7xl' }: { children: ReactNode; className?: string }) => (
  <h1 className={`varjo max-w-[88rem] text-center font-display leading-[1.08] text-balance ${className}`}>{children}</h1>
);
export const Teksti = ({ children }: { children: ReactNode }) => <p className="varjo max-w-6xl text-center text-xl leading-snug font-semibold text-balance @3xl:text-[1.75rem]">{children}</p>;
/** Isännän repliikki kirjoituskoneella. */
export const Repliikki = ({ children, className = 'text-2xl @3xl:text-4xl' }: { children: ReactNode; className?: string }) => <p className={`varjo kirjoituskone leading-snug text-balance text-paperi ${className}`}>{children}</p>;
export const Lappu = ({ children, className = '' }: { children: ReactNode; className?: string }) => <span className={`kortti kirjoituskone inline-block px-4 pt-2 pb-1.5 leading-tight ${className}`}>{children}</span>;

/** Vieraan kuva: elävä lämpimänä, aave kalpeana ja vainaja ristin takana. */
export const Muotokuva = ({ g, uid, kuollut, className = 'h-16 w-16' }: { g: GameState; uid: string; kuollut: boolean; className?: string }) => {
  const p = g.players[uid];
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-sm ${kuollut ? 'bg-[#1b2524]' : 'bg-[#4a2f22]'} ${className}`}>
      {!HAHMOJA_ON && <span aria-hidden className="absolute inset-0 grid place-items-center font-display leading-none [container-type:size]" style={kuollut ? { background: '#26312f', color: '#8fa3a0' } : { background: `color-mix(in oklab, ${AVATARS[p?.avatar ?? ''] ?? '#8a6a52'} 62%, #17110e)`, color: '#f3e8d2' }}><span style={{ fontSize: '52cqh' }}>{initials(p?.name)}</span></span>}
      {HAHMOJA_ON && <span className="absolute inset-[4%]" style={{ filter: kuollut ? 'grayscale(1) brightness(.75) contrast(1.1)' : 'saturate(.75) contrast(1.08)', opacity: kuollut ? 0.6 : 1 }}><Avatar id={p?.avatar ?? ''} name={p?.name} size="taysi" /></span>}
      {kuollut && <svg viewBox="0 0 40 40" aria-hidden className="absolute inset-0 h-full w-full"><path d="M5 7 35 34M34 5 7 35" stroke="#c3190f" strokeWidth="3.4" strokeLinecap="round" opacity=".9" /></svg>}
    </span>
  );
};
