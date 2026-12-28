import { t } from '../i18n/fi.ts';
import { Maisema } from '../leiri/maisema.tsx';
import { Logo } from './Logo.tsx';

/** Näkyy sen hetken, kun sivu latautuu: sama maisema kuin aulassa, joten ruutu ei välähdä tyhjänä. */
export const Avautuu = () => (
  <div className="relative isolate grid min-h-full place-items-center">
    <div className="fixed inset-0 -z-10"><Maisema id="leiri" takana himmea={0.25} /></div>
    <div role="status" className="flex flex-col items-center gap-4 text-center">
      <Logo className="h-36 w-auto animate-pulse" />
      <p className="varjo text-2xl font-bold">{t.common.loading}</p>
    </div>
  </div>
);
