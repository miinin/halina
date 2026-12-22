import { useState } from 'react';
import { arvioMinuutit, arvioPeli, arvoIlta, DEFAULT_COUNTS, LEIRIPELIT, MODES, onLeiripeli, PITUUDET, PLAN_TEMPLATES, type ModeId, type PlanItem } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { Ikoni, Nuoli } from '../leiri/osat.tsx';
import { TEEMAT } from '../leiri/maisema.tsx';
import { lueKokoelmat, poistaKokoelma, tallennaKokoelma } from '../lib/kokoelmat.ts';

const VANHAT = (Object.keys(MODES) as ModeId[]).filter((m) => !onLeiripeli(m));
const ARVONTA = [30, 45, 60, 90, 120, 150];
/** pelit, joissa leirit ovat vuorollaan pääosassa: montako leiriä vuorottelee */
const VUOROPELIT: Partial<Record<ModeId, number>> = { lause: 2, mittari: 3, nayttele: 3, toherrys: 3, totta: 3 };
const kopio = (p: PlanItem[]) => p.map((x) => ({ ...x, options: { ...x.options } }));
const sivu = 'rounded-lg px-2.5 py-1.5 text-sm font-bold';

/**
 * Illan ohjelma: valmiit ja omat kokoelmat, arvottu ilta sekä jokaisen pelin pituus.
 * Omat kokoelmat talletetaan tämän selaimen muistiin.
 */
