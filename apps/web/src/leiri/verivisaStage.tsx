import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { expectedResponders, kylttiteksti, KAAPPEJA, luettele, MUKEJA, NOPPA_RAJA, onValmis, type GameState, type Kellarikoe, type Kohtalo, type Kuva } from '@halina/engine';
import { Avatar, initials } from '../components/ui.tsx';
import { HAHMOJA_ON } from '../lib/hahmot.ts';
import { AVATARS } from '../lib/shared.ts';
import { t } from '../i18n/fi.ts';
import { Ikoni } from './osat.tsx';
import { Rasti, type C, type V } from './palikat.tsx';
import {
  ALKU, esilataaVeri, euroa, Kasi, kellarinKesto, KIRJAIMET, Kiristyskirje, Leima, Luunoppa, PUUKKO, SORMEN, Sormikirjaimet, Sormimerkki, useAskel, valinPaikka, vastausSanoina, Veri, Verikirjaimet, Veripussi, VIERAS,
} from './verivisa.tsx';

/** Kuoppajaisvisa isolla näytöllä. Taustat (motelli, käytävä ja kellari) vaihtaa Stage. */

interface Vieras { uid: string; raha: number; kuollut: boolean; sormet: number[] }
const vakiOf = (v: V) => (v.vaki ?? []) as Vieras[];
const nimet = (g: GameState, ids: readonly string[]) => luettele(ids.map((u) => g.players[u]?.name ?? ''));

/** Pelin otsikko: kapea ja iso, tehtävän nimi verenpunaisena. */
const Iso = ({ children, className = 'text-4xl @3xl:text-6xl @7xl:text-7xl' }: { children: ReactNode; className?: string }) => (
  <h1 className={`varjo max-w-[88rem] text-center font-display leading-[1.08] text-balance ${className}`}>{children}</h1>
);
const Teksti = ({ children }: { children: ReactNode }) => <p className="varjo max-w-6xl text-center text-xl leading-snug font-semibold text-balance @3xl:text-[1.75rem]">{children}</p>;
/** Isännän repliikki kirjoituskoneella. */
const Repliikki = ({ children, className = 'text-2xl @3xl:text-4xl' }: { children: ReactNode; className?: string }) => <p className={`varjo kirjoituskone leading-snug text-balance text-paperi ${className}`}>{children}</p>;
const Lappu = ({ children, className = '' }: { children: ReactNode; className?: string }) => <span className={`kortti kirjoituskone inline-block px-4 pt-2 pb-1.5 leading-tight ${className}`}>{children}</span>;

/** Vieraan kuva: elävä lämpimänä, aave kalpeana ja vainaja ristin takana. */
const Muotokuva = ({ g, uid, kuollut, className = 'h-16 w-16' }: { g: GameState; uid: string; kuollut: boolean; className?: string }) => {
  const p = g.players[uid];
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-sm ${kuollut ? 'bg-[#1b2524]' : 'bg-[#4a2f22]'} ${className}`}>
      {!HAHMOJA_ON && <span aria-hidden className="absolute inset-0 grid place-items-center font-display leading-none [container-type:size]" style={kuollut ? { background: '#26312f', color: '#8fa3a0' } : { background: `color-mix(in oklab, ${AVATARS[p?.avatar ?? ''] ?? '#8a6a52'} 62%, #17110e)`, color: '#f3e8d2' }}><span style={{ fontSize: '52cqh' }}>{initials(p?.name)}</span></span>}
      {HAHMOJA_ON && <span className="absolute inset-[4%]" style={{ filter: kuollut ? 'grayscale(1) brightness(.75) contrast(1.1)' : 'saturate(.75) contrast(1.08)', opacity: kuollut ? 0.6 : 1 }}><Avatar id={p?.avatar ?? ''} name={p?.name} size="taysi" /></span>}
      {kuollut && <svg viewBox="0 0 40 40" aria-hidden className="absolute inset-0 h-full w-full"><path d="M5 7 35 34M34 5 7 35" stroke="#c3190f" strokeWidth="3.4" strokeLinecap="round" opacity=".9" /></svg>}
    </span>
  );
};

/** Alalaidan vieraslista: raha, sormet ja kuka on jo vastannut. */
function Vieraslista({ v, g, syotteet, uhrit = [] }: Pick<C, 'v' | 'g' | 'syotteet'> & { uhrit?: readonly string[] }) {
  const odotetaan = g.phase?.input ? expectedResponders(g) : [];
  const vaki = vakiOf(v);
  const tiivis = vaki.length > 6;
  // isolla porukalla kaksi riviä, jotta nimet mahtuvat näkyviin
  const rivilla = vaki.length > 7 ? Math.ceil(vaki.length / 2) : 0;
  return (
    <ul className={`flex w-full items-stretch justify-center gap-2 @3xl:gap-3 ${rivilla ? 'flex-wrap' : ''}`} aria-label="Motellin vieraat">
      {vaki.map((x) => {
        const uhri = uhrit.includes(x.uid);
        const vastasi = odotetaan.includes(x.uid) && syotteet?.[x.uid] !== undefined && onValmis(g, x.uid, syotteet[x.uid].value);
        return (
          <li key={x.uid} data-kuollut={x.kuollut || undefined} style={rivilla ? { flex: `0 1 calc(${100 / rivilla}% - 0.75rem)` } : undefined} className={`relative flex min-w-0 max-w-[19rem] flex-1 items-center gap-2.5 rounded-md p-1.5 pr-2.5 @3xl:gap-3 ${uhri ? 'bg-[#5d0f0a]' : 'bg-[#120d0b]/90'} ${odotetaan.includes(x.uid) && !vastasi ? 'outline-2 outline-white/35' : ''}`}>
            <Muotokuva g={g} uid={x.uid} kuollut={x.kuollut} className={tiivis ? 'h-12 w-12 @3xl:h-14 @3xl:w-14' : 'h-14 w-14 @3xl:h-20 @3xl:w-20'} />
            <span className="min-w-0 flex-1 leading-tight">
              <span className={`block truncate font-bold ${tiivis ? 'text-sm @3xl:text-lg' : 'text-base @3xl:text-2xl'}`}>{g.players[x.uid]?.name}</span>
              <span className={`flex items-end justify-between gap-2 ${tiivis ? 'text-sm @3xl:text-base' : 'text-base @3xl:text-xl'}`}><span className="shrink-0 font-display whitespace-nowrap text-[#e2c48a]">{euroa(x.raha)}</span>{x.kuollut ? <span className="kirjoituskone truncate text-white/65">aave</span> : <Sormimerkki sormet={x.sormet} className={tiivis ? 'h-4 text-paperi/85 @3xl:h-5' : 'h-5 text-paperi/85 @3xl:h-6'} />}</span>
            </span>
            {vastasi && <span className="absolute -top-2 -right-1 grid h-7 w-7 place-items-center rounded-full bg-good text-muste @3xl:h-8 @3xl:w-8"><Rasti className="h-4 w-4 @3xl:h-5 @3xl:w-5" /></span>}
          </li>
        );
      })}
    </ul>
  );
}

// ---------- kysymys ----------

