import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { LEIRIPELIT, PLAN_TEMPLATES, type LeiriModeId, type Level, type PlanItem, type Team } from '@halina/engine';
import { joukkue, type Joukkueet } from '../lib/joukkueet.ts';
import { BUILTIN_PACKS } from '@halina/content';
import { t } from '../i18n/fi.ts';
import { parsePhase } from '../lib/shared.ts';
import { Button } from '../components/ui.tsx';
import { Icon } from '../components/icons.tsx';
import { Stage } from '../host/Stage.tsx';
import { Controls } from '../host/Controls.tsx';
import { useHostSounds } from '../host/sounds.ts';
import { inAudience, PlayerScreen } from '../play/PlayerScreen.tsx';
import { Ikoni } from '../leiri/osat.tsx';
import { Maisema, TEEMAT } from '../leiri/maisema.tsx';
import { DemoController } from './DemoController.ts';
import { Kokoelma } from '../host/Kokoelma.tsx';

/** Esimerkit ovat lyhyempiä kuin oikeat kierrokset. */
const MAARAT: Record<LeiriModeId, number> = {
  harakka: 2, tasovisa: 3, suurennus: 3, kartta: 2, lahin: 2, sutkaus: 2, paita: 1, nayttele: 3, huijari: 2, lause: 2, eniten: 3, mittari: 3, kummitus: 4, totta: 3, toherrys: 3,
};
/** Esimerkkileirit: leirit nimeävät itsensä ja valitsevat, ovatko lapsia vai aikuisia. ?leireja=5 lisää kaksi. */
const ESIMERKIT: { id: string; nimi: string; taso: Level; laitteet: string[] }[] = [
  { id: 'keltainen', nimi: 'Tontut', taso: 'kids', laitteet: ['Aino+Eetu', 'Siiri+Onni'] },
  { id: 'turkoosi', nimi: 'Porot', taso: 'adults', laitteet: ['Mikko', 'Pentti+Juha'] },
  { id: 'pinkki', nimi: 'Lumihiutaleet', taso: 'adults', laitteet: ['Sanna', 'Ritva+Laura'] },
  { id: 'vihrea', nimi: 'Kuuset', taso: 'adults', laitteet: ['Ville', 'Kaisa'] },
  { id: 'sininen', nimi: 'Revontulet', taso: 'kids', laitteet: ['Lumi', 'Elias+Ella'] },
];
const MUKANA = ESIMERKIT.slice(0, Math.min(5, Math.max(2, Number(new URLSearchParams(location.search).get('leireja')) || 3)));
const JOUKKUEET: Joukkueet = Object.fromEntries(MUKANA.map((x) => [x.id, { nimi: x.nimi, taso: x.taso }]));
const LEIRIT: Team[] = MUKANA.map((x) => joukkue(x.id, JOUKKUEET));
const LAITTEET = MUKANA.flatMap((l) => l.laitteet.map((name, n) => ({ uid: `bot-${l.id}-${n + 1}`, name, team: l.id })));

