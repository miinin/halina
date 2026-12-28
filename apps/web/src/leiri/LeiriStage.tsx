import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { luettele, kokoelmaOf, onLapsi, onLeiriton, TUPLAPELIT, suurennusPisteet, tarvitseeLeirit, type GameState, type HenkiloRow, type Kuva, type LeiriModeId, type LevelQuestion, type PlanItem, type TeamRow, type Yhteistulos } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Avatar, Pop } from '../components/ui.tsx';
import { AVATARS } from '../lib/shared.ts';
import { Arkkukoe, Haamu, Ikkunakoe, Ikkunat } from './kummitus.tsx';
import { TEEMAT } from './maisema.tsx';
import { PeliTunnus } from './pelikuvat.tsx';
import { jaNimet, Kuvakortti, luku, Ohje, Otsikko, Pilleri, Rasti, Tehtava, Vastaus, type C, type V } from './palikat.tsx';
import { Lahikuva, onLahikuva } from './lahikuvat.tsx';
import { useAnimaatiot } from '../lib/animaatiot.ts';
import { onTaysi, UudetNakyma } from './uudetStage.tsx';
import { Ikoni, Kartta, karttaKoko, karttaPiste, Laite, leiritOf, Lippu, Nasta, Ilotulitus, Nousu } from './osat.tsx';
import { Saunamittari } from './saunamittari.tsx';

/** Leiripelien iso näyttö. Kaikki näkymät mahtuvat ruutuun ilman vieritystä; Stage lukee tekstit ääneen. */
export function LeiriStage({ view, game, aika, syotteet }: { view: V; game: GameState; aika?: C['aika']; syotteet?: C['syotteet'] }) {
  // leirittömissä peleissä nimet ovat kaikilla samanvärisiä: leirit eivät vaikuta mihinkään
  const mode = game.plan[game.roundIndex]?.mode;
  const c: C = { v: view, g: game, leirit: mode && !tarvitseeLeirit(mode) ? {} : leiritOf(game.teams), aika, syotteet };
  // koko ruudun kuvat: ei reunoja, ja pisteet näkyvät ylälaidan palkissa
  if (onTaysi(view)) return <UudetNakyma {...c} />;
  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex flex-1 flex-col items-center justify-center gap-6">
        <Nakyma {...c} />
      </div>
      {/* yksin pelattaessa tulosrivi on pelaajakohtainen: tiimin tunnus on pelaajan tunnus */}
      {view.tulos && !game.yksin && <Tulokset {...c} />}
      {view.tulos && game.yksin && mode !== 'suurennus' && <Saivat {...c} v={{ ...view, saivat: Object.fromEntries((view.tulos as { team: string; points: number }[]).map((r) => [r.team, r.points])) }} />}
      {view.saivat && !view.tulos && mode && onLeiriton(mode) && <Saivat {...c} />}
    </div>
  );
}

/** Leirittömän pelin tulosrivi: saman verran saaneet yhdessä, eniten saaneet ensin. */
function Saivat({ v, g }: C) {
  const saivat = Object.entries(v.saivat as Record<string, number>).filter(([u]) => g.players[u]);
  const summat = [...new Set(saivat.map(([, n]) => n))].filter((n) => n > 0).sort((a, b) => b - a);
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 @3xl:gap-3">
      {summat.map((n, i) => (
        <Pop key={n} delay={0.4 + i * 0.15} className="flex">
          <span className="flex items-center gap-3 rounded-2xl bg-black/50 px-4 py-1.5 text-base font-bold @3xl:text-xl">
            <span className="font-display text-xl font-extrabold text-accent @3xl:text-3xl">+{n}</span>
            {saivat.filter(([, x]) => x === n).map(([u]) => g.players[u].name).join(', ')}
          </span>
        </Pop>
      ))}
      {!summat.length && <span className="rounded-2xl bg-black/50 px-4 py-1.5 text-lg font-bold">Kukaan ei saanut pisteitä.</span>}
    </div>
  );
}

function Tulokset({ v, leirit }: C) {
  const rivit = v.tulos as { team: string; points: number; note?: string; lisa?: string }[];
  // kaikki leirit samalle riville; yli kolme leiriä tiiviimmin
  const monta = rivit.length > 3;
  return (
    <div className={`mx-auto grid w-full gap-2 ${monta ? 'max-w-7xl @3xl:gap-3' : 'max-w-6xl gap-3 @3xl:gap-5'}`} style={{ gridTemplateColumns: `repeat(${Math.max(3, rivit.length)}, minmax(0, 1fr))` }}>
      {rivit.map((r, i) => (
        <Pop key={r.team} delay={0.4 + i * 0.15} className="flex min-w-0">
          {monta ? (
            // monta leiriä: nimi omalle rivilleen, jotta pitkäkin nimi mahtuu katkeamatta
            <div className="flex w-full min-w-0 flex-col rounded-2xl bg-black/50 px-2.5 py-1.5 @3xl:px-4 @3xl:py-2.5" style={{ boxShadow: `inset 0 -5px 0 ${leirit[r.team].color}` }}>
              <div className="truncate text-sm leading-tight font-bold @3xl:text-xl" style={{ color: leirit[r.team].color }}>{leirit[r.team].name}</div>
              <div className="flex min-w-0 items-baseline gap-2">
                <span className={`shrink-0 font-display text-lg font-extrabold @3xl:text-3xl ${r.points ? '' : 'text-white/45'}`}>+{r.points}</span>
                {(r.note || r.lisa) && <span className="min-w-0 text-xs leading-tight text-white/85 @3xl:text-sm">{r.note}{r.note && r.lisa && ', '}{r.lisa && <b className="text-accent">{r.lisa}</b>}</span>}
              </div>
            </div>
          ) : (
          <div className="flex w-full min-w-0 items-center gap-3 rounded-2xl bg-black/50 px-3 py-2 @3xl:px-5 @3xl:py-3" style={{ boxShadow: `inset 0 -5px 0 ${leirit[r.team].color}` }}>
            <div className="min-w-0 flex-1">
              <div className="text-base font-bold @3xl:text-2xl" style={{ color: leirit[r.team].color }}>{leirit[r.team].name}</div>
              {r.note && <div className="text-sm leading-tight text-white/85 @3xl:text-base">{r.note}</div>}
              {r.lisa && <div data-testid="lisa" className="text-sm leading-tight font-bold text-accent @3xl:text-lg">{r.lisa}</div>}
            </div>
            <span className={`font-display text-xl font-extrabold @3xl:text-4xl ${r.points ? '' : 'text-white/45'}`}>+{r.points}</span>
          </div>
          )}
        </Pop>
      ))}
    </div>
  );
}

type HarakkaLaji = 'vie' | 'kaksi' | 'vaihto' | 'siirto';
const HARAKKA_OHJE: Record<HarakkaLaji, string> = {
  vie: 'Harakka vei yhden tavaran.',
  kaksi: 'Harakka vei kaksi tavaraa kerralla.',
  vaihto: 'Harakka vaihtoi yhden tavaran toiseen.',
  siirto: 'Harakka siirsi yhden tavaran toiseen paikkaan.',
};
const HARAKKA_TEKI: Record<HarakkaLaji, string> = { vie: 'Harakka vei tämän', kaksi: 'Harakka vei nämä', vaihto: 'Harakka toi tämän tilalle', siirto: 'Harakka siirsi tämän' };

