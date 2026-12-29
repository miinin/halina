import type { ReactNode } from 'react';
import { t } from '../i18n/fi.ts';
import { Button } from '../components/ui.tsx';
import { useIkkuna } from '../lib/ikkuna.ts';

/** Alhaalta nouseva ikkuna puhelimessa. Sulje-nappi pysyy näkyvissä, vaikka sisältö olisi pitkä. */
export function Arkki({ otsikko, sulje, children, alaosa }: { otsikko: string; sulje: () => void; children: ReactNode; alaosa?: ReactNode }) {
  const ikkuna = useIkkuna<HTMLDivElement>(sulje);
  return (
    <div
      ref={ikkuna}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={otsikko}
      className="fixed inset-0 z-30 flex items-end bg-black/60 text-base font-normal outline-none backdrop-blur-sm"
      onClick={sulje}
    >
      <div className="mx-auto flex max-h-[88%] w-full max-w-md flex-col rounded-t-3xl bg-ink2 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="px-5 pt-5 pb-3 font-display text-2xl font-extrabold">{otsikko}</h2>
        <div className="flex min-h-0 flex-1 flex-col gap-4 *:shrink-0 overflow-y-auto overscroll-contain px-5 pt-1 pb-3">{children}</div>
        <div className="flex flex-col px-5 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))]">{alaosa ?? <Button onClick={sulje}>{t.play.close}</Button>}</div>
      </div>
    </div>
  );
}
