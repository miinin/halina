import { useState } from 'react';
import { motion } from 'motion/react';
import { korottaa, pokkaKay, POKKAJOKERI, pokkaOletus, type Vaite } from '@halina/engine';
import { Kasvot } from '../components/ui.tsx';
import { useAskelet } from '../lib/animaatiot.ts';
import { Ikoni, Nappi, Noppa } from './osat.tsx';
import { Nimi, Ohje, Otsikko, Pilleri, type C } from './palikat.tsx';
import { Iso, Kehote, Merkki, Pieni, Vihje, type LeiriCtx } from './puhelinosat.tsx';

/** Pokkanoppa: televisio ja puhelin. Säännöt: packages/engine/src/modes/leiri/pokkanoppa.ts */

const SILMAT = ['', 'ykköstä', 'kakkosta', 'kolmosta', 'nelosta', 'vitosta', 'kutosta'];
const YKSI = ['', 'ykkönen', 'kakkonen', 'kolmonen', 'nelonen', 'vitonen', 'kutonen'];
/** "4 kutosta", "1 vitonen" */
export const vaiteSanoin = ({ n, s }: Vaite) => `${n} ${n === 1 ? YKSI[s] : SILMAT[s]}`;

/** Ykkönen on jokeri ja näyttää siltä joka paikassa. */
export const PokkaNoppa = ({ n, className }: { n: number; className?: string }) => <Noppa n={n} jokeri={n === POKKAJOKERI} className={className} />;

