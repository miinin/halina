import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { juoksumatkat, KYLA, naapurit, POLUT, TUNTEJA } from '@halina/engine';
import { Kasvot } from '../components/ui.tsx';
import { useAnimaatiot } from '../lib/animaatiot.ts';
import { omaKuva } from './kuvat.tsx';
import { Ikoni, Nappi } from './osat.tsx';
import { Nimi, Ohje, Otsikko, Pilleri, type C } from './palikat.tsx';
import { Iso, Kehote, Merkki, Pieni, type LeiriCtx } from './puhelinosat.tsx';

/** Karkuri: televisio ja puhelin. Säännöt: packages/engine/src/modes/leiri/karkuri.ts */
interface Jalki { p: number; t: number }

/** Talvinen maasto. Käyttäjän oma kuva (kuvat/kylakartta.webp) tulee piirroksen tilalle. */
function Maasto() {
  const src = omaKuva('kylakartta');
  if (src) return <img src={src} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover object-bottom" />;
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="none" aria-hidden className="absolute inset-0 h-full w-full">
      <rect width="160" height="90" fill="#dfe9ec" />
      <path d="M0 0H160V14C130 22 118 6 92 12S40 24 0 14Z" fill="#c9dadd" />
      <path d="M0 50C30 42 50 58 84 50S140 40 160 50V66C130 58 110 72 78 64S26 62 0 68Z" fill="#edf3f3" />
      <path d="M0 72C34 66 62 78 92 73S140 68 160 74V90H0Z" fill="#a5c9d6" />
      <path d="M0 74C34 68 62 80 92 75S140 70 160 76" fill="none" stroke="#f6fbfb" strokeWidth="1.600" />
      {[[4, 30], [26, 26], [46, 22], [52, 44], [75, 20], [100, 24], [126, 20], [152, 34], [8, 46], [118, 46], [140, 48], [66, 44], [90, 44], [30, 46]].map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y - 7}l3.400 6h-6.800zM${x} ${y - 4}l4.200 7h-8.400z`} fill="#7fa39b" />)}
    </svg>
  );
}

/** Kartta: paikat prosentteina, joten sama kartta käy televisioon ja puhelimeen. */
export function Kylakartta({ paikka, reitti, className = '' }: { paikka: (i: number) => ReactNode; reitti?: number[]; className?: string }) {
  const liike = useAnimaatiot();
  return (
    <div className={`relative isolate overflow-hidden rounded-3xl ring-4 ring-white/70 ${className}`}>
      <div className="absolute inset-0 -z-10"><Maasto /></div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="absolute inset-0 -z-10 h-full w-full">
        {POLUT.map(([a, b]) => <path key={`${a}-${b}`} d={`M${KYLA[a].x} ${KYLA[a].y}L${KYLA[b].x} ${KYLA[b].y}`} stroke="#4a6470" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />)}
        {reitti && reitti.length > 1 && <motion.path d={`M${reitti.map((i) => `${KYLA[i].x} ${KYLA[i].y}`).join('L')}`} fill="none" stroke="#c8362f" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={{ opacity: liike ? 0 : 1 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} />}
      </svg>
      {KYLA.map((k, i) => <span key={k.n} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${k.x}%`, top: `${k.y}%` }}>{paikka(i)}</span>)}
    </div>
  );
}
/** Käyttäjän piirros paikasta: kuvat/kyla-<nimi>.webp, esim. kyla-mokki. Muuten siluetti. */
const paikanKuva = (i: number) => omaKuva(`kyla-${KYLA[i].n.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '')}`);
const Paikankuva = ({ i, className, ikoni }: { i: number; className: string; ikoni: string }) => {
  const src = paikanKuva(i);
  return src ? <img src={src} alt="" draggable={false} className={`object-contain drop-shadow-[0_2px_3px_rgba(20,35,45,.45)] ${className}`} /> : <Ikoni n={KYLA[i].pic} className={ikoni} />;
};
const sitten = (ika: number) => (ika <= 0 ? 'nyt' : `${ika} h`);
/** Jalanjälki ja sen ikä tunteina. Tuore jälki on punainen, vanha harmaa. */
export const JalkiMerkki = ({ ika, className = '' }: { ika: number; className?: string }) => (
  <span role="img" aria-label={ika <= 0 ? 'Karkuri nähtiin täällä nyt' : `Jälki, ${ika} tuntia vanha`} className={`inline-flex items-center gap-[.2em] rounded-full px-[.5em] py-[.1em] leading-none font-extrabold whitespace-nowrap text-white ring-2 ring-white ${ika <= 1 ? 'bg-[#c8362f]' : ika <= 3 ? 'bg-[#9a6212]' : 'bg-[#52636d]'} ${className}`}><Ikoni n="footprint" className="h-[1.1em] w-[1.1em]" />{sitten(ika)}</span>
);

