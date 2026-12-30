import { useId } from 'react';
import { AVAIN, type Kuva as Tavara, type Varjopala } from '@halina/engine';
import { Haamu } from './kummitus.tsx';
import { omaKuva } from './kuvat.tsx';
import { Ikoni } from './osat.tsx';

/** Kummitusmökin leikkien piirrokset, joita televisio ja puhelin käyttävät yhdessä. */

const REUNA = '#1a2530';

/** Kummitus juhla-asussa. Asusteet on sovitettu käyttäjän kummituskuvan (480 × 380) päälle. */
export function Juhlija({ asut, className = '' }: { asut: readonly string[]; className?: string }) {
  const src = omaKuva('kummitus-nappaa');
  const on = (x: string) => asut.includes(x);
  return (
    <svg viewBox="0 -78 480 458" className={className} aria-hidden strokeLinejoin="round" strokeLinecap="round" stroke={REUNA} strokeWidth="7">
      {src ? <image href={src} width="480" height="380" /> : (
        <g>
          <path d="M255 6c-62 0-98 48-98 110 0 90-50 140-122 180 40 24 64 6 86 22 26 20 40 44 78 34 34-8 44 18 84 12 40-6 60-34 74-90 14-54 6-110 0-160C350 48 316 6 255 6Z" fill="#eef6fb" />
          <path d="M160 130C120 128 90 100 70 74M352 140c40 0 66-18 86-46" fill="none" stroke="#eef6fb" strokeWidth="34" /><ellipse cx="225" cy="108" rx="16" ry="24" fill={REUNA} /><ellipse cx="286" cy="108" rx="16" ry="24" fill={REUNA} /><path d="M218 156q38 40 74 0Z" fill={REUNA} />
        </g>
      )}
      {on('huivi') && <g><path d="M160 196q92 46 186-6l6 36q-98 52-196 6Z" fill="#e8452f" /><path d="M300 226l34 92 40-16-36-92Z" fill="#e8452f" /><path d="M200 214l-4 36M250 220v38M300 212l8 36" stroke="#ffd34d" strokeWidth="13" /><path d="M322 262l38-15" stroke="#ffd34d" strokeWidth="12" /></g>}
      {on('hattu') && <g><path d="M190-72H320L308 20H202Z" fill="#23323d" /><path d="M199-8H311L308 20H202Z" fill="#ffb931" /><path d="M150 14q105 32 210 0 8 26-24 30-81 18-162 0-32-4-24-30Z" fill="#23323d" /></g>}
      {on('lasit') && <g><path d="M255 106q-6-10-14 0" fill="none" strokeWidth="11" stroke="#d3301c" /><circle cx="214" cy="108" r="34" fill="#8fe0f5" fillOpacity=".38" stroke="#d3301c" strokeWidth="13" /><circle cx="291" cy="108" r="34" fill="#8fe0f5" fillOpacity=".38" stroke="#d3301c" strokeWidth="13" /></g>}
      {on('lyhty') && <g><circle cx="432" cy="226" r="62" fill="#ffd76a" fillOpacity=".34" stroke="none" /><path d="M408 172a24 24 0 0 1 48 0" fill="none" strokeWidth="9" /><path d="M396 186H468L458 172H406Z" fill="#c98a2b" /><rect x="402" y="188" width="60" height="78" rx="9" fill="#fff0b0" /><path d="M432 204c16 20 13 44 0 48-13-4-16-28 0-48Z" fill="#ff9a3c" strokeWidth="4" /><path d="M394 266H470V282H394Z" fill="#c98a2b" /></g>}
    </svg>
  );
}