/** Väite isona: määrä ja silmäluku. Koko tulee fonttikoosta. */
export const VaiteKuva = ({ v, className = '' }: { v: Vaite; className?: string }) => (
  <span role="img" aria-label={vaiteSanoin(v)} className={`inline-flex items-center gap-[.22em] font-display leading-none font-extrabold tabular-nums ${className}`}>{v.n}<span aria-hidden className="text-[.6em]">×</span><PokkaNoppa n={v.s} className="h-[1.1em] w-[1.1em]" /></span>
);
/** Noppa nurin: silmäluku on vain omistajan tiedossa. */
export const Piilonoppa = ({ className = 'h-16 w-16' }: { className?: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden className={`shrink-0 ${className}`}><rect x="3" y="3" width="94" height="94" rx="20" fill="#2f5563" stroke="#fff6e4" strokeWidth="5" /><path d="M36 38a14 14 0 1 1 20 13c-5 2-6 5-6 10" fill="none" stroke="#fff6e4" strokeWidth="9" strokeLinecap="round" /><circle cx="50" cy="76" r="6" fill="#fff6e4" /></svg>
);

// ---------- televisio ----------

/** Jokaisen nopat. `nopat` puuttuu, kun ne ovat vielä piilossa. */
function Poyta({ c, nopat, silma, vuoro, havisi }: { c: C; nopat?: Record<string, number[]>; silma?: number; vuoro?: string; havisi?: string }) {
  const { v, g } = c;
  const jono = (v.jono as string[]).filter((u) => g.players[u]);
  const koko = jono.length > 6 ? 'h-10 w-10 @3xl:h-13 @3xl:w-13' : jono.length > 3 ? 'h-11 w-11 @3xl:h-14 @3xl:w-14' : 'h-11 w-11 @3xl:h-16 @3xl:w-16';
  return (
    <ul className="flex max-w-[94rem] flex-wrap justify-center gap-3 @3xl:gap-4">
      {jono.map((u) => {
        // paljastuksessa näytetään kierroksen heitot: hävinneen noppa lähtee vasta seuraavalla kierroksella
        const omat = nopat ? (nopat[u] ?? []) : Array.from({ length: v.maarat[u] ?? 0 }, () => 0);
        const putosi = !omat.length;
        return (
          <li key={u} className={`flex flex-col items-center gap-2 rounded-2xl px-4 py-2.5 ${putosi ? 'bg-black/25 text-white/65' : 'bg-black/50'} ${u === vuoro ? 'ring-4 ring-accent' : u === havisi ? 'ring-4 ring-bad' : ''}`}>
            <span className="flex max-w-60 items-center gap-2.5 text-lg font-extrabold @3xl:text-2xl"><Kasvot id={g.players[u].avatar} /><span className="truncate">{g.players[u].name}</span></span>
            <span className="flex min-h-10 items-center gap-1.5 @3xl:min-h-13">
              {putosi ? <span className="font-semibold @3xl:text-xl">ei noppia</span> : omat.map((n, i) => (
                <span key={i} className={`rounded-[22%] transition-opacity duration-300 ${silma ? (pokkaKay(n, silma) ? 'ring-4 ring-good' : 'opacity-35') : ''}`}>{n ? <PokkaNoppa n={n} className={koko} /> : <Piilonoppa className={koko} />}</span>
              ))}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function Tulos({ c }: { c: C }) {
  const { v, g } = c;
  const nimi = (u: string) => g.players[u]?.name ?? 'Pelaaja';
  const k = useAskelet(2, 750);
  const jokereita = Object.values(v.nopat as Record<string, number[]>).flat().filter((x) => x === POKKAJOKERI).length;
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-6 @3xl:gap-12">
        <div className="kortti flex flex-col items-center gap-2 px-8 py-4"><span className="text-lg font-bold @3xl:text-2xl">{nimi(v.vaittaja)} väitti</span><VaiteKuva v={v.vaite} className="text-5xl @3xl:text-7xl" /></div>
        <div className={`kortti flex flex-col items-center gap-2 px-8 py-4 outline-[6px] ${k > 1 ? (v.piti ? 'outline-good' : 'outline-bad') : 'outline-transparent'}`}><span className="text-lg font-bold @3xl:text-2xl">Pöydässä oli</span><span className={k ? '' : 'invisible'}><VaiteKuva v={{ n: v.maara, s: v.vaite.s }} className="text-5xl @3xl:text-7xl" /></span>{jokereita > 0 && <span className={`flex items-center gap-2 text-lg font-bold @3xl:text-2xl ${k ? '' : 'invisible'}`}><PokkaNoppa n={POKKAJOKERI} className="h-8 w-8" /> {jokereita === 1 ? 'mukana 1 jokeri' : `mukana ${jokereita} jokeria`}</span>}</div>
      </div>
      <Poyta c={c} nopat={v.nopat} silma={k ? v.vaite.s : undefined} havisi={k > 1 ? v.havisi : undefined} />
      <div className={`flex flex-col items-center gap-3 ${k > 1 ? '' : 'invisible'}`}>
        <Otsikko>{v.piti ? 'Väite piti paikkansa!' : 'Väite oli pötyä!'}</Otsikko>
        {v.havisi && <Ohje><b>{nimi(v.havisi)}</b> {v.putosi ? 'menetti viimeisen noppansa.' : 'menettää yhden nopan.'}</Ohje>}
      </div>
    </>
  );
}

export function PokkaTv({ c }: { c: C }) {
  const { v, g } = c;
  if (v.kind === 'l-pokka-tulos') return <Tulos c={c} />;
  const vaite = v.vaite as (Vaite & { uid: string }) | null;
  const nimi = g.players[v.vuoro]?.name ?? '';
  return (
    <>
      <Otsikko pieni>Vuorossa <Nimi>{nimi}</Nimi></Otsikko>
      <div className="flex min-h-56 flex-col items-center justify-center gap-4 @3xl:min-h-80" aria-live="polite">
        {vaite ? (
          <motion.div key={`${vaite.n}-${vaite.s}`} data-testid="vaite" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.22 }} className="kortti flex flex-col items-center gap-3 px-12 py-6">
            <span className="text-xl font-bold @3xl:text-3xl">{g.players[vaite.uid]?.name ?? 'Pelaaja'} väittää</span>
            <VaiteKuva v={vaite} className="text-7xl @3xl:text-9xl" />
          </motion.div>
        ) : (
          <><Ikoni n="dice-six-faces-five" className="h-28 w-28 @3xl:h-44 @3xl:w-44" /><Otsikko>Montako samaa on yhteensä?</Otsikko></>
        )}
      </div>
      <Poyta c={c} vuoro={v.vuoro} />
      <div className="flex flex-wrap items-center justify-center gap-4"><Pilleri>Pöydässä {v.yhteensa} noppaa</Pilleri><Pilleri><span className="flex items-center gap-2 whitespace-nowrap"><PokkaNoppa n={POKKAJOKERI} className="h-8 w-8" /> käy miksi tahansa</span></Pilleri><Ohje>{vaite ? 'Korota väitettä tai sano: En usko!' : 'Ensimmäinen väite'}</Ohje></div>
    </>
  );
}

// ---------- puhelin ----------

const Omat = ({ nopat, silma }: { nopat: number[]; silma?: number }) => (
  <div data-testid="omat-nopat" className="flex flex-wrap justify-center gap-2">{nopat.map((n, i) => <span key={i} className={`rounded-[22%] ${silma && pokkaKay(n, silma) ? 'ring-4 ring-good' : ''}`}><PokkaNoppa n={n} className={nopat.length > 4 ? 'h-13 w-13' : 'h-16 w-16 matala:h-14 matala:w-14'} /></span>)}</div>
);

function Vuoro({ c, nopat }: { c: LeiriCtx; nopat: number[] }) {
  const { view: v } = c;
  const vanha = v.vaite as (Vaite & { uid: string }) | null;
  const taynna = !!vanha && vanha.n >= v.yhteensa;
  const [n, setN] = useState(vanha ? Math.min(v.yhteensa, vanha.n + (taynna ? 0 : 1)) : 1);
  const [s, setS] = useState(vanha ? (taynna ? Math.min(6, vanha.s + 1) : vanha.s) : pokkaOletus(nopat));
  const lahetetty = c.sent !== undefined && c.sent !== null;
  const kay = korottaa({ n, s }, vanha) && !(taynna && vanha!.s === 6);
  return (
    <>
      <Omat nopat={nopat} silma={s} />
      {vanha ? <Kehote>{c.players[vanha.uid]?.name} väittää: <VaiteKuva v={vanha} className="align-middle text-3xl" /></Kehote> : <Kehote>Montako samaa on kaikilla yhteensä?</Kehote>}
      {vanha && <Nappi data-testid="epaile" disabled={!c.canAnswer || lahetetty} valittu={c.sent === 'epaile'} color="#f58a7a" onClick={() => c.send('epaile')} className="min-h-14 !text-xl">En usko!</Nappi>}
      <div className="mt-auto flex flex-col gap-3 rounded-2xl bg-black/35 p-3 matala:gap-2 matala:p-2.5">
        <div className="flex items-center justify-center gap-4">
          <button type="button" aria-label="Vähemmän" disabled={n <= Math.max(1, vanha?.n ?? 1)} onClick={() => setN(n - 1)} className="nappi grid h-12 w-14 place-items-center rounded-xl bg-paperi text-3xl font-black text-muste disabled:opacity-35">−</button>
          <VaiteKuva v={{ n, s }} className="min-w-36 justify-center text-4xl" />
          <button type="button" aria-label="Enemmän" disabled={n >= v.yhteensa} onClick={() => setN(n + 1)} className="nappi grid h-12 w-14 place-items-center rounded-xl bg-paperi text-3xl font-black text-muste disabled:opacity-35">+</button>
        </div>
        <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Silmäluku">{[2, 3, 4, 5, 6].map((x) => <button key={x} type="button" aria-pressed={x === s} aria-label={YKSI[x]} onClick={() => setS(x)} className={`nappi grid min-h-11 place-items-center rounded-xl p-1 ${x === s ? 'bg-accent' : 'bg-white/15'}`}><PokkaNoppa n={x} className="h-9 w-9" /></button>)}</div>
        <Nappi paa disabled={!c.canAnswer || lahetetty || !kay} onClick={() => c.send({ n, s })}>{kay ? <>Väitä: {vaiteSanoin({ n, s })}</> : 'Korota määrää tai silmälukua'}</Nappi>
      </div>
    </>
  );
}

export function PokkaPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, uid, secret } = c;
  if (v.kind === 'l-pokka-tulos') {
    const mina = v.havisi === uid;
    return <Iso><VaiteKuva v={{ n: v.maara, s: v.vaite.s }} className="text-7xl" />{v.piti ? 'Väite piti paikkansa!' : 'Väite oli pötyä!'}<Pieni>{mina ? (v.putosi ? 'Menetit viimeisen noppasi. Ensi kierroksella näet kaikkien nopat.' : 'Menetät yhden nopan.') : v.havisi ? `${c.players[v.havisi]?.name} menettää yhden nopan.` : 'Uusi kierros alkaa.'}</Pieni></Iso>;
  }
  const nopat = secret?.nopat as number[] | undefined;
  if (c.minun && nopat) return <Vuoro c={c} nopat={nopat} />;
  const vaite = v.vaite as Vaite | null;
  if (nopat)
    return (
      <>
        <Omat nopat={nopat} silma={vaite?.s} />
        <Iso>{vaite ? <VaiteKuva v={vaite} className="text-6xl" /> : null}<span>Vuorossa {c.players[v.vuoro]?.name}</span><Pieni>{v.vuoro === undefined ? '' : vaite ? 'Uskotko väitteen?' : 'Odota ensimmäistä väitettä.'}</Pieni></Iso>
        <Vihje>Tähti on jokeri ja käy miksi tahansa. Älä näytä noppiasi muille.</Vihje>
      </>
    );
  const kaikki = secret?.kaikki as Record<string, number[]> | undefined;
  if (kaikki)
    return (
      <>
        <Kehote>Näet kaikkien nopat. Älä vihjaa!</Kehote>
        <div className="flex flex-1 flex-col justify-center gap-2">{Object.entries(kaikki).filter(([u]) => c.players[u]).map(([u, x]) => <div key={u} className="flex items-center justify-between gap-2 rounded-xl bg-black/35 px-3 py-1.5"><span className="truncate font-bold">{c.players[u].name}</span><span className="flex gap-1">{x.map((n, i) => <span key={i} className={`rounded-[22%] ${vaite && pokkaKay(n, vaite.s) ? 'ring-3 ring-good' : ''}`}><PokkaNoppa n={n} className="h-8 w-8" /></span>)}</span></div>)}</div>
        {vaite && <Kehote>Väite: <VaiteKuva v={vaite} className="align-middle text-3xl" /></Kehote>}
      </>
    );
  return <Iso><Merkki n="tv" />Pääset mukaan seuraavassa pelissä</Iso>;
}
