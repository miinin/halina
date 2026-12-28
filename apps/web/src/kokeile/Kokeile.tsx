import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { KATEGORIAN_PELIT, KATEGORIAT, LEIRIPELIT, LUKEMATTA, ohjelmanTapa, PITUUDET, PLAN_TEMPLATES, type Kategoria, type LeiriModeId, type Level, type ModeId, type PlanItem, type Tapa, type Team } from '@halina/engine';
import { sisalto } from '../lib/sisalto.ts';
import { joukkue, type Joukkueet } from '../lib/joukkueet.ts';
import { t } from '../i18n/fi.ts';
import { parsePhase } from '../lib/shared.ts';
import { Button } from '../components/ui.tsx';
import { Icon } from '../components/icons.tsx';
import { Logo } from '../components/Logo.tsx';
import { Stage } from '../host/Stage.tsx';
import { Controls } from '../host/Controls.tsx';
import { Kokoelma, LukemattaSuodatin, useLukematta } from '../host/Kokoelma.tsx';
import { AsetusIkkuna, AsetusNappi, AsetusOsa, AsetusRivi, LaitteenAsetukset } from '../host/Asetukset.tsx';
import { PeliKuva } from '../leiri/pelikuvat.tsx';
import { useHostSounds } from '../host/sounds.ts';
import { inAudience, PlayerScreen } from '../play/PlayerScreen.tsx';
import { Ikoni } from '../leiri/osat.tsx';
import { Maisema } from '../leiri/maisema.tsx';
import { DemoController } from '../demo/DemoController.ts';
import { luePaikatPois } from '../lib/muisti.ts';
import { PaikkaNappi } from '../host/Paikat.tsx';
import type { Valinta } from '../lib/ohjelma.ts';
import { Esittely } from '../esittely/Esittely.tsx';

/**
 * Kokeile yksin: koko peli pyörii tässä selaimessa ilman huonetta. Näkyvissä ovat televisio ja yksi puhelin,
 * ja botit pelaavat muiden laitteiden puolesta. Ohjattavaa laitetta voi vaihtaa kesken pelin.
 */

/** Esimerkkitiimit: lapset ja kaksi aikuistiimiä. ?leireja=5 lisää kaksi. ?tapa=yksin pelaa ilman tiimejä. */
const ESIMERKIT: { id: string; nimi: string; taso: Level; laitteet: string[] }[] = [
  { id: 'keltainen', nimi: 'Tontut', taso: 'kids', laitteet: ['Aino+Eetu', 'Siiri+Onni'] },
  { id: 'turkoosi', nimi: 'Porot', taso: 'adults', laitteet: ['Mikko', 'Pentti+Juha'] },
  { id: 'pinkki', nimi: 'Lumihiutaleet', taso: 'adults', laitteet: ['Sanna', 'Ritva+Laura'] },
  { id: 'vihrea', nimi: 'Kuuset', taso: 'adults', laitteet: ['Ville', 'Kaisa'] },
  { id: 'sininen', nimi: 'Revontulet', taso: 'kids', laitteet: ['Lumi', 'Elias+Ella'] },
];
const haku = new URLSearchParams(location.search);
const MUKANA = ESIMERKIT.slice(0, Math.min(5, Math.max(2, Number(haku.get('leireja')) || 3)));
const JOUKKUEET: Joukkueet = Object.fromEntries(MUKANA.map((x) => [x.id, { nimi: x.nimi, taso: x.taso }]));
const LEIRIT: Team[] = MUKANA.map((x) => joukkue(x.id, JOUKKUEET));
const LAITTEET = MUKANA.flatMap((l) => l.laitteet.map((name, n) => ({ uid: `bot-${l.id}-${n + 1}`, name, team: l.id })));
const OMA_PAKETTI_AVAIN = 'halina.omaPaketti';
const ESIMERKKI = PLAN_TEMPLATES[0];
/** Millä tavalla luokan pelit kokeillaan */
const KATEGORIAN_TAPA: Record<Kategoria, Tapa> = { tiimi: 'tiimi', yksin: 'yksin', yhteistyo: 'yksin', lapset: 'tiimi' };

