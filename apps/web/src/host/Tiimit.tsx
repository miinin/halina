import { t } from '../i18n/fi.ts';
import { Ikoni } from '../leiri/osat.tsx';
import { TIIMEJA_ENINTAAN } from '../lib/joukkueet.ts';
import type { TiimiAsetus } from '../lib/shared.ts';

/** Tiimien jako: samat kuin viimeksi tai uusi arvonta. Sama televisiossa ja vetäjän puhelimessa. */
export function TiimiValinta({ asetus, tiimeja, pelaajia, lapsia, onSamat, onArvo, onAsetus }: {
  asetus: TiimiAsetus;
  /** tiimejä tällä hetkellä */
  tiimeja: number;
  pelaajia: number;
  /** onko mukana sekä lapsia että aikuisia */
  lapsia: boolean;
  onSamat: () => void;
  onArvo: () => void;
  onAsetus: (a: Pick<TiimiAsetus, 'maara' | 'lapsetOmaan'>) => void;
}) {
  const nappi = 'flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl px-3 py-1.5 leading-tight font-bold';
  const askel = 'grid h-11 w-11 place-items-center rounded-lg bg-white/12 text-2xl font-black hover:bg-white/20 disabled:opacity-30';
  const muuta = (maara: number) => onAsetus({ maara, lapsetOmaan: asetus.lapsetOmaan });
  return (
    <section aria-label={t.host.tiimit} className="flex flex-col gap-2 rounded-2xl bg-black/25 p-2.5">
      <div className="flex flex-wrap gap-2">
        {asetus.viimeksi && (
          <button type="button" aria-pressed={asetus.viimeksi === 'on'} onClick={onSamat} className={`${nappi} ${asetus.viimeksi === 'on' ? 'bg-paperi text-muste' : 'bg-white/12 hover:bg-white/20'}`}>
            <Ikoni n="shaking-hands" className="h-7 w-7 shrink-0" />{t.host.samatTiimit}
          </button>
        )}
        <button type="button" onClick={onArvo} className={`${nappi} bg-white/12 hover:bg-white/20`}><Ikoni n="dice-six-faces-five" className="h-7 w-7 shrink-0" />{t.host.arvoTiimit}</button>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        <span className="flex items-center gap-2 font-bold">
          {t.host.tiimeja}
          <button type="button" className={askel} disabled={tiimeja <= 2} onClick={() => muuta(tiimeja - 1)} aria-label={t.host.vahemmanTiimeja}>−</button>
          <output aria-live="polite" className="w-6 text-center text-2xl font-black tabular-nums">{tiimeja}</output>
          <button type="button" className={askel} disabled={tiimeja >= Math.min(TIIMEJA_ENINTAAN, pelaajia)} onClick={() => muuta(tiimeja + 1)} aria-label={t.host.enemmanTiimeja}>+</button>
        </span>
        {lapsia && (
          <label className="flex min-h-11 items-center gap-2 font-bold">
            <input type="checkbox" checked={asetus.lapsetOmaan} onChange={(e) => onAsetus({ maara: asetus.maara, lapsetOmaan: e.target.checked })} className="h-5 w-5" />
            {t.host.lapsetOmaan}
          </label>
        )}
      </div>
    </section>
  );
}