// ---------- televisio ----------

/** Nimikyltti kopin oven yläpuolella. Koordinaatit ovat kuvan kyla-koirankoppi.webp pikseleitä. */
const KOPPI = KYLA.findIndex((x) => x.n === 'Koirankoppi');
const Nimikyltti = ({ nimi }: { nimi: string }) => (
  <svg viewBox="0 0 280 262" role="img" aria-label={`Kopissa asuu ${nimi}`} className="pointer-events-none absolute inset-0 h-full w-full">
    <g transform="translate(197 112) skewY(-20)">
      <rect x="-45" y="-19" width="90" height="37" rx="5" fill="#f4e3bd" stroke="#4a2c1c" strokeWidth="3.500" />
      <text textAnchor="middle" y="10" fontSize="29" fontWeight="800" fill="#3a2115" textLength={nimi.length > 4 ? 78 : undefined} lengthAdjust="spacingAndGlyphs">{nimi}</text>
    </g>
  </svg>
);

const TvPaikka = ({ i, koira, korosta, ylla, alla }: { i: number; koira?: string; korosta?: 'kiinni' | 'nyt' | 'katsottu'; ylla?: ReactNode; alla?: ReactNode }) => (
  <span className="relative flex flex-col items-center">
    <span className={`relative grid place-items-center rounded-2xl text-muste ${paikanKuva(i) ? 'h-[calc(var(--tvh,1vh)*10.5)] w-[calc(var(--tvh,1vh)*10.5)]' : 'h-[calc(var(--tvh,1vh)*8)] w-[calc(var(--tvh,1vh)*8)]'} ${korosta === 'kiinni' || korosta === 'nyt' ? 'bg-accent shadow-lg ring-6 ring-[#c8362f]' : korosta === 'katsottu' ? 'bg-paperi shadow-lg ring-6 ring-[#25688f]' : paikanKuva(i) ? '' : 'bg-paperi shadow-lg ring-2 ring-muste'}`}>
      <span className={`absolute ${korosta ? 'inset-[5%]' : 'inset-0'}`}><Paikankuva i={i} className="h-full w-full" ikoni="absolute inset-[14%] h-[72%] w-[72%]" />{koira && i === KOPPI && paikanKuva(i) && <Nimikyltti nimi={koira} />}</span>
    </span>
    <span className="relative -mt-1 rounded-full bg-muste px-[.7em] text-[calc(var(--tvh,1vh)*2.2)] leading-[1.45] font-bold whitespace-nowrap text-white">{KYLA[i].n}</span>
    {ylla && <span className="absolute -top-[calc(var(--tvh,1vh)*2)] -right-[calc(var(--tvh,1vh)*3)] flex text-[calc(var(--tvh,1vh)*2.5)]">{ylla}</span>}
    {alla && <span className="absolute -top-[calc(var(--tvh,1vh)*1.6)] -left-[calc(var(--tvh,1vh)*2.4)] flex">{alla}</span>}
  </span>
);
const KOKO = 'h-[calc(var(--tvh,1vh)*61)] w-full max-w-[calc(var(--tvh,1vh)*156)]';
/** Yön tunnit: montako on kulunut. */
export const Tunnit = ({ n, className = 'h-5 w-5 @3xl:h-7 @3xl:w-7' }: { n: number; className?: string }) => <span role="img" aria-label={`Tunteja kulunut ${n}/${TUNTEJA}`} className="flex items-center gap-1.5">{Array.from({ length: TUNTEJA }, (_, i) => <Ikoni key={i} n="moon" className={`${className} ${i < n ? 'text-accent' : 'text-white/35'}`} />)}</span>;

