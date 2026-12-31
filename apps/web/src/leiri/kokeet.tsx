import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ARKKUJA, juhlakysymys, KAAPPEJA, lastenJuhlakysymys, luettele, onLapsi, PIILOT, sopiiEhtoon, type Juoksuaihe, type Koe, type KoeLaji } from '@halina/engine';
import { Haamu } from './kummitus.tsx';
import { Avainkuva, Juhlija, Langat, Lukko, Varjokuva } from './leikkikuvat.tsx';
import { Kuva, LEPAKKO, omaKuva, PIILOKUVAT } from './kuvat.tsx';
import { Ikoni, Muki, type Leirit } from './osat.tsx';
import { jaNimet, Ohje, Otsikko, Pilleri, Rasti, Vastaus, type C, type V } from './palikat.tsx';

/** Kummitusmökin leikit ja loppujuoksu isolla näytöllä. Esitys alkaa hetken päästä, jotta kaikki ehtivät katsoa ruutua. */

const KIRJAIMET = 'ABCDEFGHI';
const ALKU = 2600;
const ARKKU = [1700, 700] as const;
const ARKKU_VAIHTO = 780;
const IKKUNA = [900, 350] as const;
const LENTO = 1600;
const VIESTI = 7500;
const OVI = [1200, 250] as const;
const SILMAT = 4500;

