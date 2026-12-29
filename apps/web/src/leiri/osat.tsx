import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { animate, motion } from 'motion/react';
import { useAnimaatiot } from '../lib/animaatiot.ts';
import { LEIRIT, type Player, type Team } from '@halina/engine';
import maps from '@halina/content/maps.json';
import { useIkonit } from './kuvavarasto.ts';
import { VARIT, type Paitamalli } from '../lib/joukkueet.ts';

// ---------- leirit ----------

export type Leirit = Record<string, Team>;
export const leiritOf = (teams: Team[] | undefined): Leirit => Object.fromEntries((teams?.length ? teams : LEIRIT).map((t) => [t.id, t]));

// ---------- kuvat ----------

/**
 * Siluettikuva nimen perusteella. Välilyönnillä erotetut nimet piirretään vierekkäin, '#rrggbb' on värilaikku.
 * Kuvat: game-icons.net, CC BY 3.0.
 */
export function Ikoni({ n, className = 'h-10 w-10', style }: { n: string; className?: string; style?: CSSProperties }) {
  const kuvat = useIkonit();
  const nimet = n.split(' ');
  const kuva = (x: string, i: number, c: string) =>
    x.startsWith('#') ? (
      <span key={i} className={`inline-block shrink-0 rounded-full border-4 border-white/80 ${c}`} style={{ background: x, ...style }} />
    ) : (
      <svg key={i} viewBox="0 0 512 512" aria-hidden fill="currentColor" className={`shrink-0 ${c}`} style={style} dangerouslySetInnerHTML={{ __html: kuvat[x] ?? '' }} />
    );
  if (nimet.length === 1) return kuva(n, 0, className);
  // useampi kuva mahtuu samaan tilaan kuin yksi
  const koko = nimet.length === 2 ? '1.9rem' : nimet.length <= 4 ? '1.5rem' : '1.15rem';
  return (
    <span className="inline-flex max-w-28 shrink-0 flex-wrap items-center justify-center gap-0.5">
      {nimet.map((x, i) => (
        <span key={i} style={{ width: koko, height: koko }}>{kuva(x, i, 'h-full w-full')}</span>
      ))}
    </span>
  );
}

const PAITA = 'M23 7c2 6 16 6 18 0l7 2.5 14 11-7.500 12L48 29v27c0 1.700-1.300 3-3 3H19c-1.700 0-3-1.300-3-3V29l-6.500 3.500L2 20.500l14-11Z';

/** Tiimien paitakuvat (scripts/paidat.py). Selaindemossa niitä ei ole. */
const PAITAKUVAT = Object.fromEntries(Object.entries(import.meta.glob<string>('./paidat/*.webp', { eager: true, query: '?url', import: 'default' })).map(([k, url]) => [k.replace(/^.*\/|\.\w+$/g, ''), url]));

/** Tiimin tunnus: pelipaita. Tiimin väristä tunnistetaan sen paita; muu väri (yksinpelaaja) saa piirretyn yksivärisen. */
export function Paita({ color, size = 28 }: { color: string; size?: number }) {
  const v = VARIT.find((x) => x.color === color);
  if (v && PAITAKUVAT[v.id]) return <img src={PAITAKUVAT[v.id]} alt="" aria-hidden width={size} height={size} draggable={false} className="shrink-0" />;
  const p: Paitamalli = v?.paita ?? { runko: color, reunus: '#fff6e6' };
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden className="shrink-0">
      <path d={PAITA} fill={p.runko} />
      {p.raidat && <path d="M19 10h6v49h-6zM29 12h6v47h-6zM39 10h6v49h-6z" fill={p.raidat} />}
      {p.hihat && <path d="M16 9.500 2 20.500l7.500 12L16 29ZM48 9.500l14 11-7.500 12L48 29Z" fill={p.hihat} />}
      <path d="M32 11.500c4.500 0 8-1.700 9-4.500l7 2.5 14 11-7.500 12L48 29v27c0 1.700-1.300 3-3 3H32Z" fill="#000" opacity=".14" />
      {/* ohut ääriviiva erottaa tummankin paidan taustasta */}
      <path d={PAITA} fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.500" strokeLinejoin="round" />
      <path d="M23 7c2 6 16 6 18 0M6 17.500l7.500 12M58 17.500l-7.500 12" fill="none" stroke={p.reunus} strokeWidth="3.500" strokeLinecap="round" />
    </svg>
  );
}

