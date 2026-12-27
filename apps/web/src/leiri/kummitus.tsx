import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { Ikoni, type Leirit } from './osat.tsx';

/** Hehkuva, leijuva kummitus. */
export const Haamu = ({ className = '' }: { className?: string }) => (
  <span className={`haamu inline-block ${className}`}>
    <Ikoni n="ghost" className="h-full w-full text-[#eef7fe] drop-shadow-[0_0_18px_rgba(199,230,252,.9)]" />
  </span>
);

/** Kummitusmökin käytävä: leirien lyhdyt etenevät vasemmalta kohti ulko-ovea. */
export function Kaytava({ pos, maali, leirit, napatut = [], iso = false }: { pos: Record<string, number>; maali: number; leirit: Leirit; napatut?: string[]; iso?: boolean }) {
  const n = maali + 1;
  return (
    <div className={`relative w-full max-w-6xl shrink-0 overflow-hidden rounded-2xl ${iso ? 'h-56' : 'h-24'}`} style={{ background: 'linear-gradient(180deg,#162a38 0%,#233746 62%,#4a2d33 62%,#2b1b1d 100%)' }}>
      {/* seinälaudat ja lattian raot */}
      <div className="absolute inset-x-0 top-0 h-[62%] opacity-40" style={{ backgroundImage: 'repeating-linear-gradient(90deg,transparent 0 46px,#0b171f 46px 49px)' }} />
      <div className="absolute inset-x-0 bottom-0 h-[38%] opacity-50" style={{ backgroundImage: `repeating-linear-gradient(90deg,transparent 0 calc(${100 / n}% - 3px),#140c0d calc(${100 / n}% - 3px) ${100 / n}%)` }} />
      <div className="absolute inset-y-0 right-0" style={{ width: `${100 / n}%`, background: 'linear-gradient(270deg,rgba(255,214,122,.55),rgba(255,214,122,0))' }} />
      <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {Array.from({ length: n }, (_, i) => (
          <div key={i} className={`relative flex items-end pb-1.5 ${i === 0 ? 'justify-start pl-3' : i === maali ? 'justify-end pr-3' : 'justify-center'}`}>
            {i === maali && <Ikoni n="wooden-door" className={`absolute bottom-[26%] text-[#ffd98a] ${iso ? 'h-36 w-36' : 'h-16 w-16'}`} />}
            {i > 0 && i < maali && <span className="absolute top-1.5 text-xs font-bold text-white/35">{i}</span>}
            <div className="relative flex items-end justify-center">
              {Object.keys(pos).filter((t) => pos[t] === i).map((t) => (
                <motion.span key={t} layoutId={`kaytava-${t}`} transition={{ duration: 0.9 }} className={`relative ${iso ? '-mx-1' : '-mx-2'}`}>
                  <Ikoni n="old-lantern" className={iso ? 'h-24 w-24' : 'h-14 w-14'} style={{ color: leirit[t].color, filter: `drop-shadow(0 0 10px ${leirit[t].color})` }} />
                  {napatut.includes(t) && (
                    <motion.span initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7, duration: 0.6 }} className="absolute -top-6 -left-2">
                      <Haamu className={iso ? 'h-20 w-20' : 'h-12 w-12'} />
                    </motion.span>
                  )}
                </motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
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
        <motion.div key={id} className="absolute top-24 w-40" animate={{ left: paikka[id] * 210 + 5 }} transition={{ duration: 0.55, ease: 'easeInOut' }} initial={false}>
          <Ikoni n={n < 2 && id === alku ? 'open-chest' : 'locked-chest'} className="h-40 w-40 text-[#e7b25a] drop-shadow-[0_10px_10px_rgba(0,0,0,.45)]" />
        </motion.div>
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