export function Kokoelma({ plan, setPlan, pelaajia }: { plan: PlanItem[]; setPlan: (p: PlanItem[]) => void; pelaajia?: number }) {
  const [omat, setOmat] = useState(lueKokoelmat);
  const [lisaa, setLisaa] = useState(false);
  const [nimi, setNimi] = useState('');
  const [minuutit, setMinuutit] = useState(60);
  const muuta = (p: PlanItem[]) => setPlan(p);
  // valittu kokoelma päätellään ohjelmasta, koska ohjelmaa voi muuttaa myös vetäjän puhelimesta
  const sama = (p: PlanItem[]) => p.length === plan.length && p.every((x, i) => x.mode === plan[i].mode && x.count === plan[i].count);
  const edit = (i: number, patch: Partial<PlanItem>) => muuta(plan.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const siirra = (i: number, d: number) => {
    const p = [...plan];
    [p[i], p[i + d]] = [p[i + d], p[i]];
    muuta(p);
  };
  const kaikki = plan.length > 0 && [0, 1, 2].find((k) => plan.every((x) => x.count === PITUUDET[x.mode][k]));
  const [tapa, setTapa] = useState<'yksi' | 'kokoelma'>(() => (plan.length === 1 ? 'yksi' : 'kokoelma'));
  const yksi = plan.length === 1 ? plan[0] : null;
  const valitse = (m: ModeId) => muuta([{ mode: m, count: yksi?.mode === m ? yksi.count : DEFAULT_COUNTS[m] }]);
  const Siru = ({ nimi: n, p, poista }: { nimi: string; p: PlanItem[]; poista?: () => void }) => (
    <span className={`inline-flex items-center rounded-xl ${sama(p) ? 'bg-accent text-ink' : 'bg-white/10'}`}>
      <button type="button" aria-pressed={sama(p)} onClick={() => setPlan(kopio(p))} className="px-3.5 py-2 font-bold">
        {n} <span className="font-normal opacity-75">~{arvioMinuutit(p)} min</span>
      </button>
      {poista && <button type="button" onClick={poista} aria-label={`${t.host.remove} ${n}`} className="rounded-r-xl px-2 py-2 opacity-60 hover:opacity-100"><Icon.close /></button>}
    </span>
  );

  const valilehdet = (
    <div role="tablist" aria-label={t.host.plan} className="grid grid-cols-2 gap-1 rounded-xl bg-white/6 p-1">
      {(['yksi', 'kokoelma'] as const).map((x) => (
        <button key={x} type="button" role="tab" aria-selected={tapa === x} onClick={() => setTapa(x)} className={`rounded-lg px-3 py-2 font-bold ${tapa === x ? 'bg-paperi text-muste' : 'text-white/80 hover:bg-white/10'}`}>
          {x === 'yksi' ? t.host.yksiPeli : t.host.kokoelmalla}
        </button>
      ))}
    </div>
  );

  if (tapa === 'yksi') {
    const k = yksi ? PITUUDET[yksi.mode].indexOf(yksi.count) : -1;
    const leiri = yksi && onLeiripeli(yksi.mode);
    const teema = leiri ? TEEMAT[yksi.mode as keyof typeof TEEMAT] : null;
    const tooFew = yksi && pelaajia !== undefined && pelaajia < MODES[yksi.mode].minPlayers;
    const aseta = (n: number) => yksi && muuta([{ ...yksi, count: Math.max(1, Math.min(12, n)) }]);
    return (
      <div className="flex flex-col gap-4">
        {valilehdet}
        {!yksi && <p className="text-sm text-white/70">{t.host.yksiVihje}</p>}
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {LEIRIPELIT.map((m) => {
            const on = yksi?.mode === m;
            return (
              <button key={m} type="button" aria-pressed={on} onClick={() => valitse(m)} className={`flex min-w-0 flex-col items-center gap-1 rounded-xl px-1.5 py-2 text-center text-sm font-bold sm:flex-row sm:gap-2 sm:px-2 sm:text-left ${on ? 'bg-accent text-ink' : 'bg-white/8 hover:bg-white/16'}`}>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full" style={{ background: TEEMAT[m].valo, color: TEEMAT[m].tumma }}><Ikoni n={TEEMAT[m].merkki} className="h-5 w-5" /></span>
                <span className="min-w-0 leading-tight">{t.modes[m].name}</span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-sm">
          <span className="text-white/60">{t.host.muutPelit}</span>
          {VANHAT.map((m) => (
            <button key={m} type="button" aria-pressed={yksi?.mode === m} onClick={() => valitse(m)} className={`rounded-lg px-2.5 py-1 font-semibold ${yksi?.mode === m ? 'bg-accent text-ink' : 'bg-white/6 text-white/80 hover:bg-white/14'}`}>{t.modes[m].name}</button>
          ))}
        </div>
        {yksi && (
          <div className="flex flex-col gap-3 rounded-2xl bg-white/6 p-3">
            <div className="flex items-center gap-3">
              {teema && (
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full" style={{ background: teema.valo, color: teema.tumma }}>
                  <Ikoni n={teema.merkki} className="h-8 w-8" />
                </span>
              )}
              <span className="min-w-0">
                <span className="block text-xl font-black leading-tight">{t.modes[yksi.mode].name}</span>
                <span className="block text-sm text-white/75">{t.modes[yksi.mode].rule}</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="flex items-center gap-2">
                <span className="font-bold">{yksi.mode === 'duel' ? t.host.duelCount : leiri ? t.host.kierroksia : t.host.count}</span>
                <button type="button" disabled={yksi.count <= 1} onClick={() => aseta(yksi.count - 1)} aria-label={t.host.vahemman} className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-2xl font-black hover:bg-white/20 disabled:opacity-30">−</button>
                <output aria-live="polite" className="w-9 text-center text-2xl font-black tabular-nums">{yksi.count}</output>
                <button type="button" disabled={yksi.count >= 12} onClick={() => aseta(yksi.count + 1)} aria-label={t.host.enemman} className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-2xl font-black hover:bg-white/20 disabled:opacity-30">+</button>
              </span>
              <span className="flex gap-1">
                {t.host.lengths.map((l, j) => (
                  <button key={l} type="button" aria-pressed={k === j} onClick={() => aseta(PITUUDET[yksi.mode][j])} className={`${sivu} ${k === j ? 'bg-paperi text-muste' : 'bg-white/10'}`}>{l}</button>
                ))}
              </span>
            </div>
            <span className="text-sm text-white/70">
              {t.host.minutes(arvioPeli(yksi))}
              {yksi.count % (VUOROPELIT[yksi.mode] ?? 1) ? ` · ${t.host.turnsNote}` : ''}
              {tooFew ? ` · ${t.host.minPlayersNote(MODES[yksi.mode].minPlayers)}` : ''}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {valilehdet}
      <div>
        <h3 className="mb-2 text-sm font-bold tracking-wide text-white/70 uppercase">{t.host.collections}</h3>
        <div className="flex flex-wrap gap-2">
          {PLAN_TEMPLATES.map((x) => <Siru key={x.id} nimi={t.templates[x.id]} p={x.plan} />)}
        </div>
      </div>
      {omat.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-bold tracking-wide text-white/70 uppercase">{t.host.ownCollections}</h3>
          <div className="flex flex-wrap gap-2">
            {omat.map((x) => <Siru key={x.nimi} nimi={x.nimi} p={x.plan} poista={() => setOmat(poistaKokoelma(x.nimi))} />)}
          </div>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <select value={minuutit} onChange={(e) => setMinuutit(Number(e.target.value))} aria-label="Illan pituus" className="rounded-lg bg-ink2 px-2 py-2 font-bold">
          {ARVONTA.map((m) => <option key={m} value={m}>{m} min</option>)}
        </select>
        <button type="button" onClick={() => muuta(arvoIlta(minuutit, Date.now()))} className="rounded-xl bg-white/10 px-3.5 py-2 font-bold hover:bg-white/20">{t.host.random}</button>
        <span className="ml-auto flex items-center gap-1 text-sm text-white/75">
          {t.host.allLength}
          {t.host.lengths.map((l, k) => (
            <button key={l} type="button" aria-pressed={kaikki === k} onClick={() => muuta(plan.map((x) => ({ ...x, count: PITUUDET[x.mode][k] })))} className={`${sivu} ${kaikki === k ? 'bg-paperi text-muste' : 'bg-white/10'}`}>{l}</button>
          ))}
        </span>
      </div>

      <ol className="flex flex-col gap-1.5">
        {plan.map((item, i) => {
          const mode = MODES[item.mode];
          const tooFew = pelaajia !== undefined && pelaajia < mode.minPlayers;
          const leiri = onLeiripeli(item.mode);
          const k = PITUUDET[item.mode].indexOf(item.count);
          return (
            <li key={i} className={`flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl bg-white/5 py-1.5 pr-1.5 pl-2 ${tooFew ? 'opacity-60' : ''}`}>
              <span className="w-5 text-center text-sm font-black text-white/50">{i + 1}</span>
              {leiri ? (
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full" style={{ background: TEEMAT[item.mode as keyof typeof TEEMAT].valo, color: TEEMAT[item.mode as keyof typeof TEEMAT].tumma }}>
                  <Ikoni n={TEEMAT[item.mode as keyof typeof TEEMAT].merkki} className="h-6 w-6" />
                </span>
              ) : <span className="w-9" />}
              <span className="min-w-36 flex-1 leading-tight">
                <span className="font-bold">{t.modes[item.mode].name}</span>
                <span className="block text-xs text-white/60">{t.host.minutes(arvioPeli(item))}{item.count % (VUOROPELIT[item.mode] ?? 1) ? ` · ${t.host.turnsNote}` : ''}</span>
              </span>
              <span className="flex gap-1">
                {t.host.lengths.map((l, j) => (
                  <button key={l} type="button" aria-pressed={k === j} onClick={() => edit(i, { count: PITUUDET[item.mode][j] })} className={`${sivu} ${k === j ? 'bg-paperi text-muste' : 'bg-white/10'}`}>{l}</button>
                ))}
              </span>
              <input
                type="number" min={1} max={12} value={item.count}
                onChange={(e) => edit(i, { count: Math.max(1, Math.min(12, Number(e.target.value) || 1)) })}
                aria-label={item.mode === 'duel' ? t.host.duelCount : leiri ? t.host.kierroksia : t.host.count}
                title={item.mode === 'duel' ? t.host.duelCount : leiri ? t.host.kierroksia : t.host.count}
                className="w-12 rounded-lg bg-ink2 px-1 py-1.5 text-center font-bold text-white"
              />
              {item.mode === 'estimate' && (
                <label className="flex items-center gap-1 text-sm">
                  <input type="checkbox" checked={item.options?.estimateVariant === 'under'} onChange={(e) => edit(i, { options: { estimateVariant: e.target.checked ? 'under' : 'closest' } })} />
                  {t.host.variantUnder}
                </label>
              )}
              {item.mode === 'duel' && (
                <select value={item.options?.duelPairing ?? 'top-vs-random'} onChange={(e) => edit(i, { options: { duelPairing: e.target.value as any } })} className="rounded-lg bg-ink2 px-2 py-1.5 text-sm" aria-label={t.host.pairing}>
                  {Object.entries(t.host.pairings).map(([key, v]) => <option key={key} value={key}>{v}</option>)}
                </select>
              )}
              {tooFew && <span className="text-xs text-accent2">{t.host.minPlayersNote(mode.minPlayers)}</span>}
              <span className="flex">
                <button type="button" disabled={i === 0} onClick={() => siirra(i, -1)} aria-label={t.host.moveUp} className="rounded-lg px-1.5 py-1 text-white/60 hover:bg-white/10 disabled:opacity-20"><Nuoli ylos className="h-4 w-4" /></button>
                <button type="button" disabled={i === plan.length - 1} onClick={() => siirra(i, 1)} aria-label={t.host.moveDown} className="rounded-lg px-1.5 py-1 text-white/60 hover:bg-white/10 disabled:opacity-20"><Nuoli ylos={false} className="h-4 w-4" /></button>
                <button type="button" onClick={() => muuta(plan.filter((_, j) => j !== i))} aria-label={t.host.remove} className="rounded-lg px-1.5 py-1 text-white/50 hover:bg-bad hover:text-white"><Icon.close /></button>
              </span>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" aria-expanded={lisaa} onClick={() => setLisaa(!lisaa)} disabled={plan.length >= 24} className="rounded-xl bg-white/10 px-3.5 py-2 font-bold hover:bg-white/20 disabled:opacity-40">+ {t.host.addGame}</button>
        <span className="ml-auto font-bold">{t.host.total(arvioMinuutit(plan), plan.length)}</span>
      </div>
      {lisaa && (
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {LEIRIPELIT.map((m) => (
              <button key={m} type="button" onClick={() => muuta([...plan, { mode: m, count: DEFAULT_COUNTS[m] }])} className="flex items-center gap-2 rounded-xl bg-white/8 px-2 py-1.5 text-left text-sm font-bold hover:bg-white/16">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full" style={{ background: TEEMAT[m].valo, color: TEEMAT[m].tumma }}><Ikoni n={TEEMAT[m].merkki} className="h-5 w-5" /></span>
                {t.modes[m].name}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 text-sm">
            {VANHAT.map((m) => (
              <button key={m} type="button" onClick={() => muuta([...plan, { mode: m, count: DEFAULT_COUNTS[m] }])} className="rounded-lg bg-white/6 px-2.5 py-1 font-semibold text-white/80 hover:bg-white/14">{t.modes[m].name}</button>
            ))}
          </div>
        </div>
      )}
      <form
        className="flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const n = nimi.trim().slice(0, 30);
          if (!n || !plan.length) return;
          setOmat(tallennaKokoelma(n, kopio(plan)));
          setNimi('');
        }}
      >
        <input value={nimi} onChange={(e) => setNimi(e.target.value)} maxLength={30} placeholder={t.host.collectionName} aria-label={t.host.collectionName} className="min-w-0 flex-1 rounded-lg bg-ink2 px-3 py-2" />
        <button type="submit" disabled={!nimi.trim() || !plan.length} className="rounded-xl bg-white/10 px-3.5 py-2 font-bold hover:bg-white/20 disabled:opacity-40">{t.host.saveAs}</button>
      </form>
    </div>
  );
}