/** Hulmuava leirilippu tilannetauluun. */
export function Lippu({ color, voitto = false }: { color: string; voitto?: boolean }) {
  return (
    <svg width="132" height="84" viewBox="0 0 132 84" aria-hidden className="lippu block">
      <path d="M2 6C28-4 46 18 72 8s40-4 58 2l-16 30 16 30c-18-6-32-10-58 0S28 60 2 72Z" fill={color} />
      <path d="M44 8c10 4 18 4 28 0v64c-10 4-18 2-28-2Z" fill="#000" opacity=".14" />
      {voitto && <path d="M54 22l5.6 11.4 12.6 1.8-9.1 8.9 2.1 12.5L54 50.7 42.8 56.6 45 44.1l-9.2-8.9 12.6-1.8Z" fill="#12222e" />}
    </svg>
  );
}

/** Laitteen nimi leirin värillä. */
/** odottaa = tämä laite ei ole vielä vastannut: tumma pohja ja tiimin värinen reuna, jotta nimi erottuu yhtä hyvin kuin vastanneen */
export function Laite({ p, leirit, children, big = false, odottaa = false }: { p: Pick<Player, 'name' | 'team'> | undefined; leirit: Leirit; children?: ReactNode; big?: boolean; odottaa?: boolean }) {
  if (!p) return null;
  const vari = leirit[p.team ?? '']?.color ?? '#fff1dc';
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1 font-bold shadow-lg ${odottaa ? 'text-white' : 'text-muste'} ${big ? '!px-7 !py-2 text-2xl font-extrabold @3xl:text-4xl' : 'text-base @3xl:text-xl'}`}
      style={odottaa ? { background: 'rgb(9 20 28 / .78)', boxShadow: `inset 0 0 0 2px ${vari}` } : { background: vari }}
    >
      {p.name}
      {children}
    </span>
  );
}

// ---------- kartta ----------

interface KarttaData {
  w: number;
  h: number;
  lon0: number;
  lat1: number;
  kx: number;
  ky: number;
  paths: { d: string; fi?: boolean }[];
}
const MAPS = maps as Record<string, KarttaData>;

export const karttaKoko = (map: string): [number, number] => [MAPS[map].w, MAPS[map].h];
export function karttaPiste(map: string, [lon, lat]: [number, number]): [number, number] {
  const m = MAPS[map];
  return [(lon - m.lon0) * m.kx, (m.lat1 - lat) * m.ky];
}

export function Kartta({
  map, onPick, children, zoom = 1, center, className = '', style,
}: {
  map: string;
  onPick?: (at: [number, number]) => void;
  children?: ReactNode;
  zoom?: number;
  center?: [number, number] | null;
  className?: string;
  style?: CSSProperties;
}) {
  const m = MAPS[map];
  const svg = useRef<SVGSVGElement>(null);
  const [cx, cy] = center && zoom > 1 ? karttaPiste(map, center) : [m.w / 2, m.h / 2];
  const w = m.w / zoom;
  const h = m.h / zoom;
  const x0 = Math.max(0, Math.min(m.w - w, cx - w / 2));
  const y0 = Math.max(0, Math.min(m.h - h, cy - h / 2));
  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${m.w} ${m.h}`}
      className={`rounded-2xl bg-[#1d5a72] shadow-2xl ${onPick ? 'cursor-crosshair touch-manipulation select-none' : ''} ${className}`}
      style={{ aspectRatio: `${m.w} / ${m.h}`, ...style }}
      onClick={(e) => {
        if (!onPick || !svg.current) return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM()!.inverse());
        const lon = Math.max(-180, Math.min(180, m.lon0 + (p.x / zoom + x0) / m.kx));
        const lat = Math.max(-90, Math.min(90, m.lat1 - (p.y / zoom + y0) / m.ky));
        onPick([Math.round(lon * 100) / 100, Math.round(lat * 100) / 100]);
      }}
      {...(onPick
        ? {
            // näppäimistöllä nasta liikkuu nuolista; ensimmäinen painallus tuo sen kartan keskelle
            role: 'application',
            tabIndex: 0,
            'aria-label': `${map === 'suomi' ? 'Suomen kartta' : 'Maailmankartta'}. Siirrä nastaa nuolinäppäimillä.`,
            onKeyDown: (e: ReactKeyboardEvent) => {
              const suunta = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
              if (!suunta) return;
              e.preventDefault();
              const askel = (map === 'suomi' ? 0.25 : 4) / zoom;
              const [lon, lat] = center ?? [m.lon0 + m.w / 2 / m.kx, m.lat1 - m.h / 2 / m.ky];
              const rajaa = (x: number, ala: number, yla: number) => Math.round(Math.max(ala, Math.min(yla, x)) * 100) / 100;
              const [dx, dy] = center ? suunta : [0, 0];
              onPick([rajaa(lon + dx * askel, m.lon0, m.lon0 + m.w / m.kx), rajaa(lat + dy * askel, m.lat1 - m.h / m.ky, m.lat1)]);
            },
          }
        : { role: 'img', 'aria-label': map === 'suomi' ? 'Suomen kartta' : 'Maailmankartta' })}
    >
      {/* lähennys siirtää sisältöä, jotta liike on pehmeä */}
      <g className="transition-transform duration-700 ease-in-out" style={{ transform: `scale(${zoom}) translate(${-x0}px, ${-y0}px)` }}>
      {m.paths.map((p, i) => (
        <path key={i} d={p.d} fill={map === 'suomi' ? (p.fi ? '#fff1d6' : '#3b7d8c') : p.fi ? '#ffb931' : '#f3dfbd'} stroke={map === 'suomi' ? '#1d5a72' : '#b98f63'} strokeWidth={(map === 'suomi' ? 1.2 : 0.7) / zoom} />
      ))}
      {children}
      </g>
    </svg>
  );
}

