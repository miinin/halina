import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { HERKUT, saaOttaa } from '@halina/engine';
import { Avatar } from '../components/ui.tsx';
import { useAskelet } from '../lib/animaatiot.ts';
import { Herkku, Sammakko } from './herkut.tsx';
import { herkkujaRinnakkain } from '../lib/ruudukko.ts';
import { KuvaRuudukko } from './kuvapoyta.tsx';
import { Nimi, Ohje, Otsikko, type C } from './palikat.tsx';
import { Iso, Kehote, type LeiriCtx } from './puhelinosat.tsx';

/** Hups, sammakko!: televisio ja puhelin. Kaiken ymmärtää kuvista, joten pienikin pelaaja pärjää lukematta. */

export const herkunNimi = (id: string) => HERKUT.find((x) => x.id === id)?.n ?? '';
/** Maistaminen näyttää alussa aina samalta: sammakko paljastuu televisiossa ja puhelimissa yhtä aikaa. */
const MAISTO_MS = 1100;

/** Taian merkki oman herkun kulmassa. */
const Taika = ({ className }: { className: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className}><path d="M12 1.5l2.700 7.800 7.800 2.700-7.800 2.700L12 22.500l-2.700-7.800L1.500 12l7.800-2.700z" fill="#ffc53d" stroke="#3a2a22" strokeWidth="1.600" strokeLinejoin="round" /></svg>
);

/** Ruutuliinalla katettu pöytä. */
const LIINA = { background: 'repeating-linear-gradient(0deg, rgb(200 72 58 / .28) 0 22px, transparent 22px 44px), repeating-linear-gradient(90deg, rgb(200 72 58 / .28) 0 22px, transparent 22px 44px), #f6ead3' };

export const Hahmo = ({ c, u, className }: { c: { players: Record<string, { name: string; avatar: string }> }; u: string; className: string }) => <span className={`inline-block shrink-0 ${className}`}><Avatar id={c.players[u]?.avatar ?? ''} name={c.players[u]?.name} size="taysi" /></span>;

// ---------- televisio ----------

function Pelaajat({ c }: { c: C }) {
  const { v, g } = c;
  const kaikki = [...(v.mukana as string[]).map((u) => ({ u, s: false })), ...[...(v.sammakot as string[])].reverse().map((u) => ({ u, s: true }))].filter((x) => g.players[x.u]);
  // pitkät nimet mahtuvat, kun rivit ovat allekkain: vasta iso porukka tarvitsee kaksi palstaa
  const tiivis = kaikki.length > 7;
  const kuva = tiivis ? 'h-7 w-7 @3xl:h-9 @3xl:w-9' : 'h-9 w-9 @3xl:h-11 @3xl:w-11';
  return (
    <ul className={`grid content-center ${tiivis ? 'gap-1.5' : 'gap-2'} ${kaikki.length > 12 ? 'grid-cols-2' : ''}`}>
      {kaikki.map(({ u, s }) => (
        <motion.li key={u} layout transition={{ duration: 0.4 }} className={`flex min-w-0 items-center gap-2.5 rounded-2xl px-3 ${tiivis ? 'py-1' : 'py-1.5'} ${u === v.uid && !s ? 'bg-accent text-muste' : 'bg-black/40'}`}>
          {s ? <Sammakko className={`shrink-0 ${kuva}`} /> : <Hahmo c={g} u={u} className={kuva} />}
          <span className={`min-w-0 truncate font-extrabold ${tiivis ? 'text-base @3xl:text-xl' : 'text-lg @3xl:text-2xl'} ${s ? 'text-white/75' : ''}`}>{g.players[u].name}</span>
        </motion.li>
      ))}
    </ul>
  );
}

function PoytaTv({ poyta }: { poyta: (string | null)[] }) {
  return (
    <div className="flex h-full min-h-72 flex-col rounded-[2rem] p-4 shadow-2xl outline-8 outline-paperi" style={LIINA} role="img" aria-label="Herkkupöytä">
      <KuvaRuudukko n={poyta.length} vali={10} rinnakkain={herkkujaRinnakkain(poyta.length)}>{(i) => poyta[i] ? <span className="block h-full w-full rounded-full bg-white/85 p-[9%] shadow-md"><Herkku n={poyta[i]!} /></span> : <span className="block h-full w-full rounded-full border-4 border-white/70 bg-white/35" />}</KuvaRuudukko>
    </div>
  );
}

