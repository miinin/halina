import { useLayoutEffect, useState, type ReactNode } from 'react';
import { KOODIPELIT, onK18, type LeiriModeId } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { runko, savy } from '../leiri/pelikuvat.tsx';

/**
 * Pelin juliste valikossa: logo, nimi, iskulause ja tiedot. Kaikki kortit ovat samankokoisia. Saman pelin muunnelmat
 * (Koodipelit) tunnistaa kulman yli kulkevasta nauhasta, joten kortit ovat muuten samanlaisia.
 */
export function Juliste({ id, m, merkki, nimi, iskulause, tiedot, valittu = false, himmea = false, onValitse, children }: {
  id: string;
  /** puuttuu kokoelmalta */
  m?: LeiriModeId;
  merkki: ReactNode;
  nimi: string;
  iskulause: string;
  tiedot: ReactNode;
  valittu?: boolean;
  himmea?: boolean;
  /** puuttuu, kun kortissa on omat napit (Kokeile-sivu) */
  onValitse?: () => void;
  children?: ReactNode;
}) {
  const perhe = !!m && KOODIPELIT.includes(m);
  const Kuori = onValitse ? 'button' : 'div';
  return (
    <li style={{ background: runko(savy(id)) }} data-kortti={id} data-himmea={himmea || undefined} data-perhe={perhe ? 'koodi' : undefined} className={`pelikortti relative flex flex-col overflow-hidden rounded-2xl ${valittu ? 'ring-3 ring-accent' : ''} ${himmea ? 'saturate-[0.45]' : ''}`}>
      <Kuori {...(onValitse ? { type: 'button' as const, 'aria-pressed': valittu, onClick: onValitse } : {})} className="flex w-full flex-1 flex-col text-center">
        {perhe && <Koodinauha />}
        {m && onK18(m) && <Ikaraja />}
        <span className={`relative block aspect-[7/5] min-h-32 w-full ${himmea ? 'opacity-45 grayscale' : ''}`}><span className="absolute inset-0">{merkki}</span></span>
        <span className="flex w-full flex-1 flex-col items-center px-2.5 pt-2.5 pb-3">
          <span className={`block text-lg leading-tight font-bold text-balance ${himmea ? 'opacity-85' : ''}`}>{nimi}</span>
          <span className={`mt-1 line-clamp-3 text-sm leading-snug text-balance text-white/85 ${himmea ? 'opacity-90' : ''}`}>{iskulause}</span>
          <span className="mt-auto flex justify-center pt-1">{tiedot}</span>
        </span>
      </Kuori>
      {children}
    </li>
  );
}

/** Koodipelit-perheen nauha kortin vasemman yläkulman yli. Kortin pitää olla relative ja overflow-hidden. */
export const Koodinauha = () => (
  <span className="pointer-events-none absolute top-5 -left-9 z-10 w-32 -rotate-45 bg-[#b4503c] py-0.5 text-center text-[11px] leading-4 font-bold text-white shadow-md">{t.koodipelit.nimi}</span>
);

/** Vain aikuisille: merkki kuvan kulmassa. */
export const Ikaraja = () => <span className="absolute top-2 left-2 z-10 rounded-md bg-[#d8281c] px-2 py-1 text-sm leading-none font-extrabold text-white shadow-md">{t.host.k18}</span>;

/** Julisteiden ruudukko: sarakkeet tilan mukaan. Vanhempi on @container. */
export const JULISTERUUDUKKO = 'grid grid-cols-2 gap-3 @xl:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-6 @[96rem]:grid-cols-8 @[132rem]:grid-cols-10';

/** Montako saraketta ruudukossa on juuri nyt. Palautettu ref annetaan ruudukolle. */
export function useSarakkeet(): [(el: HTMLElement | null) => void, number] {
  const [el, ref] = useState<HTMLElement | null>(null);
  const [n, setN] = useState(2);
  useLayoutEffect(() => {
    if (!el) return;
    const mittaa = () => setN(getComputedStyle(el).gridTemplateColumns.split(' ').length);
    mittaa();
    const vahti = new ResizeObserver(mittaa);
    vahti.observe(el);
    return () => vahti.disconnect();
  }, [el]);
  return [ref, n];
}
