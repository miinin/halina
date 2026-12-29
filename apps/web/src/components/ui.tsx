import { motion } from 'motion/react';
import { createContext, useContext, useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import { HAHMOJA_ON, hahmokuva } from '../lib/hahmot.ts';
import { AVATARS } from '../lib/shared.ts';
import { Icon } from './icons.tsx';
import { t } from '../i18n/fi.ts';

export const SHAPES = ['▲', '◆', '●', '■'] as const;
export const SHAPE_NAMES = ['kolmio', 'vinoneliö', 'ympyrä', 'neliö'] as const;
export const OPTION_BG = ['bg-opt0', 'bg-opt1', 'bg-opt2', 'bg-opt3'] as const;

/** Tumma tai valkoinen teksti sen mukaan, kumpi erottuu taustaväristä paremmin. */
export function tekstinVari(tausta: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(tausta.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  const kirkkaus = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (kirkkaus + 0.05) >= (kirkkaus + 0.05) / 0.0525 ? '#ffffff' : '#03080c';
}

export function initials(name = '') {
  const parts = name.trim().split(/[\s-]+/).filter(Boolean);
  if (parts.length === 0) return '?';
  return (parts.length > 1 ? parts[0][0] + parts[1][0] : parts[0].slice(0, 2)).toUpperCase();
}

/** Nimikirjaimet tunnusvärin päällä. Haamu = katkoviivareunus ilman täyttöä. */
/** Pelaajan hahmo nimen vieressä: tiimien nimilapuissa, äänestysnapeissa ja paljastuksissa. Ei mitään, jos hahmokuvia ei ole. */
export const Kasvot = ({ id, className = 'h-[1.5em] w-[1.5em]' }: { id: string | undefined; className?: string }) =>
  HAHMOJA_ON && id && hahmokuva(id) ? <img src={hahmokuva(id)} alt="" draggable={false} className={`inline-block shrink-0 object-contain ${className}`} /> : null;

export function Avatar({
  id,
  name = '',
  size = 'md',
  ghost = false,
}: {
  id: string;
  name?: string;
  /** taysi = täyttää ympärillään olevan laatikon */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'taysi';
  ghost?: boolean;
}) {
  const box = { sm: 'h-7 w-7 text-[0.7rem]', md: 'h-9 w-9 text-sm', lg: 'h-14 w-14 text-xl', xl: 'h-20 w-20 text-3xl', taysi: '@container-[size] h-full w-full' }[size];
  const color = AVATARS[id] ?? '#7a8a99';
  return (
    <span
      aria-hidden
      className={`${box} inline-grid shrink-0 place-items-center rounded-full font-display font-extrabold leading-none tracking-tight ${ghost ? 'border-2 border-dashed text-paper/60' : ''}`}
      style={ghost ? { borderColor: color } : { background: color, color: tekstinVari(color) }}
    >
      {HAHMOJA_ON && !ghost && hahmokuva(id) ? (
        // kuva täyttää ympyrän lähes kokonaan: pienikin merkki on tunnistettava
        <img src={hahmokuva(id, size === 'xl' || size === 'taysi')} alt="" draggable={false} className="h-[88%] w-[88%] object-contain" />
      ) : size === 'taysi' ? <span style={{ fontSize: '38cqh' }}>{initials(name)}</span> : initials(name)}
    </span>
  );
}

export interface PlayerLike {
  name: string;
  avatar: string;
  alive?: boolean;
  connected?: boolean;
}

export function PlayerChip({ p, extra, dim }: { p: PlayerLike | undefined; extra?: ReactNode; dim?: boolean }) {
  if (!p) return null;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-ink2 py-1 pr-3 pl-1 ${dim || p.connected === false ? 'opacity-40' : ''}`}
    >
      <Avatar id={p.avatar} name={p.name} size="sm" ghost={p.alive === false} />
      <span className="font-semibold truncate max-w-[10ch]">{p.name}</span>
      {extra}
    </span>
  );
}

export function OptionTile({
  index,
  text,
  state = 'idle',
  count,
  big = false,
  onClick,
  disabled,
  selected,
}: {
  index: number;
  text: string;
  state?: 'idle' | 'correct' | 'wrong';
  count?: number;
  big?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  selected?: boolean;
}) {
  const dim = state === 'wrong' ? 'opacity-30' : '';
  const ring = state === 'correct' ? 'ring-4 ring-white' : selected ? 'ring-4 ring-white' : '';
  const Comp = onClick ? 'button' : 'div';
  return (
    <Comp
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      disabled={disabled}
      aria-label={`${SHAPE_NAMES[index]}: ${text}`}
      className={`${OPTION_BG[index]} ${dim} ${ring} relative flex items-center gap-3 rounded-lg text-left text-white transition
        ${big ? 'min-h-16 px-4 py-3 text-xl @3xl:min-h-24 @3xl:px-6 @3xl:py-4 @3xl:text-3xl' : 'min-h-16 px-4 py-3 text-lg'} ${onClick ? 'active:scale-95 disabled:opacity-50' : ''}`}
    >
      <span className={`${big ? 'text-2xl @3xl:text-4xl' : 'text-2xl'} shrink-0 drop-shadow`} aria-hidden>
        {SHAPES[index]}
      </span>
      <span className="font-bold leading-tight">{text}</span>
      {count !== undefined && <span className="ml-auto text-2xl font-black tabular-nums">{count}</span>}
      {state === 'correct' && (
        <span className="ml-2 grid h-8 w-8 place-items-center rounded-full bg-white text-ink">
          <Icon.check />
        </span>
      )}
    </Comp>
  );
}

export function TimerBar({
  remainingMs,
  durationMs,
  paused,
  big = false,
}: {
  remainingMs: number;
  durationMs: number;
  paused: boolean;
  big?: boolean;
}) {
  if (durationMs <= 0) return null;
  const frac = Math.max(0, Math.min(1, remainingMs / durationMs));
  const secs = Math.ceil(remainingMs / 1000);
  const urgent = secs <= 5;
  return (
    <div className="flex items-center gap-3 w-full" role="timer" aria-live="off">
      <div className={`flex-1 rounded-full bg-white/15 overflow-hidden ${big ? 'h-4' : 'h-2.5'}`}>
        <div
          className={`h-full rounded-full transition-[width] duration-100 ease-linear ${urgent ? 'bg-accent2' : 'bg-accent'}`}
          style={{ width: `${frac * 100}%` }}
        />
      </div>
      <span className={`tabular-nums font-black ${big ? 'text-2xl w-14 @3xl:text-4xl @3xl:w-20' : 'text-xl w-12'} text-right ${urgent ? 'text-accent2' : ''}`}>
        {paused ? <Icon.pause /> : secs > 99 ? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}` : secs}
      </span>
    </div>
  );
}