export function LeiriDemo({ onMuut }: { onMuut: () => void }) {
  const [peli, setPeli] = useState<{ ctrl: DemoController; id: string } | null>(null);
  useEffect(() => () => peli?.ctrl.dispose(), [peli]);

  const aloita = (id: string, plan: PlanItem[]) => {
    const ctrl = new DemoController({ bots: 0 });
    ctrl.roster = Object.fromEntries(LAITTEET.map((x, i) => [x.uid, { name: x.name, team: x.team, avatar: 'fox', score: 0, alive: true, connected: true, joinedAt: i }]));
    ctrl.joukkueet = JOUKKUEET;
    setPeli({ ctrl, id });
    void ctrl.start(plan, BUILTIN_PACKS[0], 1, { teams: LEIRIT });
    window.scrollTo(0, 0);
  };

  if (peli) return <Peli key={peli.id} ctrl={peli.ctrl} onExit={() => setPeli(null)} />;
  const maara = PLAN_TEMPLATES[0].plan.length;
  return (
    <main className="relative isolate min-h-full">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10"><Maisema id="leiri" /></div>
        <div className="mx-auto flex min-h-[26rem] max-w-6xl flex-col justify-center gap-5 px-4 py-12 md:px-8">
          <h1 className="varjo font-display text-4xl leading-tight font-extrabold md:text-6xl">Mansikkaniemi</h1>
          <p className="varjo max-w-xl text-lg font-medium md:text-xl">
            Leirit nimeävät itsensä ja valitsevat, ovatko lapsia vai aikuisia. Valitse peli: näet rinnakkain television ja yhden puhelimen, ja botit vastaavat muiden puolesta.
          </p>
          <div><button type="button" onClick={() => aloita('ilta', PLAN_TEMPLATES[0].plan)} className="nappi rounded-2xl bg-accent px-6 py-4 text-lg font-extrabold text-muste">Aloita koko Leiri-ilta, {maara} peliä</button></div>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEIRIPELIT.map((m) => (
            <button key={m} type="button" data-peli={m} onClick={() => aloita(m, [{ mode: m, count: MAARAT[m] }])} className="peli group relative isolate flex min-h-60 flex-col justify-end overflow-hidden rounded-3xl p-5 text-left shadow-xl">
              <span className="staattinen absolute inset-0 -z-10 transition-transform duration-500 group-hover:scale-105"><Maisema id={m} aurinko={false} /></span>
              <span className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-gradient-to-t from-black/80 to-transparent" />
              <span className="absolute top-5 right-5 grid h-24 w-24 place-items-center rounded-full" style={{ background: TEEMAT[m].valo, color: TEEMAT[m].tumma }}><Ikoni n={TEEMAT[m].merkki} className="h-16 w-16" /></span>
              <span className="varjo font-display text-xl leading-tight font-extrabold">{t.modes[m].name}</span>
              <span className="mt-1.5 text-[0.95rem] leading-snug text-white/90">{t.modes[m].rule}</span>
            </button>
          ))}
        </div>
        <OmaIlta onStart={(p) => aloita('oma', p)} />
        <p className="mt-8 text-white/70">
          Puhelimilla pelataan varsinaisessa Mansikkaniemessä, ei tällä sivulla.{' '}
          <button type="button" onClick={onMuut} className="underline">Vanhat pelit ja muut testitilat</button>
        </p>
        <p className="mt-2 text-sm text-white/55">
          Siluettikuvat: <a className="underline" href="https://game-icons.net">game-icons.net</a> (Lorc, Delapouite ja muut), CC BY 3.0.
        </p>
      </div>
    </main>
  );
}

/** Kokoelman rakentaja: sama kuin oikean pelin aulassa. */
function OmaIlta({ onStart }: { onStart: (p: PlanItem[]) => void }) {
  const [plan, setPlan] = useState<PlanItem[]>(() => PLAN_TEMPLATES[0].plan.map((x) => ({ ...x })));
  return (
    <section className="lasi mt-8 flex flex-col gap-4 p-5 md:p-6" aria-label="Kokoa oma ilta">
      <div>
        <h2 className="font-display text-2xl font-extrabold">Kokoa oma ilta</h2>
        <p className="text-white/80">Valitse valmis kokoelma, arvo ilta tai kokoa omasi. Jokaisen pelin pituuden voi päättää erikseen, ja kokoelman voi tallentaa.</p>
      </div>
      <Kokoelma plan={plan} setPlan={setPlan} />
      <div><Button disabled={!plan.length} onClick={() => onStart(plan)}>Pelaa tämä kokoelma</Button></div>
    </section>
  );
}