function Tavarat({ items, varas = false }: { items: (Kuva | null)[]; varas?: boolean }) {
  const cols = items.length <= 6 ? 3 : items.length <= 8 ? 4 : 5;
  return (
    <div className="relative">
      <div className="grid gap-3 @3xl:gap-4" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {items.map((x, i) => (
          <motion.div key={x?.n ?? `tyhja-${i}`} initial={varas ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.3 }}>
            {x ? <Kuvakortti kuva={x.e} nimi={x.n} koko="h-12 w-12 @3xl:h-20 @3xl:w-20" className="h-full w-28 @3xl:w-48" /> : <div aria-label="tyhjä paikka" className="h-full min-h-24 w-28 rounded-[1.25rem] border-4 border-dashed border-white/45 bg-black/20 @3xl:min-h-32 @3xl:w-48" />}
          </motion.div>
        ))}
      </div>
      {varas && (
        <motion.div className="absolute top-0 z-10" initial={{ left: '-30%', top: '60%', opacity: 1 }} animate={{ left: '120%', top: '-50%', opacity: 0 }} transition={{ duration: 1.1, ease: 'easeInOut', opacity: { delay: 0.95, duration: 0.15 } }}>
          <Ikoni n="crow-dive" className="h-44 w-44 -scale-x-100 text-[#0b171f]" />
        </motion.div>
      )}
    </div>
  );
}

