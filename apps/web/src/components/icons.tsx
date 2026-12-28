import {
  AlertTriangle,
  Blocks,
  Check,
  Clock,
  Coins,
  DoorClosed,
  Flame,
  Ghost,
  Handshake,
  HelpCircle,
  Layers,
  LayoutGrid,
  Maximize,
  Medal,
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
  haku: () => <Search {...s} />,
  rajaa: () => <SlidersHorizontal {...s} />,
  kello: () => <Clock {...s} />,
  tyyli: () => <Sparkles {...s} />,
  // pelien luokat
  kaikki: () => <LayoutGrid {...s} />,
  tiimi: () => <Swords {...s} />,
  yksin: () => <Medal {...s} />,
  yhteistyo: () => <Handshake {...s} />,
  lapset: () => <Blocks {...s} />,
  kokoelma: () => <Layers {...s} />,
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
