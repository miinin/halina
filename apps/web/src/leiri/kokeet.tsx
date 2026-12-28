import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ARKKUJA, KAAPIT, KAAPPEJA, KAATO, luettele, MUKEJA, NOPPA_RAJA, noppasumma, PIILOT, POLKU, type Juoksuaihe, type Koe, type KoeLaji } from '@halina/engine';
import { Haamu } from './kummitus.tsx';
import { Kuva, LEPAKKO, omaKuva, PIILOKUVAT } from './kuvat.tsx';
import { Ikoni, Noppa, Muki } from './osat.tsx';
import { jaNimet, Ohje, Otsikko, Pilleri, Rasti, Vastaus, type C, type V } from './palikat.tsx';

/** Kummitusmökin kokeet ja loppujuoksu isolla näytöllä. Esitys alkaa hetken päästä, jotta kaikki ehtivät katsoa ruutua. */

const KIRJAIMET = 'ABCDEFGHI';
const ALKU = 2600;
const ARKKU = [1700, 700] as const;
const ARKKU_VAIHTO = 780;
const IKKUNA = [900, 350] as const;
const LENTO = 1600;
const VIESTI = 7500;
const SILMAT = 4500;

/** Esityksen kesto (ms). Puhelin ottaa vastauksen vasta sen jälkeen. */
export function kokeenKesto(v: V): number {
  switch (v.laji as KoeLaji) {
    case 'arkku': return ALKU + ARKKU[0] + ARKKU[1] + (v.vaihdot?.length ?? 0) * ARKKU_VAIHTO;
    case 'polku': return ALKU + (v.jono?.length ?? 0) * (IKKUNA[0] + IKKUNA[1]);
    case 'lepakot': return ALKU + (v.tapahtumat?.length ?? 0) * LENTO;
    case 'viesti': return ALKU + VIESTI;
    case 'silmat': return ALKU + SILMAT;
    default: return 0;
  }
}

/** Ajastaa esityksen askeleet. */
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
const PIENI = 'h-16 w-16 opacity-90';
/** Arkku seisoo aina samalla lattialla: auki oleva kansi nousee ylöspäin. */
const Arkku = ({ auki }: { auki: boolean }) => (
  <div className="flex h-40 w-40 items-end justify-center">
    <Kuva n={auki ? 'arkku-auki' : 'arkku'} ikoni={auki ? 'open-chest' : 'locked-chest'} className={`${auki ? 'w-[9.3rem]' : 'w-40'} drop-shadow-[0_10px_10px_rgba(0,0,0,.45)]`} ikoniin="h-40 w-40 text-[#e7b25a] drop-shadow-[0_10px_10px_rgba(0,0,0,.45)]" />
  </div>
);

/** Iso ja pieni kummitus menevät arkkuihin, ja arkut vaihtavat paikkoja. Kirjaimet ilmestyvät vasta, kun liike on ohi. */
function Arkkukoe({ alku, vaihdot, pieni }: { alku: [number, number]; vaihdot: [number, number][]; pieni: boolean }) {
  // 0 = odotus, 1 = kummitukset laskeutuvat arkkuihin, 2 = kannet kiinni, sitten vaihdot
  const n = useAskel([ALKU, ...ARKKU, ...vaihdot.map(() => ARKKU_VAIHTO)]);
  const paikka = Array.from({ length: ARKKUJA }, (_, i) => i);
  for (const [a, b] of vaihdot.slice(0, Math.max(0, n - 3))) {
    const x = paikka.indexOf(a);
    const y = paikka.indexOf(b);
    [paikka[x], paikka[y]] = [b, a];
  }
  const kohta = (i: number) => i * 196 + 5;
  const haamut = pieni ? alku : alku.slice(0, 1);
  return (
    <div className="relative h-80 w-[62rem]">
      {paikka.map((_, id) => (
        // arkkujen liike on koko tehtävä: se näkyy, vaikka animaatiot olisivat pois
        <div key={id} className="aina absolute top-24 w-40" style={{ left: kohta(paikka[id]), transition: 'left 0.5s ease-in-out' }}>
          <Arkku auki={n < 2 && haamut.includes(id)} />
        </div>
      ))}
      {n < 2 && haamut.map((id, i) => (
        <motion.div key={id} className="absolute grid w-40 place-items-center" style={{ left: kohta(id) }} initial={{ top: i ? 0 : -40 }} animate={{ top: n === 0 ? (i ? 0 : -40) : 110, opacity: n === 0 ? 1 : [1, 1, 0], scale: n === 0 ? 1 : 0.5 }} transition={{ duration: 1.5 }}>
          <Haamu className={i ? PIENI : 'h-36 w-36'} />
        </motion.div>
      ))}
      {n >= 3 + vaihdot.length && paikka.map((i) => <div key={i} className="absolute top-64 w-40" style={{ left: kohta(i) }}><Kirjain>{KIRJAIMET[i]}</Kirjain></div>)}
    </div>
  );
}

