import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { animate, motion, useReducedMotion } from 'motion/react';
import { LEIRIT, pakkaa, pura, type Player, type Team, type Veto } from '@halina/engine';
import maps from '@halina/content/maps.json';
import ikonit from './ikonit.json';

// ---------- leirit ----------

export type Leirit = Record<string, Team>;
export const leiritOf = (teams: Team[] | undefined): Leirit => Object.fromEntries((teams?.length ? teams : LEIRIT).map((t) => [t.id, t]));

// ---------- kuvat ----------

const IKONIT = ikonit as Record<string, string>;
/**
 * Siluettikuva nimen perusteella. Välilyönnillä erotetut nimet piirretään vierekkäin, '#rrggbb' on värilaikku.
 * Kuvat: game-icons.net, CC BY 3.0.
 */
export function Ikoni({ n, className = 'h-10 w-10', style }: { n: string; className?: string; style?: CSSProperties }) {
  const nimet = n.split(' ');
  const kuva = (x: string, i: number, c: string) =>
    x.startsWith('#') ? (
      <span key={i} className={`inline-block shrink-0 rounded-full border-4 border-white/80 ${c}`} style={{ background: x, ...style }} />
    ) : (
      <svg key={i} viewBox="0 0 512 512" aria-hidden fill="currentColor" className={`shrink-0 ${c}`} style={style} dangerouslySetInnerHTML={{ __html: IKONIT[x] ?? '' }} />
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

export function Teltta({ color, size = 28 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden className="shrink-0">
      <path d="M32 8V2" stroke="#fff6e6" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M32 2l10 3.5L32 9Z" fill="#fff6e6" />
      <path d="M32 9 61 57H3Z" fill={color} />
      <path d="M32 9 61 57H43Z" fill="#000" opacity=".22" />
      <path d="M32 24 43 57H21Z" fill="#12222e" />
      <path d="M32 24 21 57h5Z" fill="#fff" opacity=".28" />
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
export function Laite({ p, leirit, children, big = false }: { p: Pick<Player, 'name' | 'team'> | undefined; leirit: Leirit; children?: ReactNode; big?: boolean }) {
  if (!p) return null;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1 font-bold text-muste shadow-lg ${big ? '!px-7 !py-2 text-2xl font-extrabold @3xl:text-4xl' : 'text-base @3xl:text-xl'}`}
      style={{ background: leirit[p.team ?? '']?.color ?? '#fff1dc' }}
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
      viewBox={`${x0} ${y0} ${w} ${h}`}
      className={`rounded-2xl bg-[#1d5a72] shadow-2xl ${onPick ? 'cursor-crosshair touch-manipulation select-none' : ''} ${className}`}
      style={{ aspectRatio: `${m.w} / ${m.h}`, ...style }}
      onClick={(e) => {
        if (!onPick || !svg.current) return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM()!.inverse());
        const lon = Math.max(-180, Math.min(180, m.lon0 + p.x / m.kx));
        const lat = Math.max(-90, Math.min(90, m.lat1 - p.y / m.ky));
        onPick([Math.round(lon * 100) / 100, Math.round(lat * 100) / 100]);
      }}
      role="img"
      aria-label={map === 'suomi' ? 'Suomen kartta' : 'Maailmankartta'}
    >
      {m.paths.map((p, i) => (
        <path key={i} d={p.d} fill={map === 'suomi' ? (p.fi ? '#fff1d6' : '#3b7d8c') : p.fi ? '#ffb931' : '#f3dfbd'} stroke={map === 'suomi' ? '#1d5a72' : '#b98f63'} strokeWidth={(map === 'suomi' ? 1.2 : 0.7) / zoom} />
      ))}
      {children}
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

// ---------- piirtäminen ----------

const VARIT = ['#1c1c1c', '#e0392f', '#f08a24', '#f2c71f', '#3a9d4c', '#2f78d0', '#8a4fc0', '#8a5a35'];
const VARINIMET = ['musta', 'punainen', 'oranssi', 'keltainen', 'vihreä', 'sininen', 'violetti', 'ruskea'];

const Vedot = ({ v }: { v: Veto[] }) => (
  <>
    {v.map((x, i) =>
      x.p.length === 1 ? (
        <circle key={i} cx={x.p[0][0]} cy={x.p[0][1]} r={3} fill={VARIT[x.c]} />
      ) : (
        <polyline key={i} points={x.p.map((p) => p.join(',')).join(' ')} fill="none" stroke={VARIT[x.c]} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      ),
    )}
  </>
);

export function Piirros({ kuva, className = '', style, kehys = false }: { kuva: string; className?: string; style?: CSSProperties; kehys?: boolean }) {
  return (
    <svg viewBox="0 0 255 255" className={`bg-[#fffaf0] ${kehys ? 'rounded-lg border-[14px] border-[#a8743f] shadow-[0_16px_40px_rgba(0,0,0,.5),inset_0_0_0_3px_#6d4521]' : 'rounded-xl'} ${className}`} style={style} role="img" aria-label="Piirros">
      <Vedot v={pura(kuva)} />
    </svg>
  );
}

/** Sormella piirrettävä alue: kahdeksan väriä, kumoa ja tyhjennä. */
export function Piirtoalusta({ onSend, disabled, sent }: { onSend: (kuva: string) => void; disabled: boolean; sent: boolean }) {
  const [vedot, setVedot] = useState<Veto[]>([]);
  const [vari, setVari] = useState(0);
  const svg = useRef<SVGSVGElement>(null);
  const piirtaa = useRef(false);
  // Hiirellä selain voi tulkita piirtämisen tekstin tai kuvan raahaamiseksi, mikä katkaisee viivan heti alkuun.
  // Reactin omat kuuntelijat eivät riitä, koska osa selaimista päättää raahauksesta jo ennen niitä.
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const esta = (e: Event) => {
      e.preventDefault();
      window.getSelection()?.removeAllRanges();
    };
    const tapahtumat = ['mousedown', 'dragstart', 'selectstart'] as const;
    tapahtumat.forEach((t) => el.addEventListener(t, esta));
    // Kosketus: osa selaimista (etenkin iPhone) ei noudata touch-action-tyyliä SVG:ssä, vaan aloittaa
    // sivun vierityksen ja peruu piirtovedon, jolloin kuvaan jää vain pisteitä. Ei-passiivinen
    // kuuntelija estää vierityksen ja zoomauksen varmasti, eikä pointer-tapahtumia peruta.
    const kosketus = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
    };
    el.addEventListener('touchstart', kosketus, { passive: false });
    el.addEventListener('touchmove', kosketus, { passive: false });
    return () => {
      tapahtumat.forEach((t) => el.removeEventListener(t, esta));
      el.removeEventListener('touchstart', kosketus);
      el.removeEventListener('touchmove', kosketus);
    };
  }, []);
  const at = (e: { clientX: number; clientY: number }): [number, number] => {
    const b = svg.current!.getBoundingClientRect();
    const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * 255)));
    return [f((e.clientX - b.left) / b.width), f((e.clientY - b.top) / b.height)];
  };
  const koko = pakkaa(vedot).length;
  const taynna = koko > 11_500;
  return (
    <div className="flex flex-col gap-3 matala:gap-2">
      {/* alusta on neliö, mutta matalassa ruudussa niin pieni, että värit ja napit mahtuvat sen alle */}
      <svg
        ref={svg}
        viewBox="0 0 255 255"
        className={`mx-auto aspect-square w-full max-w-[max(10rem,calc(100dvh-24rem))] cursor-crosshair touch-none overscroll-contain rounded-xl bg-[#fffaf0] shadow-xl select-none [-webkit-touch-callout:none] [-webkit-user-select:none] ${disabled ? 'opacity-60' : ''}`}
        data-testid="piirtoalusta"
        role="img"
        aria-label="Piirtoalue"
        onPointerDown={(e) => {
          if (disabled || taynna || e.button !== 0) return;
          e.preventDefault();
          window.getSelection()?.removeAllRanges();
          e.currentTarget.setPointerCapture(e.pointerId);
          piirtaa.current = true;
          const p = at(e);
          setVedot((v) => [...v, { c: vari, p: [p] }]);
        }}
        onPointerMove={(e) => {
          if (!piirtaa.current || taynna) return;
          // nopeassa vedossa selain niputtaa liikkeitä: otetaan välipisteetkin, jotta viiva pysyy pyöreänä
          const liikkeet = e.nativeEvent.getCoalescedEvents?.() ?? [];
          const uudet = (liikkeet.length ? liikkeet : [e.nativeEvent]).map(at);
          setVedot((v) => {
            const last = v[v.length - 1];
            if (!last) return v;
            const p = [...last.p];
            for (const x of uudet) {
              const q = p[p.length - 1];
              if (Math.hypot(x[0] - q[0], x[1] - q[1]) >= 3) p.push(x);
            }
            return p.length === last.p.length ? v : [...v.slice(0, -1), { ...last, p }];
          });
        }}
        onLostPointerCapture={() => (piirtaa.current = false)}
        onPointerUp={() => (piirtaa.current = false)}
        onPointerCancel={() => (piirtaa.current = false)}
      >
        <Vedot v={vedot} />
      </svg>
      <div className="grid grid-cols-8 gap-1.5">
        {VARIT.map((c, i) => (
          <button
            key={c}
            type="button"
            aria-label={VARINIMET[i]}
            aria-pressed={vari === i}
            onClick={() => setVari(i)}
            className={`aspect-square w-full max-w-10 justify-self-center rounded-full border-4 ${vari === i ? 'border-white' : 'border-white/15'}`}
            style={{ background: c }}
          />
        ))}
      </div>
      <div className="grid grid-cols-[1fr_1fr_1.3fr] gap-2">
        <Nappi disabled={disabled || !vedot.length} onClick={() => setVedot((v) => v.slice(0, -1))} className="!px-1 !text-base">Kumoa</Nappi>
        <Nappi disabled={disabled || !vedot.length} onClick={() => setVedot([])} className="!px-1 !text-base">Tyhjennä</Nappi>
        <Nappi paa disabled={disabled || !vedot.length} onClick={() => onSend(pakkaa(vedot))} className="!px-1">{sent ? 'Uudelleen' : 'Valmis!'}</Nappi>
      </div>
    </div>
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
export function Nousu({ n, muoto = (x: number) => String(x), kesto = 0.9 }: { n: number; muoto?: (x: number) => string; kesto?: number }) {
  const vahenna = useReducedMotion();
  const [x, setX] = useState(vahenna ? n : 0);
  useEffect(() => {
    if (vahenna) return setX(n);
    const c = animate(0, n, { duration: kesto, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => setX(Math.round(v)) });
    return () => c.stop();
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
  const vahenna = useReducedMotion();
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
