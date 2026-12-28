import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import type { LeiriModeId } from '@halina/engine';
import { omaKuva } from '../leiri/kuvat.tsx';
import { Ikoni } from '../leiri/osat.tsx';
import { TEEMAT } from '../leiri/maisema.tsx';

/**
 * Esittelyanimaatioiden rakennuspalikat: hahmot, puhelimet, televisio ja puhekuplat. Kohtausalue on 1280 × 460.
 * Koot ovat em-yksikköinä, joten koko pelaaja suurenee ympäröivän fonttikoon mukana.
 */
export type HahmoId = 'aino' | 'onni' | 'mikko' | 'ritva' | 'susanna';
export type Ilme = 'hymy' | 'puhuu' | 'mietti' | 'ilo' | 'huoli' | 'juoni';
export const VAKI: Record<HahmoId, { nimi: string; vari: string; iho: string; tukka: string; lapsi?: boolean }> = {
  aino: { nimi: 'Aino', vari: '#ffb931', iho: '#f3c9a0', tukka: '#7a4a26', lapsi: true },
  onni: { nimi: 'Onni', vari: '#58cbe0', iho: '#f6d3b0', tukka: '#d9a441', lapsi: true },
  mikko: { nimi: 'Mikko', vari: '#8bd36b', iho: '#e8b48c', tukka: '#2f2118' },
  ritva: { nimi: 'Ritva', vari: '#ff7f95', iho: '#f3cdb0', tukka: '#e4e6ea' },
  susanna: { nimi: 'Susanna', vari: '#ff9b57', iho: '#d9a27a', tukka: '#8c3b22' },
};

const TUKKA: Record<HahmoId, ReactNode> = {
  aino: <><circle cx="24" cy="66" r="11" /><circle cx="96" cy="66" r="11" /><path d="M28 56C24 24 44 14 60 14s36 10 32 42c-8-16-20-20-32-20s-24 4-32 20Z" /></>,
  onni: <path d="M29 48C24 26 40 14 58 16c6-8 16-8 14 0 16 0 24 14 19 32-6-10-12-12-20-12-14 0-30-2-42 12Z" />,
  mikko: <path d="M28 52C22 22 40 12 60 12s38 10 32 40c-3-12-8-18-14-20-14 4-26 4-36 0-7 3-11 10-14 20Z" />,
  ritva: <><circle cx="60" cy="10" r="13" /><path d="M27 58C20 26 40 15 60 15s40 11 33 43c-6-18-18-24-33-24S33 40 27 58Z" /></>,
  susanna: <path d="M26 88C16 40 30 12 60 12s44 28 34 76c-8-2-10-8-9-20 1-18-9-30-25-30S34 50 35 68c1 12-1 18-9 20Z" />,
};
const SUU: Record<Ilme, ReactNode> = {
  hymy: <path d="M49 66q11 9 22 0" fill="none" strokeWidth="4" />,
  puhuu: <ellipse className="suu" cx="60" cy="69" rx="8" ry="6" fill="#4a1c1c" stroke="none" />,
  mietti: <path d="M52 69q8 1 15-3" fill="none" strokeWidth="4" />,
  ilo: <path d="M47 64h26q-2 14-13 14T47 64Z" fill="#4a1c1c" stroke="none" />,
  huoli: <path d="M50 71q10-8 20 0" fill="none" strokeWidth="4" />,
  juoni: <path d="M48 65q14 10 25-3" fill="none" strokeWidth="4" />,
};

const KUVAILME = { hymy: 'perus', puhuu: 'perus', mietti: 'perus', ilo: 'ilo', huoli: 'huoli', juoni: 'juoni' } as const satisfies Record<Ilme, string>;
const IHO = '#f8cfac';