/** Mökin seinä, jossa on yhdeksän ikkunaa. */
function Seina({ nakyvissa, jarjestys }: { nakyvissa?: number; jarjestys?: number[] }) {
  return (
    <div className="grid grid-cols-3 gap-x-14 gap-y-3 rounded-3xl px-14 py-4" style={{ background: 'repeating-linear-gradient(0deg,#1b2a34 0 44px,#15222b 44px 48px)' }}>
      {Array.from({ length: 9 }, (_, i) => {
        const monesko = jarjestys?.indexOf(i) ?? -1;
        return (
          <div key={i} className="relative grid h-[calc(var(--tvh,1vh)*10.5)] w-36 place-items-center overflow-hidden rounded-xl border-[7px] border-[#7b5638]" style={{ background: nakyvissa === i || monesko >= 0 ? 'radial-gradient(circle at 50% 70%,#ffe3a1,#c58a3c)' : 'linear-gradient(180deg,#081118,#142531)' }}>
            {nakyvissa === i && <motion.div className="aina h-4/5" initial={{ y: 40 }} animate={{ y: 0 }} transition={{ duration: 0.2 }}><Ikoni n="ghost" className="h-full w-auto text-white drop-shadow-[0_0_14px_rgba(64,106,136,.9)]" /></motion.div>}
            {monesko >= 0 && <span className="font-display text-5xl font-extrabold text-muste">{monesko + 1}</span>}
          </div>
        );
      })}
    </div>
  );
}
function Polkukoe({ jono }: { jono: number[] }) {
  const n = useAskel([ALKU, ...jono.flatMap(() => [...IKKUNA])]);
  return <Seina nakyvissa={n > 0 && n % 2 === 1 ? jono[(n - 1) / 2] : undefined} />;
}

/** Lepakoita lentää mökkiin vasemmalta ja ulos oikealle, ja välillä lattialla juoksee hiiri. */
function Lepakkokoe({ tapahtumat }: { tapahtumat: number[] }) {
  const n = useAskel([ALKU, ...tapahtumat.map(() => LENTO)]);
  const nyt = n > 0 ? tapahtumat[n - 1] : undefined;
  const kesto = LENTO / 1000 - 0.15;
  return (
    <div className="relative h-[calc(var(--tvh,1vh)*42)] w-[76rem] max-w-full overflow-hidden rounded-3xl bg-[linear-gradient(180deg,#0b1a26,#1c3342)]">
      <Ikoni n="moon" className="absolute top-5 right-10 h-16 w-16 text-[#ffe9b0]" />
      <div className="absolute inset-x-0 bottom-0 h-[16%] bg-[#22333a]" />
      <Kuva n="mokki" ikoni="wood-cabin" className="absolute bottom-[6%] left-1/2 h-[82%] w-auto -translate-x-1/2 brightness-125" ikoniin="absolute bottom-[10%] left-1/2 h-[72%] w-auto -translate-x-1/2 text-[#c98d55]" />
      {nyt !== undefined && nyt !== 0 && Array.from({ length: Math.abs(nyt) }, (_, i) => (
        <motion.div key={`${n}-${i}`} className="aina absolute" style={{ top: `${14 + ((i * 37) % 48)}%` }} initial={{ left: nyt > 0 ? `${-8 - i * 3}%` : '47%', opacity: 1, scale: nyt > 0 ? 1 : 0.5 }} animate={{ left: nyt > 0 ? '47%' : `${100 + i * 3}%`, opacity: nyt > 0 ? [1, 1, 0] : 1, scale: nyt > 0 ? 0.5 : 1 }} transition={{ duration: kesto - i * 0.06, delay: i * 0.06, ease: 'linear', opacity: { duration: kesto, times: [0, 0.92, 1] } }}>
          <Kuva n="lepakko" ikoni="bat" className={`w-36 ${LEPAKKO}`} ikoniin="h-20 w-20 text-[#e8dcf5]" />
        </motion.div>
      ))}
      {nyt === 0 && <motion.div key={n} className="aina absolute bottom-[2%]" initial={{ left: '100%' }} animate={{ left: '-10%' }} transition={{ duration: kesto, ease: 'linear' }}><Kuva n="hiiri" ikoni="mouse" className="w-36 -scale-x-100" ikoniin="h-20 w-20 text-[#f2d3a7]" /></motion.div>}
    </div>
  );
}

