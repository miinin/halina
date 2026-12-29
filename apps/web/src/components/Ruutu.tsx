import type { ReactNode } from 'react';
import { t } from '../i18n/fi.ts';
import { Maisema } from '../leiri/maisema.tsx';
import { Button } from './ui.tsx';
import { Logo } from './Logo.tsx';

/** Koko ruudun ilmoitus, kun peliä ei voi näyttää: mitä tapahtui ja mitä nyt voi tehdä. */
export const Ruutu = ({ otsikko, teksti, children, ilmoitus = true }: { otsikko: string; teksti?: string; children?: ReactNode; /** ruudunlukija lukee koko ruudun; ei lomakkeille */ ilmoitus?: boolean }) => (
  <main className="relative isolate grid min-h-full place-items-center p-6">
    <div className="fixed inset-0 -z-10"><Maisema id="leiri" takana himmea={0.35} /></div>
    <div role={ilmoitus ? 'status' : undefined} className="lasi flex w-full max-w-lg flex-col items-center gap-4 p-7 text-center">
      <Logo className="h-24 w-auto" />
      <h1 className="font-display text-2xl leading-tight font-extrabold text-balance">{otsikko}</h1>
      {teksti && <p className="text-lg leading-snug text-balance text-white/90">{teksti}</p>}
      {children && <div className="mt-1 flex w-full flex-col gap-3">{children}</div>}
    </div>
  </main>
);

/** Palvelimeen ei saatu yhteyttä. */
export const Virheruutu = ({ uudelleen = () => location.reload() }: { uudelleen?: () => void }) => (
  <Ruutu otsikko={t.common.eiYhteytta} teksti={t.common.eiYhteyttaOhje}>
    <Button className="min-h-14 text-xl" onClick={uudelleen}>{t.common.uudelleen}</Button>
  </Ruutu>
);