export function Nasta({ map, at, color, r = 11, label }: { map: string; at: [number, number]; color: string; r?: number; label?: string }) {
  const [x, y] = karttaPiste(map, at);
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      <path d={`M0 0 C ${-r} ${-r * 1.3} ${-r * 1.1} ${-r * 2.6} 0 ${-r * 2.7} C ${r * 1.1} ${-r * 2.6} ${r} ${-r * 1.3} 0 0Z`} fill={color} stroke="#12222e" strokeWidth={r / 6} />
      <circle cy={-r * 1.75} r={r * 0.4} fill="#12222e" />
      {label && (
        <text y={r * 1.6} textAnchor="middle" fontSize={r * 1.5} fontWeight="800" fill="#fff" stroke="#12222e" strokeWidth={r / 3.5} paintOrder="stroke">
          {label}
        </text>
      )}
    </g>
  );
}

// ---------- napit ----------

export function Nappi({
  children, onClick, disabled, valittu, paa, color, className = '', ...rest
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  valittu?: boolean;
  paa?: boolean;
  color?: string;
  className?: string;
  'aria-label'?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={valittu}
      className={`nappi flex min-h-14 items-center justify-center gap-3 rounded-2xl px-4 py-3 text-center text-lg leading-tight font-bold disabled:opacity-40 matala:min-h-12 matala:py-2 ${
        paa ? 'bg-accent text-muste' : color ? 'text-muste' : valittu ? 'bg-paperi text-muste' : 'bg-white/14 text-white'
      } ${valittu ? 'outline-4 outline-offset-2 outline-white' : ''} ${className}`}
      style={color ? { background: color } : undefined}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Nuoli ylös tai alas. */
export const Nuoli = ({ ylos, className = 'h-8 w-8' }: { ylos: boolean; className?: string }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden><path d={ylos ? 'M20 5 37 31H3Z' : 'M20 35 3 9H37Z'} fill="currentColor" /></svg>
);

// ---------- juhla ----------

/** Luku nousee nollasta perille. Liikettä vähentävillä asetuksilla luku näkyy heti. */
export function Nousu({ n, muoto = (x: number) => String(x), kesto = 0.9, onMuutos }: { n: number; muoto?: (x: number) => string; kesto?: number; onMuutos?: (x: number) => void }) {
  const vahenna = !useAnimaatiot();
  const [x, setX] = useState(vahenna ? n : 0);
  useEffect(() => {
    if (vahenna) {
      setX(n);
      onMuutos?.(n);
      return;
    }
    const c = animate(0, n, { duration: kesto, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => { setX(Math.round(v)); onMuutos?.(Math.round(v)); } });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, kesto, vahenna]);
  return <>{muoto(x)}</>;
}

const RAKETIT = [
  { x: 18, y: 28, viive: 0 },
  { x: 78, y: 22, viive: 0.5 },
  { x: 48, y: 14, viive: 1.1 },
  { x: 30, y: 46, viive: 1.6 },
  { x: 66, y: 40, viive: 2.1 },
];
const KIPINAT = 18;

/** Ilotulitus voittajan väreissä. Ei estä napautuksia, eikä näy, jos laite pyytää vähentämään liikettä. */
export function Ilotulitus({ varit, koko = 1 }: { varit: string[]; koko?: number }) {
  const vahenna = !useAnimaatiot();
  if (vahenna || !varit.length) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {RAKETIT.map((r, k) => (
        <div key={k} className="absolute" style={{ left: `${r.x}%`, top: `${r.y}%` }}>
          {Array.from({ length: KIPINAT }, (_, i) => {
            const kulma = (i / KIPINAT) * Math.PI * 2;
            const matka = (70 + (i % 3) * 22) * koko;
            const vari = varit[(i + k) % varit.length];
            return (
              <motion.span
                key={i}
                className="absolute h-2 w-2 rounded-full"
                style={{ background: vari, boxShadow: `0 0 10px ${vari}` }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                animate={{ x: Math.cos(kulma) * matka, y: Math.sin(kulma) * matka + 40 * koko, opacity: [0, 1, 1, 0], scale: [0.4, 1.2, 1, 0.6] }}
                transition={{ duration: 1.5, delay: r.viive, repeat: Infinity, repeatDelay: 1.4, ease: 'easeOut' }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** Nopan silmäluku. */
export function Noppa({ n, className = 'h-16 w-16' }: { n: number; className?: string }) {
  const kohdat: Record<string, [number, number]> = { a: [25, 25], b: [75, 25], c: [25, 50], d: [50, 50], e: [75, 50], f: [25, 75], g: [75, 75] };
  const silmat = ['', 'd', 'ag', 'adg', 'abfg', 'abdfg', 'abcefg'][n] ?? '';
  return (
    <svg viewBox="0 0 100 100" className={`shrink-0 ${className}`} role="img" aria-label={`Noppa ${n}`}>
      <rect x="3" y="3" width="94" height="94" rx="20" fill="#fff6e4" stroke="#12222e" strokeWidth="4" />
      {[...silmat].map((x) => <circle key={x} cx={kohdat[x][0]} cy={kohdat[x][1]} r="10" fill="#12222e" />)}
    </svg>
  );
}

/** Kaakaomuki, jonka reuna on 100 %. Vaahto peittää pinnan, kun muki on yli puolillaan. */
export function Muki({ maara, vaahto = true, className = 'h-64' }: { maara: number; vaahto?: boolean; className?: string }) {
  const y = 150 - Math.min(maara, 100) * 1.3;
  const yli = maara > 100;
  const piilossa = vaahto && maara >= 55;
  return (
    <svg viewBox="0 0 180 170" className={`w-auto ${className}`} role="img" aria-label="Muki">
      <defs><clipPath id="mukin-sisus"><path d="M22 20H128V138q0 12-12 12H34q-12 0-12-12Z" /></clipPath></defs>
      <path d="M130 48h14q22 0 22 30t-22 30h-14" fill="none" stroke="#e8dcc6" strokeWidth="13" />
      <path d="M22 20H128V138q0 12-12 12H34q-12 0-12-12Z" fill="#20323f" />
      <g clipPath="url(#mukin-sisus)">
        <rect x="22" y={y} width="106" height="140" fill="#8a5636" />
        {piilossa && <rect x="22" y="16" width="106" height="66" fill="#f1dfc4" />}
      </g>
      {yli && !piilossa && <path d="M18 18q57-18 114 0l4 60q-7 9-10-2l-3-44H27l-5 74q-6 10-9 0Z" fill="#8a5636" />}
      <path d="M22 20V138q0 12 12 12h82q12 0 12-12V20" fill="none" stroke="#fff6e4" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}
