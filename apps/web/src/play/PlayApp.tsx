import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { push, ref, serverTimestamp, set, update, type Database } from 'firebase/database';
import { firebase, signIn, storage } from '../lib/firebase.ts';
import { serverClock, useValue } from '../lib/hooks.ts';
import { onVari, type JoukkueRow, type Joukkueet } from '../lib/joukkueet.ts';
import { LapsiKytkin } from './Tiedot.tsx';
import { joinRoom, koputtajat, lueUni, normalizeCode, paths, parseSecret, poistuHuoneesta, trackPresence, type AulaRow, type KomentoTyyppi, type KoputusRow, type Meta, type SecretRow, type SiirtoRow, type PlayerRow, type StateRow, type Uni } from '../lib/room.ts';
import { tarkistaVersio } from '../lib/versio.ts';
import { t } from '../i18n/fi.ts';
import { Logo } from '../components/Logo.tsx';
import { Button } from '../components/ui.tsx';
import { Ruutu, Virheruutu } from '../components/Ruutu.tsx';
import { PuhelinTausta } from '../leiri/maisema.tsx';
import { HyvaaYota } from '../leiri/hyvaayota.tsx';
import { Ovella } from './Ovi.tsx';
import { PlayerScreen } from './PlayerScreen.tsx';
import { SiirtoKysely, VaihdaRuutuOhje } from './VaihdaRuutu.tsx';

interface Me {
  name: string;
  /** puuttuu ennen ensimmäistä liittymistä: huone antaa vapaan värin */
  avatar?: string;
  lapsi?: boolean;
}

export default function PlayApp() {
  const fb = useMemo(() => firebase('player'), []);
  const store = useMemo(() => storage(fb), [fb]);
  const [uid, setUid] = useState<string | null>(null);
  const [code, setCode] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);
  const [virhe, setVirhe] = useState(false);
  /** huoneen ovi on kiinni: odotetaan vetäjän lupaa */
  const [ovella, setOvella] = useState<{ code: string; me: Me } | null>(null);
  /** vaihtuu, kun nukkumasta palataan peliin: huoneen kuuntelu alkaa alusta */
  const [kerta, setKerta] = useState(0);

  useEffect(() => {
    const avaa = async () => {
      const id = await signIn(fb);
      setUid(id);
      // automaattinen paluu samaan huoneeseen (sivun päivitys / yhteyskatko)
      const urlCode = normalizeCode(new URLSearchParams(location.search).get('code') ?? '');
      const saved = store.get<string>('room');
      const candidate = urlCode.length === 4 ? urlCode : saved;
      if (candidate && candidate === saved) {
        const me = store.get<Me>('me');
        if (me) {
          const r = await joinRoom(fb.db, id, candidate, me, true);
          if (r.ok || r.error === 'nukkumassa') setCode(candidate);
          // verkkokatko ei saa unohtaa huonetta: paluuta voi yrittää uudelleen
          else if (r.error === 'error') throw new Error('Paluu huoneeseen ei onnistunut');
          else store.set('room', null);
        }
      }
      setChecking(false);
    };
    avaa().catch((e) => {
      console.error(e);
      setVirhe(true);
    });
  }, [fb, store]);

  if (virhe) return <Virheruutu />;
  if (!uid || checking) return <Center>{t.common.loading}</Center>;
  const mukaan = (c: string, me: Me) => {
    store.set('room', c);
    store.set('me', me);
    setCode(c);
    setOvella(null);
  };
  if (!code && ovella) return <Ovella db={fb.db} uid={uid} code={ovella.code} me={ovella.me} sisaan={() => mukaan(ovella.code, ovella.me)} takaisin={() => setOvella(null)} />;
  if (!code)
    return (
      <JoinForm
        db={fb.db}
        uid={uid}
        initial={store.get<Me>('me')}
        onJoined={mukaan}
        onOvella={(c, me) => {
          store.set('me', me);
          setOvella({ code: c, me });
        }}
      />
    );
  return (
    <PlayerGame
      key={kerta}
      db={fb.db}
      uid={uid}
      code={code}
      onMe={(me) => store.set('me', me)}
      onHeratys={() => {
        const me = store.get<Me>('me');
        if (me) void joinRoom(fb.db, uid, code, me).then((r) => r.ok && setKerta((x) => x + 1));
      }}
      onLeave={() => {
        store.set('room', null);
        setCode(null);
      }}
    />
  );
}

