import { useLayoutEffect, useState, type ReactNode } from 'react';
import { KOODIPELIT, onK18, PIENIMMILLE, KATEGORIAT, type Kategoria, type LeiriModeId } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { runko, savy, tyypinVari } from '../leiri/pelikuvat.tsx';

/**
 * Pelin juliste valikossa: logo, nimi, iskulause ja tiedot. Kaikki kortit ovat samankokoisia. Saman pelin muunnelmat
 * (Operaatiot), pienimmille sopivat pelit ja K-18-pelin tunnistaa kulman yli kulkevasta nauhasta, joten kortit ovat muuten samanlaisia.
 */
export function Juliste({ id, m, merkki, nimi, iskulause, tiedot, valittu = false, himmea = false, pelattu = 0, onValitse, children }: {
  id: string;
  /** puuttuu kokoelmalta */
  m?: LeiriModeId;
  merkki: ReactNode;
  nimi: string;
  iskulause: string;
  tiedot: ReactNode;
  valittu?: boolean;
  himmea?: boolean;
  /** montako kertaa pelattu loppuun tämän illan aikana */
  pelattu?: number;
  /** puuttuu, kun kortissa on omat napit (Kokeile-sivu) */
  onValitse?: () => void;
  children?: ReactNode;
}) {
  const perhe = !!m && KOODIPELIT.includes(m);
  const Kuori = onValitse ? 'button' : 'div';
  return (
    <li style={{ background: runko(savy(id)) }} data-kortti={id} data-himmea={himmea || undefined} data-perhe={perhe ? 'koodi' : undefined} className={`pelikortti relative flex flex-col overflow-hidden rounded-2xl ${valittu ? 'ring-3 ring-accent' : ''} ${himmea ? 'saturate-[0.45]' : ''}`}>
      <Kuori {...(onValitse ? { type: 'button' as const, 'aria-pressed': valittu, onClick: onValitse } : {})} className="flex w-full flex-1 flex-col text-center">
        <span className={`relative block aspect-[7/5] min-h-32 w-full ${himmea ? 'opacity-45 grayscale' : ''}`}><span className="absolute inset-0">{merkki}</span></span>
        <span className="flex w-full flex-1 flex-col items-center px-2.5 pt-2.5 pb-3">
          <span className={`block text-lg leading-tight font-bold text-balance ${himmea ? 'opacity-85' : ''}`}>{nimi}</span>
          <span className={`mt-1 line-clamp-3 text-sm leading-snug text-balance text-white/85 ${himmea ? 'opacity-90' : ''}`}>{iskulause}</span>
          <span className="mt-auto flex justify-center pt-1">{tiedot}</span>
        </span>
        {/* vasta nimen jälkeen: ruudunlukija lukee pelin nimen ensin */}
        <Nauha m={m} />
        {pelattu > 0 && <Pelattu n={pelattu} className="top-2 right-2" />}
      </Kuori>
      {children}
    </li>
  );
}

/** Merkki pelissä, joka on pelattu loppuun tämän illan aikana. */
export const Pelattu = ({ n, className }: { n: number; className: string }) => (
  <span data-testid="pelattu" className={`absolute z-10 flex items-center gap-1 rounded-full bg-good px-2.5 py-1 text-sm leading-none font-bold text-muste shadow-md ${className}`}><span className="[&_svg]:h-3.5 [&_svg]:w-3.5"><Icon.check /></span>{t.host.pelattu(n)}</span>
);

/** Nauha kortin vasemman yläkulman yli: Operaatiot-perhe, pienimmille sopiva peli tai K-18. Kortin pitää olla relative ja overflow-hidden. */
export const Nauha = ({ m }: { m?: LeiriModeId }) => {
  if (!m) return null;
  const [teksti, tyyli] = onK18(m) ? [t.host.k18, 'bg-[#d8281c] text-sm'] : KOODIPELIT.includes(m) ? [t.koodipelit.nimi, 'bg-[#b4503c] text-[12px]'] : PIENIMMILLE.includes(m) ? [t.pienimmille, 'bg-accent !text-muste text-[12px]'] : [];
  if (!teksti) return null;
  return <span className={`pointer-events-none absolute top-5 -left-9 z-10 w-32 -rotate-45 py-0.5 text-center leading-4 font-bold text-white shadow-md ${tyyli}`}>{teksti}</span>;
};

/** Mitä korttien värit tarkoittavat. Vain ne tyypit, joita listassa on; yksi väri ei kaipaa selitystä. */
export const Varit = ({ tyypit }: { tyypit: readonly Kategoria[] }) => {
  const nakyvat = KATEGORIAT.filter((k) => tyypit.includes(k));
  return nakyvat.length < 2 ? null : (
    <ul aria-label={t.korttienVarit} data-testid="varit" className="flex flex-wrap gap-x-5 gap-y-1.5 px-1 text-sm leading-none font-semibold text-white/90 @3xl:text-base @3xl:leading-none">
      {nakyvat.map((k) => <li key={k} className="flex items-center gap-2"><span aria-hidden className="h-4 w-4 rounded-[5px]" style={{ background: tyypinVari(k) }} />{t.kategoriat[k].nimi}</li>)}
    </ul>
  );
};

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