export function Kokeile({ onMuut }: { onMuut?: () => void }) {
  const [peli, setPeli] = useState<{ ctrl: DemoController; id: string } | null>(null);
  const [pituus, setPituus] = useState(0);
  const [omaPaketti, setOmaPaketti] = useState(() => localStorage.getItem(OMA_PAKETTI_AVAIN) === '1');
  const [aikuiset, setAikuiset] = useState(haku.has('aikuiset'));
  const [joulu, setJoulu] = useState(false);
  const [paikatPois, setPaikatPois] = useState(luePaikatPois);
  const [esittely, setEsittely] = useState<LeiriModeId | null>(null);
  const [asetukset, setAsetukset] = useState(false);
  const [luokka, setLuokka] = useState<Kategoria | 'kaikki'>('kaikki');
  const [lukematta, setLukematta] = useLukematta();
  useEffect(() => () => peli?.ctrl.dispose(), [peli]);
  useEffect(() => void sisalto().catch(() => {}), []);

  const aloita = (id: string, plan: PlanItem[], tapa: Tapa) => {
    const ctrl = new DemoController({ bots: 0, code: 'YKSIN', muistaa: false });
    ctrl.roster = Object.fromEntries(LAITTEET.map((x, i) => [x.uid, { name: x.name, team: x.team, lapsi: !aikuiset && LEIRIT.find((l) => l.id === x.team)?.level === 'kids', avatar: 'fox', score: 0, alive: true, connected: true, joinedAt: i }]));
    ctrl.joukkueet = JOUKKUEET;
    const yksin = ohjelmanTapa(plan, tapa) === 'yksin';
    void sisalto().then((pack) => ctrl.start(plan, pack, 1, { ...(yksin ? { yksin } : { teams: LEIRIT }), omaPaketti, joulu, aikuiset, paikatPois })).then(() => setPeli({ ctrl, id }));
    window.scrollTo(0, 0);
  };
  const yksi = (m: ModeId, tapa: Tapa, n = PITUUDET[m][pituus]) => aloita(m, [{ mode: m, count: n }], tapa);

  // ?peli=harakka&kierroksia=2 aloittaa heti (pelin valinnan "Kokeile yksin" -nappi)
  const alussa = useRef(false);
  useEffect(() => {
    if (alussa.current) return;
    alussa.current = true;
    const m = haku.get('peli') as ModeId | null;
    if (m && (LEIRIPELIT as string[]).includes(m)) yksi(m, haku.get('tapa') === 'yksin' ? 'yksin' : 'tiimi', Math.max(1, Math.min(12, Number(haku.get('kierroksia')) || PITUUDET[m][0])));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lopeta = () => {
    setPeli(null);
    if (haku.has('peli')) history.replaceState(null, '', location.pathname);
  };
  if (peli) return <Peli key={peli.id} ctrl={peli.ctrl} onExit={lopeta} />;

  const pelit = LEIRIPELIT.filter((m) => (luokka === 'kaikki' || KATEGORIAN_PELIT[luokka].includes(m)) && (!lukematta || LUKEMATTA.includes(m)));
  // jokainen peli on listassa kerran; pelitapa tulee valitusta luokasta tai pelin ensimmäisestä luokasta
  const tapaOf = (m: LeiriModeId) => KATEGORIAN_TAPA[luokka === 'kaikki' ? KATEGORIAT.find((k) => KATEGORIAN_PELIT[k].includes(m))! : luokka];
  const siru = (on: boolean) => `flex min-h-12 items-center gap-2 rounded-xl px-4 font-bold ${on ? 'bg-paperi text-muste' : 'bg-white/12 hover:bg-white/20'}`;
  return (
    <main className="relative isolate min-h-full">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10"><Maisema id="leiri" /></div>
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:px-8">
          {onMuut ? null : (
            <a href="/" className="varjo self-start text-sm font-bold text-white/85 underline underline-offset-4">← {t.appName}</a>
          )}
          <div className="flex items-center gap-4">
            <Logo className="h-16 w-auto md:h-20" />
            <h1 className="varjo font-display text-4xl leading-tight font-extrabold md:text-5xl">{t.kokeile.otsikko}</h1>
          </div>
          <p className="varjo max-w-2xl text-lg font-medium">{t.kokeile.ohje}</p>
          {!onMuut && <p className="max-w-2xl rounded-xl bg-black/45 px-4 py-2.5 font-semibold">{t.kokeile.porukalla} <a href="/host" className="font-extrabold text-accent underline underline-offset-4">{t.kokeile.avaaPeli}</a></p>}
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-6 md:px-8">
        <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label={t.kokeile.rajaa}>
          {(['kaikki', ...KATEGORIAT] as const).map((k) => (
            <button key={k} type="button" data-luokka={k} aria-pressed={luokka === k} onClick={() => setLuokka(k)} className={siru(luokka === k)}>
              {k === 'kaikki' ? t.kokeile.kaikki : t.kategoriat[k].nimi}
            </button>
          ))}
          <LukemattaSuodatin on={lukematta} aseta={setLukematta} />
          <AsetusNappi onClick={() => setAsetukset(true)} className="sm:ml-auto" />
        </div>
        <p className="mb-5 text-white/85">{lukematta ? t.host.lukemattaOhje : luokka === 'kaikki' ? t.kokeile.kaikkiOhje : t.kategoriat[luokka].kuvaus}</p>
        {!pelit.length && <p className="rounded-xl bg-black/25 p-4 font-semibold">{t.host.lukemattaTyhja}</p>}
        <ul className="grid gap-3.5 lg:grid-cols-2">
          {pelit.map((m) => (
            <li key={m} className="peli flex overflow-hidden rounded-2xl bg-[#1b2731]">
              <span className="relative w-24 shrink-0 sm:w-36"><span className="absolute inset-0"><PeliKuva m={m} /></span></span>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-4 sm:px-5">
                <h2 className="font-sans text-xl leading-tight font-bold">{t.modes[m].name}</h2>
                <p className="flex-1 text-[0.95rem] leading-snug text-white/80">{t.kuvaukset[m]}</p>
                {LUKEMATTA.includes(m) && <span className="text-sm font-medium text-white/65">{t.host.lukematta.toLowerCase()}</span>}
                <div className="mt-2 flex flex-wrap gap-2">
                  <button type="button" data-peli={m} aria-label={`${t.kokeile.pelaaPeli}: ${t.modes[m].name}`} onClick={() => yksi(m, tapaOf(m))} className="flex min-h-11 items-center gap-2 rounded-xl bg-paperi px-4 font-bold text-muste hover:brightness-95"><Icon.play /> {t.kokeile.pelaaPeli}</button>
                  <button type="button" data-esittely={m} aria-label={`${t.host.katsoEsittely}: ${t.modes[m].name}`} onClick={() => setEsittely(m)} className="flex min-h-11 items-center gap-2 rounded-xl bg-white/12 px-4 font-bold hover:bg-white/22"><Ikoni n="film-projector" className="h-5 w-5" /> {t.kokeile.esittely}</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <OmaIlta onStart={(v) => aloita('oma', v.plan, v.tapa)} />
        <p className="mt-8 text-white/70">
          {t.kokeile.vihje}
          {onMuut && <> <button type="button" onClick={onMuut} className="underline">{t.kokeile.muut}</button></>}
        </p>
        <p className="mt-2 text-sm text-white/55">
          Siluettikuvat: <a className="underline" href="https://game-icons.net">game-icons.net</a> (Lorc, Delapouite ja muut), CC BY 3.0.
        </p>
      </div>
      {esittely && <Esittely mode={esittely} sulje={() => setEsittely(null)} />}
      {asetukset && (
        <AsetusIkkuna sulje={() => setAsetukset(false)}>
          <LaitteenAsetukset />
          <AsetusOsa otsikko={t.kokeile.pituus}>
            <div className="flex gap-2" role="group" aria-label={t.kokeile.pituus}>
              {t.host.lengths.map((l, k) => <button key={l} type="button" aria-pressed={pituus === k} onClick={() => setPituus(k)} className={`${siru(pituus === k)} flex-1 justify-center`}>{l}</button>)}
            </div>
          </AsetusOsa>
          <AsetusOsa otsikko={t.asetukset.tehtavat}>
            <AsetusRivi tila={omaPaketti} muuta={setOmaPaketti} teksti={t.host.omaPaketti} ohje={t.host.omaPakettiInfo} />
            <AsetusRivi tila={aikuiset} muuta={setAikuiset} teksti={t.kokeile.aikuiset} />
            <AsetusRivi tila={joulu} muuta={setJoulu} teksti={t.host.christmas} ohje={t.host.christmasInfo} />
            <PaikkaNappi pois={paikatPois} aseta={setPaikatPois} />
          </AsetusOsa>
        </AsetusIkkuna>
      )}
    </main>
  );
}

/** Kokoelman rakentaja: sama kuin oikean pelin aulassa. */
function OmaIlta({ onStart }: { onStart: (v: Valinta) => void }) {
  const [valinta, setValinta] = useState<Valinta>(() => ({ plan: ESIMERKKI.plan.map((x) => ({ ...x })), tapa: ESIMERKKI.tapa, kategoria: 'kokoelma' }));
  return (
    <section className="lasi mt-8 flex flex-col gap-4 p-5 md:p-6" aria-label={t.kokeile.oma}>
      <div>
        <h2 className="font-display text-2xl font-extrabold">{t.kokeile.oma}</h2>
        <p className="text-white/80">{t.kokeile.omaOhje}</p>
      </div>
      <Kokoelma vainKokoelmat valinta={valinta} aseta={setValinta} />
      <div><Button disabled={!valinta.plan.length} onClick={() => onStart(valinta)}>{t.kokeile.pelaa}</Button></div>
    </section>
  );
}

/** Televisio oikeassa koossa (1280 × 720) ja kutistettuna käytettävissä olevaan tilaan. */
function Televisio({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.5);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => e.contentRect.width > 0 && setK(e.contentRect.width / 1280));
    ro.observe(box.current!);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="rounded-2xl bg-[#05090a] p-2 shadow-2xl md:p-3">
      <div ref={box} className="relative overflow-hidden rounded-lg" style={{ height: 720 * k }}>
        <div
          data-testid="tv"
          className="absolute top-0 left-0 flex h-[720px] w-[1280px] origin-top-left flex-col overflow-hidden bg-ink [&_main]:!pt-4 [&_main]:!pb-4 [&_main[data-taysi]]:!pt-1.5 [&_main[data-taysi]]:!pb-1.5"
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
  // kapealla näytöllä televisio ja puhelin ovat omilla välilehdillään
  const [nakyma, setNakyma] = useState<'tv' | 'puhelin'>('tv');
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
  const valilehti = 'relative flex-1 rounded-xl px-3 py-2.5 font-bold';

  return (
    <div className="mx-auto flex min-h-full max-w-[110rem] flex-col gap-3 px-2 py-3 md:px-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="ghost" onClick={onExit}>← {t.kokeile.kaikki}</Button>
        <label className="ml-auto flex min-h-11 items-center gap-2 font-semibold">
          <input type="checkbox" className="h-5 w-5" checked={botit} onChange={(e) => setBotit(e.target.checked)} />
          {t.kokeile.botit}
        </label>
      </div>
      <div role="tablist" aria-label={t.kokeile.nakyma} className="flex gap-1 rounded-xl bg-white/6 p-1 lg:hidden">
        {(['tv', 'puhelin'] as const).map((x) => (
          <button key={x} type="button" role="tab" aria-selected={nakyma === x} onClick={() => setNakyma(x)} className={`${valilehti} ${nakyma === x ? 'bg-paperi text-muste' : 'text-white/80'}`}>
            {x === 'tv' ? t.kokeile.tv : t.kokeile.puhelin}
            {x === 'puhelin' && nakyma === 'tv' && puuttuu(uid) && <span className="absolute -top-1.5 right-2 rounded-full bg-accent px-2 text-xs text-muste">{t.kokeile.vastaa}</span>}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <section aria-label={t.kokeile.tv} className={`min-w-0 ${nakyma === 'tv' ? '' : 'hidden'} lg:block`}>
          <Televisio><Stage ctrl={ctrl} /></Televisio>
          <Controls ctrl={ctrl} navClass="mt-2 flex-wrap rounded-xl border" />
        </section>
        <section aria-label={t.kokeile.puhelin} className={`min-w-0 ${nakyma === 'puhelin' ? '' : 'hidden'} lg:block`}>
          <div className="mb-2 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${LEIRIT.length}, minmax(0, 1fr))` }} role="tablist" aria-label={t.kokeile.laite}>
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
                    {vuorossa(x.uid) && (puuttuu(x.uid) ? <span title={t.kokeile.vuorossa} className="h-2.5 w-2.5 rounded-full bg-accent2" /> : <Icon.check />)}
                  </button>
                ))}
              </div>
            ))}
          </div>
          <div className="mx-auto h-[min(700px,80dvh)] w-full max-w-[400px] [transform:translateZ(0)] overflow-hidden rounded-[2rem] border-8 border-[#05090a] bg-ink shadow-2xl">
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
              <Button variant="ghost" onClick={() => setUid(seuraava.uid)}>{t.kokeile.siirry(seuraava.name)}</Button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
