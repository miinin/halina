import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { normalizeText, onLeiripeli, type Audience, type LeiriModeId, type ModeId } from '@halina/engine';
import { LeiriPlayer } from '../leiri/LeiriPlayer.tsx';
import { Ikoni, Ilotulitus, Teltta } from '../leiri/osat.tsx';
import { PuhelinTausta, TEEMAT } from '../leiri/maisema.tsx';
import { parsePhase, type PlayerRow, type StateRow } from '../lib/shared.ts';
import { t } from '../i18n/fi.ts';
import { Icon, Sym } from '../components/icons.tsx';
import { asetaIsoTeksti, isoTeksti, useHereilla, varise } from '../lib/mukavuus.ts';
import { Avatar, Button, Delta, OptionTile, PlayerChip, Pop, TimerBar } from '../components/ui.tsx';
import { VetajaAula, VetajaPalkki, type VetajaOhjaus } from './Vetaja.tsx';
import { OmaLeiri } from './OmaLeiri.tsx';
import { joukkue, onVari, type JoukkueRow, type Joukkueet } from '../lib/joukkueet.ts';

type V = Record<string, any>;

// ---------- peli ----------

export function inAudience(a: Audience, uid: string, alive: boolean) {
  return a === 'all' ? true : a === 'alive' ? alive : a.includes(uid);
}