export function KarkuriTv({ c }: { c: C }) {
  const { v, g } = c;
  const nimi = (u: string) => g.players[u]?.name ?? 'Karkuri';
  if (v.kind === 'l-karkuri-piilo')
    return (
      <>
        <Otsikko pieni><Nimi>{nimi(v.karkuri)}</Nimi> karkaa! Muut etsivät</Otsikko>
        <Kylakartta className={KOKO} paikka={(i) => <TvPaikka i={i} koira={v.koira} />} />
        <Ohje>Karkuri valitsee piilopaikan puhelimesta. Älkää kurkkiko!</Ohje>
      </>
    );
  if (v.kind === 'l-karkuri-tulos') {
    const reitti = v.reitti as number[];
    const loppu = reitti.at(-1)!;
    return (
      <>
        <Otsikko pieni>{v.loytaja ? <><Nimi>{nimi(v.karkuri)}</Nimi> jäi kiinni!</> : <><Nimi>{nimi(v.karkuri)}</Nimi> pääsi pakoon!</>}</Otsikko>
        <Kylakartta className={KOKO} reitti={reitti} paikka={(i) => {
          const kaynnit = reitti.flatMap((p, t) => (p === i ? [t] : []));
          return <TvPaikka i={i} koira={v.koira} korosta={i === loppu ? 'kiinni' : undefined} ylla={kaynnit.length > 0 && <span className="rounded-full bg-[#c8362f] px-[.55em] font-extrabold whitespace-nowrap text-white ring-2 ring-white">{kaynnit.map((t) => t + 1).join(', ')}</span>} alla={i === loppu && <Kasvot id={g.players[v.karkuri]?.avatar} className="h-[calc(var(--tvh,1vh)*5)] w-[calc(var(--tvh,1vh)*5)]" />} />;
        }} />
        <Ohje>{v.loytaja ? <>{nimi(v.loytaja)} löysi karkurin. Paikka: <b>{KYLA[loppu].n}</b>.</> : 'Numerot näyttävät, missä järjestyksessä karkuri liikkui.'}</Ohje>
      </>
    );
  }
  const jaljet = v.jaljet as Jalki[];
  const katsotut = v.katsotut as Record<string, number[]>;
  return (
    <>
      <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2"><Otsikko pieni><Nimi>{nimi(v.karkuri)}</Nimi> on karkuteillä</Otsikko><span className="rounded-full bg-black/40 px-5 py-2"><Tunnit n={v.tunti} /></span></div>
      <Kylakartta className={KOKO} paikka={(i) => {
        const jalki = jaljet.find((x) => x.p === i);
        const katsojat = Object.entries(katsotut).filter(([u, x]) => x.includes(i) && g.players[u]).map(([u]) => u);
        return <TvPaikka i={i} koira={v.koira} korosta={v.vilahti === i ? 'nyt' : katsojat.length ? 'katsottu' : undefined} ylla={jalki && <JalkiMerkki ika={v.tunti - jalki.t} />} alla={katsojat.length > 0 && katsojat.slice(0, 3).map((u) => <Kasvot key={u} id={g.players[u].avatar} className="h-[calc(var(--tvh,1vh)*4.2)] w-[calc(var(--tvh,1vh)*4.2)] not-first:-ml-2" />)} />;
      }} />
      <div className="flex flex-wrap items-center justify-center gap-4">
        {v.vilahti !== null ? <Pilleri>Karkuri vilahti! Paikka: {KYLA[v.vilahti].n}</Pilleri> : jaljet.length > 0 ? <Pilleri>Jalanjälki 2 h: karkuri oli siellä 2 tuntia sitten</Pilleri> : null}
        <Ohje>{v.tunti ? 'Kaikki valitsevat yhtä aikaa. Karkurin on pakko liikkua.' : `Etsijät valitsevat, mistä katsovat. Aikaa on ${TUNTEJA} tuntia.`}</Ohje>
      </div>
    </>
  );
}

// ---------- puhelin ----------

function Puhelinkartta({ v, kay, valittu, minuun, paina }: { v: C['v']; kay: (i: number) => boolean; valittu: number[]; minuun?: number; paina: (i: number) => void }) {
  const jaljet = (v.jaljet ?? []) as Jalki[];
  return (
    <div className="grid min-h-72 flex-1 place-items-center [container-type:size]">
      <Kylakartta className="h-[min(100cqh,140cqw)] w-[100cqw]" paikka={(i) => {
        const on = valittu.includes(i);
        const jalki = jaljet.find((x) => x.p === i);
        return (
          <button type="button" data-paikka={i} disabled={!kay(i)} aria-pressed={on} aria-label={`${KYLA[i].n}${i === minuun ? ', olet tässä' : ''}`} onClick={() => paina(i)} className="relative flex min-h-13 min-w-12 flex-col items-center justify-center">
            <span className={`grid h-10.5 w-10.5 place-items-center rounded-xl ${i === minuun ? 'bg-[#c8362f] text-white ring-3 ring-white' : on ? 'bg-accent text-muste ring-3 ring-[#8a5600]' : kay(i) ? 'bg-paperi text-muste ring-3 ring-[#25688f]' : 'bg-[#c3d0d4] text-[#4c5d66]'}`}><Paikankuva i={i} className={`h-9.5 w-9.5 ${kay(i) || i === minuun ? '' : 'opacity-60'}`} ikoni="h-7 w-7" /></span>
            <span className={`rounded bg-white/85 px-0.5 text-[11px] leading-[1.25] font-bold tracking-tight whitespace-nowrap text-muste ${i === minuun ? '!bg-[#c8362f] !text-white' : ''}`}>{i === minuun ? 'Sinä' : KYLA[i].n}</span>
            {jalki && <span className="pointer-events-none absolute -top-1 -right-1 text-[11px]"><JalkiMerkki ika={(v.tunti ?? 0) - jalki.t} /></span>}
          </button>
        );
      }} />
    </div>
  );
}

