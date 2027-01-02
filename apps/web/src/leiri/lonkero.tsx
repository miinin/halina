import { useState } from 'react';
import { motion } from 'motion/react';
import { LONKERO_KOHTEELLISET, LONKERO_KORTIT, lonkeroKortti, lonkeroSallitut, type LonkeroViime } from '@halina/engine';
import { Kasvot } from '../components/ui.tsx';
import { omaKuva, type KuvaNimi } from './kuvat.tsx';
import { Ikoni, Nappi } from './osat.tsx';
import { Nimi, Ohje, Otsikko, Pilleri, type C, type V } from './palikat.tsx';
import { Iso, Kehote, Merkki, Pieni, Vihje, type LeiriCtx } from './puhelinosat.tsx';

/** Lonkeroiden yö: televisio ja puhelin. Säännöt: packages/engine/src/modes/leiri/lonkero.ts */

const VARIT = ['#5d6a45', '#2b6a78', '#9a6a17', '#2f7a58', '#35597f', '#8a4b2c', '#8c2f35', '#12564a'];

/** Kortti: kuva, numero ja nimi. Koko tulee fonttikoosta. Siluetti näkyy, kunnes oma kuva on tuotu. */
export function LonkeroKortti({ n, className = '', himmea = false }: { n: number; className?: string; himmea?: boolean }) {
  const k = lonkeroKortti(n);
  const src = omaKuva(`lonkero-${k.id}` as KuvaNimi);
  return (
    <span role="img" aria-label={`${n} ${k.nimi}`} className={`relative inline-block aspect-[3/4] w-[6em] shrink-0 overflow-hidden rounded-[.55em] shadow-lg ${himmea ? 'opacity-40' : ''} ${className}`} style={{ background: `radial-gradient(circle at 50% 38%, ${VARIT[n - 1]}, #0c1c1f)` }}>
      {src ? <img src={src} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" /> : <Ikoni n={k.pic} className="absolute top-[18%] left-1/2 h-[3.5em] w-[3.5em] -translate-x-1/2 text-paperi" />}
      <b className="absolute top-[.18em] left-[.18em] grid h-[1.35em] w-[1.35em] place-items-center rounded-full bg-paperi text-[1.15em] leading-none font-black text-muste tabular-nums">{n}</b>
      <span className="absolute inset-x-0 bottom-0 bg-[#0c1c1f]/88 px-[.3em] pt-[.25em] pb-[.4em] text-center"><span className={`block leading-tight font-extrabold text-paperi ${k.nimi.length > 11 ? 'text-[.72em]' : 'text-[.86em]'}`}>{k.nimi}</span></span>
      {/* reuna piirretään kuvan päälle, muuten kuva peittäisi sen */}
      <span aria-hidden className="absolute inset-0 rounded-[inherit] border-[.16em] border-paperi" />
    </span>
  );
}
/** Kortti nurin päin */
export function LonkeroSelka({ className = '' }: { className?: string }) {
  const src = omaKuva('lonkero-selka');
  return (
    <span aria-hidden className={`relative inline-grid aspect-[3/4] w-[6em] shrink-0 place-items-center overflow-hidden rounded-[.55em] bg-[#12252b] shadow-lg ${className}`}>
      {src ? <img src={src} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" /> : <Ikoni n="octopus" className="h-[3.4em] w-[3.4em] text-paperi/70" />}
      <span className="absolute inset-0 rounded-[inherit] border-[.1em] border-paperi/80" />
    </span>
  );
}

/** Edellinen vuoro sanoina. `sina` = puhelimen omistaja. */
function tapahtuma(x: LonkeroViime, nimi: (u: string | undefined) => string): string {
  const [a, b] = [nimi(x.uid), nimi(x.kohde)];
  switch (x.tulos) {
    case 'osui': return `${a} arvasi oikein: ${lonkeroKortti(x.arvaus!).nimi}! ${b} menetti järkensä.`;
    case 'ohi': return `${a} arvasi: ${lonkeroKortti(x.arvaus!).nimi}. Ei osunut! ${b} on yhä järjissään.`;
    case 'naki': return `${a} kurkisti salaa korttia. Kohteena oli ${b}.`;
    case 'tasan': return `${a} ja ${b} vertasivat kortteja. Ne olivat yhtä suuret!`;
    case 'voitti': case 'havisi': return `${a} ja ${b} vertasivat kortteja. ${nimi(x.putosi)} menetti järkensä.`;
    case 'suojassa': return `${a} on suojassa seuraavaan vuoroonsa asti.`;
    case 'nosti': return x.putosi ? `${b} joutui heittämään pois Cthulhun ja menetti järkensä!` : `${b} heitti pois kortin ${lonkeroKortti(x.kortti!).nimi} ja nosti uuden.`;
    case 'vaihtoi': return `${a} ja ${b} vaihtoivat kortteja.`;
    case 'kirja': return `${a} pelasi Necronomiconin. Mitähän kädessä on?`;
    case 'sekosi': return `${a} pelasi Cthulhun ja menetti järkensä!`;
    default: return `${a} pelasi kortin, mutta ketään ei voinut valita.`;
  }
}

// ---------- televisio ----------

/** Pelaajat istumajärjestyksessä: pelatut kortit numeroina, jotta loput voi päätellä. */
function Istujat({ c, kadet }: { c: C; kadet?: Record<string, number[]> }) {
  const { v, g } = c;
  const jono = (v.jono as string[]).filter((u) => g.players[u]);
  const poydassa = v.poydassa as { uid: string; k: number }[];
  return (
    <ul className="flex max-w-[104rem] flex-wrap justify-center gap-3 @3xl:gap-4">
      {jono.map((u) => {
        const ulkona = v.ulkona.includes(u);
        const voitti = (v.voittajat as string[] | undefined)?.includes(u);
        return (
          <li key={u} className={`flex min-w-44 flex-col items-center gap-2 rounded-2xl px-3.5 py-2.5 @3xl:min-w-60 ${ulkona ? 'bg-black/30' : 'bg-black/55'} ${voitti ? 'ring-4 ring-good' : u === v.vuoro ? 'ring-4 ring-accent' : ''}`}>
            <span className={`flex max-w-60 items-center gap-2.5 text-lg font-extrabold @3xl:text-2xl ${ulkona ? 'text-white/70' : ''}`}><Kasvot id={g.players[u].avatar} /><span className="truncate">{g.players[u].name}</span>{v.suojassa.includes(u) && !ulkona && <Ikoni n="shield" className="h-6 w-6 shrink-0 text-good @3xl:h-8 @3xl:w-8" />}</span>
            {kadet && !ulkona && kadet[u]?.[0] && <LonkeroKortti n={kadet[u][0]} className="text-base @3xl:text-2xl" />}
            {ulkona && <span className="flex items-center gap-2 text-base font-bold text-white/80 @3xl:text-xl"><Ikoni n="octopus" className="h-6 w-6" />menetti järkensä</span>}
            {!ulkona && !kadet && <span className="text-base font-bold text-white/85 @3xl:text-xl">{v.suojassa.includes(u) ? 'suojassa' : 'järjissään'}</span>}
            <span className="flex min-h-8 flex-wrap justify-center gap-1.5" aria-label="Pelatut kortit">{poydassa.filter((x) => x.uid === u).map((x, i) => <b key={i} className="grid h-8 w-8 place-items-center rounded-lg text-lg text-paperi tabular-nums ring-2 ring-paperi/70 ring-inset @3xl:h-9 @3xl:w-9 @3xl:text-xl" style={{ background: VARIT[x.k - 1] }}>{x.k}</b>)}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Kaikki kortit ja montako niistä on vielä näkemättä: tästä päättely lähtee. */
function Korttilista({ v }: { v: V }) {
  const nahty = [...(v.poydassa as { k: number }[]).map((x) => x.k), ...(v.nakyvat as number[])];
  return (
    <ul aria-label="Kortit" className="grid w-full max-w-[104rem] grid-cols-8 gap-2 @3xl:gap-3">
      {LONKERO_KORTIT.map((k) => {
        const kaikki = v.maarat[k.n - 1] as number;
        const jaljella = kaikki - nahty.filter((x) => x === k.n).length;
        const src = omaKuva(`lonkero-${k.id}` as KuvaNimi);
        return (
          <li key={k.n} data-jaljella={jaljella} className={`flex min-w-0 flex-col items-center gap-1 rounded-xl px-1 py-1.5 ${jaljella ? 'bg-black/55' : 'bg-black/30 text-white/65'}`}>
            <span className="flex items-center gap-2 @3xl:gap-3">
              <span aria-hidden className={`relative aspect-[5/6] h-[calc(var(--tvh,1vh)*9)] shrink-0 overflow-hidden rounded-lg ${jaljella ? '' : 'opacity-45 grayscale'}`} style={{ background: VARIT[k.n - 1] }}>
                {src ? <img src={src} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" /> : <Ikoni n={k.pic} className="absolute inset-[18%] h-[64%] w-[64%] text-paperi" />}
                <b className="absolute top-0 left-0 grid h-[calc(var(--tvh,1vh)*3.2)] w-[calc(var(--tvh,1vh)*3.2)] place-items-center rounded-br-lg bg-paperi text-[calc(var(--tvh,1vh)*2.5)] leading-none text-muste tabular-nums">{k.n}</b>
                <span className="absolute inset-0 rounded-[inherit] border-2 border-paperi" />
              </span>
              {jaljella ? <b className="text-[calc(var(--tvh,1vh)*3.2)] leading-none whitespace-nowrap tabular-nums" aria-label={`jäljellä ${jaljella}/${kaikki}`}>{jaljella}<span className="text-[.68em] text-white/75">/{kaikki}</span></b> : <span className="text-[calc(var(--tvh,1vh)*1.9)] leading-tight font-bold">kaikki<br />nähty</span>}
            </span>
            <b className="text-xs leading-tight whitespace-nowrap @7xl:text-lg">{k.nimi}</b>
          </li>
        );
      })}
    </ul>
  );
}

export function LonkeroTv({ c }: { c: C }) {
  const { v, g } = c;
  const nimi = (u: string | undefined) => (u && g.players[u]?.name) || 'Pelaaja';
  const x = v.viime as LonkeroViime | null;
  if (v.kind === 'l-lonkero-tulos') {
    const voittajat = v.voittajat as string[];
    return (
      <>
        <Otsikko>{voittajat.length === 1 ? <>{nimi(voittajat[0])} selvisi yöstä!</> : 'Yöstä selvittiin yhdessä!'}</Otsikko>
        <Ohje>{v.syy === 'korkein' ? 'Kortit loppuivat. Suurin kortti voittaa.' : x ? tapahtuma(x, nimi) : 'Muut menettivät järkensä.'}</Ohje>
        <Istujat c={c} kadet={v.kadet} />
        {!!v.syrjassa && <Pilleri>Piilossa ollut kortti oli {v.syrjassa} {lonkeroKortti(v.syrjassa).nimi}</Pilleri>}
      </>
    );
  }
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-4"><Otsikko pieni>Vuorossa <Nimi>{nimi(v.vuoro)}</Nimi></Otsikko><Pilleri>Kierros {v.index + 1}/{v.total}</Pilleri><Pilleri>Pakassa {v.pakassa}</Pilleri></div>
      <div className="flex min-h-44 items-center justify-center gap-6 @3xl:min-h-[calc(var(--tvh,1vh)*30)] @3xl:gap-10" aria-live="polite">
        {x ? (
          <motion.div key={`${v.poydassa.length}-${x.uid}`} data-testid="lonkero-viime" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="flex items-center gap-6 @3xl:gap-10">
            <LonkeroKortti n={x.k} className="text-[1.35rem] @3xl:text-[2.1rem]" />
            <p className={`max-w-3xl rounded-3xl px-6 py-4 text-2xl leading-snug font-extrabold text-balance @3xl:text-4xl ${x.putosi ? 'bg-accent text-muste' : 'bg-black/50'}`}>{tapahtuma(x, nimi)}</p>
          </motion.div>
        ) : <><LonkeroSelka className="text-[1.35rem] @3xl:text-[2.1rem]" /><span className="flex max-w-3xl flex-col gap-2"><Otsikko pieni>Kuka säilyttää järkensä?</Otsikko><Ohje>Vuorolla nostetaan toinen kortti ja pelataan jompikumpi.</Ohje></span></>}
      </div>
      <Istujat c={c} />
      <div className="flex w-full flex-col items-center gap-1.5"><span className="text-base font-bold text-white/85 @3xl:text-xl">Näkemättä olevat kortit</span><Korttilista v={v} /></div>
    </>
  );
}

// ---------- puhelin ----------

type Tieto = { uid: string; k: number }[];
const Tiedossa = ({ c, tieto }: { c: LeiriCtx; tieto: Tieto }) => {
  const nakyvat = tieto.filter((x) => c.players[x.uid] && !c.view.ulkona.includes(x.uid));
  return nakyvat.length ? <ul data-testid="lonkero-tieto" className="flex flex-col gap-1.5">{nakyvat.map((x) => <li key={x.uid} className="flex items-center gap-2.5 rounded-xl bg-paperi px-3 py-1.5 text-base leading-tight font-bold text-muste"><Ikoni n="crystal-ball" className="h-6 w-6 shrink-0" /><span className="min-w-0">Tiedät: {c.players[x.uid].name} pitää korttia {x.k} {lonkeroKortti(x.k).nimi}</span></li>)}</ul> : null;
};

function Vuoro({ c, kasi, tieto }: { c: LeiriCtx; kasi: number[]; tieto: Tieto }) {
  const { view: v, uid } = c;
  const sallitut = lonkeroSallitut(kasi);
  const [i, setI] = useState<number | null>(null);
  const [kohde, setKohde] = useState<string | null>(null);
  const [arvaus, setArvaus] = useState<number | null>(null);
  const [varma, setVarma] = useState(false);
  const lahetetty = c.sent !== undefined && c.sent !== null;
  const k = i === null ? null : kasi[i];
  if (k === null)
    return (
      <>
        <Kehote>Kumman kortin pelaat?</Kehote>
        <div className="grid flex-1 grid-cols-2 content-center gap-3">{kasi.map((n, j) => {
          const saa = sallitut.includes(n);
          return (
            <button key={j} type="button" data-kortti={n} disabled={!c.canAnswer || !saa} onClick={() => setI(j)} className="nappi flex min-w-0 flex-col items-center gap-2 rounded-2xl bg-white/12 p-2.5 disabled:opacity-60">
              <LonkeroKortti n={n} className="text-[1.4rem] matala:text-[1.3rem]" />
              <span className="text-sm leading-snug font-semibold">{lonkeroKortti(n).teksti}</span>
            </button>
          );
        })}</div>
        {sallitut.length < new Set(kasi).size && <Vihje>Necronomicon on pakko pelata nyt.</Vihje>}
        <Tiedossa c={c} tieto={tieto} />
      </>
    );
  const kohteet = LONKERO_KOHTEELLISET.includes(k) ? [...(v.jono as string[]).filter((u) => u !== uid && !v.ulkona.includes(u) && !v.suojassa.includes(u) && c.players[u]), ...(k === 5 ? [uid] : [])] : [];
  const valmis = (!kohteet.length || kohde) && (k !== 1 || !kohteet.length || arvaus) && (k !== 8 || varma);
  const tuttu = tieto.find((x) => x.uid === kohde);
  return (
    <>
      <div className="flex items-center gap-3"><LonkeroKortti n={k} className="text-[.95rem] matala:text-[.8rem]" /><p className="min-w-0 text-left text-base leading-snug font-bold">{lonkeroKortti(k).teksti}</p></div>
      {kohteet.length > 0 && <><Kehote>{k === 5 ? 'Kuka vaihtaa kortin?' : 'Kenet valitset?'}</Kehote><div className={`grid gap-2 ${kohteet.length > 1 ? 'grid-cols-2' : ''}`}>{kohteet.map((u) => <Nappi key={u} data-kohde={u} disabled={!c.canAnswer || lahetetty} valittu={kohde === u} onClick={() => setKohde(u)} className="min-w-0 !min-h-12 !px-2 !py-1.5"><Kasvot id={c.players[u].avatar} className="h-7 w-7 shrink-0" /><span className="truncate">{u === uid ? 'Minä itse' : c.players[u].name}</span></Nappi>)}</div></>}
      {LONKERO_KOHTEELLISET.includes(k) && !kohteet.length && <Vihje>Kaikki muut ovat suojassa, joten kortti ei tee mitään.</Vihje>}
      {k === 1 && kohteet.length > 0 && <><Kehote>Mikä kortti hänellä on?</Kehote>{tuttu && <Vihje>Tiedät, että se on {tuttu.k} {lonkeroKortti(tuttu.k).nimi}.</Vihje>}<div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Arvaus">{LONKERO_KORTIT.slice(1).map((x) => <button key={x.n} type="button" data-arvaus={x.n} disabled={!c.canAnswer || lahetetty} aria-pressed={arvaus === x.n} onClick={() => setArvaus(x.n)} className={`nappi flex min-h-11 min-w-0 items-center gap-2 rounded-xl px-2 text-left text-sm font-bold matala:min-h-9 ${arvaus === x.n ? 'bg-paperi text-muste outline-4 outline-white' : 'bg-white/14'}`}><b className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-paperi" style={{ background: VARIT[x.n - 1] }}>{x.n}</b><span className="truncate">{x.nimi}</span></button>)}</div></>}
      {k === 8 && <><Kehote>Cthulhu vie järkesi. Haluatko varmasti?</Kehote><Nappi disabled={lahetetty} valittu={varma} onClick={() => setVarma(!varma)}>Kyllä, pelaan sen</Nappi></>}
      <span className="flex-1" />
      <div className="grid grid-cols-2 gap-2"><Nappi disabled={lahetetty} onClick={() => { setI(null); setKohde(null); setArvaus(null); setVarma(false); }}>Takaisin</Nappi><Nappi paa disabled={!c.canAnswer || lahetetty || !valmis} onClick={() => c.send({ k, ...(kohde ? { kohde } : {}), ...(k === 1 && arvaus ? { arvaus } : {}) })}>{lahetetty ? 'Pelattu' : 'Pelaa'}</Nappi></div>
    </>
  );
}

export function LonkeroPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, uid, secret } = c;
  const nimi = (u: string | undefined) => (u && c.players[u]?.name) || 'Pelaaja';
  const x = v.viime as LonkeroViime | null;
  if (!v.jono.includes(uid)) return <Iso><Merkki n="tv" />Pääset mukaan seuraavalla kierroksella</Iso>;
  if (v.kind === 'l-lonkero-tulos') {
    const voitti = v.voittajat.includes(uid);
    return <Iso>{v.kadet[uid]?.[0] && !v.ulkona.includes(uid) ? <LonkeroKortti n={v.kadet[uid][0]} className="text-[1.6rem]" /> : <Merkki n={voitti ? 'party-popper' : 'octopus'} />}{voitti ? 'Selvisit yöstä!' : v.ulkona.includes(uid) ? 'Lonkerot veivät järkesi' : 'Joku säilytti järkensä paremmin'}<Pieni>{voitti ? 'Voitit kierroksen.' : `Kierroksen voitti ${(v.voittajat as string[]).map(nimi).join(' ja ')}.`}</Pieni></Iso>;
  }
  const kaikki = secret?.kaikki as Record<string, number[]> | undefined;
  if (kaikki)
    return (
      <>
        <Kehote>{x?.putosi === uid ? tapahtuma(x, nimi) : 'Menetit järkesi. Näet nyt kaikkien kortit!'}</Kehote>
        <div className="flex flex-1 flex-col justify-center gap-2">{Object.entries(kaikki).filter(([u]) => c.players[u]).map(([u, k]) => <div key={u} className={`flex items-center justify-between gap-2 rounded-xl bg-black/35 px-3 py-1.5 ${u === v.vuoro ? 'ring-2 ring-accent' : ''}`}><span className="flex min-w-0 items-center gap-2 font-bold"><Kasvot id={c.players[u].avatar} className="h-7 w-7 shrink-0" /><span className="truncate">{c.players[u].name}</span></span><span className="flex gap-1.5">{k.map((n, i) => <span key={i} className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-bold text-paperi" style={{ background: VARIT[n - 1] }}><b>{n}</b>{k.length < 2 && lonkeroKortti(n).nimi}</span>)}</span></div>)}</div>
        <Vihje>Älä vihjaa muille! Pääset takaisin seuraavalla kierroksella.</Vihje>
      </>
    );
  const kasi = (secret?.kasi ?? []) as number[];
  const tieto = (secret?.tieto ?? []) as Tieto;
  if (!kasi.length) return <Iso><Merkki n="tv" />Odota hetki</Iso>;
  if (c.minun && kasi.length > 1) return <Vuoro key={`${v.index}-${v.poydassa.length}`} c={c} kasi={kasi} tieto={tieto} />;
  const koski = x && (x.kohde === uid || x.uid === uid);
  return (
    <>
      {koski ? <p className="rounded-2xl bg-accent px-4 py-2.5 text-center text-base leading-snug font-extrabold text-muste">{tapahtuma(x, nimi)}</p> : <Kehote>Vuorossa {nimi(v.vuoro)}</Kehote>}
      <div className="flex flex-1 flex-col items-center justify-center gap-3"><LonkeroKortti n={kasi[0]} className="text-[1.9rem] matala:text-[1.5rem]" /><p className="text-center text-base leading-snug font-semibold text-balance">{lonkeroKortti(kasi[0]).teksti}</p></div>
      {v.suojassa.includes(uid) && <Vihje>Olet suojassa seuraavaan vuoroosi asti.</Vihje>}
      <Tiedossa c={c} tieto={tieto} />
      <Vihje>Älä näytä korttiasi muille.</Vihje>
    </>
  );
}