function Mukit({ suolatut, nimet, suolaajat }: { suolatut?: number[]; nimet?: (i: number) => string[]; suolaajat?: (i: number) => string[] }) {
  return (
    <div className="grid grid-cols-6 gap-4">
      {Array.from({ length: MUKEJA }, (_, i) => {
        const suolainen = suolatut?.includes(i);
        return (
          <div key={i} className="flex w-44 flex-col items-center gap-1 text-center">
            <div className={`relative grid h-40 w-40 place-items-center rounded-3xl ${suolatut ? (suolainen ? 'bg-accent2/80' : 'bg-good/85') : 'bg-black/30'}`}>
              <Kuva n="muki" ikoni="coffee-mug" className="h-36" ikoniin={`h-28 w-28 ${suolatut ? 'text-muste' : 'text-[#f0d2ab]'}`} />
              {suolainen && <motion.span initial={{ rotate: 0, y: -20, opacity: 0 }} animate={{ rotate: 150, y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.5 }} className="absolute -top-6 -right-4"><Ikoni n="salt-shaker" className="h-16 w-16 text-white" /></motion.span>}
            </div>
            <Kirjain>{KIRJAIMET[i]}</Kirjain>
            {nimet && <div className="min-h-8 text-xl leading-tight font-extrabold">{nimet(i).join(', ')}</div>}
            {suolainen && suolaajat && <div className="text-base leading-tight font-semibold text-white/80">Suolasi: {suolaajat(i).join(', ') || 'kummitus'}</div>}
          </div>
        );
      })}
    </div>
  );
}

function Kaapit({ aaveet }: { aaveet?: number[] }) {
  return (
    <div className="grid grid-cols-9 gap-3">
      {Array.from({ length: KAAPPEJA }, (_, i) => (
        <div key={i} className="flex flex-col items-center gap-1">
          {omaKuva('kaappi') ? (
            <div className="relative flex h-52 w-32 justify-end">
              <Kuva n={aaveet?.includes(i) ? 'kaappi-auki' : 'kaappi'} ikoni="" className="h-full max-w-none" />
              {aaveet?.includes(i) && <motion.div initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }} className="absolute top-14 right-0"><Haamu className="h-24 w-24" /></motion.div>}
            </div>
          ) : (
            <div className="grid h-40 w-28 place-items-center rounded-lg border-4 border-[#5c3c26] bg-[#8f6240]">{aaveet?.includes(i) ? <Haamu className="h-20 w-20" /> : <span className="ml-auto h-4 w-4 rounded-full bg-[#ffd98a]" />}</div>
          )}
          <Kirjain>{i + 1}</Kirjain>
        </div>
      ))}
    </div>
  );
}

const Laatat = ({ kirjaimet }: { kirjaimet: string }) => (
  <div className="flex flex-wrap justify-center gap-3">
    {[...kirjaimet].map((x, i) => <motion.span key={i} initial={{ y: -40, rotate: (i % 2 ? 1 : -1) * 20, opacity: 0 }} animate={{ y: 0, rotate: ((i * 7) % 9) - 4, opacity: 1 }} transition={{ delay: i * 0.05 }} className="grid h-28 w-24 place-items-center rounded-xl bg-paperi font-display text-7xl font-extrabold text-muste shadow-xl">{x}</motion.span>)}
  </div>
);

function Viestikoe({ viesti }: { viesti: string }) {
  const n = useAskel([ALKU, VIESTI]);
  return (
    <div className="grid min-h-60 w-[70rem] max-w-full place-items-center rounded-3xl bg-paperi px-12 py-8 text-muste shadow-2xl">
      {n === 0 && <span className="text-4xl font-bold opacity-60">Viesti tulee kohta näkyviin…</span>}
      {n === 1 && <span className="text-center text-6xl leading-tight font-extrabold text-balance">{viesti}</span>}
      {n === 2 && <span className="flex items-center gap-6 text-4xl font-bold"><Ikoni n="ghost" className="h-20 w-20" />Viesti katosi. Kirjoittakaa se puhelimeen.</span>}
    </div>
  );
}

