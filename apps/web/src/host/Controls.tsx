import { useEffect, useState } from 'react';
import { onLeiripeli, type LeiriModeId } from '@halina/engine';
import { Ikoni } from '../leiri/osat.tsx';
import { t } from '../i18n/fi.ts';
import { setMuted, useAanetEstetty, useMykistetty } from '../lib/sound.ts';
import { Button } from '../components/ui.tsx';
import { MatkaIkkuna, tuloksenNappi } from '../leiri/matkat.tsx';
import type { TikkiPeli } from '@halina/engine';
import { Icon } from '../components/icons.tsx';
import { JatkoTaytto, useSuoja } from '../components/Jatko.tsx';
import { Koputukset, OviNappi } from '../components/Ovi.tsx';
import { suojattu, useAutomaatti } from '../lib/jatkuu.ts';
import { setOhjeet, setPuhe, speak, stopSpeaking, useOhjeet, usePuhe } from '../lib/speech.ts';
import { AsetusIkkuna, AsetusOsa, LaitteenAsetukset } from './Asetukset.tsx';
import { useKokoNaytto, vaihdaKokoNaytto } from '../lib/mukavuus.ts';
import { sanottava } from './Stage.tsx';
import { onTaysi } from '../leiri/uudetStage.tsx';
import type { HostLike as HostController } from './controller.ts';

/** sekunnit palkintokorokkeella ennen paluuta pelin valintaan */
const PALUU_S = 60;

const lue = (ctrl: HostController) => {
  const v = (ctrl.game?.phase?.view ?? {}) as Record<string, any>;
  speak(sanottava(v, true), true);
};