/** Kaikille sama kysymys: iso teksti koko leveydeltä, koska vierellä ei ole toista. */
function YhteinenKysymys({ q, correct, tiivis = false }: { tiivis?: boolean; q: LevelQuestion; correct?: number }) {
  return (
    <div className={`flex w-full max-w-[86rem] flex-col items-center ${tiivis ? 'gap-3 @3xl:gap-5' : 'gap-5 @3xl:gap-9'}`}>
      <h2 className={`varjo text-center leading-tight font-extrabold text-balance ${tiivis ? 'text-2xl @3xl:text-5xl' : 'text-3xl @3xl:text-6xl'}`}>{q.prompt}</h2>
      <div className="grid w-full grid-cols-2 gap-3 @3xl:gap-4">
        {q.options.map((o, i) => (
          <div key={i} data-testid={correct === i ? 'oikea-vastaus' : undefined}
            className={`flex items-center justify-center gap-3 rounded-2xl px-4 text-center leading-tight font-extrabold text-balance ${tiivis ? 'min-h-12 py-1.5 text-lg @3xl:min-h-20 @3xl:text-3xl' : 'min-h-20 py-3 text-xl @3xl:min-h-28 @3xl:text-4xl'} ${
              correct === undefined ? 'kortti' : correct === i ? 'bg-good text-muste outline-[5px] outline-white' : 'bg-black/45 text-white/70'
            }`}
          >
            {q.pics && <Ikoni n={q.pics[i]} className={tiivis ? 'h-9 w-9 shrink-0 @3xl:h-12 @3xl:w-12' : 'h-12 w-12 shrink-0 @3xl:h-20 @3xl:w-20'} />}
            {correct === i && <Rasti className="h-7 w-7 shrink-0 @3xl:h-10 @3xl:w-10" />}
            <span className="min-w-0">{o}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Tasopaneeli({ otsikko, color, q, correct, tiivis = false }: { tiivis?: boolean; otsikko: string; color: string; q: LevelQuestion; correct?: number }) {
  return (
    <section className="lasi flex flex-col gap-3 overflow-hidden p-4 @3xl:p-5" style={{ boxShadow: `inset 0 6px 0 ${color}` }}>
      <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
        <span className="text-lg font-extrabold @3xl:text-2xl" style={{ color }}>{otsikko}</span>
      </div>
      <h2 className={`leading-tight font-extrabold text-balance ${tiivis ? 'text-lg @3xl:text-2xl' : 'text-xl @3xl:text-3xl'}`}>{q.prompt}</h2>
      <div className={`mt-auto grid gap-2 ${tiivis || q.pics ? 'grid-cols-2' : ''}`}>
        {q.options.map((o, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 rounded-xl px-3 py-1.5 text-base leading-tight font-bold @3xl:text-xl ${tiivis ? '' : '@3xl:py-2.5'} ${
              correct === undefined ? 'bg-white/14' : correct === i ? 'bg-good text-muste outline-4 outline-white' : 'bg-white/6 text-white/45'
            }`}
          >
            {q.pics && <Ikoni n={q.pics[i]} className={tiivis ? 'h-8 w-8' : 'h-8 w-8 @3xl:h-12 @3xl:w-12'} />}
            <span className="min-w-0 flex-1">{o}</span>
            {correct === i && <Rasti className={tiivis ? 'h-6 w-6 @3xl:h-8 @3xl:w-8' : 'h-7 w-7 @3xl:h-10 @3xl:w-10'} />}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Suurennus alussa ja lopussa: kuva loittonee tasaisesti koko vastausajan. */
const ZOOM_ALKU = 4.8;
const ZOOM_LOPPU = 1.1;
function Linssi({ e, kuva, kohta, osuus }: { e: string; kuva?: string; kohta: [number, number]; osuus: number }) {
  const valokuva = onLahikuva(kuva);
  // eksponentiaalinen loitonnus näyttää silmään tasaiselta
  // valokuva on jo valmiiksi lähikuva: se loittonee omaan kokoonsa eikä sen yli
  const [alku, loppu] = valokuva ? [4.2, 1] : [ZOOM_ALKU, ZOOM_LOPPU];
  const z = alku * (loppu / alku) ** Math.min(1, Math.max(0, osuus));
  return (
    <div className="relative shrink-0">
      <div className="absolute -bottom-12 -left-12 h-40 w-12 rotate-45 rounded-b-3xl bg-gradient-to-r from-[#8a5a33] to-[#5f3a1e]" />
      <div className="relative grid h-[27rem] w-[27rem] place-items-center overflow-hidden rounded-full border-[18px] border-[#d8a860] bg-paperi text-muste shadow-2xl">
        <motion.div initial={false} animate={{ scale: z }} transition={{ duration: 0.25, ease: 'linear' }} className={valokuva ? 'h-full w-full' : 'h-72 w-72'} style={{ transformOrigin: valokuva ? '50% 50%' : `${kohta[0]}% ${kohta[1]}%` }}>
          {valokuva ? <Lahikuva id={kuva!} className="h-full w-full" /> : <Ikoni n={e} className="h-full w-full" />}
        </motion.div>
        <div className="absolute inset-0 rounded-full shadow-[inset_0_14px_40px_rgba(30,48,61,.35)]" />
      </div>
    </div>
  );
}

function Laskuri({ tapa }: { tapa: string }) {
  const [n, setN] = useState(3);
  useEffect(() => {
    if (n <= 0) return;
    const id = setTimeout(() => setN(n - 1), 1000);
    return () => clearTimeout(id);
  }, [n]);
  const teksti = { kasi: 'Käsi ylös!', sormet: 'Näytä sormet!', osoita: 'Osoita!', ilme: 'Tee ilme!' }[tapa];
  const kuva = { kasi: 'hand', sormet: 'high-five', osoita: 'pointing', ilme: 'drama-masks' }[tapa]!;
  return (
    <motion.div key={n} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="varjo flex flex-col items-center gap-4 text-center font-display font-extrabold">
      {n > 0 ? (
        <div className="text-[10rem] leading-none @3xl:text-[19rem]">{n}</div>
      ) : (
        <>
          <Ikoni n={kuva} className="h-40 w-40 @3xl:h-72 @3xl:w-72" />
          <div className="text-4xl @3xl:text-8xl">{teksti}</div>
        </>
      )}
    </motion.div>
  );
}

/** Saunamittari ruudun oikealla puolella koko korkeudeltaan, vihje ja ohje vasemmalla. */
const Mittaritila = ({ mittari, children }: { mittari: ReactNode; children: ReactNode }) => (
  <div className="grid w-full max-w-[90rem] flex-1 items-center gap-6 @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @3xl:gap-10">
    <div className="flex flex-col items-center gap-5">{children}</div>
    <div className="mx-auto h-[calc(var(--tvh,1vh)*62)] w-full max-w-4xl">{mittari}</div>
  </div>
);
const viisarit = (arvaukset: { uid: string; n: number }[], { g, leirit }: C) => arvaukset.map((a) => ({ n: a.n, nimi: g.players[a.uid]?.name, color: leirit[g.players[a.uid]?.team ?? '']?.color ?? '#fff' }));
const Kohtamerkki = () => <span aria-hidden className="mr-1 inline-block h-5 w-5 rounded-full border-4 border-[#ffd34d] bg-[#2a180c] align-middle @3xl:h-7 @3xl:w-7" />;

// ---------- kartta ----------

type Merkki = { uid: string; team: string; at: [number, number]; km: number };

/** Lopussa kartta lähenee oikeaan paikkaan, ja viivat kertovat, kuinka kauas kukin osui. Koko liike kestää alle puolitoista sekuntia. */
function Karttatehtava({ c: { v, g, leirit } }: { c: C }) {
  const reveal = v.kind === 'l-kartta-reveal';
  const pysty = v.map === 'suomi';
  const merkit = ((v.merkit ?? []) as Merkki[]).slice().sort((a, b) => a.km - b.km);
  const [mw, mh] = karttaKoko(v.map);
  const oikea = karttaPiste(v.map, v.at ?? [0, 0]);
  // lähennys: kaikki merkit pysyvät ruudussa, mutta enintään kolminkertainen
  const kauas = Math.max(0.12, ...merkit.map((m) => { const [x, y] = karttaPiste(v.map, m.at); return Math.max(Math.abs(x - oikea[0]) / mw, Math.abs(y - oikea[1]) / mh) * 2.5; }));
  const zoom = reveal ? Math.min(3, Math.max(1, 1 / kauas)) : 1;
  const koko = (pysty ? 1 : 0.6) / Math.sqrt(zoom);
  return (
    <div className={`flex w-full flex-1 items-center justify-center ${pysty ? 'flex-row gap-14' : 'flex-col gap-4'}`}>
      <div className={pysty ? 'flex max-w-[44%] flex-col items-center gap-5 text-center' : 'flex items-center gap-5'}>
        {reveal ? <Vastaus tiivis kuva={v.pic}>{v.name}</Vastaus> : (
          <>
            <Kuvakortti kuva={v.pic} koko={pysty ? 'h-28 w-28 @3xl:h-40 @3xl:w-40' : 'h-12 w-12 @3xl:h-16 @3xl:w-16'} className={pysty ? '!p-6' : ''} />
            <div>
              <h1 className={`varjo leading-tight font-extrabold text-balance ${pysty ? 'text-3xl @3xl:text-5xl' : 'text-2xl @3xl:text-4xl'}`}>Missä on {v.name}?</h1>
              <p className="varjo mt-1 text-base font-medium text-white/90 @3xl:text-xl">Lapset valitsevat kolmesta alueesta.</p>
            </div>
          </>
        )}
        {reveal && merkit.length > 0 && (
          <ol className={pysty ? 'flex w-full max-w-md flex-col gap-1.5' : 'flex flex-wrap gap-2'}>
            {merkit.slice(0, pysty ? 5 : 4).map((m) => (
              <li key={m.uid} className="flex items-center justify-between gap-4 rounded-full bg-black/50 px-4 py-1 text-lg font-bold @3xl:text-2xl"><span style={{ color: leirit[m.team]?.color }}>{g.players[m.uid]?.name}</span><b className="tabular-nums">{luku(Math.round(m.km))} km</b></li>
            ))}
          </ol>
        )}
      </div>
      <Kartta map={v.map} zoom={zoom} center={v.at ?? null} className={pysty ? 'h-[calc(var(--tvh,1vh)*62)] w-auto' : 'max-h-[calc(var(--tvh,1vh)*50)] w-full max-w-6xl'}>
        {reveal && (
          <>
            {merkit.map((m) => {
              const [x1, y1] = karttaPiste(v.map, m.at);
              return <motion.line key={m.uid} x1={oikea[0]} y1={oikea[1]} initial={{ x2: oikea[0], y2: oikea[1] }} animate={{ x2: x1, y2: y1 }} transition={{ delay: 0.55, duration: 0.6, ease: 'easeOut' }} stroke={leirit[m.team]?.color} strokeWidth={9 * koko} strokeLinecap="round" />;
            })}
            {merkit.map((m) => <Nasta key={m.uid} map={v.map} at={m.at} color={leirit[m.team]?.color ?? '#fff'} r={20 * koko} />)}
            <Nasta map={v.map} at={v.at} color="#7fe0a8" r={32 * koko} />
          </>
        )}
      </Kartta>
    </div>
  );
}

// ---------- lähimmäs ----------

/** Oikea luku juoksee ylös noin sekunnissa. Se ohittaa pienemmät arvaukset, ja lopuksi lähin jää valoon. */
function LahinTulos({ c: { v, g, leirit } }: { c: C }) {
  const arvaukset = (v.arvaukset as { uid: string; n: number }[]).slice().sort((a, b) => a.n - b.n);
  const [nyt, setNyt] = useState<number | null>(useAnimaatiot() ? 0 : null);
  const valmis = nyt === null || nyt >= v.answer;
  const lahimmat = v.lahimmat as string[];
  const pitkia = arvaukset.some((a) => luku(a.n).length > 6);
  const rivi = arvaukset.length <= 6 ? arvaukset.length : Math.min(8, Math.ceil(arvaukset.length / 2));
  return (
    <>
      <Ohje>{v.prompt}</Ohje>
      <Vastaus tiivis><span className="font-display text-[1.3em] tabular-nums"><Nousu n={v.answer} muoto={luku} kesto={1} onMuutos={setNyt} /></span> {v.unit}</Vastaus>
      <div className="grid w-full max-w-7xl gap-2 pt-5 @3xl:gap-4" style={{ gridTemplateColumns: `repeat(${Math.max(1, rivi)}, minmax(0, 1fr))` }}>
        {arvaukset.map((a) => {
          const voitti = valmis && lahimmat.includes(a.uid);
          const ohi = !voitti && (valmis || a.n < (nyt ?? 0));
          const veikkaajat = Object.entries(v.vedot as Record<string, string>).filter(([, x]) => x === a.uid).map(([u]) => u);
          return (
            <div key={a.uid} className={`relative rounded-2xl px-2 py-2 text-center transition-all duration-300 ${voitti ? 'z-10 scale-105 text-muste shadow-xl' : 'bg-black/55'} ${ohi ? 'translate-y-2 opacity-75' : ''}`} style={voitti ? { background: leirit[g.players[a.uid]?.team ?? '']?.color ?? '#fff1dc' } : undefined}>
              {voitti && <Ikoni n="laurels" className="absolute -top-12 left-1/2 h-14 w-14 -translate-x-1/2 text-white" />}
              <div className="truncate text-lg font-bold @3xl:text-2xl" style={voitti ? undefined : { color: leirit[g.players[a.uid]?.team ?? '']?.color }}>{g.players[a.uid]?.name}</div>
              <div className={`font-extrabold whitespace-nowrap ${pitkia ? 'text-lg tabular-nums @3xl:text-[1.7rem]' : 'font-display text-2xl @3xl:text-4xl'}`}>{luku(a.n)}</div>
              <div className={`text-base font-extrabold @3xl:text-2xl ${valmis ? '' : 'invisible'}`}>+{(v.lahella as Record<string, number>)?.[a.uid] ?? 0} p</div>
              {veikkaajat.length > 0 && <div className="mt-1 text-sm leading-tight font-semibold @3xl:text-lg">Veikkasi: {veikkaajat.map((u) => g.players[u]?.name).join(', ')}</div>}
            </div>
          );
        })}
      </div>
    </>
  );
}

// ---------- näkymät ----------

function Nakyma(c: C) {
  const { v, g, leirit, aika } = c;
  switch (v.kind) {
    case 'l-harakka-look':
      return (<><Otsikko>Katsokaa tarkasti!</Otsikko><Tavarat items={v.items} /></>);
    case 'l-harakka-ask':
      return (<><Otsikko>{v.kysymys}</Otsikko><Tavarat items={v.items} varas /><Ohje>{HARAKKA_OHJE[v.laji as HarakkaLaji]} Vastatkaa omasta puhelimesta.</Ohje></>);
    case 'l-harakka-reveal': {
      const x = v.options[v.correct] as Kuva;
      return (
        <div className="relative flex flex-col items-center">
          <div className="relative mt-16">
            <motion.div initial={{ x: -160, y: -60, opacity: 0 }} animate={{ x: 0, y: 0, opacity: 1 }} transition={{ duration: 0.45, ease: 'easeOut' }} className="absolute -top-28 left-2 z-20 @3xl:-top-36"><Ikoni n="raven" className="h-32 w-32 text-[#0b171f] @3xl:h-40 @3xl:w-40" /></motion.div>
            <Vastaus lahikuva={<span className="flex gap-3">{x.e.split(' ').map((e, i) => <Ikoni key={i} n={e} className="h-24 w-24 @3xl:h-40 @3xl:w-40" />)}</span>} lisa={HARAKKA_TEKI[v.laji as HarakkaLaji]}>{x.n}</Vastaus>
          </div>
        </div>
      );
    }

    case 'l-visa-question':
    case 'l-visa-reveal': {
      const ok = v.correct as { kids: number; adults: number } | undefined;
      // sekatiimissä on molempia: silloin tiimin nimi ei kerro, kenen kysymys on
      const tiimit = (lapsi: boolean) => g.teams.filter((x) => Object.values(g.players).some((p) => p.team === x.id && onLapsi(p, g.teams) === lapsi));
      const [lapset, aikuiset] = [tiimit(true), tiimit(false)];
      const nimilla = !g.yksin && !lapset.some((x) => aikuiset.includes(x));
      // lapsen kysymys näkyy vain, jos joku pelaa lapsena; lapsi voi olla myös aikuisten leirissä
      const lapsia = Object.values(g.players).some((p) => onLapsi(p, g.teams));
      const aikuisia = Object.values(g.players).some((p) => !onLapsi(p, g.teams));
      const napattu = (v.kokeessa ?? []) as string[];
      return (
        <>
          <div className="varjo flex items-center gap-3 text-center font-display text-xl font-extrabold @3xl:text-4xl">
            {napattu.length > 0 && <Haamu className="h-12 w-12" />}
            {napattu.length > 0 ? `Kummitus nappasi: ${jaNimet(napattu, leirit)}` : v.kummitus && v.oikein?.length ? `Oikein: ${jaNimet(v.oikein, leirit)}` : v.topic}
          </div>
          {!(lapsia && aikuisia) ? <YhteinenKysymys tiivis={v.kummitus} q={lapsia ? v.kids : v.adults} correct={lapsia ? ok?.kids : ok?.adults} /> : <div className="grid w-full max-w-[100rem] gap-4 @3xl:grid-cols-2">
            <Tasopaneeli tiivis={v.kummitus} otsikko={nimilla ? luettele(lapset.map((x) => x.name)) : 'Lapset'} color={(nimilla && lapset[0]?.color) || '#ffb931'} q={v.kids} correct={ok?.kids} />
            <Tasopaneeli tiivis={v.kummitus} otsikko={nimilla ? luettele(aikuiset.map((x) => x.name)) : 'Aikuiset'} color={(nimilla && aikuiset[0]?.color) || '#58cbe0'} q={v.adults} correct={ok?.adults} />
          </div>}
        </>
      );
    }

    case 'l-suurennus': {
      const osuus = aika && aika.kesto > 0 ? aika.kulunut / aika.kesto : 0;
      return (
        <div className="flex w-full max-w-7xl items-center justify-center gap-20">
          <Linssi e={v.e} kuva={v.kuva} kohta={v.kohta} osuus={osuus} />
          <div className="varjo flex max-w-xl flex-col gap-5">
            <h1 className="text-3xl leading-tight font-extrabold @3xl:text-6xl">Mikä tämä on?</h1>
            <p className="font-display text-4xl font-extrabold tabular-nums @3xl:text-7xl">{suurennusPisteet(aika?.kulunut ?? 0, aika?.kesto ?? 1)}<span className="ml-3 font-sans text-xl font-bold @3xl:text-3xl">pistettä</span></p>
            <p className="text-lg font-medium text-white/90 @3xl:text-2xl">Kuva loittonee koko ajan. Mitä aiemmin lukitsette oikean vastauksen, sitä enemmän pisteitä. Lukittua ei voi vaihtaa.</p>
          </div>
        </div>
      );
    }
    case 'l-suurennus-reveal': {
      const x = v.options[v.correct] as Kuva;
      const luk = v.lukitukset as Record<string, { n: number; pisteet: number }>;
      return (
        <>
          <Vastaus kuva={x.e} lahikuva={onLahikuva(v.kuva) && <Lahikuva id={v.kuva} className="h-40 w-40 rounded-2xl @3xl:h-72 @3xl:w-72" />}>{x.n}</Vastaus>
          <div className="flex max-w-6xl flex-wrap justify-center gap-2">
            {Object.entries(luk).map(([u, l]) => (
              <Laite key={u} p={g.players[u]} leirit={leirit}>
                <span className={l.n === v.correct ? 'font-extrabold' : 'line-through opacity-60'}>{l.n === v.correct ? `+${l.pisteet}` : v.options[l.n].n}</span>
              </Laite>
            ))}
          </div>
        </>
      );
    }

    case 'l-kartta-question':
    case 'l-kartta-reveal':
      return <Karttatehtava c={c} />;

    case 'l-lahin-guess':
      return (<><Otsikko>{v.prompt}</Otsikko><Ohje>Jokainen laite arvaa salaa oman lukunsa. Sitten veikataan, kuka osui lähimmäksi.{v.lapsilla ? ' Lapset arvaavat kapeammalta väliltä.' : ''}</Ohje></>);
    case 'l-lahin-bet':
      return (
        <>
          <Ohje>{v.prompt}</Ohje>
          <Otsikko>Kuka arvasi lähimmäksi?</Otsikko>
          <div className="flex max-w-6xl flex-wrap justify-center gap-4">
            {(v.arvaajat as string[]).map((u, i) => (
              <motion.div key={u} initial={{ rotateY: 90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ delay: 0.08 * i }} className="grid min-w-44 place-items-center gap-1 rounded-2xl px-5 py-5 text-muste shadow-xl" style={{ background: leirit[g.players[u]?.team ?? '']?.color }}>
                <span className="text-xl font-extrabold @3xl:text-3xl">{g.players[u]?.name}</span>
                <Ikoni n="padlock" className="h-10 w-10 opacity-70" />
              </motion.div>
            ))}
          </div>
          <Ohje>Luvut paljastuvat vasta veikkausten jälkeen.</Ohje>
        </>
      );
    case 'l-lahin-reveal':
      return <LahinTulos c={c} />;

    case 'l-askel': {
      const valitsijat = v.valitsijat as Record<string, string>;
      return (
        <>
          <Otsikko>Montako askelta?</Otsikko>
          <Ohje>Oikein vastanneet valitsevat salaa 1, 2 tai 3 askelta, ja tiimin enemmistö päättää. Jos kaksi tiimiä valitsee saman määrän, kummitus kuulee askeleet, ja ne jäävät paikalleen.</Ohje>
          <div className="flex flex-wrap justify-center gap-3">
            {(v.oikein as string[]).map((id) => (
              <div key={id} className="lasi px-5 py-2 text-center">
                <div className="font-display text-xl font-extrabold @3xl:text-3xl" style={{ color: leirit[id].color }}>{leirit[id].name}</div>
                <div className="text-base font-semibold text-white/85 @3xl:text-xl">{valitsijat[id] ? 'Valitsevat yhdessä' : 'Ottaa yhden askeleen'}</div>
              </div>
            ))}
          </div>
        </>
      );
    }
    case 'l-askel-reveal': {
      const valinnat = v.valinnat as Record<string, number>;
      const liikkui = v.liikkui as Record<string, number>;
      return (
        <>
          <div className="flex flex-wrap justify-center gap-5">
            {Object.keys(valinnat).map((id, i) => (
              <motion.div key={id} initial={{ rotateY: 90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ delay: 0.1 + i * 0.2, duration: 0.35 }} className="lasi flex w-56 flex-col items-center gap-1 px-5 py-4 text-center @3xl:w-72">
                <div className="font-display text-xl font-extrabold @3xl:text-3xl" style={{ color: leirit[id].color }}>{leirit[id].name}</div>
                <div className="font-display text-6xl font-extrabold @3xl:text-8xl">{valinnat[id]}</div>
                <div className={`text-lg leading-tight font-extrabold @3xl:text-3xl ${liikkui[id] ? 'text-good' : 'text-accent2'}`}>{liikkui[id] ? `Etenee ${liikkui[id] === 1 ? 'askeleen' : `${liikkui[id]} askelta`}` : 'Sama valinta: jää paikalleen'}</div>
              </motion.div>
            ))}
          </div>
        </>
      );
    }
    case 'l-koe':
      return (
        <>
          <Pilleri>{jaNimet(v.kokeessa, leirit)}: läpäiskää koe, niin pääsette pakoon!</Pilleri>
          <Otsikko>{v.laji === 'arkku' ? 'Seuratkaa arkkua, jossa kummitus on!' : 'Missä ikkunassa kummitus ei käy?'}</Otsikko>
          {v.laji === 'arkku' ? <Arkkukoe alku={v.alku} vaihdot={v.vaihdot} /> : <Ikkunakoe jono={v.jono} />}
        </>
      );
    case 'l-koe-reveal':
      return (
        <>
          {v.laji === 'arkku' ? (
            <div className="flex gap-10">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="relative text-center">
                  {i === v.correct && <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: -70, opacity: 1 }} transition={{ duration: 0.8 }} className="absolute inset-x-0 top-0 z-10 grid place-items-center"><Haamu className="h-28 w-28" /></motion.div>}
                  <Ikoni n={i === v.correct ? 'open-chest' : 'locked-chest'} className="h-32 w-32 text-[#e7b25a]" />
                  <div className="font-display text-3xl font-extrabold">{'ABCD'[i]}</div>
                </div>
              ))}
            </div>
          ) : (
            <Ikkunat kirjaimet oikea={v.correct} />
          )}
          <div className="flex flex-col gap-1">
            {Object.entries(v.selvisi as Record<string, boolean>).map(([id, ok]) => (
              <p key={id} className="varjo text-center text-xl font-extrabold @3xl:text-3xl"><span style={{ color: leirit[id].color }}>{leirit[id].name}</span>: {ok ? 'pääsivät pakoon!' : 'askel taaksepäin'}</p>
            ))}
          </div>
        </>
      );
    case 'l-pako-loppu':
      return (
        <>
          <Otsikko>{jaNimet(v.voittajat, leirit)} {v.ulkona ? 'pääsivät ulos!' : 'pääsivät pisimmälle!'}</Otsikko>
          <Ohje>{v.ulkona ? 'Ovi narahti auki, ja kummitus jäi mökkiin.' : 'Aamu koitti, ja kummitus katosi.'}</Ohje>
        </>
      );

    case 'l-eniten-vote':
    case 'l-eniten-reveal': {
      const reveal = v.kind === 'l-eniten-reveal';
      const valitut = (v.valitut ?? []) as string[];
      const h = v.henkilot as { id: string; name: string; team: string }[];
      const nakyvat = reveal ? h.filter((x) => v.aanet[x.id]).sort((a, b) => v.aanet[b.id].length - v.aanet[a.id].length) : h;
      return (
        <>
          <Otsikko>Kuka meistä {v.prompt}</Otsikko>
          <div className={`flex max-w-6xl flex-wrap items-stretch justify-center gap-3 @3xl:gap-4 ${valitut.length ? 'pt-8' : ''}`}>
            {nakyvat.map((x, i) => {
              const voitti = valitut.includes(x.id);
              return (
                <motion.div key={x.id} initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: voitti ? 1.06 : 1, opacity: reveal && !voitti ? 0.85 : 1 }} transition={{ delay: 0.05 * i }} className="relative flex flex-col items-center justify-center gap-2 rounded-3xl px-6 py-4 text-muste shadow-xl" style={{ background: leirit[x.team].color }}>
                  {voitti && <Ikoni n="crown" className="absolute -top-9 h-14 w-14 text-white drop-shadow-lg" />}
                  <span className="text-xl font-extrabold @3xl:text-4xl">{x.name}</span>
                  {reveal && (
                    <span className="flex max-w-96 flex-wrap justify-center gap-1.5">
                      {(v.aanet[x.id] as string[]).map((u) => <span key={u} className="rounded-full bg-black/80 px-3 py-0.5 text-base font-bold @3xl:text-2xl" style={{ color: leirit[g.players[u]?.team ?? '']?.color }}>{g.players[u]?.name}</span>)}
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
          <Ohje>{reveal ? (valitut.length ? 'Enemmistön kanssa samaa mieltä olleet saavat pisteet.' : 'Kaikki olivat eri mieltä, joten pisteitä ei tule.') : 'Äänestäkää sitä, jota uskotte muidenkin äänestävän. Itseäänkin saa äänestää.'}</Ohje>
        </>
      );
    }

    case 'l-mittari-clue':
      return (
        <Mittaritila mittari={<Saunamittari leve odottaa ala={v.ala} yla={v.yla} className="h-full w-full" />}>
          <Laite p={g.players[v.uid]} leirit={leirit} big />
          <Otsikko>keksii vihjeen salaiseen kohtaan</Otsikko>
          <Ohje>Vihje voi olla mikä tahansa asia, joka sopii juuri siihen kohtaan mittaria. Sen saa sanoa ääneen tai kirjoittaa.</Ohje>
        </Mittaritila>
      );
    case 'l-mittari-guess':
    case 'l-mittari-reveal': {
      const reveal = v.kind === 'l-mittari-reveal';
      return (
        <Mittaritila
          mittari={<Saunamittari leve odottaa={!reveal} ala={v.ala} yla={v.yla} kohta={reveal ? v.kohta : undefined} viisarit={reveal ? viisarit(v.arvaukset, c) : []} className="h-full w-full" />}
        >
          <Pilleri>{g.players[v.uid]?.name} {v.aaneen && !reveal ? 'sanoo vihjeen ääneen' : 'antoi vihjeen'}</Pilleri>
          <div className={`kortti w-full px-6 py-5 text-center font-extrabold text-balance ${reveal ? 'text-2xl @3xl:text-4xl' : 'text-3xl @3xl:text-5xl'}`}>{v.vihje || (v.aaneen ? (reveal ? 'Vihje sanottiin ääneen' : 'Kuunnelkaa!') : 'Ei vihjettä')}</div>
          <Ohje>{reveal ? <><Kohtamerkki /> Salainen kohta. Mitä lähempänä oma arvaus on, sitä enemmän pisteitä.</> : 'Mihin kohtaan mittaria vihje kuuluu? Vetäkää mittaria omasta puhelimesta.'}</Ohje>
        </Mittaritila>
      );
    }

    case 'l-sutkaus-write':
      return (<><Otsikko>{v.prompt}</Otsikko><Ohje>Jokainen kirjoittaa hauskimman vastauksensa.</Ohje></>);
    case 'l-sutkaus-vote':
    case 'l-sutkaus-reveal': {
      const reveal = v.kind === 'l-sutkaus-reveal';
      const o = v.options as { id: string; text: string; teams?: string[] }[];
      // isot leirit: jokainen laite kirjoittaa, joten kortteja voi olla paljon
      const tiivis = o.length > 6;
      // kaksi korttiriviä, pitkä kysymys ja pisterivi eivät mahdu isoina samaan ruutuun
      const matala = !tiivis && o.length > 3;
      const aania = (id: string) => (v.aanet?.[id] ?? []).length as number;
      const eniten = Math.max(1, ...o.map((x) => aania(x.id)));
      const paras = (id: string) => aania(id) === eniten;
      return (
        <>
          <Otsikko pieni={tiivis || matala}>{v.prompt}</Otsikko>
          <div className={`grid w-full max-w-7xl items-stretch ${reveal ? 'pt-6 @3xl:pt-8' : ''} ${tiivis ? 'grid-cols-2 gap-3 @3xl:grid-cols-4' : matala ? 'gap-3 @3xl:grid-cols-3' : 'gap-5 @3xl:grid-cols-3'}`}>
            {o.map((o, i) => (
              <motion.div key={o.id} initial={{ opacity: 0, y: reveal ? 0 : 30, rotate: 0 }} animate={{ opacity: reveal && !paras(o.id) ? 0.7 : 1, y: 0, scale: reveal && paras(o.id) ? 1.05 : 1, rotate: [-1.6, 1, -0.8][i % 3] }} transition={{ delay: reveal ? 0 : i * 0.08, duration: 0.3 }} className={`kortti relative flex flex-col items-center justify-center text-center ${tiivis ? 'min-h-24 gap-2 p-3' : matala ? 'min-h-28 gap-2 p-4' : 'min-h-44 gap-4 p-6'} ${reveal && paras(o.id) ? 'z-10 outline-8 outline-accent' : ''}`}>
                {reveal && paras(o.id) && <Ikoni n="crown" className="absolute -top-9 left-1/2 h-12 w-12 -translate-x-1/2 text-accent drop-shadow-lg @3xl:-top-12 @3xl:h-16 @3xl:w-16" />}
                <div className={`my-auto leading-tight font-extrabold text-balance ${tiivis ? 'text-lg @3xl:text-2xl' : matala ? 'text-xl @3xl:text-3xl' : 'text-2xl @3xl:text-4xl'}`}>{o.text}</div>
                {reveal && (
                  <div className={`flex flex-wrap items-center justify-center font-bold ${tiivis || matala ? 'gap-2 text-sm @3xl:text-lg' : 'gap-3 text-lg @3xl:text-2xl'}`}>
                    <span className="rounded-full px-4 py-1" style={{ background: leirit[o.teams![0]].color }}>{leirit[o.teams![0]].name}</span>
                    {(v.aanet[o.id] ?? []).length} ääntä{v.taysosuma === o.id ? ', täysosuma!' : ''}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          {!reveal && <Ohje>Äänestäkää hauskinta. Omaa ei voi valita.</Ohje>}
        </>
      );
    }

    case 'l-huijari-read':
      return <Tehtava kuva="spy" otsikko="Katsokaa tehtävä salaa">Yksi laitteista on huijari. Se ei tiedä tehtävää, vaan yrittää matkia muita.</Tehtava>;
    case 'l-huijari-act':
      return (<><Laskuri tapa={v.tapa} /><Ohje>Pysykää asennossa ja katsokaa toisianne!</Ohje></>);
    case 'l-huijari-vote':
      return <Tehtava kuva="domino-mask" otsikko="Kuka näytti huijarilta?">Kysykää toisiltanne, mutta älkää paljastako tehtävää! Se kerrotaan vasta äänestyksen jälkeen.</Tehtava>;
    case 'l-huijari-reveal':
      return (
        <>
          <Vastaus otsikko="Huijari oli" kuva="spy" lisa={v.kiinni ? 'Jäi kiinni!' : 'Pääsi pakoon!'}>{g.players[v.huijari]?.name}</Vastaus>
          <div className="lasi flex max-w-5xl items-center gap-5 px-6 py-3 text-xl leading-tight font-bold @3xl:text-4xl"><Ikoni n={v.pic} className="h-14 w-14 shrink-0 @3xl:h-20 @3xl:w-20" /><span><span className="block text-base font-semibold text-accent @3xl:text-2xl">Muiden tehtävä oli</span>{v.task}</span></div>
          <Ohje>Huijaria epäilivät: {(v.aanet[v.huijari] ?? []).map((u: string) => g.players[u]?.name).join(', ') || 'ei kukaan'}</Ohje>
        </>
      );

    case 'l-keskitie-place':
    case 'l-keskitie-reveal': {
      const reveal = v.kind === 'l-keskitie-reveal';
      return (
        <Mittaritila
          mittari={<Saunamittari leve odottaa={!reveal} ala={v.ala} yla={v.yla} kohta={reveal ? v.keski : undefined} viisarit={reveal ? viisarit(v.merkit, c) : []} className="h-full w-full" />}
        >
          <Kuvakortti kuva={v.esine.e} koko="h-20 w-20 @3xl:h-28 @3xl:w-28" className="!p-5" />
          <Otsikko pieni={reveal}>{v.esine.n}</Otsikko>
          <Ohje>{reveal ? (v.osuma.length ? <><Kohtamerkki /> Kaikkien keskikohta. Lähimpänä: <b>{luettele((v.osuma as string[]).map((u) => g.players[u]?.name))}</b></> : 'Merkkejä ei tullut.') : 'Laittakaa tavara mittariin salaa. Mitä lähempänä muita, sitä enemmän pisteitä.'}</Ohje>
        </Mittaritila>
      );
    }
    default:
      return <UudetNakyma {...c} />;
  }
}

/** Pelin alku: tunnuskuva auringon edessä, nimi ja kolme vaihetta. */
export function LeiriIntro({ mode, round, total, plan }: { mode: LeiriModeId; round: number; total: number; plan: readonly PlanItem[] }) {
  const k = kokoelmaOf(plan);
  return (
    <div className="grid flex-1 items-center gap-10 @3xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <motion.div initial={{ y: 70, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }} className="mx-auto hidden aspect-square w-full max-w-[27rem] @3xl:block">
        <PeliTunnus m={mode} className="h-full w-full" />
      </motion.div>
      <div className="flex flex-col gap-7">
        <div className="varjo">
          {total > 1 && <div className="mb-2 text-xl font-bold text-white/85 @3xl:text-2xl">{k ? <>{t.kokoelmat[k.id].nimi}, {t.host.osa(round, total).toLocaleLowerCase('fi')}: <span className="text-accent">{t.kokoelmat[k.id].osat[round]}</span></> : t.common.round(round, total)}</div>}
          <h1 className={`font-display leading-[1.05] font-extrabold hyphens-none ${t.modes[mode].name.length > 14 ? 'text-3xl @3xl:text-5xl' : 'text-4xl @3xl:text-6xl'}`}>{t.modes[mode].name}</h1>
        </div>
        <ol className="flex flex-col gap-3">
          {t.ohjeet[mode].map(([kuva, teksti], i) => (
            <motion.li key={i} initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 + i * 0.45, duration: 0.5 }} className="lasi flex items-center gap-5 px-4 py-3">
              <span className="kortti grid h-16 w-16 shrink-0 place-items-center @3xl:h-20 @3xl:w-20"><Ikoni n={kuva} className="h-11 w-11 @3xl:h-14 @3xl:w-14" /></span>
              <span className="text-lg leading-snug font-bold text-balance @3xl:text-[1.7rem] @3xl:leading-tight">{teksti}</span>
            </motion.li>
          ))}
        </ol>
        {(TUPLAPELIT.includes(mode) || mode === 'huijari') && <p className="varjo text-base font-bold text-white/90 @3xl:text-xl">{TUPLAPELIT.includes(mode) ? t.lisapisteet.ohje : t.lisapisteet.ohjeHuijari}</p>}
      </div>
    </div>
  );
}

// ---------- tilanne ja loppu ----------

/** Yhteispelin tulos: montako onnistui. */
const YhteisRivi = ({ x, iso = false }: { x: Yhteistulos; iso?: boolean }) => (
  <Pop className="flex">
    <div className={`kortti flex items-center ${iso ? 'gap-8 px-10 py-6' : 'gap-4 px-5 py-2'}`}>
      <PeliTunnus m={x.mode} className={iso ? 'h-24 w-24 @3xl:h-36 @3xl:w-36' : 'h-10 w-10'} />
      <div>
        <div className={`font-extrabold ${iso ? 'text-xl @3xl:text-3xl' : 'text-lg'}`}>{t.yhteistulos[x.mode as keyof typeof t.yhteistulos]}</div>
        <div className={`font-display leading-none font-extrabold tabular-nums ${iso ? 'text-6xl @3xl:text-8xl' : 'text-2xl'}`}>{x.n}/{x.max}</div>
      </div>
    </div>
  </Pop>
);

/** Yhteispeli: ei järjestystä, vaan kaikkien yhteinen tulos. */
export function YhteisTilanne({ rows, peli, next, loppu = false, muistot }: { rows: Yhteistulos[]; peli?: string; next?: string; loppu?: boolean; muistot?: ReactNode }) {
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center gap-8 pt-2">
      {loppu && rows.some((x) => x.n > 0) && <Ilotulitus varit={['#ffb931', '#58cbe0', '#fff1c4']} koko={1.6} />}
      <h1 className={`varjo text-center leading-tight font-extrabold text-balance ${loppu ? 'font-display text-3xl @3xl:text-6xl' : 'text-3xl @3xl:text-5xl'}`}>{loppu ? (rows.every((x) => x.n === x.max) ? 'Täydellinen yhteispeli!' : 'Hyvin pelattu yhdessä!') : `${peli}: yhteinen tulos`}</h1>
      <div className="flex flex-wrap justify-center gap-5">{rows.map((x, i) => <YhteisRivi key={i} x={x} iso={rows.length < 3} />)}</div>
      {muistot}
      {next && <Pilleri>Seuraavaksi: {next}</Pilleri>}
    </div>
  );
}

/** Omat pisteet: jokainen pelaaja omana rivinään. */
export function HenkiloTilanne({ rows, yhteiset = [], peli, next, loppu = false, muistot }: { muistot?: ReactNode; rows: HenkiloRow[]; /** illan yhteispelit */ yhteiset?: Yhteistulos[]; peli?: string; next?: string; loppu?: boolean }) {
  const max = Math.max(1, ...rows.map((r) => r.score));
  const voittajat = rows.filter((r) => r.rank === 1 && r.score > 0);
  const nimet = voittajat.map((r) => r.name);
  const otsikko = !loppu ? `${peli}: tulokset`
    : !nimet.length || nimet.length === rows.length || nimet.length > 4 ? 'Tasapeli!'
    : `${nimet.length > 1 ? `${nimet.slice(0, -1).join(', ')} ja ${nimet.at(-1)}` : nimet[0]} ${nimet.length > 1 ? 'voittavat!' : 'voittaa!'}`;
  // yli seitsemän pelaajaa kahteen palstaan
  const palstat = rows.length > 7 ? 2 : 1;
  const tiivis = rows.length > 5 * palstat;
  return (
    <div className="relative flex flex-1 flex-col justify-center gap-6 pt-2">
      {loppu && voittajat.length > 0 && <Ilotulitus varit={voittajat.map((r) => AVATARS[r.avatar] ?? '#ffb931').concat('#fff1c4')} koko={1.6} />}
      <h1 className={`varjo text-center leading-tight font-extrabold text-balance ${loppu ? 'font-display text-3xl @3xl:text-6xl' : 'text-3xl @3xl:text-5xl'}`}>{otsikko}</h1>
      <div className={`relative mx-auto grid w-full gap-x-5 ${tiivis ? 'gap-y-1.5' : 'gap-y-2.5'} ${palstat > 1 ? 'max-w-7xl grid-flow-col grid-cols-2' : 'max-w-4xl'}`} style={palstat > 1 ? { gridTemplateRows: `repeat(${Math.ceil(rows.length / 2)}, auto)` } : undefined}>
        {rows.map((r, i) => (
          <Pop key={r.uid} delay={0.1 + i * 0.07} className="flex min-w-0">
            <div className={`relative flex w-full min-w-0 items-center gap-4 overflow-hidden rounded-2xl bg-black/50 px-4 ${tiivis ? 'py-1' : 'py-2'} ${loppu && r.rank === 1 && r.score > 0 ? 'outline-4 -outline-offset-4 outline-accent' : ''}`}>
              <motion.span aria-hidden className="absolute inset-y-0 left-0 bg-white/12" initial={{ width: 0 }} animate={{ width: `${(r.score / max) * 100}%` }} transition={{ duration: 1.2, delay: 0.3 }} />
              <span className="relative w-10 shrink-0 text-right font-display text-xl font-extrabold tabular-nums text-white/80 @3xl:text-2xl">{r.rank}.</span>
              <span className="relative shrink-0"><Avatar id={r.avatar} name={r.name} size={tiivis ? 'sm' : 'md'} /></span>
              <span className="relative min-w-0 flex-1 truncate text-xl font-extrabold @3xl:text-3xl">{r.name}</span>
              <span className="relative font-display text-2xl font-extrabold tabular-nums @3xl:text-4xl"><Nousu n={r.score} muoto={luku} kesto={1.2} /></span>
            </div>
          </Pop>
        ))}
      </div>
      {yhteiset.length > 0 && <div className="flex flex-wrap items-center justify-center gap-3">{yhteiset.map((x, i) => <YhteisRivi key={i} x={x} />)}</div>}
      {muistot}
      {next && <div className="flex justify-center"><Pilleri>Seuraavaksi: {next}</Pilleri></div>}
    </div>
  );
}

/** Leirien lippusalot: mitä enemmän pisteitä, sitä korkeammalle lippu nousee. */
export function LeiriTilanne({ rows, next, loppu = false, muistot }: { rows: TeamRow[]; next?: string; loppu?: boolean; muistot?: ReactNode }) {
  const max = Math.max(1, ...rows.map((r) => r.score));
  // kolme leiriä vierekkäin väljästi; useampi mahtuu samalle riville kapeampina
  const monta = rows.length > 3;
  return (
    <div className="relative flex flex-1 flex-col justify-between gap-4 pt-2">
      {loppu && <Ilotulitus varit={rows.filter((r) => r.rank === 1).map((r) => r.color).concat('#fff1c4')} koko={1.6} />}
      <h1 className={`varjo text-center leading-tight font-extrabold text-balance ${loppu ? 'font-display text-3xl @3xl:text-6xl' : 'text-3xl @3xl:text-5xl'}`}>{loppu ? `${luettele(rows.filter((r) => r.rank === 1).map((r) => r.name))} voittavat!` : 'Tiimien tilanne'}</h1>
      <div className={`mx-auto grid w-full flex-1 items-end ${monta ? 'max-w-7xl gap-3' : 'max-w-5xl gap-6'}`} style={{ gridTemplateColumns: `repeat(${Math.max(1, rows.length)}, minmax(0, 1fr))` }}>
        {[...rows].sort((a, b) => a.id.localeCompare(b.id)).map((r, i) => (
          <div key={r.id} className="flex min-w-0 flex-col items-center">
            <div className={`relative w-full ${muistot ? 'h-[11.5rem]' : 'h-[19rem]'}`}>
              <div className="absolute bottom-0 left-1/2 h-full w-2.5 -translate-x-1/2 rounded-t-full bg-gradient-to-r from-[#f4e3c8] to-[#a98d6a]" />
              <motion.div className="absolute left-1/2" initial={{ bottom: 8 }} animate={{ bottom: 8 + (r.score / max) * (muistot ? 86 : 206) }} transition={{ duration: 1.6, delay: 0.3 + i * 0.2, ease: [0.3, 0.1, 0.2, 1] }}>
                <Lippu color={r.color} voitto={loppu && r.rank === 1} />
              </motion.div>
            </div>
            <div className="flex w-full flex-col items-center rounded-2xl bg-black/50 px-2 py-3" style={{ boxShadow: `inset 0 5px 0 ${r.color}` }}>
              <div className={`w-full text-center leading-tight font-extrabold break-words ${monta ? 'text-lg @3xl:text-2xl' : 'text-xl @3xl:text-3xl'}`} style={{ color: r.color }}>{r.name}</div>
              <div className="font-display text-3xl font-extrabold tabular-nums @3xl:text-5xl"><Nousu n={r.score} muoto={luku} kesto={1.6} /></div>
              <div className="text-center text-sm font-semibold text-white/85 @3xl:text-xl">{loppu ? (r.best ? `Vahvin: ${t.modes[r.best].name}` : ' ') : `+${luku(r.delta)} viime pelistä`}</div>
            </div>
          </div>
        ))}
      </div>
      {muistot}
      {next && <div className="flex justify-center"><Pilleri>Seuraavaksi: {next}</Pilleri></div>}
    </div>
  );
}