/** Pimeä huone, jossa silmäparit vilahtavat näkyviin. */
function Silmat({ kohdat, esitys = true }: { kohdat: [number, number][]; esitys?: boolean }) {
  const n = useAskel(esitys ? [ALKU, SILMAT] : []);
  return (
    <div className={`relative w-[70rem] max-w-full overflow-hidden rounded-3xl bg-[#04090d] ${esitys ? 'h-[calc(var(--tvh,1vh)*44)]' : 'h-[calc(var(--tvh,1vh)*32)]'}`}>
      {(n === 1 || !esitys) && kohdat.map(([x, y], i) => (
        <svg key={i} viewBox="0 0 40 18" className="absolute w-[4.6%]" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden>
          <g fill={['#ffe38a', '#fff6e0', '#a8e0c8'][i % 3]}><ellipse cx="10" cy="9" rx="8" ry="7" /><ellipse cx="30" cy="9" rx="8" ry="7" /></g>
          <g fill="#04090d"><circle cx={8 + (i % 3) * 2} cy="9" r="3.4" /><circle cx={28 + (i % 3) * 2} cy="9" r="3.4" /></g>
        </svg>
      ))}
      {esitys && n !== 1 && <span className="absolute inset-0 grid place-items-center text-3xl font-bold text-white/60">{n ? 'Pimeni taas. Montako olentoa siellä oli?' : 'Sytytetään lamppu hetkeksi…'}</span>}
    </div>
  );
}

function Piilot({ etsityt, nimet }: { etsityt?: number[]; nimet?: (i: number) => string[] }) {
  return (
    <div className="grid grid-cols-5 gap-3">
      {PIILOT.map((x, i) => {
        const loytyi = etsityt?.includes(i);
        const taalla = nimet?.(i) ?? [];
        return (
          <div key={x.n} className={`relative flex min-h-[calc(var(--tvh,1vh)*17)] w-52 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-center ${!etsityt ? 'kortti' : loytyi ? 'bg-accent2/85 text-muste' : taalla.length ? 'bg-good text-muste' : 'bg-black/40'}`}>
            <Kuva n={PIILOKUVAT[i]} ikoni={x.e} className="h-24 max-w-40" ikoniin="h-16 w-16" />
            <span className="text-lg leading-tight font-bold">{x.n}</span>
            {taalla.length > 0 && <span className="text-xl leading-tight font-extrabold">{taalla.join(', ')}</span>}
            {loytyi && <Ikoni n="flashlight" className="absolute top-2 right-2 h-9 w-9" />}
          </div>
        );
      })}
    </div>
  );
}

const Vene = ({ i, uponnut, nimet = [] }: { i: number; uponnut?: boolean; nimet?: string[] }) => (
  <div className="flex w-[26rem] flex-col items-center gap-2 text-center">
    <motion.div animate={uponnut ? { y: 46, rotate: 14, opacity: 0.55 } : { y: [0, -6, 0] }} transition={uponnut ? { duration: 1.2, delay: 0.3 } : { duration: 2.4, repeat: Infinity }}><Kuva n={i ? 'vene-sininen' : 'vene-keltainen'} ikoni="canoe" className="w-[26rem]" ikoniin={`h-44 w-44 ${i ? 'text-[#58cbe0]' : 'text-[#ffb931]'}`} /></motion.div>
    <div className="h-2.5 w-full rounded-full bg-[#3f7f9b]" />
    <div className="font-display text-3xl font-extrabold">{i ? 'Sininen vene' : 'Keltainen vene'}</div>
    {nimet.length > 0 && <div className="text-2xl font-bold">{luettele(nimet)}</div>}
    {uponnut && <div className="text-xl font-extrabold text-accent2">Upposi!</div>}
  </div>
);

const Ruudut = ({ ruudut, oikeat }: { ruudut: { e: string; n: string; luku: number }[]; oikeat?: number[] }) => (
  <div className="grid shrink-0 grid-cols-3 gap-2.5">
    {ruudut.map((r, i) => <div key={r.n} className={`relative grid h-[calc(var(--tvh,1vh)*14)] w-44 place-items-center rounded-2xl ${!oikeat ? 'kortti' : oikeat.includes(i) ? 'bg-good text-muste outline-4 outline-white' : 'bg-black/40 text-white/50'}`}><Ikoni n={r.e} className="h-16 w-16" /><span className="absolute top-1 left-3 font-display text-3xl font-extrabold">{r.luku}</span></div>)}
  </div>
);
const Saannot = ({ saannot }: { saannot: string[] }) => <ol className="grid min-w-0 max-w-2xl gap-3">{saannot.map((x, i) => <li key={x} className="flex items-start gap-4 rounded-2xl bg-black/40 px-5 py-3 text-xl leading-tight font-bold @3xl:text-[1.7rem]"><span className="font-display text-accent">{i + 1}</span>{x}</li>)}</ol>;