/** Pelaajan puhelinnäkymä. Ei riippuvuutta Firebaseen – sama komponentti toimii demossa. */
export function PlayerScreen({
  uid,
  code,
  me,
  players,
  state,
  sent,
  error,
  send,
  clock,
  hostAway = false,
  secret = null,
  vetaja = null,
  vetajaNimi,
  vastanneet,
  yhteysPoikki = false,
  vaihdaLeiri,
  joukkueet,
  muokkaaLeiria,
}: {
  /** leirien nimet ja tasot (aulassa) */
  joukkueet?: Joukkueet | null;
  /** oman leirin nimen tai tason muutos */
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
  /** vain tälle laitteelle tarkoitettu kortti */
  secret?: Record<string, unknown> | null;
  /** tämä laite on vetäjä: ohjaa peliä puhelimesta */
  vetaja?: VetajaOhjaus | null;
  /** kuka on vetäjä (muille näytetään aulassa) */
  vetajaNimi?: string;
  /** tässä vaiheessa jo vastanneet laitteet (näytetään, keitä vielä odotetaan) */
  vastanneet?: string[];
  /** oma yhteys on katkennut */
  yhteysPoikki?: boolean;
  /** aulassa voi vaihtaa omaa leiriään */
  vaihdaLeiri?: (team: string) => void;
}) {
  const [now, setNow] = useState(clock());
  useEffect(() => {
    const id = setInterval(() => setNow(clock()), 200);
    return () => clearInterval(id);
  }, [clock]);
  const step = state.stepKey;
  const { view, audience, teams } = parsePhase(state);
  // pelissä leiri tulee pelin tilasta, aulassa leirien omista asetuksista
  const oma = teams?.find((x) => x.id === me.team) ?? (!teams && onVari(me.team) && joukkueet !== undefined ? joukkue(me.team, joukkueet) : undefined);
  const remaining = state.paused ? state.remainingMs : Math.max(0, state.deadline - now);
  const canAnswer = !!state.input && inAudience(audience, uid, me.alive) && !state.paused && (remaining > 0 || state.durationMs <= 0);

  const ctx: Ctx = { uid, me, players, view, canAnswer, sent, send, error, step, input: state.input, audience, vetajaNimi, vaihdaLeiri, joukkueet, muokkaaLeiria };
  // vastattuaan näkee, keitä vielä odotetaan
  const odotettavat = vastanneet && state.input && sent !== undefined && sent !== null
    ? (audience === 'all' || audience === 'alive' ? Object.keys(players).filter((u) => players[u].connected !== false && (audience === 'all' || players[u].alive)) : audience)
        .filter((u) => u !== uid && players[u] && !vastanneet.includes(u))
    : null;
  const palkki = !!vetaja && state.stage !== 'lobby';
  const [ohje, setOhje] = useState(false);
  const [iso, setIso] = useState(isoTeksti());
  const peli = state.mode && onLeiripeli(state.mode as ModeId) ? (state.mode as LeiriModeId) : null;

  // näyttö pysyy päällä koko pelin ajan
  useHereilla();
  // värähdys, kun vastausvuoro alkaa; pidempi, kun vuoro on vain muutamalla (esim. vihjeen antaja)
  useEffect(() => {
    if (!canAnswer) return;
    varise(Array.isArray(audience) && audience.length * 2 < Object.keys(players).length ? [90, 70, 90] : 60);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <div className="relative isolate mx-auto flex min-h-full max-w-md flex-col" style={iso ? { zoom: 1.15 } : undefined}>
      {teams && <PuhelinTausta id={state.mode && state.stage !== 'scoreboard' && onLeiripeli(state.mode as ModeId) ? (state.mode as LeiriModeId) : 'leiri'} />}
      <header className={`sticky top-0 z-10 flex items-center gap-3 px-4 py-3 matala:py-1.5 ${teams ? 'bg-black/35 backdrop-blur-md' : 'bg-ink/80 backdrop-blur'}`}>
        {oma ? <Teltta color={oma.color} size={38} /> : <Avatar id={me.avatar} name={me.name} size="md" ghost={!me.alive} />}
        <div className="min-w-0 flex-1">
          <div className="truncate font-bold">{me.name}</div>
          <div className="text-sm text-white/60">{oma ? <b style={{ color: oma.color }}>{oma.name}</b> : code}</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-white/60">{oma ? t.play.teamScore : t.play.yourScore}</div>
          <div className="text-2xl font-black tabular-nums">{me.score.toLocaleString('fi-FI')}</div>
        </div>
        <button type="button" onClick={() => setOhje(true)} aria-label={t.play.help} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/12 text-white/90">
          <Icon.help />
        </button>
      </header>
      {ohje && (
        <div role="dialog" aria-modal="true" aria-label={t.play.helpTitle} className="fixed inset-0 z-30 flex items-end bg-black/60 backdrop-blur-sm" onClick={() => setOhje(false)}>
          <div className="mx-auto flex max-h-[85vh] w-full max-w-md flex-col gap-4 overflow-auto rounded-t-3xl bg-ink2 p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-display text-2xl font-extrabold">{peli ? t.modes[peli].name : t.play.helpTitle}</h2>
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
            <label className="flex min-h-11 items-center gap-3 rounded-xl bg-white/8 px-4 font-bold">
              <input type="checkbox" checked={iso} onChange={(e) => { asetaIsoTeksti(e.target.checked); setIso(e.target.checked); }} className="h-5 w-5" />
              {t.play.bigText}
            </label>
            <Button onClick={() => setOhje(false)}>{t.play.close}</Button>
          </div>
        </div>
      )}
      {yhteysPoikki && (
        <div role="status" className="bg-bad/90 px-4 py-2 text-center font-semibold">{t.play.offline}</div>
      )}
      {hostAway && (
        <div className="bg-accent2/90 px-4 py-2 text-center font-semibold">{t.common.hostAway}</div>
      )}
      {state.durationMs > 0 && (
        <div className="px-4 pt-3">
          <TimerBar remainingMs={remaining} durationMs={state.durationMs} paused={state.paused} />
        </div>
      )}
      {/* --alapalkki: vetäjän palkin mitattu korkeus, jotta sisältö ja tarttuvat napit eivät jää sen alle */}
      <main className={`flex flex-1 flex-col gap-4 px-4 py-4 matala:gap-2.5 matala:py-2.5 ${palkki ? '!pb-[calc(var(--alapalkki,5rem)+0.75rem)]' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.2 }}
            className="flex flex-1 flex-col gap-4 matala:gap-2.5"
          >
            {view.kind === 'lobby' && vetaja ? (
              <VetajaAula ohjaus={vetaja} uid={uid} players={players} joukkueet={joukkueet} omaLeiri={vaihdaLeiri && muokkaaLeiria ? <OmaLeiri me={me} players={players} joukkueet={joukkueet} vaihdaLeiri={vaihdaLeiri} muokkaa={muokkaaLeiria} /> : null} />
            ) : String(view.kind).startsWith('l-') ? (
              <LeiriPlayer
                uid={uid}
                me={me}
                players={players}
                view={view}
                teams={teams ?? []}
                secret={secret}
                minun={!!state.input && inAudience(audience, uid, me.alive)}
                canAnswer={canAnswer}
                sent={sent}
                send={send}
                error={error}
              />
            ) : (
              <PhaseBody {...ctx} />
            )}
          </motion.div>
        </AnimatePresence>
        {odotettavat && (
          <p role="status" className="text-center text-sm text-white/75">
            {odotettavat.length
              ? t.play.odotetaan([...odotettavat.slice(0, 4).map((u) => players[u].name), ...(odotettavat.length > 4 ? [t.play.jaMuuta(odotettavat.length - 4)] : [])].join(', '))
              : t.play.kaikkiVastasivat}
          </p>
        )}
      </main>
      {palkki && <VetajaPalkki ohjaus={vetaja!} state={state} leiri={!!teams} />}
    </div>
  );
}

interface Ctx {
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
  vaihdaLeiri?: (team: string) => void;
  joukkueet?: Joukkueet | null;
  muokkaaLeiria?: (row: JoukkueRow) => void;
}

function Big({ children }: { children: ReactNode }) {
  return <div className="relative flex flex-1 flex-col items-center justify-center gap-3 text-center text-2xl font-bold">{children}</div>;
}

function Sent({ ctx }: { ctx: Ctx }) {
  if (ctx.sent === undefined || ctx.sent === null) return null;
  return (
    <p className="text-center font-semibold text-good">
      {t.play.sent}
      {ctx.canAnswer && <span className="block text-sm font-normal text-white/60">{t.play.change}</span>}
    </p>
  );
}

function PhaseBody(ctx: Ctx) {
  const { view, uid, me } = ctx;
  const notMine = ctx.input && !inAudience(ctx.audience, uid, me.alive);

  switch (view.kind) {
    case 'lobby':
      return (
        <Big>
          <Pop className="matala:hidden">
            <Avatar id={me.avatar} name={me.name} size="xl" />
          </Pop>
          <div className="text-3xl font-black">{t.play.joined}</div>
          <div className="text-lg font-normal text-white/70">{ctx.vetajaNimi ? t.vetaja.joku(ctx.vetajaNimi) : t.play.waitStart}</div>
          {ctx.vaihdaLeiri && ctx.muokkaaLeiria && (
            <div className="mt-2 w-full">
              <OmaLeiri me={me} players={ctx.players} joukkueet={ctx.joukkueet} vaihdaLeiri={ctx.vaihdaLeiri} muokkaa={ctx.muokkaaLeiria} />
            </div>
          )}
        </Big>
      );
    case 'intro': {
      const m = t.modes[view.mode as keyof typeof t.modes];
      if (onLeiripeli(view.mode as ModeId)) {
        const teema = TEEMAT[view.mode as LeiriModeId];
        return (
          <Big>
            <span className="grid h-28 w-28 place-items-center rounded-full matala:h-20 matala:w-20" style={{ background: teema.valo, color: teema.tumma }}><Ikoni n={teema.merkki} className="h-18 w-18 matala:h-12 matala:w-12" /></span>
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
      return (
        <Big>
          {view.final && <div className="text-accent2 font-black tracking-widest">{t.common.final}</div>}
          <div className="text-sm text-white/60">{t.common.round(view.round, view.totalRounds)}</div>
          <div className="text-4xl font-black">{m.name}</div>
          <div className="text-lg font-normal text-white/80">{m.rule}</div>
          {view.options?.estimateVariant === 'under' && <div className="text-base text-accent">{t.estimateUnder}</div>}
        </Big>
      );
    }
    case 'mc-question':
    case 'wager-question':
    case 'survivor-question':
    case 'duel-question':
      if (notMine) return <Big>{t.play.watchDuel}</Big>;
      return <McInput ctx={ctx} />;
    case 'wager-category':
      return (
        <Big>
          <div className="text-sm text-white/60">{t.stage.category}</div>
          <div className="text-4xl font-black text-accent">{view.category}</div>
        </Big>
      );
    case 'wager-bet':
      return <WagerInput ctx={ctx} />;
    case 'bluff-write':
      return <LieInput ctx={ctx} />;
    case 'bluff-choose':
      return <TruthChoice ctx={ctx} />;
    case 'estimate-question':
    case 'duel-tiebreak':
      if (notMine) return <Big>{t.play.watchDuel}</Big>;
      return <NumberInput ctx={ctx} prompt={view.prompt} unit={view.unit} />;
    case 'cellar':
      if (notMine)
        return (
          <Big>
            <div>{t.stage.cellarTitle}</div>
            <div className="flex flex-wrap justify-center gap-2 text-base">
              {(view.cellar as string[]).map((u) => (
                <PlayerChip key={u} p={ctx.players[u]} />
              ))}
            </div>
          </Big>
        );
      return <CellarInput ctx={ctx} />;
    case 'duel-intro':
      return (
        <Big>
          {view.a === uid || view.b === uid ? <div className="text-accent2">{t.play.duelYou}</div> : null}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <PlayerChip p={ctx.players[view.a]} />
            <span className="text-white/60">{t.common.vs}</span>
            <PlayerChip p={ctx.players[view.b]} />
          </div>
        </Big>
      );
    case 'duel-bet':
      if (notMine) return <Big>{t.play.duelYou}</Big>;
      return (
        <div className="flex flex-1 flex-col justify-center gap-4">
          <h2 className="text-center text-2xl font-black">{t.play.betOn}</h2>
          {[view.a, view.b].map((u: string, i: number) => (
            <button
              key={u}
              type="button"
              disabled={!ctx.canAnswer}
              onClick={() => ctx.send(u)}
              className={`${i === 0 ? 'bg-opt0' : 'bg-opt1'} flex min-h-24 items-center justify-center gap-3 rounded-2xl text-2xl font-black ${ctx.sent === u ? 'ring-4 ring-white' : ''}`}
            >
              <Avatar id={ctx.players[u]?.avatar ?? ''} name={ctx.players[u]?.name} /> {ctx.players[u]?.name}
            </button>
          ))}
          <Sent ctx={ctx} />
        </div>
      );
    default:
      return <ResultView ctx={ctx} />;
  }
}

// ---------- syötteet ----------

function McInput({ ctx }: { ctx: Ctx }) {
  const { view } = ctx;
  return (
    <div className="flex flex-1 flex-col gap-3">
      {!ctx.me.alive && <p className="rounded-xl bg-white/10 p-3 text-sm">{t.play.youAreGhost}</p>}
      <p className="text-center text-lg font-bold">{view.prompt}</p>
      <div className="grid flex-1 grid-cols-1 gap-3">
        {(view.options as string[]).map((o, i) => (
          <OptionTile
            key={i}
            index={i}
            text={o}
            onClick={ctx.canAnswer ? () => ctx.send(i) : undefined}
            disabled={!ctx.canAnswer}
            selected={ctx.sent === i}
            state={ctx.sent !== undefined && ctx.sent !== null && ctx.sent !== i ? 'wrong' : 'idle'}
          />
        ))}
      </div>
      <Sent ctx={ctx} />
    </div>
  );
}

function WagerInput({ ctx }: { ctx: Ctx }) {
  const score = ctx.me.score;
  const floor = ctx.view.floor as number;
  const [amount, setAmount] = useState(Math.round(score / 2));
  const sentAmount = typeof ctx.sent === 'number' ? ctx.sent : null;
  return (
    <div className="flex flex-1 flex-col justify-center gap-5">
      <div className="text-center">
        <div className="text-sm text-white/60">{t.stage.category}</div>
        <div className="text-3xl font-black text-accent">{ctx.view.category}</div>
      </div>
      <h2 className="text-center text-xl font-bold">{t.play.wagerTitle}</h2>
      <div className="text-center text-5xl font-black tabular-nums">{amount.toLocaleString('fi-FI')}</div>
      <input
        type="range"
        min={0}
        max={Math.max(score, 0)}
        step={Math.max(1, Math.round(score / 100))}
        value={Math.min(amount, score)}
        onChange={(e) => setAmount(Number(e.target.value))}
        disabled={!ctx.canAnswer || score === 0}
        className="h-12 w-full accent-[var(--color-accent)]"
        aria-label={t.play.wagerTitle}
      />
      <div className="grid grid-cols-2 gap-3">
        <Button variant="danger" disabled={!ctx.canAnswer || score === 0} onClick={() => { setAmount(score); ctx.send(score); }}>
          {t.play.allIn}
        </Button>
        <Button disabled={!ctx.canAnswer} onClick={() => ctx.send(Math.min(amount, score))}>
          {t.play.lockWager}
        </Button>
      </div>
      {score < floor && (
        <Button variant="ghost" disabled={!ctx.canAnswer} onClick={() => { setAmount(floor); ctx.send(floor); }}>
          {t.play.floorBet(floor)}
        </Button>
      )}
      {sentAmount !== null && (
        <p className="text-center font-semibold text-good">
          {t.play.sent}: {sentAmount.toLocaleString('fi-FI')}
        </p>
      )}
      {ctx.error && <p className="text-center font-semibold text-bad">{ctx.error}</p>}
      <p className="text-center text-sm text-white/60">{t.stage.wagerHint}</p>
    </div>
  );
}

const lieKey = (view: V) => `halina.lie.${view.prompt}`;

function LieInput({ ctx }: { ctx: Ctx }) {
  const [text, setText] = useState(typeof ctx.sent === 'string' ? ctx.sent : '');
  const max = ctx.view.maxLength as number;
  const submit = () => {
    if (!text.trim()) return;
    try {
      sessionStorage.setItem(lieKey(ctx.view), text.trim());
    } catch {
      /* ei tallennusta */
    }
    ctx.send(text.trim());
  };
  const accepted = typeof ctx.sent === 'string' && !ctx.error;
  return (
    <form
      className="flex flex-1 flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <p className="text-center text-xl font-bold">{ctx.view.prompt}</p>
      <h2 className="text-center text-sm font-semibold text-white/60">{t.play.lieTitle}</h2>
      <input
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, max))}
        maxLength={max}
        placeholder={t.play.liePlaceholder}
        disabled={!ctx.canAnswer}
        autoComplete="off"
        className="h-16 rounded-xl bg-white px-4 text-xl font-bold text-ink"
      />
      <div className="text-right text-xs text-white/50">
        {text.length}/{max}
      </div>
      {ctx.error && <p className="rounded-xl bg-bad/20 p-3 text-center font-bold text-bad">{ctx.error}</p>}
      <Button type="submit" disabled={!ctx.canAnswer || !text.trim()}>
        {t.play.sendLie}
      </Button>
      {accepted && <Sent ctx={ctx} />}
    </form>
  );
}

function TruthChoice({ ctx }: { ctx: Ctx }) {
  let myLie = '';
  try {
    myLie = normalizeText(sessionStorage.getItem(lieKey(ctx.view)) ?? '');
  } catch {
    /* ei tallennusta */
  }
  // omaa valhetta ei näytetä omassa puhelimessa
  const options = (ctx.view.options as { id: string; text: string }[]).filter((o) => normalizeText(o.text) !== myLie);
  return (
    <div className="flex flex-1 flex-col gap-3">
      <p className="text-center text-lg font-bold">{ctx.view.prompt}</p>
      <h2 className="text-center text-sm font-semibold text-white/60">{t.play.pickTruth}</h2>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          disabled={!ctx.canAnswer}
          onClick={() => ctx.send(o.id)}
          className={`min-h-14 rounded-xl px-4 py-3 text-left text-lg font-bold ${ctx.sent === o.id ? 'bg-accent text-ink' : 'bg-white/10'}`}
        >
          {o.text}
        </button>
      ))}
      {ctx.error && <p className="text-center font-semibold text-bad">{ctx.error}</p>}
      <Sent ctx={ctx} />
    </div>
  );
}

function NumberInput({ ctx, prompt, unit }: { ctx: Ctx; prompt: string; unit: string }) {
  const [s, setS] = useState(typeof ctx.sent === 'number' ? String(ctx.sent).replace('.', ',') : '');
  const press = (k: string) => {
    if (k === '⌫') return setS((x) => x.slice(0, -1));
    if (k === ',' && s.includes(',')) return;
    if (s.replace(/\D/g, '').length >= 13) return;
    setS((x) => (x === '0' && k !== ',' ? k : x + k));
  };
  const num = s ? Number(s.replace(',', '.')) : NaN;
  const pretty = s ? (s.includes(',') ? s : Number(s).toLocaleString('fi-FI')) : '';
  return (
    <div className="flex flex-1 flex-col gap-3">
      <p className="text-center text-lg font-bold">{prompt}</p>
      <div className="flex h-16 items-center justify-end gap-2 rounded-xl bg-white px-4 text-ink">
        <span className="text-3xl font-black tabular-nums">{pretty || <span className="text-ink/30">{t.play.estimatePlaceholder}</span>}</span>
        {unit && <span className="font-semibold text-ink/60">{unit}</span>}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', '⌫'].map((k) => (
          <button
            key={k}
            type="button"
            disabled={!ctx.canAnswer}
            onClick={() => press(k)}
            className="min-h-14 rounded-xl bg-white/10 text-2xl font-black active:bg-white/25 disabled:opacity-40"
          >
            {k}
          </button>
        ))}
      </div>
      <Button disabled={!ctx.canAnswer || !Number.isFinite(num)} onClick={() => ctx.send(num)}>
        {t.play.send}
      </Button>
      <Sent ctx={ctx} />
    </div>
  );
}

function CellarInput({ ctx }: { ctx: Ctx }) {
  const { view } = ctx;
  const ch = t.challenges[view.challenge as keyof typeof t.challenges];
  const [math, setMath] = useState<string[]>(['', '', '']);
  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="text-center">
        <h2 className="text-2xl font-black text-accent2">{t.play.inCellar}</h2>
        <div className="text-xl font-bold">{ch.name}</div>
        <p className="text-white/70">{ch.rule}</p>
      </div>
      {view.challenge === 'doors' && (
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((d) => (
            <button
              key={d}
              type="button"
              disabled={!ctx.canAnswer}
              onClick={() => ctx.send(d)}
              className={`flex aspect-[2/3] flex-col items-center justify-end rounded-t-[3rem] border-2 pb-4 ${ctx.sent === d ? 'border-accent bg-accent/20' : 'border-paper/30 bg-ink2'}`}
            >
              <Sym.DoorClosed className="mb-2 h-8 w-8 text-paper/60" aria-hidden /><span className="tabular-nums text-3xl">{d + 1}</span>
            </button>
          ))}
        </div>
      )}
      {view.challenge === 'math' && (
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            ctx.send(math.map((x) => Number(x)));
          }}
        >
          {(view.problems as string[]).map((p, k) => (
            <label key={k} className="flex items-center gap-3 text-2xl font-black">
              <span className="flex-1 tabular-nums">{p} =</span>
              <input
                inputMode="numeric"
                pattern="[0-9]*"
                value={math[k]}
                disabled={!ctx.canAnswer}
                onChange={(e) => setMath((m) => m.map((x, j) => (j === k ? e.target.value.replace(/[^0-9-]/g, '') : x)))}
                className="h-14 w-28 rounded-xl bg-white px-3 text-right text-ink"
              />
            </label>
          ))}
          <Button type="submit" disabled={!ctx.canAnswer || math.some((x) => x === '')}>
            {t.play.send}
          </Button>
        </form>
      )}
      {view.challenge === 'sacrifice' && (
        <div className="flex flex-col gap-2">
          <h3 className="text-center font-bold">{t.play.vote}</h3>
          {(view.cellar as string[])
            .filter((u) => u !== ctx.uid)
            .map((u) => (
              <button
                key={u}
                type="button"
                disabled={!ctx.canAnswer}
                onClick={() => ctx.send(u)}
                className={`flex min-h-14 items-center gap-3 rounded-xl px-4 text-lg font-bold ${ctx.sent === u ? 'bg-bad' : 'bg-white/10'}`}
              >
                <Avatar id={ctx.players[u]?.avatar ?? ''} name={ctx.players[u]?.name} size="sm" /> {ctx.players[u]?.name}
              </button>
            ))}
        </div>
      )}
      {ctx.error && <p className="text-center font-semibold text-bad">{ctx.error}</p>}
      <Sent ctx={ctx} />
    </div>
  );
}

// ---------- tulokset ----------

function Outcome({ ok, title, delta, sub }: { ok: boolean | null; title: string; delta?: number; sub?: ReactNode }) {
  return (
    <Big>
      <Pop>
        <div className={`h-1.5 w-16 rounded-full ${ok === true ? 'bg-good' : ok === false ? 'bg-bad' : 'bg-paper/30'}`} />
      </Pop>
      <div className={`text-4xl font-black ${ok === true ? 'text-good' : ok === false ? 'text-bad' : ''}`}>{title}</div>
      {delta !== undefined && <Delta n={delta} className="text-3xl" />}
      {sub && <div className="text-lg font-normal text-white/80">{sub}</div>}
    </Big>
  );
}

function ResultView({ ctx }: { ctx: Ctx }) {
  const { view, uid } = ctx;
  switch (view.kind) {
    case 'mc-reveal':
    case 'survivor-reveal': {
      const r = view.results?.[uid];
      if (!r) return <Big>{t.play.lookUp}</Big>;
      const toCellar = view.kind === 'survivor-reveal' && (view.cellar as string[]).includes(uid);
      const revived = view.kind === 'survivor-reveal' && (view.revived as string[]).includes(uid);
      return (
        <Outcome
          ok={r.correct}
          title={r.choice === null ? t.play.noAnswer : r.correct ? t.play.correct : t.play.wrong}
          delta={r.points}
          sub={toCellar ? `${t.stage.toCellar}!` : revived ? t.stage.revived : r.streak > 1 ? `Putki ×${r.streak}` : undefined}
        />
      );
    }
    case 'wager-reveal': {
      const r = view.results?.[uid];
      if (!r) return <Big>{t.play.lookUp}</Big>;
      return <Outcome ok={r.correct} title={r.correct ? t.play.correct : r.choice === null ? t.play.noAnswer : t.play.wrong} delta={r.delta} />;
    }
    case 'bluff-reveal': {
      const seq = view.sequence as { authors: string[]; choosers: string[]; truth: boolean }[];
      const mine = seq.find((o) => o.authors.includes(uid));
      const picked = seq.find((o) => o.choosers.includes(uid));
      const d = (view.deltas?.[uid] as number) ?? 0;
      return (
        <Outcome
          ok={d > 0}
          title={picked?.truth ? t.play.gotTruth : picked ? t.play.gotFooled : t.play.lookUp}
          delta={d}
          sub={mine && mine.choosers.length > 0 ? t.play.fooled(mine.choosers.length) : undefined}
        />
      );
    }
    case 'cellar-verdict': {
      const v = view.verdict;
      if (!v) return <Big>{t.play.lookUp}</Big>;
      if (v.dead.includes(uid)) return <Outcome ok={false} title={t.stage.died} sub={<Sym.Ghost className="mx-auto h-10 w-10 text-paper/60" aria-hidden />} />;
      if (v.survivors.includes(uid)) return <Outcome ok title={t.stage.survived} />;
      return <Big>{t.play.lookUp}</Big>;
    }
    case 'estimate-reveal': {
      const g = (view.guesses as { uid: string; guess: number; rank: number | null; points: number }[]).find((x) => x.uid === uid);
      return (
        <Outcome
          ok={g ? g.points > 0 : null}
          title={`${t.stage.correctAnswer}: ${Number(view.answer).toLocaleString('fi-FI')} ${view.unit}`}
          delta={g?.points ?? 0}
          sub={g ? `${g.guess.toLocaleString('fi-FI')} ${view.unit}${g.rank ? ` · #${g.rank}` : ''}` : t.play.noAnswer}
        />
      );
    }
    case 'duel-q-reveal': {
      const w = view.winner as string | null;
      return (
        <Big>
          <div>{w ? `${t.stage.roundWinner}: ${ctx.players[w]?.name ?? ''}` : t.stage.noRoundWinner}</div>
          <div className="text-5xl font-black tabular-nums">
            {view.wins[view.a]} – {view.wins[view.b]}
          </div>
        </Big>
      );
    }
    case 'duel-result': {
      const r = view.result;
      if (!r) return <Big>{t.play.lookUp}</Big>;
      if (r.winner === uid) return <Outcome ok title={t.stage.winner + '!'} delta={1000 + r.steal} />;
      if (r.loser === uid) return <Outcome ok={false} title={t.play.wrong} delta={-r.steal} />;
      const b = r.bettors?.[uid];
      return b ? <Outcome ok={b.correct} title={b.correct ? t.play.correct : t.play.wrong} delta={b.correct ? 300 : 0} /> : <Big>{t.play.lookUp}</Big>;
    }
    case 'scoreboard':
    case 'podium': {
      const leiri = (view.teams as { id: string; name: string; rank: number; delta: number; color: string }[] | undefined)?.find((r) => r.id === ctx.me.team);
      if (leiri)
        return (
          <Big>
            {view.kind === 'podium' && leiri.rank === 1 && <Ilotulitus varit={[leiri.color, '#fff1c4']} koko={0.8} />}
            <Teltta color={leiri.color} size={120} />
            <div className="text-4xl font-black">{leiri.name}: {leiri.rank}.</div>
            {view.kind === 'scoreboard' && <Delta n={leiri.delta} className="text-2xl" />}
            <div className="text-5xl font-black tabular-nums">{ctx.me.score.toLocaleString('fi-FI')}</div>
          </Big>
        );
      const row = (view.ranking as { uid: string; rank: number; delta: number }[]).find((r) => r.uid === uid);
      return (
        <Big>
          {view.kind === 'podium' && row && <div className={`font-display text-7xl font-black ${row.rank <= 3 ? 'text-accent' : 'text-paper/50'}`}>{row.rank}.</div>}
          <div className="text-3xl font-black">{row ? t.play.yourRank(row.rank) : ''}</div>
          {view.kind === 'scoreboard' && row && <Delta n={row.delta} className="text-2xl" />}
          <div className="text-5xl font-black tabular-nums">{ctx.me.score.toLocaleString('fi-FI')}</div>
        </Big>
      );
    }
    default:
      return <Big>{t.play.lookUp}</Big>;
  }
}
