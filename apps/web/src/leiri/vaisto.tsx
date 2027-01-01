import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { luettele } from '@halina/engine';
import { Kasvot } from '../components/ui.tsx';
import { varise } from '../lib/mukavuus.ts';
import { sfx } from '../lib/sound.ts';
import { Kuva } from './kuvat.tsx';
import { Nappi } from './osat.tsx';
import { Ohje, Otsikko, Pilleri, type C } from './palikat.tsx';
import { Iso, Kehote, Merkki, Pieni, Vihje, type LeiriCtx } from './puhelinosat.tsx';

/** Vaiston varassa: televisio ja puhelin. Säännöt: packages/engine/src/modes/leiri/vaisto.ts */
interface Lasku { uid: string; kortti: number }

/** Menetetty sydän ja käytetty tähti ovat samat kuvat haaleina. */
const haalea = (tyhja: boolean) => `h-full w-auto ${tyhja ? 'opacity-35 grayscale' : ''}`;
const Sydan = ({ tyhja = false }: { tyhja?: boolean }) => <Kuva n="sydan" ikoni="hearts" className={haalea(tyhja)} />;
const Tahti = ({ tyhja = false }: { tyhja?: boolean }) => <Kuva n="tahti" ikoni="round-star" className={haalea(tyhja)} />;
/** Sydämet ja tähdet riviin. `menetetty` näyttää juuri lähteneen tyhjänä. */
const Varat = ({ v, menetetty = 0, className = 'h-7 gap-4' }: { v: C['v']; menetetty?: number; className?: string }) => (
  <div className={`flex items-center ${className}`}>
    <span role="img" aria-label={`Elämiä ${v.elamat}`} className="flex h-full items-center gap-[.25em]">{Array.from({ length: v.elamat + menetetty }, (_, i) => <Sydan key={i} tyhja={i >= v.elamat} />)}</span>
    <span role="img" aria-label={`Tähtiä ${v.tahdet}`} className="flex h-full items-center gap-[.25em]">{v.tahdet ? Array.from({ length: v.tahdet }, (_, i) => <Tahti key={i} />) : <Tahti tyhja />}</span>
  </div>
);

/** Numerokortti. Koko tulee fonttikoosta. */
export const Kortti = ({ n, himmea = false, className = '' }: { n: number | string; himmea?: boolean; className?: string }) => (
  <span className={`relative inline-grid h-[1.75em] w-[1.3em] shrink-0 place-items-center rounded-[.14em] border-[.035em] border-[#1d4a59] bg-gradient-to-b from-[#fff6e4] to-[#ecd6ae] font-display leading-none font-extrabold text-[#17343f] tabular-nums shadow-[0_.06em_.16em_rgb(0_0_0/.45)] ${himmea ? 'opacity-60' : ''} ${className}`}>
    <span className={String(n).length > 2 ? 'text-[.56em]' : 'text-[.72em]'}>{n}</span>
  </span>
);
const KortitJaNimet = ({ kortit, c }: { kortit: Lasku[]; c: C }) => (
  <div className="flex max-w-6xl flex-wrap justify-center gap-x-5 gap-y-3">
    {kortit.map((x) => (
      <span key={x.kortti} className="flex flex-col items-center gap-1.5">
        <Kortti n={x.kortti} className="text-5xl @3xl:text-7xl" />
        <span className="varjo max-w-40 truncate text-base font-bold @3xl:text-2xl">{c.g.players[x.uid]?.name}</span>
      </span>
    ))}
  </div>
);

// ---------- televisio ----------

/** Montako korttia kenelläkin on jäljellä. Nukkuva puhelin merkitään: muut eivät turhaan odota sitä. */
function Kadet({ c }: { c: C }) {
  const { v, g } = c;
  const rivit = Object.entries(v.kortteja as Record<string, number>).filter(([u]) => g.players[u]);
  return (
    <ul className="flex max-w-7xl flex-wrap justify-center gap-2.5">
      {rivit.map(([u, n]) => {
        const nukkuu = !g.players[u].connected && n > 0;
        return (
          <li key={u} className={`flex items-center gap-3 rounded-2xl px-4 py-1.5 text-lg font-extrabold @3xl:text-2xl ${n ? 'bg-black/50' : 'bg-black/25 text-white/65'} ${nukkuu ? 'ring-3 ring-accent' : ''}`}>
            <Kasvot id={g.players[u].avatar} />{g.players[u].name}
            <span role="img" aria-label={`${n} korttia`} className="flex">{n ? Array.from({ length: n }, (_, i) => <span key={i} className={`h-7 w-5 overflow-hidden rounded border border-[#ecd6ae] bg-[#1d4a59] first:ml-0 @3xl:h-9 @3xl:w-6.5 ${n > 3 ? '-ml-3.5 @3xl:-ml-4' : '-ml-2'}`}><Kuva n="korttiselka" ikoni="card-random" className="h-full w-full !object-cover" /></span>) : <span className="font-semibold">valmis</span>}</span>
            {nukkuu && <span className="text-accent">puhelin nukkuu</span>}
          </li>
        );
      })}
    </ul>
  );
}

