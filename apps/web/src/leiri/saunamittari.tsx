import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { motion } from 'motion/react';

/**
 * Saunan lämpömittari: puulauta, lasiputki ja punainen neste. Sama mittari on televisiossa ja puhelimessa.
 * Puhelimessa vastaus annetaan vetämällä nestettä suoraan mittarista, eikä ruudulla ole muuta säädintä.
 */
export interface Viisari {
  n: number;
  nimi?: string;
  color: string;
}

const Y0 = 34;
const K = 3.6;
const POHJA = Y0 + 100 * K;
const H = 456;
const kohdalla = (n: number) => Y0 + (100 - n) * K;
const rajaa = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

/** Nimilaput vuorotellen putken kummallekin puolelle. Päällekkäiset siirtyvät ja viiva osoittaa oikeaan kohtaan. */
function asettele(viisarit: Viisari[]) {
  const laput = [...viisarit].sort((a, b) => b.n - a.n).map((v, i) => ({ ...v, oikea: i % 2 === 0, y: kohdalla(v.n) }));
  for (const oikea of [true, false]) {
    const r = laput.filter((l) => l.oikea === oikea);
    const vali = Math.min(44, (H - 24) / Math.max(1, r.length));
    r.forEach((l, i) => (l.y = Math.max(l.y, i ? r[i - 1].y + vali : 22)));
    for (let i = r.length - 1; i >= 0; i--) r[i].y = Math.min(r[i].y, i === r.length - 1 ? H - 22 : r[i + 1].y - vali);
  }
  return laput;
}