function KarkurinVuoro({ c }: { c: LeiriCtx }) {
  const { view: v, secret } = c;
  const nyt = secret?.paikka as number | undefined;
  const juoksuja = (secret?.juoksuja ?? 0) as number;
  const alku = typeof c.sent === 'number' ? c.sent : null;
  const [valittu, setValittu] = useState<number | null>(alku);
  const [juoksee, setJuoksee] = useState(alku !== null && nyt !== undefined && !naapurit(nyt).includes(alku));
  const kohteet = nyt === undefined ? KYLA.map((_, i) => i) : juoksee ? juoksumatkat(nyt) : naapurit(nyt);
  const sama = valittu !== null && c.sent === valittu;
  return (
    <>
      <Kehote>{nyt === undefined ? 'Olet karkuri! Mihin piiloudut?' : v.vilahti === nyt ? 'Sinut nähtiin! Mihin siirryt?' : 'Mihin siirryt?'}</Kehote>
      <Puhelinkartta v={v} kay={(i) => c.canAnswer && kohteet.includes(i)} valittu={valittu === null ? [] : [valittu]} minuun={nyt} paina={setValittu} />
      <div className="flex gap-2">
        {nyt !== undefined && <Nappi disabled={!c.canAnswer || (!juoksuja && !juoksee)} valittu={juoksee} onClick={() => { setJuoksee(!juoksee); setValittu(null); }} className="!px-3"><Ikoni n="run" className="h-7 w-7" />Juokse ({juoksuja})</Nappi>}
        <Nappi paa disabled={!c.canAnswer || valittu === null || sama} onClick={() => c.send(valittu)} className="min-w-0 flex-1 !px-2">{valittu === null ? 'Valitse paikka' : sama ? 'Valittu' : KYLA[valittu].n}</Nappi>
      </div>
    </>
  );
}

function EtsijanVuoro({ c }: { c: LeiriCtx }) {
  const { view: v } = c;
  const k = v.katsottavia as number;
  const [valitut, setValitut] = useState<number[]>(Array.isArray(c.sent) ? (c.sent as number[]) : []);
  // liikaa valittuna vaihtaa vanhimman
  const paina = (i: number) => setValitut(valitut.includes(i) ? valitut.filter((x) => x !== i) : [...valitut, i].slice(-k));
  const sama = Array.isArray(c.sent) && valitut.length === k && valitut.every((x) => (c.sent as number[]).includes(x));
  return (
    <>
      <Kehote>{v.vilahti !== null && v.vilahti !== undefined ? `Karkuri vilahti! Paikka: ${KYLA[v.vilahti as number].n}` : k === 1 ? 'Mistä katsot?' : `Mistä katsot? Valitse ${k} paikkaa`}</Kehote>
      <Puhelinkartta v={v} kay={() => c.canAnswer} valittu={valitut} paina={paina} />
      <Nappi paa disabled={!c.canAnswer || valitut.length !== k || sama} onClick={() => c.send(valitut)}>{sama ? 'Valittu' : valitut.length === k ? 'Katso täältä' : `Valittu ${valitut.length}/${k}`}</Nappi>
    </>
  );
}

export function KarkuriPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, uid } = c;
  const mina = v.karkuri === uid;
  if (v.kind === 'l-karkuri-tulos')
    return <Iso><Merkki n={v.loytaja ? 'sitting-dog' : 'run'} />{mina ? (v.loytaja ? 'Jäit kiinni!' : 'Pääsit pakoon!') : v.loytaja ? 'Karkuri jäi kiinni!' : 'Karkuri pääsi pakoon'}<Pieni>{v.loytaja === uid ? 'Sinä löysit karkurin.' : 'Koko reitti näkyy televisiossa.'}</Pieni></Iso>;
  if (c.minun) return mina ? <KarkurinVuoro c={c} /> : <EtsijanVuoro c={c} />;
  if (v.kind === 'l-karkuri-piilo') return <Iso><Merkki n="magnifying-glass" />Olet etsijä<Pieni>{c.players[v.karkuri]?.name} valitsee nyt piilopaikan. Katso televisiosta, millainen kylä on.</Pieni></Iso>;
  return <Iso><Merkki n="tv" />Pääset mukaan seuraavaan takaa-ajoon</Iso>;
}