const Tasorivi = ({ c, menetetty }: { c: C; menetetty?: number }) => (
  <div className="flex items-center justify-center gap-8 rounded-full bg-black/40 px-8 py-2 text-xl font-extrabold @3xl:text-3xl">
    <span>Taso {Math.min(c.v.taso, c.v.tasoja)}/{c.v.tasoja}</span><Varat v={c.v} menetetty={menetetty} className="h-7 gap-6 @3xl:h-9" />
  </div>
);

function PeliTv({ c }: { c: C }) {
  const { v, g } = c;
  const pino = v.pino as Lasku | null;
  const lasketut = v.lasketut as Lasku[];
  const pelaa = Object.entries(v.kortteja as Record<string, number>).filter(([u, n]) => n > 0 && g.players[u]?.connected).map(([u]) => u);
  const tahti = pelaa.filter((u) => c.syotteet?.[u]?.value === 'tahti');
  const ennen = useRef(0);
  useEffect(() => {
    if (tahti.length > ennen.current) sfx.join();
    ennen.current = tahti.length;
  }, [tahti.length]);
  return (
    <>
      <Tasorivi c={c} />
      <div className="flex min-h-64 items-center justify-center gap-10 @3xl:min-h-[25rem]">
        {pino ? (
          <div className="flex flex-col items-center gap-3" aria-live="polite">
            <span className="relative">
              {/* alempien korttien reunat: pino kasvaa silmissä */}
              <span aria-hidden className="absolute inset-0 -rotate-6 brightness-75"><Kortti n="" className="text-[9rem] @3xl:text-[14rem]" /></span><span aria-hidden className="absolute inset-0 rotate-4 brightness-90"><Kortti n="" className="text-[9rem] @3xl:text-[14rem]" /></span>
              <motion.span key={pino.kortti} data-testid="pino" className="relative block" initial={{ scale: 1.35, y: -40, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} transition={{ duration: 0.2, ease: 'easeIn' }}><Kortti n={pino.kortti} className="text-[9rem] @3xl:text-[14rem]" /></motion.span>
            </span>
            <span className="varjo text-xl font-extrabold @3xl:text-3xl">{lasketut.length > 1 ? `${luettele(lasketut.map((x) => `${g.players[x.uid]?.name} ${x.kortti}`))}` : g.players[pino.uid]?.name}</span>
          </div>
        ) : (
          <div className="grid h-60 w-44 place-items-center rounded-3xl border-4 border-dashed border-white/55 p-4 text-center text-2xl leading-tight font-extrabold text-balance @3xl:h-80 @3xl:w-60 @3xl:text-4xl">Pienin kortti ensin</div>
        )}
        {v.tahdella && <div className="flex max-w-xl flex-col items-center gap-3 rounded-3xl bg-black/40 p-5"><Kuva n="tahtikaari" ikoni="round-star" className="h-16 w-auto @3xl:h-24" /><Pilleri>Tähti! Nämä lähtivät pois</Pilleri><div className="flex flex-wrap justify-center gap-2">{(v.pois as Lasku[]).map((x) => <Kortti key={x.kortti} n={x.kortti} className="text-4xl @3xl:text-6xl" />)}</div></div>}
      </div>
      <Kadet c={c} />
      <div className="grid min-h-12 place-items-center">
        {tahti.length > 0 ? <motion.span data-testid="tahtiehdotus" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-3 rounded-full bg-accent px-6 py-1.5 text-xl font-extrabold text-muste @3xl:text-3xl">{tahti.length}/{pelaa.length} haluaa käyttää tähden</motion.span>
          : <span className="varjo text-lg font-semibold text-white/85 @3xl:text-2xl">Ei puhetta eikä merkkejä. Laske kortti, kun se tuntuu oikealta.</span>}
      </div>
    </>
  );
}

const PALKINTO = { tahti: 'Palkinto: yksi tähti lisää', elama: 'Palkinto: yksi elämä lisää' } as const;
const kortteina = (n: number) => (n === 1 ? 'yksi kortti' : `${n} korttia`);

export function VaistoTv({ c }: { c: C }) {
  const { v } = c;
  switch (v.kind) {
    case 'l-vaisto-taso': {
      const n = Math.max(0, ...Object.values(v.kortteja as Record<string, number>));
      const loput = v.loput as Lasku[];
      return (
        <>
          <Tasorivi c={c} />
          {!loput.length && <Kuva n="kadet" ikoni="high-five" className="h-32 w-auto drop-shadow-2xl @3xl:h-56" />}
          <Otsikko>{v.lapi ? `Taso ${v.taso - 1} läpi!` : 'Kortit pinoon pienimmästä suurimpaan'}</Otsikko>
          {v.palkinto && <span className="flex items-center gap-3 rounded-full bg-accent px-6 py-1.5 text-xl font-extrabold text-muste @3xl:text-3xl">{PALKINTO[v.palkinto as 'tahti']}</span>}
          {loput.length > 0 && <><Pilleri>{loput.length === 1 ? 'Viimeinen kortti' : 'Viimeiset kortit'}</Pilleri><KortitJaNimet kortit={loput.slice(0, 10)} c={c} /></>}
          <Ohje>{v.lapi ? `Nyt jokaisella on ${kortteina(n)}. Katsokaa kortit puhelimesta ja keskittykää hetki.` : 'Vuoroja ei ole. Laske korttisi, kun uskot sen olevan pienin jäljellä oleva. Puhua ei saa.'}</Ohje>
        </>
      );
    }
    case 'l-vaisto-virhe': {
      const virhe = v.virhe as Lasku;
      const pois = v.pois as Lasku[];
      return (
        <>
          <Tasorivi c={c} menetetty={1} />
          <Otsikko>Hups! Menetitte elämän</Otsikko>
          <div className="flex flex-wrap items-center justify-center gap-10 @3xl:gap-16">
            <div className="flex flex-col items-center gap-3"><Pilleri>Pinoon laskettiin</Pilleri><KortitJaNimet kortit={[virhe]} c={c} /></div>
            <div className="flex flex-col items-center gap-3"><Pilleri>{pois.length === 1 ? 'Tämä oli pienempi' : 'Nämä olivat pienempiä'}</Pilleri><KortitJaNimet kortit={pois.slice(0, 8)} c={c} />{pois.length > 8 && <span className="varjo text-xl font-bold @3xl:text-3xl">ja {pois.length - 8} muuta</span>}</div>
          </div>
          <Ohje>{v.elamat > 0 ? 'Pienemmät kortit lähtivät pois. Peli jatkuu!' : 'Elämät loppuivat.'}</Ohje>
        </>
      );
    }
    case 'l-vaisto-loppu':
      return (
        <>
          <Otsikko>{v.voitto ? 'Uskomatonta! Kaikki tasot läpi!' : v.lapaisty === 0 ? 'Elämät loppuivat ensimmäisellä tasolla' : 'Elämät loppuivat'}</Otsikko>
          <div className="flex flex-col items-center"><span className="varjo font-display text-[7rem] leading-none font-extrabold text-accent @3xl:text-[11rem]">{v.lapaisty}/{v.tasoja}</span><span className="varjo text-2xl font-extrabold @3xl:text-4xl">tasoa läpi</span></div>
          <Ohje>{v.voitto ? 'Te luette toistenne ajatuksia.' : 'Uusi yritys menee melkein aina pidemmälle.'}</Ohje>
        </>
      );
    default:
      return <PeliTv c={c} />;
  }
}

// ---------- puhelin ----------

const Ylarivi = ({ v, children }: { v: C['v']; children?: ReactNode }) => (
  <div className="flex items-center justify-between gap-2 rounded-2xl bg-black/35 px-4 py-2 text-lg font-extrabold">{children ?? <span>Taso {v.taso}/{v.tasoja}</span>}
    <span className="flex h-6 shrink-0 items-center gap-1.5 tabular-nums"><Sydan /><span aria-label={`Elämiä ${v.elamat}`}>{v.elamat}</span><span className="ml-2 h-full"><Tahti tyhja={!v.tahdet} /></span><span aria-label={`Tähtiä ${v.tahdet}`}>{v.tahdet}</span></span>
  </div>
);

function PeliPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, secret } = c;
  const kortit = (secret?.kortit ?? []) as number[];
  /** oman laskun jälkeen nappi lepää hetken: kaksoisnapautus ei laske seuraavaa korttia vahingossa */
  const [lepo, setLepo] = useState(false);
  useEffect(() => {
    if (!lepo) return;
    const id = setTimeout(() => setLepo(false), 900);
    return () => clearTimeout(id);
  }, [lepo]);
  const pino = v.pino as Lasku | null;
  const ylarivi = <Ylarivi v={v}><span>{pino ? `Pinossa ${pino.kortti}` : 'Pino on tyhjä'}</span></Ylarivi>;
  if (!kortit.length) return <>{ylarivi}<Iso><Merkki n="high-five" oma="kuu" />Korttisi on laskettu<Pieni>Ole hiljaa ja anna muiden keskittyä.</Pieni></Iso></>;
  const ehdotan = c.sent === 'tahti';
  const laske = () => {
    if (lepo) return;
    setLepo(true);
    varise(40);
    c.send(kortit[0]);
  };
  return (
    <>
      {ylarivi}
      <button type="button" data-testid="laske" disabled={!c.canAnswer || lepo} onClick={laske} className="nappi flex min-h-56 flex-1 flex-col items-center justify-center gap-4 rounded-3xl bg-black/30 ring-2 ring-white/20 disabled:opacity-60">
        <Kortti n={kortit[0]} className="text-[9.5rem] matala:text-[7rem]" />
        <span className="text-xl font-extrabold">{lepo ? 'Laskettu' : 'Laske pinoon'}</span>
      </button>
      {kortit.length > 1 && <div className="flex flex-wrap items-center justify-center gap-1.5" role="group" aria-label="Muut korttisi">{kortit.slice(1).map((n) => <Kortti key={n} n={n} himmea className={kortit.length > 8 ? 'text-3xl' : 'text-4xl'} />)}</div>}
      {v.tahdet > 0 ? <Nappi disabled={!c.canAnswer || lepo} valittu={ehdotan} onClick={() => c.send(ehdotan ? 'ei' : 'tahti')}><span className="h-6"><Tahti /></span>{ehdotan ? 'Ehdotit tähteä. Peru' : 'Ehdota tähteä'}</Nappi> : <Vihje>Tähdet on käytetty.</Vihje>}
    </>
  );
}

