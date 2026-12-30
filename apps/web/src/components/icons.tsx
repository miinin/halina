import type { ReactNode } from 'react';
import {
  AlertTriangle,
  Check,
  Clock,
  Coins,
  Dices,
  DoorClosed,
  DoorOpen,
  Flame,
  Ghost,
  Handshake,
  HelpCircle,
  KeyRound,
  Maximize,
  Minimize,
  Pause,
  Pencil,
  Play,
  Repeat,
  Search,
  Settings,
  ShieldCheck,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Swords,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

const s = { size: 18, strokeWidth: 2, 'aria-hidden': true } as const;
/** Omat kaksisävyiset merkit: T = haalea pinta ääriviivan sisällä, F = täysi pinta. */
const T = { fill: 'currentColor', fillOpacity: 0.22 } as const;
const F = { fill: 'currentColor' } as const;
const Oma = ({ w = 32, children }: { w?: number; children: ReactNode }) => (
  <svg width={(w / 32) * 22} height="22" viewBox={`0 0 ${w} 32`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{children}</svg>
);

/** Lucide-ikonit (currentColor). */
export const Icon = {
  pause: () => <Pause {...s} />,
  play: () => <Play {...s} />,
  skip: () => <SkipForward {...s} />,
  sound: () => <Volume2 {...s} />,
  mute: () => <VolumeX {...s} />,
  shield: () => <ShieldCheck {...s} />,
  repeat: () => <Repeat {...s} />,
  check: () => <Check {...s} />,
  close: () => <X {...s} />,
  warn: () => <AlertTriangle {...s} />,
  help: () => <HelpCircle {...s} />,
  edit: () => <Pencil {...s} />,
  users: () => <Users {...s} />,
  settings: () => <Settings {...s} />,
  fullscreen: () => <Maximize {...s} />,
  exitFullscreen: () => <Minimize {...s} />,
  oviAuki: () => <DoorOpen {...s} size={22} className="shrink-0" />,
  oviKiinni: () => <DoorClosed {...s} size={22} className="shrink-0" />,
  haku: () => <Search {...s} />,
  rajaa: () => <SlidersHorizontal {...s} />,
  kello: () => <Clock {...s} />,
  tyyli: () => <Sparkles {...s} />,
  // pelien luokat
  kaikki: () => <Dices {...s} />,
  /** Kaksi porukkaa vastakkain, välissä salama. */
  tiimi: () => (
    <Oma w={46}>
      <path d="M7.5 6.2a4 4 0 0 0-1.2 7.8M1.5 25v-1.2A6 6 0 0 1 5 18.3" />
      <g {...F}><circle cx="12.5" cy="10" r="4.3" /><path d="M6 26v-1.5a6.5 6.5 0 0 1 13 0V26Z" /></g>
      <path d="M24.6 9l-3 7H25l-3 7.5" strokeWidth="2.4" />
      <path d="M38.5 6.2a4 4 0 0 1 1.2 7.8M44.5 25v-1.2a6 6 0 0 0-3.5-5.5" />
      <g {...T}><circle cx="33.5" cy="10" r="4.3" /><path d="M27 26v-1.5a6.5 6.5 0 0 1 13 0V26Z" /></g>
    </Oma>
  ),
  /** Yksi pelaaja ja kruunu. */
  yksin: () => (
    <Oma>
      <path {...F} d="M11.2 7.5 10 2l3.5 2L16 1.2 18.5 4 22 2l-1.2 5.5Z" strokeWidth="1.6" />
      <circle {...T} cx="16" cy="15" r="4.6" /><path {...T} d="M6.5 30v-1a8 8 0 0 1 8-7.5h3a8 8 0 0 1 8 7.5v1Z" />
    </Oma>
  ),
  yhteistyo: () => <Handshake {...s} />,
  /** Nalle. */
  lapset: () => (
    <Oma>
      <path {...T} d="M5.3 12.5A4.7 4.7 0 1 1 11.8 5.8M20.2 5.8a4.7 4.7 0 1 1 6.5 6.7" /><circle cx="16" cy="17" r="12" />
      <ellipse {...T} cx="16" cy="21.5" rx="5.4" ry="4.3" /><path d="M13.9 23.2q2.1 1.5 4.2 0" strokeWidth="1.7" />
      <g {...F} stroke="none"><circle cx="11" cy="14.8" r="1.7" /><circle cx="21" cy="14.8" r="1.7" /><ellipse cx="16" cy="20" rx="2.1" ry="1.4" /></g>
    </Oma>
  ),
  /** Viuhka pelikortteja. */
  kokoelma: () => (
    <Oma>
      <path d="m9.5 8.5-5.3 1.7a2 2 0 0 0-1.3 2.5l4 12.5a2 2 0 0 0 2.5 1.3M22.5 8.5l5.3 1.7a2 2 0 0 1 1.3 2.5l-4 12.5a2 2 0 0 1-2.5 1.3" />
      <rect {...T} x="9.5" y="4" width="13" height="22" rx="2.5" /><path {...F} d="m16 10.2 1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5Z" strokeWidth="1" />
    </Oma>
  ),
  /** Televisio ja puhelin samalla ruudulla: peliä kokeillaan yksin. */
  kokeile: () => (
    <Oma>
      <path {...T} d="M20 21H5a2.5 2.5 0 0 1-2.5-2.5v-12A2.5 2.5 0 0 1 5 4h20a2.5 2.5 0 0 1 2.5 2.5V9" /><path d="M8 27h9M12.5 21v6M24.5 25.3H26" />
      <rect x="20.5" y="12.5" width="9.5" height="16" rx="2.2" /><path {...F} d="m11 8.7 6 3.8-6 3.8Z" strokeWidth="1.4" />
    </Oma>
  ),
  /** Avain: samaan perheeseen kuuluvat koodipelit. */
  avain: () => <KeyRound {...s} />,
  /** Yliviivatut kirjaimet: pelissä ei tarvitse lukea. */
  lukematta: () => (
    <svg width="22" height="22" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 20.5 8 7.5l5 13M4.8 16.2h6.4M24.5 13v7.5M24.5 16.8a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0Z" />
      <path d="M3.5 25.5 25 3" stroke="#1b2731" strokeWidth="6.5" /><path d="M3.5 25.5 25 3" />
    </svg>
  ),
};

/** Isommat symbolit ison näytön ja puhelimen näkymiin. */
export const Sym = { Coins, DoorClosed, Flame, Ghost, Swords, Trophy };