/** Televisio oikeassa koossa (1280 × 720) ja kutistettuna käytettävissä olevaan tilaan. */
function Televisio({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.5);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setK(e.contentRect.width / 1280));
    ro.observe(box.current!);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="rounded-2xl bg-[#05090a] p-2 shadow-2xl md:p-3">
      <div ref={box} className="relative overflow-hidden rounded-lg" style={{ height: 720 * k }}>
        <div
          data-testid="tv"
          className="absolute top-0 left-0 flex h-[720px] w-[1280px] origin-top-left flex-col overflow-hidden bg-ink [&_main]:!pt-4 [&_main]:!pb-4"
          style={{ transform: `scale(${k})`, ['--tvh' as string]: '7.2px' }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function Peli({ ctrl, onExit }: { ctrl: DemoController; onExit: () => void }) {
  const [, force] = useState(0);
  useEffect(() => ctrl.subscribe(() => force((x) => x + 1)), [ctrl]);
  useHostSounds(ctrl);
  const [uid, setUid] = useState(LAITTEET[0].uid);
  const [botit, setBotit] = useState(true);
  const clock = useMemo(() => () => ctrl.now(), [ctrl]);

  useEffect(() => {
    ctrl.ohjaa(botit ? [uid] : LAITTEET.map((x) => x.uid));
  }, [ctrl, uid, botit]);
  useEffect(() => {
    // selaintestien koukku
    (window as unknown as { __leiri?: DemoController }).__leiri = ctrl;
    if (!ctrl.game) onExit();
  });

  const { state, game } = ctrl;
  const me = ctrl.roster[uid];
  if (!game || !state || !me) return null;
  const { audience } = parsePhase(state);
  const vuorossa = (u: string) => !!state.input && inAudience(audience, u, true);
  const puuttuu = (u: string) => vuorossa(u) && ctrl.inputs[u] === undefined;
  const seuraava = !puuttuu(uid) ? LAITTEET.find((x) => puuttuu(x.uid)) : undefined;
  const reason = ctrl.feedback(uid);

  return (
    <div className="mx-auto flex min-h-full max-w-[110rem] flex-col gap-3 px-2 py-3 md:px-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="ghost" onClick={onExit}>← Kaikki pelit</Button>
        <label className="ml-auto flex min-h-11 items-center gap-2 font-semibold">
          <input type="checkbox" className="h-5 w-5" checked={botit} onChange={(e) => setBotit(e.target.checked)} />
          Botit vastaavat muiden puolesta
        </label>
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <section aria-label="Televisio" className="min-w-0">
          <Televisio><Stage ctrl={ctrl} /></Televisio>
          <Controls ctrl={ctrl} navClass="mt-2 flex-wrap rounded-xl border" />
        </section>
        <section aria-label="Puhelin" className="min-w-0">
          <div className="mb-2 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${LEIRIT.length}, minmax(0, 1fr))` }} role="tablist" aria-label="Laite">
            {LEIRIT.map((l) => (
              <div key={l.id} className="flex flex-col gap-1.5">
                {LAITTEET.filter((x) => x.team === l.id).map((x) => (
                  <button
                    key={x.uid}
                    type="button"
                    role="tab"
                    aria-selected={x.uid === uid}
                    onClick={() => setUid(x.uid)}
                    className={`flex min-h-11 items-center justify-between gap-1 rounded-lg border-2 px-2 text-sm font-bold ${x.uid === uid ? 'text-ink' : 'bg-ink2'}`}
                    style={x.uid === uid ? { background: l.color, borderColor: l.color } : { borderColor: `${l.color}66` }}
                  >
                    {x.name}
                    {vuorossa(x.uid) && (puuttuu(x.uid) ? <span title="Vuorossa" className="h-2.5 w-2.5 rounded-full bg-accent2" /> : <Icon.check />)}
                  </button>
                ))}
              </div>
            ))}
          </div>
          <div className="mx-auto h-[min(700px,85vh)] w-full max-w-[400px] overflow-hidden rounded-[2rem] border-8 border-[#05090a] bg-ink shadow-2xl">
            <div className="h-full overflow-y-auto" data-testid="puhelin">
              <PlayerScreen
                key={uid}
                uid={uid}
                code={ctrl.code}
                me={me}
                players={ctrl.roster}
                state={state}
                sent={ctrl.inputs[uid]?.value}
                error={reason ? t.reject[reason as keyof typeof t.reject] : null}
                send={(v) => ctrl.input(uid, v)}
                clock={clock}
                secret={ctrl.secretFor(uid)}
                vastanneet={Object.keys(ctrl.inputs)}
              />
            </div>
          </div>
          {seuraava && (
            <div className="mt-2 text-center">
              <Button variant="ghost" onClick={() => setUid(seuraava.uid)}>Siirry vuorossa olevaan laitteeseen: {seuraava.name}</Button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