export function VaistoPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, secret, uid } = c;
  const kortit = (secret?.kortit ?? []) as number[];
  switch (v.kind) {
    case 'l-vaisto-taso':
      if (!c.minun) return <Iso><Merkki n="tv" />Pääset mukaan seuraavalla tasolla</Iso>;
      return (
        <>
          <Ylarivi v={v} />
          <Kehote>{kortit.length === 1 ? 'Korttisi' : 'Korttisi, pienin ensin'}</Kehote>
          <div className="flex flex-1 flex-wrap content-center items-center justify-center gap-2.5">{kortit.map((n) => <Kortti key={n} n={n} className={kortit.length === 1 ? 'text-[9.5rem] matala:text-[7rem]' : kortit.length <= 4 ? 'text-7xl' : 'text-5xl'} />)}</div>
          <Vihje>Älä kerro numeroita muille.</Vihje>
          <Nappi paa disabled={!c.canAnswer || c.sent === true} onClick={() => c.send(true)}>Valmis</Nappi>
        </>
      );
    case 'l-vaisto-peli':
      return secret || v.kortteja[uid] !== undefined ? <PeliPuhelin c={c} /> : <Iso><Merkki n="tv" />Pääset mukaan seuraavalla tasolla</Iso>;
    case 'l-vaisto-virhe': {
      const oma = (v.pois as Lasku[]).filter((x) => x.uid === uid).map((x) => String(x.kortti));
      const mina = v.virhe.uid === uid;
      return (
        <>
          <Ylarivi v={v} />
          <Iso>
            <Kortti n={v.virhe.kortti} className="text-8xl" />
            {mina ? 'Korttisi oli liian suuri' : oma.length ? `Sinulla oli vielä ${luettele(oma)}` : 'Jollakin oli pienempi kortti'}
            <Pieni>Menetitte yhden elämän.</Pieni>
          </Iso>
        </>
      );
    }
    default:
      return <Iso><Merkki n={v.voitto ? 'party-popper' : 'high-five'} />{v.voitto ? 'Kaikki tasot läpi!' : 'Elämät loppuivat'}<Pieni>Läpäisitte {v.lapaisty}/{v.tasoja} tasoa.</Pieni></Iso>;
  }
}