function Maisto({ c }: { c: C }) {
  const { v, g } = c;
  const hups = v.kind === 'l-sammakko-hups';
  const auki = useAskelet(1, MAISTO_MS) >= 1;
  const taikojat = (v.taikojat as string[]).filter((u) => g.players[u]);
  const nimi = <Nimi>{g.players[v.uid]?.name}</Nimi>;
  return (
    <div data-testid="maisto" className="flex h-full min-h-72 flex-col items-center justify-center gap-5 rounded-[2rem] bg-black/35 p-6">
      <div className="flex items-center justify-center gap-10">
        <span className="relative grid h-44 w-44 place-items-center @3xl:h-[clamp(14rem,40vh,34rem)] @3xl:w-[clamp(14rem,40vh,34rem)]">
          {auki && hups
            ? <motion.span key="s" initial={{ scale: 0.2, rotate: -25 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 12 }} className="block h-full w-full"><Sammakko /></motion.span>
            : <Hahmo c={g} u={v.uid} className="h-full w-full" />}
        </span>
        <motion.span initial={{ x: 60, scale: 0.9 }} animate={auki ? { x: 0, scale: hups ? 0.7 : 1 } : { x: 0, scale: 1, rotate: [0, -7, 7, -7, 7, 0] }} transition={{ duration: auki ? 0.3 : 1 }} className="relative block h-36 w-36 rounded-full bg-paperi p-4 shadow-xl @3xl:h-[clamp(11rem,30vh,25rem)] @3xl:w-[clamp(11rem,30vh,25rem)] @3xl:p-6">
          <Herkku n={v.herkku} />
          {auki && hups && <><Taika className="absolute -top-2 -right-1 h-14 w-14 @3xl:h-20 @3xl:w-20" /><Taika className="absolute bottom-1 -left-3 h-9 w-9 @3xl:h-14 @3xl:w-14" /></>}
        </motion.span>
      </div>
      <div className="flex min-h-32 flex-col items-center gap-3 @3xl:min-h-44">
        <Otsikko>{!auki ? <>{nimi} maistaa…</> : hups ? <>Hups! {nimi} on sammakko</> : <>Nam! {nimi} on turvassa</>}</Otsikko>
        {auki && hups && taikojat.length > 0 && <Ohje>Herkun taikoi {taikojat.map((u, i) => <span key={u}>{i > 0 && ' ja '}<b className="text-accent">{g.players[u].name}</b></span>)}</Ohje>}
        {auki && hups && v.muut?.length > 0 && <Ohje><span className="flex flex-wrap items-center justify-center gap-2.5">Myös nämä oli taiottu:{(v.muut as string[]).map((n) => <span key={n} className="block h-12 w-12 rounded-full bg-paperi p-1 @3xl:h-16 @3xl:w-16 @3xl:p-1.5"><Herkku n={n} /></span>)}</span></Ohje>}
      </div>
    </div>
  );
}

export function SammakkoTv({ c }: { c: C }) {
  const { v, g } = c;
  if (v.kind === 'l-sammakko-loppu')
    return (
      <>
        {v.voittaja && g.players[v.voittaja] && (
          <motion.div initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 13 }} className="flex items-end gap-6">
            <Herkku n="kakku" className="h-28 w-28 @3xl:h-44 @3xl:w-44" /><Hahmo c={g} u={v.voittaja} className="h-44 w-44 @3xl:h-72 @3xl:w-72" /><Herkku n="jaatelo" className="h-28 w-28 @3xl:h-44 @3xl:w-44" />
          </motion.div>
        )}
        <Otsikko>{v.voittaja ? <><Nimi>{g.players[v.voittaja]?.name}</Nimi> jäi viimeiseksi ja voitti!</> : 'Kaikki ovat sammakoita!'}</Otsikko>
        <Ohje>Taika raukesi. Sammakoista tuli taas omia itsejään.</Ohje>
        <div className="flex flex-wrap justify-center gap-3">{(v.sammakot as string[]).filter((u) => g.players[u]).map((u) => <Hahmo key={u} c={g} u={u} className="h-16 w-16 @3xl:h-24 @3xl:w-24" />)}</div>
      </>
    );
  const tulos = v.kind === 'l-sammakko-nam' || v.kind === 'l-sammakko-hups';
  return (
    <div className="grid w-full flex-1 grid-cols-[minmax(0,1fr)_minmax(12rem,25%)] gap-5">
      <div className="flex min-w-0 flex-col gap-4">
        {!tulos && <Otsikko pieni>{v.kind === 'l-sammakko-taio' ? 'Taikokaa salaa yksi herkku!' : <><Nimi>{g.players[v.uid]?.name}</Nimi> ottaa herkun</>}</Otsikko>}
        <div className="min-h-0 flex-1">{tulos ? <Maisto key={`${v.uid}-${v.herkku}`} c={c} /> : <PoytaTv poyta={v.poyta} />}</div>
      </div>
      <Pelaajat c={c} />
    </div>
  );
}

// ---------- puhelin ----------

