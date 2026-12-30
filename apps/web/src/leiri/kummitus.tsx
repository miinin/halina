import { motion } from 'motion/react';
import type { Leirit } from './osat.tsx';
import { Este, Haamu, Hiipija, UlkoOvi } from './kummitusmokki.tsx';

export { Haamu };

/**
 * Kummitusmökin käytävä ruudun alalaidassa: tiimit hiipivät vasemmalta kohti ulko-ovea ja kummitus seuraa viimeistä.
 * Sama käytävä pysyy ruudussa vaiheesta toiseen, joten hahmot todella kävelevät paikasta toiseen.
 * Pystysuunnassa mitään ei leikata: kummitus saa leijua käytävän yläreunan yli.
 */
export function Kaytava({ pos, maali, leirit, seurassa = [], saikky = false, lukko, korkeus, className = '' }: { /** ruutu, jonka jälkeen tie on vielä poikki */ lukko?: number; pos: Record<string, number>; maali: number; leirit: Leirit; /** paikalleen jääneet: kummitus jää niiden seuraan */ seurassa?: string[]; /** saman askelmäärän valinneet säikähtävät */ saikky?: boolean; korkeus: string; className?: string }) {
  const n = maali + 1;
  const tiimit = Object.keys(pos);
  // lähtöruudussa tilaa jää myös takana leijuvalle kummitukselle
  const kohta = (i: number) => ((i + (i ? 0.5 : 0.72)) / n) * 100;
  const viimeinen = Math.min(...Object.values(pos));
  // kummitus on paikalleen jääneen luona tai askeleen verran viimeisen takana
  const alussa = !seurassa.length && viimeinen === 0;
  const kaikkiUlkona = !seurassa.length && viimeinen === maali;
  const haamu = kaikkiUlkona ? 50 : seurassa.length ? kohta(pos[seurassa[0]] ?? 0) - 34 / n : Math.max(24 / n, kohta(viimeinen) - 95 / n);
  return (
    <div data-testid="kaytava" className={`relative shrink-0 overflow-x-clip overflow-y-visible transition-[height] duration-500 ${className}`} style={{ height: korkeus }}>
      {/* räsymatto, jonka raidat ovat askelia */}
      <div className="absolute inset-x-0 bottom-0 h-[32%] border-y-3 border-[#c39a4c]/80 bg-linear-to-b from-[#3d1420] via-[#5d2030] to-[#34111b] shadow-[0_-10px_24px_rgb(0_0_0/.55)]">
        <div className="absolute inset-x-0 top-[9%] bottom-[9%] border-y border-dashed border-[#c39a4c]/45" />
        <div className="relative grid h-full" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {Array.from({ length: n }, (_, i) => <span key={i} className={`grid place-items-end justify-center pb-[0.35em] text-sm leading-none font-extrabold @3xl:text-lg ${i ? 'border-l-2 border-[#c39a4c]/30' : ''} ${i === maali ? 'text-[#ffe2a0]' : 'text-white/75'}`}>{i === 0 ? 'Lähtö' : i === maali ? 'Ulos' : i}</span>)}
        </div>
      </div>
      <div className="absolute bottom-[31%] h-[82%] -translate-x-1/2" style={{ left: `${kohta(maali)}%` }}><UlkoOvi auki={lukko === undefined} /></div>
      {lukko !== undefined && <div className="absolute bottom-[24%] h-[60%] -translate-x-1/2" style={{ left: `${((lukko + 1) / n) * 100}%` }}><Este /></div>}
      {/* häntä ei leikkaudu reunaan: keskikohta on vähintään puolen kuvan päässä siitä. Lähdössä kummitus leijuu päiden yllä. */}
      <div className="absolute h-[76%] -translate-x-1/2 transition-[left,bottom] delay-150 duration-800 ease-in-out" style={{ left: `max(calc(${korkeus} * 0.4), ${haamu}%)`, bottom: alussa ? '70%' : '34%' }}><Haamu nappaa={seurassa.length > 0} className="aspect-square h-full" /></div>
      {tiimit.map((t) => {
        // samalla laatalla olevat asettuvat vierekkäin
        const samat = tiimit.filter((x) => pos[x] === pos[t]);
        // ulos päässeet jonottavat oven vasemmalla puolella, jotta ovi näkyy
        const siirto = pos[t] === maali ? -(samat.length - samat.indexOf(t) - 0.25) * (30 / n) : samat.length > 1 ? (samat.indexOf(t) - (samat.length - 1) / 2) * Math.min(38 / n, 78 / n / samat.length) : 0;
        return (
          <motion.div key={t} initial={false} animate={{ left: `${kohta(pos[t]) + siirto}%` }} transition={{ duration: 0.9, ease: 'easeInOut' }} className="absolute bottom-[21%] h-[78%] -translate-x-1/2">
            <motion.div key={pos[t]} initial={{ y: 0 }} animate={{ y: [0, -8, 0, -8, 0] }} transition={{ duration: 0.9 }} className="h-full"><Hiipija color={leirit[t]?.color ?? '#ffb931'} pelkaa={saikky && seurassa.includes(t)} /></motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
