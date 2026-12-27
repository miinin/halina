import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { PAIKKOJA, PAIKKOJA_VAHINTAAN } from '@halina/engine';
import { PAIKAT } from '@halina/content/paikat';
import { t } from '../i18n/fi.ts';
import { Button } from '../components/ui.tsx';
import { Icon } from '../components/icons.tsx';
import { Ikoni } from '../leiri/osat.tsx';
import { PaikkaKuva } from '../leiri/paikat.tsx';

export interface PaikkaValinta {
  /** pois jätettyjen paikkojen tunnukset */
  pois: string[];
  aseta: (pois: string[]) => void;
}
const PAIKALLISET = PAIKAT.filter((x) => x.paikallinen).map((x) => x.id);

/** Avaa Vakoojan paikkojen valinnan. Sama televisiossa, vetäjän puhelimessa ja Kokeile-sivulla. */
export function PaikkaNappi({ pois, aseta }: PaikkaValinta) {
  const [auki, setAuki] = useState(false);
  const mukana = PAIKAT.filter((x) => !pois.includes(x.id)).length;
  return (
    <>
      <button type="button" data-testid="paikat" onClick={() => setAuki(true)} className="flex min-h-11 items-center gap-2 self-start rounded-xl bg-white/12 px-3.5 py-2 font-bold hover:bg-white/20">
        <Ikoni n="treasure-map" className="h-6 w-6" />{t.host.paikat}: {t.host.paikkoja(mukana, PAIKAT.length)}
      </button>
      {auki && createPortal(<Valitsin pois={pois} aseta={aseta} sulje={() => setAuki(false)} />, document.body)}
    </>
  );
}

/** Kaikki paikat kuvina: napautus ottaa paikan mukaan tai pois. Muutos tulee voimaan, kun valinta suljetaan. */
function Valitsin({ pois: alussa, aseta, sulje }: PaikkaValinta & { sulje: () => void }) {
  const [pois, setPois] = useState(() => alussa.filter((x) => PAIKAT.some((p) => p.id === x)));
  const mukana = PAIKAT.length - pois.length;
  const riittaa = mukana >= PAIKKOJA_VAHINTAAN;
  const paikallisiaMukana = PAIKALLISET.some((x) => !pois.includes(x));
  const valmis = () => {
    if (!riittaa) return;
    aseta(pois);
    sulje();
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && sulje();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sulje]);
  const nappi = 'min-h-11 rounded-xl bg-white/12 px-3 font-bold hover:bg-white/20';
  return (
    <div role="dialog" aria-modal="true" aria-label={t.host.paikat} className="fixed inset-0 z-50 flex flex-col bg-[#0b171f] text-white">
      <header className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 pt-3 pb-2">
        <div className="flex items-center gap-3">
          <h2 className="flex-1 font-display text-xl font-extrabold md:text-3xl">{t.host.paikat}</h2>
          <button type="button" onClick={sulje} aria-label={t.play.peruuta} className="grid h-11 w-11 place-items-center rounded-full bg-white/12"><Icon.close /></button>
        </div>
        <p role="status" className={`leading-snug font-semibold ${riittaa ? 'text-white/85' : 'text-accent'}`}>{t.host.paikatOhje(mukana, PAIKKOJA, PAIKKOJA_VAHINTAAN)}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={nappi} onClick={() => setPois(paikallisiaMukana ? [...new Set([...pois, ...PAIKALLISET])] : pois.filter((x) => !PAIKALLISET.includes(x)))}>{paikallisiaMukana ? t.host.paikallisetPois : t.host.paikallisetMukaan}</button>
          <button type="button" className={nappi} onClick={() => setPois(pois.length ? [] : PAIKAT.map((x) => x.id))}>{pois.length ? t.host.paikatKaikki : t.host.paikatTyhjenna}</button>
        </div>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4">
        <ul className="mx-auto grid max-w-6xl grid-cols-3 gap-2 pt-1 sm:grid-cols-5 lg:grid-cols-7">
          {PAIKAT.map((p) => {
            const on = !pois.includes(p.id);
            return (
              <li key={p.id}>
                <button type="button" aria-pressed={on} aria-label={p.nimi} onClick={() => setPois(on ? [...pois, p.id] : pois.filter((x) => x !== p.id))} className={`relative block w-full overflow-hidden rounded-xl text-left ${on ? 'ring-3 ring-accent' : ''}`}>
                  <PaikkaKuva p={p} laiska className={`w-full ${on ? '' : 'opacity-35 grayscale'}`} />
                  <span className={`absolute right-1.5 bottom-1.5 grid h-8 w-8 place-items-center rounded-full border-2 border-white ${on ? 'bg-accent text-muste' : 'bg-black/60'}`}>{on && <Icon.check />}</span>
                </button>
                <span className={`mt-1 mb-1.5 block text-center text-sm leading-tight font-bold hyphens-auto ${on ? '' : 'text-white/60'}`} lang="fi">{p.nimi}{p.paikallinen && <span className="block text-xs font-normal text-white/65">{t.host.paikallinen}</span>}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <footer className="flex justify-center border-t border-white/10 bg-ink px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"><Button className="w-full max-w-md" disabled={!riittaa} onClick={valmis}>{t.host.valmis}</Button></footer>
    </div>
  );
}
