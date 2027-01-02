import { useEffect, useMemo, useRef, useState } from 'react';
import { get, ref } from 'firebase/database';
import '../leiri/televisionkuvat.ts';
import { firebase, signIn, storage } from '../lib/firebase.ts';
import { t } from '../i18n/fi.ts';
import { Button } from '../components/ui.tsx';
import { Logo } from '../components/Logo.tsx';
import { HostController } from './controller.ts';
import { JatkaPelia } from './JatkaPelia.tsx';
import { Lobby } from './Lobby.tsx';
import { Stage } from './Stage.tsx';
import { Esittely } from '../esittely/Esittely.tsx';
import { Controls } from './Controls.tsx';
import { useHostSounds } from './sounds.ts';
import { puheSallittu, stopSpeaking } from '../lib/speech.ts';
import { sfx, useAanetEstetty } from '../lib/sound.ts';
import { Avautuu } from '../components/Avautuu.tsx';
import { Ruutu, Virheruutu } from '../components/Ruutu.tsx';
import { AaniIlmoitus } from './Aanet.tsx';
import { paths, poistaHuone, ROOM_TTL_MS } from '../lib/room.ts';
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
  /** kesken olevan pelin tuominen tälle ruudulle: huonekoodi valmiiksi, jos se tiedetään */
  const [jatka, setJatka] = useState<string | null>(() => (new URLSearchParams(location.search).has('jatka') ? '' : null));
  /** huone, jonka peli jatkuu toisella ruudulla */
  const [siirtynyt, setSiirtynyt] = useState<string | null>(null);
  const started = useRef(false);

  async function avaa(id: string) {
    const last = store.get<SavedRoom>('current');
    if (last && (store.get<SavedRoom[]>('rooms') ?? []).some((r) => r.code === last.code)) setResumable(last);
    else await create(id);
  }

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
        if (jatka === null) await avaa(id);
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
      return;
    }
    const nyt = await get(ref(fb.db, `${paths.meta(room.code)}/hostUid`)).catch(() => null);
    if (nyt?.exists() && nyt.val() !== uid) siirtyi(room.code);
    else await create();
  }

  const unohda = (code: string) => {
    store.set('rooms', (store.get<SavedRoom[]>('rooms') ?? []).filter((r) => r.code !== code));
    store.set('current', null);
  };
  /** Vetäjä on vaihtanut pelin toiselle ruudulle. */
  function siirtyi(code: string) {
    stopSpeaking();
    unohda(code);
    setResumable(null);
    setCtrl(null);
    setSiirtynyt(code);
  }
  /** Peli saatiin tälle ruudulle. Tämän ruudun oma tyhjä huone poistuu. */
  function saatiin(c: HostController, createdAt: number) {
    const tyhja = ctrl && ctrl.code !== c.code ? ctrl.code : null;
    const room = { code: c.code, createdAt };
    store.set('rooms', [...(store.get<SavedRoom[]>('rooms') ?? []).filter((r) => r.code !== tyhja && r.code !== c.code), room]);
    store.set('current', room);
    suljeJatka();
    setSiirtynyt(null);
    setResumable(null);
    setCtrl(c);
    if (tyhja) void poistaHuone(fb.db, tyhja).catch(() => {});
  }
  const suljeJatka = () => {
    setJatka(null);
    // päivitys ei avaa lomaketta uudelleen
    if (location.search.includes('jatka')) history.replaceState(null, '', location.pathname);
  };

  useEffect(() => () => ctrl?.dispose(), [ctrl]);

  if (error) return <Virheruutu />;
  if (jatka !== null && uid)
    return (
      <JatkaPelia
        db={fb.db}
        uid={uid}
        alku={jatka}
        valmis={saatiin}
        peru={() => {
          suljeJatka();
          if (!ctrl && !resumable && !siirtynyt) void avaa(uid);
        }}
      />
    );
  if (siirtynyt)
    return (
      <Ruutu otsikko={t.siirto.siirtyi} teksti={t.siirto.siirtyiOhje}>
        <Button className="min-h-14 text-xl" onClick={() => setJatka(siirtynyt)}>{t.siirto.takaisin}</Button>
        <a href="/" className="flex min-h-11 items-center justify-center font-bold underline underline-offset-4">{t.common.etusivulle}</a>
      </Ruutu>
    );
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
          <button type="button" onClick={() => setJatka('')} className="min-h-11 font-bold underline underline-offset-4">{t.siirto.linkki}</button>
        </div>
      </main>
    );
  if (!ctrl) return <Avautuu />;
  return (
    <HostRoom
      ctrl={ctrl}
      unohda={() => unohda(ctrl.code)}
      siirtyi={() => siirtyi(ctrl.code)}
      jatkaPelia={() => setJatka('')}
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

function HostRoom({ ctrl, unohda, siirtyi, jatkaPelia }: { ctrl: HostController; unohda: () => void; siirtyi: () => void; jatkaPelia: () => void }) {
  useCtrl(ctrl);
  const { lopetettu, siirtynyt } = ctrl;
  useEffect(() => {
    if (siirtynyt) siirtyi();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [siirtynyt]);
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
  // esittely avattiin pelin alkuruudusta: Pelaa ohittaa alkuruudun ja sulkee samalla esittelyn
  const pelaaEsitelty = () => {
    if (ctrl.state?.stage === 'intro') void ctrl.next();
    else ctrl.asetaEsittely(null);
  };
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
          <Lobby ctrl={ctrl} jatkaPelia={jatkaPelia} />
        </>
      )}
      {inGame && ctrl.esittely && <Esittely key={ctrl.esittely} mode={ctrl.esittely} sulje={() => ctrl.asetaEsittely(null)} pelaa={pelaaEsitelty} kuuntele={(fn) => ctrl.kuuntele((k) => k.tyyppi === 'esittelyKohta' && fn(k.arvo === '-1' ? -1 : 1))} />}
      {ctrl.error && (
        <div role="alert" className="fixed top-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-4 rounded-2xl bg-accent2 py-2 pr-2 pl-5 text-lg font-bold text-ink shadow-xl">
          {t.host.tallennusVirhe}
          <button type="button" onClick={() => ctrl.kuittaaVirhe()} className="min-h-11 rounded-xl bg-ink px-4 text-white">{t.host.selva}</button>
        </div>
      )}
    </div>
  );
}
