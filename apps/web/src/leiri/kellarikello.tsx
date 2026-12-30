import { useEffect, useRef } from 'react';
import { varise } from '../lib/mukavuus.ts';

/**
 * Kuoppajaisvisan kellarin kello. Se seisoo, kunnes ohje on luettu ja televisio on esittänyt kokeen, ja lähtee sitten käymään.
 * Väri vaihtuu vaaleasta punaiseen ja viimeiset sekunnit sykkivät. Tikityksen soittaa televisio (host/sounds.ts).
 */
interface Kello { aika: number; johdanto: number }
/** Viimeiset sekunnit: ruudun reunat punertavat ja kello sykkii. */
export const HATA_MS = 10_000;

/** Kellon tilanne vaiheen jäljellä olevasta ajasta (ms). `osa` on kulunut osuus 0–1. */
export function kellotilanne(kello: Kello, jaljella: number, kesto: number): { ms: number; osa: number; kay: boolean; hata: boolean } {
  const koko = (kesto * kello.aika) / (kello.aika + kello.johdanto);
  const ms = Math.max(0, Math.min(koko, jaljella));
  return { ms, osa: koko ? 1 - ms / koko : 1, kay: jaljella < koko, hata: jaljella < Math.min(HATA_MS, koko) };
}
const vari = (osa: number, hata: boolean) => (hata ? '#ff5a45' : `color-mix(in oklab, #ff8a3c ${Math.round(osa * 100)}%, #efe4cb)`);

/** Television iso seinäkello. */
export function Seinakello({ kello, aika, className = '' }: { kello: Kello; aika: { kulunut: number; kesto: number }; className?: string }) {
  const { ms, osa, hata } = kellotilanne(kello, aika.kesto - aika.kulunut, aika.kesto);
  const c = vari(osa, hata);
  const kulma = osa * 360;
  return (
    <div role="timer" aria-live="off" data-testid="kellarikello" data-hata={hata || undefined} className={`relative grid place-items-center ${hata ? 'sykkii' : ''} ${className}`}>
      <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-0 h-full w-full">
        <circle cx="100" cy="100" r="96" fill="#120d0b" stroke="#3b2a20" strokeWidth="7" />
        <circle cx="100" cy="100" r="80" fill="none" stroke="#3b2a20" strokeWidth="12" />
        <circle cx="100" cy="100" r="80" fill="none" stroke={c} strokeWidth="12" pathLength={1} strokeDasharray={`${1 - osa} 1`} transform="rotate(-90 100 100) scale(1 -1) translate(0 -200)" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 27V36" stroke="#efe4cb" strokeOpacity=".55" strokeWidth="4" transform={`rotate(${i * 30} 100 100)`} />)}
        <path d="M100 42 94 24H106Z" fill={c} transform={`rotate(${kulma} 100 100)`} />
      </svg>
      <span className="relative font-display text-5xl leading-none @3xl:text-7xl" style={{ color: c }}>{Math.ceil(ms / 1000)}</span>
    </div>
  );
}

/** Puhelimen kello: numero ja hupeneva palkki. Viimeisillä sekunneilla ruudun reunat punertavat ja puhelin värähtää, jos on itse uhri. */
export function Puhelinkello({ kello, jaljella, kesto, uhri }: { kello: Kello; jaljella: number; kesto: number; uhri: boolean }) {
  const { ms, osa, hata } = kellotilanne(kello, jaljella, kesto);
  const sekunti = Math.ceil(ms / 1000);
  const ed = useRef(sekunti);
  useEffect(() => {
    if (uhri && hata && sekunti <= 5 && sekunti > 0 && sekunti !== ed.current) varise(70);
    ed.current = sekunti;
  }, [sekunti, hata, uhri]);
  const c = vari(osa, hata);
  return (
    <>
      <div role="timer" aria-live="off" data-testid="kellarikello" className="flex items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full transition-[width] duration-200 ease-linear" style={{ width: `${(1 - osa) * 100}%`, background: c }} /></div>
        <span className={`w-11 text-right font-display text-3xl leading-none ${hata ? 'sykkii' : ''}`} style={{ color: c }}>{sekunti}</span>
      </div>
      {hata && <div aria-hidden className="pointer-events-none fixed inset-0 z-30" style={{ boxShadow: `inset 0 0 ${40 + osa * 40}px rgb(255 40 25 / ${0.35 + 0.5 * osa})` }} />}
    </>
  );
}