/** Lyhdyn valaisema lakana, jossa kuvat näkyvät yhtenä varjona. Tuloksessa jokainen kuva saa oman värin. */
const VARJOVARIT = ['#b3271a', '#0f6b8a', '#1f7a3f', '#8a4a00'];
export function Varjokuva({ osat, paljasta = false, nimet = [], className = '' }: { osat: Varjopala[]; paljasta?: boolean; nimet?: readonly Tavara[]; className?: string }) {
  const id = useId();
  return (
    <div className="flex items-center gap-8">
      {/* kuvien ohuet viivat täytetään, jotta varjosta jää vain ääriviiva */}
      <svg className="absolute h-0 w-0" aria-hidden><filter id={id}><feGaussianBlur stdDeviation="4" /><feComponentTransfer><feFuncA type="linear" slope="6" intercept="-1.6" /></feComponentTransfer></filter></svg>
      <div className={`relative aspect-[8/5] shrink-0 overflow-hidden rounded-3xl border-[10px] border-[#6b4a30] ${className}`} style={{ background: 'radial-gradient(circle at 50% 45%, #fff3cf, #f3cf85 62%, #b9853c)' }}>
        <div className="absolute inset-0" style={paljasta ? undefined : { filter: `url(#${id})` }}>{osat.map((x, i) => (
          <span key={x.e} className="absolute aspect-square h-[58%]" style={{ left: `${50 + x.x}%`, top: `${50 + x.y}%`, transform: `translate(-50%, -50%) rotate(${x.kulma}deg) scaleX(${x.peili ? -1 : 1})`, color: paljasta ? VARJOVARIT[i] : '#2a1c12', opacity: paljasta ? 0.85 : 1 }}>
            <Ikoni n={x.e} className="h-full w-full" />
          </span>
        ))}</div>
      </div>
      {paljasta && <div className="grid gap-2">{osat.map((x, i) => <span key={x.e} className="flex items-center gap-4 rounded-2xl bg-paperi px-5 py-2 text-2xl font-extrabold" style={{ color: VARJOVARIT[i] }}><Ikoni n={x.e} className="h-12 w-12" />{nimet.find((k) => k.e === x.e)?.n}</span>)}</div>}
    </div>
  );
}

// ---------- avain ja lukko: sama mittakaava, jotta avain sopii lukkoon ----------
const HAMMAS = { x: 80, w: 24, h: 13 } as const;
const profiili = (korkeudet: readonly number[], alku: number) =>
  `M${alku} 26H200V46${[...korkeudet].map((h, i) => [h, i] as const).reverse().map(([h, i]) => `V${46 + h * HAMMAS.h}H${HAMMAS.x + i * HAMMAS.w}`).join('')}V46H${alku}Z`;
