import { motion } from 'motion/react';
import { Ikoni, type Leirit } from './osat.tsx';

/** Hehkuva, leijuva kummitus. */
export const Haamu = ({ className = '' }: { className?: string }) => (
  <span className={`haamu inline-block ${className}`}>
    <Ikoni n="ghost" className="h-full w-full text-[#eef7fe] drop-shadow-[0_0_18px_rgba(199,230,252,.9)]" />
  </span>
);

/** Yöpaitainen hiiviskelijä tiimin värissä, lyhty kädessä. */
const Hiipija = ({ color, pelkaa }: { color: string; pelkaa: boolean }) => (
  <svg viewBox="0 0 100 130" className="h-full w-auto overflow-visible" aria-hidden>
    <circle cx="84" cy="80" r="34" fill="#ffd98a" opacity=".28" />
    <path d="M30 122q0 8-10 8h20v-10zM64 122q0 8 14 8H56v-10z" fill="#f3cfa8" />
    <path d="M26 66C18 92 14 110 14 122H78C78 108 74 90 66 66Z" fill={color} stroke="#12222e" strokeWidth="3" />
    <path d="M18 108H77" stroke="#fff" strokeWidth="5" opacity=".6" />
    <path d="M62 74 82 66" stroke={color} strokeWidth="11" strokeLinecap="round" /><circle cx="84" cy="65" r="6" fill="#f3cfa8" />
    <path d="M84 66V74M77 74H91L94 94H74Z" fill="#ffe08a" stroke="#12222e" strokeWidth="3" />
    <circle cx="46" cy="44" r="25" fill="#f3cfa8" stroke="#12222e" strokeWidth="3" />
    <path d="M21 38C22 8 52 4 70 24L92 34 71 38Z" fill={color} stroke="#12222e" strokeWidth="3" strokeLinejoin="round" /><path d="M20 38H72" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><circle cx="93" cy="34" r="7" fill="#fff" />
    <circle cx="48" cy="48" r={pelkaa ? 7 : 5} fill="#fff" stroke="#12222e" strokeWidth="2" /><circle cx="63" cy="48" r={pelkaa ? 7 : 5} fill="#fff" stroke="#12222e" strokeWidth="2" /><circle cx={pelkaa ? 47 : 50} cy="48" r="2.6" fill="#12222e" /><circle cx={pelkaa ? 62 : 65} cy="48" r="2.6" fill="#12222e" />
    {pelkaa ? <ellipse cx="56" cy="61" rx="5" ry="6" fill="#12222e" /> : <path d="M50 60h11" stroke="#12222e" strokeWidth="3" strokeLinecap="round" />}
  </svg>
);

/**
 * Kummitusmökin käytävä ruudun alalaidassa: tiimit hiipivät vasemmalta kohti ulko-ovea ja kummitus seuraa viimeistä.
 * Sama käytävä pysyy ruudussa vaiheesta toiseen, joten hahmot todella kävelevät paikasta toiseen.
 */
export function Kaytava({ pos, maali, leirit, napatut = [], lukko, korkeus, className = '' }: { /** ruutu, jonka jälkeen tie on vielä poikki */ lukko?: number; pos: Record<string, number>; maali: number; leirit: Leirit; napatut?: string[]; korkeus: string; className?: string }) {
  const n = maali + 1;
  const tiimit = Object.keys(pos);
  // lähtöruudussa tilaa jää myös takana leijuvalle kummitukselle
  const kohta = (i: number) => ((i + (i ? 0.5 : 0.72)) / n) * 100;
  const viimeinen = Math.min(...Object.values(pos));
  // kummitus on napatun luona tai askeleen verran viimeisen takana
  const haamu = napatut.length ? kohta(pos[napatut[0]] ?? 0) - 30 / n : Math.max(24 / n, kohta(viimeinen) - 95 / n);
  return (
    <div data-testid="kaytava" className={`relative shrink-0 overflow-hidden transition-[height] duration-500 ${className}`} style={{ height: korkeus }}>
      <div className="absolute inset-x-0 bottom-0 h-[34%] border-t-4 border-[#7a5648] bg-[#2b181c]/80">
        <div className="grid h-full" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {Array.from({ length: n }, (_, i) => <span key={i} className={`grid place-items-end justify-center pb-0.5 text-sm leading-none font-extrabold @3xl:text-lg ${i ? 'border-l-2 border-white/15' : ''} ${i === maali ? 'bg-[#ffd98a]/35 text-white' : 'text-white/60'}`}>{i === 0 ? 'Lähtö' : i === maali ? 'Ulos' : i}</span>)}
        </div>
      </div>
      <div className="absolute right-0 bottom-0 h-full" style={{ width: `${100 / n}%`, background: 'linear-gradient(270deg,rgba(255,214,122,.6),rgba(255,214,122,0))' }} />
      <Ikoni n="wooden-door" className="absolute right-3 bottom-[24%] h-[72%] w-auto text-[#ffd98a]" />
      {lukko !== undefined && (
        <div className="absolute bottom-0 grid h-full place-items-center border-l-4 border-dashed border-[#ffd98a]/70" style={{ left: `${((lukko + 1) / n) * 100}%` }}>
          <Ikoni n="padlock" className="-ml-[50%] h-[38%] w-auto -translate-x-1/2 text-[#ffd98a]" />
        </div>
      )}
      {tiimit.map((t) => {
        // samalla laatalla olevat asettuvat vierekkäin
        const samat = tiimit.filter((x) => pos[x] === pos[t]);
        const siirto = samat.length > 1 ? (samat.indexOf(t) - (samat.length - 1) / 2) * Math.min(38 / n, 78 / n / samat.length) : 0;
        return (
          <motion.div key={t} initial={false} animate={{ left: `${kohta(pos[t]) + siirto}%` }} transition={{ duration: 0.9, ease: 'easeInOut' }} className="absolute bottom-[20%] h-[78%] -translate-x-1/2">
            <motion.div key={pos[t]} initial={{ y: 0 }} animate={{ y: [0, -8, 0, -8, 0] }} transition={{ duration: 0.9 }} className="h-full"><Hiipija color={leirit[t]?.color ?? '#ffb931'} pelkaa={napatut.includes(t)} /></motion.div>
          </motion.div>
        );
      })}
      <motion.div initial={false} animate={{ left: `${haamu}%` }} transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.15 }} className="absolute bottom-[34%] h-[66%] -translate-x-1/2"><Haamu className="aspect-square h-full" /></motion.div>
    </div>
  );
}
