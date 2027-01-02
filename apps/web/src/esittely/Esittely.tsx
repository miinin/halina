import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, MotionConfig } from 'motion/react';
import type { LeiriModeId } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { useIkkuna } from '../lib/ikkuna.ts';
import { Ikoni } from '../leiri/osat.tsx';
import { Maisema } from '../leiri/maisema.tsx';
import { PeliTunnus } from '../leiri/pelikuvat.tsx';
import { puheAlkamassa, puheenKesto, puhuuko, speak, stopSpeaking } from '../lib/speech.ts';
import { ESITTELYT, type Aihe } from './kohtaukset.tsx';

/** Kohtauksen kesto sekunteina, kun kertoja ei puhu: teksti ehditään lukea rauhassa ja katsoa kuva. */
export const kohtauksenKesto = (teksti: string) => Math.max(6, 2.5 + teksti.length / 12.5);
/** Hengähdys kertojan viimeisen sanan jälkeen ennen seuraavaa kohtaa. */
const HENGAHDYS = 0.25;
const ASKEL_MS = 100;

/**
 * Pelin esittely koko ruudulla: kohtaukset vaihtuvat itsestään, teksti luetaan ääneen ja esitystä voi selata tai pysäyttää.
 * Avataan aina pyynnöstä: aulasta, pelin alkuruudusta tai vetäjän puhelimesta. Pelaa-painike on näkyvissä koko ajan.
 */
