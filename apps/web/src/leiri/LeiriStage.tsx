import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { onLeiriton, suurennusPisteet, tarvitseeLeirit, type GameState, type HenkiloRow, type Kuva, type LeiriModeId, type LevelQuestion, type TeamRow, type Yhteistulos } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Avatar, Pop } from '../components/ui.tsx';
import { AVATARS } from '../lib/shared.ts';
import { Arkkukoe, Haamu, Ikkunakoe, Ikkunat, Kaytava } from './kummitus.tsx';
import { TEEMAT } from './maisema.tsx';
import { jaNimet, Kuvakortti, luku, Ohje, Otsikko, Pilleri, Tehtava, type C, type V } from './palikat.tsx';
import { onTaysi, UudetNakyma } from './uudetStage.tsx';
import { Ikoni, Kartta, karttaPiste, Laite, leiritOf, Lippu, Mittari, Nasta, Paita, Piirros, Ilotulitus, Nousu } from './osat.tsx';

/** Leiripelien iso näyttö. Kaikki näkymät mahtuvat ruutuun ilman vieritystä; Stage lukee tekstit ääneen. */
export function LeiriStage({ view, game, aika }: { view: V; game: GameState; aika?: C['aika'] }) {
  // leirittömissä peleissä nimet ovat kaikilla samanvärisiä: leirit eivät vaikuta mihinkään
  const mode = game.plan[game.roundIndex]?.mode;
  const c: C = { v: view, g: game, leirit: mode && !tarvitseeLeirit(mode) ? {} : leiritOf(game.teams), aika };
  // koko ruudun kuvat: ei reunoja, ja pisteet näkyvät ylälaidan palkissa
  if (onTaysi(view)) return <UudetNakyma {...c} />;
  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex flex-1 flex-col items-center justify-center gap-6">
        <Nakyma {...c} />
      </div>
      {view.tulos && <Tulokset {...c} />}
      {view.saivat && mode && onLeiriton(mode) && <Saivat {...c} />}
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
  const rivit = v.tulos as { team: string; points: number; note?: string }[];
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
                {r.note && <span className="min-w-0 text-xs leading-tight text-white/85 @3xl:text-sm">{r.note}</span>}
              </div>
            </div>
          ) : (
          <div className="flex w-full min-w-0 items-center gap-3 rounded-2xl bg-black/50 px-3 py-2 @3xl:px-5 @3xl:py-3" style={{ boxShadow: `inset 0 -5px 0 ${leirit[r.team].color}` }}>
            <div className="min-w-0 flex-1">
              <div className="text-base font-bold @3xl:text-2xl" style={{ color: leirit[r.team].color }}>{leirit[r.team].name}</div>
              {r.note && <div className="text-sm leading-tight text-white/85 @3xl:text-base">{r.note}</div>}
            </div>
            <span className={`font-display text-xl font-extrabold @3xl:text-4xl ${r.points ? '' : 'text-white/45'}`}>+{r.points}</span>
          </div>
          )}
        </Pop>
      ))}
    </div>
  );
}

function Tavarat({ items, varas = false }: { items: Kuva[]; varas?: boolean }) {
  const cols = items.length <= 6 ? 3 : items.length <= 8 ? 4 : 5;
  return (
    <div className="relative">
      <div className="grid gap-3 @3xl:gap-4" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {items.map((x, i) => (
          <motion.div key={x.n} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.35 }}>
            <Kuvakortti kuva={x.e} nimi={x.n} koko="h-12 w-12 @3xl:h-20 @3xl:w-20" className="w-28 @3xl:w-48" />
          </motion.div>
        ))}
      </div>
      {varas && (
        <motion.div className="absolute top-0 z-10" initial={{ left: '-30%', top: '60%' }} animate={{ left: '120%', top: '-50%' }} transition={{ duration: 1.9, ease: 'easeInOut' }}>
          <Ikoni n="crow-dive" className="h-40 w-40 -scale-x-100 text-[#0b171f]" />
        </motion.div>
      )}
    </div>
  );
}

