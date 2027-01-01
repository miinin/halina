import { useState } from 'react';
import { pelinTyyppi } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { PeliKuva, tyypinVari } from '../leiri/pelikuvat.tsx';
import { pelikerrat } from '../lib/ohjelma.ts';
import { Arkki } from '../play/Arkki.tsx';
import { AsetusIkkuna } from './Asetukset.tsx';

/** Illan pelit ja montako kertaa kukin on pelattu. Eniten pelattu on ylimpänä. */
const Lista = ({ pelatut }: { pelatut: readonly string[] }) => (
  <ul data-testid="pelatut-lista" className="grid grid-cols-1 gap-2 @lg:grid-cols-2">
    {pelikerrat(pelatut).map(({ mode, n }) => (
      <li key={mode} className="flex min-h-16 items-center gap-3 rounded-xl bg-white/8 py-1.5 pr-4 pl-2" style={{ boxShadow: `inset 5px 0 0 ${tyypinVari(pelinTyyppi(mode))}` }}>
        <span className="ml-1.5 h-13 w-13 shrink-0"><PeliKuva m={mode} /></span>
        <span className="min-w-0 flex-1 text-lg leading-tight font-bold">{t.modes[mode].name}</span>
        <span className="shrink-0 font-display text-2xl font-extrabold text-accent" aria-label={t.pelatut.kertaa(n)}>{n}×</span>
      </li>
    ))}
  </ul>
);

/** Nappi, joka avaa illan pelit. Näkyy, kun ensimmäinen peli on pelattu loppuun. Puhelimessa lista nousee alhaalta. */
export function PelatutPelit({ pelatut, puhelin = false, className = '' }: { pelatut: readonly string[]; puhelin?: boolean; className?: string }) {
  const [auki, setAuki] = useState(false);
  const yhteensa = pelikerrat(pelatut).reduce((a, x) => a + x.n, 0);
  if (!yhteensa) return null;
  const sulje = () => setAuki(false);
  const sisalto = (
    <>
      <p className="text-white/85">{t.pelatut.yhteensa(yhteensa)}</p>
      <div className="@container"><Lista pelatut={pelatut} /></div>
    </>
  );
  return (
    <>
      <button type="button" data-testid="pelatut" onClick={() => setAuki(true)} className={`flex min-h-12 items-center gap-2 rounded-xl bg-white/12 px-4 font-bold hover:bg-white/20 ${className}`}>
        <Icon.check /> {t.pelatut.otsikko} <span className="rounded-full bg-good px-2 py-0.5 text-sm leading-tight text-muste">{yhteensa}</span>
      </button>
      {auki && (puhelin ? <Arkki otsikko={t.pelatut.otsikko} sulje={sulje}>{sisalto}</Arkki> : <AsetusIkkuna otsikko={t.pelatut.otsikko} kuvake={<Icon.check />} valmis={t.play.close} sulje={sulje}>{sisalto}</AsetusIkkuna>)}
    </>
  );
}