function PoytaPuhelin({ c, oma, sallitut, valinta }: { c: LeiriCtx; oma?: number; sallitut: number[]; valinta: number | undefined }) {
  const poyta = c.view.poyta as (string | null)[];
  return (
    <div className="-mx-1 flex min-h-56 flex-1 flex-col rounded-3xl p-2" style={LIINA}>
      <KuvaRuudukko n={poyta.length} vali={6} rinnakkain={herkkujaRinnakkain(poyta.length)}>
        {(i) => {
          const h = poyta[i];
          if (!h) return <span className="block h-full w-full rounded-full border-2 border-white/80 bg-white/35" />;
          const saa = c.canAnswer && sallitut.includes(i);
          return (
            <button type="button" disabled={!saa} aria-pressed={valinta === i} aria-label={`${herkunNimi(h)}${oma === i ? ', sinun taikomasi' : ''}`} onClick={() => c.send(i)} className={`relative block h-full w-full rounded-full p-[8%] shadow ${valinta === i ? 'bg-accent outline-4 outline-muste' : 'bg-white/90'} ${oma === i && !saa ? 'opacity-70' : ''}`}>
              <Herkku n={h} />
              {(oma === i || (valinta === i && c.view.kind === 'l-sammakko-taio')) && <Taika className="absolute -top-0.5 -right-0.5 h-[38%] w-[38%]" />}
            </button>
          );
        }}
      </KuvaRuudukko>
    </div>
  );
}

function MaistoPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, uid, players } = c;
  const hups = v.kind === 'l-sammakko-hups';
  const auki = useAskelet(1, MAISTO_MS) >= 1;
  const mina = v.uid === uid;
  const nimi = players[v.uid]?.name;
  const kuva = (x: ReactNode) => <span className="block h-44 w-44 matala:h-32 matala:w-32">{x}</span>;
  if (!auki) return <Iso>{kuva(<Herkku n={v.herkku} />)}{mina ? 'Maistat herkkua…' : `${nimi} maistaa…`}</Iso>;
  if (!hups) return <Iso>{kuva(<Herkku n={v.herkku} />)}{mina ? 'Nam! Olet turvassa' : `Nam! ${nimi} on turvassa`}</Iso>;
  return (
    <Iso>
      {kuva(<Sammakko />)}
      {mina ? 'Hups! Sinusta tuli sammakko' : `Hups! ${nimi} on sammakko`}
      {mina ? <span className="text-lg font-normal text-white/85">Saat silti taikoa muita.</span> : (v.taikojat as string[]).includes(uid) && <span className="rounded-full bg-accent px-4 py-1 text-xl text-muste">Taikasi onnistui!</span>}
    </Iso>
  );
}

export function SammakkoPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, uid, players } = c;
  const olenSammakko = (v.sammakot as string[]).includes(uid);
  const valinta = typeof c.sent === 'number' ? c.sent : undefined;
  const poyta = v.poyta as (string | null)[];
  if (v.kind === 'l-sammakko-nam' || v.kind === 'l-sammakko-hups') return <MaistoPuhelin key={`${v.uid}-${v.herkku}`} c={c} />;
  if (v.kind === 'l-sammakko-loppu') return <Iso><Hahmo c={c} u={v.voittaja ?? uid} className="h-40 w-40" />{v.voittaja === uid ? 'Sinä voitit!' : `${players[v.voittaja]?.name ?? ''} voitti!`}</Iso>;
  if (v.kind === 'l-sammakko-taio')
    return (
      <div className="flex flex-1 flex-col gap-2.5">
        <Kehote>{olenSammakko ? <span className="inline-flex items-center gap-2"><Sammakko className="-my-2 h-9 w-9" />Taio salaa yksi herkku</span> : 'Taio salaa yksi herkku'}</Kehote>
        <PoytaPuhelin c={c} sallitut={saaOttaa(poyta, undefined)} valinta={valinta} />
      </div>
    );
  const oma = typeof c.secret?.oma === 'number' ? (c.secret.oma as number) : undefined;
  if (c.minun)
    return (
      <div className="flex flex-1 flex-col gap-2.5">
        <Kehote>Sinun vuorosi! Ota herkku</Kehote>
        <PoytaPuhelin c={c} oma={oma} sallitut={saaOttaa(poyta, oma)} valinta={valinta} />
      </div>
    );
  return (
    <Iso>
      <Hahmo c={c} u={v.uid} className="h-28 w-28 matala:h-20 matala:w-20" />
      <span>{players[v.uid]?.name} ottaa herkun</span>
      {oma !== undefined && poyta[oma] && <span className="flex items-center gap-3 rounded-2xl bg-black/30 px-4 py-2 text-lg"><span className="relative h-14 w-14 rounded-full bg-white/90 p-1.5"><Herkku n={poyta[oma]!} /><Taika className="absolute -top-1 -right-1 h-6 w-6" /></span>Sinun taikasi</span>}
      {olenSammakko && <span className="flex items-center gap-2 text-lg font-normal text-white/85"><Sammakko className="h-10 w-10" />Olet sammakko</span>}
    </Iso>
  );
}