const OTSIKKO: Record<KoeLaji, string> = {
  arkku: 'Kummitusten arkut', polku: 'Kummituksen reitti', lepakot: 'Lepakot liikkeellä', mukit: 'Suolainen kaakao', kaapit: 'Kaappien kätköt', sana: 'Sotkettu sana', viesti: 'Katoava viesti',
  piilo: 'Piilosilla', kaato: 'Muki täyteen', noppa: 'Noppapeli kummitusta vastaan', silmat: 'Silmiä pimeässä', purkki: 'Viimeinen pipari', vene: 'Kaksi venettä', saannot: 'Tarkat säännöt',
};
/** Mitä kokeessa pitää tehdä; lapsilla ja aikuisilla voi olla eri tehtävä. */
function Tehtavat({ v }: { v: V }) {
  const rivit: [string | null, string][] = {
    arkku: [['Lapset', 'Mihin arkkuun iso kummitus jää?'], ['Aikuiset', 'Mihin arkkuihin molemmat kummitukset jäävät?']],
    polku: [['Lapset', `${POLKU.kids} ensimmäistä ikkunaa järjestyksessä`], ['Aikuiset', `Kaikki ${POLKU.adults} ikkunaa järjestyksessä, yksi saa mennä väärin`]],
    lepakot: [['Lapset', 'Montako hiirtä juoksee ohi?'], ['Aikuiset', 'Montako lepakkoa jää mökkiin?']],
    mukit: [[null, 'Valitkaa puhelimesta muki, josta juotte. Osassa on suolaa!']],
    kaapit: [[null, `Avatkaa ainakin ${KAAPIT.pakko} kaappia. Kahdessa piilee kummitus. Kolmannesta kaapista saa yhden askeleen ja neljännestä vielä toisen, jos uskallatte jatkaa.`]],
    piilo: [[null, 'Valitkaa puhelimesta piilopaikka. Turvassa olevat tiimit etsivät samaan aikaan, ja kummitus auttaa.']],
    kaato: [['Lapset', `Vähintään ${KAATO.kids} %, mutta ei yli`], ['Aikuiset', `Vähintään ${KAATO.adults} %, mutta ei yli`]],
    noppa: [[null, `Kummitus sai ${v.tavoite}. Heittäkää vähintään saman verran, mutta enintään ${NOPPA_RAJA}. Tasan ${NOPPA_RAJA} antaa askeleen.`]],
    silmat: [[null, 'Montako olentoa pimeässä on? Aikuisilla riittää lähelle osuva arvio.']],
    purkki: [[null, 'Otatteko vai jätättekö? Tiimin enemmistö päättää.']],
    vene: [[null, 'Valitkaa vene puhumatta! Samassa veneessä kaikki pääsevät pakoon, muuten täydempi uppoaa.']],
    saannot: [[null, 'Valitkaa puhelimesta kaikki sallitut ruudut.']],
    sana: [[null, `Vihje: ${v.vihje}`]],
    viesti: [[null, 'Kirjoittakaa viesti muistista. Pienet kirjoitusvirheet eivät haittaa.']],
  }[v.laji as KoeLaji] as [string | null, string][];
  const nakyvat = rivit.filter(([k]) => !k || (k === 'Lapset' ? v.lapsia : v.aikuisia));
  return (
    <div className="flex flex-wrap justify-center gap-x-10 gap-y-2">
      {nakyvat.map(([kuka, x]) => <Ohje key={x}>{kuka && nakyvat.length > 1 && <b className={kuka === 'Lapset' ? 'text-accent' : 'text-[#58cbe0]'}>{kuka}: </b>}{x}</Ohje>)}
    </div>
  );
}