function Tasopaneeli({ otsikko, color, q, correct, tiivis = false }: { tiivis?: boolean; otsikko: string; color: string; q: LevelQuestion; correct?: number }) {
  return (
    <section className="lasi flex flex-col gap-3 overflow-hidden p-4 @3xl:p-5" style={{ boxShadow: `inset 0 6px 0 ${color}` }}>
      <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
        <span className="text-lg font-extrabold @3xl:text-2xl" style={{ color }}>{otsikko}</span>
        <span className="text-sm text-white/75 @3xl:text-lg">Nyt loistavat <b className="text-white">{q.star}</b></span>
      </div>
      <h2 className={`leading-tight font-extrabold text-balance ${tiivis ? 'text-lg @3xl:text-2xl' : 'text-xl @3xl:text-3xl'}`}>{q.prompt}</h2>
      <div className={`mt-auto grid gap-2 ${tiivis || q.pics ? 'grid-cols-2' : ''}`}>
        {q.options.map((o, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 rounded-xl px-3 py-1.5 text-base leading-tight font-bold @3xl:text-xl ${tiivis ? '' : '@3xl:py-2.5'} ${
              correct === undefined ? 'bg-white/14' : correct === i ? 'bg-paperi text-muste' : 'bg-white/6 text-white/45'
            }`}
          >
            {q.pics && <Ikoni n={q.pics[i]} className={tiivis ? 'h-8 w-8' : 'h-8 w-8 @3xl:h-12 @3xl:w-12'} />}
            {o}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Lähikuva, joka loittonee vaihe vaiheelta. */
/** Suurennus alussa ja lopussa: kuva loittonee tasaisesti koko vastausajan. */
const ZOOM_ALKU = 4.8;
const ZOOM_LOPPU = 1.1;
function Linssi({ e, kohta, osuus }: { e: string; kohta: [number, number]; osuus: number }) {
  // eksponentiaalinen loitonnus näyttää silmään tasaiselta
  const z = ZOOM_ALKU * (ZOOM_LOPPU / ZOOM_ALKU) ** Math.min(1, Math.max(0, osuus));
  return (
    <div className="relative shrink-0">
      <div className="absolute -bottom-12 -left-12 h-40 w-12 rotate-45 rounded-b-3xl bg-gradient-to-r from-[#8a5a33] to-[#5f3a1e]" />
      <div className="relative grid h-[27rem] w-[27rem] place-items-center overflow-hidden rounded-full border-[18px] border-[#d8a860] bg-paperi text-muste shadow-2xl">
        <motion.div initial={false} animate={{ scale: z }} transition={{ duration: 0.25, ease: 'linear' }} className="h-72 w-72" style={{ transformOrigin: `${kohta[0]}% ${kohta[1]}%` }}>
          <Ikoni n={e} className="h-full w-full" />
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

// ---------- näkymät ----------

function Nakyma(c: C) {
  const { v, g, leirit, aika } = c;
  const tahti = v.star ? leirit[v.star] : undefined;
  const Tahti = () => (tahti ? <span className="font-extrabold" style={{ color: tahti.color }}>{tahti.name}</span> : null);
  switch (v.kind) {
    case 'l-harakka-look':
      return (<><Otsikko>Katsokaa tarkasti!</Otsikko><Tavarat items={v.items} /></>);
    case 'l-harakka-ask':
      return (<><Otsikko>Mikä katosi?</Otsikko><Tavarat items={v.items} varas /><Ohje>Harakka vei yhden. Valitkaa se omalta laitteelta.</Ohje></>);
    case 'l-harakka-reveal': {
      const x = v.options[v.correct] as Kuva;
      return (
        <div className="relative flex flex-col items-center gap-6">
          <motion.div initial={{ x: -260, y: -120, opacity: 0 }} animate={{ x: 0, y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: 'easeOut' }} className="relative">
            <Ikoni n="raven" className="absolute -top-28 -left-40 h-52 w-52 text-[#0b171f]" />
            <Kuvakortti kuva={x.e} koko="h-32 w-32 @3xl:h-56 @3xl:w-56" className="!p-8" />
          </motion.div>
          <Otsikko>{x.n}</Otsikko>
        </div>
      );
    }

    case 'l-visa-question':
    case 'l-visa-reveal': {
      const ok = v.correct as { kids: number; adults: number } | undefined;
      const aikuiset = g.teams.filter((x) => x.level === 'adults');
      const lapset = g.teams.filter((x) => x.level === 'kids');
      const napattu = (v.kokeessa ?? []) as string[];
      return (
        <>
          <div className="varjo flex items-center gap-3 text-center font-display text-xl font-extrabold @3xl:text-4xl">
            {napattu.length > 0 && <Haamu className="h-12 w-12" />}
            {napattu.length > 0 ? `Kummitus nappasi: ${jaNimet(napattu, leirit)}` : v.kummitus && v.oikein?.length ? `Oikein: ${jaNimet(v.oikein, leirit)}` : v.topic}
          </div>
          <div className="grid w-full max-w-[100rem] gap-4 @3xl:grid-cols-2">
            <Tasopaneeli tiivis={v.kummitus} otsikko={lapset.map((x) => x.name).join(' ja ')} color={lapset[0]?.color ?? '#ffb931'} q={v.kids} correct={ok?.kids} />
            <Tasopaneeli tiivis={v.kummitus} otsikko={aikuiset.map((x) => x.name).join(' ja ')} color={aikuiset[0]?.color ?? '#58cbe0'} q={v.adults} correct={ok?.adults} />
          </div>
          {v.kummitus && <Kaytava pos={v.pos} maali={v.maali} leirit={leirit} napatut={napattu} />}
        </>
      );
    }

    case 'l-suurennus': {
      const osuus = aika && aika.kesto > 0 ? aika.kulunut / aika.kesto : 0;
      return (
        <div className="flex w-full max-w-7xl items-center justify-center gap-20">
          <Linssi e={v.e} kohta={v.kohta} osuus={osuus} />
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
          <motion.div initial={{ scale: 1.7, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7 }}>
            <Kuvakortti kuva={x.e} koko="h-32 w-32 @3xl:h-52 @3xl:w-52" className="!p-7" />
          </motion.div>
          <Otsikko>{x.n}</Otsikko>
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
    case 'l-kartta-reveal': {
      const reveal = v.kind === 'l-kartta-reveal';
      const pysty = v.map === 'suomi';
      return (
        <div className={`flex w-full flex-1 items-center justify-center ${pysty ? 'flex-row gap-14' : 'flex-col gap-4'}`}>
          <div className={pysty ? 'flex max-w-[44%] flex-col items-center gap-5 text-center' : 'flex items-center gap-5'}>
            <Kuvakortti kuva={v.pic} koko={pysty ? 'h-28 w-28 @3xl:h-40 @3xl:w-40' : 'h-12 w-12 @3xl:h-16 @3xl:w-16'} className={pysty ? '!p-6' : ''} />
            <div>
              <h1 className={`varjo leading-tight font-extrabold text-balance ${pysty ? 'text-3xl @3xl:text-5xl' : 'text-2xl @3xl:text-4xl'}`}>{reveal ? v.name : `Missä on ${v.name}?`}</h1>
              {!reveal && <p className="varjo mt-1 text-base font-medium text-white/90 @3xl:text-xl">Lapset valitsevat kolmesta alueesta.</p>}
            </div>
          </div>
          <Kartta map={v.map} className={pysty ? 'h-[calc(var(--tvh,1vh)*62)] w-auto' : 'max-h-[calc(var(--tvh,1vh)*50)] w-full max-w-6xl'}>
            {reveal && (
              <>
                {(v.merkit as { uid: string; team: string; at: [number, number] }[]).map((m) => {
                  const [x1, y1] = karttaPiste(v.map, m.at);
                  const [x2, y2] = karttaPiste(v.map, v.at);
                  return <line key={m.uid} x1={x1} y1={y1} x2={x2} y2={y2} stroke={leirit[m.team].color} strokeWidth={pysty ? 6 : 3} strokeDasharray="8 7" />;
                })}
                {(v.merkit as { uid: string; team: string; at: [number, number] }[]).map((m) => <Nasta key={m.uid} map={v.map} at={m.at} color={leirit[m.team].color} r={pysty ? 20 : 11} />)}
                <Nasta map={v.map} at={v.at} color="#ffffff" r={pysty ? 28 : 16} label={pysty ? undefined : v.name} />
              </>
            )}
          </Kartta>
        </div>
      );
    }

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
      return (
        <>
          <Ohje>{v.prompt}</Ohje>
          <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="varjo font-display text-5xl font-extrabold @3xl:text-9xl">
            {luku(v.answer)} <span className="text-2xl @3xl:text-5xl">{v.unit}</span>
          </motion.div>
          <div className="grid w-full max-w-7xl gap-2 @3xl:gap-4" style={{ gridTemplateColumns: `repeat(${v.arvaukset.length <= 6 ? v.arvaukset.length : Math.min(8, Math.ceil(v.arvaukset.length / 2))}, minmax(0, 1fr))` }}>
            {(v.arvaukset as { uid: string; n: number }[]).map((a) => {
              const voitti = (v.lahimmat as string[]).includes(a.uid);
              const veikkaajat = Object.entries(v.vedot as Record<string, string>).filter(([, x]) => x === a.uid).map(([u]) => u);
              return (
                <div key={a.uid} className={`relative rounded-2xl px-2 py-3 text-center ${voitti ? 'text-muste shadow-xl' : 'bg-black/45'}`} style={voitti ? { background: leirit[g.players[a.uid]?.team ?? '']?.color } : undefined}>
                  {voitti && <Ikoni n="laurels" className="absolute -top-7 left-1/2 h-12 w-12 -translate-x-1/2 text-white" />}
                  <div className="text-base font-bold @3xl:text-xl" style={voitti ? undefined : { color: leirit[g.players[a.uid]?.team ?? '']?.color }}>{g.players[a.uid]?.name}</div>
                  <div className="font-display text-2xl font-extrabold @3xl:text-4xl">{luku(a.n)}</div>
                  {veikkaajat.length > 0 && <div className="mt-1 text-sm leading-tight font-semibold @3xl:text-base">Veikkasi: {veikkaajat.map((u) => g.players[u]?.name).join(', ')}</div>}
                </div>
              );
            })}
          </div>
        </>
      );

    case 'l-askel': {
      const valitsijat = v.valitsijat as Record<string, string>;
      return (
        <>
          <Otsikko>Montako askelta?</Otsikko>
          <Ohje>Oikein vastanneet valitsevat salaa 1, 2 tai 3 askelta, ja leirin enemmistö päättää. Jos kaksi leiriä valitsee saman määrän, kummitus kuulee askeleet, ja ne jäävät paikalleen.</Ohje>
          <div className="flex flex-wrap justify-center gap-3">
            {(v.oikein as string[]).map((id) => (
              <div key={id} className="lasi px-5 py-2 text-center">
                <div className="font-display text-xl font-extrabold @3xl:text-3xl" style={{ color: leirit[id].color }}>{leirit[id].name}</div>
                <div className="text-base font-semibold text-white/85 @3xl:text-xl">{valitsijat[id] ? 'Valitsevat yhdessä' : 'Ottaa yhden askeleen'}</div>
              </div>
            ))}
          </div>
          <Kaytava pos={v.pos} maali={v.maali} leirit={leirit} />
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
              <motion.div key={id} initial={{ rotateY: 90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ delay: 0.3 + i * 0.5, duration: 0.5 }} className="lasi flex w-56 flex-col items-center gap-1 px-5 py-4 text-center @3xl:w-72">
                <div className="font-display text-xl font-extrabold @3xl:text-3xl" style={{ color: leirit[id].color }}>{leirit[id].name}</div>
                <div className="font-display text-6xl font-extrabold @3xl:text-8xl">{valinnat[id]}</div>
                <div className={`text-base font-bold @3xl:text-2xl ${liikkui[id] ? 'text-white' : 'text-white/75'}`}>{liikkui[id] ? `Etenee ${liikkui[id] === 1 ? 'askeleen' : `${liikkui[id]} askelta`}` : 'Sama valinta: jää paikalleen'}</div>
              </motion.div>
            ))}
          </div>
          <Kaytava pos={v.pos} maali={v.maali} leirit={leirit} />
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
          <Kaytava pos={v.pos} maali={v.maali} leirit={leirit} />
        </>
      );
    case 'l-pako-loppu':
      return (
        <>
          <Otsikko>{jaNimet(v.voittajat, leirit)} {v.ulkona ? 'pääsivät ulos!' : 'pääsivät pisimmälle!'}</Otsikko>
          <Kaytava pos={v.pos} maali={v.maali} leirit={leirit} iso />
          <Ohje>{v.ulkona ? 'Ovi narahti auki, ja kummitus jäi mökkiin.' : 'Aamu koitti, ja kummitus katosi.'}</Ohje>
        </>
      );

    case 'l-piirra':
      return <Tehtava kuva="paint-brush" otsikko="Piirtäkää salainen aihe!">Kirjaimia ja numeroita ei saa käyttää. Koko leiri saa auttaa.</Tehtava>;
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
                <motion.div key={x.id} initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: voitti ? 1.06 : 1, opacity: reveal && !voitti ? 0.75 : 1 }} transition={{ delay: 0.05 * i }} className="relative flex flex-col items-center justify-center gap-2 rounded-3xl px-6 py-4 text-muste shadow-xl" style={{ background: leirit[x.team].color }}>
                  {voitti && <Ikoni n="crown" className="absolute -top-9 h-14 w-14 text-white drop-shadow-lg" />}
                  <span className="text-xl font-extrabold @3xl:text-4xl">{x.name}</span>
                  {reveal && (
                    <span className="flex max-w-72 flex-wrap justify-center gap-1">
                      {(v.aanet[x.id] as string[]).map((u) => <span key={u} className="rounded-full bg-black/75 px-2.5 py-0.5 text-sm font-bold @3xl:text-base" style={{ color: leirit[g.players[u]?.team ?? '']?.color }}>{g.players[u]?.name}</span>)}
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
        <>
          <Laite p={g.players[v.uid]} leirit={leirit} big />
          <Otsikko>keksii vihjeen salaiseen kohtaan</Otsikko>
          <div className="w-full max-w-5xl"><Mittari ala={v.ala} yla={v.yla} /></div>
          <Ohje>Vihje voi olla mikä tahansa asia, joka sopii juuri siihen kohtaan asteikkoa. Sen saa sanoa ääneen tai kirjoittaa.</Ohje>
        </>
      );
    case 'l-mittari-guess':
    case 'l-mittari-reveal': {
      const reveal = v.kind === 'l-mittari-reveal';
      return (
        <>
          <Pilleri>{g.players[v.uid]?.name} {v.aaneen && !reveal ? 'sanoo vihjeen ääneen' : 'antoi vihjeen'}</Pilleri>
          <div className={`kortti px-10 text-center font-extrabold text-balance ${reveal ? 'py-3 text-2xl @3xl:text-4xl' : 'py-5 text-3xl @3xl:text-6xl'}`}>{v.vihje || (v.aaneen ? (reveal ? 'Vihje sanottiin ääneen' : 'Kuunnelkaa!') : 'Ei vihjettä')}</div>
          <div className="w-full max-w-5xl">
            <Mittari ala={v.ala} yla={v.yla} iso={reveal} kohta={reveal ? v.kohta : undefined} viisarit={reveal ? (v.arvaukset as { uid: string; n: number }[]).map((a) => ({ n: a.n, nimi: g.players[a.uid]?.name, color: leirit[g.players[a.uid]?.team ?? '']?.color ?? '#fff' })) : []} />
          </div>
          {!reveal && <Ohje>Mihin kohtaan vihje kuuluu? Siirtäkää merkki omalla laitteella.</Ohje>}
        </>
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
      return (
        <>
          <Otsikko pieni={tiivis}>{v.prompt}</Otsikko>
          <div className={`grid w-full max-w-7xl items-stretch ${tiivis ? 'grid-cols-2 gap-3 @3xl:grid-cols-4' : 'gap-5 @3xl:grid-cols-3'}`}>
            {o.map((o, i) => (
              <motion.div key={o.id} initial={{ opacity: 0, y: 40, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: [-1.6, 1, -0.8][i % 3] }} transition={{ delay: i * (tiivis ? 0.12 : 0.25) }} className={`kortti flex flex-col items-center justify-center text-center ${tiivis ? 'min-h-24 gap-2 p-3' : 'min-h-44 gap-4 p-6'} ${reveal && v.taysosuma === o.id ? 'outline-8 outline-white' : ''}`}>
                <div className={`my-auto leading-tight font-extrabold text-balance ${tiivis ? 'text-lg @3xl:text-2xl' : 'text-2xl @3xl:text-4xl'}`}>{o.text}</div>
                {reveal && (
                  <div className={`flex flex-wrap items-center justify-center font-bold ${tiivis ? 'gap-2 text-sm @3xl:text-lg' : 'gap-3 text-lg @3xl:text-2xl'}`}>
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

    case 'l-paita-draw':
      return (<><Paita kuva="" text="?" className="h-[calc(var(--tvh,1vh)*46)]" /><Otsikko>Piirtäkää paitaan kuva</Otsikko><Ohje>Jokainen sai puhelimeensa aiheen. Toinen leiri käyttää kuvaanne!</Ohje></>);
    case 'l-paita-slogan':
      return (<><Paita kuva="" text="Teksti tähän" n={1} className="h-[calc(var(--tvh,1vh)*46)]" /><Otsikko>Keksikää paitaan teksti</Otsikko></>);
    case 'l-paita-combine':
      return <Tehtava kuva="t-shirt" otsikko="Yhdistäkää paras paita">Kuvat ja tekstit ovat muiden leirien tekemiä.</Tehtava>;
    case 'l-paita-vote':
    case 'l-paita-reveal': {
      const reveal = v.kind === 'l-paita-reveal';
      const paras = Math.max(0, ...(v.paidat as { id: string }[]).map((p) => (reveal ? (v.aanet[p.id] ?? []).length : 0)));
      return (
        <>
          <Otsikko>{reveal ? 'Muotinäytöksen tulos' : 'Minkä paidan ottaisitte?'}</Otsikko>
          <div className="relative flex w-full max-w-6xl justify-center gap-3 pt-6 @3xl:gap-10">
            <div className="absolute inset-x-0 top-2 h-2 rounded-full bg-[#3a2415] shadow-lg" />
            {(v.paidat as { id: string; kuva: string; text: string; teams?: string[] }[]).map((p, i) => {
              const n = reveal ? (v.aanet[p.id] ?? []).length : 0;
              return (
                <motion.div key={p.id} initial={{ y: -60, opacity: 0, rotate: 5 }} animate={{ y: 0, opacity: reveal && n < paras ? 0.55 : 1, rotate: 0 }} transition={{ delay: i * 0.3, type: 'spring', stiffness: 90 }} className="flex origin-top flex-col items-center">
                  <Paita kuva={p.kuva} text={p.text} n={i} className="w-full max-w-[min(26rem,calc(var(--tvh,1vh)*45))]" />
                  {reveal && <div className="varjo mt-1 text-center text-lg font-bold @3xl:text-2xl"><span style={{ color: leirit[p.teams![0]].color }}>{leirit[p.teams![0]].name}</span>, {n} ääntä</div>}
                </motion.div>
              );
            })}
          </div>
        </>
      );
    }

    case 'l-nayttele':
      return <Tehtava kuva="drama-masks" otsikko={<><Tahti /> näyttelevät</>}>Muut arvaavat ääneen. Näyttelijä merkitsee, kumpi leiri keksi oikean vastauksen.</Tehtava>;
    case 'l-nayttele-reveal':
      return (
        <>
          <Kuvakortti kuva={v.pic} koko="h-32 w-32 @3xl:h-56 @3xl:w-56" className="!p-8" />
          <Otsikko>{v.text}</Otsikko>
          <Ohje>{v.arvasi ? <>Oikein arvasivat <b style={{ color: leirit[v.arvasi].color }}>{leirit[v.arvasi].name}</b>!</> : 'Tätä ei arvannut kukaan.'}</Ohje>
        </>
      );

    case 'l-huijari-read':
      return <Tehtava kuva="spy" otsikko="Katsokaa tehtävä salaa">Yksi laitteista on huijari. Se ei tiedä tehtävää, vaan yrittää matkia muita.</Tehtava>;
    case 'l-huijari-act':
      return (<><Laskuri tapa={v.tapa} /><Ohje>Pysykää asennossa ja katsokaa toisianne!</Ohje></>);
    case 'l-huijari-vote':
      return <Tehtava kuva="domino-mask" otsikko="Kuka näytti huijarilta?">Kysykää toisiltanne, mutta älkää paljastako tehtävää! Se kerrotaan vasta äänestyksen jälkeen.</Tehtava>;
    case 'l-huijari-reveal':
      return (
        <>
          <div className="kortti flex items-center gap-4 px-6 py-3 text-xl font-bold @3xl:text-3xl"><Ikoni n={v.pic} className="h-14 w-14" />{v.task}</div>
          <Otsikko>Huijari oli</Otsikko>
          <Laite p={g.players[v.huijari]} leirit={leirit} big />
          <Otsikko>{v.kiinni ? 'Kiinni jäi!' : 'Ja pääsi pakoon!'}</Otsikko>
          <Ohje>Huijaria epäilivät: {(v.aanet[v.huijari] ?? []).map((u: string) => g.players[u]?.name).join(', ') || 'ei kukaan'}</Ohje>
        </>
      );

    case 'l-toherrys-guess':
    case 'l-toherrys-reveal': {
      const reveal = v.kind === 'l-toherrys-reveal';
      return (
        <div className="grid w-full max-w-7xl items-center gap-8 @3xl:grid-cols-[auto_minmax(0,1fr)]">
          <div className="flex flex-col items-center gap-3">
            <Pilleri>Piirsivät <Tahti /></Pilleri>
            <Piirros kuva={v.kuva} kehys className="mx-auto h-[calc(var(--tvh,1vh)*34)] @3xl:h-[calc(var(--tvh,1vh)*54)]" />
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="varjo text-2xl font-extrabold @3xl:text-5xl">{reveal ? 'Se oli' : 'Mikä tämä on?'}</h1>
            <div className="grid grid-cols-2 gap-2.5">
              {(v.options as string[]).map((o, i) => (
                <div key={i} className={`flex min-h-16 flex-wrap items-center gap-3 rounded-2xl px-3 py-2 text-lg font-bold @3xl:text-2xl ${reveal ? (i === v.correct ? 'kortti' : 'bg-black/45 text-white/60') : 'lasi'}`}>
                  <Ikoni n={v.pics[i]} className="h-9 w-9 @3xl:h-12 @3xl:w-12" />
                  {o}
                  {reveal && <span className="ml-auto flex flex-wrap gap-1">{((v.aanet[i] ?? []) as string[]).map((u) => <Laite key={u} p={g.players[u]} leirit={leirit} />)}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    case 'l-keskitie-place':
    case 'l-keskitie-reveal': {
      const reveal = v.kind === 'l-keskitie-reveal';
      return (
        <>
          <div className="flex items-center gap-6">
            <Kuvakortti kuva={v.esine.e} koko={reveal ? 'h-12 w-12 @3xl:h-16 @3xl:w-16' : 'h-20 w-20 @3xl:h-32 @3xl:w-32'} className={reveal ? '!p-3' : '!p-5'} />
            <Otsikko pieni={reveal}>{v.esine.n}</Otsikko>
          </div>
          <div className="w-full max-w-5xl">
            <Mittari
              ala={v.ala} yla={v.yla} iso={reveal} kohta={reveal ? v.keski : undefined}
              viisarit={reveal ? (v.merkit as { uid: string; n: number }[]).map((m) => ({ n: m.n, nimi: g.players[m.uid]?.name, color: leirit[g.players[m.uid]?.team ?? '']?.color ?? '#fff' })) : []}
            />
          </div>
          <Ohje>{reveal ? (v.osuma.length ? <>Valkoinen viiva on kaikkien keskiarvo. Lähimpänä: <b>{(v.osuma as string[]).map((u) => g.players[u]?.name).join(' ja ')}</b></> : 'Merkkejä ei tullut.') : 'Merkitkää kohta salaa. Pisteet saa, kun osuu lähelle kaikkien keskiarvoa.'}</Ohje>
        </>
      );
    }
    default:
      return <UudetNakyma {...c} />;
  }
}

/** Pelin alku: tunnuskuva auringon edessä, nimi ja kolme vaihetta. */
export function LeiriIntro({ mode, round, total }: { mode: LeiriModeId; round: number; total: number }) {
  const teema = TEEMAT[mode];
  return (
    <div className="grid flex-1 items-center gap-10 @3xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <motion.div initial={{ y: 70, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }} className="mx-auto hidden aspect-square w-full max-w-[27rem] place-items-center rounded-full @3xl:grid" style={{ background: teema.valo, boxShadow: `0 0 120px ${teema.valo}88` }}>
        <Ikoni n={teema.merkki} className="h-[66%] w-[66%]" style={{ color: teema.tumma }} />
      </motion.div>
      <div className="flex flex-col gap-7">
        <div className="varjo">
          {total > 1 && <div className="mb-2 text-xl font-bold text-white/85 @3xl:text-2xl">{t.common.round(round, total)}</div>}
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
      </div>
    </div>
  );
}

// ---------- tilanne ja loppu ----------

/** Yhteispelin tulos: montako onnistui. */
const YhteisRivi = ({ x, iso = false }: { x: Yhteistulos; iso?: boolean }) => (
  <Pop className="flex">
    <div className={`kortti flex items-center ${iso ? 'gap-8 px-10 py-6' : 'gap-4 px-5 py-2'}`}>
      <Ikoni n={TEEMAT[x.mode].merkki} className={iso ? 'h-24 w-24 @3xl:h-36 @3xl:w-36' : 'h-10 w-10'} />
      <div>
        <div className={`font-extrabold ${iso ? 'text-xl @3xl:text-3xl' : 'text-lg'}`}>{t.yhteistulos[x.mode as keyof typeof t.yhteistulos]}</div>
        <div className={`font-display leading-none font-extrabold tabular-nums ${iso ? 'text-6xl @3xl:text-8xl' : 'text-2xl'}`}>{x.n}/{x.max}</div>
      </div>
    </div>
  </Pop>
);

/** Yhteispeli: ei järjestystä, vaan kaikkien yhteinen tulos. */
export function YhteisTilanne({ rows, peli, next, loppu = false }: { rows: Yhteistulos[]; peli?: string; next?: string; loppu?: boolean }) {
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center gap-8 pt-2">
      {loppu && rows.some((x) => x.n > 0) && <Ilotulitus varit={['#ffb931', '#58cbe0', '#fff1c4']} koko={1.6} />}
      <h1 className={`varjo text-center leading-tight font-extrabold text-balance ${loppu ? 'font-display text-3xl @3xl:text-6xl' : 'text-3xl @3xl:text-5xl'}`}>{loppu ? (rows.every((x) => x.n === x.max) ? 'Täydellinen yhteispeli!' : 'Hyvin pelattu yhdessä!') : `${peli}: yhteinen tulos`}</h1>
      <div className="flex flex-wrap justify-center gap-5">{rows.map((x, i) => <YhteisRivi key={i} x={x} iso={rows.length < 3} />)}</div>
      {next && <Pilleri>Seuraavaksi: {next}</Pilleri>}
    </div>
  );
}

/** Omat pisteet: jokainen pelaaja omana rivinään. */
export function HenkiloTilanne({ rows, yhteiset = [], peli, next, loppu = false }: { rows: HenkiloRow[]; /** illan yhteispelit */ yhteiset?: Yhteistulos[]; peli?: string; next?: string; loppu?: boolean }) {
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
      {next && <div className="flex justify-center"><Pilleri>Seuraavaksi: {next}</Pilleri></div>}
    </div>
  );
}

/** Leirien lippusalot: mitä enemmän pisteitä, sitä korkeammalle lippu nousee. */
export function LeiriTilanne({ rows, next, loppu = false }: { rows: TeamRow[]; next?: string; loppu?: boolean }) {
  const max = Math.max(1, ...rows.map((r) => r.score));
  // kolme leiriä vierekkäin väljästi; useampi mahtuu samalle riville kapeampina
  const monta = rows.length > 3;
  return (
    <div className="relative flex flex-1 flex-col justify-between gap-4 pt-2">
      {loppu && <Ilotulitus varit={rows.filter((r) => r.rank === 1).map((r) => r.color).concat('#fff1c4')} koko={1.6} />}
      <h1 className={`varjo text-center leading-tight font-extrabold text-balance ${loppu ? 'font-display text-3xl @3xl:text-6xl' : 'text-3xl @3xl:text-5xl'}`}>{loppu ? `${rows.filter((r) => r.rank === 1).map((r) => r.name).join(' ja ')} voittavat!` : 'Leirien tilanne'}</h1>
      <div className={`mx-auto grid w-full flex-1 items-end ${monta ? 'max-w-7xl gap-3' : 'max-w-5xl gap-6'}`} style={{ gridTemplateColumns: `repeat(${Math.max(1, rows.length)}, minmax(0, 1fr))` }}>
        {[...rows].sort((a, b) => a.id.localeCompare(b.id)).map((r, i) => (
          <div key={r.id} className="flex min-w-0 flex-col items-center">
            <div className="relative h-[19rem] w-full">
              <div className="absolute bottom-0 left-1/2 h-full w-2.5 -translate-x-1/2 rounded-t-full bg-gradient-to-r from-[#f4e3c8] to-[#a98d6a]" />
              <motion.div className="absolute left-1/2" initial={{ bottom: 8 }} animate={{ bottom: 8 + (r.score / max) * 206 }} transition={{ duration: 1.6, delay: 0.3 + i * 0.2, ease: [0.3, 0.1, 0.2, 1] }}>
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
      {next && <div className="flex justify-center"><Pilleri>Seuraavaksi: {next}</Pilleri></div>}
    </div>
  );
}
