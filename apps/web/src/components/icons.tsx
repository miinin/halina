import {
  AlertTriangle,
  Check,
  Coins,
  DoorClosed,
  Flame,
  Ghost,
  HelpCircle,
  Maximize,
  Minimize,
  Pause,
  Pencil,
  Play,
  Repeat,
  Settings,
  ShieldCheck,
  SkipForward,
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
};

/** Isommat symbolit ison näytön ja puhelimen näkymiin. */
export const Sym = { Coins, DoorClosed, Flame, Ghost, Swords, Trophy };
