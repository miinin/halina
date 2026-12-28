import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Ikoni } from './osat.tsx';

/**
 * Koodinimien pöytä. Televisio ja puhelimet piirtävät saman ruudukon ja samat kortit: 4 × 5, samat mittasuhteet ja sama järjestys.
 * Puolen tunnistaa väristä ja kuviosta: a on ympyrä, b on vinoneliö.
 */
export type Merkki = 'a' | 'b' | 'ei' | 'musta';
export interface PoydanKortti {
  text: string;
  pic: string;
  auki: boolean;
  vari: string | null;
}

export function Kuvio({ m, className = 'h-6 w-6', style }: { m: Merkki; className?: string; style?: React.CSSProperties }) {
  if (m === 'musta') return <Ikoni n="skull-crossed-bones" className={className} style={style} />;
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 ${className}`} style={style} fill="currentColor">
      {m === 'a' ? <circle cx="12" cy="12" r="10" /> : m === 'b' ? <path d="M12 .8 23.2 12 12 23.2.8 12z" /> : <rect x="3" y="10" width="18" height="4.5" rx="2.2" />}
    </svg>
  );
}

const NEUTRAALI = '#46535b';
const MUSTA = '#0a0d10';

/** Kirjain mahtuu korttiin: leveys jaetaan sanan pituudella. */
const kirjasin = (text: string) => `${Math.min(17, 158 / Math.max(6, ...text.split(/[\s-]/).map((x) => x.length)))}cqw`;

/**
 * Yksi kortti. merkki = kortin puoli, jos se tiedetään. antaja = kenen vihjeen antaja katsoo:
 * omat sanat hehkuvat, kaikki muut painuvat taustalle.
 */
export function KorttiPinta({ k, merkki, varit, antaja, valittu = false }: { k: PoydanKortti; merkki: Merkki | null; varit: Record<'a' | 'b', string>; antaja?: 'a' | 'b'; valittu?: boolean }) {
  const puoli = merkki === 'a' || merkki === 'b' ? varit[merkki] : null;
  const oma = !!antaja && merkki === antaja;
  const taustalla = !!antaja && !oma;
  const tyyli = !merkki
    ? { background: '#fff6e6', color: '#182c3b' }
    : merkki === 'musta'
      ? { background: MUSTA, color: '#fff', boxShadow: 'inset 0 0 0 2.6cqw #e5484d' }
      : merkki === 'ei'
        ? { background: antaja ? '#24313a' : NEUTRAALI, color: antaja ? 'rgb(255 255 255 / .55)' : 'rgb(255 255 255 / .85)' }
        : taustalla
          ? { background: '#24313a', color: 'rgb(255 255 255 / .8)', boxShadow: `inset 0 0 0 2cqw ${puoli}` }
          : { background: puoli!, color: '#14222d', boxShadow: oma && !k.auki ? 'inset 0 0 0 4cqw #fff' : undefined };
  // avattu kortti näyttää puolensa kuvion isona kuvan paikalla: tilanteen näkee lukematta sanoja
  const kuvio = merkki && k.auki;
  return (
    <div className="absolute inset-0 [container-type:inline-size]">
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-[1.5cqw] overflow-hidden rounded-[8cqw] px-[4cqw] text-center leading-none font-extrabold ${antaja && k.auki ? 'opacity-25' : ''} ${valittu ? 'outline-4 outline-accent' : ''}`} style={tyyli}>
        {kuvio ? <Kuvio m={merkki} className="h-[26cqw] w-[26cqw]" /> : <Ikoni n={k.pic} className={`h-[29cqw] w-[29cqw] ${antaja && merkki === 'ei' ? 'opacity-60' : ''}`} />}
        <span className="max-w-full whitespace-nowrap" style={{ fontSize: kirjasin(k.text) }}>{k.text}</span>
        {antaja && merkki && !k.auki && merkki !== 'ei' && (
          <span className={`absolute top-[6cqw] left-[6cqw] ${merkki === 'musta' ? 'text-[#ff6b6b]' : ''}`} style={taustalla && puoli ? { color: puoli } : undefined}><Kuvio m={merkki} className="h-[17cqw] w-[17cqw]" /></span>
        )}
      </div>
    </div>
  );
}

/** Ruudukko: kortin leveys ja korkeus ovat aina 8:5. */
export const Poyta = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div data-testid="koodinimet-poyta" className={`grid grid-cols-4 ${className}`}>{children}</div>;

/** Television pöytä: kortti kääntyy, kun se avataan. */
export function TvPoyta({ lauta, varit, reveal, viime }: { lauta: PoydanKortti[]; varit: Record<'a' | 'b', string>; reveal: boolean; viime?: string }) {
  return (
    <Poyta className="gap-[1.2cqh]">
      {lauta.map((k, i) => {
        const auki = k.auki || reveal;
        return (
          <div key={i} className={`relative aspect-[8/5] h-[17.2cqh] [perspective:900px] ${reveal && !k.auki ? 'opacity-55' : ''}`}>
            <motion.div initial={false} animate={{ rotateY: auki ? 180 : 0, scale: k.auki && k.text === viime ? [1, 1.18, 1] : 1 }} transition={{ duration: 0.55, delay: reveal && !k.auki ? (i % 4) * 0.04 : 0, ease: 'easeInOut' }} className="absolute inset-0 [transform-style:preserve-3d]">
              {[false, true].map((takana) => (
                <div key={String(takana)} aria-hidden={takana !== auki} className={`absolute inset-0 [backface-visibility:hidden] ${takana ? '[transform:rotateY(180deg)]' : ''}`}>
                  <KorttiPinta k={k} merkki={takana ? (k.vari as Merkki | null) : null} varit={varit} />
                </div>
              ))}
            </motion.div>
          </div>
        );
      })}
    </Poyta>
  );
}

/** Puhelimen pöytä. merkit = vihjeen antajan salainen kartta. */
export function PuhelinPoyta({ lauta, varit, merkit, antaja, valittu, valitse, lukossa }: { lauta: PoydanKortti[]; varit: Record<'a' | 'b', string>; merkit?: (string | null)[] | null; antaja?: 'a' | 'b'; valittu?: string; valitse?: (i: number) => void; lukossa?: boolean }) {
  return (
    <Poyta className="-mx-2 gap-1">
      {lauta.map((k, i) => (
        <button key={i} type="button" aria-label={k.text} disabled={!valitse || lukossa || k.auki} aria-pressed={valittu === String(i)} onClick={() => valitse?.(i)} className="relative aspect-[8/5] w-full rounded-lg" lang="fi">
          <KorttiPinta k={k} merkki={((k.auki ? k.vari : merkit?.[i]) ?? null) as Merkki | null} varit={varit} antaja={merkit ? antaja : undefined} valittu={valittu === String(i)} />
        </button>
      ))}
    </Poyta>
  );
}
