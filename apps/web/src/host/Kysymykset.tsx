import { useState } from 'react';
import { createPortal } from 'react-dom';
import { KYMPPI_AIHEET, KYMPPI_TASOT, type KymppiAihe, type KymppiTaso, type KymppiValinta } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Button } from '../components/ui.tsx';
import { Icon } from '../components/icons.tsx';
import { useIkkuna } from '../lib/ikkuna.ts';
import { KYMPPI_PAINO_ENINTAAN } from '../lib/muisti.ts';
import { Ikoni } from '../leiri/osat.tsx';

export interface KysymysValinta {
  valinta: KymppiValinta;
  aseta: (valinta: KymppiValinta) => void;
}

/** Täyden kympin aiheiden osuudet ja vaikeustasot. Sama televisiossa, vetäjän puhelimessa ja Kokeile-sivulla. */
export function KysymysNappi({ valinta, aseta }: KysymysValinta) {
  const [auki, setAuki] = useState(false);
  const aiheita = KYMPPI_AIHEET.filter((x) => valinta.painot[x] > 0).length;
  return (
    <>
      <button type="button" data-testid="kysymykset" onClick={() => setAuki(true)} className="flex min-h-11 items-center gap-2 self-start rounded-xl bg-white/12 px-3.5 py-2 text-left leading-tight font-bold hover:bg-white/20">
        <Ikoni n="podium" className="h-6 w-6 shrink-0" />{t.kymppi.nappi(aiheita, valinta.tasot.length)}
      </button>
      {auki && createPortal(<Valitsin valinta={valinta} aseta={aseta} sulje={() => setAuki(false)} />, document.body)}
    </>
  );
}

/** Aiheen liukukytkin ja sen osuus kaikista kysymyksistä */
function Liuku({ aihe, paino, osuus, aseta }: { aihe: KymppiAihe; paino: number; osuus: number; aseta: (n: number) => void }) {
  const teksti = paino ? `${Math.max(1, Math.round(osuus * 100))} %` : t.kymppi.eiMukana;
  return (
    <label className="flex min-h-10 items-center gap-3 md:min-h-14">
      <span className={`w-24 shrink-0 leading-tight font-bold md:w-32 md:text-xl ${paino ? '' : 'text-white/75'}`}>{t.kymppi.aiheet[aihe]}</span>
      <input type="range" data-aihe={aihe} min={0} max={KYMPPI_PAINO_ENINTAAN} step={1} value={paino} aria-valuetext={teksti} onChange={(e) => aseta(Number(e.target.value))} className="h-10 min-w-0 flex-1 cursor-pointer accent-[var(--color-accent)]" />
      <span className={`w-16 shrink-0 text-right leading-tight tabular-nums md:w-24 ${paino ? 'text-lg font-extrabold text-accent md:text-2xl' : 'text-sm text-white/75 md:text-base'}`}>{teksti}</span>
    </label>
  );
}

/** Muutos tulee voimaan, kun valinta suljetaan Valmis-napista. */
function Valitsin({ valinta, aseta, sulje }: KysymysValinta & { sulje: () => void }) {
  const [painot, setPainot] = useState(valinta.painot);
  const [tasot, setTasot] = useState<KymppiTaso[]>(valinta.tasot);
  const summa = KYMPPI_AIHEET.reduce((n, x) => n + painot[x], 0);
  const valmis = summa > 0 && tasot.length > 0;
  const ikkuna = useIkkuna<HTMLDivElement>(sulje);
  return (
    <div ref={ikkuna} tabIndex={-1} role="dialog" aria-modal="true" aria-label={t.kymppi.otsikko} className="outline-none fixed inset-0 z-50 flex flex-col bg-[#0b171f] text-white">
      <header className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 pt-2 pb-1 md:pt-5 md:pb-3">
        <h2 className="flex-1 font-display text-xl font-extrabold md:text-4xl">{t.kymppi.otsikko}</h2>
        <button type="button" onClick={sulje} aria-label={t.play.peruuta} className="grid h-11 w-11 place-items-center rounded-full bg-white/12"><Icon.close /></button>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-2">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 md:gap-6">
          <section>
            <h3 className="leading-tight font-extrabold md:mb-1 md:text-2xl">{t.kymppi.aiheetOtsikko}</h3>
            {KYMPPI_AIHEET.map((x) => <Liuku key={x} aihe={x} paino={painot[x]} osuus={summa ? painot[x] / summa : 0} aseta={(n) => setPainot({ ...painot, [x]: n })} />)}
          </section>
          <section>
            <h3 className="leading-tight font-extrabold md:text-2xl">{t.kymppi.tasotOtsikko}</h3>
            <p className="mb-1.5 text-sm leading-snug text-white/80 md:mb-3 md:text-lg">{t.kymppi.tasotOhje}</p>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
              {KYMPPI_TASOT.map((x) => {
                const on = tasot.includes(x);
                return (
                  <button key={x} type="button" data-taso={x} aria-pressed={on} onClick={() => setTasot(KYMPPI_TASOT.filter((y) => (y === x ? !on : tasot.includes(y))))} className={`flex min-h-11 items-center gap-2 rounded-xl px-3 py-1.5 text-left leading-tight font-bold md:min-h-14 md:text-xl ${on ? 'bg-paperi text-muste' : 'bg-white/10 text-white/80'}`}>
                    <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 md:h-7 md:w-7 ${on ? 'border-muste bg-accent' : 'border-white/70'}`}>{on && <Icon.check />}</span>{t.kymppi.tasot[x]}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
      <footer className="flex flex-col items-center gap-1.5 border-t border-white/10 bg-ink px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {!valmis && <p role="status" className="font-bold text-accent">{summa ? t.kymppi.valitseTaso : t.kymppi.valitseAihe}</p>}
        <Button className="w-full max-w-md" disabled={!valmis} onClick={() => { aseta({ painot, tasot }); sulje(); }}>{t.host.valmis}</Button>
      </footer>
    </div>
  );
}
