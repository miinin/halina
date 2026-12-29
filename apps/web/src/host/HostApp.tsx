import { useEffect, useMemo, useRef, useState } from 'react';
import '../leiri/televisionkuvat.ts';
import { firebase, signIn, storage } from '../lib/firebase.ts';
import { t } from '../i18n/fi.ts';
import { Button } from '../components/ui.tsx';
import { Logo } from '../components/Logo.tsx';
import { HostController } from './controller.ts';
import { Lobby } from './Lobby.tsx';
import { Stage } from './Stage.tsx';
import { Esittely } from '../esittely/Esittely.tsx';
import { Controls } from './Controls.tsx';
import { useHostSounds } from './sounds.ts';
import { puheSallittu } from '../lib/speech.ts';
import { sfx, useAanetEstetty } from '../lib/sound.ts';
import { Avautuu } from '../components/Avautuu.tsx';
import { Ruutu, Virheruutu } from '../components/Ruutu.tsx';
import { AaniIlmoitus } from './Aanet.tsx';
import { poistaHuone, ROOM_TTL_MS } from '../lib/room.ts';
import { useHereilla, vaihdaKokoNaytto } from '../lib/mukavuus.ts';

interface SavedRoom {
  code: string;
  createdAt: number;
}

export default function HostApp() {
  const fb = useMemo(() => firebase('host'), []);
  const store = useMemo(() => storage(fb), [fb]);
  const [uid, setUid] = useState<string | null>(null);
  const [ctrl, setCtrl] = useState<HostController | null>(null);
  const [resumable, setResumable] = useState<SavedRoom | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void (async () => {
      try {
        const id = await signIn(fb);
        setUid(id);
        const kaikki = store.get<SavedRoom[]>('rooms') ?? [];
        const rooms = kaikki.filter((r) => Date.now() - r.createdAt < ROOM_TTL_MS);
        store.set('rooms', rooms);
        const last = store.get<SavedRoom>('current');
        if (last && rooms.some((r) => r.code === last.code)) setResumable(last);
        else await create(id);
        // vanhat huoneet siivotaan vasta, kun uusi on pystyssä: niiden poisto ei hidasta avaamista
        void HostController.cleanup(fb.db, kaikki);
      } catch (e) {
        console.error(e);
        setError(true);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // näyttö ei sammu kesken pelin
  useHereilla();
  // F vaihtaa koko näytön, kun kirjoituskenttä ei ole valittuna
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) return;
      if (e.key === 'f' || e.key === 'F') vaihdaKokoNaytto();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  // vahingossa suljettu välilehti kesken pelin kysyy ensin
  useEffect(() => {
    const varoita = (e: BeforeUnloadEvent) => {
      const g = ctrl?.game;
      if (g && g.stage !== 'podium') e.preventDefault();
    };
    window.addEventListener('beforeunload', varoita);
    return () => window.removeEventListener('beforeunload', varoita);
  }, [ctrl]);

  async function create(id = uid!) {
    setBusy(true);
    try {
      const c = await HostController.create(fb.db, id);
      const room = { code: c.code, createdAt: Date.now() };
      // uusi huone korvaa vanhan: vanhaan ei enää pääse, joten sen pelaajatiedot poistetaan
      const vanha = resumable;
      store.set('rooms', [...(store.get<SavedRoom[]>('rooms') ?? []).filter((r) => r.code !== vanha?.code), room]);
      store.set('current', room);
      setResumable(null);
      setCtrl(c);
      if (vanha) void poistaHuone(fb.db, vanha.code).catch(() => {});
    } catch (e) {
      console.error(e);
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  async function resume(room: SavedRoom) {
    setBusy(true);
    const c = await HostController.resume(fb.db, uid!, room.code).catch(() => null);
    setBusy(false);
    if (c) {
      setResumable(null);
      setCtrl(c);
    } else {
      await create();
    }
  }

  useEffect(() => () => ctrl?.dispose(), [ctrl]);

  if (error) return <Virheruutu />;
  if (resumable && !ctrl)
    return (
      <main className="grid h-full place-items-center">
        <div className="flex flex-col gap-4 text-center">
          <Logo className="mx-auto h-40 w-auto" />
          <h1 className="font-display text-5xl font-extrabold">{t.appName}</h1>
          <Button disabled={busy} onClick={() => resume(resumable)} className="text-2xl">
            {t.host.resume(resumable.code)}
          </Button>
          <Button variant="ghost" disabled={busy} onClick={() => create()}>
            {t.host.newRoom}
          </Button>
          <p className="text-white/75">{t.host.newRoomInfo}</p>
        </div>
      </main>
    );
  if (!ctrl) return <Avautuu />;
  return (
    <HostRoom
      ctrl={ctrl}
      unohda={() => {
        store.set('rooms', (store.get<SavedRoom[]>('rooms') ?? []).filter((r) => r.code !== ctrl.code));
        store.set('current', null);
      }}
    />
  );
}

function useCtrl(ctrl: HostController) {
  const [, force] = useState(0);
  useEffect(() => {
    const off = ctrl.subscribe(() => force((x) => x + 1));
    return () => void off();
  }, [ctrl]);
}

function HostRoom({ ctrl, unohda }: { ctrl: HostController; unohda: () => void }) {
  useCtrl(ctrl);
  const { lopetettu } = ctrl;
  useEffect(() => {
    if (lopetettu) unohda();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lopetettu]);
  useHostSounds(ctrl);
  const estetty = useAanetEstetty();
  const oli = useRef(false);
  useEffect(() => {
    if (oli.current && !estetty) {
      sfx.join();
      puheSallittu();
    }
    oli.current = estetty;
  }, [estetty]);
  // dev: testit ja botit voivat tarkastella hostin tilaa
  if (import.meta.env.DEV) (window as any).__halinaHost = ctrl;
  if (lopetettu)
    return (
      <Ruutu otsikko={t.host.lopetettu} teksti={t.host.lopetettuOhje}>
        <a href="/" className="flex min-h-14 items-center justify-center rounded-lg bg-accent px-6 text-xl font-bold text-ink">{t.common.etusivulle}</a>
      </Ruutu>
    );
  const inGame = !!ctrl.game && ctrl.state?.stage !== 'lobby';
  return (
    <div className="flex h-full min-h-screen flex-col">
      {inGame ? (
        <>
          <Stage ctrl={ctrl} />
          <Controls ctrl={ctrl} />
        </>
      ) : (
        <>
          <AaniIlmoitus />
          <Lobby ctrl={ctrl} />
        </>
      )}
      {ctrl.esittely && <Esittely key={ctrl.esittely} mode={ctrl.esittely} sulje={() => ctrl.asetaEsittely(null)} kuuntele={(fn) => ctrl.kuuntele((k) => k.tyyppi === 'esittelyKohta' && fn(k.arvo === '-1' ? -1 : 1))} />}
      {ctrl.error && (
        <div role="alert" className="fixed top-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-4 rounded-2xl bg-accent2 py-2 pr-2 pl-5 text-lg font-bold text-ink shadow-xl">
          {t.host.tallennusVirhe}
          <button type="button" onClick={() => ctrl.kuittaaVirhe()} className="min-h-11 rounded-xl bg-ink px-4 text-white">{t.host.selva}</button>
        </div>
      )}
    </div>
  );
}