export function Avainkuva({ hampaat, className = '' }: { hampaat: readonly number[]; className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 216 96" className={className} aria-hidden strokeLinejoin="round">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe08a" /><stop offset="1" stopColor="#d2912b" /></linearGradient></defs>
      <path d={`${profiili(hampaat, 54)}`} fill={`url(#${id})`} stroke={REUNA} strokeWidth="2.5" />
      <path fillRule="evenodd" d="M33 8a28 28 0 1 0 .1 0ZM33 23a13 13 0 1 1-.1 0Z" fill={`url(#${id})`} stroke={REUNA} strokeWidth="2.5" />
    </svg>
  );
}
/** Lukko halkaistuna: tumma kolo näyttää avaimen muodon. */
export function Lukko({ lukko, rajaa = false, className = '' }: { lukko: readonly number[]; /** ilman tilaa avaimen kahvalle */ rajaa?: boolean; className?: string }) {
  const id = useId();
  return (
    <svg viewBox={rajaa ? '62 0 154 96' : '0 0 216 96'} className={className} aria-hidden strokeLinejoin="round">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a9b7c1" /><stop offset="1" stopColor="#647582" /></linearGradient></defs>
      <rect x="66" y="2" width="148" height="92" rx="9" fill={`url(#${id})`} stroke={REUNA} strokeWidth="3" />
      <g fill="#46555f">{[[75, 11], [205, 11], [75, 85], [205, 85]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3" />)}</g>
      <path d={profiili(lukko.map((x) => AVAIN.korkeus - x), 65)} fill="#10181f" />
    </svg>
  );
}

// ---------- langat ----------
const LANKA = '#f3e6c8';
export const LANKAVARIT = ['#ffb931', '#58cbe0'] as const;
interface Lankaleikki { maara: number; vaihdot: number[][]; alku: [number, number]; paat: Tavara[] }
/** Langat kulkevat vasemmalta oikealle ja vaihtavat paikkoja. `loppu` kertoo, että tulos saa näkyä. */
export function Langat({ v, pieni, loppu, className = '' }: { v: Lankaleikki; pieni: boolean; loppu?: [number, number]; className?: string }) {
  const [W, H] = [1000, 100 * v.maara];
  const y = (rivi: number) => 50 + rivi * 100;
  const askel = W / v.vaihdot.length;
  // lanka rivillä: paikka[rivi] = langan alkurivi
  const paikka = Array.from({ length: v.maara }, (_, i) => i);
  const palat: { d: string; lanka: number; paalla: boolean }[] = [];
  v.vaihdot.forEach((taso, t) => {
    const x = t * askel;
    const vaihtuu = new Map<number, number>();
    for (const k of taso) { vaihtuu.set(k, k + 1); vaihtuu.set(k + 1, k); }
    for (let r = 0; r < v.maara; r++) {
      const uusi = vaihtuu.get(r) ?? r;
      // vuorotellen ylös ja alas kulkeva lanka on päällä, joten sotku näyttää punotulta
      const paalla = uusi !== r && (t + Math.min(r, uusi)) % 2 === (uusi > r ? 0 : 1);
      palat.push({ lanka: paikka[r], paalla, d: uusi === r ? `M${x} ${y(r)}C${x + askel * 0.3} ${y(r) - 16} ${x + askel * 0.7} ${y(r) + 16} ${x + askel} ${y(r)}` : `M${x} ${y(r)}C${x + askel * 0.55} ${y(r)} ${x + askel * 0.45} ${y(uusi)} ${x + askel} ${y(uusi)}` });
    }
    const vanha = [...paikka];
    for (const [a, b] of vaihtuu) paikka[b] = vanha[a];
  });
  const vari = (lanka: number) => (!loppu ? LANKA : lanka === v.alku[0] ? LANKAVARIT[0] : pieni && lanka === v.alku[1] ? LANKAVARIT[1] : '#7d8a92');
  const piirra = (x: (typeof palat)[number], i: number) => (
    <g key={i} fill="none">
      {x.paalla && <path d={x.d} stroke="#16232c" strokeWidth="17" vectorEffect="non-scaling-stroke" />}
      <path d={x.d} stroke={vari(x.lanka)} strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </g>
  );
  const rivit = { gridTemplateRows: `repeat(${v.maara}, minmax(0, 1fr))` };
  return (
    <div className={`flex items-stretch rounded-3xl bg-[#16232c] py-2 ${className}`}>
      <div className="grid w-32 shrink-0 pl-2" style={rivit}>
        {paikka.map((_, r) => (
          <span key={r} className="relative flex min-h-0 items-center justify-end">
            {r === v.alku[0] ? <span className="absolute top-1/2 right-1 h-[165%] -translate-y-1/2"><Haamu nappaa className="aspect-[5/4] h-full" /></span> : pieni && r === v.alku[1] ? <span className="absolute top-1/2 right-2 h-[88%] -translate-y-1/2"><Haamu className="aspect-[3/2] h-full" /></span> : <span className="h-3 w-3 rounded-full" style={{ background: loppu ? '#7d8a92' : LANKA }} />}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-full min-w-0 flex-1" aria-hidden>
        {palat.filter((x) => !x.paalla).map(piirra)}
        {palat.filter((x) => x.paalla).map(piirra)}
      </svg>
      <div className="grid w-28 shrink-0 gap-1 px-2" style={rivit}>
        {v.paat.map((x, r) => {
          const kuka = loppu ? (r === loppu[0] ? 0 : pieni && r === loppu[1] ? 1 : -1) : -1;
          return <span key={x.e} className={`grid min-h-0 place-items-center rounded-xl p-0.5 text-muste ${loppu && kuka < 0 ? 'bg-white/25' : 'bg-paperi'}`} style={kuka >= 0 ? { background: LANKAVARIT[kuka as 0 | 1] } : undefined}><Ikoni n={x.e} className="h-full max-h-full w-auto" /></span>;
        })}
      </div>
    </div>
  );
}