export function Hahmo({ h, ilme = 'hymy', kasi = false, vari, className = '' }: { h: HahmoId; ilme?: Ilme; kasi?: boolean; vari?: string; className?: string }) {
  const v = VAKI[h];
  const c = vari ?? v.vari;
  const kuva = KUVAILME[ilme];
  const src = omaKuva(`${h}-${kuva}`);
  const asu = omaKuva(`${h}-${kuva}-asu`);
  if (src && asu) {
    const maski = `url("${asu}") center / 100% 100% no-repeat`;
    return (
      <span role="img" aria-label={v.nimi} className={`relative inline-block shrink-0 ${className}`}>
        {/* nostettu käsi nousee hartian takaa */}
        <motion.svg viewBox="0 0 40 90" aria-hidden className="absolute -top-[4%] -right-[9%] h-[70%] overflow-visible" initial={false} animate={{ y: kasi ? '0%' : '70%', opacity: kasi ? 1 : 0 }} transition={{ type: 'spring', stiffness: 190, damping: 16 }} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 88 19 44" stroke="#1d1512" strokeWidth="21" /><path d="M12 88 19 44" stroke={c} strokeWidth="17" />
          <g stroke="#1d1512" strokeWidth="8.5"><path d="M14 28 11 13M20 26V8M26 28 30 12M29 34 37 25" /></g>
          <circle cx="20" cy="33" r="11" fill={IHO} stroke="#1d1512" strokeWidth="2" />
          <g stroke={IHO} strokeWidth="5"><path d="M14 28 11 13M20 26V8M26 28 30 12M29 34 37 25" /></g>
        </motion.svg>
        {/* paita on kuvassa harmaa, ja väri kerrotaan sen päälle */}
        <span className={`relative isolate block h-full ${ilme === 'puhuu' ? 'puhuja' : ''}`}>
          <img src={src} alt="" draggable={false} className="block h-full w-auto max-w-none" />
          <span className="absolute inset-0 mix-blend-multiply" style={{ background: c, mask: maski, WebkitMask: maski }} />
        </span>
      </span>
    );
  }
  return (
    <svg viewBox="0 -6 120 150" className={`overflow-visible ${className}`} role="img" aria-label={v.nimi}>
      {/* nostettu käsi nousee vartalon takaa */}
      <motion.g initial={false} animate={{ y: kasi ? 0 : 95, opacity: kasi ? 1 : 0 }} transition={{ type: 'spring', stiffness: 190, damping: 16 }}>
        <path d="M98 128L108 58" stroke={c} strokeWidth="18" strokeLinecap="round" />
        <circle cx="110" cy="42" r="11.5" fill={v.iho} />
      </motion.g>
      <path d="M10 146c0-38 18-52 50-52s50 14 50 52Z" fill={c} />
      <path d="M44 94q16 18 32 0v-14H44Z" fill={v.iho} />
      <path d="M40 95q20 22 40 0" fill="none" stroke="#000" strokeOpacity=".16" strokeWidth="5" />
      <circle cx="60" cy="54" r="33" fill={v.iho} />
      <g fill={v.tukka}>{TUKKA[h]}</g>
      <g fill="#20150f"><circle cx="48" cy="54" r="4.2" /><circle cx="72" cy="54" r="4.2" /></g>
      {(ilme === 'huoli' || ilme === 'juoni') && <path d={ilme === 'huoli' ? 'M42 45l11-3M78 45l-11-3' : 'M41 42l12 4M79 42l-12 4'} stroke="#20150f" strokeWidth="3.5" strokeLinecap="round" />}
      {h === 'ritva' && <g fill="none" stroke="#4d4a48" strokeWidth="3"><circle cx="48" cy="54" r="10" /><circle cx="72" cy="54" r="10" /><path d="M58 54h4" /></g>}
      <g stroke="#20150f" strokeLinecap="round">{SUU[ilme]}</g>
    </svg>
  );
}

/** Ilmestyy pienellä ponnahduksella. */
export const Esiin = ({ children, className = '', viive = 0 }: { children: ReactNode; className?: string; viive?: number }) => (
  <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18, delay: viive }} className={className}>{children}</motion.div>
);

