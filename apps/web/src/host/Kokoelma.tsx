import { useEffect, useState, type ReactNode } from 'react';
import { arvoPelit, DEFAULT_COUNTS, MODES, onLeiriton, PELIRYHMAT, PITUUDET, PLAN_TEMPLATES, SARJAT, sarjanPelit, type ModeId, type PlanItem, type Sarja, type Team } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { Ikoni, Nuoli } from '../leiri/osat.tsx';
import { TEEMAT } from '../leiri/maisema.tsx';
import { lueKokoelmat, poistaKokoelma, tallennaKokoelma } from '../lib/kokoelmat.ts';

/** Kolmessa kierroksessa luku on sanojen määrä: kierroksia on aina kolme. */
export const maaranNimi = (m: ModeId) => (m === 'kolme' ? t.host.sanoja : t.host.kierroksia);
const Ryhmaotsikko = ({ children }: { children: ReactNode }) => <h3 className="col-span-full mt-2 text-lg font-extrabold text-accent first:mt-0">{children}</h3>;
const ARVONTA = [3, 5, 8, 10];
/** pelit, joissa leirit ovat vuorollaan pääosassa: vuorottelevatko kaikki leirit vai vain aikuisten */
const VUOROPELIT: Partial<Record<ModeId, 'kaikki' | 'aikuiset'>> = { mittari: 'kaikki' };
const kopio = (p: PlanItem[]) => p.map((x) => ({ ...x }));
const sivu = 'rounded-lg px-2.5 py-1.5 text-sm font-bold';

/** Saavatko leirit eri määrän vuoroja tällä kierrosmäärällä. */
function epatasan(item: PlanItem, leirit: Team[] | undefined): boolean {
  const tapa = VUOROPELIT[item.mode];
  if (!tapa || !leirit?.length) return false;
  const n = tapa === 'aikuiset' ? leirit.filter((l) => l.level === 'adults').length || leirit.length : leirit.length;
  return item.count % n !== 0;
}

export function Merkki({ m, iso = false }: { m: ModeId; iso?: boolean }) {
  const koko = iso ? 'h-16 w-16' : 'h-12 w-12';
  const kuva = iso ? 'h-11 w-11' : 'h-8 w-8';
  const teema = TEEMAT[m];
  return <span className={`grid ${koko} shrink-0 place-items-center rounded-full`} style={{ background: teema.valo, color: teema.tumma }}><Ikoni n={teema.merkki} className={kuva} /></span>;
}

/** Kierrosmäärä: isot − ja + -napit sekä pikavalinnat. */
function Kierrokset({ item, aseta }: { item: PlanItem; aseta: (n: number) => void }) {
  const k = PITUUDET[item.mode].indexOf(item.count);
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="flex items-center gap-2">
        <span className="font-bold">{maaranNimi(item.mode)}</span>
        <button type="button" disabled={item.count <= 1} onClick={() => aseta(item.count - 1)} aria-label={t.host.vahemman} className="grid h-12 w-12 place-items-center rounded-xl bg-white/12 text-2xl font-black hover:bg-white/20 disabled:opacity-30">−</button>
        <output aria-live="polite" className="w-9 text-center text-3xl font-black tabular-nums">{item.count}</output>
        <button type="button" disabled={item.count >= 12} onClick={() => aseta(item.count + 1)} aria-label={t.host.enemman} className="grid h-12 w-12 place-items-center rounded-xl bg-white/12 text-2xl font-black hover:bg-white/20 disabled:opacity-30">+</button>
      </span>
      <span className="flex gap-1">
        {t.host.lengths.map((l, j) => (
          <button key={l} type="button" aria-pressed={k === j} onClick={() => aseta(PITUUDET[item.mode][j])} className={`${sivu} ${k === j ? 'bg-paperi text-muste' : 'bg-white/10'}`}>{l}</button>
        ))}
      </span>
    </div>
  );
}

/** Yksi pelikortti: nimi ja kuvaus. Valittu kortti levenee koko riville ja näyttää säännöt ja kierrokset. */
function PeliKortti({ m, valittu, onValitse, children }: { m: ModeId; valittu: boolean; onValitse: () => void; children?: ReactNode }) {
  return (
    <li className={`rounded-2xl transition-colors ${valittu ? 'col-span-full bg-white/14 ring-4 ring-accent' : 'bg-white/8 hover:bg-white/14'}`}>
      <button type="button" aria-pressed={valittu} onClick={onValitse} className="flex w-full items-center gap-3 p-3 text-left">
        <Merkki m={m} iso={valittu} />
        <span className="min-w-0 flex-1">
          <span className={`block leading-tight font-extrabold ${valittu ? 'text-2xl' : 'text-lg'}`}>{t.modes[m].name}</span>
          <span className="mt-0.5 block text-sm leading-snug text-white/80">{valittu ? t.modes[m].rule : t.kuvaukset[m]}</span>
        </span>
        {valittu && <span className="hidden shrink-0 rounded-full bg-accent px-3 py-1 text-sm font-extrabold text-muste sm:block">{t.host.valittu}</span>}
      </button>
      {valittu && children && <div className="flex flex-col gap-3 px-3 pb-4">{children}</div>}
    </li>
  );
}