export function KoeStage({ v, leirit }: C) {
  return (
    <>
      <Pilleri>Kokeessa: {jaNimet(v.kokeessa, leirit)}</Pilleri>
      <Otsikko>{OTSIKKO[v.laji as KoeLaji]}</Otsikko>
      <Tehtavat v={v} />
      {v.laji === 'arkku' && <Arkkukoe alku={v.alku} vaihdot={v.vaihdot} pieni={v.aikuisia} />}
      {v.laji === 'polku' && <Polkukoe jono={v.jono} />}
      {v.laji === 'lepakot' && <Lepakkokoe tapahtumat={v.tapahtumat} />}
      {v.laji === 'mukit' && <Mukit />}
      {v.laji === 'kaapit' && <Kaapit />}
      {v.laji === 'sana' && <Laatat kirjaimet={v.kirjaimet} />}
      {v.laji === 'viesti' && <Viestikoe viesti={v.viesti} />}
      {v.laji === 'piilo' && <Piilot />}
      {v.laji === 'kaato' && <Muki maara={45} vaahto={false} className="h-[calc(var(--tvh,1vh)*42)]" />}
      {v.laji === 'noppa' && <div className="flex items-center gap-10"><Ikoni n="ghost" className="h-40 w-40" /><Noppa n={6} className="h-28 w-28 -rotate-12" /><Noppa n={(v.tavoite % 6) + 1} className="h-28 w-28 rotate-6" /><span className="font-display text-9xl font-extrabold text-accent">{v.tavoite}</span></div>}
      {v.laji === 'silmat' && <Silmat kohdat={v.kohdat} />}
      {v.laji === 'purkki' && (
        <div className="flex items-center gap-12">
          <Kuva n="pipari" ikoni="cookie" className="h-64 w-64 drop-shadow-[0_12px_14px_rgba(0,0,0,.5)]" ikoniin="h-56 w-56 text-[#e7b25a]" />
          <div className="grid gap-3 text-2xl font-bold @3xl:text-3xl">
            {[['Kukaan ei ota', 'kaikki pääsevät pakoon', 'text-good'], ['Osa ottaa', 'ottajat etenevät, muut jäävät kiinni', 'text-accent'], ['Kaikki ottavat', 'kaikki jäävät kiinni', 'text-accent2']].map(([a, b, vari]) => <div key={a} className="rounded-2xl bg-black/40 px-6 py-3"><span className={vari}>{a}:</span> {b}</div>)}
          </div>
        </div>
      )}
      {v.laji === 'vene' && <div className="flex gap-16"><Vene i={0} /><Vene i={1} /></div>}
      {v.laji === 'saannot' && <div className="flex items-center gap-10"><Saannot saannot={v.saannot} /><Ruudut ruudut={v.ruudut} /></div>}
    </>
  );
}

export function AnsaStage({ v, leirit }: C) {
  return (
    <>
      <Pilleri>Kokeeseen joutuu: {jaNimet(v.kokeessa, leirit)}</Pilleri>
      <Otsikko>{jaNimet(v.oikein, leirit)}, suolatkaa kaakaot!</Otsikko>
      <Ohje>Jokainen teistä kaataa salaa suolaa yhteen mukiin. Kokeeseen joutuneet eivät saa nähdä puhelimianne.</Ohje>
      <Mukit />
    </>
  );
}

const askelia = (n: number) => (n === 1 ? 'askeleen' : `${n} askelta`);