/** Esityksen kesto (ms). Puhelin ottaa vastauksen vasta sen jälkeen. */
export function kokeenKesto(v: V): number {
  switch (v.laji as KoeLaji) {
    case 'arkku': return ALKU + ARKKU[0] + ARKKU[1] + (v.vaihdot?.length ?? 0) * ARKKU_VAIHTO;
    case 'polku': return ALKU + (v.jono?.length ?? 0) * (IKKUNA[0] + IKKUNA[1]);
    case 'lepakot': return ALKU + (v.tapahtumat?.length ?? 0) * LENTO;
    case 'viesti': return ALKU + VIESTI;
    case 'kaapit': return ALKU + KAAPPEJA * (OVI[0] + OVI[1]);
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

/** Iso ja pieni kummitus menevät arkkuihin ja arkut vaihtavat paikkoja. Kirjaimet ilmestyvät vasta, kun liike on ohi. */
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

/** Lepakoita lentää mökkiin vasemmalta ja ulos oikealle ja välillä lattialla juoksee hiiri. */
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

/** Kaapinovet käyvät auki yksi kerrallaan. `auki` = auki olevat kaapit, `korostus` = haettujen tavaroiden kaapit. */
function Kaapit({ sisalto, auki, korostus }: { sisalto: string[]; auki: number[]; korostus?: number[] }) {
  return (
    <div className="grid grid-cols-9 gap-3 pl-8">
      {sisalto.map((e, i) => {
        const on = auki.includes(i);
        const vaalea = !korostus || korostus.includes(i);
        const tavara = e === 'ghost' ? <Haamu nappaa className="h-20 w-24" /> : <Ikoni n={e} className={`h-20 w-20 ${vaalea ? 'text-[#ffe9b0]' : 'text-white/45'}`} />;
        return (
          <div key={i} className="flex flex-col items-center gap-1">
            {omaKuva('kaappi') ? (
              <div className="relative flex h-[calc(var(--tvh,1vh)*29)] max-h-72 w-32 justify-end">
                <Kuva n={on ? 'kaappi-auki' : 'kaappi'} ikoni="" className="h-full max-w-none" />
                {on && <div className="absolute inset-y-0 right-0 grid w-[95%] place-items-center">{tavara}</div>}
              </div>
            ) : (
              <div className="grid h-40 w-28 place-items-center rounded-lg border-4 border-[#5c3c26] bg-[#8f6240]">{on ? <span className="grid h-full w-full place-items-center bg-[#2b1c13]">{tavara}</span> : <span className="ml-auto h-4 w-4 rounded-full bg-[#ffd98a]" />}</div>
            )}
            <div className={`varjo font-display text-4xl font-extrabold ${korostus?.includes(i) ? 'rounded-xl bg-good px-4 text-muste' : ''}`}>{i + 1}</div>
          </div>
        );
      })}
    </div>
  );
}
function Kaappikoe({ sisalto, avaukset, haettavat }: { sisalto: string[]; avaukset: number[]; haettavat: { e: string; n: string }[] | null }) {
  const n = useAskel([ALKU, ...avaukset.flatMap(() => [...OVI])]);
  return (
    <>
      {haettavat && <div className="flex flex-wrap justify-center gap-3">{haettavat.map((x) => <span key={x.e} className="flex items-center gap-3 rounded-2xl bg-black/45 px-5 py-2 text-2xl font-extrabold"><Ikoni n={x.e} className="h-11 w-11 text-[#ffe9b0]" />{x.n}</span>)}</div>}
      <Kaapit sisalto={sisalto} auki={n > 0 && n % 2 === 1 ? [avaukset[(n - 1) / 2]] : []} />
    </>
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
    <div className={`relative w-[70rem] max-w-full overflow-hidden rounded-3xl bg-[#04090d] ${esitys ? 'h-[calc(var(--tvh,1vh)*44)]' : 'h-[calc(var(--tvh,1vh)*25)]'}`}>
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

function Piilot({ loydetyt, nimet }: { loydetyt?: number[]; nimet?: (i: number) => string[] }) {
  return (
    <div className="grid grid-cols-5 gap-3">
      {PIILOT.map((x, i) => {
        const loytyi = loydetyt?.includes(i);
        const taalla = nimet?.(i) ?? [];
        return (
          <div key={x.n} className={`relative flex ${loydetyt ? 'min-h-[calc(var(--tvh,1vh)*14)]' : 'min-h-[calc(var(--tvh,1vh)*17)]'} w-52 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-1.5 text-center ${!loydetyt ? 'kortti' : loytyi ? 'bg-accent text-muste' : taalla.length ? 'bg-good text-muste' : 'bg-black/40'}`}>
            <Kuva n={PIILOKUVAT[i]} ikoni={x.e} className={loydetyt ? 'h-[calc(var(--tvh,1vh)*7.5)] max-w-40' : 'h-24 max-w-40'} ikoniin="h-16 w-16" />
            <span className="text-lg leading-tight font-bold">{x.n}</span>
            {taalla.length > 0 && <span className="text-xl leading-tight font-extrabold">{taalla.join(', ')}</span>}
            {loytyi && <span className="absolute -top-3 -right-3"><Haamu nappaa className="h-16 w-20" /></span>}
          </div>
        );
      })}
    </div>
  );
}

const Vene = ({ i, uponnut, nimet }: { i: number; uponnut?: boolean; nimet?: string[] }) => (
  <div className="flex w-[26rem] flex-col items-center gap-2 text-center">
    <motion.div animate={uponnut ? { y: 22, rotate: 12, opacity: 0.55 } : { y: 0 }} transition={{ duration: 1.2, delay: 0.3 }}><Kuva n={i ? 'vene-sininen' : 'vene-keltainen'} ikoni="canoe" className={nimet ? 'w-[21rem]' : 'w-[26rem]'} ikoniin={`h-44 w-44 ${i ? 'text-[#58cbe0]' : 'text-[#ffb931]'}`} /></motion.div>
    <div className="h-2.5 w-full rounded-full bg-[#3f7f9b]" />
    <div className="font-display text-3xl font-extrabold">{i ? 'Sininen vene' : 'Keltainen vene'}{uponnut && <span className="text-accent2"> upposi!</span>}</div>
    {!!nimet?.length && <div className="text-xl leading-tight font-bold">{luettele(nimet)}</div>}
  </div>
);

const Ruudut = ({ ruudut, oikeat }: { ruudut: { e: string; n: string; luku: number }[]; oikeat?: number[] }) => (
  <div className="grid shrink-0 grid-cols-3 gap-2.5">
    {ruudut.map((r, i) => <div key={r.n} className={`relative grid h-[calc(var(--tvh,1vh)*14)] w-44 place-items-center rounded-2xl ${!oikeat ? 'kortti' : oikeat.includes(i) ? 'bg-good text-muste outline-4 outline-white' : 'bg-black/40 text-white/50'}`}><Ikoni n={r.e} className="h-16 w-16" /><span className="absolute top-1 left-3 font-display text-3xl font-extrabold">{r.luku}</span></div>)}
  </div>
);
const Saannot = ({ saannot }: { saannot: string[] }) => <ol className="grid min-w-0 max-w-2xl gap-3">{saannot.map((x, i) => <li key={x} className="flex items-start gap-4 rounded-2xl bg-black/40 px-5 py-3 text-xl leading-tight font-bold @3xl:text-[1.7rem]"><span className="font-display text-accent">{i + 1}</span>{x}</li>)}</ol>;

/** Leikin nimi ja huone, jossa sitä leikitään */
const LEIKIT: Record<KoeLaji, [nimi: string, huone: string]> = {
  arkku: ['Kummitusten arkut', 'Vintti'], polku: ['Kummituksen reitti', 'Pihamaa'], lepakot: ['Lepakot liikkeellä', 'Pihamaa'], kaapit: ['Kaappien kätköt', 'Pukuhuone'],
  piilo: ['Piilosilla', 'Olohuone'], kaato: ['Muki täyteen', 'Keittiö'], silmat: ['Silmiä pimeässä', 'Kellari'], vene: ['Kaksi venettä', 'Laituri'],
  varjo: ['Varjokuvat', 'Lastenhuone'], juhlat: ['Kummitusten juhlat', 'Juhlasali'], avain: ['Oikea avain', 'Eteinen'], langat: ['Sotkuiset langat', 'Ompeluhuone'],
  sana: ['Sotkettu sana', 'Kirjasto'], viesti: ['Katoava viesti', 'Kirjasto'], saannot: ['Tarkat säännöt', 'Työhuone'], purkki: ['Viimeinen pipari', 'Keittiö'],
};

/** Mitä leikissä pitää tehdä; lapsilla ja aikuisilla voi olla eri tehtävä. */
function Tehtavat({ v }: { v: V }) {
  const rivit: [string | null, string][] = {
    arkku: [['Lapset', 'Mihin arkkuun iso kummitus jää?'], ['Aikuiset', 'Mihin arkkuihin molemmat kummitukset jäävät?']],
    polku: [['Lapset', `${v.pituus?.kids} ensimmäistä ikkunaa järjestyksessä`], ['Aikuiset', `Kaikki ${v.pituus?.adults} ikkunaa järjestyksessä, yksi saa mennä väärin`]],
    lepakot: [['Lapset', 'Montako hiirtä juoksee ohi?'], ['Aikuiset', 'Montako lepakkoa jää mökkiin?']],
    kaapit: [['Lapset', 'Missä kaapissa kummitus on?'], ['Aikuiset', 'Missä kaapeissa nämä tavarat ovat?']],
    piilo: [[null, 'Valitkaa puhelimesta piilopaikka. Jos samassa piilossa on monta, kummitus kuulee kikatuksen!']],
    kaato: [['Lapset', `Vähintään ${v.raja?.kids} %, mutta ei yli`], ['Aikuiset', `Vähintään ${v.raja?.adults} %, mutta ei yli`]],
    silmat: [[null, 'Montako olentoa pimeässä on? Aikuisilla riittää lähelle osuva arvio.']],
    vene: [[null, 'Valitkaa vene puhumatta! Samassa veneessä kaikki onnistuvat, muuten täydempi uppoaa.']],
    varjo: [['Lapset', 'Mikä puhelimen kuvista näkyy varjossa?'], ['Aikuiset', `Mitkä ${v.osat?.length} kuvaa varjossa on?`]],
    juhlat: v.ehto ? [['Lapset', lastenJuhlakysymys(v.ehto.kids)], ['Aikuiset', juhlakysymys(v.ehto.adults)]] : [],
    avain: [[null, 'Mikä puhelimen avaimista täyttää lukon kolot?']],
    langat: [['Lapset', 'Mitä ison kummituksen langan päässä on?'], ['Aikuiset', 'Mitä molempien kummitusten lankojen päissä on?']],
    purkki: [[null, 'Otatteko vai jätättekö? Tiimin enemmistö päättää.']],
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

export function KoeStage({ v }: C) {
  const [nimi, huone] = LEIKIT[v.laji as KoeLaji];
  return (
    <>
      <Pilleri>{huone}</Pilleri>
      <Otsikko>{nimi}</Otsikko>
      <Tehtavat v={v} />
      {v.laji === 'arkku' && <Arkkukoe alku={v.alku} vaihdot={v.vaihdot} pieni={v.aikuisia} />}
      {v.laji === 'polku' && <Polkukoe jono={v.jono} />}
      {v.laji === 'lepakot' && <Lepakkokoe tapahtumat={v.tapahtumat} />}
      {v.laji === 'kaapit' && <Kaappikoe sisalto={v.sisalto} avaukset={v.avaukset} haettavat={v.aikuisia ? v.haettavat : null} />}
      {v.laji === 'sana' && <Laatat kirjaimet={v.kirjaimet} />}
      {v.laji === 'viesti' && <Viestikoe viesti={v.viesti} />}
      {v.laji === 'piilo' && <Piilot />}
      {v.laji === 'kaato' && <Muki maara={45} vaahto={false} className="h-[calc(var(--tvh,1vh)*42)]" />}
      {v.laji === 'silmat' && <Silmat kohdat={v.kohdat} />}
      {v.laji === 'varjo' && <Varjokuva osat={v.osat} className="h-[calc(var(--tvh,1vh)*50)]" />}
      {v.laji === 'juhlat' && <Juhlat vieraat={v.vieraat} />}
      {v.laji === 'avain' && <Lukko rajaa lukko={v.lukko} className="h-[calc(var(--tvh,1vh)*46)]" />}
      {v.laji === 'langat' && <Langat v={v as never} pieni={v.aikuisia} className="h-[calc(var(--tvh,1vh)*45)] w-[76rem] max-w-full" />}
      {v.laji === 'purkki' && (
        <div className="flex items-center gap-12">
          <Kuva n="pipari" ikoni="cookie" className="h-64 w-64 drop-shadow-[0_12px_14px_rgba(0,0,0,.5)]" ikoniin="h-56 w-56 text-[#e7b25a]" />
          <div className="grid gap-3 text-2xl font-bold @3xl:text-3xl">
            {[['Kukaan ei ota', 'kaikki onnistuvat', 'text-good'], ['Osa ottaa', 'vain ottajat onnistuvat', 'text-accent'], ['Kaikki ottavat', 'kukaan ei onnistu', 'text-accent2']].map(([a, b, vari]) => <div key={a} className="rounded-2xl bg-black/40 px-6 py-3"><span className={vari}>{a}:</span> {b}</div>)}
          </div>
        </div>
      )}
      {v.laji === 'vene' && <div className="flex gap-16"><Vene i={0} /><Vene i={1} /></div>}
      {v.laji === 'saannot' && <div className="flex items-center gap-10"><Saannot saannot={v.saannot} /><Ruudut ruudut={v.ruudut} /></div>}
    </>
  );
}

/** Juhlavieraat kahdessa rivissä. Tuloksessa piste kertoo, kenet lapset ja aikuiset laskivat. */
function Juhlat({ vieraat, pisteet, matala = false }: { vieraat: string[][]; pisteet?: (asut: string[]) => string[]; matala?: boolean }) {
  return (
    <div className="grid w-full max-w-[92rem] gap-x-2 gap-y-1" style={{ gridTemplateColumns: `repeat(${Math.ceil(vieraat.length / 2)}, minmax(0, 1fr))` }}>
      {vieraat.map((asut, i) => (
        <div key={i} className="flex flex-col items-center">
          <Juhlija asut={asut ?? []} className={matala ? 'h-[calc(var(--tvh,1vh)*11)]' : 'h-[calc(var(--tvh,1vh)*21)]'} />
          {pisteet && <span className="flex h-4 gap-1.5">{pisteet(asut ?? []).map((c) => <span key={c} className="h-4 w-4 rounded-full border-2 border-white" style={{ background: c }} />)}</span>}
        </div>
      ))}
    </div>
  );
}

/** Huoneen tulos yhdellä rivillä: ketkä onnistuivat ja eteneekö joku saman tien. */
export function huonetulos(v: V, leirit: Leirit): string {
  const oikein = (v.oikein ?? []) as string[];
  if (!oikein.length) return 'Tällä kertaa ei onnistunut kukaan';
  if (v.yksin) return `${leirit[v.yksin]?.name}: ainoa onnistuja!${v.liikkui?.[v.yksin] > 1 ? ` ${v.liikkui[v.yksin]} askelta rauhassa` : v.liikkui?.[v.yksin] ? ' Yksi askel rauhassa' : ''}`;
  return oikein.length === Object.keys(v.pos).length ? 'Kaikki onnistuivat!' : `Onnistui: ${jaNimet(oikein, leirit)}`;
}
/** Tiimeittäin, ketkä onnistuivat itse ja riittikö se. */
function Tiimitulos({ v, g, leirit, arvo }: C & { /** laitteen oma vastaus nimen perään */ arvo?: (u: string) => string }) {
  const tiesivat = (v.tiesivat ?? []) as string[];
  return (
    <div className="flex max-w-[96rem] flex-wrap justify-center gap-3">
      {Object.keys(v.pos).map((id) => {
        const ok = ((v.oikein ?? []) as string[]).includes(id);
        const jasenet = Object.values(g.players).filter((p) => p.team === id);
        return (
          <div key={id} className="rounded-2xl bg-black/50 px-5 py-2 text-center" style={{ boxShadow: `inset 0 5px 0 ${leirit[id].color}` }}>
            <div className="flex items-center justify-center gap-2.5 pt-1 text-lg leading-tight font-extrabold @3xl:text-2xl"><span style={{ color: leirit[id].color }}>{leirit[id].name}</span><span className={ok ? 'text-good' : 'text-white/85'}>{ok ? 'onnistui!' : 'jäi leikkimään'}</span></div>
            {(jasenet.length > 1 || arvo) && <div className="flex flex-wrap justify-center gap-x-4 text-base font-bold @3xl:text-lg">{jasenet.map((p) => <span key={p.uid} className={`flex items-center gap-1 ${tiesivat.includes(p.uid) ? '' : 'text-white/70'}`}>{tiesivat.includes(p.uid) && <Rasti className="h-4 w-4 text-good" />}{p.name}{arvo && `: ${arvo(p.uid)}`}</span>)}</div>}
          </div>
        );
      })}
    </div>
  );
}

export function KoeTulos(c: C) {
  const { v, g, leirit } = c;
  const k = v.koe as Koe;
  const vastaukset = (v.vastaukset ?? {}) as Record<string, unknown>;
  const tiesivat = (v.tiesivat ?? []) as string[];
  const nimi = (u: string) => g.players[u]?.name ?? '';
  const paikassa = (i: number) => Object.keys(vastaukset).filter((u) => vastaukset[u] === i).map(nimi);
  const mukana = Object.values(g.players).filter((p) => p.team);
  const lapsia = mukana.some((p) => onLapsi(p, g.teams));
  const aikuisia = mukana.some((p) => !onLapsi(p, g.teams));
  return (
    <>
      <Otsikko>{huonetulos(v, leirit)}</Otsikko>
      {k.laji === 'arkku' && (
        <div className="flex gap-8 pt-12">
          {Array.from({ length: ARKKUJA }, (_, i) => {
            const kuka = (aikuisia ? k.loppu : k.loppu.slice(0, 1)).indexOf(i);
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
      {k.laji === 'lepakot' && <div className="flex gap-10">{aikuisia && <Vastaus lahikuva={<Kuva n="lepakko" ikoni="bat" className="w-40" ikoniin="h-24 w-24" />} otsikko="Mökkiin jäi">{k.oikea.adults} lepakkoa</Vastaus>}{lapsia && <Vastaus lahikuva={<Kuva n="hiiri" ikoni="mouse" className="w-40" ikoniin="h-24 w-24" />} otsikko="Ohi juoksi">{k.oikea.kids} hiirtä</Vastaus>}</div>}
      {k.laji === 'kaapit' && <Kaapit sisalto={k.sisalto} auki={k.avaukset} korostus={[...(lapsia ? [k.oikea.kids] : []), ...(aikuisia ? k.oikea.adults : [])]} />}
      {k.laji === 'piilo' && <Piilot loydetyt={k.loydetyt} nimet={paikassa} />}
      {k.laji === 'kaato' && (
        <div className="flex items-end justify-center gap-x-5">
          {Object.entries(vastaukset).map(([u, x], _, kaikki) => {
            const n = x as number;
            return <div key={u} className="text-center"><Muki maara={n} vaahto={false} className={kaikki.length > 6 ? 'h-[calc(var(--tvh,1vh)*16)]' : 'h-[calc(var(--tvh,1vh)*24)]'} /><div className="max-w-40 text-lg leading-tight font-extrabold">{nimi(u)}</div><div className={`font-display text-3xl font-extrabold ${n > 100 ? 'text-accent2' : ''}`}>{n > 100 ? 'Yli!' : `${n} %`}</div></div>;
          })}
        </div>
      )}
      {k.laji === 'silmat' && <><Silmat kohdat={k.kohdat} esitys={false} /><Vastaus tiivis>{k.kohdat.length} olentoa</Vastaus></>}
      {k.laji === 'varjo' && <Varjokuva osat={k.osat} paljasta nimet={k.vaihtoehdot.adults} className="h-[calc(var(--tvh,1vh)*40)]" />}
      {k.laji === 'juhlat' && (
        <>
          <Juhlat matala vieraat={k.vieraat} pisteet={(asut) => [...(lapsia && asut.includes(k.ehto.kids) ? ['#ffb931'] : []), ...(aikuisia && sopiiEhtoon(asut as never, k.ehto.adults) ? ['#58cbe0'] : [])]} />
          <div className="flex flex-wrap justify-center gap-4">{lapsia && <Vastaus tiivis otsikko={lastenJuhlakysymys(k.ehto.kids)}>{k.oikea.kids}</Vastaus>}{aikuisia && <Vastaus tiivis otsikko={juhlakysymys(k.ehto.adults)}>{k.oikea.adults}</Vastaus>}</div>
        </>
      )}
      {k.laji === 'avain' && (
        <div className="relative">
          <Lukko lukko={k.lukko} className="h-[calc(var(--tvh,1vh)*36)]" />
          <motion.div className="absolute inset-0" initial={{ x: '-55%', opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.9, ease: 'easeOut' }}><Avainkuva hampaat={k.vaihtoehdot.adults[k.oikea.adults]} className="h-full w-full" /></motion.div>
        </div>
      )}
      {k.laji === 'langat' && <Langat v={k} pieni={aikuisia} loppu={k.loppu} className="h-[calc(var(--tvh,1vh)*34)] w-[76rem] max-w-full" />}
      {k.laji === 'purkki' && (
        <>
          <Ohje>{!k.ottajat.length ? 'Kukaan ei ottanut piparia. Kummitus liikuttui!' : k.ottajat.length === Object.keys(v.pos).length ? 'Kaikki yrittivät ottaa saman piparin!' : 'Vain osa otti piparin.'}</Ohje>
          <div className="flex gap-10">{Object.keys(v.pos).map((id) => <div key={id} className="grid place-items-center gap-2 text-2xl font-extrabold">{k.ottajat.includes(id) ? <Kuva n="pipari" ikoni="cookie" className="h-32 w-32" ikoniin="h-32 w-32 text-[#e7b25a]" /> : <Ikoni n="high-five" className="h-32 w-32 text-good" />}<span style={{ color: leirit[id].color }}>{leirit[id].name}</span></div>)}</div>
        </>
      )}
      {k.laji === 'vene' && <div className="flex gap-16 pb-6">{[0, 1].map((i) => <Vene key={i} i={i} uponnut={k.uponneet.includes(i)} nimet={paikassa(i)} />)}</div>}
      {k.laji === 'saannot' && <div className="flex items-center gap-10"><Saannot saannot={k.saannot} /><Ruudut ruudut={k.ruudut} oikeat={k.oikeat} /></div>}
      {k.laji === 'sana' && <Vastaus lisa={k.vihje}>{k.sana}</Vastaus>}
      {k.laji === 'viesti' && (
        <>
          <Vastaus tiivis><span className="text-[.72em]">{k.viesti}</span></Vastaus>
          {/* neljä vastausta kahteen palstaan, väärin muistetut ensin: ne naurattavat eivätkä kaikki mahtuisi pitkän viestin alle */}
          <div className={`grid gap-x-10 gap-y-1.5 ${Object.keys(vastaukset).length > 2 ? 'text-base @3xl:grid-cols-2 @3xl:text-lg' : 'text-lg @3xl:text-2xl'}`}>{Object.entries(vastaukset).sort(([a], [b]) => Number(tiesivat.includes(a)) - Number(tiesivat.includes(b))).slice(0, Object.keys(v.pos).length > 4 ? 2 : 4).map(([u, x]) => <p key={u} className="varjo text-center font-semibold"><b className="text-accent">{nimi(u)}</b>: {String(x) || '–'}</p>)}</div>
        </>
      )}
      <Tiimitulos {...c} arvo={k.laji === 'silmat' ? (u) => String(vastaukset[u] ?? '–') : undefined} />
    </>
  );
}

// ---------- loppujuoksu ----------

export function OviStage() {
  return (
    <>
      <Ikoni n="exit-door" className="h-28 w-28 text-[#ffd98a] @3xl:h-36 @3xl:w-36" />
      <Otsikko>Ulko-ovi aukesi, juoskaa!</Otsikko>
      <Ohje>Saatte aiheen ja kolme vaihtoehtoa. Valitkaa ne, jotka sopivat aiheeseen: niitä voi olla yksi, kaksi tai kolme. Oikea valinta vie askeleen eteenpäin ja väärä askeleen taaksepäin. Kärjessä juokseva tiimi näkee vain kaksi vaihtoehtoa.</Ohje>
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
      <Pilleri>{tulos ? 'Oikeat vastaukset' : v.karki ? `Kärjessä ${leirit[v.karki].name}: kärki näkee vain kaksi ylintä` : 'Oikea valinta vie eteenpäin, väärä taaksepäin'}</Pilleri>
      <div className="flex w-full max-w-[96rem] items-stretch gap-5">
        {lapsia && <Aihepaneeli a={v.kids} otsikko="Lapset" color="#ffb931" tulos={tulos} />}
        {aikuisia && <Aihepaneeli a={v.adults} otsikko="Aikuiset" color="#58cbe0" tulos={tulos} />}
      </div>
      {tulos && (
        <div className="flex flex-wrap justify-center gap-3">
          {Object.entries(v.liikkui as Record<string, number>).map(([id, n]) => <Pilleri key={id}><span style={{ color: leirit[id].color }}>{leirit[id].name}</span> {n > 0 ? `+${n}` : n < 0 ? `−${-n}` : 'ei liiku'}</Pilleri>)}
        </div>
      )}
    </>
  );
}
