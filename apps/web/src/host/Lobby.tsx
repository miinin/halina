import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import QRCode from 'qrcode';
import { isSuspicious, korjaaOhjelma, onLeiripeli, type Level, type PlanItem, type QuestionPack } from '@halina/engine';
import { BUILTIN_PACKS, leiriPerus, parsePack } from '@halina/content';
import { LAN_ORIGIN } from '../lib/firebase.ts';
import { t } from '../i18n/fi.ts';
import { Avatar, Button } from '../components/ui.tsx';
import { Maisema } from '../leiri/maisema.tsx';
import { lueNahdyt, unohdaNahdyt } from '../lib/muisti.ts';
import { Icon } from '../components/icons.tsx';
import type { HostLike } from './controller.ts';
import { Kokoelma } from './Kokoelma.tsx';
import { setOhjeet, setPuhe, useOhjeet, usePuhe } from '../lib/speech.ts';
import { Ikoni, Teltta } from '../leiri/osat.tsx';
import { useKokoNaytto, vaihdaKokoNaytto } from '../lib/mukavuus.ts';
import { joukkue, kaikkiLeirit, onVari, pelaavat, tasotta, VARIT } from '../lib/joukkueet.ts';

const MIN_TO_START = 2;
const OMA_PAKETTI_AVAIN = 'halina.omaPaketti';
/** Aulaan palatessa valinta on tallessa: saman pelin voi aloittaa heti uudelleen. */
let muistettu: { plan: PlanItem[]; joulu: boolean } = { plan: [], joulu: false };

/** Vetäjän lähettämä ohjelma: vain tunnetut pelit ja järkevät määrät. */
function luePlan(arvo: string | undefined): PlanItem[] | null {
  try {
    const v = JSON.parse(arvo ?? '') as unknown;
    if (!Array.isArray(v) || v.length > 24) return null;
    const p = korjaaOhjelma(v.filter((x) => typeof x?.mode === 'string' && Number.isInteger(x?.count)) as PlanItem[]);
    return p.map((x) => ({ mode: x.mode, count: Math.max(1, Math.min(12, x.count)), ...(x.options ? { options: x.options } : {}) }));
  } catch {
    return null;
  }
}

export function joinUrl(code: string) {
  return `${LAN_ORIGIN || location.origin}/play?code=${code}`;
}

