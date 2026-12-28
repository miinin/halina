import type { ReactNode } from 'react';
import { KOODIPELIT, type LeiriModeId } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { runko, savy } from '../leiri/pelikuvat.tsx';

/**
 * Pelin juliste valikossa: logo, nimi, iskulause ja tiedot. Kaikki kortit ovat samankokoisia. Saman pelin muunnelmat
 * (Koodipelit) tunnistaa kortin yläreunan nauhasta, joten ne pysyvät samalla viivalla muiden kanssa.
 */
export function Juliste({ id, m, merkki, nimi, iskulause, tiedot, valittu = false, himmea = false, sarake, onValitse, children }: {
  id: string;
  /** puuttuu kokoelmalta */
  m?: LeiriModeId;
  merkki: ReactNode;
  nimi: string;
  iskulause: string;
  tiedot: ReactNode;
  valittu?: boolean;
  himmea?: boolean;
  /** saman pelin muunnelmat lukitaan sarakkeisiin 1–3, joten perhe on aina yhdellä rivillä (perheenPaikat) */
  sarake?: number;
  /** puuttuu, kun kortissa on omat napit (Kokeile-sivu) */
  onValitse?: () => void;
  children?: ReactNode;
}) {
  const perhe = !!m && KOODIPELIT.includes(m);
  const Kuori = onValitse ? 'button' : 'div';
  return (
    <li style={{ background: runko(savy(id)) }} data-kortti={id} data-himmea={himmea || undefined} data-perhe={perhe ? 'koodi' : undefined} className={`pelikortti relative flex flex-col overflow-hidden rounded-2xl ${sarake ? SARAKKEET[sarake - 1] : ''} ${valittu ? 'ring-3 ring-accent' : ''} ${himmea ? 'saturate-[0.45]' : ''}`}>
      <Kuori {...(onValitse ? { type: 'button' as const, 'aria-pressed': valittu, onClick: onValitse } : {})} className="flex w-full flex-1 flex-col text-center">
        {perhe && <span className="flex h-6 w-full items-center justify-center gap-1.5 bg-black/30 text-xs leading-none font-bold text-[#f3dcaa] [&_svg]:h-3.5 [&_svg]:w-3.5"><Icon.avain />{t.koodipelit.nimi}</span>}
        <span className={`relative block w-full ${perhe ? 'h-26' : 'h-32'} ${himmea ? 'opacity-45 grayscale' : ''}`}><span className="absolute inset-0">{merkki}</span></span>
        <span className="flex w-full flex-1 flex-col items-center px-2.5 pt-2.5 pb-3">
          <span className={`block text-lg leading-tight font-bold text-balance ${himmea ? 'opacity-55' : ''}`}>{nimi}</span>
          <span className={`mt-1 line-clamp-3 text-sm leading-snug text-balance text-white/80 ${himmea ? 'opacity-55' : ''}`}>{iskulause}</span>
          <span className="mt-auto flex justify-center pt-1">{tiedot}</span>
        </span>
      </Kuori>
      {children}
    </li>
  );
}

/** Vasta kolmen sarakkeen ruudukosta alkaen: puhelimessa perhe ei mahdu yhdelle riville. */
const SARAKKEET = ['@xl:col-start-1', '@xl:col-start-2', '@xl:col-start-3'];
/**
 * Muunnelmien sarakkeet. Perheen edelle jäävät aukot täytetään sen jälkeisillä peleillä, joten paikat lukitaan vain,
 * kun niitä on riittävästi. Muuten ruudukkoon jäisi reikiä.
 */
export function perheenPaikat(ryhmat: LeiriModeId[][]): Partial<Record<LeiriModeId, number>> {
  const i = ryhmat.findIndex((r) => r.length > 1);
  if (i < 0 || ryhmat.slice(i + 1).flat().length < 5) return {};
  return Object.fromEntries(ryhmat[i].map((m, k) => [m, k + 1]));
}

/** Julisteiden ruudukko: sarakkeet tilan mukaan. Vanhempi on @container. */
export const JULISTERUUDUKKO = 'grid grid-flow-dense grid-cols-2 gap-3 @xl:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-6';
