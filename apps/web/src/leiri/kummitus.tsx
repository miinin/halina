import { useEffect, useState, type ReactNode } from 'react';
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
export function Kaytava({ pos, maali, leirit, napatut = [], korkeus, className = '' }: { pos: Record<string, number>; maali: number; leirit: Leirit; napatut?: string[]; korkeus: string; className?: string }) {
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

/** Ajastaa esityksen askeleet: ensin lyhyt odotus, jotta kaikki ehtivät katsoa ruutua. */
function useAskel(viiveet: number[]): number {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= viiveet.length) return;
    const id = setTimeout(() => setN(n + 1), viiveet[n]);
    return () => clearTimeout(id);
  }, [n, viiveet.length]); // eslint-disable-line react-hooks/exhaustive-deps
  return n;
}

const Kirjain = ({ children }: { children: ReactNode }) => <div className="varjo text-center font-display text-4xl font-extrabold">{children}</div>;

const ARKKU_ALKU = [1800, 1900, 700];
const ARKKU_VAIHTO = 850;
const IKKUNA_ALKU = 1800;
const IKKUNA = [1000, 450];
/** Esityksen kesto (ms). Puhelin ottaa vastauksen vasta sen jälkeen. */
export const kokeenKesto = (v: { laji?: string; vaihdot?: unknown[]; jono?: unknown[] }): number =>
  v.laji === 'arkku' ? ARKKU_ALKU.reduce((a, b) => a + b) + (v.vaihdot?.length ?? 0) * ARKKU_VAIHTO : IKKUNA_ALKU + (v.jono?.length ?? 0) * (IKKUNA[0] + IKKUNA[1]);

/** Kummitus menee arkkuun, ja arkut vaihtavat paikkoja. Kirjaimet ilmestyvät vasta, kun liike on ohi. */
export function Arkkukoe({ alku, vaihdot }: { alku: number; vaihdot: [number, number][] }) {
  // 0 = odotus, 1 = kummitus laskeutuu arkkuun, 2 = kansi kiinni, sitten vaihdot
  const n = useAskel([...ARKKU_ALKU, ...vaihdot.map(() => ARKKU_VAIHTO)]);
  const tehty = Math.max(0, n - 3);
  const paikka = [0, 1, 2, 3];
  for (const [a, b] of vaihdot.slice(0, tehty)) {
    const x = paikka.indexOf(a);
    const y = paikka.indexOf(b);
    [paikka[x], paikka[y]] = [b, a];
  }
  const valmis = n >= 3 + vaihdot.length;
  return (
    <div className="relative h-80 w-[50rem]">
      {[0, 1, 2, 3].map((id) => (
        // arkkujen liike on koko tehtävä: se näkyy, vaikka animaatiot olisivat pois
        <div key={id} className="aina absolute top-24 w-40" style={{ left: paikka[id] * 210 + 5, transition: 'left 0.55s ease-in-out' }}>
          <Ikoni n={n < 2 && id === alku ? 'open-chest' : 'locked-chest'} className="h-40 w-40 text-[#e7b25a] drop-shadow-[0_10px_10px_rgba(0,0,0,.45)]" />
        </div>
      ))}
      {n < 2 && (
        <motion.div className="absolute w-40" style={{ left: alku * 210 + 5 }} initial={{ top: -30 }} animate={{ top: n === 0 ? -30 : 110, opacity: n === 0 ? 1 : [1, 1, 0], scale: n === 0 ? 1 : 0.5 }} transition={{ duration: 1.6 }}>
          <Haamu className="h-32 w-40" />
        </motion.div>
      )}
      {valmis && ['A', 'B', 'C', 'D'].map((x, i) => <div key={x} className="absolute top-64 w-40" style={{ left: i * 210 + 5 }}><Kirjain>{x}</Kirjain></div>)}
    </div>
  );
}

/** Kummitus käy kolmessa ikkunassa neljästä. */
export function Ikkunakoe({ jono }: { jono: number[] }) {
  const n = useAskel([IKKUNA_ALKU, ...jono.flatMap(() => IKKUNA)]);
  const nyt = n > 0 && n % 2 === 1 ? jono[(n - 1) / 2] : undefined;
  return <Ikkunat nakyvissa={nyt} kirjaimet={n > jono.length * 2} />;
}

export function Ikkunat({ nakyvissa, kirjaimet, oikea }: { nakyvissa?: number; kirjaimet: boolean; oikea?: number }) {
  return (
    <div className="grid grid-cols-4 gap-8 rounded-3xl px-10 py-6" style={{ background: 'repeating-linear-gradient(0deg,#1b2a34 0 44px,#15222b 44px 48px)' }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i}>
          <div className="relative h-52 w-40 overflow-hidden rounded-t-full border-[10px] border-[#7b5638]" style={{ background: nakyvissa === i || oikea === i ? 'radial-gradient(circle at 50% 70%,#ffe3a1,#c58a3c)' : 'linear-gradient(180deg,#081118,#142531)' }}>
            {nakyvissa === i && (
              <motion.div initial={{ y: 80 }} animate={{ y: 14 }} transition={{ duration: 0.28 }} className="absolute inset-x-0 bottom-0 grid place-items-center">
                <Ikoni n="ghost" className="h-32 w-32 text-white drop-shadow-[0_0_14px_rgba(64,106,136,.9)]" />
              </motion.div>
            )}
            <div className="absolute inset-y-0 left-1/2 w-2 -translate-x-1/2 bg-[#7b5638]" />
            <div className="absolute inset-x-0 top-[46%] h-2 bg-[#7b5638]" />
          </div>
          <div className="h-12 pt-1">{kirjaimet && <Kirjain>{'ABCD'[i]}</Kirjain>}</div>
        </div>
      ))}
    </div>
  );
}