export function Esittely({ mode, sulje, pelaa, este, kuuntele }: { mode: LeiriModeId; sulje: () => void; /** esitelty peli alkaa heti */ pelaa: () => void; /** miksi peliä ei voi vielä aloittaa */ este?: string; /** vetäjän puhelin: −1 = edellinen, 1 = seuraava kohta */ kuuntele?: (fn: (suunta: 1 | -1) => void) => (() => void) | void }) {
  const kohtaukset = ESITTELYT[mode];
  const [i, setI] = useState(0);
  const [aika, setAika] = useState(0);
  const [tauolla, setTauolla] = useState(false);
  const nyt = kohtaukset[i];
  // kertojan kanssa kohtaus kestää täsmälleen puheen ajan, ettei loppuun jää hiljaista hetkeä
  const [puheet, setPuheet] = useState<Record<string, number>>({});
  const [puhuttu, setPuhuttu] = useState(false);
  const puhetta = puhuttu ? puheet[nyt.teksti] : undefined;
  const kesto = puhetta ? puhetta + HENGAHDYS : kohtauksenKesto(nyt.teksti);
  const viimeinen = i === kohtaukset.length - 1;
  const lopussa = viimeinen && aika >= kesto;

  const siirry = useCallback((n: number) => {
    setI(Math.max(0, Math.min(kohtaukset.length - 1, n)));
    setAika(0);
    setPuhuttu(false);
    setTauolla(false);
  }, [kohtaukset.length]);
  const askel = useRef((_: 1 | -1) => {});
  askel.current = (d) => (d === 1 && viimeinen ? setAika(kesto) : siirry(i + d));

  // kaikkien kohtausten puhe haetaan heti avattaessa: seuraava lause on valmiina, kun sen vuoro tulee
  useEffect(() => {
    let voimassa = true;
    void (async () => {
      for (const { teksti } of kohtaukset) {
        const s = voimassa && (await puheenKesto(teksti, 'ohje'));
        if (s && voimassa) setPuheet((x) => ({ ...x, [teksti]: s }));
      }
    })();
    return () => void (voimassa = false);
  }, [kohtaukset]);
  useEffect(() => {
    if (tauolla || lopussa) return;
    // kohtauksen aika käy vasta, kun kertojan ääni on alkanut
    let edellinen = performance.now();
    const id = setInterval(() => {
      const nyt = performance.now();
      const kului = (nyt - edellinen) / 1000;
      edellinen = nyt;
      if (puheAlkamassa()) return;
      if (puhuuko()) setPuhuttu(true);
      setAika((x) => x + kului);
    }, ASKEL_MS);
    return () => clearInterval(id);
  }, [tauolla, lopussa, i]);
  // puheen pituus ei ehtinyt selvitä etukäteen: se tiedetään, kun puhe loppuu
  useEffect(() => {
    if (puhuttu && !tauolla && !puhetta && !puhuuko()) setPuheet((x) => ({ ...x, [nyt.teksti]: aika }));
  }, [aika, puhuttu, tauolla, puhetta, nyt]);
  // seuraava kohtaus vasta, kun puhe on loppunut; hitainkaan ääni ei saa jäädä jumiin
  useEffect(() => {
    if (aika >= kesto && !viimeinen && (puhetta || !(puhuuko() && aika < kesto + 10))) siirry(i + 1);
  }, [aika, kesto, puhetta, viimeinen, i, siirry]);
  useEffect(() => {
    if (tauolla) stopSpeaking();
    else if (!lopussa) {
      // tauon jälkeen puhe alkaa alusta ja kuva sen mukana
      if (puhuttu) setAika(0);
      speak(nyt.teksti, false, 'ohje');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nyt, tauolla]);
  useEffect(() => stopSpeaking, []);
  useEffect(() => kuuntele?.((d) => askel.current(d)) ?? undefined, []); // eslint-disable-line react-hooks/exhaustive-deps

  const ruutu = useIkkuna<HTMLDivElement>(sulje);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const toiminto = { ArrowRight: () => askel.current(1), PageDown: () => askel.current(1), ArrowLeft: () => askel.current(-1), PageUp: () => askel.current(-1) }[e.key];
      if (toiminto) toiminto();
      else if (e.key === ' ' && !(e.target as HTMLElement).closest?.('button')) setTauolla((x) => !x);
      else return;
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);

  // 1280 × 720 skaalattuna ikkunaan
  const [k, setK] = useState(() => Math.min(innerWidth / 1280, innerHeight / 720));
  useLayoutEffect(() => {
    const mitoita = () => setK(Math.min(innerWidth / 1280, innerHeight / 720));
    window.addEventListener('resize', mitoita);
    return () => window.removeEventListener('resize', mitoita);
  }, []);

  const aiheet = [...new Set(kohtaukset.map((x) => x.aihe))] as Aihe[];
  const nappi = 'flex h-14 items-center justify-center gap-2 rounded-2xl px-5 text-xl font-extrabold disabled:opacity-35';
  return createPortal(
    <MotionConfig reducedMotion="user">
      <div ref={ruutu} role="dialog" aria-modal="true" aria-label={`${t.modes[mode].name}, esittely`} tabIndex={-1} data-testid="esittelyruutu" className={`${mode === 'verivisa' ? 'noir ' : ''}fixed inset-0 z-[60] isolate overflow-hidden bg-ink text-white outline-none`}>
        <div className="absolute inset-0 -z-10"><Maisema id={mode} aurinko={false} himmea={0.62} /></div>
        <div className="absolute top-1/2 left-1/2 flex h-[720px] w-[1280px] flex-col" style={{ transform: `translate(-50%, -50%) scale(${k})` }}>
          <header className="flex h-[76px] shrink-0 items-center gap-4 px-7 pt-3">
            <PeliTunnus m={mode} className="h-16 w-16 shrink-0" />
            <h1 className="varjo font-display text-[1.7rem] font-extrabold whitespace-nowrap">{t.modes[mode].name}</h1>
            <ol className="ml-auto flex gap-1.5">
              {aiheet.map((x) => (
                <li key={x}><button type="button" aria-current={x === nyt.aihe ? 'step' : undefined} onClick={() => siirry(kohtaukset.findIndex((y) => y.aihe === x))} className={`rounded-full px-4 py-1.5 text-lg font-extrabold whitespace-nowrap ${x === nyt.aihe ? (x === 'Vältä tätä' ? 'bg-[#ff8f7a] text-muste' : 'bg-accent text-muste') : 'bg-black/35 text-white/80'}`}>{x}</button></li>
              ))}
            </ol>
          </header>
          <div className="relative h-[460px] shrink-0" aria-hidden>
              <motion.div key={i} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28 }} className="absolute inset-x-6 inset-y-2"><Suspense fallback={null}>{nyt.kuva(Math.min(1, aika / kesto))}</Suspense></motion.div>
          </div>
          <p aria-live="polite" className="mx-7 grid h-[98px] shrink-0 place-items-center rounded-3xl bg-[#0b171f]/90 px-8 text-center text-[1.72rem] leading-[1.18] font-bold text-balance">{nyt.teksti}</p>
          <footer className="flex flex-1 items-center gap-3 px-7">
            <button type="button" onClick={() => askel.current(-1)} disabled={i === 0} aria-label={t.vetaja.edellinen} className={`${nappi} bg-white/14`}><span className="-scale-x-100"><Icon.skip /></span></button>
            <button type="button" onClick={() => (lopussa ? siirry(0) : setTauolla(!tauolla))} className={`${nappi} w-44 bg-white/14`}>{lopussa ? <><Icon.repeat /> Alusta</> : tauolla ? <><Icon.play /> {t.host.continue}</> : <><Icon.pause /> {t.host.pause}</>}</button>
            <button type="button" onClick={() => askel.current(1)} disabled={lopussa} aria-label={t.vetaja.seuraava} className={`${nappi} ${tauolla ? 'bg-accent text-muste' : 'bg-white/14'}`}><Icon.skip /></button>
            <div className="mx-3 flex flex-1 gap-1.5" role="img" aria-label={`Kohta ${i + 1}/${kohtaukset.length}`}>
              {kohtaukset.map((_, j) => <span key={j} className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/22"><span className="block h-full rounded-full bg-white" style={{ width: `${j < i ? 100 : j > i ? 0 : Math.min(100, (aika / kesto) * 100)}%` }} /></span>)}
            </div>
            <button type="button" onClick={sulje} className={`${nappi} bg-white/14`}><Icon.close /> Sulje</button>
            <button type="button" data-testid="esittely-pelaa" onClick={pelaa} disabled={!!este} className={`${nappi} whitespace-nowrap ${este ? 'bg-white/14 !text-lg !opacity-80' : `bg-accent text-muste ${lopussa ? 'ring-4 ring-white' : ''}`}`}>{este ?? <><Icon.play /> {t.kokeile.pelaaPeli}</>}</button>
          </footer>
        </div>
      </div>
    </MotionConfig>,
    document.body,
  );
}