export function Puhelin({ children, vari = '#fff', korosta = false, lukossa = false, className = '' }: { children?: ReactNode; vari?: string; korosta?: boolean; lukossa?: boolean; className?: string }) {
  return (
    <div className={`relative h-[12.6em] w-[7.6em] shrink-0 rounded-[1em] border-[.32em] bg-[#0b171f] shadow-xl ${korosta ? 'hehku' : ''} ${className}`} style={{ borderColor: korosta ? '#ffd34d' : vari }}>
      <div className="flex h-full w-full flex-col items-center justify-center gap-[.35em] overflow-hidden rounded-[.7em] bg-gradient-to-b from-[#24465a] to-[#142a38] p-[.4em] text-center leading-tight font-bold">{children}</div>
      {lukossa && <Esiin className="absolute -right-[.7em] -bottom-[.5em] grid h-[2.4em] w-[2.4em] place-items-center rounded-full bg-accent text-muste"><Ikoni n="padlock" className="h-[1.6em] w-[1.6em]" /></Esiin>}
    </div>
  );
}

/** Kuva ja muutama sana: puhelimen tai television sisältö. */
export const Ruutu = ({ kuva, children, vari }: { kuva?: string; children?: ReactNode; vari?: string }) => (
  <>
    {kuva && <Ikoni n={kuva} className="h-[4em] w-[4em] shrink-0" style={vari ? { color: vari } : undefined} />}
    {children !== undefined && <span className="text-[1.02em] text-balance hyphens-auto" lang="fi">{children}</span>}
  </>
);

/** Vastausvaihtoehdot puhelimessa. */
export const Lista = ({ rivit, valittu, kysymys }: { rivit: ReactNode[]; valittu?: number; kysymys?: ReactNode }) => (
  <>
    {kysymys && <span className="text-[.95em]">{kysymys}</span>}
    {rivit.map((r, i) => (
      <span key={i} className={`relative flex min-h-[1.9em] w-full items-center justify-center gap-[.3em] rounded-[.45em] px-[.3em] text-[.95em] transition-colors duration-300 ${valittu === i ? 'bg-accent text-muste' : 'bg-white/14'}`}>
        {r}
        {valittu === i && <Sormi />}
      </span>
    ))}
  </>
);
export const Sormi = () => (
  <motion.span aria-hidden initial={{ opacity: 0, x: '1.6em', y: '2em' }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: 0.35 }} className="absolute -right-[.3em] -bottom-[1.5em] z-10">
    <Ikoni n="pointing" className="h-[2.3em] w-[2.3em] -rotate-45 text-white drop-shadow-[0_2px_3px_#000]" />
  </motion.span>
);
/** Teksti, joka kirjoittuu kirjain kerrallaan; osuus 0–1. */
export const Kirjoitus = ({ teksti, osuus }: { teksti: string; osuus: number }) => (
  <span className="flex min-h-[4em] w-full items-center justify-center rounded-[.45em] bg-paperi px-[.3em] text-muste" style={{ fontSize: `${Math.min(1.05, 11.2 / Math.max(...teksti.split(' ').map((x) => x.length)))}em` }}>{teksti.slice(0, Math.round(teksti.length * Math.min(1, Math.max(0, osuus))))}<span className="kursori">|</span></span>
);

export function Kupla({ children, ajatus = false, paha = false }: { children: ReactNode; ajatus?: boolean; paha?: boolean }) {
  return (
    <motion.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 17 }} style={{ transformOrigin: '50% 110%' }} className={`relative rounded-[1em] px-[.8em] py-[.4em] text-center text-[1.22em] leading-[1.15] font-extrabold text-balance text-muste ${paha ? 'bg-[#ffc9bd]' : 'bg-white'}`}>
      {children}
      {ajatus ? <><span className="absolute -bottom-[.55em] left-[45%] h-[.6em] w-[.6em] rounded-full bg-white" /><span className="absolute -bottom-[1em] left-[52%] h-[.35em] w-[.35em] rounded-full bg-white" /></> : <span className={`absolute -bottom-[.35em] left-1/2 h-[.8em] w-[.8em] -translate-x-1/2 rotate-45 ${paha ? 'bg-[#ffc9bd]' : 'bg-white'}`} />}
    </motion.div>
  );
}

export interface PelaajaTiedot {
  h: HahmoId;
  /** puhelimen sisältö; puuttuessa puhelinta ei näytetä */
  puhelin?: ReactNode;
  sanoo?: ReactNode;
  ajattelee?: ReactNode;
  ilme?: Ilme;
  kasi?: boolean;
  /** tiimin väri oman värin sijaan */
  vari?: string;
  korosta?: boolean;
  lukossa?: boolean;
  himmea?: boolean;
  /** merkki pään vieressä */
  merkki?: string;
  /** ansaitut pisteet */
  pisteet?: number | null;
  rooli?: ReactNode;
}

