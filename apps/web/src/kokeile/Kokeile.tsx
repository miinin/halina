import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { DEFAULT_COUNTS, KATEGORIAN_PELIT, KATEGORIAT, kestoArvio, KOODIKUVAT, LEIRIPELIT, LUKEMATTA, onValikossa, PEITE_KORTTEJA, ohjelmanTapa, pelaajiaVahintaan, PLAN_TEMPLATES, rajaaKierrokset, type Kategoria, type LeiriModeId, type Level, type ModeId, type PlanItem, type Tapa, type Team } from '@halina/engine';
import { sisalto } from '../lib/sisalto.ts';
import { joukkue, type Joukkueet } from '../lib/joukkueet.ts';
import { t } from '../i18n/fi.ts';
import { parsePhase } from '../lib/shared.ts';
import { Button } from '../components/ui.tsx';
import { Icon } from '../components/icons.tsx';
import { Logo } from '../components/Logo.tsx';
import { Stage } from '../host/Stage.tsx';
import { Controls } from '../host/Controls.tsx';
import { Kokoelma } from '../host/Kokoelma.tsx';
import { Haku, Koodiperhe, Luokat, Pikatiedot, useSuodatin, VALIKOT } from '../host/Suodattimet.tsx';
import { perheittain, suodata } from '../lib/suodatin.ts';
import { AsetusIkkuna, AsetusNappi, AsetusOsa, AsetusRivi, LaitteenAsetukset } from '../host/Asetukset.tsx';
import { PeliLogo, PeliTausta } from '../leiri/pelikuvat.tsx';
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
  { id: 'pinkki', nimi: 'Lumihiutaleet', taso: 'adults', laitteet: ['Susanna', 'Ritva+Laura'] },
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
/** Kokeillessa riittää puolet tavallisista kierroksista. */
const kokeiluun = (m: ModeId) => Math.ceil(DEFAULT_COUNTS[m] / 2);

/** Millä tavalla luokan pelit kokeillaan */
const KATEGORIAN_TAPA: Record<Kategoria, Tapa> = { tiimi: 'tiimi', yksin: 'yksin', yhteistyo: 'yksin', lapset: 'tiimi' };

