import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { maa, numero, TASAERO, VALTTI, type Ehto, type Lyonti, type Maa, type Radio, type Tehtava, type Tikki, type TikkiPeli, type Vihjemerkki } from '@halina/engine';
import { Kasvot } from '../components/ui.tsx';
import { Kuva, type KuvaNimi } from './kuvat.tsx';
import { Ikoni, Nappi } from './osat.tsx';
import { Ohje, Otsikko, Pilleri, Rasti, type C } from './palikat.tsx';
import { Iso, Kehote, Merkki, Pieni, Vihje, type LeiriCtx } from './puhelinosat.tsx';

/** Kuutamokeikka ja Syvissä vesissä: televisio ja puhelin. Säännöt: packages/engine/src/modes/leiri/tikkipelit.ts */

// ---------- kortit ----------

const VARI: Record<string, { tausta: string; muste: string }> = {
  s: { tausta: 'linear-gradient(180deg,#3d7fb5,#245c8a)', muste: '#fff6e4' },
  p: { tausta: 'linear-gradient(180deg,#c4574b,#96362e)', muste: '#fff6e4' },
  k: { tausta: 'linear-gradient(180deg,#eebb4a,#d0942a)', muste: '#2b2113' },
  v: { tausta: 'linear-gradient(180deg,#5a9f5f,#37743f)', muste: '#fff6e4' },
  h: { tausta: 'linear-gradient(180deg,#f0eee4,#c9ccc8)', muste: '#22303a' },
  x: { tausta: 'linear-gradient(180deg,#223341,#0c161e)', muste: '#ffcf62' },
};
/** Jokaisella maalla on väri ja oma kuva, joten värejä ei tarvitse erottaa. Jälkimmäinen on siluetti, jos kuvaa ei ole. */
const KUVAT: Record<TikkiPeli, Record<string, [KuvaNimi, string]>> = {
  kuutamo: { s: ['matka-planeetta', 'ringed-planet'], p: ['matka-punainenkomeetta', 'comet-spark'], k: ['matka-tahti', 'round-star'], v: ['matka-ufo', 'ufo'], h: ['matka-kuu', 'moon'], x: ['matka-raketti', 'rocket'] },
  syvyys: { s: ['matka-ahven', 'double-fish'], p: ['matka-rapu', 'crab'], k: ['matka-uistin', 'sea-star'], v: ['matka-lumme', 'lotus-flower'], h: ['matka-simpukka', 'nautilus-shell'], x: ['matka-sukellusvene', 'submarine'] },
};
export const MaaKuva = ({ m, peli, className }: { m: string; peli: TikkiPeli; className: string }) => <Kuva n={KUVAT[peli][m][0]} ikoni={KUVAT[peli][m][1]} className={className} />;
export const Lakki = ({ className }: { className: string }) => <Kuva n="matka-lakki" ikoni="captain-hat-profile" className={className} />;
export const RadioKuva = ({ className }: { className: string }) => <Kuva n="matka-radiopuhelin" ikoni="pocket-radio" className={className} />;
const MAA_NIMI: Record<string, string> = { s: 'sininen', p: 'punainen', k: 'keltainen', v: 'vihreä', h: 'hopea' };
const MAATA: Record<Maa, string> = { s: 'sinistä', p: 'punaista', k: 'keltaista', v: 'vihreää', h: 'hopeista' };
const MAITA: Record<Maa, string> = { s: 'sinisiä', p: 'punaisia', k: 'keltaisia', v: 'vihreitä', h: 'hopeisia' };
const MAA_YKSI: Record<Maa, string> = { s: 'sininen', p: 'punainen', k: 'keltainen', v: 'vihreä', h: 'hopeinen' };
const MAA_KAIKKI: Record<Maa, string> = { s: 'siniset', p: 'punaiset', k: 'keltaiset', v: 'vihreät', h: 'hopeiset' };
const VALTIN_NIMI: Record<TikkiPeli, string> = { kuutamo: 'raketti', syvyys: 'sukellusvene' };
export const kortinNimi = (k: string, peli: TikkiPeli) => `${maa(k) === VALTTI ? VALTIN_NIMI[peli] : MAA_NIMI[maa(k)]} ${numero(k)}`;

/** Pelikortti. Koko tulee fonttikoosta. */
export const TikkiKortti = ({ k, peli, himmea = false, className = '' }: { k: string; peli: TikkiPeli; himmea?: boolean; className?: string }) => (
  <span role="img" aria-label={kortinNimi(k, peli)} className={`relative inline-flex h-[1.5em] w-[1.08em] shrink-0 align-top flex-col items-center justify-center gap-[.03em] rounded-[.14em] border-[.045em] border-[#fff6e4] font-display leading-none font-extrabold tabular-nums shadow-[0_.06em_.16em_rgb(0_0_0/.45)] ${himmea ? 'opacity-35' : ''} ${className}`} style={{ background: VARI[maa(k)].tausta, color: VARI[maa(k)].muste }}>
    <span aria-hidden className="text-[.7em]">{numero(k)}</span>
    <MaaKuva m={maa(k)} peli={peli} className="h-[.58em] w-[.82em]" />
  </span>
);
/** Pelkkä maa pienenä merkkinä tekstin seassa. */
const MaaMerkki = ({ m, peli }: { m: string; peli: TikkiPeli }) => (
  <span aria-hidden className="inline-grid h-[1.35em] w-[1.35em] shrink-0 place-items-center rounded-[.3em] align-[-.3em]" style={{ background: VARI[m].tausta, color: VARI[m].muste }}><MaaKuva m={m} peli={peli} className="h-[1.15em] w-[1.15em]" /></span>
);
const MERKKI: Record<Vihjemerkki, string> = { suurin: 'suurin', pienin: 'pienin', ainoa: 'ainoa' };

// ---------- tehtävät ----------