export function Pelaaja({ h, puhelin, sanoo, ajattelee, ilme, kasi, vari, korosta, lukossa, himmea, merkki, pisteet, rooli }: PelaajaTiedot) {
  const v = VAKI[h];
  return (
    <div className={`flex items-end justify-center gap-[.5em] transition-opacity duration-500 ${himmea ? 'opacity-35' : ''}`}>
      {puhelin !== undefined && <Puhelin vari={vari ?? v.vari} korosta={korosta} lukossa={lukossa}>{puhelin}</Puhelin>}
      <div className="relative flex h-[14.4em] w-[11.6em] flex-col items-center justify-end">
        <div className="mb-[.55em] flex min-h-0 w-[13em] flex-1 items-end justify-center">
          {sanoo ? <Kupla key={String(sanoo)}>{sanoo}</Kupla> : ajattelee ? <Kupla ajatus>{ajattelee}</Kupla> : null}
        </div>
        <div className="relative">
          <Hahmo h={h} vari={vari} kasi={kasi} ilme={ilme ?? (sanoo ? 'puhuu' : ajattelee ? 'mietti' : 'hymy')} className={v.lapsi ? 'h-[6.6em] w-auto' : 'h-[8em] w-auto'} />
          {merkki && <Esiin className="absolute -top-[.4em] -right-[2.1em] grid h-[2.8em] w-[2.8em] place-items-center rounded-full bg-paperi text-muste shadow-lg"><Ikoni n={merkki} className="h-[2em] w-[2em]" /></Esiin>}
          {pisteet !== undefined && pisteet !== null && <Esiin className={`absolute -top-[2em] left-1/2 -translate-x-1/2 rounded-full px-[.7em] py-[.1em] font-display text-[1.35em] font-extrabold ${pisteet ? 'bg-accent text-muste' : 'bg-black/60 text-white/80'}`}>{pisteet ? `+${pisteet}` : '0'}</Esiin>}
        </div>
        <span className="z-10 -mt-[.5em] rounded-full bg-black/65 px-[.75em] py-[.1em] text-[1.05em] font-extrabold whitespace-nowrap">{v.nimi}{rooli && <span className="font-semibold text-accent"> {rooli}</span>}</span>
      </div>
    </div>
  );
}

