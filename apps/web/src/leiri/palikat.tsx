import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import type { GameState } from '@halina/engine';
import { Ikoni, type Leirit } from './osat.tsx';

export type V = Record<string, any>;
export interface C {
  v: V;
  g: GameState;
  leirit: Leirit;
  /** ajastetun vaiheen kulunut aika ja kesto (Suurennuslasi) */
  aika?: { kulunut: number; kesto: number };
}
export const luku = (n: number) => n.toLocaleString('fi-FI');
export const jaNimet = (ids: string[], l: Leirit) => ids.map((x) => l[x].name).join(' ja ');

// ---------- rakennuspalikat ----------

/** Ruudun pääteksti. */
export const Otsikko = ({ children, pieni = false }: { children: ReactNode; pieni?: boolean }) => (
  <h1 className={`varjo max-w-6xl text-center leading-[1.08] font-extrabold text-balance ${pieni ? 'text-2xl @3xl:text-4xl' : 'text-3xl @3xl:text-5xl @7xl:text-6xl'}`}>{children}</h1>
);
export const Ohje = ({ children }: { children: ReactNode }) => <p className="varjo max-w-5xl text-center text-lg font-medium text-balance text-white/90 @3xl:text-[1.7rem] @3xl:leading-snug">{children}</p>;
export const Pilleri = ({ children }: { children: ReactNode }) => <div className="rounded-full bg-black/35 px-5 py-1.5 text-base font-bold @3xl:text-2xl">{children}</div>;

/** Valaistu kuvakortti. */
export function Kuvakortti({ kuva, nimi, koko = 'h-20 w-20', className = '' }: { kuva: string; nimi?: string; koko?: string; className?: string }) {
  return (
    <div className={`kortti flex flex-col items-center justify-center gap-1 px-2 py-3 ${className}`}>
      <Ikoni n={kuva} className={koko} />
      {nimi && <div className="text-center text-sm leading-tight font-bold @3xl:text-xl">{nimi}</div>}
    </div>
  );
}

/** Iso kuva ja otsikko odotusruutuihin, joissa pelaajat tekevät jotain puhelimella. */
export const Tehtava = ({ kuva, otsikko, children }: { kuva: string; otsikko: ReactNode; children?: ReactNode }) => (
  <>
    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }} className="kortti grid h-40 w-40 place-items-center !rounded-full @3xl:h-60 @3xl:w-60">
      <Ikoni n={kuva} className="h-24 w-24 @3xl:h-36 @3xl:w-36" />
    </motion.div>
    <Otsikko>{otsikko}</Otsikko>
    {children && <Ohje>{children}</Ohje>}
  </>
);
