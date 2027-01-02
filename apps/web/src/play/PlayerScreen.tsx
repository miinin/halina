import { Suspense, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { aanestykseen, luettele, onLeiripeli, onLeiriton, onLoppu, onYhteispeli, tarvitseeLeirit, type HenkiloRow, type TikkiPeli, type Yhteistulos, type Audience, type LeiriModeId, type ModeId, type Team } from '@halina/engine';
import { LeiriPlayer } from '../leiri/LeiriPlayer.tsx';
import { KESKEN } from '../leiri/uudetPlayer.tsx';
import { lataaKartat } from '../leiri/kartat.ts';
import { Esilataus } from './Esilataus.tsx';
import { Ikoni, Ilotulitus, Paita } from '../leiri/osat.tsx';
import { PuhelinTausta, TEEMAT } from '../leiri/maisema.tsx';
import { PeliTunnus } from '../leiri/pelikuvat.tsx';
import { AVATARS, parsePhase, type AulaRow, type OmatTiedot, type PlayerRow, type StateRow } from '../lib/shared.ts';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { Puhelinkello } from '../leiri/kellarikello.tsx';
import { asetaIsoTeksti, isoTeksti, useHereilla, varise } from '../lib/mukavuus.ts';
import { useMahtuu } from '../lib/mahtuu.ts';
import { OmaPalkinto } from '../leiri/palkinnot.tsx';
import { OmaMuisto } from '../leiri/muistot.tsx';
import { Turva } from '../components/Turva.tsx';
import { Avatar, Delta, Paaalue, Pop, TimerBar } from '../components/ui.tsx';
import { AsetusRivi } from '../host/Asetukset.tsx';
import { luePlan } from '../lib/ohjelma.ts';
import { AulaPalkki, EsittelyPalkki, leirejaTarvitaan, VetajaAula, VetajaPalkki, type VetajaOhjaus } from './Vetaja.tsx';
import { Arkki } from './Arkki.tsx';
import { KorttinimiRivi, MatkaArkki } from '../leiri/matkat.tsx';
import { HahmoValinta } from './HahmoValinta.tsx';
import { HAHMOJA_ON } from '../lib/hahmot.ts';
import { TiedotArkki } from './Tiedot.tsx';
import { OmaLeiri } from './OmaLeiri.tsx';
import { joukkue, onVari, type JoukkueRow, type Joukkueet } from '../lib/joukkueet.ts';

type V = Record<string, any>;

// ---------- peli ----------

export function inAudience(a: Audience, uid: string, alive: boolean) {
  return a === 'all' ? true : a === 'alive' ? alive : a.includes(uid);
}

/** Näin kauan yhtä vastaajaa odotetaan ennen kuin vetäjä voi hoputtaa. */
const HOPUTUS_MS = 20_000;

/** Pelaajan puhelinnäkymä. Ei riippuvuutta Firebaseen – sama komponentti toimii demossa. */
export function PlayerScreen({
  uid,
  code,
  me: minaAulassa,
  players: huoneessa,
  state,
  sent,
  error,
  send,
  clock,
  hostAway = false,
  vaihdaRuutu,
  secret = null,
  vetaja = null,
  vaihdaMatka,
  vetajaNimi,
  vastanneet,
  yhteysPoikki = false,
  aula,
  muokkaaMinua,
  joukkueet,
  muokkaaLeiria,
  valitseLeiri,
  poistu,
}: {
  /** lähtee huoneesta ja poistaa omat tiedot (ei Kokeile-tilassa) */
  poistu?: () => void;
  /** oman tiimin vaihto aulassa */
  valitseLeiri?: (id: string) => void;
  /** leirien nimet (aulassa) */
  joukkueet?: Joukkueet | null;
  /** aulan valinnat: mikä peli on tulossa */
  aula?: AulaRow | null;
  /** oma nimi ja helpotukset */
  muokkaaMinua?: (tiedot: OmatTiedot) => void;
  /** oman leirin nimen muutos */
  muokkaaLeiria?: (row: JoukkueRow) => void;
  uid: string;
  code: string;
  me: PlayerRow;
  players: Record<string, PlayerRow>;
  state: StateRow;
  sent: unknown;
  error: string | null;
  send: (value: unknown) => void;
  clock: () => number;
  hostAway?: boolean;
  /** näyttää, miten peli jatkuu toisella koneella (vain sille, joka vaihdon hyväksyy) */
  vaihdaRuutu?: () => void;
  /** vain tälle laitteelle tarkoitettu kortti */
  secret?: Record<string, unknown> | null;
  /** Kuutamokeikka ja Syvissä vesissä: kuka tahansa voi vaihtaa matkaa milloin vain */
  vaihdaMatka?: (taso: number) => void;
  /** tämä laite on vetäjä: ohjaa peliä puhelimesta */
  vetaja?: VetajaOhjaus | null;
  /** kuka on vetäjä (muille näytetään aulassa) */
  vetajaNimi?: string;
  /** tässä vaiheessa jo vastanneet laitteet (näytetään, keitä vielä odotetaan) */
  vastanneet?: string[];
  /** oma yhteys on katkennut */
  yhteysPoikki?: boolean;
}) {
  const [now, setNow] = useState(clock());
  useEffect(() => {
    const id = setInterval(() => setNow(clock()), 200);
    return () => clearInterval(id);
  }, [clock]);
  const step = state.stepKey;
  const { view, audience, teams, yksin: itse } = parsePhase(state);
  // yksin pelattaessa jokaisen tiiminä on hän itse; huoneessa valitut tiimit odottavat seuraavaa tiimipeliä
  const players = useMemo(() => (itse ? Object.fromEntries(Object.entries(huoneessa).map(([u, p]) => [u, { ...p, team: u }])) : huoneessa), [itse, huoneessa]);
  const me = players[uid] ?? minaAulassa;
  const aulassa = view.kind === 'lobby';
  // pelissä tiimi tulee pelin tilasta; aulassa se näkyy vain, jos valittu ohjelma pelataan tiimeinä
  const oma = teams?.find((x) => x.id === me.team) ?? (aulassa && onVari(me.team) && leirejaTarvitaan(aula) ? joukkue(me.team, joukkueet) : undefined);
  const remaining = state.paused ? state.remainingMs : Math.max(0, state.deadline - now);
  const canAnswer = !!state.input && inAudience(audience, uid, me.alive) && !state.paused && (remaining > 0 || state.durationMs <= 0);

  // vastausta on odotettu pitkään ja peli jatkuu kohta ilman sitä
  const laskenta = canAnswer && state.jatkuu && (sent === undefined || sent === null) ? Math.max(0, Math.ceil((state.jatkuu - now) / 1000)) : null;

  const ctx: Ctx = { ...(muokkaaMinua ? { vaihdaHahmo: (avatar: string) => muokkaaMinua({ avatar }) } : {}), kulunut: Math.max(0, state.durationMs - remaining), kesto: state.durationMs, uid, me, players, view, canAnswer, sent, send, error, step, input: state.input, audience, vetajaNimi, omaLeiri: oma, aula, muokkaaLeiria, joukkueet, valitseLeiri };
  // vastattuaan näkee, keitä vielä odotetaan
  const odotettavat = vastanneet && state.input && !KESKEN.includes(String(view.kind)) && sent !== undefined && sent !== null
    ? (audience === 'all' || audience === 'alive' ? Object.keys(players).filter((u) => players[u].connected !== false && (audience === 'all' || players[u].alive)) : audience.filter((u) => players[u]?.connected !== false))
        .filter((u) => u !== uid && players[u] && !vastanneet.includes(u))
    : null;
  // Kaksoisagentti: äänestykseen riittää yli puolet, joten ketään ei odoteta eikä hoputeta nimeltä
  const aanestajat = view.kind === 'l-vakooja-ask' ? Object.keys(players).filter((u) => players[u].connected !== false && inAudience(audience, u, players[u].alive)) : null;
  const odotus = aanestajat
    ? `${t.common.haluaaAanestaa(aanestajat.filter((u) => vastanneet?.includes(u)).length, aanestajat.length)}. ${t.common.aanestysAlkaa(aanestykseen(aanestajat.length))}.`
    : odotettavat
    ? odotettavat.length
      ? t.play.odotetaan([...odotettavat.slice(0, 4).map((u) => players[u].name), ...(odotettavat.length > 4 ? [t.play.jaMuuta(odotettavat.length - 4)] : [])].join(', '))
      : t.play.kaikkiVastasivat
    : undefined;
  const palkki = !!vetaja;
  // vetäjä voi hoputtaa viimeisiä: kun useimmat ovat vastanneet tai yhtä on odotettu hetken. Pitkä keskustelu ei ole odottamista.
  const vastaajat = !vetaja || !state.input || state.paused || KESKEN.includes(String(view.kind)) || view.kind === 'l-saanto-arvaus' || aanestajat ? []
    : Object.keys(players).filter((u) => players[u].connected !== false && inAudience(audience, u, players[u].alive));
  const viimeiset = vastaajat.filter((u) => !vastanneet?.includes(u));
  const hoputettavat = viimeiset.length > 0 && viimeiset.length <= 2 && !viimeiset.includes(uid)
    && (vastaajat.length - viimeiset.length > viimeiset.length || (state.input !== 'ready' && now - state.startedAt > HOPUTUS_MS)) ? luettele(viimeiset.map((u) => players[u].name)) : undefined;
  // vetäjä hoputti ja oma vastaus puuttuu: värähdys ja lappu, joka häviää itsestään
  const puuttuuMinulta = canAnswer && (sent === undefined || sent === null);
  const [hoputus, setHoputus] = useState(false);
  useEffect(() => {
    if (!state.hoputus || !puuttuuMinulta || clock() - state.hoputus > 5000) return;
    setHoputus(true);
    varise([200, 100, 200]);
    const id = setTimeout(() => setHoputus(false), 6000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.hoputus]);
  // kartat haetaan jo pelin ohjeiden aikana
  useEffect(() => void (state.mode === 'kartta' && lataaKartat()), [state.mode]);
  const [tiedot, setTiedot] = useState(false);
  const [ohje, setOhje] = useState(false);
  const [matkat, setMatkat] = useState(false);
  const [iso, setIso] = useState(isoTeksti());
  const peli = state.mode && onLeiripeli(state.mode as ModeId) ? (state.mode as LeiriModeId) : null;

  // leirittömässä pelissä leiriä ei näytetä: oma väri ja omat pisteet, tai yhteispelissä ei pisteitä lainkaan
  // (pelien omissa näkymissä sama kenttä tarkoittaa muuta, esim. Kuka meistä -pelin ehdokkaita)
  const henkilot = String(view.kind).startsWith('l-') ? undefined : (view.henkilot as HenkiloRow[] | undefined);
  const yhdessa = !henkilot && (!!view.yhteiset || (!!peli && onYhteispeli(peli) && !onLoppu(state.stage)));
  const yksin = !!henkilot || yhdessa || !!itse || (!!peli && onLeiriton(peli) && !onLoppu(state.stage));
  // Peiteoperaatiossa leiri kertoo oman puolen
  const puoli = yksin && !itse && !henkilot && !!peli && tarvitseeLeirit(peli);
  const esittely = aula?.esittely && onLeiripeli(aula.esittely as ModeId) ? (aula.esittely as LeiriModeId) : null;
  const pisteet = yksin ? (henkilot?.find((x) => x.uid === uid)?.score ?? (view.pisteet as Record<string, number> | undefined)?.[uid] ?? 0) : me.score;

  // Kuoppajaisvisassa pisteet jaetaan vasta lopussa: siihen asti näkyy raha
  const raha = (view.vaki as { uid: string; raha: number }[] | undefined)?.find((x) => x.uid === uid)?.raha;

  // pelissä näkymä on täsmälleen ruudun korkuinen, eikä mitään tarvitse vierittää; vain vetäjän pelilista saa jatkua ruudun alle
  const kiintea = !(aulassa && vetaja);
  const ruutu = useRef<HTMLElement>(null);
  const sisalto = useRef<HTMLDivElement>(null);
  useMahtuu(ruutu, sisalto, kiintea, `${step} ${iso}`);

  // ruudunlukija kertoo, mihin puhelin vaihtui: otsikko tai näkymän alku
  const [ilmoitus, setIlmoitus] = useState('');
  useEffect(() => {
    const id = setTimeout(() => {
      const el = sisalto.current;
      const teksti = (el?.querySelector('h1, h2')?.textContent ?? el?.innerText ?? '').replace(/\s+/g, ' ').trim().slice(0, 140);
      setIlmoitus(canAnswer ? `${teksti} ${t.play.vastaaNyt}` : teksti);
    }, 400);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  // näyttö pysyy päällä koko pelin ajan
  useHereilla();
  const tikki = String(view.kind).startsWith('l-tikki-') && view.kind !== 'l-tikki-jatko' ? { peli: view.peli as TikkiPeli, taso: view.taso as number } : null;
  // värähdys, kun vastausvuoro alkaa; pidempi, kun vuoro on vain muutamalla (esim. vihjeen antaja)
  useEffect(() => {
    if (!canAnswer) return;
    // Kaksoisagentti: kysymykset aloittava pelaaja tuntee pidemmän värähdyksen
    // Vaiston varassa: pino vaihtuu jatkuvasti, joten jokainen kortti ei saa väristä
    if (view.kind === 'l-vaisto-peli') return;
    // tikkipelit: muut saavat vain näyttää vihjeen, joten puhelin värisee vain vuorossa olevalla
    if (view.kind === 'l-tikki-peli' && view.vuoro !== uid) return;
    if (view.kind === 'l-vakooja-ask') return varise(view.aloittaa === uid ? [90, 70, 90] : 60);
    varise(Array.isArray(audience) && audience.length * 2 < Object.keys(players).length ? [90, 70, 90] : 60);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <div className={`relative isolate mx-auto flex max-w-md flex-col overflow-x-clip ${raha === undefined && peli !== 'verivisa' ? '' : 'noir'} ${kiintea ? 'h-(--korkeus)' : 'min-h-(--korkeus)'} ${iso ? 'matala-ruutu' : ''}`} style={{ ['--korkeus' as string]: `calc(var(--ruutu, 100dvh) / ${iso ? 1.15 : 1})`, ...(iso ? { zoom: 1.15 } : {}) } as CSSProperties}>
      {teams && <PuhelinTausta id={state.mode && state.stage !== 'scoreboard' && onLeiripeli(state.mode as ModeId) ? (state.mode as LeiriModeId) : 'leiri'} />}
      <header className={`sticky top-0 z-10 flex items-center gap-3 px-4 py-3 matala:py-1.5 ${teams ? 'bg-black/35 backdrop-blur-md' : 'bg-ink/80 backdrop-blur'}`}>
        <h1 className="sr-only">{peli ? t.modes[peli].name : t.appName}</h1>
        {oma && (!yksin || puoli) ? <Paita color={oma.color} size={44} /> : <Avatar id={me.avatar} name={me.name} size="md" ghost={!me.alive} />}
        <button type="button" disabled={!muokkaaMinua} onClick={() => setTiedot(true)} className="min-h-11 min-w-0 flex-1 text-left disabled:text-inherit">
          {muokkaaMinua && <span className="sr-only">{t.play.muutaTietoja} </span>}
          <span className="flex items-center gap-1.5 font-bold"><span className="truncate">{me.name}</span>{muokkaaMinua && <span className="shrink-0 text-white/60 [&_svg]:h-4 [&_svg]:w-4"><Icon.edit /></span>}</span>
          {laskenta !== null ? <b data-testid="laskenta" className="block w-fit truncate rounded-full bg-accent px-2 text-sm text-muste tabular-nums">{t.common.laskentaSinulle(laskenta)}</b> : <span className="block truncate text-sm text-white/75">{yhdessa ? t.play.yhdessa : yksin && !puoli ? t.play.yksin : oma ? <b style={{ color: oma.color }}>{oma.name}</b> : code}</span>}
        </button>
        {!yhdessa && !aulassa && (
          <div className="text-right">
            <div className="text-xs text-white/75">{raha !== undefined ? t.play.rahaa : oma && !yksin ? t.play.teamScore : t.play.yourScore}</div>
            <div className="text-2xl font-black tabular-nums">{(raha ?? pisteet).toLocaleString('fi-FI')}{raha !== undefined && ' €'}</div>
          </div>
        )}
        {tikki && vaihdaMatka && (
          <button type="button" data-testid="matka" onClick={() => setMatkat(true)} aria-label={`Matka ${tikki.taso}. Vaihda matkaa`} className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-white/12 px-3.5 font-extrabold whitespace-nowrap [&_svg]:h-4.5 [&_svg]:w-4.5">Matka {tikki.taso}<Icon.repeat /></button>
        )}
        <button type="button" onClick={() => setOhje(true)} aria-label={t.play.help} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/12 text-white/90">
          <Icon.help />
        </button>
      </header>
      {matkat && tikki && vaihdaMatka && (
        <MatkaArkki peli={tikki.peli} nyt={tikki.taso} kesken={!/-(tulos|loppu)$/.test(view.kind)} valitse={vaihdaMatka} sulje={() => setMatkat(false)} alku={<KorttinimiRivi />} />
      )}
      {ohje && (
        <Arkki otsikko={peli ? t.modes[peli].name : t.play.helpTitle} sulje={() => setOhje(false)}>
          {peli ? (
            <ol className="flex flex-col gap-3">
              {t.ohjeet[peli].map(([kuva, teksti], i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10"><Ikoni n={kuva} className="h-8 w-8" /></span>
                  <span className="font-semibold leading-snug">{teksti}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-white/80">{state.mode ? t.modes[state.mode as keyof typeof t.modes]?.rule : t.play.noHelp}</p>
          )}
          {tikki && <KorttinimiRivi />}
          <AsetusRivi tila={iso} muuta={(v) => { asetaIsoTeksti(v); setIso(v); }} teksti={t.play.bigText} />
          <Esilataus />
          {vetaja && aula && !aulassa && (
            <AsetusRivi tila={aula.animaatiot !== false} muuta={(v) => vetaja.laheta('animaatiot', v ? '1' : '0')} teksti={t.host.animaatiotPaalla} />
          )}
        </Arkki>
      )}
      {tiedot && muokkaaMinua && (
        <TiedotArkki varatut={Object.entries(players).filter(([u]) => u !== uid).map(([, p]) => p.avatar)} otsikko={t.play.omatTiedot} me={me} tallenna={muokkaaMinua} sulje={() => setTiedot(false)} peliKesken={state.stage !== 'lobby' && state.stage !== 'podium'} poistu={poistu} />
      )}
      {/* yläpalkin päällä: kysymys näkyy koko ajan eikä mikään siirry sormen alla */}
      {hoputus && puuttuuMinulta && (
        <div className="pointer-events-none absolute inset-x-0 top-2 z-20 flex justify-center matala:top-1">
          <Pop><p role="status" data-testid="sinua-odotetaan" className="flex items-center gap-2.5 rounded-full bg-accent px-5 py-2 text-xl font-extrabold text-muste shadow-xl"><Ikoni n="hourglass" className="h-7 w-7" />{t.play.sinuaOdotetaan}</p></Pop>
        </div>
      )}
      {yhteysPoikki && (
        <div role="status" className="bg-[#a51f3a] px-4 py-2 text-center font-bold text-white">{t.play.offline}</div>
      )}
      {hostAway && (
        <div role="status" className="flex items-center justify-center gap-3 bg-accent2 px-4 py-2 text-center leading-tight font-bold text-ink">
          <span>{t.common.hostAway}</span>
          {vaihdaRuutu && <button type="button" onClick={vaihdaRuutu} className="min-h-11 shrink-0 rounded-lg bg-ink px-3 text-white">{t.siirto.vaihda}</button>}
        </div>
      )}
      {state.durationMs > 0 && state.stage !== 'palkinnot' && view.kind !== 'l-tikki-ohi' && view.kind !== 'l-tikki-peli' && view.kind !== 'l-hiiri-sekoitus' && (
        <div className="px-4 pt-3">
          {view.kello
            ? <Puhelinkello kello={view.kello as never} jaljella={remaining} kesto={state.durationMs} uhri={((view.uhrit ?? []) as string[]).includes(uid)} />
            : <TimerBar remainingMs={remaining} durationMs={state.durationMs} paused={state.paused} />}
        </div>
      )}
      {/* --alapalkki: vetäjän palkin mitattu korkeus, jotta sisältö ja tarttuvat napit eivät jää sen alle */}
      <Paaalue ref={ruutu} className={`flex flex-1 flex-col px-4 py-4 matala:py-2.5 ${kiintea ? 'min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain' : ''} ${palkki ? '!pb-[calc(var(--alapalkki,5rem)+0.75rem)]' : ''}`}>
        <div ref={sisalto} className="flex flex-1 flex-col gap-4 matala:gap-2.5">
          {/* uusi näkymä tulee heti: vanhan poistumista ei odoteta, koska nopeasti vaihtuvat vaiheet jättivät puhelimen vanhaan ruutuun */}
          <motion.div
            // Vaiston varassa: korttinappi pysyy paikallaan, kun muut laskevat
            key={view.kind === 'l-vaisto-peli' ? `vaisto-${view.taso}` : /^l-tikki-(valmis|peli|ohi)$/.test(view.kind) ? `tikki-${view.i}` : step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-1 flex-col gap-4 matala:gap-2.5"
          >
            {view.kind === 'lobby' && vetaja ? (
              <VetajaAula ohjaus={vetaja} players={players} joukkueet={joukkueet} />
            ) : String(view.kind).startsWith('l-') ? (
              <Turva teksti={t.turva.puhelin}><Suspense fallback={null}><LeiriPlayer
                uid={uid}
                me={me}
                players={players}
                view={view}
                teams={teams ?? []}
                secret={secret}
                {...(state.durationMs > 0 ? { aikaa: remaining } : {})}
                minun={!!state.input && inAudience(audience, uid, me.alive)}
                canAnswer={canAnswer}
                sent={sent}
                send={send}
                error={error}
                odotus={odotus}
              /></Suspense></Turva>
            ) : (
              <PhaseBody {...ctx} />
            )}
          </motion.div>
        </div>
      </Paaalue>
      <p role="status" className="sr-only">{ilmoitus}</p>
      {esittely && !palkki && <p role="status" className="sticky bottom-0 z-10 flex items-center justify-center gap-2 bg-accent px-4 py-3 text-center font-extrabold text-muste"><Ikoni n="tv" className="h-6 w-6 shrink-0" />{t.play.esittely(t.modes[esittely].name)}</p>}
      {palkki && esittely && <EsittelyPalkki ohjaus={vetaja!} mode={esittely} state={aulassa ? undefined : state} />}
      {palkki && !esittely && aulassa && <AulaPalkki ohjaus={vetaja!} uid={uid} players={players} joukkueet={joukkueet} />}
      {palkki && !esittely && !aulassa && <VetajaPalkki ohjaus={vetaja!} state={state} leiri={!!teams} now={clock} uid={uid} odotetaan={hoputettavat} players={huoneessa} tiimit={teams && !itse && teams.length > 1 ? teams : null} />}
    </div>
  );
}

interface Ctx {
  /** aulassa: pelaaja valitsee hahmonsa */
  vaihdaHahmo?: (id: string) => void;
  /** vaiheen alusta kulunut aika ja koko kesto */
  kulunut: number;
  kesto: number;
  uid: string;
  me: PlayerRow;
  players: Record<string, PlayerRow>;
  view: V;
  canAnswer: boolean;
  sent: unknown;
  send: (v: unknown) => void;
  error: string | null;
  step: string;
  input: StateRow['input'];
  audience: Audience;
  vetajaNimi?: string;
  omaLeiri?: Team;
  aula?: AulaRow | null;
  muokkaaLeiria?: (row: JoukkueRow) => void;
  joukkueet?: Joukkueet | null;
  valitseLeiri?: (id: string) => void;
}

function Big({ children }: { children: ReactNode }) {
  return <div className="relative flex flex-1 flex-col items-center justify-center gap-3 text-center text-2xl font-bold">{children}</div>;
}

/** Aulassa odottavalle: muut mukana olevat. */
function Mukana({ uid, players }: { uid: string; players: Record<string, PlayerRow> }) {
  const muut = Object.entries(players).filter(([u]) => u !== uid).sort((a, b) => (a[1].joinedAt ?? 0) - (b[1].joinedAt ?? 0));
  if (!muut.length) return <p className="text-lg font-normal text-white/80">{t.play.ensimmainen}</p>;
  return (
    <section aria-label={t.play.muutMukana} className="lasi mt-1 flex w-full flex-col gap-2.5 p-3.5 text-base">
      <h2 className="text-sm font-bold text-white/80">{t.play.muutMukana} ({muut.length})</h2>
      <ul className="flex flex-wrap justify-center gap-2">
        {muut.map(([u, p]) => (
          <li key={u} className={`flex min-w-0 items-center gap-1.5 rounded-full bg-white/12 py-1 pr-3 pl-1 font-bold ${p.connected === false ? 'opacity-60' : ''}`}><Avatar id={p.avatar} name={p.name} size="sm" /><span className="truncate">{p.name}</span></li>
        ))}
      </ul>
    </section>
  );
}

function PhaseBody(ctx: Ctx) {
  const { view, me } = ctx;
  switch (view.kind) {
    case 'lobby': {
      const plan = luePlan(ctx.aula?.plan) ?? [];
      return (
        <Big>
          <Pop className="matala:hidden">
            <Avatar id={me.avatar} name={me.name} size="xl" />
          </Pop>
          <div className="text-3xl font-black">{t.play.joined}</div>
          <div className="text-lg font-normal text-white/70">{ctx.vetajaNimi ? t.vetaja.joku(ctx.vetajaNimi) : t.play.waitStart}</div>
          {plan.length > 0 && (
            <div className="text-lg font-normal">{t.play.tulossa} <b>{t.modes[plan[0].mode].name}</b></div>
          )}
          {/* odottaessa ehtii valita hahmon; tiimipelissä sama tila on tiimin valinnalle ja hahmo vaihtuu nimen kohdalta */}
          {HAHMOJA_ON && ctx.vaihdaHahmo && !(ctx.omaLeiri && ctx.muokkaaLeiria) && (
            <section aria-label={t.join.hahmo} className="lasi mt-1 flex w-full flex-col gap-2 p-3 text-base">
              <h2 className="text-sm font-bold text-white/80">{t.join.hahmo}</h2>
              <HahmoValinta tiivis valittu={me.avatar} varatut={Object.entries(ctx.players).filter(([u]) => u !== ctx.uid).map(([, p]) => p.avatar)} valitse={ctx.vaihdaHahmo} />
            </section>
          )}
          {/* odottaessa näkee, ketkä ovat jo mukana */}
          {!(ctx.omaLeiri && ctx.muokkaaLeiria) && <Mukana uid={ctx.uid} players={ctx.players} />}
          {/* hidas verkko: kuvat voi ladata valmiiksi odottaessa */}
          <Esilataus hiljaa />
          {ctx.omaLeiri && ctx.muokkaaLeiria && (
            <div className="mt-2 w-full">
              <OmaLeiri leiri={ctx.omaLeiri} uid={ctx.uid} players={ctx.players} nimea={(nimi) => ctx.muokkaaLeiria!({ nimi })} joukkueet={ctx.joukkueet} vaihda={ctx.valitseLeiri} />
            </div>
          )}
        </Big>
      );
    }
    case 'intro': {
      if (!onLeiripeli(view.mode as ModeId)) return <Big>{t.play.lookUp}</Big>;
      const m = t.modes[view.mode as LeiriModeId];
      return (
        <Big>
          <PeliTunnus m={view.mode as LeiriModeId} className="h-32 w-32 matala:h-20 matala:w-20" />
          <div className="font-display text-2xl leading-tight font-extrabold">{m.name}</div>
          {/* samat kolme vaihetta kuin televisiossa: ohjeet voi lukea ääneen myös puhelimesta */}
          <ol className="flex w-full flex-col gap-2 text-left text-base leading-snug font-semibold">
            {t.ohjeet[view.mode as LeiriModeId].map(([kuva, teksti], i) => (
              <li key={i} className="flex items-center gap-3 rounded-xl bg-black/30 p-2">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/10"><Ikoni n={kuva} className="h-7 w-7" /></span>
                {teksti}
              </li>
            ))}
          </ol>
        </Big>
      );
    }
    case 'palkinnot':
      return <Big><OmaPalkinto view={view as never} oma={view.teams ? (ctx.me.team ?? '') : ctx.uid} kulunut={ctx.kulunut} kesto={ctx.kesto} /></Big>;
    case 'scoreboard':
    case 'podium': {
      const oma = (view.henkilot as HenkiloRow[] | undefined)?.find((x) => x.uid === ctx.uid);
      if (oma)
        return (
          <Big>
            {view.kind === 'podium' && oma.rank === 1 && oma.score > 0 && <Ilotulitus varit={[AVATARS[me.avatar] ?? '#ffb931', '#fff1c4']} koko={0.8} />}
            <Avatar id={me.avatar} name={me.name} size="xl" />
            <div className="text-4xl font-black">{me.name}: {oma.rank}.</div>
            <div className="text-5xl font-black tabular-nums">{oma.score.toLocaleString('fi-FI')}</div>
            <OmaMuisto muistot={view.muistot} uid={ctx.uid} />
          </Big>
        );
      const yhteiset = view.yhteiset as Yhteistulos[] | undefined;
      if (yhteiset)
        return (
          <Big>
            {yhteiset.map((x, i) => (
              <div key={i} className="kortti w-full p-4">
                <div className="text-xl font-extrabold">{t.yhteistulos[x.mode as keyof typeof t.yhteistulos]}</div>
                <div className="font-display text-5xl font-black tabular-nums">{x.n}/{x.max}</div>
              </div>
            ))}
            <OmaMuisto muistot={view.muistot} uid={ctx.uid} />
          </Big>
        );
      const leiri = (view.teams as { id: string; name: string; rank: number; delta: number; color: string }[] | undefined)?.find((r) => r.id === ctx.me.team);
      if (!leiri) return <Big>{t.play.lookUp}</Big>;
      return (
        <Big>
          {view.kind === 'podium' && leiri.rank === 1 && <Ilotulitus varit={[leiri.color, '#fff1c4']} koko={0.8} />}
          <Paita color={leiri.color} size={120} />
          <div className="text-4xl font-black">{leiri.name}: {leiri.rank}.</div>
          {view.kind === 'scoreboard' && <Delta n={leiri.delta} className="text-2xl" />}
          <div className="text-5xl font-black tabular-nums">{ctx.me.score.toLocaleString('fi-FI')}</div>
          <OmaMuisto muistot={view.muistot} uid={ctx.uid} />
        </Big>
      );
    }
    default:
      return <Big>{t.play.lookUp}</Big>;
  }
}