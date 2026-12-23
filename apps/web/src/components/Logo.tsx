import logo from '../assets/logo.webp';
import { t } from '../i18n/fi.ts';

/** Pelin logo: keltainen talo punaisella katolla. */
export function Logo({ className = 'h-16 w-auto', nimi = false }: { className?: string; nimi?: boolean }) {
  return <img src={logo} alt={nimi ? t.appName : ''} draggable={false} className={`select-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)] ${className}`} />;
}