export function Pop({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Delta({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span className={`font-black tabular-nums ${n > 0 ? 'text-good' : n < 0 ? 'text-bad' : 'text-white/50'} ${className}`}>
      {t.common.signed(n)}
    </span>
  );
}

/** Sivulla on yksi pääalue. Kokeile-sivulla televisio ja puhelin ovat sivun osia, joten ne eivät saa olla omia pääalueitaan. */
export const Upotettu = createContext(false);
export function Paaalue(props: ComponentProps<'main'>) {
  const Tag = (useContext(Upotettu) ? 'div' : 'main') as 'main';
  return <Tag data-paaalue {...props} />;
}

/** Muut ominaisuudet (aria-label, data-testid…) menevät sellaisinaan napille. */
export function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...muut
}: ComponentProps<'button'> & { variant?: 'primary' | 'ghost' | 'danger' }) {
  const v = {
    primary: 'bg-accent text-ink hover:brightness-105',
    ghost: 'border border-line bg-ink2 text-paper hover:border-paper/30',
    danger: 'bg-bad text-white hover:brightness-110',
  }[variant];
  return (
    <button
      {...muut}
      type={type}
      className={`${v} inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-semibold transition active:scale-95 disabled:opacity-40 disabled:active:scale-100 ${className}`}
    >
      {children}
    </button>
  );
}

/** Nappi, joka kysyy ennen kuin tekee: ensimmäinen painallus vaihtaa tekstin ja toinen vahvistaa. Ilman vahvistusta se palaa ennalleen. */
export function Varmistus({ children, varmista, onClick, className = '', ...muut }: Omit<ComponentProps<typeof Button>, 'onClick'> & { varmista: ReactNode; onClick: () => void }) {
  const [kysyy, setKysyy] = useState(false);
  useEffect(() => {
    if (!kysyy) return;
    const id = setTimeout(() => setKysyy(false), 5000);
    return () => clearTimeout(id);
  }, [kysyy]);
  return (
    <Button {...muut} variant={kysyy ? 'danger' : 'ghost'} className={className} onClick={() => (kysyy ? (setKysyy(false), onClick()) : setKysyy(true))}>
      <span aria-live="polite">{kysyy ? varmista : children}</span>
    </Button>
  );
}