export function Tv({ mode, children, className = '' }: { mode: LeiriModeId; children?: ReactNode; className?: string }) {
  const t = TEEMAT[mode];
  return (
    <div className={`relative ${className}`}>
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-[.5em] overflow-hidden rounded-[1em] border-[.55em] border-[#0a1016] p-[.7em] text-center leading-tight font-extrabold shadow-2xl" style={{ background: `linear-gradient(180deg, ${t.taivas[0]}, ${t.taivas[1]} 85%)` }}>{children}</div>
      <span className="absolute -bottom-[1.1em] left-1/2 h-[1.1em] w-[4em] -translate-x-1/2 bg-[#0a1016]" /><span className="absolute -bottom-[1.6em] left-1/2 h-[.6em] w-[11em] -translate-x-1/2 rounded-full bg-[#0a1016]" />
    </div>
  );
}
export const TvTeksti = ({ kuva, children, pieni = false }: { kuva?: string; children?: ReactNode; pieni?: boolean }) => (
  <>
    {kuva && <Ikoni n={kuva} className="h-[5em] w-[5em]" />}
    {children !== undefined && <span className={`varjo text-balance ${pieni ? 'text-[1.35em]' : 'text-[1.75em]'}`}>{children}</span>}
  </>
);

/** Koko pelitilanne yhdellä kertaa: televisio vasemmalla ja pelaajat puhelimineen oikealla. Ilman televisiota pelaajat keskellä. */
export function Huone({ mode, tv, vaki }: { mode?: LeiriModeId; tv?: ReactNode; vaki: PelaajaTiedot[] }) {
  const n = vaki.length;
  const koko = tv === undefined ? (n <= 2 ? 25 : n === 3 ? 18.5 : 15.4) : n === 1 ? 26 : n === 2 ? 17 : 15.2;
  return (
    <div className="flex h-full w-full items-center justify-center gap-10">
      {tv !== undefined && mode && <Tv mode={mode} className="h-[20em] w-[33em] shrink-0 text-[15.5px]">{tv}</Tv>}
      <div className={`grid place-items-center gap-x-3 gap-y-2 ${n > 3 || (tv !== undefined && n === 3) ? 'grid-cols-2' : 'grid-flow-col'}`} style={{ fontSize: koko }}>
        {vaki.map((p, i) => <div key={p.h} className={tv !== undefined && n === 3 && i === 2 ? 'col-span-2' : ''}><Pelaaja {...p} /></div>)}
      </div>
    </div>
  );
}

/** Yksi puhelin isona ja sen vieressä selitys. */
export const Lahikuva = ({ h, puhelin, children, korosta = true }: { h: HahmoId; puhelin: ReactNode; children?: ReactNode; korosta?: boolean }) => (
  <div className="flex h-full items-center justify-center gap-16">
    <div className="flex flex-col items-center gap-2 text-[31px]"><Puhelin vari={VAKI[h].vari} korosta={korosta}>{puhelin}</Puhelin></div>
    <div className="flex max-w-[42rem] flex-col items-center gap-5 text-[24px]">{children}</div>
  </div>
);

/** Näin ja ei näin vierekkäin. */
export function Vertaa({ hyva, huono, k }: { hyva: { h: HahmoId; sanoo: ReactNode; miksi: string }; huono: { h: HahmoId; sanoo: ReactNode; miksi: string }; k: number }) {
  const paneeli = (x: typeof hyva, ok: boolean) => (
    <Esiin className={`flex h-[25.5rem] w-[34rem] flex-col items-center justify-between gap-2 rounded-[1.75rem] border-4 bg-black/45 p-5 ${ok ? 'border-[#8fd6b4]' : 'border-[#ff8f7a]'}`}>
      <span className={`flex items-center gap-2 self-start rounded-full px-4 py-1 text-2xl font-extrabold text-muste ${ok ? 'bg-[#8fd6b4]' : 'bg-[#ff8f7a]'}`}><Tulos ok={ok} />{ok ? 'Näin' : 'Vältä tätä'}</span>
      <div className="flex flex-1 flex-col items-center justify-end gap-3 text-[22px]"><Kupla paha={!ok}>{x.sanoo}</Kupla><Hahmo h={x.h} ilme={ok ? 'puhuu' : 'huoli'} className="h-40 w-auto" /></div>
      <span className="text-center text-2xl leading-tight font-bold text-balance">{x.miksi}</span>
    </Esiin>
  );
  return <div className="flex h-full items-center justify-center gap-10">{k > 0.42 ? paneeli(hyva, true) : <span className="w-[34rem]" />}{paneeli(huono, false)}</div>;
}
export const Tulos = ({ ok, className = 'h-7 w-7' }: { ok: boolean; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={ok ? 'M4 13l5.5 5.5L20 6' : 'M5 5l14 14M19 5L5 19'} /></svg>
);

/** Kortti kuvalla ja tekstillä: vaiheet ja luettelot. */
export const Laatta = ({ kuva, children, vari, himmea = false, className = '' }: { kuva?: string; children?: ReactNode; vari?: string; himmea?: boolean; className?: string }) => (
  <div className={`flex flex-col items-center justify-center gap-2 rounded-3xl bg-paperi p-4 text-center text-2xl leading-tight font-extrabold text-balance text-muste shadow-xl transition-opacity duration-500 ${himmea ? 'opacity-30' : ''} ${className}`} style={vari ? { background: vari } : undefined}>
    {kuva && <Ikoni n={kuva} className="h-24 w-24" />}{children}
  </div>
);
export const Rivi = ({ children, vali = 'gap-8' }: { children: ReactNode; vali?: string }) => <div className={`flex h-full items-center justify-center ${vali}`}>{children}</div>;
export const Nuolioikealle = () => <svg viewBox="0 0 60 40" className="h-14 w-20 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 20h48M37 5l16 15-16 15" /></svg>;