export function KoeTulos({ v, g, leirit }: C) {
  const k = v.koe as Koe;
  const vastaukset = (v.vastaukset ?? {}) as Record<string, unknown>;
  const nimi = (u: string) => g.players[u]?.name ?? '';
  const kokeessa = v.kokeessa as string[];
  return (
    <>
      {k.laji === 'arkku' && (
        <div className="flex gap-8 pt-16">
          {Array.from({ length: ARKKUJA }, (_, i) => {
            const kuka = k.loppu.indexOf(i);
            return (
              <div key={i} className="relative text-center">
                {kuka >= 0 && <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: kuka ? -45 : -75, opacity: 1 }} transition={{ duration: 0.8 }} className="absolute inset-x-0 top-0 z-10 grid place-items-center"><Haamu className={kuka ? PIENI : 'h-28 w-28'} /></motion.div>}
                <Arkku auki={kuka >= 0} />
                <Kirjain>{KIRJAIMET[i]}</Kirjain>
              </div>
            );
          })}
        </div>
      )}
      {k.laji === 'polku' && <Seina jarjestys={k.jono} />}
      {k.laji === 'lepakot' && <div className="flex gap-10"><Vastaus lahikuva={<Kuva n="lepakko" ikoni="bat" className="w-40" ikoniin="h-24 w-24" />} otsikko="Mökkiin jäi">{k.oikea.adults} lepakkoa</Vastaus><Vastaus lahikuva={<Kuva n="hiiri" ikoni="mouse" className="w-40" ikoniin="h-24 w-24" />} otsikko="Ohi juoksi">{k.oikea.kids} hiirtä</Vastaus></div>}
      {k.laji === 'mukit' && <Mukit suolatut={k.suolatut} nimet={(i) => Object.keys(vastaukset).filter((u) => vastaukset[u] === i).map(nimi)} suolaajat={(i) => (k.suolaajat[i] ?? []).map(nimi)} />}
      {k.laji === 'kaapit' && (
        <>
          <Kaapit aaveet={k.aaveet} />
          <div className="flex flex-wrap justify-center gap-3">
            {Object.entries(vastaukset).map(([u, x]) => {
              const auki = x as number[];
              const osui = auki.some((i) => k.aaveet.includes(i));
              return <Pilleri key={u}>{nimi(u)}: {auki.map((i) => i + 1).join(', ')} <span className={osui ? 'text-accent2' : 'text-good'}>{osui ? 'kummitus!' : 'selvisi'}</span></Pilleri>;
            })}
          </div>
        </>
      )}
      {k.laji === 'piilo' && <Piilot etsityt={k.etsityt} nimet={(i) => Object.keys(vastaukset).filter((u) => vastaukset[u] === i && kokeessa.includes(g.players[u]?.team ?? '')).map(nimi)} />}
      {k.laji === 'kaato' && (
        <div className="flex flex-wrap items-end justify-center gap-8">
          {Object.entries(vastaukset).map(([u, x]) => {
            const n = x as number;
            return <div key={u} className="text-center"><Muki maara={n} vaahto={false} className="h-[calc(var(--tvh,1vh)*28)]" /><div className="text-2xl font-extrabold">{nimi(u)}</div><div className={`font-display text-4xl font-extrabold ${n > 100 ? 'text-accent2' : ''}`}>{n > 100 ? 'Yli!' : `${n} %`}</div></div>;
          })}
        </div>
      )}
      {k.laji === 'noppa' && (
        <>
          <Pilleri>Kummitus sai {k.tavoite}</Pilleri>
          <div className="grid gap-2.5">
            {Object.entries(vastaukset).map(([u, x]) => {
              const summa = noppasumma(k.nopat[u] ?? [], x as number);
              return <div key={u} className="flex items-center gap-3 text-2xl font-extrabold"><span className="w-56 text-right">{nimi(u)}</span>{k.nopat[u]?.slice(0, x as number).map((s, i) => <Noppa key={i} n={s} className="h-12 w-12" />)}<span className={`font-display text-4xl ${summa > NOPPA_RAJA || summa < k.tavoite ? 'text-accent2' : 'text-good'}`}>{summa}</span></div>;
            })}
          </div>
        </>
      )}
      {k.laji === 'silmat' && <><Silmat kohdat={k.kohdat} esitys={false} /><Vastaus tiivis>{k.kohdat.length} olentoa</Vastaus><div className="flex flex-wrap justify-center gap-3">{Object.entries(vastaukset).map(([u, x]) => <Pilleri key={u}>{nimi(u)}: {String(x)}</Pilleri>)}</div></>}
      {k.laji === 'purkki' && (
        <>
          <Otsikko>{!k.ottajat.length ? 'Kukaan ei ottanut!' : k.ottajat.length === kokeessa.length ? 'Kaikki yrittivät ottaa!' : `${jaNimet(k.ottajat, leirit)} otti piparin!`}</Otsikko>
          <div className="flex gap-10">{kokeessa.map((id) => <div key={id} className="grid place-items-center gap-2 text-2xl font-extrabold">{k.ottajat.includes(id) ? <Kuva n="pipari" ikoni="cookie" className="h-36 w-36" ikoniin="h-36 w-36 text-[#e7b25a]" /> : <Ikoni n="high-five" className="h-36 w-36 text-good" />}<span style={{ color: leirit[id].color }}>{leirit[id].name}</span></div>)}</div>
        </>
      )}
      {k.laji === 'vene' && <div className="flex gap-16 pb-6">{[0, 1].map((i) => <Vene key={i} i={i} uponnut={k.uponneet.includes(i)} nimet={Object.keys(vastaukset).filter((u) => vastaukset[u] === i).map(nimi)} />)}</div>}
      {k.laji === 'saannot' && <div className="flex items-center gap-10"><Saannot saannot={k.saannot} /><Ruudut ruudut={k.ruudut} oikeat={k.oikeat} /></div>}
      {k.laji === 'sana' && <Vastaus lisa={k.vihje}>{k.sana}</Vastaus>}
      {k.laji === 'viesti' && (
        <>
          <Vastaus tiivis>{k.viesti}</Vastaus>
          <div className="grid gap-1.5">{Object.entries(vastaukset).slice(0, 5).map(([u, x]) => <p key={u} className="varjo text-center text-lg font-semibold @3xl:text-2xl"><b className="text-accent">{nimi(u)}</b>: {String(x) || '–'}</p>)}</div>
        </>
      )}
      <div className="flex flex-col gap-1">
        {Object.entries(v.selvisi as Record<string, number>).map(([id, n]) => (
          <p key={id} className="varjo text-center text-xl font-extrabold @3xl:text-3xl"><span style={{ color: leirit[id].color }}>{leirit[id].name}</span>: {n < 0 ? 'askel taaksepäin' : n > 0 ? `selvisi ja eteni ${askelia(n)}!` : 'pääsi pakoon!'}</p>
        ))}
      </div>
    </>
  );
}