export function Controls({ ctrl, navClass = 'fixed inset-x-0 bottom-0' }: { ctrl: HostController; navClass?: string }) {
  const muted = useMykistetty();
  const automaatti = useAutomaatti();
  const estetty = useAanetEstetty();
  const [asetukset, setAsetukset] = useState(false);
  const [matkat, setMatkat] = useState(false);
  const nakyma = ctrl.game?.phase?.view as { kind?: string; peli?: TikkiPeli; taso?: number; lapi?: boolean; rajaton?: boolean; seuraava?: unknown } | undefined;
  const matkanTulos = nakyma?.kind === 'l-tikki-tulos' ? nakyma : null;
  const tikki = nakyma?.kind?.startsWith('l-tikki-') ? { peli: nakyma.peli!, taso: nakyma.taso! } : null;
  const koko = useKokoNaytto();
  const [modOpen, setModOpen] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const s = ctrl.state;
  const suojassa = useSuoja(s);
  const podium = ctrl.game?.stage === 'podium';
  const texts = ctrl.freeTexts();
  const flagged = texts.filter((x) => x.flagged && !x.hidden && !ctrl.reviewed.has(x.uid)).length;
  const leiri = (ctrl.game?.teams?.length ?? 0) > 0;
  const palkinnot = s?.stage === 'palkinnot';
  // eteenpäin napilla, välilyönnillä tai nuolella, tai peli jatkuu hetken päästä itsestään
  const jatka = !!s && s.durationMs <= 0;
  // tuplana tai juuri vaiheen vaihduttua painettu Jatka ei saa hypätä vaiheen yli
  const etene = () => {
    if (s && !suojattu(s, ctrl.now())) void ctrl.next();
  };
  useEffect(() => {
    if (!leiri || podium || ctrl.esittely) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.repeat || /INPUT|TEXTAREA|SELECT|BUTTON/.test(el.tagName)) return;
      if ([' ', 'ArrowRight', 'PageDown'].includes(e.key) && !s?.input) {
        e.preventDefault();
        etene();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctrl, leiri, podium, s?.stepKey, ctrl.esittely]);
  // vetäjä voi pyytää lukemaan uudelleen puhelimesta
  useEffect(() => ctrl.kuuntele?.((k) => k.tyyppi === 'lue' && !ctrl.esittely && lue(ctrl)), [ctrl]);
  const isBluff = s?.input === 'text' || s?.phase === 'choose';
  // pelin päätyttyä palataan itsestään pelin valintaan, ellei joku halua jäädä katsomaan tuloksia
  const [paluu, setPaluu] = useState<number | null>(null);
  useEffect(() => {
    if (!podium) return setPaluu(null);
    setPaluu(PALUU_S);
    const id = setInterval(() => setPaluu((x) => (x === null ? null : x - 1)), 1000);
    return () => clearInterval(id);
  }, [podium, s?.stepKey]);
  useEffect(() => {
    if (podium && paluu === 0) void ctrl.toLobby();
  }, [ctrl, podium, paluu]);

  return (
    <>
      {ctrl.ovi && <Koputukset koputtajat={ctrl.ovi.koputtajat} paasta={(u) => void ctrl.paasta?.(u)} hylkaa={(u) => void ctrl.hylkaa?.(u)} className="fixed right-4 bottom-20 z-30 w-88 text-lg shadow-2xl" />}
      {modOpen && isBluff && (
        <aside className="fixed right-4 bottom-20 z-30 max-h-[60vh] w-96 overflow-auto rounded-2xl bg-ink2 p-4 shadow-2xl ring-1 ring-white/20">
          <h2 className="mb-3 font-black">{t.host.moderation}</h2>
          {texts.length === 0 && <p className="text-white/60">{t.host.moderationEmpty}</p>}
          <ul className="flex flex-col gap-2">
            {texts.map((x) => (
              <li key={x.uid} className={`flex items-center gap-2 rounded-lg p-2 ${x.flagged ? 'bg-bad/20' : 'bg-white/5'}`}>
                <span className={`flex-1 ${x.hidden ? 'line-through opacity-50' : ''} ${x.flagged && !ctrl.reviewed.has(x.uid) ? 'blur-sm hover:blur-none' : ''}`}>
                  {x.text}
                </span>
                <span className="text-xs text-white/50">{ctrl.roster[x.uid]?.name}</span>
                {x.flagged && !x.hidden && !ctrl.reviewed.has(x.uid) && (
                  <button type="button" className="rounded bg-white/10 px-2 py-1 text-xs" onClick={() => ctrl.markReviewed(x.uid)}>
                    OK
                  </button>
                )}
                {!x.hidden ? (
                  <button type="button" className="rounded bg-bad px-2 py-1 text-xs font-bold" onClick={() => void ctrl.hideText(x.uid)}>
                    {t.host.hide}
                  </button>
                ) : (
                  <span className="text-xs">{t.host.hidden}</span>
                )}
              </li>
            ))}
          </ul>
        </aside>
      )}
      <nav className={`${navClass} z-20 flex items-center gap-2 border-t border-line bg-ink/95 px-4 ${onTaysi(ctrl.game?.phase?.view ?? {}) ? 'py-1' : 'py-3'} backdrop-blur`}>
        {palkinnot && <Button onClick={etene} disabled={suojassa && !!s.itsestaan} className="text-lg"><Icon.skip /> {t.palkinnot.ohita}</Button>}
        {!podium && !palkinnot && s && (
          <>
            {jatka && leiri && (
              <Button variant={s.input && !matkanTulos ? 'ghost' : 'primary'} onClick={etene} disabled={suojassa && !!s.itsestaan} className="relative isolate overflow-hidden text-lg">
                <JatkoTaytto state={s} now={() => ctrl.now()} paalla={automaatti} />
                <Icon.play /> <span>{matkanTulos ? tuloksenNappi(matkanTulos) : s.input ? t.host.skipWaiting : t.host.continue}</span>
              </Button>
            )}
            {s.paused ? (
              <Button variant={jatka ? 'ghost' : 'primary'} onClick={() => void ctrl.resume()}><Icon.play /> {t.host.tauoltaPois}</Button>
            ) : (
              <Button variant="ghost" onClick={() => void ctrl.pause()}>
                <Icon.pause /> {t.host.pause}
              </Button>
            )}
            {!(jatka && leiri) && (
              <Button variant="ghost" onClick={etene} disabled={s.paused || (suojassa && !!s.itsestaan)}>
                <Icon.skip /> {t.host.skip}
              </Button>
            )}
            {leiri && (
              <Button variant="ghost" onClick={() => lue(ctrl)}>
                <Icon.sound /> {t.host.readAgain}
              </Button>
            )}
            {tikki && (
              <Button variant="ghost" data-testid="vaihda-matka" onClick={() => setMatkat(true)}><Icon.repeat /> Vaihda matkaa</Button>
            )}
            {matkanTulos?.seuraava != null && (
              <Button variant="ghost" data-testid="vaihda-peli" onClick={() => void ctrl.vaihdaMatka(0)}><Icon.skip /> {matkanTulos.rajaton ? 'Vaihda peliä' : 'Seuraava peli'}</Button>
            )}
            {s.phase === 'varoitus' && ctrl.game?.plan.length === 1 && <Button variant="ghost" onClick={() => void ctrl.toLobby()}>{t.varoitus.toinen}</Button>}
            {s.stage === 'intro' && s.phase !== 'varoitus' && s.mode && onLeiripeli(s.mode as LeiriModeId) && (
              <Button variant="ghost" data-testid="esittely" onClick={() => ctrl.asetaEsittely(s.mode as LeiriModeId)}>
                <Ikoni n="film-projector" className="h-6 w-6" /> {t.host.katsoEsittely}
              </Button>
            )}
          </>
        )}
        {isBluff && (
          <Button variant={flagged ? 'danger' : 'ghost'} onClick={() => setModOpen((o) => !o)}>
            <Icon.shield /> {t.host.moderation}
            {flagged > 0 && ` (${flagged})`}
          </Button>
        )}
        {podium && (
          <>
            {ctrl.pelaa && ctrl.ehdotukset?.map((x) => (
              <Button key={x.mode} onClick={() => void ctrl.pelaa!([x])}><Icon.play /> {t.modes[x.mode].name}</Button>
            ))}
            <Button variant="ghost" onClick={() => void ctrl.rematch()}>
              <Icon.repeat /> {t.vetaja.uusinta}
            </Button>
            <Button variant="ghost" onClick={() => void ctrl.toLobby()}>
              {t.vetaja.aulaan}
            </Button>
            {paluu !== null && paluu > 0 && (
              <span className="flex items-center gap-2 text-sm whitespace-nowrap text-white/75">
                {t.host.paluu(paluu)}
                <button type="button" onClick={() => setPaluu(null)} className="rounded-lg bg-white/10 px-2.5 py-1 text-sm font-bold hover:bg-white/20">{t.host.jaaTahan}</button>
              </span>
            )}
          </>
        )}
        {matkat && tikki && <MatkaIkkuna peli={tikki.peli} nyt={tikki.taso} valitse={(n) => void ctrl.vaihdaMatka(n)} sulje={() => setMatkat(false)} />}
        <div className="ml-auto flex gap-2">
          {/* mikä tahansa napautus avaa äänet; nappi kertoo, että sellainen tarvitaan */}
          {estetty && !muted && <Button className="text-lg"><Icon.sound /> {t.host.aanetNappi}</Button>}
          <Button variant="ghost" onClick={() => setAsetukset(true)}><Icon.settings /> {t.vetaja.asetukset}</Button>
          {asetukset && <AsetusIkkuna sulje={() => setAsetukset(false)}>
            {ctrl.ovi && <AsetusOsa otsikko={t.ovi.otsikko}><OviNappi kiinni={ctrl.ovi.kiinni} vaihda={(k) => void ctrl.asetaOvi?.(k)} className="self-start" /></AsetusOsa>}
            <LaitteenAsetukset />
          </AsetusIkkuna>}
          {document.fullscreenEnabled && (
            <Button variant="ghost" onClick={vaihdaKokoNaytto} aria-label={koko ? t.host.exitFullscreen : t.host.fullscreen}>
              {koko ? <Icon.exitFullscreen /> : <Icon.fullscreen />}
            </Button>
          )}
          <Button
            variant="ghost"
            onClick={() => {
              setMuted(!muted);
              if (!muted) stopSpeaking();
            }}
            aria-label={muted ? t.host.unmute : t.host.mute}
          >
            {muted ? <Icon.mute /> : <Icon.sound />}
          </Button>
          {!podium && (
            <Button
              variant={confirmEnd ? 'danger' : 'ghost'}
              onClick={() => {
                if (confirmEnd) {
                  setConfirmEnd(false);
                  void ctrl.toLobby();
                } else {
                  setConfirmEnd(true);
                  setTimeout(() => setConfirmEnd(false), 4000);
                }
              }}
            >
              {confirmEnd ? t.host.confirmEnd : t.host.endGame}
            </Button>
          )}
        </div>
      </nav>
    </>
  );
}
