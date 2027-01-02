import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { setAnimaatiot, useAnimaatiokytkin } from '../lib/animaatiot.ts';
import { setAutomaatti, useAutomaatti } from '../lib/jatkuu.ts';
import { useIkkuna } from '../lib/ikkuna.ts';
import { useKokoNaytto, vaihdaKokoNaytto } from '../lib/mukavuus.ts';
import { setMuted, sfx, useMykistetty } from '../lib/sound.ts';
import { setOhjeet, setPuhe, speak, useOhjeet, usePuhe, useKertoja } from '../lib/speech.ts';

/** Yksi asetus: teksti, selitys ja kytkin. Sama rivi televisiossa ja vetäjän puhelimessa. */
export function AsetusRivi({ tila, muuta, teksti, ohje, lukossa = false, testid }: { tila: boolean; muuta: (v: boolean) => void; teksti: string; ohje?: string; lukossa?: boolean; testid?: string }) {
  return (
    <label className={`flex min-h-12 cursor-pointer items-center gap-4 rounded-xl bg-white/8 px-3.5 py-2.5 ${lukossa ? 'opacity-55' : 'hover:bg-white/12'}`}>
      <span className="min-w-0 flex-1 leading-tight font-bold">{teksti}{ohje && <span className="mt-0.5 block text-sm leading-snug font-normal text-white/75">{ohje}</span>}</span>
      <input type="checkbox" role="switch" checked={tila} disabled={lukossa} onChange={(e) => muuta(e.target.checked)} data-testid={testid} className="peer sr-only" />
      <span aria-hidden className="relative h-8 w-14 shrink-0 rounded-full bg-white/20 transition-colors peer-checked:bg-accent peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white after:absolute after:top-1 after:left-1 after:h-6 after:w-6 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-6 peer-checked:after:bg-muste" />
    </label>
  );
}

export const AsetusOsa = ({ otsikko, children }: { otsikko: string; children: ReactNode }) => (
  <section aria-label={otsikko} className="flex flex-col gap-2">
    <h3 className="text-lg font-extrabold text-accent">{otsikko}</h3>
    {children}
  </section>
);

/** Tämän laitteen äänet ja näyttö. Sääntöjen ja kysymysten lukeminen ovat erillisiä: kumpikaan ei riipu toisesta. */
export function LaitteenAsetukset() {
  const mykistetty = useMykistetty();
  const ohjeet = useOhjeet();
  const puhe = usePuhe();
  const kertoja = useKertoja();
  const animaatiot = useAnimaatiokytkin();
  const koko = useKokoNaytto();
  const automaatti = useAutomaatti();
  return (
    <>
      <AsetusOsa otsikko={t.asetukset.aanet}>
        <AsetusRivi tila={ohjeet} muuta={setOhjeet} teksti={t.host.ohjeetAaneen} ohje={t.host.ohjeetItse} testid="ohjeet" />
        <AsetusRivi tila={puhe} muuta={setPuhe} teksti={t.host.puhe} testid="puhe" />
        <AsetusRivi tila={!mykistetty} muuta={(v) => setMuted(!v)} teksti={t.host.aanetPaalla} ohje={t.asetukset.aanetInfo} />
        {(puhe || ohjeet) && !kertoja && <p className="text-sm font-semibold text-accent2">{t.host.eiKertojaa}</p>}
        <button type="button" disabled={mykistetty} onClick={() => { sfx.reveal(); setTimeout(() => speak(t.host.aaniKoe, true), 700); }} className="flex min-h-11 items-center gap-2 self-start rounded-xl bg-white/12 px-4 font-bold hover:bg-white/20 disabled:opacity-40"><Icon.sound /> {t.host.kokeileAanta}</button>
      </AsetusOsa>
      <AsetusOsa otsikko={t.asetukset.eteneminen}>
        <AsetusRivi tila={automaatti} muuta={setAutomaatti} teksti={t.host.automaatti} ohje={t.host.automaattiInfo} testid="automaatti" />
      </AsetusOsa>
      <AsetusOsa otsikko={t.asetukset.naytto}>
        <AsetusRivi tila={animaatiot} muuta={setAnimaatiot} teksti={t.host.animaatiotPaalla} ohje={t.host.animaatiotInfo} />
        {document.fullscreenEnabled && <AsetusRivi tila={koko} muuta={vaihdaKokoNaytto} teksti={t.host.fullscreen} ohje={t.asetukset.kokoInfo} />}
      </AsetusOsa>
    </>
  );
}

/** Asetusten ikkuna isolla näytöllä. */
export function AsetusIkkuna({ sulje, children, otsikko = t.vetaja.asetukset, kuvake = <Icon.settings />, valmis = t.host.valmis, leveys = 'max-w-2xl' }: { leveys?: string; valmis?: string; sulje: () => void; children: ReactNode; otsikko?: string; kuvake?: ReactNode }) {
  const ikkuna = useIkkuna<HTMLDivElement>(sulje);
  return createPortal(
    <div ref={ikkuna} tabIndex={-1} role="dialog" aria-modal="true" aria-label={otsikko} onClick={sulje} className="outline-none fixed inset-0 z-50 grid grid-rows-[minmax(0,1fr)] place-items-center bg-black/65 p-4 text-white backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className={`flex max-h-full w-full ${leveys} flex-col rounded-3xl bg-ink2 shadow-2xl`}>
        <div className="flex items-center gap-3 px-6 pt-5 pb-3">
          <h2 className="flex flex-1 items-center gap-3 font-display text-2xl font-extrabold">{kuvake} {otsikko}</h2>
          <button type="button" autoFocus onClick={sulje} className="flex min-h-12 items-center gap-2 rounded-xl bg-accent px-5 text-lg font-extrabold text-muste">{valmis}</button>
        </div>
        <div className="flex min-h-0 flex-col gap-6 overflow-y-auto overscroll-contain px-6 pt-1 pb-6">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

/** Ratas, jonka takana ovat asetukset. */
export const AsetusNappi = ({ onClick, className = '' }: { onClick: () => void; className?: string }) => (
  <button type="button" onClick={onClick} data-testid="asetukset" className={`flex min-h-12 items-center gap-2 rounded-xl bg-white/12 px-4 font-bold hover:bg-white/20 [&_svg]:h-6 [&_svg]:w-6 ${className}`}><Icon.settings /> {t.vetaja.asetukset}</button>
);