function Vaihtoehdot({ v, g }: Pick<C, 'v' | 'g'>) {
  const tulos = v.kind === 'l-veri-vastaus';
  const vastaukset = (v.vastaukset ?? {}) as Record<string, number>;
  return (
    <div className="grid w-full grid-cols-1 gap-2.5 @3xl:grid-cols-2 @3xl:gap-3.5">
      {(v.options as string[]).map((o, i) => {
        const oikea = tulos && i === v.correct;
        const ilman = tulos ? [] : vakiOf(v).filter((x) => x.sormet.includes(i));
        const valitsi = Object.keys(vastaukset).filter((u) => vastaukset[u] === i && g.players[u]);
        return (
          <div key={i} data-testid={oikea ? 'oikea-vastaus' : undefined} className={`flex min-h-16 items-center gap-4 rounded-md px-3 py-2 @3xl:px-4 ${tulos ? '@3xl:min-h-22' : '@3xl:min-h-28'} ${oikea ? 'bg-good text-muste outline-4 outline-offset-2 outline-good' : tulos ? 'bg-[#120d0b]/75 text-white/60' : 'bg-[#120d0b]/88'}`}>
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-sm font-display text-2xl leading-none @3xl:h-15 @3xl:w-15 @3xl:text-4xl ${oikea ? 'bg-muste text-good' : tulos ? 'bg-white/12' : 'bg-paperi text-muste'}`}>{oikea ? <Rasti className="h-7 w-7 @3xl:h-9 @3xl:w-9" /> : KIRJAIMET[i]}</span>
            <span className="min-w-0 flex-1">
              <span className={`block leading-tight font-extrabold text-balance ${o.length > 28 ? 'text-xl @3xl:text-[1.8rem]' : tulos ? 'text-2xl @3xl:text-[2.1rem]' : 'text-2xl @3xl:text-[2.5rem]'}`}>{o}</span>
              {ilman.length > 0 && <span className="mt-0.5 block text-base leading-tight font-semibold text-[#ff9a85] @3xl:text-lg">Sormi poissa: {ilman.map((x) => g.players[x.uid]?.name).join(', ')}</span>}
              {valitsi.length > 0 && <span className={`mt-0.5 block text-base leading-tight font-semibold @3xl:text-xl ${oikea ? 'text-muste/85' : ''}`}>{valitsi.map((u) => g.players[u].name).join(', ')}</span>}
            </span>
          </div>
        );
      })}
    </div>
  );
}
const Kysymys = ({ v, g }: C) => (
  <div className="flex w-full max-w-[100rem] flex-col items-center gap-5 @3xl:gap-8">
    <div className="flex flex-col items-center gap-3"><Lappu className="text-lg @3xl:text-2xl">{v.topic}</Lappu><Iso className={v.prompt.length > 90 ? 'text-3xl @3xl:text-5xl' : 'text-4xl @3xl:text-6xl'}>{v.prompt}</Iso></div>
    <Vaihtoehdot v={v} g={g} />
  </div>
);
function VastausNakyma({ v, g }: C) {
  const alas = v.kellarissa as string[];
  return (
    <div className="grid w-full max-w-[118rem] items-center gap-x-10 gap-y-5 @3xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="flex min-w-0 flex-col gap-5"><h1 className="varjo font-display text-3xl leading-[1.1] text-balance @3xl:text-[2.6rem]">{v.prompt}</h1><Vaihtoehdot v={v} g={g} /></div>
      <div className="flex min-w-0 items-center gap-4 @3xl:gap-6">
        <Veri n="isanta" className="h-[calc(var(--tvh,1vh)*30)] w-auto shrink-0 @3xl:h-[calc(var(--tvh,1vh)*44)]" />
        <div className="flex min-w-0 flex-col gap-4">
          <Repliikki className="text-2xl @3xl:text-3xl">{v.say}</Repliikki>
          {alas.length > 0
            ? <div><div className="font-display text-2xl leading-none text-accent @3xl:text-3xl">Kellariin</div><div className="varjo mt-1 text-2xl leading-tight font-extrabold text-balance @3xl:text-4xl">{nimet(g, alas)}</div></div>
            : <div className="varjo text-2xl font-extrabold @3xl:text-3xl">Kukaan ei joudu kellariin.</div>}
        </div>
      </div>
    </div>
  );
}

// ---------- kokeiden kuvat ----------

const KORKEUS = 'h-[calc(var(--tvh,1vh)*42)]';
const sormetOf = (v: V, u: string) => vakiOf(v).find((x) => x.uid === u)?.sormet ?? [];

/** Käden korkeus uhrien määrän mukaan: yhdessä rivissä neljään asti. */
const kadenKorkeus = (n: number, tulos: boolean) => (n <= 2 ? (tulos ? 46 : 38) : n === 3 ? (tulos ? 33 : 38) : n === 4 ? (tulos ? 26 : 38) : 25);
/** Uhrien kädet pöydällä. Tuloksessa kirves putoaa ja sormi on poissa. */
function Kadet({ v, g, kohtalot }: Pick<C, 'v' | 'g'> & { kohtalot?: Record<string, Kohtalo> }) {
  const uhrit = v.uhrit as string[];
  const n = useAskel([700]);
  const monta = uhrit.length > 4;
  return (
    <div className="flex max-w-full flex-wrap items-end justify-center gap-x-8 gap-y-2">
      {uhrit.map((u) => {
        const k = kohtalot?.[u];
        const nyt = sormetOf(v, u);
        // näkymässä on jo lopputulos: ennen iskua sormi on vielä paikallaan
        const sormet = k?.sormi !== undefined && n === 0 ? nyt.filter((x) => x !== k.sormi) : nyt;
        return (
          <figure key={u} className="flex flex-col items-center">
            <Kasi sormet={sormet} style={{ height: `calc(var(--tvh, 1vh) * ${kadenKorkeus(uhrit.length, !!kohtalot)})` }}>
              {!kohtalot && !monta && <Sormikirjaimet sormet={nyt} className="h-9 w-9 text-xl @3xl:h-11 @3xl:w-11 @3xl:text-2xl" />}
              {k?.sormi !== undefined && <motion.div initial={{ y: '-55%', opacity: 1 }} animate={{ y: 0, opacity: [1, 1, 1, 0] }} transition={{ y: { delay: 0.45, duration: 0.2, ease: 'easeIn' }, opacity: { duration: 1.5, times: [0, 0.5, 0.8, 1] } }} className="aina absolute -left-[8%] w-[135%]" style={{ top: k.sormi === 3 ? '14%' : '2%' }}><Veri n="kirves" className="w-full" /></motion.div>}
            </Kasi>
            <figcaption className="varjo text-xl font-bold @3xl:text-2xl">{g.players[u]?.name}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}

/** Puukko iskee sormien väleihin. Tuloksessa väleissä on iskujen järjestysnumerot. */
function Puukkopeli({ jono, tulos = false }: { jono: number[]; tulos?: boolean }) {
  const n = useAskel([ALKU, ...jono.map(() => PUUKKO)]);
  const nyt = !tulos && n > 0 && n <= jono.length ? jono[n - 1] : undefined;
  return (
    <Kasi className={tulos ? 'h-[calc(var(--tvh,1vh)*54)]' : 'mt-[calc(var(--tvh,1vh)*8)] h-[calc(var(--tvh,1vh)*34)]'}>
      {nyt !== undefined && (
        <motion.div key={n} className="aina absolute" style={valinPaikka(nyt)} initial={{ y: '-9%' }} animate={{ y: ['-9%', '0%', '0%', '-6%'] }} transition={{ duration: PUUKKO / 1000, times: [0, 0.14, 0.7, 1] }}>
          <Veri n="puukko" className="absolute bottom-0 left-0 h-[calc(var(--tvh,1vh)*22)] w-auto max-w-none -translate-x-[47%]" />
        </motion.div>
      )}
      {tulos && [0, 1, 2, 3, 4].map((vali) => {
        const iskut = jono.flatMap((x, i) => (x === vali ? [i + 1] : []));
        return iskut.length > 0 && <span key={vali} className="absolute flex w-12 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-full bg-accent py-2.5 font-display text-3xl leading-none text-muste shadow-lg" style={valinPaikka(vali)}>{iskut.map((x) => <span key={x}>{x}</span>)}</span>;
      })}
    </Kasi>
  );
}

/** Motellin ovet ja niiden kyltit. */
function Ovet({ v, g, koe, vastaukset }: Pick<C, 'v' | 'g'> & { koe?: Kellarikoe & { laji: 'ovet' }; vastaukset?: Record<string, unknown> }) {
  const kyltit = koe ? koe.kyltit.map(kylttiteksti) : (v.kyltit as string[]);
  return (
    <div className="flex items-start justify-center gap-5 @3xl:gap-8">
      {kyltit.map((teksti, i) => {
        const oikea = koe?.oikea === i;
        const valitsi = koe ? (v.uhrit as string[]).filter((u) => vastaukset?.[u] === i) : [];
        return (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <div className={`relative h-[calc(var(--tvh,1vh)*40)] ${oikea ? 'outline-4 outline-offset-2 outline-good' : ''}`} style={{ aspectRatio: '520/860' }}>
              <Veri n={!koe ? 'ovi-kiinni' : oikea ? 'ovi-auki' : 'ovi-isanta'} className="h-full w-full" />
              {!koe && <span className="kirjoituskone absolute grid place-items-center px-1 text-center leading-[1.15] text-balance text-muste [container-type:size]" style={{ left: '17%', width: '66%', top: '15.2%', height: '25%' }}><span className="text-[15cqw]">{teksti}</span></span>}
            </div>
            <div className={`varjo font-display text-2xl leading-none @3xl:text-4xl ${oikea ? 'text-good' : ''}`}>{i + 1}</div>
            {koe && <div className="kirjoituskone max-w-52 text-center leading-tight text-paperi @3xl:text-lg">{teksti}</div>}
            {valitsi.length > 0 && <div className="varjo max-w-52 text-center text-lg leading-tight font-bold @3xl:text-xl">{nimet(g, valitsi)}</div>}
          </div>
        );
      })}
    </div>
  );
}

const Mies = ({ x, className = 'h-10 w-10 @3xl:h-14 @3xl:w-14' }: { x: Kuva; className?: string }) => <span className="flex items-center gap-3 @3xl:gap-4"><Ikoni n={x.e} className={`shrink-0 ${className}`} /><span className="font-bold">{x.n}</span></span>;
/** Tutkintakansio: rivit näkyvät hetken ja sitten kansi menee kiinni. */
function Epaillyt({ rivit, tulos = false }: { rivit: { kuka: Kuva; ase: Kuva; huone: Kuva }[]; tulos?: boolean }) {
  const n = useAskel([ALKU, kellarinKesto({ laji: 'epaillyt', rivit }) - ALKU]);
  if (!tulos && n !== 1) return <div className="kortti grid h-[calc(var(--tvh,1vh)*40)] w-[60rem] max-w-full place-items-center px-8 text-center"><span className="kirjoituskone text-4xl @3xl:text-6xl">{n ? 'Kuka oli missä ja millä?' : 'Tutkintakansio'}</span></div>;
  return (
    <div className={`kortti grid max-w-full grid-cols-[repeat(3,auto)] gap-x-10 px-8 py-4 text-xl @3xl:gap-x-20 @3xl:px-12 @3xl:py-6 @3xl:text-3xl ${tulos ? 'gap-y-1.5 @3xl:!text-2xl' : 'gap-y-2 @3xl:gap-y-4'}`}>
      {['Kuka', 'Ase', 'Missä'].map((x) => <span key={x} className="kirjoituskone border-b-2 border-muste/30 pb-1 text-base text-muste/70 @3xl:text-xl">{x}</span>)}
      {rivit.map((r) => [r.kuka, r.ase, r.huone].map((x) => <Mies key={x.n} x={x} className={tulos ? 'h-8 w-8 @3xl:h-10 @3xl:w-10' : undefined} />))}
    </div>
  );
}

function Hissit({ v, g, koe, vastaukset }: Pick<C, 'v' | 'g'> & { koe?: Kellarikoe & { laji: 'hissit' }; vastaukset?: Record<string, unknown> }) {
  return (
    <div className="flex items-end justify-center gap-10 @3xl:gap-16">
      {[0, 1].map((i) => {
        const kyydissa = koe ? (v.uhrit as string[]).filter((u) => vastaukset?.[u] === i) : [];
        const putosi = koe?.pudonneet.includes(i);
        return (
          <div key={i} className="flex flex-col items-center gap-2">
            <Veri n={!koe ? 'hissi-kiinni' : putosi ? 'hissi-pudonnut' : 'hissi-auki'} className={koe ? 'h-[calc(var(--tvh,1vh)*34)] w-auto' : `${KORKEUS} w-auto`} />
            <div className="varjo font-display text-3xl leading-none @3xl:text-5xl">{KIRJAIMET[i]}{koe && <span className={`ml-4 text-2xl @3xl:text-3xl ${putosi ? 'text-accent' : 'text-good'}`}>{putosi ? 'Putosi' : 'Kesti'}</span>}</div>
            {koe && <div className="varjo max-w-80 text-center text-lg leading-tight font-bold @3xl:text-2xl">{kyydissa.length ? nimet(g, kyydissa) : 'Tyhjä'}</div>}
          </div>
        );
      })}
    </div>
  );
}

function Maljat({ v, g, koe, vastaukset }: Pick<C, 'v' | 'g'> & { koe?: Kellarikoe & { laji: 'maljat' }; vastaukset?: Record<string, unknown> }) {
  return (
    <div className={`grid grid-cols-6 items-start ${koe ? 'gap-2' : 'gap-4 @3xl:gap-7'}`}>
      {Array.from({ length: MUKEJA }, (_, i) => {
        const myrkkya = koe?.myrkytetyt.includes(i);
        const joi = koe ? (v.uhrit as string[]).filter((u) => vastaukset?.[u] === i) : [];
        return (
          <div key={i} className={`flex flex-col items-center gap-1 text-center ${koe ? 'w-36' : 'w-32 @3xl:w-44'}`}>
            <Veri n="malja" className={`w-auto max-w-full ${koe ? 'h-[calc(var(--tvh,1vh)*22)]' : 'h-[calc(var(--tvh,1vh)*27)]'} ${koe && !myrkkya ? 'opacity-55' : ''}`} style={myrkkya ? { filter: 'hue-rotate(70deg) saturate(1.7) brightness(1.15) drop-shadow(0 0 14px #8fbf3f)' } : undefined} />
            <div className="varjo font-display text-3xl leading-none @3xl:text-4xl">{KIRJAIMET[i]}</div>
            {myrkkya && <div className="text-lg leading-tight font-extrabold text-[#b9dd6a] @3xl:text-xl">Myrkytetty{koe!.myrkyttajat[i]?.length ? <span className="block text-base font-semibold text-white/85 @3xl:text-lg">{nimet(g, koe!.myrkyttajat[i])}</span> : null}</div>}
            {joi.length > 0 && <div className="varjo text-lg leading-tight font-bold @3xl:text-xl">Joi: {nimet(g, joi)}</div>}
          </div>
        );
      })}
    </div>
  );
}

function Luukut({ v, g, koe, vastaukset }: Pick<C, 'v' | 'g'> & { koe?: Kellarikoe & { laji: 'luukut' }; vastaukset?: Record<string, unknown> }) {
  return (
    <div className="grid grid-cols-3 gap-2 @3xl:gap-3">
      {Array.from({ length: KAAPPEJA }, (_, i) => {
        const avasi = koe ? (v.uhrit as string[]).filter((u) => (vastaukset?.[u] as number[] | undefined)?.includes(i)) : [];
        return (
          <div key={i} className="relative h-[calc(var(--tvh,1vh)*14.5)]" style={{ aspectRatio: 1 }}>
            <Veri n={koe?.vaarat.includes(i) ? 'luukku-isanta' : avasi.length ? 'luukku-auki' : 'luukku-kiinni'} className="h-full w-full" />
            <span className="absolute top-0 left-0 grid h-8 w-8 place-items-center rounded-br-md bg-paperi font-display text-lg leading-none text-muste @3xl:h-10 @3xl:w-10 @3xl:text-2xl">{i + 1}</span>
            {avasi.length > 0 && <span className="absolute inset-x-0 bottom-0 bg-black/75 px-1 text-center text-sm leading-tight font-bold @3xl:text-base">{avasi.map((u) => g.players[u]?.name).join(', ')}</span>}
          </div>
        );
      })}
    </div>
  );
}

/** Vieraat tulevat vasemmalta ja lähtevät oikealle. Ovi pysyy paikallaan. */
function Vieraskirja({ tapahtumat }: { tapahtumat: number[] }) {
  const n = useAskel([ALKU, ...tapahtumat.map(() => VIERAS)]);
  const nyt = n > 0 ? tapahtumat[n - 1] : undefined;
  return (
    <div className="relative h-[calc(var(--tvh,1vh)*42)] w-[84rem] max-w-full overflow-hidden rounded-md bg-[linear-gradient(180deg,#17201f,#2a1a13_70%,#120b08_70%,#1d120d)]">
      <Veri n="ovi-kiinni" className="absolute bottom-[4%] left-1/2 h-[88%] w-auto -translate-x-1/2" />
      <span className="kirjoituskone absolute top-[32.5%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-muste @3xl:text-3xl">Vieraat</span>
      {nyt !== undefined && nyt !== 0 && Array.from({ length: Math.abs(nyt) }, (_, i) => {
        // jonossa peräkkäin samalla vauhdilla: jokainen erottuu omanaan
        const matka = Math.max(0.75, 1.65 - (Math.abs(nyt) - 1) * 0.24);
        const vali = Math.abs(nyt) > 1 ? (1.65 - matka) / (Math.abs(nyt) - 1) : 0;
        return (
          <motion.div key={`${n}-${i}`} className="aina absolute bottom-[2%] h-[72%]" initial={{ left: nyt > 0 ? '-14%' : '46.5%', opacity: nyt > 0 ? 1 : 0 }} animate={{ left: nyt > 0 ? '46.5%' : '102%', opacity: nyt > 0 ? [1, 1, 0] : [0, 1, 1] }} transition={{ delay: i * vali, duration: matka, ease: 'linear', times: nyt > 0 ? [0, 0.88, 1] : [0, 0.12, 1] }}>
            <Veri n="vieras" className="h-full w-auto max-w-none" />
          </motion.div>
        );
      })}
    </div>
  );
}

/** Kirje näkyy hetken ja palaa sitten. */
function Lunnas({ viesti }: { viesti: string }) {
  const n = useAskel([ALKU, kellarinKesto({ laji: 'lunnas' }) - ALKU]);
  return (
    <div className="grid h-[calc(var(--tvh,1vh)*40)] w-[72rem] max-w-full place-items-center rounded-sm bg-[#b9a98a] p-8 shadow-2xl" style={{ rotate: '-1deg' }}>
      {n === 1 ? <Kiristyskirje teksti={viesti} className="text-4xl @3xl:text-6xl" /> : <span className="kirjoituskone text-center text-3xl text-muste @3xl:text-5xl">{n ? 'Mitä kirjeessä luki?' : 'Oven alta työnnettiin kirje'}</span>}
    </div>
  );
}

const Ehdot = ({ ruudut, oikeat, tiivis }: { ruudut: { e: string; n: string; luku: number }[]; oikeat?: number[]; tiivis?: boolean }) => (
  <div className="grid grid-cols-3 gap-2 @3xl:gap-3">
    {ruudut.map((r, i) => (
      <div key={r.n} className={`relative grid w-32 place-items-center rounded-md @3xl:w-44 ${tiivis ? 'h-[calc(var(--tvh,1vh)*11.5)]' : 'h-[calc(var(--tvh,1vh)*13.5)]'} ${!oikeat ? 'bg-[#120d0b]/90 text-paperi' : oikeat.includes(i) ? 'bg-good text-muste' : 'bg-[#120d0b]/70 text-white/35'}`}>
        <span className="absolute top-1 left-2.5 font-display text-2xl leading-none @3xl:text-3xl">{r.luku}</span><Ikoni n={r.e} className="h-[60%] w-auto" />
      </div>
    ))}
  </div>
);

// ---------- koe ----------

const SANOMA: Record<string, string> = { 'yksi-totta': 'Vain yksi kyltti puhuu totta.', 'yksi-valhe': 'Vain yksi kyltti valehtelee.' };
function KoeKuva({ v, g }: C) {
  switch (v.laji as Kellarikoe['laji']) {
    case 'sormi': return <Kadet v={v} g={g} />;
    case 'puukko': return <Puukkopeli jono={v.jono} />;
    case 'ovet': return <div className="flex flex-col items-center gap-3"><Lappu className="!bg-accent text-2xl [background:var(--color-accent)] @3xl:text-3xl">{SANOMA[v.tosia]}</Lappu><Ovet v={v} g={g} /></div>;
    case 'mieli': case 'anomus': return <div className="kortti grid min-h-[calc(var(--tvh,1vh)*30)] w-[70rem] max-w-full place-items-center px-10 py-8" style={{ rotate: '-.8deg' }}><p className="kirjoituskone text-center text-4xl leading-tight text-balance @3xl:text-6xl">{v.aihe}</p></div>;
    case 'epaillyt': return <Epaillyt rivit={v.rivit} />;
    case 'salkku': return (
      <div className="flex items-center gap-8 @3xl:gap-14">
        <Veri n="salkku" className="h-[calc(var(--tvh,1vh)*38)] w-auto" />
        <div className="grid gap-3 text-xl @3xl:text-3xl">
          {([['Kukaan ei ota', 'kaikki selviävät', 'text-good'], ['Osa ottaa', 'ottajat rikastuvat, muut kuolevat', 'text-[#e2c48a]'], ['Kaikki ottavat', 'kaikki kuolevat', 'text-accent']] as const).map(([a, b, vari]) => <div key={a} className="rounded-md bg-[#120d0b]/88 px-6 py-3"><span className={`block font-display ${vari}`}>{a}</span><span className="font-semibold">{b}</span></div>)}
        </div>
      </div>
    );
    case 'hissit': return <Hissit v={v} g={g} />;
    case 'maljat': return <Maljat v={v} g={g} />;
    case 'luukut': return <Luukut v={v} g={g} />;
    case 'vieraat': return <Vieraskirja tapahtumat={v.tapahtumat} />;
    case 'lunnas': return <Lunnas viesti={v.viesti} />;
    case 'verisana': return (
      <div className="flex flex-col items-center gap-6">
        <div className="grid min-h-[calc(var(--tvh,1vh)*28)] place-items-center px-6"><Verikirjaimet teksti={v.kirjaimet} className="text-7xl @3xl:text-9xl @7xl:text-[10rem]" /></div>
        <Lappu className="text-2xl @3xl:text-4xl">Vihje: {v.vihje}</Lappu>
      </div>
    );
    case 'ehdot': return (
      <div className="flex items-center gap-8 @3xl:gap-14">
        <ol className="kortti kirjoituskone grid max-w-3xl gap-3 px-8 py-6 text-2xl leading-snug @3xl:text-[2.1rem]">{(v.saannot as string[]).map((x, i) => <li key={x} className="flex gap-3"><b className="text-[#9c1c12]">{i + 1}.</b><span>{x}</span></li>)}</ol>
        <Ehdot ruudut={v.ruudut} />
      </div>
    );
    case 'verta': return <Veripussi maara={42} raja={v.raja} className={KORKEUS} />;
    case 'nopat': return (
      <div className="flex items-center gap-8 @3xl:gap-14">
        <Veri n="isanta" className="h-[calc(var(--tvh,1vh)*40)] w-auto" />
        <div className="flex flex-col items-center gap-4"><span className="font-display text-3xl @3xl:text-4xl">Isäntä heitti</span><span className="font-display text-9xl leading-none text-accent @3xl:text-[11rem]">{v.tavoite}</span><span className="flex gap-4"><Luunoppa n={6} className="h-16 w-16 -rotate-6 @3xl:h-20 @3xl:w-20" /><Luunoppa n={5} className="h-16 w-16 rotate-6 @3xl:h-20 @3xl:w-20" /><Luunoppa n={(v.tavoite % 6) + 1} className="h-16 w-16 -rotate-3 @3xl:h-20 @3xl:w-20" /></span></div>
      </div>
    );
  }
}
const Koe = (c: C) => (
  <>
    <div className="flex flex-col items-center gap-2 @3xl:gap-3"><Iso className="text-4xl text-accent @3xl:text-6xl">{c.v.nimi}</Iso><Teksti>{c.v.ohje}</Teksti></div>
    <KoeKuva {...c} />
    {c.v.veikkaus && <p className="varjo kirjoituskone text-lg text-paperi @3xl:text-3xl">Muut veikkaavat, kuka kuolee.</p>}
  </>
);
const Ansa = ({ v, g }: C) => (
  <>
    <div className="flex flex-col items-center gap-2 @3xl:gap-3"><Iso className="text-4xl text-accent @3xl:text-6xl">{v.nimi}</Iso><Teksti>{v.ohje}</Teksti></div>
    <Maljat v={v} g={g} />
    <p className="varjo kirjoituskone text-xl text-paperi @3xl:text-3xl">Janoinen vieras: {nimet(g, v.uhrit)}</p>
  </>
);
const Aanestys = ({ v }: C) => {
  const options = v.options as { id: string; text: string }[];
  return (
    <>
      <div className="flex flex-col items-center gap-2 @3xl:gap-3"><Iso className="text-4xl text-accent @3xl:text-6xl">Kenet säästetään?</Iso><Teksti>{v.aihe}</Teksti></div>
      <div className={`grid w-full max-w-[100rem] gap-4 ${options.length > 2 ? '@3xl:grid-cols-2' : ''} ${options.length > 6 ? '@7xl:grid-cols-3' : ''}`}>
        {options.map((o, i) => <div key={o.id} className="kortti kirjoituskone grid min-h-20 place-items-center px-6 py-4 text-center text-2xl leading-tight text-balance @3xl:min-h-28 @3xl:text-4xl" style={{ rotate: `${(i % 3) - 1}deg` }}>{o.text}</div>)}
      </div>
    </>
  );
};

// ---------- tulos ----------

/** Oikea ratkaisu. Kokeissa, joissa sitä ei ole, tuloksen kertovat uhrien kortit. */
function Ratkaisu({ v, g }: C) {
  const k = v.koe as Kellarikoe;
  const vastaukset = (v.vastaukset ?? {}) as Record<string, unknown>;
  const Oikea = ({ children }: { children: ReactNode }) => <div data-testid="oikea-vastaus" className="flex items-center gap-4 rounded-md bg-good px-7 py-3 text-muste"><Rasti className="h-9 w-9 @3xl:h-12 @3xl:w-12" /><span className="font-display text-4xl leading-none @3xl:text-6xl">{children}</span></div>;
  switch (k.laji) {
    case 'sormi': return <Kadet v={v} g={g} kohtalot={v.kohtalot} />;
    case 'puukko': return <Puukkopeli jono={k.jono} tulos />;
    case 'ovet': return <Ovet v={v} g={g} koe={k} vastaukset={vastaukset} />;
    case 'mieli': {
      const sanat = vakiOf(v).filter((x) => typeof vastaukset[x.uid] === 'string');
      const pelasti = [...(v.osuneet as string[]), ...Object.keys(v.kohtalot).filter((u) => v.kohtalot[u].elossa)];
      return (
        <div className="flex max-w-4xl flex-col items-center gap-4">
          <p className="varjo kirjoituskone text-center text-2xl text-balance @3xl:text-3xl">{k.aihe}</p>
          <div className="flex flex-wrap justify-center gap-3">{sanat.map((x) => <span key={x.uid} className={`rounded-md px-4 py-2 text-center leading-tight ${pelasti.includes(x.uid) ? 'bg-good text-muste' : 'kortti'}`}><span className="kirjoituskone block text-2xl @3xl:text-4xl">{vastaukset[x.uid] as string}</span><span className="text-base font-bold opacity-80 @3xl:text-lg">{g.players[x.uid]?.name}</span></span>)}</div>
        </div>
      );
    }
    case 'anomus': return (
      <div className="flex w-full max-w-4xl flex-col items-stretch gap-3">
        <p className="varjo text-center text-xl font-semibold text-balance @3xl:text-2xl">{k.aihe}</p>
        {(v.anomukset as { id: string; uid: string; text: string }[]).map((x) => {
          const aanet = (v.aanet?.[x.uid] ?? []) as string[];
          return <div key={x.id} className="kortti flex items-center gap-4 px-5 py-2.5"><span className="min-w-0 flex-1"><span className="kirjoituskone block text-xl leading-tight @3xl:text-3xl">{x.text}</span><span className="text-base font-bold text-muste/75 @3xl:text-lg">{g.players[x.uid]?.name}</span></span><span className="shrink-0 text-right leading-tight"><span className="font-display text-3xl @3xl:text-5xl">{aanet.length}</span><span className="block max-w-48 text-sm font-semibold text-muste/75">{aanet.map((u) => g.players[u]?.name).join(', ')}</span></span></div>;
        })}
      </div>
    );
    case 'epaillyt': return (
      <div className="flex flex-col items-center gap-4">
        <Epaillyt rivit={k.rivit} tulos />
        <div className="grid gap-2">{k.kysymykset.map((q) => <div key={q.teksti} className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xl font-bold @3xl:text-3xl"><span className="varjo">{q.teksti}</span><span data-testid="oikea-vastaus" className="flex items-center gap-2 rounded-md bg-good px-4 py-1 text-muste"><Ikoni n={q.options[q.oikea].e} className="h-8 w-8" />{q.options[q.oikea].n}</span></div>)}</div>
      </div>
    );
    case 'salkku': return <div className="flex flex-col items-center gap-3"><Veri n="salkku" className="h-[calc(var(--tvh,1vh)*32)] w-auto" /><p className="varjo max-w-3xl text-center text-2xl font-extrabold text-balance @3xl:text-4xl">{!k.ottajat.length ? 'Kukaan ei koskenut salkkuun.' : k.ottajat.length === (v.uhrit as string[]).length ? 'Kaikki tarttuivat salkkuun.' : `Salkun ${k.ottajat.length > 1 ? 'veivät' : 'vei'} ${nimet(g, k.ottajat)}.`}</p></div>;
    case 'hissit': return <Hissit v={v} g={g} koe={k} vastaukset={vastaukset} />;
    case 'maljat': return <Maljat v={v} g={g} koe={k} vastaukset={vastaukset} />;
    case 'luukut': return <Luukut v={v} g={g} koe={k} vastaukset={vastaukset} />;
    case 'vieraat': return <div className="flex items-center gap-6"><Veri n="vieras" className="h-[calc(var(--tvh,1vh)*36)] w-auto" /><div className="flex flex-col items-center gap-3"><p className="varjo text-2xl font-bold @3xl:text-3xl">Yöksi jäi</p><Oikea>{k.oikea}</Oikea></div></div>;
    case 'lunnas': return <div data-testid="oikea-vastaus" className="grid w-full max-w-4xl place-items-center rounded-sm bg-[#b9a98a] p-6"><Kiristyskirje teksti={k.viesti} className="text-3xl @3xl:text-5xl" /></div>;
    case 'verisana': return <div className="flex flex-col items-center gap-5"><p className="varjo text-center text-2xl font-bold text-balance @3xl:text-3xl">{k.vihje}</p><Oikea>{k.sana}</Oikea></div>;
    case 'ehdot': return (
      <div className="flex flex-wrap items-center justify-center gap-6">
        <ol className="varjo grid max-w-md gap-2 text-lg leading-snug font-semibold @3xl:text-xl">{k.saannot.map((x, i) => <li key={x}><b className="text-accent">{i + 1}.</b> {x}</li>)}</ol>
        <div data-testid="oikea-vastaus"><Ehdot ruudut={k.ruudut} oikeat={k.oikeat} tiivis /></div>
      </div>
    );
    case 'verta': return <div className="flex flex-wrap items-end justify-center gap-6">{(v.uhrit as string[]).slice(0, 6).map((u) => <div key={u} className="flex flex-col items-center gap-1"><Veripussi maara={typeof vastaukset[u] === 'number' ? (vastaukset[u] as number) : 0} raja={k.raja} className={(v.uhrit as string[]).length > 3 ? 'h-[calc(var(--tvh,1vh)*24)]' : 'h-[calc(var(--tvh,1vh)*36)]'} /><span className="varjo text-xl font-bold @3xl:text-2xl">{g.players[u]?.name}</span></div>)}</div>;
    case 'nopat': return (
      <div className="flex flex-col items-center gap-4">
        <p className="varjo font-display text-3xl @3xl:text-5xl">Isännän tulos: <span className="text-accent">{k.tavoite}</span></p>
        {(v.uhrit as string[]).slice(0, 6).map((u) => {
          const x = typeof vastaukset[u] === 'number' ? (vastaukset[u] as number) : 0;
          return <div key={u} className="flex w-full items-center gap-4 rounded-md bg-[#120d0b]/85 px-5 py-2"><span className="w-44 truncate text-xl font-bold @3xl:text-2xl">{g.players[u]?.name}</span><span className="flex min-w-80 gap-1.5">{(k.nopat[u] ?? []).slice(0, x).map((s, i) => <Luunoppa key={i} n={s} className="h-9 w-9 @3xl:h-12 @3xl:w-12" />)}</span><span className="font-display text-3xl @3xl:text-4xl">{vastausSanoina(k, vastaukset[u], u)}</span></div>;
        })}
        <p className="text-lg text-white/80">Yli {NOPPA_RAJA} on kuolemaksi.</p>
      </div>
    );
  }
}

function Tulos(c: C) {
  const { v, g } = c;
  const k = v.koe as Kellarikoe;
  const uhrit = v.uhrit as string[];
  const kohtalot = v.kohtalot as Record<string, Kohtalo>;
  const veikkaajat = k.laji === 'mieli' ? [] : (v.osuneet as string[]);
  const monta = uhrit.length > 4;
  return (
    <div className="grid w-full max-w-[120rem] items-center gap-x-10 gap-y-4 @3xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="flex min-w-0 justify-center"><Ratkaisu {...c} /></div>
      <div className="flex min-w-0 flex-col gap-3 @3xl:gap-4">
        <Repliikki className="text-2xl @3xl:text-[2.1rem]">{v.say}</Repliikki>
        <ul className={`grid gap-2 @3xl:gap-2.5 ${monta ? 'grid-cols-2' : ''}`}>
          {uhrit.map((u) => {
            const x = kohtalot[u];
            if (!x) return null;
            return (
              <li key={u} className="flex min-w-0 items-center gap-3 rounded-md bg-[#120d0b]/88 p-2 pr-4">
                <Muotokuva g={g} uid={u} kuollut={!x.elossa} className={monta ? 'h-14 w-14' : 'h-16 w-16 @3xl:h-24 @3xl:w-24'} />
                <span className="min-w-0 flex-1 leading-tight">
                  <span className={`block truncate font-extrabold ${monta ? 'text-lg' : 'text-xl @3xl:text-3xl'}`}>{g.players[u]?.name}</span>
                  {k.laji !== 'mieli' && k.laji !== 'anomus' && k.laji !== 'nopat' && <span className={`block font-semibold text-white/85 ${monta ? 'text-sm' : 'text-base @3xl:text-xl'}`}>{vastausSanoina(k, v.vastaukset?.[u], u)}</span>}
                  {(x.raha || (x.sormi !== undefined && k.laji !== 'sormi')) && <span className={`block font-bold ${monta ? 'text-sm' : 'text-base @3xl:text-xl'}`}>{x.sormi !== undefined && k.laji !== 'sormi' && <span className="text-[#ff9a85]">Menetti {SORMEN[x.sormi]} </span>}{x.raha ? <span className="text-[#e2c48a]">+{euroa(x.raha)}</span> : null}</span>}
                </span>
                <Leima elossa={x.elossa} className={monta ? 'text-lg' : 'text-2xl @3xl:text-4xl'} />
              </li>
            );
          })}
        </ul>
        {v.ruumis && <p className="varjo text-xl leading-snug font-bold text-balance @3xl:text-2xl"><span className="text-accent">{g.players[v.ruumis.uusi]?.name}</span> on rikkain aave ja vie vapaan ruumiin. Motellissa on taas yksi elävä.</p>}
        {v.saastetty && <p className="varjo text-xl leading-snug font-bold text-balance @3xl:text-2xl">Isäntä säästi rikkaimman uhrin. Tyhjä motelli olisi tylsä.</p>}
        {veikkaajat.length > 0 && <p className="varjo text-lg leading-snug font-semibold text-balance @3xl:text-xl">Oikein {veikkaajat.length > 1 ? 'veikkasivat' : 'veikkasi'} {nimet(g, veikkaajat)}. <span className="text-[#e2c48a]">+50 €</span></p>}
      </div>
    </div>
  );
}

// ---------- pako ----------

interface Juoksija { uid: string; pos: number; ennen: number; elava: boolean; kiinni: boolean }
interface Pakotila { maali: number; isanta: number; kierros: number; karki: string | null; juoksijat: Juoksija[] }
const ALUSTA = -4;

/** Käytävä: Isäntä pimeässä vasemmalla, valoisa ovi oikealla ja kaikki siltä väliltä. */
function Pakorata({ v, g, syotteet, korkeus = 38 }: Pick<C, 'v' | 'g' | 'syotteet'> & { korkeus?: number }) {
  const p = v.pako as Pakotila;
  const liike = v.kind === 'l-veri-pako-tulos';
  const paikka = (n: number) => 6 + (Math.max(0, Math.min(p.maali, n) - ALUSTA) / (p.maali - ALUSTA)) * 81;
  // jokaisella on oma ratansa koko paon ajan: nimet eivät mene päällekkäin ja juoksijaa on helppo seurata
  const ratoja = p.juoksijat.length;
  const koko = ratoja <= 5 ? 'h-11 w-11 text-2xl' : ratoja <= 7 ? 'h-9 w-9 text-xl' : 'h-7 w-7 text-lg';
  const odotetaan = g.phase?.input ? expectedResponders(g) : [];
  return (
    <div className="relative w-full overflow-hidden rounded-md bg-[#0c0807]" style={{ height: `calc(var(--tvh, 1vh) * ${korkeus})` }}>
      {/* matto, askelviivat ja oven valo */}
      <div className="absolute inset-x-0 top-[7%] bottom-[7%] bg-[linear-gradient(90deg,#190605,#3a0c09_45%,#6b2a1d)]" />
      {Array.from({ length: p.maali - ALUSTA }, (_, i) => <span key={i} className="absolute top-[7%] bottom-[7%] w-px bg-black/45" style={{ left: `${paikka(ALUSTA + i + 0.5)}%` }} />)}
      {Array.from({ length: ratoja - 1 }, (_, i) => <span key={i} className="absolute inset-x-0 h-px bg-black/35" style={{ top: `${7 + ((i + 1) * 86) / ratoja}%` }} />)}
      <div className="absolute inset-y-0 right-0 w-[34%] bg-[linear-gradient(270deg,rgb(226_232_214/.7),rgb(214_206_170/.28)_45%,transparent)]" />
      <Veri n="ovi-auki" className="absolute right-0 bottom-0 h-full w-auto" /><span className="absolute top-[7%] right-0 w-[13%] text-center"><span className="rounded-sm bg-[#1a0504] px-2 font-display text-2xl leading-tight text-[#ff4a35]">ULOS</span></span>
      <motion.div className="aina absolute inset-y-0 left-0 bg-[linear-gradient(270deg,transparent,#000_30%)]" initial={false} animate={{ width: `${paikka(p.isanta) + 9}%` }} transition={{ duration: 1.1 }} />
      <motion.div className="aina absolute inset-y-0 z-10 flex items-center" initial={false} animate={{ left: `${paikka(p.isanta) - 9}%` }} transition={{ duration: 1.1 }}><Veri n="isanta" className="h-[96%] w-auto" /></motion.div>
      {p.juoksijat.map((x, i) => {
        if (x.kiinni) return null;
        const vastasi = odotetaan.includes(x.uid) && syotteet?.[x.uid] !== undefined && onValmis(g, x.uid, syotteet[x.uid].value);
        return (
          <motion.div key={x.uid} className="aina absolute z-20 -translate-x-1/2 -translate-y-1/2" style={{ top: `${7 + ((i + 0.5) * 86) / ratoja}%` }} initial={{ left: `${paikka(liike ? x.ennen : x.pos)}%` }} animate={{ left: `${paikka(x.pos)}%` }} transition={{ duration: 1.1, ease: 'easeInOut' }}>
            <span className={`flex items-center gap-2 rounded-md p-0.5 pr-3 shadow-lg ${x.elava ? 'bg-paperi text-muste' : 'bg-[#1c2a2a]/92 text-[#bfd6d3]'} ${p.karki === x.uid ? 'outline-2 outline-white' : ''}`}>
              <Muotokuva g={g} uid={x.uid} kuollut={!x.elava} className={koko} />
              <span className={`!h-auto !w-auto leading-none font-extrabold whitespace-nowrap ${koko}`}>{g.players[x.uid]?.name}</span>
              {vastasi && <Rasti className="h-5 w-5 text-[#3f7d2c]" />}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
const Selite = ({ p, g }: { p: Pakotila; g: GameState }) => {
  const saaliit = p.juoksijat.filter((x) => x.kiinni).map((x) => x.uid);
  return (
    <p className="varjo flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-lg font-semibold @3xl:text-2xl">
      <span className="flex items-center gap-2"><i aria-hidden className="h-5 w-5 rounded-sm bg-paperi" />Elävä</span>
      <span className="flex items-center gap-2"><i aria-hidden className="h-5 w-5 rounded-sm bg-[#1c2a2a] outline-1 outline-[#bfd6d3]" />Aave</span>
      {saaliit.length > 0 && <span className="text-[#ff9a85]">Isäntä sai kiinni: {nimet(g, saaliit)}</span>}
    </p>
  );
};

function Pako({ v, g, syotteet }: C) {
  const tulos = v.kind === 'l-veri-pako-tulos';
  const p = v.pako as Pakotila;
  const vaihdot = (v.vaihdot ?? []) as { uusi: string; vanha: string }[];
  return (
    <>
      <Pakorata v={v} g={g} syotteet={syotteet} />
      <div className="flex w-full max-w-[104rem] flex-col items-center gap-4 @3xl:gap-5">
        <Iso className="text-3xl @3xl:text-5xl">{v.prompt}</Iso>
        <div className="grid w-full gap-3 @3xl:grid-cols-3">
          {(v.items as string[]).map((x, i) => {
            const oikein = tulos && v.oikein[i];
            return <div key={x} data-testid={oikein ? 'oikea-vastaus' : undefined} className={`flex min-h-16 items-center gap-3 rounded-md px-5 py-2 text-xl leading-tight font-extrabold @3xl:min-h-24 @3xl:text-3xl ${oikein ? 'bg-good text-muste' : tulos ? 'bg-[#120d0b]/80 text-white/50 line-through' : 'bg-[#120d0b]/90'}`}><span className="min-w-0 flex-1 text-balance">{x}</span>{oikein && <Rasti className="h-8 w-8" />}{!tulos && p.karki && i === 2 && <span className="max-w-40 text-right text-base leading-tight font-semibold text-white/70">Kärki ei näe tätä</span>}</div>;
          })}
        </div>
        {vaihdot.length > 0
          ? <p className="varjo text-center text-2xl font-extrabold text-balance @3xl:text-3xl">{vaihdot.map((x) => <span key={x.uusi} className="block"><span className="text-accent">{g.players[x.uusi]?.name}</span> ohitti elävän ja vei ruumiin: {g.players[x.vanha]?.name} on nyt aave.</span>)}</p>
          : tulos ? <Selite p={p} g={g} /> : <Teksti>Valitse kaikki, jotka sopivat. Jokainen oikea valinta on askel kohti ovea.</Teksti>}
      </div>
    </>
  );
}
const Ovi = ({ v, g }: C) => (
  <>
    <Iso className="text-5xl text-accent @3xl:text-8xl">Ulko-ovi aukesi</Iso>
    <Repliikki className="max-w-5xl text-center text-2xl @3xl:text-4xl">{v.say}</Repliikki>
    <Pakorata v={v} g={g} korkeus={42} />
    <Teksti>Elävillä on etumatkaa ja raha tuo lisäaskelia. Aave, joka ohittaa elävän, vie hänen ruumiinsa. Vain elävä pääsee ulos.</Teksti>
  </>
);
function Loppu({ v, g }: C) {
  const voittaja = v.voittaja as string;
  const muut = [...(v.pako as Pakotila).juoksijat].filter((x) => x.uid !== voittaja).sort((a, b) => Number(a.kiinni) - Number(b.kiinni) || b.pos - a.pos);
  return (
    <div className="flex w-full max-w-[104rem] items-center justify-center gap-8 @3xl:gap-16">
      <div className="relative h-[calc(var(--tvh,1vh)*66)] shrink-0" style={{ aspectRatio: '520/860' }}>
        <Veri n="ovi-auki" className="h-full w-full" />
        {/* voittaja kävelee ovesta aamuun: oma hahmo tai hattupäinen vieras */}
        <motion.div initial={{ scale: 1.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.1 }} className="absolute inset-x-[22%] bottom-[9%] grid origin-bottom place-items-center">{HAHMOJA_ON ? <span className="block aspect-square w-full"><Avatar id={g.players[voittaja]?.avatar ?? ''} name={g.players[voittaja]?.name} size="taysi" /></span> : <Veri n="vieras" className="h-[calc(var(--tvh,1vh)*32)] w-auto" style={{ filter: 'brightness(.55)' }} />}</motion.div>
      </div>
      <div className="flex min-w-0 flex-col gap-5">
        <div><div className="font-display text-2xl text-accent @3xl:text-4xl">Ainoa, joka pääsi ulos</div><h1 className="varjo font-display text-6xl leading-none @3xl:text-9xl">{g.players[voittaja]?.name}</h1></div>
        <Repliikki>{v.say}</Repliikki>
        <ul className="flex flex-wrap gap-2.5">{muut.map((x) => <li key={x.uid} className="flex items-center gap-2.5 rounded-md bg-[#120d0b]/85 py-1.5 pr-4 pl-1.5"><Muotokuva g={g} uid={x.uid} kuollut className="h-12 w-12" /><span className="leading-tight"><span className="block text-lg font-bold @3xl:text-xl">{g.players[x.uid]?.name}</span><span className="kirjoituskone text-white/75">{x.kiinni ? 'Isännän saalis' : 'jäi motelliin'}</span></span></li>)}</ul>
      </div>
    </div>
  );
}

const Alku = ({ v }: C) => (
  <div className="flex w-full flex-1 flex-row-reverse items-end justify-between gap-8 @3xl:gap-14">
    <Veri n="isanta" className="h-[calc(var(--tvh,1vh)*68)] w-auto shrink-0 @7xl:mr-[4%]" />
    <div className="flex min-w-0 flex-col gap-6 self-end pb-[calc(var(--tvh,1vh)*8)] @7xl:pl-[3%]">
      <Repliikki className="text-3xl leading-snug @3xl:text-6xl">{v.say}</Repliikki>
      <p className="varjo text-xl font-semibold @3xl:text-3xl">{v.total === 1 ? 'Yksi kysymys' : `${v.total} kysymystä`} ja yksi ulko-ovi.</p>
    </div>
  </div>
);

/** Sisältövaroitus ennen sääntöjä: jokainen ehtii jättää pelin väliin. */
const Varoitus = () => (
  <div className="flex w-full items-center justify-center gap-20">
    <div className="grid h-[27rem] w-[27rem] shrink-0 place-items-center rounded-[2.5rem] bg-[#d8281c] font-display text-[11rem] leading-none text-white">{t.host.k18}</div>
    <div className="flex max-w-[58rem] min-w-0 flex-col gap-6">
      <div>
        <h1 className="varjo font-display text-8xl leading-none">{t.varoitus.otsikko}</h1>
        <p className="varjo mt-4 text-4xl font-semibold">{t.varoitus.ikaraja(t.modes.verivisa.name)}</p>
      </div>
      <ul className="flex flex-col gap-3">
        {t.varoitus.kohdat.map(([kuva, teksti]) => (
          <li key={kuva} className="flex items-center gap-6 rounded-md bg-[#120d0b]/85 px-5 py-4 text-[2rem] leading-tight font-bold text-balance"><Ikoni n={kuva} className="h-16 w-16 shrink-0" />{teksti}</li>
        ))}
      </ul>
      <p className="varjo text-3xl font-semibold text-accent">{t.varoitus.ohje}</p>
    </div>
  </div>
);

/** Näkymä on sommiteltu tälle korkeudelle ja leveydelle. Muilla ruuduilla se suurenee tai pienenee kokonaisena. */
const POHJA = { h: 960, w: 1640 };
/** Sovittaa näkymän ruutuun: sama sommittelu joka televisiolla ja vielä pienempänä, jos sisältöä on paljon. */
function useSovitus(vaihe: string) {
  const ulko = useRef<HTMLDivElement>(null);
  const sisus = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const u = ulko.current;
    const s = sisus.current;
    if (!u || !s) return;
    const sovita = () => {
      const korkeus = (parseFloat(getComputedStyle(u).getPropertyValue('--tvh')) || innerHeight / 100) * 100;
      let k = Math.max(0.35, Math.min(korkeus / POHJA.h, u.clientWidth / POHJA.w));
      for (let n = 0; n < 12; n++) {
        s.style.zoom = k.toFixed(3);
        if (s.scrollHeight <= s.clientHeight + 1) break;
        k *= 0.95;
      }
      u.dataset.koko = k.toFixed(2);
    };
    sovita();
    const vahti = new ResizeObserver(sovita);
    vahti.observe(u);
    void document.fonts?.ready.then(sovita);
    return () => vahti.disconnect();
  }, [vaihe]);
  return [ulko, sisus] as const;
}

export function VeriStage({ c }: { c: C }) {
  const { v } = c;
  useEffect(esilataaVeri, []);
  const [ulko, sisus] = useSovitus(`${v.kind}-${v.index ?? ''}-${v.pako?.kierros ?? ''}`);
  const uhrit = (v.uhrit ?? v.kellarissa ?? []) as string[];
  const Nakyma = { varoitus: Varoitus, alku: Alku, kysymys: Kysymys, vastaus: VastausNakyma, ansa: Ansa, koe: Koe, aanestys: Aanestys, tulos: Tulos, ovi: Ovi, pako: Pako, loppu: Loppu }[String(v.kind).split('-')[2]] ?? Alku;
  // paossa kaikki näkyvät radalla ja lopussa voittajan vieressä
  const lista = !/^l-veri-(varoitus|ovi|pako|loppu)/.test(v.kind);
  return (
    <div ref={ulko} className="relative min-h-72 flex-1" data-testid="verivisa">
      <div ref={sisus} className="absolute inset-0 flex flex-col gap-4 @3xl:gap-5" style={{ ['--tvh' as string]: `${POHJA.h / 100}px` }}>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 @3xl:gap-6"><Nakyma {...c} /></div>
        {lista && <Vieraslista v={v} g={c.g} syotteet={c.syotteet} uhrit={uhrit} />}
      </div>
    </div>
  );
}