export function ehtoTeksti(e: Ehto): string {
  const kpl = (n: number, yksi: string, monta: string) => `${n} ${n === 1 ? yksi : monta}`;
  switch (e.t) {
    case 'kortit': return e.kortit.length > 1 ? 'Voita nämä kortit' : 'Voita tämä kortti';
    case 'eimaata': return `Älä voita yhtään ${e.maat.map((m) => MAATA[m]).join(' tai ')}`;
    case 'einumeroa': return `Älä voita yhtään korttia, jossa on ${e.n}`;
    case 'tasan': return e.n ? `Voita tasan ${kpl(e.n, 'tikki', 'tikkiä')}` : 'Älä voita yhtään tikkiä';
    case 'eka': return 'Voita ensimmäinen tikki';
    case 'vika': return 'Voita viimeinen tikki';
    case 'ekajavika': return 'Voita ensimmäinen ja viimeinen tikki';
    case 'vainvika': return 'Voita viimeinen tikki, mutta ei muita';
    case 'eialkua': return `Älä voita ${e.n} ensimmäistä tikkiä`;
    case 'kapteeni': return e.suhde === 'sama' ? 'Voita yhtä monta tikkiä kuin kapteeni' : `Voita ${e.suhde === 'enemman' ? 'enemmän' : 'vähemmän'} tikkejä kuin kapteeni`;
    case 'eniten': return 'Voita enemmän tikkejä kuin kukaan muu';
    case 'vahiten': return 'Voita vähemmän tikkejä kuin kukaan muu';
    case 'maata': return `Voita ainakin ${e.n} ${MAATA[e.maa]}`;
    case 'numeroita': return `Voita ainakin ${e.kpl} korttia, joissa on ${e.n}`;
    case 'valtteja': return e.n ? `Voita tasan ${kpl(e.n, 'sukellusvene', 'sukellusvenettä')}` : 'Älä voita yhtään sukellusvenettä';
    case 'putki': return `Voita ${e.n} tikkiä peräkkäin`;
    case 'eiputkea': return 'Älä voita 2 tikkiä peräkkäin';
    case 'numerolla': return `Voita tikki värikortilla, jossa on ${e.n}`;
    case 'vertaa': return `Voita enemmän ${MAITA[e.enemman]} kuin ${MAITA[e.kuin]}`;
    case 'pienet': return `Voita tikki, jonka kaikki kortit ovat alle ${e.raja}`;
    case 'jokamaata': return 'Voita ainakin yksi kortti jokaista väriä';
    case 'einumeroita': return `Älä voita yhtään korttia, jossa on ${e.ns.slice(0, -1).join(', ')} tai ${e.ns.at(-1)}`;
    case 'tasanmaata': return e.maat.length > 1 ? `Voita tasan ${e.n} ${MAA_YKSI[e.maat[0]]} ja ${e.n} ${MAA_YKSI[e.maat[1]]}` : `Voita tasan ${e.n} ${(e.n === 1 ? MAA_YKSI : MAATA)[e.maat[0]]}`;
    case 'tasannumeroa': return `Voita tasan ${e.kpl} korttia, joissa on ${e.n}`;
    case 'summa': return e.min === undefined ? `Voita tikki, jonka numerot ovat yhteensä enintään ${e.max}` : e.max === undefined ? `Voita tikki, jonka numerot ovat yhteensä vähintään ${e.min}` : `Voita tikki, jonka numerot ovat yhteensä ${e.min} tai ${e.max}`;
    case 'pariton': return `Voita tikki, jossa on vain ${e.pariton ? 'parittomia' : 'parillisia'} numeroita`;
    case 'isot': return `Voita tikki, jonka kaikki kortit ovat yli ${e.raja}`;
    case 'vieda': return e.n === e.milla ? `Voita numero ${e.n} omalla kortilla, jossa on myös ${e.n}` : `Voita numero ${e.n} omalla kortilla, jossa on ${e.milla}`;
    case 'valtilla': return 'Voita tämä kortti sukellusveneellä';
    case 'alku': return `Voita ${e.n} ensimmäistä tikkiä`;
    case 'vainalku': return `Voita ${e.n} ensimmäistä tikkiä, mutta ei muita`;
    case 'tasanputki': return `Voita tasan ${e.n} tikkiä ja ne peräkkäin`;
    case 'yhteensa': return 'Voita enemmän tikkejä kuin kaikki muut yhteensä';
    case 'vainvaltti': return `Voita sukellusvene ${e.n}, mutta ei muita sukellusveneitä`;
    case 'eialoita': return `Älä aloita tikkiä näillä väreillä: ${e.maat.map((m) => MAA_NIMI[m]).join(', ')}`;
    case 'vikassa': return 'Voita tämä kortti viimeisessä tikissä';
    case 'samaverran': return `Voita yhtä monta ${MAATA[e.a]} ja ${MAATA[e.b]}, kumpaakin ainakin 1`;
    case 'tikissasama': return `Voita tikki, jossa on yhtä monta ${MAATA[e.a]} ja ${MAATA[e.b]}`;
    case 'kokomaa': return 'Voita jonkin värin kaikki kortit';
    case 'kaikkimaata': return `Voita kaikki ${MAA_KAIKKI[e.maa]} kortit`;
    case 'yksivarilla': return 'Voita tasan 1 tikki, mutta ei raketilla';
    case 'vainreunat': return 'Voita vain ensimmäinen ja viimeinen tikki, mutta ei raketilla';
    case 'voittokortti': return e.kpl > 1 ? `Voittakaa ${e.kpl} tikkiä värikorteilla, joissa on ${e.n}` : `Voittakaa tikki värikortilla, jossa on ${e.n}`;
    case 'eivoittoa': return `Kukaan ei saa voittaa tikkiä kortilla, jossa on ${e.n}`;
    case 'valtitvoittavat': return e.jarjestyksessa ? 'Voittakaa tikki jokaisella raketilla pienimmästä suurimpaan. Raketti 1 ei ole mukana.' : 'Voittakaa tikki jokaisella raketilla. Raketti 1 ei ole mukana.';
    case 'tasaisesti': return `Kenelläkään ei saa olla ${TASAERO} tikkiä enemmän kuin jollain toisella`;
  }
}
/** Tehtävän kuva: kortit, maat tai ei mitään. */
const ehdonKuva = (e: Ehto, peli: TikkiPeli): ReactNode => {
  if (e.t === 'kortit') return <span className="flex shrink-0 gap-[.15em]">{e.kortit.map((k) => <TikkiKortti key={k} k={k} peli={peli} className="text-[1.7em]" />)}</span>;
  if (e.t === 'vikassa' || e.t === 'valtilla') return <TikkiKortti k={e.kortti} peli={peli} className="text-[1.7em]" />;
  const maat = e.t === 'eimaata' || e.t === 'eialoita' || e.t === 'tasanmaata' ? e.maat : e.t === 'samaverran' || e.t === 'tikissasama' ? [e.a, e.b] : e.t === 'kaikkimaata' ? [e.maa] : e.t === 'valtitvoittavat' || e.t === 'vainvaltti' ? [VALTTI] : e.t === 'maata' ? [e.maa] : e.t === 'vertaa' ? [e.enemman] : e.t === 'valtteja' ? [VALTTI] : [];
  return maat.length ? <span className="flex shrink-0 gap-[.15em] text-[1.25em]">{maat.map((m) => <MaaMerkki key={m} m={m} peli={peli} />)}</span> : null;
};
/** Nuolitehtävän paikka: mitä enemmän nuolia, sitä myöhemmin. */
const Nuolet = ({ n }: { n: number }) => (
  <span role="img" aria-label={`${n}. nuoli`} className="inline-flex items-center rounded-full bg-accent px-[.45em] text-[.8em] leading-none text-muste">
    {Array.from({ length: n }, (_, i) => <svg key={i} viewBox="0 0 20 32" aria-hidden className="h-[1.5em] w-[.72em]"><path d="M4 7 15 16 4 25" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" /></svg>)}
  </span>
);
const sijaTeksti = (j: number) => (j ? `${j}.` : 'Viimeisenä');

/** Yksi tehtävä. Kuutamokeikassa pelkkä kortti riittää, Syvissä vesissä mukana on teksti. Koko tulee fonttikoosta. */
export function TehtavaLappu({ x, peli, className = '' }: { x: Tehtava; peli: TikkiPeli; className?: string }) {
  const tila = x.tila === 'tehty' ? 'ring-good' : x.tila === 'pieleen' ? 'ring-bad' : 'ring-white/25';
  const merkki = x.tila !== 'auki' && (
    <span role="img" aria-label={x.tila === 'tehty' ? 'onnistui' : 'meni pieleen'} className={`absolute -top-[.5em] -right-[.5em] z-10 grid h-[1.4em] w-[1.4em] place-items-center rounded-full ${x.tila === 'tehty' ? 'bg-good text-muste' : 'bg-bad text-white'}`}>
      {x.tila === 'tehty' ? <Rasti className="h-[.9em] w-[.9em]" /> : <svg viewBox="0 0 32 32" aria-hidden className="h-[.8em] w-[.8em]"><path d="M6 6 26 26M26 6 6 26" stroke="currentColor" strokeWidth="6" strokeLinecap="round" /></svg>}
    </span>
  );
  const sija = x.jarjestys !== undefined && <span className="rounded-full bg-accent px-[.5em] text-[.8em] leading-[1.5] font-extrabold whitespace-nowrap text-muste">{sijaTeksti(x.jarjestys)}</span>;
  const nuolet = !!x.ketju && <Nuolet n={x.ketju} />;
  if (peli === 'kuutamo' && x.ehto.t === 'kortit')
    return (
      <span data-tehtava={x.id} data-tila={x.tila} className={`relative inline-flex flex-col items-center gap-[.2em] rounded-[.5em] bg-black/40 p-[.35em] ring-2 ${tila} ${className}`}>{merkki}<TikkiKortti k={x.ehto.kortit[0]} peli={peli} himmea={x.tila === 'tehty'} className="text-[2em]" />{sija}{nuolet}</span>
    );
  return (
    <span data-tehtava={x.id} data-tila={x.tila} className={`relative inline-flex items-center gap-[.5em] rounded-[.6em] bg-black/40 px-[.6em] py-[.4em] text-left leading-tight font-bold ring-2 ${tila} ${x.tila === 'tehty' ? 'text-white/70' : ''} ${className}`}>{merkki}{ehdonKuva(x.ehto, peli)}<span className="min-w-0 text-balance">{ehtoTeksti(x.ehto)}</span>{sija}{nuolet}</span>
  );
}

const radioTeksti = (r: Radio | null, auki: boolean): string | null =>
  r === 'hiljaa' ? 'Ei vihjeitä' : r === 'ratina' ? 'Vihjeen merkitys ei näy' : typeof r === 'number' ? (auki ? null : `Vihjeet alkavat tikistä ${r}`) : null;

// ---------- televisio ----------

interface Nakyma {
  kind: string; peli: TikkiPeli; taso: number; nimi: string; i: number; maara: number; onnistui: number; radio: Radio | null; uusinta: boolean; istuvat: string[]; kapteeni: string; tehtavat: Tehtava[]; poyta: Lyonti[]; vuoro: string;
  tikki: number; tikkeja: number; omat: Record<string, number>; kortteja: Record<string, number>; vihjeet: Record<string, { kortti: string; merkki: Vihjemerkki | null }[]>; vihjeita: Record<string, number>; radioAuki: boolean;
  /** kapteeni jakaa tehtävät; kenelle seuraavan voi antaa */
  jako: 'kapteeni' | 'yhdelle' | null; saajat?: string[]; vaihto: boolean; mykka: string | null; ysi: string | null; nuolia: boolean; aika: number | null; kokoAika: number | null; myohassa?: boolean;
  voittaja?: string; muuttui?: string[]; edellinen?: Tikki | null; lapi?: boolean; tarina?: string; ohi?: boolean; matkoja?: number;
}

const minuutit = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
/** Matkan kello. Se käy vain, kun korttia odotetaan. */
const Aika = ({ ms, kaikki, className = '' }: { ms: number; kaikki: number; className?: string }) => (
  <span role="timer" aria-live="off" className={`flex items-center gap-[.5em] font-extrabold tabular-nums ${ms <= 30_000 ? 'text-accent2' : ''} ${className}`}>
    <Ikoni n="stopwatch" className="h-[1.2em] w-[1.2em]" />
    <span className="h-[.5em] w-[7em] overflow-hidden rounded-full bg-white/20"><span className={`block h-full rounded-full ${ms <= 30_000 ? 'bg-accent2' : 'bg-accent'}`} style={{ width: `${Math.min(100, (100 * ms) / Math.max(1, kaikki))}%` }} /></span>
    <span className="w-[2.6em] text-right">{minuutit(ms)}</span>
  </span>
);
/** Matkan erikoissäännöt lyhyesti. */
const saannot = (v: Nakyma, nimi: (u: string) => string): string[] => [
  v.jako === 'kapteeni' ? 'Kapteeni jakaa tehtävät' : v.jako === 'yhdelle' ? 'Yksi saa kaikki tehtävät' : '',
  v.tehtavat.some((x) => x.jarjestys) ? 'Numero kertoo, monentenako tehtävä täytetään' : '',
  v.nuolia ? 'Täyttäkää nuolet järjestyksessä. Muita saa tehdä välissä.' : '',
  v.vaihto ? 'Kortteja vaihtuu ensimmäisen tikin jälkeen' : '',
  v.mykka ? `Ilman vihjeitä: ${nimi(v.mykka)}` : '',
  v.ysi ? `Punainen 9: ${nimi(v.ysi)}` : '',
  v.kokoAika ? `Aikaa ${minuutit(v.kokoAika)}` : '',
].filter(Boolean);
/** Koko porukan yhteiset tehtävät omalla rivillään. */
const Yhteiset = ({ v, className = '' }: { v: Nakyma; className?: string }) => {
  const x = v.tehtavat.filter((y) => y.yhteinen);
  return x.length ? <div className={`flex flex-wrap items-center justify-center gap-3 ${className}`} role="group" aria-label="Yhteiset tehtävät">{x.map((y) => <TehtavaLappu key={y.id} x={y} peli={v.peli} />)}</div> : null;
};

const Ylarivi = ({ v, ms }: { v: Nakyma; /** jäljellä oleva aika juuri nyt */ ms?: number }) => {
  const r = radioTeksti(v.radio, v.radioAuki);
  return (
    <>
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-1 rounded-full bg-black/40 px-8 py-2 text-lg font-extrabold @3xl:text-2xl">
      <span>Matka {v.taso}: {v.nimi}</span>
      {v.tikki > 0 || v.kind === 'l-tikki-peli' ? <span className="tabular-nums">Tikki {Math.min(v.tikkeja, v.kind === 'l-tikki-ohi' ? v.tikki : v.tikki + 1)}/{v.tikkeja}</span> : null}
      {r && <span className="flex items-center gap-2 text-accent"><RadioKuva className="-my-1 h-10 w-7" />{r}</span>}
      {v.kokoAika && <Aika ms={ms ?? v.aika ?? 0} kaikki={v.kokoAika} />}
    </div>
    <Yhteiset v={v} className="text-lg @3xl:text-2xl" />
    </>
  );
};

/** Jokaisella pelaajalla on oma sarakkeensa: pöytään lyöty kortti, tehtävät ja näytetty vihje. */
function Poyta({ c, v, kortit = true }: { c: C; v: Nakyma; kortit?: boolean }) {
  const tiukka = v.istuvat.length > 5;
  const syvyys = v.peli === 'syvyys';
  return (
    <ul className="flex w-full max-w-[100rem] items-stretch justify-center gap-2.5 @3xl:gap-4">
      {v.istuvat.filter((u) => v.kind !== 'l-tikki-tulos' || v.tehtavat.some((x) => x.uid === u)).map((u) => {
        const p = c.g.players[u];
        const lyoty = v.poyta.find((x) => x.uid === u);
        const vuorossa = (v.kind === 'l-tikki-peli' || v.kind === 'l-tikki-valinta') && v.vuoro === u;
        const voitti = v.voittaja === u;
        const nukkuu = vuorossa && p && !p.connected;
        const omat = v.tehtavat.filter((x) => x.uid === u);
        return (
          <li key={u} data-pelaaja={u} className={`flex min-w-0 flex-1 basis-0 flex-col items-center gap-3 rounded-3xl px-2 py-3 @3xl:px-3 ${tiukka ? 'max-w-60' : 'max-w-80'} ${voitti ? 'bg-good/25 ring-4 ring-good' : vuorossa ? 'bg-accent/18 ring-4 ring-accent' : 'bg-black/35'}`}>
            <span className="flex h-9 max-w-full items-center gap-2 text-lg @3xl:h-11 font-extrabold @3xl:text-2xl"><Kasvot id={p?.avatar} /><span className="min-w-0 truncate">{p?.name}</span>{v.kapteeni === u && <span role="img" aria-label="kapteeni" className="text-accent"><Lakki className="h-8 w-8 @3xl:h-10 @3xl:w-10" /></span>}{v.mykka === u && <span role="img" aria-label="ilman vihjeitä" className="relative text-white/80"><RadioKuva className="h-9 w-7 @3xl:h-11 @3xl:w-8" /><svg viewBox="0 0 32 32" aria-hidden className="absolute inset-0 h-full w-full"><path d="M4 4 28 28" stroke="var(--color-bad)" strokeWidth="5" strokeLinecap="round" /></svg></span>}{v.ysi === u && !v.tikki && <TikkiKortti k="p9" peli={v.peli} className="text-[1.3rem] @3xl:text-[1.7rem]" />}</span>
            {kortit && (
              <span className={`grid place-items-center ${tiukka ? 'h-36 text-[5.5rem]' : 'h-44 text-[6.8rem]'}`}>
                {lyoty ? <motion.span key={lyoty.kortti} initial={{ y: -40, scale: 1.2, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} transition={{ duration: 0.2, ease: 'easeIn' }} className="flex"><TikkiKortti k={lyoty.kortti} peli={v.peli} /></motion.span>
                  : <span className={`grid h-[1.5em] w-[1.08em] place-items-center rounded-[.14em] border-[.03em] border-dashed ${vuorossa ? 'border-accent' : 'border-white/25'}`}>{nukkuu && <span className="px-1 text-center text-base leading-tight font-bold text-accent">puhelin nukkuu</span>}</span>}
              </span>
            )}
            {kortit && <span className="text-base font-bold text-white/80 tabular-nums @3xl:text-xl">{v.omat[u] === 1 ? '1 tikki' : `${v.omat[u]} tikkiä`}</span>}
            {omat.length > 0 && <span className={`flex flex-wrap justify-center gap-3 ${syvyys ? `w-full flex-col ${tiukka ? 'text-sm @3xl:text-base' : 'text-base @3xl:text-xl'}` : tiukka ? 'text-base @3xl:text-lg' : 'text-lg @3xl:text-2xl'}`}>{omat.map((x) => <TehtavaLappu key={x.id} x={x} peli={v.peli} />)}</span>}
            {v.kind !== 'l-tikki-tulos' && v.vihjeet[u]?.map((x) => (
              <span key={x.kortti} data-testid="vihje" className="mt-auto flex items-center gap-2 rounded-2xl bg-paperi py-1.5 pr-3 pl-2 text-base font-extrabold text-muste @3xl:text-xl"><TikkiKortti k={x.kortti} peli={v.peli} className="text-[2rem] @3xl:text-[2.6rem]" />{x.merkki ? MERKKI[x.merkki] : '?'}</span>
            ))}
          </li>
        );
      })}
    </ul>
  );
}

const VALTIN_SAANTO: Record<TikkiPeli, string> = { kuutamo: 'Raketti voittaa kaikki värit.', syvyys: 'Sukellusvene voittaa kaikki värit.' };

export function TikkiTv({ c }: { c: C }) {
  const v = c.v as unknown as Nakyma;
  const nimi = (u: string) => c.g.players[u]?.name ?? '';
  switch (v.kind) {
    case 'l-tikki-jatko': {
      const aanet = Object.values(c.syotteet ?? {}).map((x) => x.value);
      return (
        <>
          <MaaKuva m={VALTTI} peli={v.peli} className="h-36 w-36 text-accent @3xl:h-60 @3xl:w-60" />
          <Otsikko>Jatketaanko matkasta {v.taso}?</Otsikko>
          <Pilleri>{v.nimi}</Pilleri>
          <Ohje>Äänestäkää puhelimella. {aanet.length ? `Ääniä on ${aanet.length}.` : ''}</Ohje>
        </>
      );
    }
    case 'l-tikki-matka':
      return (
        <>
          <Pilleri>{v.uusinta ? 'Uusi yritys' : `Matka ${v.taso}`}</Pilleri>
          <Otsikko>{v.nimi}</Otsikko>
          <Ohje>{v.tarina}</Ohje>
          <div className={`flex max-w-6xl flex-wrap justify-center gap-5 ${v.peli === 'kuutamo' ? 'text-3xl @3xl:text-[2.9rem]' : 'text-xl @3xl:text-3xl'}`}>{v.tehtavat.map((x) => <TehtavaLappu key={x.id} x={x} peli={v.peli} />)}</div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="flex items-center gap-3 rounded-full bg-accent px-6 py-1.5 text-xl font-extrabold text-muste @3xl:text-3xl"><Lakki className="h-10 w-10" />Kapteeni: {nimi(v.kapteeni)}</span>
            {radioTeksti(v.radio, false) && <span className="flex items-center gap-3 rounded-full bg-black/45 px-6 py-1.5 text-xl font-extrabold @3xl:text-3xl"><RadioKuva className="-my-1 h-12 w-9" />{radioTeksti(v.radio, false)}</span>}
            {saannot(v, nimi).map((x) => <span key={x} className="rounded-full bg-black/45 px-6 py-1.5 text-xl font-extrabold @3xl:text-3xl">{x}</span>)}
            {v.uusinta && v.radio !== 'hiljaa' && <span className="rounded-full bg-black/45 px-6 py-1.5 text-xl font-extrabold @3xl:text-3xl">Jokaisella on {Math.max(...Object.values(v.vihjeita))} vihjettä</span>}
          </div>
        </>
      );
    case 'l-tikki-valinta': {
      const jaljella = v.tehtavat.filter((x) => !x.uid && !x.yhteinen);
      return (
        <>
          <Ylarivi v={v} />
          <Otsikko pieni>{v.jako ? `Kapteeni ${nimi(v.vuoro)} ${v.jako === 'yhdelle' ? 'antaa kaikki yhdelle' : 'jakaa tehtävän'}` : `${nimi(v.vuoro)} valitsee tehtävän`}</Otsikko>
          <div className={`flex max-w-6xl flex-wrap items-center justify-center gap-5 ${v.peli === 'kuutamo' ? 'text-2xl @3xl:text-[2.6rem]' : 'text-lg @3xl:text-[1.7rem]'}`}>{jaljella.map((x, i) => <TehtavaLappu key={x.id} x={x} peli={v.peli} className={v.jako === 'kapteeni' ? (i ? 'opacity-60' : 'outline-4 outline-offset-4 outline-accent') : ''} />)}</div>
          <Poyta c={c} v={v} kortit={false} />
          <Ohje>{v.jako ? 'Kapteeni kysyy, onko kätenne hyvä vai huono. Muuta korteista ei saa kertoa.' : 'Katsokaa korttinne puhelimesta. Tehtävistä saa puhua, mutta korteista ei.'}</Ohje>
        </>
      );
    }
    case 'l-tikki-tulos':
      return (
        <>
          <Ylarivi v={v} />
          <Otsikko>{v.lapi ? 'Matka onnistui!' : v.myohassa ? 'Aika loppui kesken' : 'Tehtävä meni pieleen'}</Otsikko>
          <Poyta c={c} v={v} kortit={false} />
          <span className="varjo text-xl font-extrabold @3xl:text-3xl">Onnistuneita matkoja {v.onnistui}/{v.maara}</span>
          {!(v as unknown as { viimeinen: boolean }).viimeinen && <Ohje>{v.lapi ? 'Seuraava matka on vähän vaikeampi.' : 'Sama matka jaetaan uudestaan ja jokainen saa yhden vihjeen lisää.'}</Ohje>}
        </>
      );
    case 'l-tikki-loppu':
      return (
        <>
          <Otsikko>{v.onnistui === v.maara ? 'Täydellinen miehistö!' : v.onnistui ? 'Hieno retki!' : 'Kotiin palattiin ehjin nahoin'}</Otsikko>
          <div className="flex flex-col items-center"><span className="varjo font-display text-[7rem] leading-none font-extrabold text-accent @3xl:text-[11rem]">{v.onnistui}/{v.maara}</span><span className="varjo text-2xl font-extrabold @3xl:text-4xl">matkaa onnistui</span></div>
          <Ohje>{v.taso > v.matkoja! ? 'Pääsitte perille asti!' : `Ensi kerralla voitte jatkaa matkasta ${v.taso}: ${v.nimi}.`}</Ohje>
        </>
      );
    case 'l-tikki-vaihto':
      return (<><Ylarivi v={v} /><Ikoni n="card-random" className="h-32 w-32 text-accent @3xl:h-44 @3xl:w-44" /><Otsikko>Kortit vaihtoivat paikkaa!</Otsikko><Ohje>Jokainen nosti sattumalta yhden kortin edelliseltä pelaajalta. Katsokaa puhelimesta, mitä saitte.</Ohje></>);
    case 'l-tikki-valmis':
      return (<><Ylarivi v={v} /><Poyta c={c} v={v} kortit={false} /><Ohje>Suunnitelkaa hetki ja painakaa Valmis. {v.radioAuki ? 'Nyt saa myös näyttää vihjeen puhelimesta.' : ''} {VALTIN_SAANTO[v.peli]}</Ohje></>);
    default: {
      const ohi = v.kind === 'l-tikki-ohi';
      const pieleen = ohi && v.tehtavat.some((x) => x.tila === 'pieleen');
      const tehty = ohi && v.muuttui?.length && !pieleen;
      return (
        <>
          <Ylarivi v={v} {...(!ohi && v.aika && c.aika ? { ms: v.aika * (1 - c.aika.kulunut / Math.max(1, c.aika.kesto)) } : {})} />
          <Poyta c={c} v={v} />
          <div className="flex min-h-16 flex-wrap items-center justify-center gap-x-10 gap-y-2" aria-live="polite">
            <span className="varjo text-2xl font-extrabold @3xl:text-4xl">{ohi ? (pieleen ? 'Voi ei! Tehtävä meni pieleen' : tehty ? 'Tehtävä onnistui!' : `${nimi(v.voittaja!)} vei tikin`) : v.poyta.length ? `Vuorossa ${nimi(v.vuoro)}` : `${nimi(v.vuoro)} aloittaa tikin`}</span>
            {!ohi && v.poyta.length > 0 && <span className="flex items-center gap-3 rounded-2xl bg-black/35 px-4 py-1.5 text-lg font-bold @3xl:text-2xl">{maa(v.poyta[0].kortti) === VALTTI ? `Aloitus: ${VALTIN_NIMI[v.peli]}` : `Aloitusväri ${MAA_NIMI[maa(v.poyta[0].kortti)]}`}<MaaMerkki m={maa(v.poyta[0].kortti)} peli={v.peli} /></span>}
            {!ohi && !v.poyta.length && v.edellinen && <span className="flex items-center gap-2 rounded-2xl bg-black/35 px-4 py-1.5 text-base font-bold text-white/85 @3xl:text-xl">Edellinen tikki{v.edellinen.kortit.map((x) => <TikkiKortti key={x.kortti} k={x.kortti} peli={v.peli} himmea={x.uid !== v.edellinen!.voittaja} className="text-[1.9rem]" />)}</span>}
          </div>
        </>
      );
    }
  }
}

// ---------- puhelin ----------

/** Oma käsi. Kortit ovat kahdessa rivissä ja mahtuvat ruudulle myös neljäntoista kortin kädessä. */
function Kasi({ kortit, peli, voi, valittu, valitse, nayta = [] }: { kortit: string[]; peli: TikkiPeli; /** painettavat; null = kaikki näkyvät tavallisina eikä mitään voi painaa */ voi: string[] | null; valittu?: string | null; valitse?: (k: string) => void; /** vihjeenä näytetyt */ nayta?: string[] }) {
  const sarakkeita = kortit.length > 10 ? 7 : kortit.length > 8 ? 5 : 4;
  const koko = sarakkeita === 7 ? 'text-[2.55rem]' : sarakkeita === 5 ? 'text-[3.3rem] matala:text-[2.9rem]' : 'text-[3.9rem] matala:text-[3.1rem]';
  return (
    <div role="group" aria-label="Omat kortit" data-testid="kasi" className="grid justify-items-center gap-x-1 gap-y-2" style={{ gridTemplateColumns: `repeat(${sarakkeita}, minmax(0, 1fr))` }}>
      {kortit.map((k) => {
        const ok = !voi || voi.includes(k);
        return (
          <button key={k} type="button" data-kortti={k} disabled={!voi || !ok} aria-pressed={valittu === k} aria-label={kortinNimi(k, peli)} onClick={() => valitse?.(k)} className={`relative rounded-lg transition-transform ${koko} ${valittu === k ? '-translate-y-1.5 ring-4 ring-accent' : ''}`}>
            <TikkiKortti k={k} peli={peli} himmea={!ok} />
            {nayta.includes(k) && <span className="absolute -top-1.5 -right-1.5 grid h-6 w-6 place-items-center rounded-full bg-paperi text-muste"><Ikoni n="pocket-radio" className="h-4.5 w-4.5" /></span>}
          </button>
        );
      })}
    </div>
  );
}

const OmatTehtavat = ({ v, uid }: { v: Nakyma; uid: string }) => {
  const omat = v.tehtavat.filter((x) => x.uid === uid || x.yhteinen);
  if (!omat.length) return <p className="rounded-2xl bg-black/30 px-3 py-2 text-center font-bold text-white/85">Sinulla ei ole omaa tehtävää. Auta muita!</p>;
  return <div className="flex flex-wrap items-center justify-center gap-2.5 text-[.95rem] matala:text-sm" aria-label="Omat tehtävät" role="group">{omat.map((x) => <TehtavaLappu key={x.id} x={x} peli={v.peli} />)}</div>;
};

/** Pöydän kortit pieninä, jotta tilanteen näkee myös nostamatta katsetta. */
const Poydassa = ({ c, v }: { c: LeiriCtx; v: Nakyma }) => (
  <div className="flex min-h-16 items-center justify-center gap-1.5 rounded-2xl bg-black/30 px-2 py-1.5">
    {v.poyta.length ? v.poyta.map((x) => <span key={x.kortti} className="flex min-w-0 flex-col items-center"><TikkiKortti k={x.kortti} peli={v.peli} className="text-[1.9rem]" /><span className="max-w-14 truncate text-xs font-bold">{x.uid === c.uid ? 'Sinä' : c.players[x.uid]?.name}</span></span>) : <span className="font-bold text-white/80">Pöytä on tyhjä</span>}
  </div>
);

interface Salaisuus { kortit: string[]; sallitut: string[]; vihjeeksi: { kortti: string; merkki: Vihjemerkki }[] }

function PeliPuhelin({ c, v, secret }: { c: LeiriCtx; v: Nakyma; secret: Salaisuus }) {
  const [valittu, setValittu] = useState<string | null>(null);
  const [vihjaan, setVihjaan] = useState(false);
  const minun = v.kind === 'l-tikki-peli' && v.vuoro === c.uid;
  const voiVihjata = c.canAnswer && secret.vihjeeksi.length > 0 && c.sent == null;
  const vihjetila = vihjaan && voiVihjata;
  const voi = vihjetila ? secret.vihjeeksi.map((x) => x.kortti) : minun && c.canAnswer && c.sent == null ? secret.sallitut : null;
  const esilla = valittu && voi?.includes(valittu) ? valittu : null;
  const vihje = vihjetila ? secret.vihjeeksi.find((x) => x.kortti === esilla) : undefined;
  const laheta = (x: string) => {
    c.send(x);
    setValittu(null);
    setVihjaan(false);
  };
  const ohi = v.kind === 'l-tikki-ohi';
  const valmis = v.kind === 'l-tikki-valmis';
  const otsikko = vihjetila ? 'Minkä kortin näytät?' : valmis ? (c.sent != null ? 'Odotetaan muita' : 'Omat korttisi') : ohi ? (v.voittaja === c.uid ? 'Sinä veit tikin' : `${c.players[v.voittaja!]?.name} vei tikin`) : minun ? (c.sent != null ? 'Kortti on pöydässä' : v.poyta.length ? 'Sinun vuorosi' : 'Sinä aloitat tikin') : `Vuorossa ${c.players[v.vuoro]?.name}`;
  return (
    <>
      <Kehote>{otsikko}</Kehote>
      {v.kokoAika && !valmis && <Aika ms={!ohi && v.aika && c.aikaa !== undefined ? c.aikaa : v.aika ?? 0} kaikki={v.kokoAika} className="justify-center text-lg" />}
      {!valmis && <Poydassa c={c} v={v} />}
      <OmatTehtavat v={v} uid={c.uid} />
      <div className="my-auto"><Kasi kortit={secret.kortit} peli={v.peli} voi={voi} valittu={esilla} valitse={(k) => setValittu(k === esilla ? null : k)} nayta={(v.vihjeet[c.uid] ?? []).map((x) => x.kortti)} /></div>
      {vihjetila ? (
        <div className="grid grid-cols-2 gap-2.5">
          <Nappi onClick={() => { setVihjaan(false); setValittu(null); }}>Peru</Nappi>
          <Nappi paa disabled={!vihje} onClick={() => vihje && laheta(`?${vihje.kortti}`)}>{vihje ? (v.radio === 'ratina' ? 'Näytä kortti' : `Näytä: ${MERKKI[vihje.merkki]}`) : 'Valitse kortti'}</Nappi>
        </div>
      ) : (
        <div className={`grid gap-2.5 ${voiVihjata && (minun || valmis) ? 'grid-cols-[2fr_3fr]' : ''}`}>
          {voiVihjata && <Nappi onClick={() => { setVihjaan(true); setValittu(null); }}><RadioKuva className="h-9 w-7" />Vihje</Nappi>}
          {valmis && <Nappi paa disabled={!c.canAnswer || c.sent != null} onClick={() => laheta('valmis')}>Valmis</Nappi>}
          {minun && <Nappi paa disabled={!esilla} onClick={() => esilla && laheta(esilla)}>{esilla || c.sent != null ? 'Lyö pöytään' : 'Valitse kortti'}</Nappi>}
          {!voiVihjata && !valmis && !minun && <Vihje>{ohi || v.poyta.length || v.radio === 'hiljaa' || v.vihjeita[c.uid] ? 'Katsokaa televisiota.' : v.mykka === c.uid ? 'Sinulla ei ole vihjeitä tällä matkalla.' : 'Vihjeesi on käytetty.'}</Vihje>}
        </div>
      )}
    </>
  );
}

export function TikkiPuhelin({ c }: { c: LeiriCtx }) {
  const v = c.view as unknown as Nakyma;
  const secret = c.secret as Salaisuus | null;
  if (v.kind === 'l-tikki-jatko')
    return (
      <>
        <Iso><MaaKuva m={VALTTI} peli={v.peli} className="h-28 w-28 text-accent matala:h-20 matala:w-20" />Jatketaanko matkasta {v.taso}?<Pieni>{v.nimi}</Pieni></Iso>
        <Nappi paa valittu={c.sent === true} disabled={!c.canAnswer} onClick={() => c.send(true)}>Jatketaan</Nappi>
        <Nappi valittu={c.sent === false} disabled={!c.canAnswer} onClick={() => c.send(false)}>Aloitetaan alusta</Nappi>
      </>
    );
  if (v.kind === 'l-tikki-loppu') return <Iso><Merkki n={v.onnistui ? 'party-popper' : 'high-five'} />{v.onnistui}/{v.maara} matkaa onnistui</Iso>;
  if (v.kind === 'l-tikki-tulos') return <Iso><Merkki n={v.lapi ? 'party-popper' : 'shaking-hands'} />{v.lapi ? 'Matka onnistui!' : v.myohassa ? 'Aika loppui kesken' : 'Tehtävä meni pieleen'}<Pieni>{v.lapi ? 'Hienoa yhteistyötä.' : 'Katsokaa televisiosta, mitä tapahtui.'}</Pieni></Iso>;
  if (!v.istuvat.includes(c.uid) || !secret) return <Iso><Merkki n="tv" />Pöytä on täynnä<Pieni>Pääset mukaan seuraavalle matkalle.</Pieni></Iso>;
  if (v.kind === 'l-tikki-matka')
    return (
      <>
        <Kehote>{v.kapteeni === c.uid ? 'Sinä olet kapteeni!' : `Kapteeni on ${c.players[v.kapteeni]?.name}`}</Kehote>
        <div className="my-auto"><Kasi kortit={secret.kortit} peli={v.peli} voi={null} /></div>
        <Vihje>Nämä ovat korttisi. Älä kerro niistä muille.</Vihje>
      </>
    );
  if (v.kind === 'l-tikki-vaihto') {
    const { sai, antoi } = secret as Salaisuus & { sai: string; antoi: string };
    return (
      <>
        <Kehote>Kortti vaihtui!</Kehote>
        <div className="flex items-start justify-center gap-8 font-extrabold">
          <span className="flex flex-col items-center gap-1.5"><TikkiKortti k={antoi} peli={v.peli} himmea className="text-[3rem]" />Lähti</span>
          <span className="flex flex-col items-center gap-1.5"><TikkiKortti k={sai} peli={v.peli} className="text-[3rem]" />Tuli</span>
        </div>
        <div className="my-auto"><Kasi kortit={secret.kortit} peli={v.peli} voi={null} /></div>
      </>
    );
  }
  if (v.kind === 'l-tikki-valinta' && v.jako) {
    const vapaat = v.tehtavat.filter((x) => !x.uid && !x.yhteinen);
    const jaettava = v.jako === 'yhdelle' ? vapaat : vapaat.slice(0, 1);
    const omaVuoro = v.vuoro === c.uid;
    return (
      <>
        <Kehote>{omaVuoro ? (jaettava.length > 1 ? 'Kuka tekee nämä?' : 'Kuka tekee tämän?') : `${c.players[v.vuoro]?.name} jakaa tehtävän`}</Kehote>
        <div className={`flex flex-wrap items-center justify-center gap-2.5 ${v.peli === 'kuutamo' ? 'text-xl matala:text-lg' : 'text-[.95rem] matala:text-sm'}`}>{jaettava.map((x) => <TehtavaLappu key={x.id} x={x} peli={v.peli} />)}</div>
        {omaVuoro
          ? <div className="grid grid-cols-2 gap-2">{v.istuvat.map((u) => { const n = v.tehtavat.filter((x) => x.uid === u).length; return <Nappi key={u} valittu={c.sent === `>${u}`} disabled={!c.canAnswer || c.sent != null || !v.saajat?.includes(u)} onClick={() => c.send(`>${u}`)}><span className="min-w-0 truncate">{u === c.uid ? 'Minä' : c.players[u]?.name}</span>{n > 0 && <span className="shrink-0 rounded-full bg-black/30 px-2 tabular-nums">{n}</span>}</Nappi>; })}</div>
          : <Vihje>Kerro kapteenille vain, onko kätesi hyvä vai huono.</Vihje>}
        <div className="mt-auto"><Kasi kortit={secret.kortit} peli={v.peli} voi={null} /></div>
      </>
    );
  }
  if (v.kind === 'l-tikki-valinta') {
    const vapaat = v.tehtavat.filter((x) => !x.uid && !x.yhteinen);
    const omaVuoro = v.vuoro === c.uid;
    return (
      <>
        <Kehote>{omaVuoro ? 'Valitse tehtävä' : `${c.players[v.vuoro]?.name} valitsee tehtävän`}</Kehote>
        <div className={`flex flex-wrap items-center justify-center gap-2.5 ${v.peli === 'kuutamo' ? 'text-xl matala:text-lg' : 'text-[.95rem] matala:text-sm'}`}>
          {vapaat.map((x) => (omaVuoro
            ? <button key={x.id} type="button" disabled={!c.canAnswer || c.sent != null || (x.ehto.t === 'kapteeni' && v.kapteeni === c.uid)} onClick={() => c.send(x.id)} className={`nappi min-h-11 rounded-2xl bg-white/14 p-1.5 disabled:opacity-40 ${c.sent === x.id ? 'ring-4 ring-accent' : ''}`}><TehtavaLappu x={x} peli={v.peli} className="w-full" /></button>
            : <TehtavaLappu key={x.id} x={x} peli={v.peli} />))}
          {omaVuoro && v.ohi && <Nappi disabled={!c.canAnswer || c.sent != null} onClick={() => c.send('ohi')}>Ohita</Nappi>}
        </div>
        <div className="mt-auto"><Kasi kortit={secret.kortit} peli={v.peli} voi={null} /></div>
      </>
    );
  }
  return <PeliPuhelin c={c} v={v} secret={secret} />;
}