// ---------- loppujuoksu ----------

export function OviStage() {
  return (
    <>
      <Ikoni n="exit-door" className="h-28 w-28 text-[#ffd98a] @3xl:h-36 @3xl:w-36" />
      <Otsikko>Ulko-ovi aukesi, juoskaa!</Otsikko>
      <Ohje>Saatte aiheen ja kolme vaihtoehtoa. Valitkaa kaikki, jotka sopivat aiheeseen: niitä voi olla yksi, kaksi tai kolme. Jokaisesta oikeasta ratkaisusta pääsee askeleen. Kärjessä juokseva tiimi näkee vain kaksi vaihtoehtoa.</Ohje>
    </>
  );
}

function Aihepaneeli({ a, otsikko, color, tulos }: { a: Juoksuaihe; otsikko: string; color: string; tulos: boolean }) {
  return (
    <section className="lasi flex min-w-0 flex-1 flex-col gap-2 p-4" style={{ boxShadow: `inset 0 6px 0 ${color}` }}>
      <span className="pt-1 text-lg leading-none font-extrabold @3xl:text-xl" style={{ color }}>{otsikko}</span>
      <h2 className="text-xl leading-tight font-extrabold text-balance @3xl:text-3xl">{a.prompt}</h2>
      <div className="mt-auto grid gap-2">
        {a.items.map((x, i) => (
          <div key={x.n} data-testid={tulos && a.oikein[i] ? 'oikea-vastaus' : undefined} className={`flex min-h-10 items-center gap-4 rounded-xl px-4 py-1 text-lg leading-tight font-extrabold @3xl:min-h-14 @3xl:text-2xl ${!tulos ? 'bg-white/14' : a.oikein[i] ? 'bg-good text-muste outline-4 outline-white' : 'bg-white/6 text-white/50 line-through'}`}>
            {x.e && <Ikoni n={x.e} className="h-10 w-10 shrink-0" />}
            <span className="min-w-0 flex-1">{x.n}</span>
            {tulos && a.oikein[i] && <Rasti className="h-9 w-9" />}
          </div>
        ))}
      </div>
    </section>
  );
}

export function JuoksuStage({ v, g, leirit }: C) {
  const tulos = v.kind === 'l-juoksu-reveal';
  const mukana = Object.values(g.players).filter((p) => p.team);
  const lapsia = mukana.some((p) => p.lapsi ?? leirit[p.team!]?.level === 'kids');
  const aikuisia = mukana.some((p) => !(p.lapsi ?? leirit[p.team!]?.level === 'kids'));
  return (
    <>
      <Pilleri>{tulos ? 'Oikeat vastaukset' : v.karki ? `${leirit[v.karki].name} juoksee kärjessä ja näkee vain kaksi ylintä` : 'Mitkä sopivat aiheeseen?'}</Pilleri>
      <div className="flex w-full max-w-[96rem] items-stretch gap-5">
        {lapsia && <Aihepaneeli a={v.kids} otsikko="Lapset" color="#ffb931" tulos={tulos} />}
        {aikuisia && <Aihepaneeli a={v.adults} otsikko="Aikuiset" color="#58cbe0" tulos={tulos} />}
      </div>
      {tulos && (
        <div className="flex flex-wrap justify-center gap-3">
          {Object.entries(v.liikkui as Record<string, number>).map(([id, n]) => <Pilleri key={id}><span style={{ color: leirit[id].color }}>{leirit[id].name}</span> {n ? `+${n}` : 'ei liiku'}</Pilleri>)}
        </div>
      )}
    </>
  );
}