function Center({ children }: { children: ReactNode }) {
  return <main className="grid min-h-full place-items-center p-6 text-center text-lg text-white/90"><div role="status">{children}</div></main>;
}

// ---------- liittyminen ----------

function JoinForm({
  db,
  uid,
  initial,
  onJoined,
  onOvella,
}: {
  db: Database;
  uid: string;
  initial: Me | null;
  onJoined: (code: string, me: Me) => void;
  onOvella: (code: string, me: Me) => void;
}) {
  const [code, setCode] = useState(normalizeCode(new URLSearchParams(location.search).get('code') ?? ''));
  const [name, setName] = useState(initial?.name ?? '');
  // QR-koodilla palannut tuttu puhelin: yksi napautus riittää
  const [tuttu, setTuttu] = useState(!!initial?.name && code.length === 4);
  const [lapsi, setLapsi] = useState(!!initial?.lapsi);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const koodiKentta = useRef<HTMLInputElement>(null);
  const nimiKentta = useRef<HTMLInputElement>(null);

  const submit = async () => {
    // nappi on aina käytössä: painallus kertoo, mitä puuttuu, ja vie oikeaan kenttään
    const n = name.trim();
    const puute = code.length !== 4 ? ([koodiKentta, t.join.codeRequired] as const) : !n || n.length > 24 ? ([nimiKentta, t.join.nameRequired] as const) : null;
    if (puute) {
      puute[0].current?.focus();
      return setError(puute[1]);
    }
    setBusy(true);
    setError(null);
    const me: Me = { name: n, lapsi, ...(initial?.avatar ? { avatar: initial.avatar } : {}) };
    const r = await joinRoom(db, uid, code, me);
    setBusy(false);
    if (r.ok || r.error === 'nukkumassa') onJoined(code, me);
    else if (r.error === 'ovi') onOvella(code, me);
    else {
      if (r.error === 'not-found') setTuttu(false);
      setError(r.error === 'not-found' ? t.join.notFound : r.error === 'kicked' ? t.join.kicked : t.join.error);
    }
  };

  return (
    <main className="relative isolate mx-auto flex min-h-full max-w-md flex-col gap-5 px-4 py-8">
      <div className="fixed inset-0 -z-10"><PuhelinTausta id="leiri" /></div>
      <Logo className="mx-auto h-24 w-auto matala:h-16" />
      <h1 className="varjo text-center font-display text-3xl font-extrabold">{t.join.title}</h1>
      {tuttu ? (
        <div className="flex flex-col gap-4">
          <p className="varjo text-center text-lg">{t.join.huone} <b className="tracking-widest">{code}</b></p>
          {error && <JoinVirhe>{error}</JoinVirhe>}
          <Button disabled={busy} onClick={() => void submit()} className="min-h-16 text-2xl">{t.join.jatkaNimella(name)}</Button>
          <button type="button" onClick={() => setTuttu(false)} className="varjo min-h-11 font-bold underline underline-offset-4">{t.join.eriTiedot}</button>
        </div>
      ) : (
      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        <label className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-white/85">{t.join.code}</span>
          <input
            ref={koodiKentta}
            value={code}
            onChange={(e) => setCode(normalizeCode(e.target.value))}
            placeholder="ABCD"
            autoCapitalize="characters"
            autoComplete="off"
            inputMode="text"
            className="h-16 rounded-xl bg-white px-4 text-center text-4xl font-black tracking-[0.4em] text-ink uppercase"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-white/85">{t.join.name}</span>
          <input
            ref={nimiKentta}
            value={name}
            onChange={(e) => setName(e.target.value.slice(0, 24))}
            maxLength={24}
            autoComplete="nickname"
            className="h-14 rounded-xl bg-white px-4 text-2xl font-bold text-ink"
          />
          <span className="text-sm text-white/85">{t.join.twoNames}</span>
        </label>
        <LapsiKytkin value={lapsi} onChange={setLapsi} />
        {error && <JoinVirhe>{error}</JoinVirhe>}
        <Button type="submit" disabled={busy} className="text-xl">
          {t.join.submit}
        </Button>
      </form>
      )}
      <p className="varjo text-center text-sm text-white/90">{t.tietosuoja.lyhyesti} <a href="/tietosuoja" className="inline-block py-1 font-bold underline underline-offset-4">{t.tietosuoja.linkki}</a></p>
    </main>
  );
}