/**
 * Illan ohjelma. Oletuksena valitaan yksi peli ja sen kierrosmäärä; kokoelmat ovat toinen tapa.
 * Omat kokoelmat talletetaan tämän selaimen muistiin.
 */
export function Kokoelma({ plan, setPlan, pelaajia, leirit }: { plan: PlanItem[]; setPlan: (p: PlanItem[]) => void; pelaajia?: number; leirit?: Team[] }) {
  const [omat, setOmat] = useState(lueKokoelmat);
  const [lisaa, setLisaa] = useState(false);
  const [nimi, setNimi] = useState('');
  const [arvottavia, setArvottavia] = useState(5);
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
  const yksi = plan.length === 1 ? plan[0] : null;
  const sarja: Sarja = yksi && !onLeiriton(yksi.mode) ? 'kisat' : 'uudet';
  const [tapa, setTapa] = useState<Sarja | 'kokoelma'>(() => (plan.length > 1 ? 'kokoelma' : sarja));
  // kun ohjelma vaihtuu muualla (vetäjän puhelin tai iso näyttö) usean pelin kokoelmaksi, näytetään se
  const monta = plan.length > 1;
  useEffect(() => {
    if (monta) setTapa('kokoelma');
  }, [monta]);
  // samoin välilehti seuraa muualla valittua peliä
  const valittu = yksi?.mode;
  useEffect(() => {
    if (valittu) setTapa(sarja);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valittu]);
  const valitse = (m: ModeId) => muuta([{ mode: m, count: yksi?.mode === m ? yksi.count : DEFAULT_COUNTS[m] }]);
  const Siru = ({ nimi: n, p, poista }: { nimi: string; p: PlanItem[]; poista?: () => void }) => (
    <span className={`inline-flex items-center rounded-xl ${sama(p) ? 'bg-accent text-ink' : 'bg-white/10'}`}>
      <button type="button" aria-pressed={sama(p)} onClick={() => setPlan(kopio(p))} className="px-3.5 py-2 font-bold">
        {n} <span className="font-normal opacity-75">{t.host.pelia(p.length)}</span>
      </button>
      {poista && <button type="button" onClick={poista} aria-label={`${t.host.remove} ${n}`} className="rounded-r-xl px-2 py-2 opacity-60 hover:opacity-100"><Icon.close /></button>}
    </span>
  );

  const valilehdet = (
    <div role="tablist" aria-label={t.host.plan} className="grid grid-cols-3 gap-1 rounded-xl bg-white/6 p-1">
      {([...SARJAT, 'kokoelma'] as const).map((x) => (
        <button key={x} type="button" role="tab" aria-selected={tapa === x} onClick={() => setTapa(x)} className={`rounded-lg px-1.5 py-2.5 leading-tight font-bold @lg:text-lg ${tapa !== x ? 'text-white/80 hover:bg-white/10' : x === 'uudet' ? 'bg-accent text-muste' : 'bg-paperi text-muste'}`}>
          {x === 'kokoelma' ? t.host.kokoelmalla : t.sarjat[x].nimi}
        </button>
      ))}
    </div>
  );

  if (tapa !== 'kokoelma') {
    const kortti = (m: ModeId) => {
      const on = yksi?.mode === m;
      const tooFew = on && pelaajia !== undefined && pelaajia < MODES[m].minPlayers;
      return (
        <PeliKortti key={m} m={m} valittu={on} onValitse={() => valitse(m)}>
          {yksi && on && (
            <>
              <Kierrokset item={yksi} aseta={(n) => muuta([{ ...yksi, count: Math.max(1, Math.min(12, n)) }])} />
              <a
                href={`/kokeile?peli=${yksi.mode}&kierroksia=${yksi.count}`}
                target="_blank"
                rel="noopener"
                data-testid="kokeile"
                className="flex items-center gap-2 self-start rounded-xl bg-white/10 px-3.5 py-2 font-bold hover:bg-white/20"
              >
                <Ikoni n="vintage-robot" className="h-6 w-6" />
                {t.host.kokeileYksin}
                <span className="font-normal text-white/70">{t.host.kokeileVihje}</span>
              </a>
              {(epatasan(yksi, leirit) || tooFew) && (
                <span className="text-sm text-white/75">{[epatasan(yksi, leirit) && t.host.turnsNote, tooFew && t.host.minPlayersNote(MODES[m].minPlayers)].filter(Boolean).join(' · ')}</span>
              )}
            </>
          )}
        </PeliKortti>
      );
    };
    return (
      <div className="@container flex flex-col gap-4">
        {valilehdet}
        <p className="text-white/85"><b className="text-white">{t.host.peliaKpl(sarjanPelit(tapa).length)}</b> {t.sarjat[tapa].kuvaus}{!yksi && ` ${t.host.yksiVihje}`}</p>
        {PELIRYHMAT.filter((r) => r.sarja === tapa).map((r) => (
          <section key={r.id} aria-label={t.ryhmat[r.id]} className="flex flex-col gap-2">
            <Ryhmaotsikko>{t.ryhmat[r.id]}</Ryhmaotsikko>
            <ul className="grid grid-flow-dense grid-cols-1 gap-2 sm:grid-cols-2 2xl:grid-cols-3">{r.pelit.map(kortti)}</ul>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="@container flex flex-col gap-4">
      {valilehdet}
      <div>
        {SARJAT.map((s) => (
          <div key={s} className="mb-3">
            <h3 className="mb-2 font-extrabold text-accent">{t.sarjat[s].nimi}</h3>
            <div className="flex flex-wrap gap-2">{PLAN_TEMPLATES.filter((x) => x.sarja === s).map((x) => <Siru key={x.id} nimi={t.templates[x.id]} p={x.plan} />)}</div>
          </div>
        ))}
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
        <select value={arvottavia} onChange={(e) => setArvottavia(Number(e.target.value))} aria-label={t.host.arvottavia} className="rounded-lg bg-ink2 px-2 py-2 font-bold">
          {ARVONTA.map((m) => <option key={m} value={m}>{t.host.pelia(m)}</option>)}
        </select>
        <button type="button" onClick={() => muuta(arvoPelit(arvottavia, Date.now()))} className="rounded-xl bg-white/10 px-3.5 py-2 font-bold hover:bg-white/20">{t.host.random}</button>
        <span className="flex flex-wrap items-center gap-1 text-sm text-white/75 sm:ml-auto">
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
          const k = PITUUDET[item.mode].indexOf(item.count);
          return (
            <li key={i} className={`flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl bg-white/5 py-1.5 pr-1.5 pl-2 ${tooFew ? 'opacity-60' : ''}`}>
              <span className="w-5 text-center text-sm font-black text-white/50">{i + 1}</span>
<Merkki m={item.mode} />
              <span className="min-w-36 flex-1 leading-tight">
                <span className="font-bold">{t.modes[item.mode].name}</span>
                {epatasan(item, leirit) && <span className="block text-xs text-white/60">{t.host.turnsNote}</span>}
              </span>
              <span className="flex gap-1">
                {t.host.lengths.map((l, j) => (
                  <button key={l} type="button" aria-pressed={k === j} onClick={() => edit(i, { count: PITUUDET[item.mode][j] })} className={`${sivu} ${k === j ? 'bg-paperi text-muste' : 'bg-white/10'}`}>{l}</button>
                ))}
              </span>
              <input
                type="number" min={1} max={12} value={item.count}
                onChange={(e) => edit(i, { count: Math.max(1, Math.min(12, Number(e.target.value) || 1)) })}
                aria-label={maaranNimi(item.mode)}
                title={maaranNimi(item.mode)}
                className="w-12 rounded-lg bg-ink2 px-1 py-1.5 text-center font-bold text-white"
              />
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
        <span className="ml-auto font-bold">{t.host.pelia(plan.length)}</span>
      </div>
      {lisaa && (
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 xl:grid-cols-3">
          {PELIRYHMAT.flatMap((r) => [<Ryhmaotsikko key={r.id}>{t.sarjat[r.sarja].nimi}: {t.ryhmat[r.id].toLocaleLowerCase('fi')}</Ryhmaotsikko>, ...r.pelit.map((m) => (
            <button key={m} type="button" onClick={() => muuta([...plan, { mode: m, count: DEFAULT_COUNTS[m] }])} className="flex items-center gap-2 rounded-xl bg-white/8 px-2 py-1.5 text-left hover:bg-white/16">
              <Merkki m={m} />
              <span className="min-w-0 leading-tight">
                <span className="block font-bold">{t.modes[m].name}</span>
                <span className="block text-xs text-white/70">{t.kuvaukset[m]}</span>
              </span>
            </button>
          ))])}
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