export function Kokeile({ onMuut }: { onMuut?: () => void }) {
  const [peli, setPeli] = useState<{ ctrl: DemoController; id: string } | null>(null);
  const [omaPaketti, setOmaPaketti] = useState(() => localStorage.getItem(OMA_PAKETTI_AVAIN) === '1');
  const [aikuiset, setAikuiset] = useState(haku.has('aikuiset'));
  const [joulu, setJoulu] = useState(false);
  const [paikatPois, setPaikatPois] = useState(luePaikatPois);
  const [esittely, setEsittely] = useState<LeiriModeId | null>(null);
  const [asetukset, setAsetukset] = useState(false);
  const [luokka, setLuokka] = useState<Kategoria | 'kaikki'>('kaikki');
  const [rajaus, setRajaus] = useSuodatin();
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
  const yksi = (m: ModeId, tapa: Tapa, n = kokeiluun(m)) => aloita(m, [{ mode: m, count: n }], tapa);

  // ?peli=harakka&kierroksia=2 aloittaa heti (pelin valinnan "Kokeile yksin" -nappi)
  const alussa = useRef(false);
  useEffect(() => {
    if (alussa.current) return;
    alussa.current = true;
    const m = haku.get('peli') as ModeId | null;
    if (m && (LEIRIPELIT as string[]).includes(m)) yksi(m, haku.get('tapa') === 'yksin' ? 'yksin' : 'tiimi', rajaaKierrokset(Number(haku.get('kierroksia')) || kokeiluun(m)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lopeta = () => {
    setPeli(null);
    if (haku.has('peli')) history.replaceState(null, '', location.pathname);
  };
  if (peli) return <Peli key={peli.id} ctrl={peli.ctrl} onExit={lopeta} />;

  // Kokeile-sivulla näkyy myös peli, jonka kuvia vielä tehdään; selaindemossa kuvia ei ole lainkaan
  const pelit = suodata(luokka, rajaus, 'tiimi', !onMuut);
  // jokainen peli on listassa kerran; pelitapa tulee valitusta luokasta tai pelin ensimmäisestä luokasta
  const tapaOf = (m: LeiriModeId) => KATEGORIAN_TAPA[luokka === 'kaikki' ? KATEGORIAT.find((k) => KATEGORIAN_PELIT[k].includes(m))! : luokka];
  const kortti = (m: LeiriModeId) => (
    <li key={m} className="pelikortti flex min-h-48 overflow-hidden rounded-2xl bg-[#1b2731] shadow-xl">
      <span className="relative w-24 shrink-0 sm:w-44"><span className="absolute inset-0"><PeliLogo m={m} /></span></span>
      <div className="relative isolate flex min-w-0 flex-1 flex-col gap-1.5 overflow-hidden p-4 sm:px-5">
        <PeliTausta m={m} />
        <h2 className="font-sans text-xl leading-tight font-bold">{t.modes[m].name}</h2>
        <p className="flex-1 text-[0.95rem] leading-snug text-white/80">{t.kuvaukset[m]}{!onValikossa(m) && <b className="block text-accent">{t.kokeile.kuviaPuuttuu(KOODIKUVAT.length, PEITE_KORTTEJA)}</b>}</p>
        <Pikatiedot tarvitaan={pelaajiaVahintaan(m, tapaOf(m))} kesto={kestoArvio([{ mode: m, count: DEFAULT_COUNTS[m] }])} lukematta={LUKEMATTA.includes(m)} />
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" data-peli={m} aria-label={`${t.kokeile.pelaaPeli}: ${t.modes[m].name}`} onClick={() => yksi(m, tapaOf(m))} className="flex min-h-11 items-center gap-2 rounded-xl bg-paperi px-4 font-bold text-muste hover:brightness-95"><Icon.play /> {t.kokeile.pelaaPeli}</button>
          <button type="button" data-esittely={m} aria-label={`${t.host.katsoEsittely}: ${t.modes[m].name}`} onClick={() => setEsittely(m)} className="flex min-h-11 items-center gap-2 rounded-xl bg-white/12 px-4 font-bold hover:bg-white/22"><Ikoni n="film-projector" className="h-5 w-5" /> {t.kokeile.esittely}</button>
        </div>
      </div>
    </li>
  );
  return (
    <main className="relative isolate min-h-full">
      {/* maisema on koko sivun takana ja pysyy paikallaan, kun pelejä selataan */}
      <div className="fixed inset-0 -z-10"><Maisema id="leiri" takana himmea={0.08} /></div>
      <section>
        <div className="mx-auto flex max-w-[110rem] flex-col gap-4 px-4 pt-8 pb-4 md:px-8 md:pt-12">
          {onMuut ? null : (
            <a href="/" className="varjo self-start text-sm font-bold text-white/85 underline underline-offset-4">← {t.appName}</a>
          )}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Logo className="h-12 w-auto md:h-20" />
            <h1 className="varjo font-display text-2xl leading-tight font-extrabold md:text-5xl">{t.kokeile.otsikko}</h1>
            <span className="ml-auto rounded-xl bg-black/35"><AsetusNappi onClick={() => setAsetukset(true)} /></span>
          </div>
          <p className="varjo max-w-2xl text-lg font-medium">{t.kokeile.ohje}</p>
          {!onMuut && <p className="max-w-2xl rounded-xl bg-black/45 px-4 py-2.5 font-semibold">{t.kokeile.porukalla} <a href="/host" className="font-extrabold text-accent underline underline-offset-4">{t.kokeile.avaaPeli}</a></p>}
        </div>
      </section>
      <div className="mx-auto max-w-[110rem] px-4 py-6 md:px-8">
        <div className="lasi @container mb-5 flex flex-col gap-3 p-3 md:p-5">
          <Luokat valikot={VALIKOT.filter((x) => x !== 'kokoelma')} sivu={luokka} aseta={(x) => setLuokka(x as Kategoria | 'kaikki')} maara={(x) => suodata(x as Kategoria | 'kaikki', rajaus, 'tiimi', !onMuut).length} />
          <Haku s={rajaus} aseta={setRajaus} osumia={pelit.length} />
          <p className="text-white/85">{luokka === 'kaikki' ? t.kokeile.kaikkiOhje : t.kategoriat[luokka].kuvaus}</p>
        </div>
        <ul className="grid gap-4 lg:grid-cols-2 min-[100rem]:grid-cols-3">
          {perheittain(pelit).map((r) => (r.length > 1 ? <Koodiperhe key="koodi" pelit={r} leveys="lg:col-span-2" ruudukko="xl:grid-cols-3">{r.map(kortti)}</Koodiperhe> : kortti(r[0])))}
        </ul>
        <OmaIlta onStart={(v) => aloita('oma', v.plan, v.tapa)} />
        <p className="varjo mt-8 text-white/85">
          {t.kokeile.vihje}
          {onMuut && <> <button type="button" onClick={onMuut} className="underline">{t.kokeile.muut}</button></>}
        </p>
        <p className="varjo mt-2 text-sm text-white/75">
          Siluettikuvat: <a className="underline" href="https://game-icons.net">game-icons.net</a> (Lorc, Delapouite ja muut), CC BY 3.0.
        </p>
      </div>
      {esittely && <Esittely mode={esittely} sulje={() => setEsittely(null)} />}
      {asetukset && (
        <AsetusIkkuna sulje={() => setAsetukset(false)}>
          <LaitteenAsetukset />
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

/** Elementin sisätilan koko pikseleinä. */
function useTila() {
  const ref = useRef<HTMLDivElement>(null);
  const [tila, setTila] = useState<{ w: number; h: number } | null>(null);
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => e.contentRect.width > 0 && setTila({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(ref.current!);
    return () => ro.disconnect();
  }, []);
  return [ref, tila] as const;
}

/** Televisio oikeassa koossa (1280 × 720) ja kutistettuna käytettävissä olevaan tilaan. */
function Televisio({ children }: { children: ReactNode }) {
  const [box, tila] = useTila();
  const reuna = tila && tila.w < 700 ? 8 : 12;
  const k = tila ? Math.max(0.1, Math.min((tila.w - 2 * reuna) / 1280, (tila.h - 2 * reuna) / 720)) : 0.5;
  return (
    // kapealla näytöllä korkeus tulee leveydestä, leveällä televisio sovitetaan ohjainten yläpuolelle
    <div ref={box} className="grid aspect-[1280/736] w-full place-items-start justify-center lg:aspect-auto lg:min-h-0 lg:flex-1">
    <div className="rounded-2xl bg-[#05090a] shadow-2xl" style={{ padding: reuna }}>
      <div className="relative overflow-hidden rounded-lg" style={{ width: 1280 * k, height: 720 * k }}>
        <div
          data-testid="tv"
          className="absolute top-0 left-0 flex h-[720px] w-[1280px] origin-top-left flex-col overflow-hidden bg-ink [&_main]:!pt-4 [&_main]:!pb-4 [&_main[data-taysi]]:!pt-1.5 [&_main[data-taysi]]:!pb-1.5"
          style={{ transform: `scale(${k})`, ['--tvh' as string]: '7.2px' }}
        >
          {children}
        </div>
      </div>
    </div>
    </div>
  );
}

/** ?ruutu=360x600 näyttää puhelimen juuri tämän kokoisena (mittaukset ja testit). */
const RUUTU = /^(\d{3})x(\d{3,4})$/.exec(haku.get('ruutu') ?? '')?.slice(1).map(Number);

/** Puhelin oikeassa koossa. Jos ikkuna on matala, koko laite pienenee, joten sivua ei tarvitse vierittää. */
function Puhelin({ children }: { children: ReactNode }) {
  const [box, tila] = useTila();
  const [w, h] = RUUTU ?? [Math.min(384, Math.max(340, (tila?.w ?? 400) - 16)), Math.min(780, Math.max(tila && tila.w < 500 && innerWidth < 1024 ? 540 : 660, (tila?.h ?? 700) - 16))];
  const k = tila ? Math.min(1, tila.w / (w + 16), tila.h / (h + 16)) : 1;
  return (
    <div ref={box} className="grid min-h-0 flex-1 justify-center overflow-hidden">
      <div style={{ width: (w + 16) * k, height: (h + 16) * k }}>
        <div className={`origin-top-left overflow-hidden rounded-[2rem] border-8 border-[#05090a] bg-ink ${h <= 720 ? 'matala-ruutu' : ''}`} style={{ width: w + 16, height: h + 16, transform: `scale(${k})`, ['--ruutu' as string]: `${h}px` }}>
          <div className="h-full" data-testid="puhelin">{children}</div>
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
    // koko näkymä mahtuu ikkunaan: televisio ja puhelin pienenevät tilan mukaan
    <div className="relative isolate mx-auto flex h-dvh max-w-[110rem] flex-col gap-3 overflow-hidden px-2 py-3 md:px-4">
      <div className="fixed inset-0 -z-10"><Maisema id="leiri" takana himmea={0.5} /></div>
      <div className="flex items-center gap-3 max-lg:gap-2">
        <Button variant="ghost" onClick={onExit} className="shrink-0 max-lg:!px-3">← {t.kokeile.kaikki}</Button>
        <div className="hidden flex-1 flex-wrap justify-center gap-1.5 lg:flex" role="tablist" aria-label={t.kokeile.laite}>
          {LAITTEET.map((x) => {
            const vari = LEIRIT.find((l) => l.id === x.team)!.color;
            const kutsuu = x.uid === seuraava?.uid;
            return (
              <button
                key={x.uid}
                type="button"
                role="tab"
                aria-selected={x.uid === uid}
                title={kutsuu ? t.kokeile.siirry(x.name) : undefined}
                onClick={() => setUid(x.uid)}
                className={`flex min-h-11 items-center gap-2 rounded-lg border-2 px-3 text-sm font-bold ${x.uid === uid ? 'text-ink' : 'bg-ink2'}`}
                style={x.uid === uid ? { background: vari, borderColor: vari } : { borderColor: kutsuu ? vari : `${vari}66` }}
              >
                {x.name}
                {vuorossa(x.uid) && (kutsuu ? <span className="rounded-full bg-accent px-2 text-xs text-muste">{t.kokeile.vastaa}</span> : puuttuu(x.uid) ? <span title={t.kokeile.vuorossa} className="h-2.5 w-2.5 rounded-full bg-accent2" /> : <Icon.check />)}
              </button>
            );
          })}
        </div>
        <label className="ml-auto flex min-h-11 items-center gap-2 font-semibold max-lg:text-sm max-lg:leading-tight">
          <input type="checkbox" className="h-5 w-5 shrink-0" checked={botit} onChange={(e) => setBotit(e.target.checked)} />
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
      <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_400px]">
        <section aria-label={t.kokeile.tv} className={`min-h-0 min-w-0 flex-col ${nakyma === 'tv' ? 'flex' : 'hidden'} max-lg:overflow-y-auto lg:flex`}>
          <Televisio><Stage ctrl={ctrl} /></Televisio>
          <Controls ctrl={ctrl} navClass="mt-2 shrink-0 flex-wrap rounded-xl border" />
        </section>
        <section aria-label={t.kokeile.puhelin} className={`min-h-0 min-w-0 flex-col gap-2 ${nakyma === 'puhelin' ? 'flex' : 'hidden'} lg:flex`}>
          <div className="flex gap-2 lg:hidden">
            <select aria-label={t.kokeile.laite} value={uid} onChange={(e) => setUid(e.target.value)} className="min-h-11 min-w-0 flex-1 rounded-xl bg-ink2 px-3 font-bold">
              {LAITTEET.map((x) => <option key={x.uid} value={x.uid}>{x.name}{puuttuu(x.uid) ? ` (${t.kokeile.vuorossa.toLowerCase()})` : ''}</option>)}
            </select>
            {seuraava && <Button variant="ghost" aria-label={t.kokeile.siirry(seuraava.name)} onClick={() => setUid(seuraava.uid)}>→ {seuraava.name}</Button>}
          </div>
          <Puhelin>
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
          </Puhelin>
        </section>
      </div>
    </div>
  );
}