export function Lobby({
  ctrl,
  joinPanel,
  extraSettings,
  showSpeed = import.meta.env.DEV,
}: {
  ctrl: HostLike;
  /** korvaa QR-koodin ja osoitteen (esim. selaindemossa) */
  joinPanel?: ReactNode;
  extraSettings?: ReactNode;
  showSpeed?: boolean;
}) {
  const [plan, setPlanTila] = useState<PlanItem[]>(() => muistettu.plan);
  const setPlan = (p: PlanItem[]) => {
    muistettu = { ...muistettu, plan: p };
    setPlanTila(p);
  };
  const [packs, setPacks] = useState<QuestionPack[]>(BUILTIN_PACKS);
  const [packId, setPackId] = useState(BUILTIN_PACKS[0].id);
  const [importMsg, setImportMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [speed, setSpeed] = useState(() => Number(new URLSearchParams(location.search).get('speed')) || 1);
  const [joulu, setJouluTila] = useState(muistettu.joulu);
  const setJoulu = (j: boolean) => {
    muistettu = { ...muistettu, joulu: j };
    setJouluTila(j);
  };
  // Oma paketti muistetaan tällä laitteella
  const [omaPaketti, setOmaPakettiTila] = useState(() => localStorage.getItem(OMA_PAKETTI_AVAIN) === '1');
  const setOmaPaketti = (m: boolean) => {
    localStorage.setItem(OMA_PAKETTI_AVAIN, m ? '1' : '0');
    setOmaPakettiTila(m);
  };
  const puhe = usePuhe();
  const ohjeet = useOhjeet();
  const koko = useKokoNaytto();
  const [nahdyt, setNahdyt] = useState(() => lueNahdyt().length);
  const [qr, setQr] = useState('');
  const url = joinUrl(ctrl.code);
  const players = Object.entries(ctrl.roster).sort((a, b) => (a[1].joinedAt ?? 0) - (b[1].joinedAt ?? 0));
  const n = players.length;
  const leiri = plan.some((p) => onLeiripeli(p.mode));
  const visa = plan.some((p) => !onLeiripeli(p.mode));
  const pelaajat = players.map(([, p]) => p);
  const leirit = pelaavat(ctrl.joukkueet, pelaajat);
  const puuttuu = tasotta(ctrl.joukkueet, pelaajat);
  const voiko = n >= MIN_TO_START && plan.length > 0 && (!leiri || (leirit.length > 1 && puuttuu.length === 0));
  const nappi =
    n < MIN_TO_START ? t.host.needPlayers(MIN_TO_START)
    : !plan.length ? t.host.valitsePeli
    : leiri && leirit.length < 2 ? t.host.needTeams
    : leiri && puuttuu.length ? t.host.valitseTaso(puuttuu.map((x) => x.name).join(', '))
    : t.host.start;
  const pack = packs.find((p) => p.id === packId) ?? packs[0];
  const aloita = () => void ctrl.start(plan, { ...pack, leiri: pack.leiri ?? leiriPerus }, speed, { joulu, omaPaketti, ...(leiri ? { teams: leirit } : {}) });
  // pelaajat leireittäin: ensin värien järjestyksessä, sitten leirittömät
  const ryhmat = [
    ...VARIT.map((v) => ({ id: v.id as string | null, jasenet: players.filter(([, p]) => p.team === v.id) })).filter((r) => r.jasenet.length),
    { id: null, jasenet: players.filter(([, p]) => !onVari(p.team)) },
  ].filter((r) => r.jasenet.length);
  const vetaja = ctrl.vetaja ? ctrl.roster[ctrl.vetaja] : undefined;

  // vetäjä näkee aulan asetukset puhelimessaan ja muuttaa niitä komennoilla
  useEffect(() => {
    ctrl.julkaiseAula?.({ plan: JSON.stringify(plan), joulu, omaPaketti, valmis: voiko && plan.length > 0, nappi });
  }, [ctrl, plan, joulu, omaPaketti, voiko, nappi, puhe]);
  const tuoreet = useRef({ voiko, plan, aloita, setOmaPaketti });
  tuoreet.current = { voiko, plan, aloita, setOmaPaketti };
  useEffect(
    () =>
      ctrl.kuuntele?.((k) => {
        if (k.tyyppi === 'plan') {
          const p = luePlan(k.arvo);
          if (p) setPlan(p);
        } else if (k.tyyppi === 'joulu') setJoulu(k.arvo === '1');
        else if (k.tyyppi === 'omaPaketti') tuoreet.current.setOmaPaketti(k.arvo === '1');
        else if (k.tyyppi === 'aloita' && tuoreet.current.voiko && tuoreet.current.plan.length) tuoreet.current.aloita();
      }),
    [ctrl],
  );

  useEffect(() => {
    if (joinPanel) return;
    void QRCode.toString(url, { type: 'svg', margin: 1, color: { dark: '#12222e', light: '#ffffff' } }).then(setQr);
  }, [url, joinPanel]);

  const importFile = async (file: File) => {
    try {
      const r = parsePack(JSON.parse(await file.text()));
      if (!r.ok) return setImportMsg({ ok: false, text: `${t.host.importFail} ${r.errors.join('; ')}` });
      const total = r.pack.classic.length + r.pack.estimate.length + r.pack.bluff.length;
      setPacks((ps) => [...ps.filter((p) => p.id !== r.pack.id), r.pack]);
      setPackId(r.pack.id);
      setImportMsg({ ok: true, text: t.host.importOk(r.pack.name, total) });
    } catch (e) {
      setImportMsg({ ok: false, text: `${t.host.importFail} ${String(e)}` });
    }
  };

  return (
    <div className="relative isolate grid min-h-full gap-6 p-6 lg:grid-cols-[minmax(0,32rem)_minmax(0,1fr)] lg:p-10">
      <div className="fixed inset-0 -z-10"><Maisema id="leiri" himmea={0.25} /></div>
      <section className="flex flex-col gap-6">
        {joinPanel ?? (
        <div className="flex flex-wrap items-center gap-6 lasi p-6">
          <div className="w-40 shrink-0 overflow-hidden rounded-2xl bg-white p-2" dangerouslySetInnerHTML={{ __html: qr }} aria-label={url} />
          <div className="min-w-0">
            <div className="text-lg text-white/70">
              {t.host.joinAt} <span className="font-bold break-all text-white">{url.replace(/^https?:\/\//, '').replace(/\?.*$/, '')}</span> {t.host.withCode}
            </div>
            <div className="font-display text-[4.5rem] leading-none font-extrabold tracking-[0.1em] text-accent" data-testid="room-code">
              {ctrl.code}
            </div>
          </div>
        </div>
        )}

        <div className="flex-1 lasi p-6">
          <h2 className="mb-4 text-2xl font-black">{t.host.players(n)}</h2>
          {n === 0 && <p className="text-xl text-white/60">{t.host.noPlayers}</p>}
          <div className="flex flex-col gap-3">
            {ryhmat.map((r) => {
              const l = r.id ? joukkue(r.id, ctrl.joukkueet) : null;
              const taso = r.id ? ctrl.joukkueet[r.id]?.taso : undefined;
              return (
                <div key={r.id ?? '-'} className="rounded-2xl bg-white/6 p-3" style={l ? { boxShadow: `inset 6px 0 0 ${l.color}` } : undefined}>
                  <div className="mb-2 flex flex-wrap items-center gap-2 pl-2">
                    {l ? (
                      <>
                        <Teltta color={l.color} size={30} />
                        <span className="text-xl font-extrabold" style={{ color: l.color }}>{l.name}</span>
                        {isSuspicious(l.name) && <span title={t.host.flaggedName} className="text-accent2"><Icon.warn /></span>}
                        <span className={`ml-auto flex gap-1 rounded-xl p-1 ${taso ? '' : 'ring-2 ring-accent2'}`}>
                          {(['kids', 'adults'] as Level[]).map((x) => (
                            <button key={x} type="button" aria-pressed={taso === x} onClick={() => void ctrl.asetaJoukkue(l.id, { taso: x })} className={`rounded-lg px-3 py-1 text-sm font-bold ${taso === x ? 'bg-paperi text-muste' : 'bg-white/10 hover:bg-white/20'}`}>
                              {x === 'kids' ? t.host.lapset : t.host.aikuiset}
                            </button>
                          ))}
                        </span>
                      </>
                    ) : (
                      <span className="font-bold text-white/70">{t.host.ilmanLeiria}</span>
                    )}
                  </div>
          <div className="flex flex-wrap gap-2">
            <AnimatePresence>
              {r.jasenet.map(([uid, p]) => (
                <motion.div
                  key={uid}
                  layout
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className={`group flex items-center gap-2 rounded-2xl bg-white/10 py-1.5 pr-2 pl-2 ${p.connected === false ? 'opacity-40' : ''}`}
                >
                  <Avatar id={p.avatar} name={p.name} size="sm" />
                  <span className="text-lg font-bold">{p.name}</span>
                  <select
                    value={onVari(p.team) ? p.team : ''}
                    onChange={(e) => void ctrl.setTeam(uid, e.target.value)}
                    aria-label={`${t.host.team}: ${p.name}`}
                    className="max-w-32 rounded-lg px-1.5 py-1 text-sm font-bold text-ink"
                    style={{ background: VARIT.find((x) => x.id === p.team)?.color ?? '#9fb3b6' }}
                  >
                    <option value="" disabled>{t.host.team}…</option>
                    {kaikkiLeirit(ctrl.joukkueet).map((x) => (
                      <option key={x.id} value={x.id}>{x.name}</option>
                    ))}
                  </select>
                  {isSuspicious(p.name) && <span title={t.host.flaggedName} className="text-accent2"><Icon.warn /></span>}
                  {ctrl.asetaVetaja && (uid === ctrl.vetaja ? (
                    <span title={t.host.vetaja} aria-label={t.host.vetaja} className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-ink"><Ikoni n="crown" className="h-6 w-6" /></span>
                  ) : (
                    <button type="button" onClick={() => void ctrl.asetaVetaja!(uid)} aria-label={t.host.teeVetajaksi(p.name)} title={t.host.teeVetajaksi(p.name)} className="grid h-8 w-8 place-items-center rounded-lg text-white/30 hover:bg-white/15 hover:text-white">
                      <Ikoni n="crown" className="h-5 w-5" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => void ctrl.kick(uid)}
                    className="ml-1 rounded-lg px-2 py-1 text-sm text-white/50 hover:bg-bad hover:text-white"
                    aria-label={`${t.host.kick} ${p.name}`}
                  >
                    <Icon.close />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
                </div>
              );
            })}
          </div>
          {ryhmat.some((r) => r.id) && <p className="mt-3 text-white/75">{t.host.tasoOhje}</p>}
          {ctrl.asetaVetaja && <p className="mt-2 text-white/75">{vetaja ? t.host.vetajaOn(vetaja.name) : t.host.vetajaEi}</p>}
        </div>
      </section>

      <section className="flex flex-col gap-5 lasi p-6">
        <h2 className="text-2xl font-black">{t.host.plan}</h2>
        <Kokoelma plan={plan} setPlan={setPlan} pelaajia={n} leirit={leirit} />

        {/* vain visapeleillä ilman leirejä on kysymyspaketti; valinta näkyy, kun paketteja on useampi */}
        {visa && (
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold">{t.host.pack}:</span>
            {packs.length > 1 ? (
              <select id="pack" aria-label={t.host.pack} value={packId} onChange={(e) => setPackId(e.target.value)} className="rounded-lg bg-ink2 px-3 py-2">
                {packs.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.classic.length + p.estimate.length + p.bluff.length})
                  </option>
                ))}
              </select>
            ) : (
              <span>{pack.name}</span>
            )}
            <label className="cursor-pointer rounded-lg bg-white/10 px-3 py-2 text-sm font-bold hover:bg-white/20">
              {t.host.importJson}
              <input
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && void importFile(e.target.files[0])}
              />
            </label>
            <span className="basis-full text-sm text-white/70">{t.host.packInfo}</span>
          </div>
        )}
        {importMsg && <p className={`text-sm ${importMsg.ok ? 'text-good' : 'text-bad'}`}>{importMsg.text}</p>}

        <label className="flex items-center gap-2 font-bold">
          <input type="checkbox" checked={omaPaketti} onChange={(e) => setOmaPaketti(e.target.checked)} className="h-5 w-5" data-testid="omaPaketti" />
          <span>{t.host.omaPaketti}<span className="block text-sm font-normal text-white/70">{t.host.omaPakettiInfo}</span></span>
        </label>
        {leiri && (
          <label className="flex items-center gap-2 font-bold">
            <input type="checkbox" checked={joulu} onChange={(e) => setJoulu(e.target.checked)} className="h-5 w-5" />
            {t.host.christmas}
          </label>
        )}
        {leiri && (
          <label className="flex items-center gap-2 font-bold">
            <input type="checkbox" checked={puhe} onChange={(e) => setPuhe(e.target.checked)} className="h-5 w-5" />
            {t.host.puhe(puhe)}
          </label>
        )}
        {leiri && puhe && (
          <label className="-mt-3 flex items-center gap-2 pl-7 font-bold">
            <input type="checkbox" checked={ohjeet} onChange={(e) => setOhjeet(e.target.checked)} className="h-5 w-5" />
            <span>{t.host.ohjeetAaneen}<span className="block text-sm font-normal text-white/70">{t.host.ohjeetItse}</span></span>
          </label>
        )}
        {document.fullscreenEnabled && !koko && (
          <Button variant="ghost" onClick={vaihdaKokoNaytto} className="self-start">
            <Icon.fullscreen /> {t.host.fullscreen} (F)
          </Button>
        )}
        {leiri && nahdyt > 0 && (
          <p className="text-sm text-white/75">
            {t.host.seen(nahdyt)}{' '}
            <button type="button" className="underline" onClick={() => { unohdaNahdyt(); setNahdyt(0); }}>{t.host.forgetSeen}</button>
          </p>
        )}
        {extraSettings}
        {showSpeed && (
          <label className="flex items-center gap-2 text-sm text-white/60">
            {t.host.speed}
            <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="rounded bg-ink2 px-2 py-1" data-testid="speed">
              {[1, 0.5, 0.25, 0.1].map((s) => (
                <option key={s} value={s}>
                  ×{1 / s}
                </option>
              ))}
            </select>
          </label>
        )}

        {/* aloitusnappi pysyy näkyvissä, vaikka pelilista olisi pitkä */}
        <div className="sticky bottom-4 z-10 mt-auto rounded-2xl bg-ink2 shadow-[0_-12px_30px_rgba(0,0,0,.35)]">
          <Button
            className="w-full text-2xl"
            disabled={!voiko || plan.length === 0}
            onClick={aloita}
          >
            {nappi}
          </Button>
        </div>
      </section>
    </div>
  );
}