export function Saunamittari({
  ala,
  yla,
  arvo,
  onMuuta,
  kohta,
  kohtaNimi = 'Tähän!',
  oma,
  omaNimi = '',
  viisarit = [],
  leve = false,
  odottaa = false,
  className = '',
}: {
  ala: string;
  yla: string;
  /** oma vastaus: nesteen pinta ja kahva */
  arvo?: number;
  /** annettuna mittaria voi vetää */
  onMuuta?: (n: number) => void;
  /** salainen tai oikea kohta */
  kohta?: number;
  kohtaNimi?: string;
  /** paljastuksessa oma arvaus: lappu putken oikealla puolella */
  oma?: number;
  omaNimi?: string;
  viisarit?: Viisari[];
  /** televisio: tilaa nimilapuille putken kummallakin puolella */
  leve?: boolean;
  /** neste liikkuu hiljaa: vastausta vasta odotetaan */
  odottaa?: boolean;
  className?: string;
}) {
  const id = useId().replace(/:/g, '');
  const putki = useRef<SVGRectElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [vetaa, setVetaa] = useState(false);
  const [koskettu, setKoskettu] = useState(false);
  const W = leve ? 980 : 330;
  const cx = W / 2;
  const vedettava = !!onMuuta;
  const pinta = arvo ?? kohta;
  const laput = asettele(viisarit);

  // iPhone vierittäisi sivua vetämisen aikana: estetään se vain mittarin päällä
  useEffect(() => {
    const el = svg.current;
    if (!el || !vedettava) return;
    const esta = (e: TouchEvent) => e.preventDefault();
    el.addEventListener('touchmove', esta, { passive: false });
    return () => el.removeEventListener('touchmove', esta);
  }, [vedettava]);

  const osoita = (e: PointerEvent) => {
    const r = putki.current!.getBoundingClientRect();
    setKoskettu(true);
    onMuuta!(rajaa(100 - ((e.clientY - r.top) / r.height) * 100));
  };
  const nappain = (e: KeyboardEvent) => {
    const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[e.key];
    const uusi = d ? (arvo ?? 50) + d : e.key === 'Home' ? 0 : e.key === 'End' ? 100 : null;
    if (uusi === null) return;
    e.preventDefault();
    setKoskettu(true);
    onMuuta!(rajaa(uusi));
  };
  const kyltti = `relative z-10 rounded-xl bg-[#fff3dc] px-3 text-center leading-tight font-extrabold text-balance text-[#3d2310] shadow-[0_3px_0_rgb(61_35_16/.55)] ${leve ? 'py-1.5 text-xl @3xl:text-3xl' : 'py-1.5 text-xl matala:py-1 matala:text-lg'}`;

  return (
    <div
      className={`relative flex min-h-0 flex-col items-center overflow-hidden rounded-[1.75rem] ${leve ? 'gap-1 px-4 py-3' : 'gap-1 p-2.5'} ${className}`}
      style={{
        background: 'repeating-linear-gradient(91deg, rgb(61 35 16 / .16) 0 2px, transparent 2px 23px, rgb(61 35 16 / .09) 23px 24px, transparent 24px 61px), linear-gradient(180deg, #d9a066, #a86a37)',
        boxShadow: 'inset 0 3px 0 rgb(255 236 205 / .5), inset 0 -8px 16px rgb(61 35 16 / .35), 0 14px 30px rgb(4 14 24 / .45)',
      }}
    >
      {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((x) => <span key={x} aria-hidden className={`absolute ${x} h-3 w-3 rounded-full bg-[#5a3417] shadow-[inset_0_1px_2px_#000,0_1px_0_rgb(255_236_205/.5)]`} />)}
      <div className={kyltti}>{yla}</div>
      <svg
        ref={svg}
        viewBox={`0 0 ${W} ${H}`}
        className={`min-h-0 w-full flex-1 outline-none ${vedettava ? 'cursor-grab touch-none select-none active:cursor-grabbing focus-visible:[&_.kahva]:stroke-[#12222e]' : ''}`}
        {...(vedettava
          ? {
              role: 'slider', tabIndex: 0, 'aria-label': 'Vedä mittaria', 'aria-orientation': 'vertical' as const, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': arvo, 'aria-valuetext': `${arvo}, ${ala} – ${yla}`,
              onKeyDown: nappain,
              onPointerDown: (e: PointerEvent<SVGSVGElement>) => { e.currentTarget.setPointerCapture(e.pointerId); setVetaa(true); osoita(e); },
              onPointerMove: (e: PointerEvent) => vetaa && osoita(e),
              onPointerUp: () => setVetaa(false),
              onPointerCancel: () => setVetaa(false),
            }
          : { role: 'img', 'aria-label': `Mittari: ${ala} – ${yla}` })}
      >
        <defs>
          <linearGradient id={`${id}n`} x1="0" y1={POHJA} x2="0" y2={Y0} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ff9d3c" /><stop offset=".55" stopColor="#ee4b2b" /><stop offset="1" stopColor="#c4122f" /></linearGradient>
          <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f7fbff" /><stop offset=".5" stopColor="#dfeaf0" /><stop offset="1" stopColor="#b7cad4" /></linearGradient>
          <radialGradient id={`${id}p`} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#ffd08a" /><stop offset=".45" stopColor="#ff7a2f" /><stop offset="1" stopColor="#d8391f" /></radialGradient>
        </defs>
        {/* asteikko poltettuna puuhun */}
        {Array.from({ length: 21 }, (_, i) => {
          const iso = i % 4 === 0;
          const y = kohdalla(i * 5);
          return (
            <g key={i} stroke="#3d2310" strokeWidth={iso ? 5 : 3} strokeLinecap="round" opacity={iso ? 0.95 : 0.6}>
              <path d={`M${cx - 34} ${y}h${iso ? -24 : -14}M${cx + 34} ${y}h${iso ? 24 : 14}`} />
              {iso && !leve && <text x={cx + 68} y={y + 7} fontSize="20" fontWeight="800" fill="#3d2310" stroke="none">{i * 5}</text>}
            </g>
          );
        })}
        {/* lasi ja neste */}
        <path d={`M${cx - 22} ${Y0 - 6}a22 22 0 0 1 44 0V${POHJA + 6}a36 36 0 1 1 -44 0Z`} fill={`url(#${id}l)`} stroke="#fffaf0" strokeWidth="5" />
        <circle cx={cx} cy={POHJA + 32} r="27" fill={`url(#${id}p)`} />
        {odottaa ? (
          <motion.rect x={cx - 11} width="22" rx="11" fill={`url(#${id}n)`} initial={{ y: kohdalla(46), height: POHJA + 24 - kohdalla(46) }} animate={{ y: [46, 62, 38, 54, 46].map(kohdalla), height: [46, 62, 38, 54, 46].map((n) => POHJA + 24 - kohdalla(n)) }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />
        ) : pinta !== undefined && (
          <motion.rect
            x={cx - 11} width="22" rx="11" fill={`url(#${id}n)`}
            initial={vedettava ? false : { y: POHJA, height: 24 }}
            animate={{ y: kohdalla(pinta), height: POHJA + 24 - kohdalla(pinta) }}
            transition={vedettava ? { duration: 0 } : { duration: 0.7, ease: [0.3, 0.1, 0.2, 1] }}
          />
        )}
        <path d={`M${cx - 12} ${Y0 + 4}V${POHJA - 6}`} stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".55" />
        <circle cx={cx - 10} cy={POHJA + 22} r="6" fill="#fff" opacity=".6" />
        {/* näkymätön: vedon mittakaava */}
        <rect ref={putki} x={cx - 20} y={Y0} width="40" height={100 * K} fill="transparent" />

        {laput.map((v, i) => {
          const s = v.oikea ? 1 : -1;
          const reuna = cx + s * 118;
          const leveys = (v.nimi?.length ?? 0) * 15.5 + 34;
          return (
            <motion.g key={i} initial={{ opacity: 0, x: s * 60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i, duration: 0.3 }}>
              <path d={`M${reuna} ${v.y}L${cx + s * 62} ${kohdalla(v.n)}H${cx + s * 14}`} fill="none" stroke="#2a180c" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity=".55" />
              <path d={`M${reuna} ${v.y}L${cx + s * 62} ${kohdalla(v.n)}H${cx + s * 14}`} fill="none" stroke={v.color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={cx + s * 14} cy={kohdalla(v.n)} r="9" fill={v.color} stroke="#2a180c" strokeWidth="3" />
              {v.nimi && (
                <>
                  <rect x={v.oikea ? reuna : reuna - leveys} y={v.y - 19} width={leveys} height="38" rx="19" fill={v.color} stroke="#2a180c" strokeWidth="3" />
                  <text x={v.oikea ? reuna + leveys / 2 : reuna - leveys / 2} y={v.y + 9} fontSize="26" fontWeight="800" fill="#182c3b" textAnchor="middle">{v.nimi}</text>
                </>
              )}
            </motion.g>
          );
        })}

        {oma !== undefined && (() => {
          const l = omaNimi.length * 11.5 + 24;
          const y = kohdalla(oma);
          return (
            <g data-testid="oma-kohta">
              <path d={`M${cx + 34} ${y}l16 -20h${l}v40h-${l}z`} fill="#fff7d6" stroke="#2a180c" strokeWidth="4" strokeLinejoin="round" />
              <text x={cx + 50 + l / 2} y={y + 7.5} fontSize="21" fontWeight="800" fill="#2a180c" textAnchor="middle">{omaNimi}</text>
              <circle cx={cx} cy={y} r="15" fill="#fff7d6" stroke="#2a180c" strokeWidth="5" />
            </g>
          );
        })()}
        {kohta !== undefined && (
          <motion.g data-testid="kohta" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.55, type: 'spring', stiffness: 320, damping: 15 }} style={{ transformOrigin: `${cx}px ${kohdalla(kohta)}px` }}>
            <circle className="syke" cx={cx} cy={kohdalla(kohta)} r="30" fill="#fff7d6" />
            <circle className="syke syke-2" cx={cx} cy={kohdalla(kohta)} r="30" fill="#ffd34d" />
            <circle cx={cx} cy={kohdalla(kohta)} r="25" fill="#ffd34d" stroke="#fff" strokeWidth="7" />
            <circle cx={cx} cy={kohdalla(kohta)} r="25" fill="none" stroke="#2a180c" strokeWidth="2.5" />
            <circle cx={cx} cy={kohdalla(kohta)} r="9" fill="#2a180c" />
            {!leve && (() => {
              // lappu osoittaa kohtaan vasemmalta: oikealla ovat asteikon luvut
              const l = kohtaNimi.length * 11.5 + 24;
              const y = kohdalla(kohta);
              return (
                <g className="nyokkaa">
                  <path d={`M${cx - 34} ${y}l-16 -20h-${l}v40h${l}z`} fill="#2a180c" stroke="#ffd34d" strokeWidth="4" strokeLinejoin="round" />
                  <text x={cx - 50 - l / 2} y={y + 7.5} fontSize="21" fontWeight="800" fill="#fff7d6" textAnchor="middle">{kohtaNimi}</text>
                </g>
              );
            })()}
          </motion.g>
        )}

        {vedettava && arvo !== undefined && (
          <g style={{ transform: `translateY(${kohdalla(arvo)}px)` }}>
            {!koskettu && <circle className="syke" cx={cx} cy="0" r="40" fill="#ffd34d" />}
            <rect className="kahva" x={cx - 62} y="-27" width="124" height="54" rx="27" fill="#ffc23d" stroke="#fff" strokeWidth="6" style={{ filter: 'drop-shadow(0 5px 5px rgb(42 24 12 / .55))' }} />
            <path d={`M${cx - 12} -7l12 -11l12 11M${cx - 12} 7l12 11l12 -11`} fill="none" stroke="#3d2310" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M${cx - 42} -9v18M${cx - 32} -9v18M${cx + 32} -9v18M${cx + 42} -9v18`} stroke="#a8691a" strokeWidth="4" strokeLinecap="round" />
            {!koskettu && (
              <g className="nyokkaa-pysty" aria-hidden>
                <rect x={cx - 74} y={arvo > 70 ? 38 : -76} width="148" height="36" rx="18" fill="#2a180c" />
                <text x={cx} y={arvo > 70 ? 63 : -51} fontSize="21" fontWeight="800" fill="#fff7d6" textAnchor="middle">Vedä tästä</text>
              </g>
            )}
          </g>
        )}
      </svg>
      <div className={kyltti}>{ala}</div>
    </div>
  );
}
