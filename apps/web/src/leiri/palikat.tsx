import { omaKuva, type KuvaNimi } from './kuvat.tsx';
import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { luettele, type GameState, type LeiriModeId } from '@halina/engine';
import { PeliTunnus } from './pelikuvat.tsx';
import { t } from '../i18n/fi.ts';
import { Ikoni, type Leirit } from './osat.tsx';

export type V = Record<string, any>;
export interface C {
  v: V;
  g: GameState;
  leirit: Leirit;
  /** ajastetun vaiheen kulunut aika ja kesto (Suurennuslasi) */
  aika?: { kulunut: number; kesto: number };
  /** laitteiden tähän asti lähettämät vastaukset: vain niihin, jotka saavat näkyä kesken vaiheen */
  syotteet?: Record<string, { value: unknown }>;
  /** ketä odotetaan ja huoneen koodi: koko ruudun kuvapöydässä nämä ovat vuorossa olevan puolen laidassa */
  tilanne?: ReactNode;
}
export const luku = (n: number) => n.toLocaleString('fi-FI');
export const jaNimet = (ids: string[], l: Leirit) => luettele(ids.map((x) => l[x].name));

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

/** Pelaajan nimi otsikossa: yhtä iso kuin otsikon teksti. */
export const Nimi = ({ children }: { children: ReactNode }) => <span className="inline-block rounded-full bg-paperi px-[.5em] py-[.04em] text-muste [text-shadow:none]">{children}</span>;

export const Rasti = ({ className = 'h-6 w-6' }: { className?: string }) => (
  <svg viewBox="0 0 32 32" aria-hidden className={`shrink-0 ${className}`}><path d="M5 17.5 12.5 25 27 8" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** Oikea vastaus: ruudun isoin ja kirkkain asia, joka näkyy samanlaisena joka pelissä. */
export function Vastaus({ children, kuva, lahikuva, otsikko = t.oikeaVastaus, lisa, tiivis = false }: { children: ReactNode; kuva?: string; /** kuvan tilalla näytettävä sisältö */ lahikuva?: ReactNode; otsikko?: ReactNode; lisa?: ReactNode; tiivis?: boolean }) {
  return (
    <motion.div data-testid="oikea-vastaus" initial={{ scale: 0.75, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }} className="flex max-w-full flex-col items-center">
      <span className={`z-10 flex items-center gap-2.5 rounded-full bg-good font-extrabold text-muste shadow-lg ${tiivis ? '-mb-3 px-4 py-0.5 text-lg @3xl:text-2xl' : '-mb-4 px-6 py-1 text-xl @3xl:-mb-5 @3xl:text-4xl'}`}><Rasti className={tiivis ? 'h-5 w-5 @3xl:h-6 @3xl:w-6' : 'h-6 w-6 @3xl:h-9 @3xl:w-9'} />{otsikko}</span>
      <div className={`kortti flex max-w-full items-center justify-center outline-[6px] outline-good @3xl:outline-8 ${tiivis ? 'gap-4 px-6 pt-5 pb-3' : 'gap-5 px-8 pt-7 pb-5 @3xl:gap-8 @3xl:px-12 @3xl:pt-9 @3xl:pb-7'}`}>
        {lahikuva || (kuva && <Ikoni n={kuva} className={tiivis ? 'h-14 w-14 @3xl:h-20 @3xl:w-20' : 'h-20 w-20 @3xl:h-36 @3xl:w-36'} />)}
        <span className="min-w-0">
          <span className={`block text-center leading-[1.05] font-extrabold text-balance ${tiivis ? 'text-2xl @3xl:text-5xl' : typeof children === 'string' && children.length > 16 ? 'text-3xl @3xl:text-6xl' : 'text-4xl @3xl:text-7xl'}`}>{children}</span>
          {lisa && <span className="mt-2 block text-center text-lg leading-tight font-bold text-balance opacity-85 @3xl:text-3xl">{lisa}</span>}
        </span>
      </div>
    </motion.div>
  );
}

/** Iso kuva ja otsikko odotusruutuihin, joissa pelaajat tekevät jotain puhelimella. */
export const Tehtava = ({ kuva, oma, peli, otsikko, children }: { kuva: string; /** pelin oma logo siluetin tilalle */ peli?: LeiriModeId; /** oma kuva siluetin tilalle */ oma?: KuvaNimi; otsikko: ReactNode; children?: ReactNode }) => (
  <>
    {oma && omaKuva(oma) ? <motion.img src={omaKuva(oma)} alt="" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }} className="h-44 w-auto drop-shadow-2xl @3xl:h-72" /> : peli ?
    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }}><PeliTunnus m={peli} className="h-40 w-40 drop-shadow-2xl @3xl:h-64 @3xl:w-64" /></motion.div> :
    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }} className="kortti grid h-40 w-40 place-items-center !rounded-full @3xl:h-60 @3xl:w-60">
      <Ikoni n={kuva} className="h-24 w-24 @3xl:h-36 @3xl:w-36" />
    </motion.div>}
    <Otsikko>{otsikko}</Otsikko>
    {children && <Ohje>{children}</Ohje>}
  </>
);