const JoinVirhe = ({ children }: { children: ReactNode }) => <p role="alert" className="rounded-xl bg-accent2 p-3 font-bold text-ink">{children}</p>;

function PlayerGame({ db, uid, code, onLeave, onMe, onHeratys }: { db: Database; uid: string; code: string; onLeave: () => void; onMe: (me: Me) => void; onHeratys: () => void }) {
  const meta = useValue<Meta>(db, paths.meta(code));
  const state = useValue<StateRow>(db, paths.state(code));
  const kaikki = useValue<Record<string, PlayerRow>>(db, paths.players(code));
  const players = kaikki ?? {};
  const kicked = useValue<boolean | string>(db, paths.kicked(code, uid));
  // hyvän yön toivotus jää ruudulle, vaikka ilta loppuisi ja huone poistuisi; vetäjän herätys vie takaisin peliin
  const [uni, setUni] = useState<Uni | null>(null);
  const heratys = useRef(onHeratys);
  heratys.current = onHeratys;
  useEffect(() => {
    const x = lueUni(kicked);
    if (x) setUni(x);
    else if (uni && kicked === null && meta) heratys.current();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kicked, !!meta]);
  const step = state?.stepKey ?? 'lobby';
  const myInput = useValue<{ value: unknown }>(db, state?.input ? paths.input(code, step, uid) : null);
  const secret = useValue<SecretRow>(db, paths.secret(code, uid));
  const feedback = useValue<{ stepKey: string; reason: keyof typeof t.reject }>(db, paths.feedback(code, uid));
  const clock = useMemo(() => serverClock(db).now, [db]);
  const progress = useValue<{ stepKey: string; answered?: Record<string, true> }>(db, paths.progress(code));
  const joukkueet = useValue<Joukkueet>(db, paths.joukkueet(code));
  // toinen ruutu pyytää peliä itselleen, tai tämä puhelin näyttää, miten se tehdään
  const siirto = useValue<SiirtoRow>(db, paths.siirto(code));
  const [vaihto, setVaihto] = useState(false);
  // pyyntö tuli perille: ohjetta ei enää tarvita
  useEffect(() => {
    if (siirto) setVaihto(false);
  }, [!!siirto]);
  // yhteysilmoitus vasta, kun yhteys on ollut kerran auki (ei sivun latautuessa)
  const yhteys = useValue<boolean>(db, '.info/connected');
  const [oliYhteys, setOliYhteys] = useState(false);
  useEffect(() => {
    if (yhteys) setOliYhteys(true);
  }, [yhteys]);
  const olenVetaja = !!meta?.vetaja && meta.vetaja === uid;
  const aula = useValue<AulaRow>(db, paths.aula(code));
  const koputukset = useValue<Record<string, KoputusRow>>(db, olenVetaja ? paths.koputukset(code) : null);
  const ohjaus = useMemo(
    () => ({
      laheta: (tyyppi: KomentoTyyppi, arvo?: string) =>
        void push(ref(db, paths.ohjaus(code)), { tyyppi, ...(arvo !== undefined ? { arvo } : {}), at: serverTimestamp() }).catch(() => {}),
    }),
    [db, code],
  );

  useEffect(() => trackPresence(db, paths.player(code, uid)), [db, code, uid]);

  // puhelin on voinut olla auki edellisestä julkaisusta asti: vaihdetaan uuteen pelien välissä, ei kesken vastauksen
  const stage = state?.stage;
  useEffect(() => {
    if (stage === 'intro' || stage === 'scoreboard' || stage === 'palkinnot' || stage === 'podium') void tarkistaVersio();
  }, [stage, state?.round]);

  const me = players[uid];
  // puhelin muistaa sen, mitä huoneessa on: myös vetäjän korjaama nimi jää talteen
  const talteen = useRef(onMe);
  talteen.current = onMe;
  useEffect(() => {
    if (me?.name) talteen.current({ name: me.name, avatar: me.avatar, lapsi: !!me.lapsi });
  }, [me?.name, me?.avatar, me?.lapsi]);

  const nukkuu = lueUni(kicked) ?? uni;
  if (nukkuu) return <HyvaaYota uni={nukkuu} />;
  // huone on poistettu, host poisti pelaajan tai oma rivi on hävinnyt: kerrotaan syy eikä jäädä lataamaan
  const loppu = kicked ? [t.play.kickedOut, undefined] : meta === null ? [t.play.paattynyt, t.play.paattynytOhje] : meta && kaikki !== undefined && !me ? [t.play.eiMukana, undefined] : null;
  if (loppu)
    return (
      <Ruutu otsikko={loppu[0]!} teksti={loppu[1]}>
        <Button className="min-h-14 text-xl" onClick={onLeave}>{t.play.liityUudelleen}</Button>
      </Ruutu>
    );
  if (!state || !me) return <Center>{t.common.loading}</Center>;

  const sent = myInput?.value;
  const send = (value: unknown) => {
    void set(ref(db, paths.input(code, step, uid)), { value, at: serverTimestamp() }).catch(() => {});
  };
  const error = feedback && feedback.stepKey === step ? t.reject[feedback.reason] : null;
  // vetäjä päättää ruudun vaihdosta; jos hänen puhelimensa on kiinni, muut voivat hyväksyä sen (sama ehto säännöissä)
  const paattaa = olenVetaja || !!(meta?.vetaja && players[meta.vetaja]?.connected !== true);

  return (
    <>
    <PlayerScreen
      uid={uid}
      code={code}
      me={me}
      players={players}
      state={state}
      sent={sent}
      error={error}
      send={send}
      clock={clock}
      hostAway={meta?.hostConnected === false}
      vaihdaRuutu={paattaa ? () => setVaihto(true) : undefined}
      secret={parseSecret(secret, step)}
      vetaja={olenVetaja ? { aula: aula ?? null, laheta: ohjaus.laheta, vaihdaRuutu: () => setVaihto(true), ovi: { kiinni: meta?.ovi === 'kiinni', koputtajat: koputtajat(koputukset) } } : null}
      vaihdaMatka={(taso) => ohjaus.laheta('matka', String(taso))}
      vetajaNimi={meta?.vetaja ? players[meta.vetaja]?.name : undefined}
      vastanneet={progress?.stepKey === step ? Object.keys(progress.answered ?? {}) : undefined}
      yhteysPoikki={oliYhteys && yhteys === false}
      aula={aula}
      poistu={() => void poistuHuoneesta(db, uid, code).catch(() => {}).then(onLeave)}
      muokkaaMinua={(tiedot) => void update(ref(db, paths.player(code, uid)), tiedot).catch(() => {})}
      joukkueet={joukkueet}
      valitseLeiri={(id) => {
        if (onVari(id)) void update(ref(db, paths.player(code, uid)), { team: id }).catch(() => {});
      }}
      muokkaaLeiria={(row: JoukkueRow) => {
        if (onVari(me.team)) void update(ref(db, paths.joukkue(code, me.team)), row).catch(() => {});
      }}
    />
    {paattaa && siirto && !siirto.vastaus ? <SiirtoKysely key={siirto.at} db={db} code={code} siirto={siirto} nyt={clock()} /> : vaihto && <VaihdaRuutuOhje code={code} sulje={() => setVaihto(false)} />}
    </>
  );
}
