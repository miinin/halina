import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { Level, PlanItem } from '@halina/engine';
import { kaikkiLeirit, onVari, pelaavat, VARIT, type Joukkueet } from '../lib/joukkueet.ts';
import { t } from '../i18n/fi.ts';
import { Button } from '../components/ui.tsx';
import { Icon } from '../components/icons.tsx';
import { Ikoni } from '../leiri/osat.tsx';
import { Kokoelma } from '../host/Kokoelma.tsx';
import type { AulaRow, KomentoTyyppi, PlayerRow, StateRow } from '../lib/shared.ts';

/** Vetäjän puhelin: komennot kulkevat ison näytön kautta, joka tekee varsinaisen työn. */
export interface VetajaOhjaus {
  aula: AulaRow | null;
  laheta: (tyyppi: KomentoTyyppi, arvo?: string) => void;
}

function lue(plan: string): PlanItem[] {
  try {
    const v = JSON.parse(plan) as unknown;
    return Array.isArray(v) ? (v as PlanItem[]) : [];
  } catch {
    return [];
  }
}

/** Aula: illan ohjelma, asetukset, leirit ja aloitus. */
export function VetajaAula({
  ohjaus, uid, players, joukkueet, omaLeiri,
}: {
  ohjaus: VetajaOhjaus;
  uid: string;
  players: Record<string, PlayerRow>;
  joukkueet?: Joukkueet | null;
  /** oman leirin nimi, taso ja vaihto */
  omaLeiri?: ReactNode;
}) {
  const { aula, laheta } = ohjaus;
  const [siirto, setSiirto] = useState('');
  const jarjestys = Object.entries(players).sort((a, b) => (a[1].joinedAt ?? 0) - (b[1].joinedAt ?? 0));
  const leirit = pelaavat(joukkueet, Object.values(players));
  return (
    <div className="flex flex-col gap-4 pb-6">
      <div className="flex items-center gap-3 rounded-2xl bg-accent p-4 text-ink">
        <Ikoni n="crown" className="h-12 w-12 shrink-0" />
        <div>
          <div className="text-xl font-black">{t.play.joined} {t.vetaja.otsikko}</div>
          <div className="text-sm font-semibold leading-snug">{t.vetaja.ohje}</div>
        </div>
      </div>
      {!aula ? (
        <p className="text-center text-white/75">{t.vetaja.odotetaan}</p>
      ) : (
        <>
          <Button className="text-xl" disabled={!aula.valmis} onClick={() => laheta('aloita')}>
            {aula.nappi}
          </Button>
          {omaLeiri}
          <section className="rounded-2xl bg-black/30 p-3">
            <h2 className="mb-2 text-lg font-black">{t.host.plan}</h2>
            <Kokoelma plan={lue(aula.plan)} setPlan={(p) => laheta('plan', JSON.stringify(p))} pelaajia={jarjestys.length} leirit={leirit} />
          </section>
          <section className="flex flex-col gap-2 rounded-2xl bg-black/30 p-3">
            <h2 className="text-lg font-black">{t.vetaja.asetukset}</h2>
            <label className="flex min-h-11 items-center gap-3 font-bold">
              <input type="checkbox" checked={!!aula.omaPaketti} onChange={(e) => laheta('omaPaketti', e.target.checked ? '1' : '0')} className="h-5 w-5 shrink-0" />
              <span>{t.host.omaPaketti}<span className="block text-sm font-normal text-white/70">{t.host.omaPakettiInfo}</span></span>
            </label>
            <label className="flex min-h-11 items-center gap-3 font-bold">
              <input type="checkbox" checked={aula.joulu} onChange={(e) => laheta('joulu', e.target.checked ? '1' : '0')} className="h-5 w-5" />
              {t.host.christmas}
            </label>
            <label className="flex min-h-11 items-center gap-3 font-bold">
              <input type="checkbox" checked={aula.puhe} onChange={(e) => laheta('puhe', e.target.checked ? '1' : '0')} className="h-5 w-5" />
              {t.host.puhe(aula.puhe)}
            </label>
            {aula.puhe && (
              <label className="flex min-h-11 items-center gap-3 pl-8 font-bold">
                <input type="checkbox" checked={aula.ohjeet !== false} onChange={(e) => laheta('ohjeet', e.target.checked ? '1' : '0')} className="h-5 w-5 shrink-0" />
                <span>{t.host.ohjeetAaneen}<span className="block text-sm font-normal text-white/70">{t.host.ohjeetItse}</span></span>
              </label>
            )}
          </section>
          <section className="flex flex-col gap-2 rounded-2xl bg-black/30 p-3">
            <h2 className="text-lg font-black">{t.vetaja.pelaajat}</h2>
            {leirit.map((l) => {
              const taso = joukkueet?.[l.id]?.taso;
              return (
                <div key={l.id} className="flex flex-wrap items-center gap-2 rounded-xl bg-white/6 p-2" style={{ boxShadow: `inset 4px 0 0 ${l.color}` }}>
                  <span className="min-w-0 flex-1 pl-1 font-extrabold break-words" style={{ color: l.color }}>{l.name}</span>
                  <span className={`flex gap-1 rounded-lg p-0.5 ${taso ? '' : 'ring-2 ring-accent2'}`}>
                    {(['kids', 'adults'] as Level[]).map((x) => (
                      <button key={x} type="button" aria-pressed={taso === x} onClick={() => laheta('joukkue', JSON.stringify({ id: l.id, taso: x }))} className={`min-h-10 rounded-md px-2.5 text-sm font-bold ${taso === x ? 'bg-paperi text-muste' : 'bg-white/10'}`}>
                        {x === 'kids' ? t.host.lapset : t.host.aikuiset}
                      </button>
                    ))}
                  </span>
                </div>
              );
            })}
            {jarjestys.map(([u, p]) => (
              <div key={u} className={`flex items-center gap-2 ${p.connected === false ? 'opacity-50' : ''}`}>
                <span className="min-w-0 flex-1 truncate font-bold">{p.name}{u === uid && <Ikoni n="crown" className="ml-1 inline h-5 w-5 text-accent" />}</span>
                <select
                  value={onVari(p.team) ? p.team : ''}
                  onChange={(e) => laheta('leiri', JSON.stringify({ uid: u, team: e.target.value }))}
                  aria-label={`${t.host.team}: ${p.name}`}
                  className="min-h-10 max-w-[45%] rounded-lg px-2 font-bold text-ink"
                  style={{ background: VARIT.find((x) => x.id === p.team)?.color ?? '#9fb3b6' }}
                >
                  <option value="" disabled>{t.host.team}…</option>
                  {kaikkiLeirit(joukkueet).map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                </select>
              </div>
            ))}
            {jarjestys.length > 1 && (
              <label className="mt-2 flex flex-col gap-1 text-sm text-white/75">
                {t.vetaja.siirra}
                <span className="flex gap-2">
                  <select value={siirto} onChange={(e) => setSiirto(e.target.value)} className="min-h-10 flex-1 rounded-lg bg-ink2 px-2 text-base text-white">
                    <option value="">{t.vetaja.siirraValitse}</option>
                    {jarjestys.filter(([u]) => u !== uid).map(([u, p]) => <option key={u} value={u}>{p.name}</option>)}
                  </select>
                  <Button variant="ghost" disabled={!siirto} onClick={() => laheta('vetaja', siirto)}>{t.vetaja.siirraNappi}</Button>
                </span>
              </label>
            )}
          </section>
        </>
      )}
    </div>
  );
}

const pieni = 'grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/12 text-white disabled:opacity-40 matala:h-12 matala:w-12';

/** Pelin aikana ruudun alareunassa: Jatka, lue uudelleen, ääneen lukeminen ja lopetus. */
export function VetajaPalkki({ ohjaus, state, leiri }: { ohjaus: VetajaOhjaus; state: StateRow; leiri: boolean }) {
  const { aula, laheta } = ohjaus;
  // painettu vaihe: nappi lepää, kunnes iso näyttö siirtyy seuraavaan
  const [painettu, setPainettu] = useState('');
  const [varmista, setVarmista] = useState(false);
  // jos komento katoaa matkalla, nappia voi painaa uudelleen hetken päästä
  useEffect(() => {
    if (!painettu) return;
    const id = setTimeout(() => setPainettu(''), 3000);
    return () => clearTimeout(id);
  }, [painettu]);
  useEffect(() => {
    if (!varmista) return;
    const id = setTimeout(() => setVarmista(false), 4000);
    return () => clearTimeout(id);
  }, [varmista]);
  const podium = state.stage === 'podium';
  const eteenpain = () => {
    setPainettu(state.stepKey);
    laheta('jatka', state.stepKey);
  };
  const puhe = aula?.puhe ?? true;
  const jatka = state.durationMs <= 0 && leiri;
  // palkin todellinen korkeus talteen: sisältö varaa sen verran tilaa, eikä mikään jää palkin alle
  const nav = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = nav.current;
    if (!el) return;
    const juuri = document.documentElement.style;
    const ro = new ResizeObserver(() => juuri.setProperty('--alapalkki', `${Math.ceil(el.getBoundingClientRect().height)}px`));
    ro.observe(el);
    return () => {
      ro.disconnect();
      juuri.removeProperty('--alapalkki');
    };
  }, []);

  return (
    <nav ref={nav} aria-label={t.host.vetaja} className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-ink/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] matala:pt-1.5 backdrop-blur">
      <div className="mx-auto flex max-w-md items-center gap-2">
        {podium ? (
          <>
            <Button className="min-h-14 flex-1 matala:min-h-12" onClick={() => laheta('lopeta')}>{t.vetaja.aulaan}</Button>
            <Button variant="ghost" className="min-h-14 matala:min-h-12" onClick={() => laheta('uusinta')}><Icon.repeat /> {t.vetaja.uusinta}</Button>
          </>
        ) : (
          <>
            {jatka ? (
              <Button variant={state.input ? 'ghost' : 'primary'} className="min-h-14 min-w-0 flex-1 whitespace-nowrap matala:min-h-12" disabled={painettu === state.stepKey} onClick={eteenpain}>
                <Icon.play /> {state.input ? t.vetaja.jatkaNyt : t.host.continue}
              </Button>
            ) : (
              <>
                {state.paused ? (
                  <Button className="min-h-14 flex-1 matala:min-h-12" onClick={() => laheta('jatkaTauko')}><Icon.play /> {t.host.continue}</Button>
                ) : (
                  <Button variant="ghost" className="min-h-14 flex-1 matala:min-h-12" onClick={() => laheta('tauko')}><Icon.pause /> {t.host.pause}</Button>
                )}
                <button type="button" className={pieni} disabled={state.paused || painettu === state.stepKey} onClick={eteenpain} aria-label={t.host.skip}><Icon.skip /></button>
              </>
            )}
            {leiri && puhe && (
              <button type="button" className={pieni} onClick={() => laheta('lue')} aria-label={t.host.readAgain}><Icon.repeat /></button>
            )}
            {leiri && (
              <button type="button" className={pieni} aria-pressed={puhe} onClick={() => laheta('puhe', puhe ? '0' : '1')} aria-label={t.host.puhe(puhe)}>
                {puhe ? <Icon.sound /> : <Icon.mute />}
              </button>
            )}
            {/* lopetus: kapeassa palkissa pelkkä merkki, varmistus tekstinä */}
            <button
              type="button"
              aria-label={varmista ? undefined : t.vetaja.lopeta}
              className={`${pieni} ${varmista ? 'w-auto !bg-bad px-3 text-sm font-bold' : ''}`}
              onClick={() => {
                if (varmista) {
                  setVarmista(false);
                  laheta('lopeta');
                } else setVarmista(true);
              }}
            >
              {varmista ? t.vetaja.varmasti : <Icon.close />}
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
