import { Suspense, useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { aanestykseen, expectedResponders, LUKKO, luettele, nukkuvat, onK18, onLeiripeli, onLoppu, onTupla, onValmis, tarvitseeLeirit, type LeiriModeId, type Player, type Uid } from '@halina/engine';
import type { PoydanKortti } from '../leiri/koodinimet.tsx';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { Logo } from '../components/Logo.tsx';
import { Turva } from '../components/Turva.tsx';
import { kellotilanne } from '../leiri/kellarikello.tsx';
import { Paaalue, TimerBar } from '../components/ui.tsx';
import { Ikoni, Laite, leiritOf } from '../leiri/osat.tsx';
import { Maisema, type MaisemaId } from '../leiri/maisema.tsx';
import { Kaytava } from '../leiri/kummitus.tsx';
import { Muistot } from '../leiri/muistot.tsx';
import { HenkiloTilanne, LeiriIntro, LeiriStage, LeiriTilanne, YhteisTilanne } from '../leiri/LeiriStage.tsx';
import { Rasti } from '../leiri/palikat.tsx';
import { Palkintojenjako } from '../leiri/palkinnot.tsx';
import { MustaKortti, onTaysi, VakoojaOtsikko } from '../leiri/uudetStage.tsx';
import { onKuvapoyta } from '../leiri/kuvapoyta.tsx';
import { ohjeetOn, speak, stopSpeaking } from '../lib/speech.ts';
import { tehosteviive } from '../lib/tehosteet.ts';
import type { HostLike as HostController } from './controller.ts';

type V = Record<string, any>;

interface StageCtx {
  view: V;
  players: Record<string, Player>;
  elapsed: number;
  ctrl: HostController;
  /** kuvapöydän laitaan: ketä odotetaan ja huoneen koodi */
  tilanne?: ReactNode;
}

/** Vaiheet, joiden näkymä jatkuu samana: [vaiheen alku, avain]. */
const JATKUMOT = [['l-puhelin-avaus', 'ketju'], ['l-puhelin-esitys', 'ketju'], ['l-puhelin-reveal', 'ketju'], ['l-peite', 'peite'], ['l-pari-vihje', 'pari'], ['l-pari-arvaa', 'pari'], ['l-pari-reveal', 'pari'], ['l-pommi-purku', 'pommi'], ['l-vaisto-peli', 'vaisto'], ['l-tikki-peli', 'tikki'], ['l-tikki-ohi', 'tikki']] as const;

function useNow(ms = 100) {
  const [, f] = useState(0);
  useEffect(() => {
    const id = setInterval(() => f((x) => x + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
}

export function Stage({ ctrl }: { ctrl: HostController }) {
  useNow();
  const g = ctrl.game!;
  const s = ctrl.state;
  const view = (g.phase?.view ?? { kind: 'lobby' }) as V;
  const now = ctrl.now();
  const remaining = s ? (s.paused ? s.remainingMs : Math.max(0, s.deadline - now)) : 0;
  const elapsed = s ? (s.paused ? s.durationMs - s.remainingMs : now - s.startedAt) : 0;
  const ctx: StageCtx = { view, players: g.players, elapsed, ctrl };
  const mode = g.plan[g.roundIndex]?.mode;
  const leiri = g.teams?.length > 0;

  const step = s?.stepKey;
  useEffect(() => {
    if (!leiri) return;
    const lue = () => speak(sanottava(view), false, view.kind === 'intro' && ohjeetOn() ? 'ohje' : mode && onK18(mode) ? 'repliikki' : 'kysymys');
    // kertoja odottaa, että pelin oma ääni on kuultu
    const viive = tehosteviive(view);
    if (!viive) return lue();
    stopSpeaking();
    const id = setTimeout(lue, viive);
    return () => clearTimeout(id);
    // luetaan kerran vaihetta kohti
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, leiri]);

  const intro = view.kind === 'intro';
  const poissa = Object.values(g.players).filter((p) => !p.connected).map((p) => p.uid);
  // samaan asiaan kuuluvat vaiheet pysyvät ruudussa: kortit kääntyvät, ketju kasvaa ja kello käy ilman uutta sisääntuloa
  const jatkumo = JATKUMOT.find(([alku]) => String(view.kind).startsWith(alku));
  const ruutu = jatkumo ? `${jatkumo[1]}-${g.roundIndex}-${view.index}` : s?.stepKey;
  // näissä kello on ruudun pääasia, joten samaa aikaa ei näytetä palkkina toiseen kertaan
  const isoKello = view.kind === 'l-pommi-purku' || view.kind === 'l-kolme-selita' || view.kind === 'l-hukka-kysely' || view.kind === 'l-tikki-ohi' || view.kind === 'l-tikki-peli' || view.kind === 'l-hiiri-sekoitus' || !!view.kello;
  const loppuu = !!s && !s.paused && ((view.kind === 'l-pommi-purku' && remaining < 30_000) || (!!view.kello && kellotilanne(view.kello, remaining, s.durationMs).hata));
  // koko ruudun kuvat: kaikki tieto yhteen palkkiin ja kuvat pysyvät paikallaan vaiheesta toiseen
  const taysi = onTaysi(view);
  const kuvapoyta = onKuvapoyta(view);
  if (kuvapoyta) ctx.tilanne = (
    <div className="flex w-full flex-col items-center gap-1 text-center [&>div]:text-center">
      {s && s.durationMs > 0 && <div className="w-full"><TimerBar remainingMs={remaining} durationMs={s.durationMs} paused={s.paused} /></div>}
      {g.phase?.input && <Answered ctrl={ctrl} tiivis />}
      <span className="text-sm leading-tight font-semibold text-white/70 @3xl:text-base">{view.total > 1 && <>Kierros {view.index + 1}/{view.total}, </>}huone <b className="tracking-widest">{ctrl.code}</b></span>
    </div>
  );
  const maisema: MaisemaId = mode && onLeiripeli(mode) && !onLoppu(g.stage) && g.stage !== 'scoreboard' ? (mode as LeiriModeId) : 'leiri';
  // Kuoppajaisvisa: oma paletti ja kolme paikkaa. Tekstit ovat tummien kuvien päällä, joten himmennystä tarvitaan vähän.
  const noir = maisema === 'verivisa';
  const kohtaus = !noir ? undefined : intro || /^l-veri-(varoitus|alku)$/.test(view.kind) ? 'motelli' : /^l-veri-(ansa|koe|aanestys|tulos)/.test(view.kind) ? 'kellari' : undefined;
  const noirHimmea = intro || view.kind === 'l-veri-varoitus' ? 0.5 : view.kind === 'l-veri-alku' ? 0.35 : view.kind === 'l-veri-loppu' ? 0.45 : 0.4;
  return (
    <div className={`@container relative isolate flex min-h-0 flex-1 flex-col ${noir ? 'noir' : ''}`}>
      {leiri && (
        <div className="absolute inset-0 -z-10 overflow-hidden" data-loppuu={loppuu || undefined}>
          <Maisema key={maisema} id={maisema} kohtaus={kohtaus} voitto={onLoppu(g.stage)} paiva={['l-susi-aamu', 'l-susi-paiva', 'l-susi-tuomio'].includes(view.kind)} aurinko={!(intro && maisema !== 'leiri')} himmea={view.teams || view.henkilot || view.yhteiset ? 0.12 : intro ? 0.42 : noir ? noirHimmea : maisema === 'kummitus' ? 0.12 : 0.5} />
          {loppuu && <div className="halytys absolute inset-0" />}
        </div>
      )}
      <Paaalue data-taysi={taysi || undefined} className={`relative flex flex-1 flex-col ${taysi ? 'min-h-0 gap-1.5 px-1.5 pt-1.5 pb-[3.75rem]' : 'gap-4 px-8 pt-5 pb-24'}`}>
        {kuvapoyta ? null : taysi ? (
          <header className="flex items-center gap-4 px-2">
            <div className="min-w-0 flex-1"><VakoojaOtsikko c={{ v: view, g, leirit: leiritOf(g.teams) }} /></div>
            {g.phase?.input && <Answered ctrl={ctrl} tiivis />}
            {s && s.durationMs > 0 && <div className="w-48"><TimerBar remainingMs={remaining} durationMs={s.durationMs} paused={s.paused} /></div>}
            <span className="rounded-full bg-black/35 px-3 py-1 font-display text-sm font-bold tracking-widest text-white">{ctrl.code}</span>
          </header>
        ) : (
        <header className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold text-white/80 @3xl:text-lg">
          {!noir && <span className="flex items-center gap-2 font-display text-base font-extrabold text-white @3xl:text-xl"><Logo className="h-7 w-auto @3xl:h-9" />{t.appName}</span>}
          {mode && !onLoppu(g.stage) && !intro && (
            <span>
              <span className={noir ? 'font-display text-2xl leading-none text-accent @3xl:text-3xl' : 'text-white'}>{t.modes[mode].name}</span>
              {typeof view.index === 'number' && <span className="ml-3 text-white/85">{view.index + 1}/{view.total}</span>}
              {onTupla(mode, view.index, view.total) && <span data-testid="tupla" className="ml-3 inline-block rounded-full bg-accent px-3 text-muste">{t.lisapisteet.tupla}</span>}
            </span>
          )}
          {g.plan.length > 1 && !onLoppu(g.stage) && (
            <span className="ml-auto flex items-center gap-1.5" role="img" aria-label={t.common.round(g.roundIndex, g.plan.length)}>
              {g.plan.map((_, i) => (
                <span key={i} className={`h-2.5 rounded-full transition-all ${i === g.roundIndex ? 'w-7 bg-white' : i < g.roundIndex ? 'w-2.5 bg-white/75' : 'w-2.5 bg-white/25'}`} />
              ))}
            </span>
          )}
          <span className={`${g.plan.length > 1 && !onLoppu(g.stage) ? '' : 'ml-auto'} rounded-full bg-black/35 px-4 py-1 font-display text-sm font-bold tracking-widest text-white @3xl:text-base`}>{ctrl.code}</span>
        </header>
        )}
        {!taysi && !isoKello && view.kind !== 'palkinnot' && s && s.durationMs > 0 && <TimerBar remainingMs={remaining} durationMs={s.durationMs} paused={s.paused} big />}
        {s?.paused && (
          <div className="absolute inset-x-0 top-28 z-20 mx-auto flex w-fit items-center gap-3 rounded-2xl bg-accent px-8 py-3 text-xl font-black text-muste shadow-xl @3xl:text-3xl">
            <Icon.pause /> {t.common.paused}
          </div>
        )}
        {s && !s.paused && !!s.input && !!s.jatkuu && view.kind !== 'l-tikki-tulos' && <Laskenta ctrl={ctrl} jatkuu={s.jatkuu} />}
        {((view.kind === 'l-peite-reveal' && view.viime?.vari === 'musta') || (view.kind === 'l-pari-reveal' && view.loppu === 'musta')) && <MustaKortti key={step} text={view.viime.text} {...((k?: PoydanKortti) => ({ pic: k?.pic, kuva: view.kuvina ? k : undefined }))((view.lauta as PoydanKortti[]).find((k) => k.text === view.viime.text))} />}
          {/* vanhan ruudun poistumista ei odoteta: nopeasti vaihtuvat vaiheet voisivat jättää sen näkyviin */}
          <motion.section key={taysi ? `taysi-${view.index}` : ruutu} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }} className={`flex flex-1 flex-col ${taysi ? 'min-h-0' : ''}`}>
            <Turva avain={step} teksti={t.turva.tv}><View {...ctx} /></Turva>
          </motion.section>
        {/* sama käytävä koko pelin ajan: hahmot kävelevät vaiheesta toiseen */}
        {mode === 'kummitus' && view.pos && view.kind !== 'l-koe' && <Kaytava lukko={/^l-(ovi|juoksu|pako)/.test(view.kind) ? undefined : view.maali - LUKKO} pos={view.pos} maali={view.maali} leirit={leiritOf(g.teams)} seurassa={view.jaivat ?? []} saikky={view.kind === 'l-askel-reveal'} className="-mx-8" korkeus={`calc(var(--tvh, 1vh) * ${view.kind === 'l-pako-loppu' || view.kind === 'l-ovi' ? 34 : view.kind === 'l-askel' || view.kind === 'l-askel-reveal' ? 23 : 15})`} />}
        {!taysi && g.phase?.input && view.kind !== 'l-saanto-arvaus' && ((!noir && !/^l-(vaisto-peli|hukka-kysely|tikki-peli|tikki-valinta)$/.test(view.kind)) || nukkuvat(g).length > 0) && <Answered ctrl={ctrl} />}
        {/* ennen pelin alkua: nukkuvan puhelimen omistaja jäisi ulos salaisista rooleista ja ketjuista */}
        {intro && poissa.length > 0 && <div><Nukkuvat uids={poissa} players={g.players} /></div>}
      </Paaalue>
    </div>
  );
}

/** Teksti, jonka iso näyttö lukee ääneen leiri-illassa: vain pelin ohje ja kysymykset, ei tuloksia eikä tilannetta. */
export function sanottava(view: V, pyydetty = false): string {
  if (view.kind === 'intro') {
    const m = t.modes[view.mode as keyof typeof t.modes];
    // ohjeet voi lukea myös itse: kone sanoo silloin vain pelin nimen
    if (!pyydetty && !ohjeetOn()) return `${m.name}.`;
    const ohje = onLeiripeli(view.mode) ? t.ohjeet[view.mode as LeiriModeId].map((x) => x[1]).join(' ') : m.rule;
    return `${m.name}. ${ohje}`;
  }
  return typeof view.say === 'string' ? view.say : '';
}

/** Peli odottaa näitä, mutta heidän puhelimensa ei ole yhteydessä (näyttö sammunut tai selain suljettu). */
function Nukkuvat({ uids, players, tiivis = false }: { uids: Uid[]; players: Record<Uid, Player>; tiivis?: boolean }) {
  return (
    <span data-testid="nukkuvat" className={`inline-flex items-center gap-2 bg-accent font-extrabold text-muste ${tiivis ? 'rounded-2xl px-3 py-1 text-base leading-tight @3xl:text-lg' : 'self-start rounded-full px-4 py-1 text-lg @3xl:text-2xl'}`}>
      <Ikoni n="smartphone" className="h-6 w-6 @3xl:h-8 @3xl:w-8" />{t.common.nukkuu(uids.map((u) => players[u]?.name).join(', '))}
    </span>
  );
}

/** Vastausta on odotettu pitkään: peli jatkuu kohta itsestään. Sama kaikissa peleissä. */
function Laskenta({ ctrl, jatkuu }: { ctrl: HostController; jatkuu: number }) {
  const g = ctrl.game!;
  const [s, setS] = useState(() => Math.ceil((jatkuu - ctrl.now()) / 1000));
  useEffect(() => {
    const id = setInterval(() => setS(Math.ceil((jatkuu - ctrl.now()) / 1000)), 250);
    return () => clearInterval(id);
  }, [ctrl, jatkuu]);
  const puuttuu = expectedResponders(g).filter((u) => !ctrl.inputs[u] || !onValmis(g, u, ctrl.inputs[u].value)).map((u) => g.players[u]?.name).filter(Boolean);
  return (
    <div data-testid="laskenta" role="status" className="absolute inset-x-0 top-2 z-20 mx-auto flex w-fit max-w-[62%] items-center gap-3 rounded-2xl bg-accent px-5 py-1.5 text-lg leading-tight font-extrabold text-muste shadow-xl @3xl:text-2xl">
      <Ikoni n="hourglass" className="h-7 w-7 shrink-0 @3xl:h-9 @3xl:w-9" />
      <span>{puuttuu.length > 0 && puuttuu.length <= 3 && <>{t.common.odotetaan(luettele(puuttuu))}. </>}<span className="whitespace-nowrap tabular-nums">{t.common.laskenta(Math.max(0, s))}</span></span>
    </div>
  );
}

function Answered({ ctrl, tiivis = false }: { ctrl: HostController; tiivis?: boolean }) {
  const g = ctrl.game!;
  const expected = expectedResponders(g);
  const nukkuu = nukkuvat(g);
  const done = new Set(Object.entries(ctrl.inputs).filter(([uid, i]) => onValmis(g, uid, i.value)).map(([u]) => u));
  const kaikki = expected.length > 0 && expected.every((u) => done.has(u));
  const mode = g.plan[g.roundIndex]?.mode;
  const leirit = mode && !tarvitseeLeirit(mode) ? {} : leiritOf(g.teams);
  // yksi valinta riittää, joten ketään ei odoteta
  if (g.phase?.view.kind === 'l-tikki-jatko' || g.phase?.view.kind === 'l-tikki-tulos') return null;
  if (nukkuu.length) return <Nukkuvat uids={nukkuu} players={g.players} tiivis={tiivis} />;
  const puuttuu = expected.filter((u) => !done.has(u));
  const puuttuvat = t.common.odotetaan(luettele(puuttuu.map((u) => g.players[u]?.name)));
  // Kaksoisagentti: äänestykseen riittää yli puolet, joten ketään ei odoteta nimeltä
  if (g.phase?.view.kind === 'l-vakooja-ask') return (
    <div data-testid="aanestykseen" className="varjo shrink-0 text-right text-sm leading-tight font-bold @3xl:text-lg">
      {t.common.haluaaAanestaa(expected.filter((u) => done.has(u)).length, expected.length)}
      <div className="text-white/80">{t.common.aanestysAlkaa(aanestykseen(expected.length))}</div>
    </div>
  );
  if (tiivis) {
    // vain luku ja viimeiset odotettavat: nimilaput veisivät kuvilta kokonaisen rivin
    return (
      <div className="varjo shrink-0 text-right text-sm leading-tight font-bold @3xl:text-lg">
        {kaikki ? t.common.allAnswered : t.common.answered(done.size, expected.length)}
        {puuttuu.length > 0 && puuttuu.length <= 3 && <div className="text-white/80">{puuttuvat}</div>}
      </div>
    );
  }
  // viimeiset nimet isolla nimilappujen tilalle: kukaan ei huomaamattaan pysäytä peliä
  if (puuttuu.length > 0 && puuttuu.length <= 2 && done.size > puuttuu.length) return (
    <motion.div data-testid="odotetaan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 self-start rounded-full bg-paperi px-5 py-1 text-xl font-extrabold text-muste shadow-lg @3xl:text-3xl">
      <Ikoni n="hourglass" className="h-6 w-6 @3xl:h-8 @3xl:w-8" />{puuttuvat}
    </motion.div>
  );
  return (
    <div className="flex flex-wrap items-center gap-2">
      {kaikki ? (
        <motion.span key="kaikki" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }} className="mr-2 rounded-full bg-accent px-4 py-1 text-lg font-extrabold text-muste">
          {t.common.allAnswered}
        </motion.span>
      ) : (
        <span className="mr-2 text-lg font-bold text-white/80">{t.common.answered(done.size, expected.length)}</span>
      )}
      {expected.map((uid) => (
        <motion.span
          key={uid}
          animate={{ scale: done.has(uid) ? 1.1 : 1 }}
          className="inline-flex rounded-full"
          title={g.players[uid]?.name}
        >
          <Laite p={g.players[uid]} leirit={leirit} odottaa={!done.has(uid)}>{done.has(uid) && <Rasti className="h-4 w-4 @3xl:h-5 @3xl:w-5" />}</Laite>
        </motion.span>
      ))}
    </div>
  );
}

function View(ctx: StageCtx) {
  const { view } = ctx;
  const s = ctx.ctrl.state;
  if (typeof view.kind === 'string' && view.kind.startsWith('l-'))
    return <Suspense fallback={null}><LeiriStage view={view} game={ctx.ctrl.game!} aika={s && s.durationMs > 0 ? { kulunut: ctx.elapsed, kesto: s.durationMs } : undefined} syotteet={ctx.ctrl.inputs} tilanne={ctx.tilanne} /></Suspense>;
  if (view.kind === 'intro' && onLeiripeli(view.mode)) return <LeiriIntro mode={view.mode as LeiriModeId} round={view.round} total={view.totalRounds} />;
  if (view.kind === 'palkinnot') return <Palkintojenjako view={view as never} kulunut={ctx.elapsed} kesto={s?.durationMs ?? 0} />;
  const tulos = { loppu: view.kind === 'podium', heti: !!view.juhlittu, peli: t.modes[ctx.ctrl.game!.plan[view.round]?.mode]?.name, next: view.nextMode && t.modes[view.nextMode as keyof typeof t.modes]?.name };
  const muistot = view.muistot ? <Muistot muistot={view.muistot} players={ctx.players} /> : undefined;
  if (view.henkilot) return <HenkiloTilanne rows={view.henkilot} yhteiset={view.yhteiset} {...tulos} muistot={muistot} />;
  if (view.yhteiset) return <YhteisTilanne rows={view.yhteiset} {...tulos} muistot={muistot} />;
  if (view.teams) return <LeiriTilanne rows={view.teams} muistot={muistot} heti={!!view.juhlittu} loppu={view.kind === 'podium'} next={view.nextMode && t.modes[view.nextMode as keyof typeof t.modes]?.name} />;
  return null;
}