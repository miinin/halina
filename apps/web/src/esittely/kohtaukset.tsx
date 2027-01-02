import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { lahinPisteet, mittariPisteet, PUTKI, TUPLAPELIT, YKSIN_PARAS, type LeiriModeId, type Tehtava } from '@halina/engine';
import { Haamu, Kaytava } from '../leiri/kummitus.tsx';
import { Kasi, Sormikirjaimet, Veri } from '../leiri/verivisa.tsx';
import { Ikoni, Kartta, Nasta } from '../leiri/osat.tsx';
import { PaikkaKuva } from '../leiri/paikat.tsx';
import { Saunamittari } from '../leiri/saunamittari.tsx';
import { PariPinta } from '../leiri/koodipari.tsx';
import { Herkku, Sammakko } from '../leiri/herkut.tsx';
import { OMA_VARI, Koodikuva, KORTTIPOHJA, KorttiPinta, KuvaPinta } from '../leiri/koodinimet.tsx';
import { ROOLIT, type Rooli } from '../leiri/uudet.ts';
import { Kuva, omaKuva } from '../leiri/kuvat.tsx';
import { HUKKAROOLIT } from '../leiri/hukkasana.tsx';
import { Kortti } from '../leiri/vaisto.tsx';
import { MaaKuva, RadioKuva, TehtavaLappu, TikkiKortti, VihjeLappu } from '../leiri/tikkipelit.tsx';
import { Esiin, Hahmo, Huone, Kirjoitus, Kupla, Laatta, Lahikuva, Lista, Nuolioikealle, Pelaaja, Puhelin, Raketit, Rivi, Ruutu, Sormi, Tulos, Tv, TvTeksti, VAKI, Vertaa, type HahmoId, type PelaajaTiedot } from './osat.tsx';

/** Kohtauksen aihe. Samat aiheet samassa järjestyksessä jokaisessa pelissä, jotta esittelyä on helppo seurata. */
export type Aihe = 'Idea' | 'Kuka näkee mitä' | 'Mitä tehdään' | 'Vältä tätä' | 'Pisteet';
export interface Kohtaus {
  aihe: Aihe;
  /** näkyy ruudun alareunassa ja luetaan ääneen */
  teksti: string;
  /** k = kohtauksesta kulunut osuus 0–1: kuvat vaihtuvat tekstin tahdissa */
  kuva: (k: number) => ReactNode;
}
const I: Aihe = 'Idea';
const N: Aihe = 'Kuka näkee mitä';
const T: Aihe = 'Mitä tehdään';
const V: Aihe = 'Vältä tätä';
const P: Aihe = 'Pisteet';
const s = (aihe: Aihe, teksti: string, kuva: Kohtaus['kuva']): Kohtaus => ({ aihe, teksti, kuva });

/** Hups, sammakko!: yhdeksän herkun pöytä. Taiottu herkku on keltainen. */
const Herkkupoyta = ({ taika, valittu, className = '' }: { taika?: number; valittu?: number; className?: string }) => (
  <div className={`grid grid-cols-3 gap-[.4em] rounded-[1.2em] bg-[#c8483a] p-[.5em] ${className}`}>
    {['mansikka', 'donitsi', 'jaatelo', 'omena', 'kuppikakku', 'banaani', 'tikkari', 'juusto', 'porkkana'].map((n, i) => <span key={n} className={`block rounded-full p-[8%] ${i === taika ? 'bg-accent' : i === valittu ? 'bg-ok' : 'bg-paperi'}`}><Herkku n={n} /></span>)}
  </div>
);

/** Portaaton siirtymä arvosta toiseen, kun k kulkee välin a–b. */
const liuku = (k: number, a: number, b: number, alku: number, loppu: number) => alku + (loppu - alku) * Math.min(1, Math.max(0, (k - a) / (b - a)));
const VARI = { punainen: '#ff6259', sininen: '#6f9bff', keltainen: '#ffd23f' };
const TIIMIT = { a: { color: VARI.punainen }, b: { color: VARI.sininen }, c: { color: VARI.keltainen } } as never;
const tyhja = <Ruutu kuva="tv">Katso televisiota</Ruutu>;
const Kysely = ({ kysymys, valittu, rivit = ['Aino', 'Mikko', 'Ritva'] }: { kysymys?: string; valittu?: number; rivit?: ReactNode[] }) => <Lista kysymys={kysymys} rivit={rivit} valittu={valittu} />;
/** Sama pistemäärä kaikille yhteispeleissä. */
const Yhdessa = ({ kuva, oma, teksti, n }: { kuva?: string; oma?: ReactNode; teksti: string; n: string }) => (
  <div className="relative h-full">
    <Raketit />
    <div className="relative h-full"><Rivi vali="gap-12">
    <Hahmo h="aino" ilme="ilo" className="h-44" /><Hahmo h="mikko" ilme="ilo" className="h-56" />
    <Esiin><Laatta kuva={kuva} className="w-80">{oma}<span>{teksti}</span><span className="font-display text-6xl">{n}</span></Laatta></Esiin>
    <Hahmo h="ritva" ilme="ilo" className="h-56" /><Hahmo h="onni" ilme="ilo" className="h-44" />
    </Rivi></div>
  </div>
);

// ---------- yksittäisten pelien kuvat ----------

/** Tikkipelit: pöytään lyödyt kortit nimineen. Voittaja nousee esiin. */
const Tikki = ({ peli, kortit, k, voittaja }: { peli: 'kuutamo' | 'syvyys'; kortit: [HahmoId, string][]; k: number; voittaja?: number }) => (
  <Rivi vali="gap-8">{kortit.map(([h, x], i) => <div key={h} className="flex flex-col items-center gap-3"><span className={`grid h-52 w-40 place-items-center rounded-3xl text-[7.6rem] ${voittaja === i && k > 0.72 ? 'bg-good/35 ring-4 ring-good' : ''}`}>{k > i * 0.17 && <Esiin><TikkiKortti k={x} peli={peli} /></Esiin>}</span><Hahmo h={h} ilme={voittaja === i && k > 0.72 ? 'ilo' : 'hymy'} className="h-32" /></div>)}</Rivi>
);
const tehtava = (kortti: string, tila: 'auki' | 'tehty' = 'auki'): Tehtava => ({ id: kortti, ehto: { t: 'kortit' as const, kortit: [kortti] }, tila });
const Kasikortit = ({ peli, kortit, himmeat = [] }: { peli: 'kuutamo' | 'syvyys'; kortit: string[]; himmeat?: string[] }) => <span className="grid w-max grid-cols-2 justify-items-center gap-[.08em] text-[2.5em] [&>:last-child]:col-span-2">{kortit.map((x) => <TikkiKortti key={x} k={x} peli={peli} himmea={himmeat.includes(x)} />)}</span>;

/** Kuutamokeikan ja Syvissä vesissä -pelin esittely samassa järjestyksessä kuin matka etenee. */
const tikkiEsittely = (peli: 'kuutamo' | 'syvyys', x: { idea: string; laatat: [string, string]; omaksi: string; tehtavat: [Tehtava, Tehtava]; valtti: string; hyva: string; tulos: string }): Kohtaus[] => {
  const [eka, toka] = x.tehtavat;
  const Laput = ({ nayta }: { nayta: Tehtava[] }) => <span className={`flex gap-[1em] text-[1.5em] ${peli === 'syvyys' ? 'flex-col' : ''}`}>{nayta.map((y) => <TehtavaLappu key={y.id} x={y} peli={peli} />)}</span>;
  const lappu = (y: Tehtava) => <TehtavaLappu x={y} peli={peli} className={peli === 'kuutamo' ? 'text-[1.3em]' : 'text-[.72em]'} />;
  return [
    s(I, x.idea, (k) => <Rivi vali="gap-8"><Hahmo h="aino" ilme="ilo" className="h-44" /><Hahmo h="mikko" className="h-52" /><Laatta className="w-64"><MaaKuva m="x" peli={peli} className="h-40 w-48" />{x.laatat[k < 0.5 ? 0 : 1]}</Laatta><Hahmo h="ritva" className="h-52" /><Hahmo h="onni" ilme="ilo" className="h-44" /></Rivi>),
    s(N, 'Jokainen saa kortteja, jotka vain hän näkee puhelimestaan. Tehtävät näkyvät kaikille televisiosta.', () => <Huone mode={peli} tv={<Laput nayta={[eka, toka]} />} vaki={([['aino', ['s2', 'p7', 'k5']], ['mikko', ['s8', 'v3', 'x2']], ['ritva', ['p1', 'k9', 'v6']], ['onni', ['s4', 'p8', 'v9']]] as const).map(([h, y]) => ({ h, korosta: true, puhelin: <Kasikortit peli={peli} kortit={[...y]} /> }))} />),
    s(T, 'Ensin jaetaan tehtävät. Kapteeni valitsee ensimmäisenä ja muut vuorotellen hänen jälkeensä.', (k) => <Huone mode={peli} tv={k < 0.75 ? <Laput nayta={k < 0.45 ? [eka, toka] : [toka]} /> : <TvTeksti>Kaikki on jaettu</TvTeksti>} vaki={[{ h: 'ritva', rooli: 'kapteeni', puhelin: k > 0.45 ? lappu(eka) : undefined, korosta: k <= 0.45 }, { h: 'mikko', puhelin: k > 0.75 ? lappu(toka) : undefined, korosta: k > 0.45 && k <= 0.75 }, { h: 'aino' }, { h: 'onni' }]} />),
    s(T, x.omaksi, (k) => <Rivi vali="gap-16">{([['ritva', eka], ['mikko', toka]] as const).map(([h, y], i) => <div key={h} className="flex w-96 flex-col items-center gap-5"><span className="grid h-44 place-items-end text-2xl">{k > 0.1 + i * 0.35 && <Esiin><TehtavaLappu x={y} peli={peli} className={peli === 'kuutamo' ? 'text-[1.6em]' : ''} /></Esiin>}</span><Hahmo h={h} ilme={h === 'mikko' ? 'mietti' : 'hymy'} className="h-52" /></div>)}</Rivi>),
    s(T, 'Sitten lyödään kortteja. Kapteeni aloittaa ja muut lyövät vuorollaan samaa väriä, jos sitä on.', (k) => <Tikki peli={peli} k={k} kortit={[['ritva', 'k4'], ['mikko', 'k3'], ['aino', 'k5'], ['onni', 'p8']]} />),
    s(T, 'Suurin aloitusvärin kortti voittaa kaikki pöydän kortit. Tätä kutsutaan tikiksi. Voittaja aloittaa seuraavan.', (k) => <Tikki peli={peli} k={0.72 + k} voittaja={0} kortit={[['ritva', 'k9'], ['mikko', 'k3'], ['aino', 'k5'], ['onni', 'p8']]} />),
    s(T, x.valtti, (k) => <Tikki peli={peli} k={k} voittaja={1} kortit={[['aino', 's6'], ['mikko', 'x2'], ['ritva', 's8'], ['onni', 's4']]} />),
    s(T, 'Jokaisella on yksi vihje. Anna se puhelimesta milloin vain, niin muut näkevät yhden korttisi tikin jälkeen.', (k) => <Huone mode={peli} tv={k > 0.6 ? <Esiin><VihjeLappu kortti="p8" merkki="suurin" peli={peli} className="text-[2.1em]" /></Esiin> : <><RadioKuva className="h-[6em] w-[6em]" /><TvTeksti>Vihje</TvTeksti></>} vaki={[{ h: 'onni', korosta: true, puhelin: <Kasikortit peli={peli} kortit={['s4', 'p3', 'p8']} himmeat={k > 0.3 ? ['s4', 'p3'] : []} /> }, { h: 'aino', ilme: 'mietti' }, { h: 'mikko', ilme: 'mietti' }, { h: 'ritva', ajattelee: k > 0.75 ? 'Onni voittaa punaiset!' : undefined }]} />),
    s(T, 'Vihreä nuoli kertoo, että kortti on pelaajan suurin sitä väriä. Punainen nuoli tarkoittaa pienintä ja harmaa ykkönen ainoaa.', (k) => <Rivi vali="gap-14">{([['p8', 'suurin'], ['s2', 'pienin'], ['v6', 'ainoa']] as const).map(([y, m], i) => <span key={m} className="grid h-64 w-72 place-items-center text-[2.6rem]">{k > [0, 0.45, 0.68][i] && <Esiin><VihjeLappu kortti={y} merkki={m} peli={peli} className="text-[2.6rem]" /></Esiin>}</span>)}</Rivi>),
    s(V, 'Älä kerro korteistasi muuta. Tehtävien jaosta saa kyllä puhua.', (k) => <Vertaa k={k} hyva={{ h: 'ritva', sanoo: x.hyva, miksi: 'Tehtävistä saa puhua.' }} huono={{ h: 'onni', sanoo: 'Minulla on punainen kahdeksikko!', miksi: 'Korteista puhuminen pilaa pelin.' }} />),
    s(P, 'Matka onnistuu, kun jokainen tehtävä onnistuu. Sitten tulee seuraava matka tai voitte valita minkä tahansa muun.', () => <Yhdessa oma={<MaaKuva m={peli === 'kuutamo' ? 'h' : 'x'} peli={peli} className="h-28 w-36" />} teksti={x.tulos} n="4/5" />),
  ];
};

const TAVARAT = ['guitar', 'umbrella', 'teapot', 'key', 'boots', 'top-hat'];
const Poyta = ({ ilman, korosta }: { ilman?: string; korosta?: boolean }) => (
  <div className="grid grid-cols-3 gap-[.6em]">
    {TAVARAT.map((x) => <span key={x} className={`grid h-[5.6em] w-[5.6em] place-items-center rounded-[.8em] text-muste transition-all duration-500 ${x === ilman ? (korosta ? 'border-[.2em] border-dashed border-white/70' : 'bg-paperi') : 'bg-paperi'}`}>{(x !== ilman || !korosta) && <Ikoni n={x} className="h-[4em] w-[4em]" />}</span>)}
  </div>
);

const LAUTA: [string, string, 'a' | 'b' | 'ei' | 'musta'][] = [
  ['Lumi', 'snowman', 'a'], ['Kissa', 'cat', 'b'], ['Kello', 'alarm-clock', 'ei'], ['Vene', 'sailboat', 'b'],
  ['Kirves', 'wood-axe', 'musta'], ['Hiihto', 'skier', 'a'], ['Kakku', 'cake-slice', 'b'], ['Silta', 'bridge', 'ei'],
  ['Omena', 'shiny-apple', 'b'], ['Lamppu', 'desk-lamp', 'ei'], ['Karhu', 'polar-bear', 'a'], ['Auto', 'race-car', 'a'],
];
/** Samat kortit kuin pelissä. kaikki = vihjeen antajan näkymä. */
const Lauta = ({ auki = [], kaikki = false }: { auki?: string[]; kaikki?: boolean }) => (
  <div className="grid w-full grid-cols-4 gap-[.45em]">
    {LAUTA.map(([text, pic, v]) => {
      const nakyy = kaikki || auki.includes(text);
      return (
        <motion.span key={text} animate={{ rotateY: nakyy && !kaikki ? [90, 0] : 0 }} className="relative aspect-[8/5]">
          <KorttiPinta k={{ text, pic, vari: v, auki: nakyy && !kaikki }} merkki={nakyy ? v : null} varit={{ a: VARI.punainen, b: VARI.sininen }} antaja={kaikki ? 'a' : undefined} />
        </motion.span>
      );
    })}
  </div>
);

/** Kuvaoperaatio: kuvan tunnus ja puoli (assets/koodikuvat). */
const KUVALAUTA: [string, 'a' | 'b' | 'ei' | 'musta'][] = [
  ['12', 'a'], ['1', 'b'], ['11', 'ei'], ['10', 'b'],
  ['9', 'musta'], ['14', 'a'], ['5', 'b'], ['15', 'ei'],
  ['20', 'b'], ['19', 'ei'], ['8', 'a'], ['3', 'a'],
];
const Kuvalauta = ({ auki = [], kaikki = false, leveys = '88%' }: { auki?: string[]; kaikki?: boolean; leveys?: string }) => (
  <div className="mx-auto grid grid-cols-4 gap-[.4em]" style={{ width: leveys }}>
    {KUVALAUTA.map(([kuva, v]) => {
      const nakyy = kaikki || auki.includes(kuva);
      return (
        <motion.span key={kuva} animate={{ rotateY: nakyy && !kaikki ? [90, 0] : 0 }} className="relative aspect-square">
          <KuvaPinta k={{ text: kuva, pic: 'photo-camera', kuva, vari: v, auki: nakyy && !kaikki }} merkki={nakyy ? v : null} varit={{ a: VARI.punainen, b: VARI.sininen }} antaja={kaikki ? 'a' : undefined} />
        </motion.span>
      );
    })}
  </div>
);
/** Parioperaatio: sama pöytä, kaksi karttaa. */
const PARIKARTAT: Record<'a' | 'b', { oma: string[]; musta: string }> = { a: { oma: ['Lumi', 'Hiihto', 'Karhu', 'Auto'], musta: 'Kirves' }, b: { oma: ['Kissa', 'Vene', 'Lumi', 'Silta'], musta: 'Auto' } };
const Parilauta = ({ loydetty = [], ohi = [], kartta }: { loydetty?: string[]; ohi?: string[]; kartta?: 'a' | 'b' }) => (
  <div className="grid w-full grid-cols-4 gap-[.45em]">
    {LAUTA.map(([text, pic]) => (
      <span key={text} className="relative aspect-[8/5]">
        <PariPinta k={{ text, pic, loydetty: loydetty.includes(text), ohi: { a: false, b: ohi.includes(text) } }} laji={kartta && (PARIKARTAT[kartta].oma.includes(text) ? 'oma' : PARIKARTAT[kartta].musta === text ? 'musta' : 'ei')} />
      </span>
    ))}
  </div>
);
const Parikartta = ({ kartta, nimi }: { kartta: 'a' | 'b'; nimi: string }) => <div className="flex flex-col items-center gap-3"><div className="w-[27rem] rounded-3xl border-8 bg-[#0b171f] p-3 text-[12.5px] font-extrabold" style={{ borderColor: kartta === 'a' ? VARI.punainen : VARI.sininen }}><Parilauta kartta={kartta} /></div><span className="text-2xl font-extrabold">{nimi}</span></div>;
const Kuvakortti = ({ kuva, koko = 'h-52 w-52' }: { kuva: string; koko?: string }) => <span className={`block overflow-hidden rounded-3xl shadow-xl ${koko}`} style={{ background: KORTTIPOHJA }}><Koodikuva k={{ pic: 'photo-camera', kuva }} /></span>;

/** Rikkinäisen puhelimen piirrokset: karhu pyörän selässä ja sen tulkinta. */
const Piirros = ({ osuus = 1 }: { osuus?: number }) => (
  <svg viewBox="0 12 120 98" className="h-full w-full rounded-lg bg-[#fffdf7]" fill="none" stroke="#24333f" strokeWidth="4" strokeLinecap="round" aria-hidden>
    {['M22 78a14 14 0 1 0 .1 0M94 78a14 14 0 1 0 .1 0', 'M28 80L48 58H78L92 80M48 58L60 80L78 58', 'M62 34a14 13 0 1 0 .1 0M50 26l-6-8M72 26l6-8', 'M62 60v-6M62 56L44 52M62 56l18-6'].map((d, i) => <motion.path key={d} d={d} initial={false} animate={{ pathLength: osuus > i / 4 ? 1 : 0, opacity: osuus > i / 4 ? 1 : 0 }} transition={{ duration: 0.6 }} />)}
  </svg>
);

const Sana = ({ children, vari }: { children: ReactNode; vari?: string }) => <Esiin><span className="grid min-w-48 place-items-center rounded-2xl px-6 py-4 font-display text-4xl font-extrabold text-muste shadow-xl" style={{ background: vari ?? KORTTIPOHJA }}>{children}</span></Esiin>;

const paikka = (id: string, nimi: string, pic: string) => ({ id: `paikka-${id}`, nimi, pic });
const ZOO = paikka('elaintarha', 'Eläintarha', 'elephant');
const PAIKAT = [ZOO, paikka('kirpputori', 'Kirpputori', 'price-tag'), paikka('teatteri', 'Teatteri', 'theater-curtains'), paikka('sairaala', 'Sairaala', 'hospital'), paikka('lentokentta', 'Lentokenttä', 'airplane'), paikka('uimahalli', 'Uimahalli', 'pool-dive'), paikka('sukellusvene', 'Sukellusvene', 'submarine'), paikka('paloasema', 'Paloasema', 'fire-extinguisher')];
const Zoo = () => <PaikkaKuva p={ZOO} className="w-full rounded-[.4em]" />;
const Rooliruutu = ({ r }: { r: Rooli }) => <Ruutu kuva={omaKuva(r) ? undefined : ROOLIT[r].kuva} vari="#ffd98a">{omaKuva(r) && <img src={omaKuva(r)} alt="" className="mx-auto h-[5.5em] w-auto" />}{ROOLIT[r].nimi}</Ruutu>;

/** Pommin johdot: purkajan näkymä. */
const Johdot = ({ leikattu }: { leikattu?: number }) => (
  <span className="flex w-full flex-col gap-[.5em]">
    {['#ffb931', '#ff7f95', '#58cbe0', '#ffb931'].map((c, i) => (
      <span key={i} className="relative flex h-[1.2em] items-center gap-[.3em]">
        <span className="h-[.55em] flex-1 rounded-full" style={{ background: c }} /><span className={`h-[.55em] flex-1 rounded-full transition-all duration-500 ${leikattu === i ? 'ml-[.8em] rotate-12' : '-ml-[.4em]'}`} style={{ background: c }} />
        {leikattu === i && <Sormi />}
      </span>
    ))}
  </span>
);

const MITTARI = { ala: 'Jääkylmä', yla: 'Tulikuuma' };
const KOHTA = 72;

export const ESITTELYT: Record<LeiriModeId, Kohtaus[]> = {
  mittari: [
    s(I, 'Saunamittarilla on kaksi päätä, tässä jääkylmä ja tulikuuma. Salainen kohta on jossakin niiden välissä.', (k) => <div className="mx-auto h-full w-[52rem]"><Saunamittari leve {...MITTARI} odottaa={k < 0.5} kohta={k >= 0.5 ? KOHTA : undefined} className="h-full w-full" /></div>),
    s(N, 'Vain vihjeen antaja näkee kohdan omasta puhelimestaan. Televisiossa mittari on tyhjä.', () => (
      <Rivi vali="gap-10">
        <Tv mode="mittari" className="h-[21rem] w-[28rem]"><Saunamittari leve odottaa {...MITTARI} className="h-full w-full" /></Tv>
        <div className="flex gap-6 text-[19px]"><Pelaaja h="aino" korosta puhelin={<div className="h-full w-full"><Saunamittari {...MITTARI} kohta={KOHTA} className="h-[15.4rem] w-full !p-1 [&>div]:!px-1 [&>div]:!py-0.5 [&>div]:!text-xs" /></div>} rooli="antaa vihjeen" /><Pelaaja h="mikko" puhelin={<Ruutu kuva="hourglass">Odota vihjettä</Ruutu>} /></div>
      </Rivi>
    )),
    s(T, 'Vihjeen antaja keksii juuri siihen kohtaan sopivan asian. Sen saa sanoa ääneen tai kirjoittaa.', (k) => (
      <Rivi vali="gap-14"><div className="h-full w-72"><Saunamittari {...MITTARI} kohta={KOHTA} className="h-full w-full" /></div><div className="text-[27px]"><Pelaaja h="aino" {...(k < 0.45 ? { ajattelee: 'Melko kuuma, mutta ei tulikuuma…' } : { sanoo: 'Kaakao!' })} /></div></Rivi>
    )),
    s(T, 'Muut vetävät puhelimestaan mittarin siihen kohtaan, johon vihje heidän mielestään kuuluu.', (k) => (
      <Rivi vali="gap-14">
        <div className="flex flex-col items-center gap-4"><Kupla>Kaakao!</Kupla><Hahmo h="aino" className="h-36" /></div>
        <div className="relative h-full w-80 rounded-[2.2rem] border-8 border-[#8bd36b] bg-[#0b171f] p-3"><div className="pointer-events-none h-full"><Saunamittari {...MITTARI} arvo={Math.round(liuku(k, 0.2, 0.75, 25, 66))} onMuuta={() => {}} className="h-full w-full" /></div></div>
        <div className="text-[25px]"><Pelaaja h="mikko" ajattelee={k < 0.75 ? 'Kaakao on aika kuumaa…' : 'Tähän!'} /></div>
      </Rivi>
    )),
    s(V, 'Älä sano lukua äläkä kerro kohtaa suoraan. Vihje on aina jokin asia.', (k) => <Vertaa k={k} hyva={{ h: 'aino', sanoo: 'Kaakao', miksi: 'Muut pääsevät miettimään.' }} huono={{ h: 'onni', sanoo: 'Noin seitsemänkymmentä!', miksi: 'Luku paljastaa kohdan.' }} />),
    s(P, 'Mitä lähempänä salaista kohtaa olet, sitä enemmän saat pisteitä. Vihjeen antaja saa muiden pisteiden keskiarvon.', (k) => {
      const arvaukset = [{ h: 'mikko', n: 66 }, { h: 'ritva', n: 80 }, { h: 'onni', n: 45 }] as const;
      return <Rivi><div className="h-full w-[46rem]"><Saunamittari leve {...MITTARI} kohta={KOHTA} viisarit={arvaukset.map((a) => ({ n: a.n, nimi: VAKI[a.h].nimi, color: VAKI[a.h].vari }))} className="h-full w-full" /></div><div className="flex flex-col gap-4">{k > 0.4 && arvaukset.map((a, i) => <Esiin key={a.h} viive={i * 0.25}><span className="flex items-center gap-4 rounded-2xl px-6 py-3 text-3xl font-extrabold text-muste" style={{ background: VAKI[a.h].vari }}>{VAKI[a.h].nimi}<span className="ml-auto font-display">+{mittariPisteet(a.n - KOHTA)}</span></span></Esiin>)}</div></Rivi>;
    }),
  ],

  eniten: [
    s(I, 'Televisio esittää väitteen. Äänestäkää, kuka meistä sopii siihen parhaiten.', () => <Huone mode="eniten" tv={<TvTeksti kuva="laurels">Kuka meistä nukahtaisi ensin?</TvTeksti>} vaki={[{ h: 'aino', ajattelee: 'Mikko?' }, { h: 'mikko', ilme: 'juoni' }, { h: 'ritva', ajattelee: 'Mikko…' }, { h: 'onni', ajattelee: 'Ritva!' }]} />),
    s(N, 'Kaikki näkevät saman väitteen. Äänet annetaan salaa omasta puhelimesta.', () => <Huone mode="eniten" tv={<TvTeksti>Kuka meistä nukahtaisi ensin?</TvTeksti>} vaki={(['aino', 'mikko', 'ritva', 'onni'] as const).map((h) => ({ h, puhelin: <Kysely /> }))} />),
    s(T, 'Mieti, ketä muutkin äänestävät. Pisteet tulevat siitä, että olet samaa mieltä kuin useimmat.', (k) => <Lahikuva h="aino" puhelin={<Kysely kysymys="Kuka nukahtaisi?" valittu={k > 0.6 ? 1 : undefined} />}><Pelaaja h="aino" ajattelee={k < 0.5 ? 'Minusta Ritva… mutta muut sanovat varmaan Mikko.' : 'Siis Mikko!'} /></Lahikuva>),
    s(V, 'Älä kerro ääntäsi ennen kuin tulos näkyy televisiossa.', (k) => <Vertaa k={k} hyva={{ h: 'aino', sanoo: 'Valitsin jo!', miksi: 'Jännitys säilyy loppuun asti.' }} huono={{ h: 'onni', sanoo: 'Äänestäkää kaikki Mikkoa!', miksi: 'Silloin peli on liian helppo.' }} />),
    s(P, 'Useimpien kanssa samaa mieltä olleet saavat 100 pistettä. Itseäänkin saa äänestää.', (k) => <Huone mode="eniten" tv={<><TvTeksti pieni>Eniten ääniä sai</TvTeksti><TvTeksti kuva="crown">Mikko</TvTeksti></>} vaki={([['aino', 1, 100], ['mikko', 1, 100], ['ritva', 1, 100], ['onni', 2, 0]] as const).map(([h, v, p]) => ({ h, puhelin: <Kysely valittu={v} />, ilme: k > 0.45 && p ? 'ilo' : 'hymy', pisteet: k > 0.45 ? p : null }))} />),
  ],

  sutkaus: [
    s(I, 'Televisio esittää hassun kysymyksen. Jokainen keksii siihen mahdollisimman hauskan vastauksen.', () => <Huone mode="sutkaus" tv={<TvTeksti kuva="conversation">Mitä saunatonttu tekee, kun kukaan ei katso?</TvTeksti>} vaki={[{ h: 'aino', ilme: 'ilo' }, { h: 'mikko', ajattelee: 'Hmm…' }, { h: 'ritva', ajattelee: 'Hihi!' }, { h: 'onni', ilme: 'juoni' }]} />),
    s(T, 'Kirjoita vastaus puhelimeen. Muut eivät näe, mitä kirjoitat.', (k) => <Lahikuva h="ritva" puhelin={<><Kirjoitus teksti="Laulaa karaokea" osuus={k * 1.5} />{k > 0.72 && <Esiin className="rounded-lg bg-accent px-[.6em] py-[.2em] text-muste">Lähetä</Esiin>}</>}><Pelaaja h="ritva" ilme="juoni" ajattelee="Tämä naurattaa Onnia." /></Lahikuva>),
    s(N, 'Vastaukset tulevat televisioon ilman nimiä. Äänestä hauskinta omasta puhelimesta.', (k) => <Huone mode="sutkaus" tv={<div className="grid w-full grid-cols-2 gap-[.6em]">{['Laulaa karaokea', 'Kutittaa kiuasta', 'Pesee selkänsä harjalla', 'Nukkuu lauteilla'].map((x) => <span key={x} className="grid min-h-[5.4em] place-items-center rounded-[.6em] bg-paperi p-[.4em] text-[1.3em] text-muste">{x}</span>)}</div>} vaki={(['aino', 'mikko', 'ritva', 'onni'] as const).map((h, i) => ({ h, puhelin: <Kysely rivit={['Karaoke', 'Kiuas', 'Harja', 'Lauteet']} valittu={k > 0.45 ? [0, 0, 1, 0][i] : undefined} /> }))} />),
    s(V, 'Omaa vastausta ei voi äänestää. Älä paljasta, minkä vastauksen kirjoitit.', (k) => <Vertaa k={k} hyva={{ h: 'ritva', sanoo: 'Kukahan tuon keksi?', miksi: 'Muut äänestävät hauskinta, eivät kaveria.' }} huono={{ h: 'onni', sanoo: 'Tuo kiuas on minun!', miksi: 'Silloin äänestetään nimeä eikä vitsiä.' }} />),
    s(P, 'Mitä enemmän ääniä vastauksesi saa, sitä enemmän saat pisteitä.', (k) => <Huone mode="sutkaus" tv={<><TvTeksti>Laulaa karaokea</TvTeksti><span className="text-[1.4em] text-accent">Ritva sai 3 ääntä, täysosuma!</span></>} vaki={[{ h: 'aino' }, { h: 'mikko', pisteet: k > 0.4 ? 50 : null, ilme: 'hymy' }, { h: 'ritva', pisteet: k > 0.4 ? 200 : null, ilme: 'ilo', juhla: k > 0.4 }, { h: 'onni', ilme: 'ilo' }]} />),
  ],

  huijari: [
    s(I, 'Kaikki saavat saman salaisen tehtävän, paitsi yksi. Hän on huijari ja muut yrittävät löytää hänet.', () => <Rivi vali="gap-8">{(['aino', 'mikko', 'ritva'] as const).map((h) => <div key={h} className="text-[20px]"><Pelaaja h={h} merkki="hand" /></div>)}<div className="text-[20px]"><Pelaaja h="onni" ilme="juoni" merkki="spy" ajattelee="Mikä tehtävä?" /></div></Rivi>),
    s(N, 'Muut näkevät puhelimestaan saman tehtävän. Huijari näkee vain, että hän on huijari.', () => <Huone mode="huijari" tv={<TvTeksti kuva="spy">Katsokaa tehtävä salaa</TvTeksti>} vaki={[...(['aino', 'mikko', 'ritva'] as const).map((h) => ({ h, puhelin: <Ruutu kuva="hand">Nosta käsi, jos olet syönyt tänään puuroa</Ruutu> })), { h: 'onni' as const, korosta: true, puhelin: <Ruutu kuva="spy" vari="#ffd34d">Olet huijari! Matki muita</Ruutu> }]} />),
    s(T, 'Televisio laskee kolmesta. Kaikki tekevät tehtävän yhtä aikaa ja huijari yrittää matkia muita.', (k) => { const nyt = k > 0.55; return <Huone mode="huijari" tv={<span className="varjo font-display text-[9em]">{nyt ? 'Nyt!' : k < 0.2 ? 3 : k < 0.38 ? 2 : 1}</span>} vaki={[{ h: 'aino', merkki: nyt ? 'hand' : undefined }, { h: 'mikko', merkki: nyt ? 'hand' : undefined }, { h: 'ritva' }, { h: 'onni', merkki: k > 0.78 ? 'hand' : undefined, ilme: nyt ? 'huoli' : 'hymy', ...(nyt && k < 0.78 ? { ajattelee: 'Apua, käsi ylös!' } : {}) }]} />; }),
    s(T, 'Sitten keskustellaan ja äänestetään, kuka näytti huijarilta.', (k) => <Huone mode="huijari" tv={<TvTeksti kuva="domino-mask">Kuka näytti huijarilta?</TvTeksti>} vaki={[{ h: 'aino', sanoo: k < 0.5 ? 'Onni nosti kätensä myöhässä!' : undefined, puhelin: <Kysely rivit={['Mikko', 'Onni', 'Ritva']} valittu={k > 0.6 ? 1 : undefined} /> }, { h: 'mikko', puhelin: <Kysely rivit={['Aino', 'Onni', 'Ritva']} valittu={k > 0.6 ? 1 : undefined} /> }, { h: 'ritva', puhelin: <Kysely rivit={['Aino', 'Mikko', 'Onni']} valittu={k > 0.7 ? 2 : undefined} /> }, { h: 'onni', ilme: 'juoni', sanoo: k > 0.35 ? 'En minä, Mikko se on!' : undefined, puhelin: <Kysely rivit={['Aino', 'Mikko', 'Ritva']} /> }]} />),
    s(V, 'Älä sano tehtävää ääneen. Huijari kuulee sen ja selviää.', (k) => <Vertaa k={k} hyva={{ h: 'aino', sanoo: 'Oliko sinulla se tänään?', miksi: 'Kysy niin, että vain tehtävän nähnyt ymmärtää.' }} huono={{ h: 'mikko', sanoo: 'Söitkö sinä puuroa?', miksi: 'Nyt huijarikin tietää tehtävän.' }} />),
    s(P, 'Huijarin löytäneet saavat 100 pistettä. Jos huijari ei jää kiinni, hän saa 150.', (k) => <Rivi vali="gap-14"><div className="text-[22px]"><Pelaaja h="aino" ilme="ilo" ajattelee="Onni se oli!" pisteet={null} /></div><Laatta kuva="magnifying-glass" className="w-64">Löysi huijarin<span className="font-display text-4xl">+100</span></Laatta>{k > 0.45 && <Esiin><Laatta kuva="spy" className="w-64" vari="#58cbe0">Huijari ei jäänyt kiinni<span className="font-display text-4xl">+150</span></Laatta></Esiin>}<Hahmo h="onni" ilme="juoni" className="h-44" /></Rivi>),
  ],

  harakka: [
    s(I, 'Televisiossa on tavaroita. Katsokaa tarkasti ja painakaa ne mieleen.', () => <Huone mode="harakka" tv={<Poyta />} vaki={[{ h: 'aino', ajattelee: 'Kitara, sateenvarjo…' }, { h: 'mikko', ajattelee: 'Teepannu…' }, { h: 'ritva', ilme: 'mietti' }, { h: 'onni', ajattelee: 'Saappaat!' }]} />),
    s(T, 'Sitten harakka lentää ohi ja tekee tepposen: se vie, vaihtaa tai siirtää jotain.', (k) => (
      <Rivi><Tv mode="harakka" className="h-[24rem] w-[40rem] text-[19px]"><Poyta ilman="teapot" korosta={k > 0.5} />
        <motion.div className="absolute" initial={false} animate={{ left: `${liuku(k, 0.2, 0.85, -25, 105)}%`, top: `${k < 0.5 ? liuku(k, 0.2, 0.5, -15, 22) : liuku(k, 0.5, 0.85, 22, -35)}%` }} transition={{ duration: 0.12, ease: 'linear' }}><Ikoni n="crow-dive" className="h-44 w-44 -scale-x-100 text-[#0b171f]" />{k > 0.5 && <Ikoni n="teapot" className="absolute -bottom-6 left-16 h-16 w-16 text-paperi" />}</motion.div>
      </Tv></Rivi>
    )),
    s(N, 'Televisiossa näkyy, mitä jäi jäljelle. Vaihtoehdot ovat omassa puhelimessa.', () => <Huone mode="harakka" tv={<Poyta ilman="teapot" korosta />} vaki={(['aino', 'mikko', 'ritva', 'onni'] as const).map((h) => ({ h, puhelin: <Kysely kysymys="Mikä katosi?" rivit={['Kitara', 'Teepannu', 'Hattu']} /> }))} />),
    s(T, 'Valitse puhelimesta tavara, joka katosi.', (k) => <Lahikuva h="onni" puhelin={<Kysely kysymys="Mikä katosi?" rivit={['Kitara', 'Teepannu', 'Hattu']} valittu={k > 0.55 ? 1 : undefined} />}><Pelaaja h="onni" ajattelee={k < 0.5 ? 'Avaimen vieressä oli jotain…' : 'Teepannu!'} /></Lahikuva>),
    s(V, 'Älä huuda vastausta ääneen, ennen kuin kaikki ovat valinneet.', (k) => <Vertaa k={k} hyva={{ h: 'aino', sanoo: 'Minä tiedän!', miksi: 'Muut saavat vielä miettiä.' }} huono={{ h: 'onni', sanoo: 'Se oli teepannu!', miksi: 'Kaikki kuulivat vastauksen.' }} />),
    s(P, 'Oikeasta vastauksesta saa 100 pistettä. Tiimin pisteet riippuvat siitä, kuinka moni muisti oikein.', (k) => <Huone mode="harakka" tv={<TvTeksti kuva="teapot">Teepannu</TvTeksti>} vaki={([['aino', 100], ['mikko', 0], ['ritva', 100], ['onni', 100]] as const).map(([h, p]) => ({ h, ilme: k > 0.4 ? (p ? 'ilo' : 'huoli') : 'hymy', pisteet: k > 0.4 ? p : null }))} />),
  ],

  tasovisa: [
    s(I, 'Kaikilla on sama aihe, mutta lapsille ja aikuisille on omat kysymykset.', () => <Rivi vali="gap-10"><Hahmo h="onni" ilme="ilo" className="h-44" /><Laatta vari={VARI.punainen} className="h-60 w-80">Lapsille<span className="text-xl font-bold">Mitä mehiläinen tekee?</span></Laatta><Laatta kuva="beehive" className="w-56">Mehiläiset</Laatta><Laatta vari={VARI.sininen} className="h-60 w-80">Aikuisille<span className="text-xl font-bold">Montako siipeä mehiläisellä on?</span></Laatta><Hahmo h="ritva" ilme="mietti" className="h-56" /></Rivi>),
    s(N, 'Televisiossa näkyvät molemmat kysymykset. Puhelimessa on vain oma kysymyksesi.', () => <Huone mode="tasovisa" tv={<div className="grid w-full grid-cols-2 gap-[.7em] text-muste"><span className="grid h-[11em] place-items-center rounded-[.7em] p-[.4em] text-[1.25em]" style={{ background: VARI.punainen }}>Mitä mehiläinen tekee?</span><span className="grid h-[11em] place-items-center rounded-[.7em] p-[.4em] text-[1.25em]" style={{ background: VARI.sininen }}>Montako siipeä mehiläisellä on?</span></div>} vaki={[{ h: 'onni', vari: VARI.punainen, puhelin: <Kysely rivit={['Hunajaa', 'Maitoa', 'Leipää']} />, korosta: true }, { h: 'aino', vari: VARI.punainen, puhelin: <Kysely rivit={['Hunajaa', 'Maitoa', 'Leipää']} />, korosta: true }, { h: 'ritva', vari: VARI.sininen, puhelin: <Kysely rivit={['2', '4', '6']} /> }, { h: 'mikko', vari: VARI.sininen, puhelin: <Kysely rivit={['2', '4', '6']} /> }]} />),
    s(T, 'Valitse vastaus puhelimesta. Oman tiimin kanssa saa neuvotella.', (k) => <Huone vaki={[{ h: 'ritva', vari: VARI.sininen, puhelin: <Kysely rivit={['2', '4', '6']} valittu={k > 0.6 ? 1 : undefined} />, sanoo: k < 0.4 ? 'Olisiko neljä?' : undefined }, { h: 'mikko', vari: VARI.sininen, puhelin: <Kysely rivit={['2', '4', '6']} valittu={k > 0.7 ? 1 : undefined} />, sanoo: k > 0.35 ? 'Neljä, olen varma!' : undefined }]} />),
    s(V, 'Älä neuvo toista tiimiä, vaikka tietäisit vastauksen.', (k) => <Vertaa k={k} hyva={{ h: 'ritva', sanoo: 'Hienosti mietitty!', miksi: 'Kannustaa saa aina.' }} huono={{ h: 'mikko', sanoo: 'Se on hunajaa!', miksi: 'Lapset osaavat itse.' }} />),
    s(P, 'Oikeasta vastauksesta saa 100 pistettä. Jos aikuiset eivät tiedä, oikein vastanneet lapset saavat 50 lisää.', (k) => <Rivi vali="gap-20"><div className="flex items-end gap-4 text-[23px]"><Pelaaja h="onni" vari={VARI.punainen} ilme="ilo" juhla={k > 0.5} pisteet={k > 0.55 ? 150 : 100} /></div><div className="text-[23px]"><Pelaaja h="ritva" vari={VARI.sininen} ilme="huoli" pisteet={0} /></div></Rivi>),
  ],

  suurennus: [
    s(I, 'Televisiossa on pieni pala kuvasta. Kuva loittonee koko ajan, kunnes sen tunnistaa.', (k) => <Rivi vali="gap-16"><div className="grid h-[25rem] w-[25rem] place-items-center overflow-hidden rounded-full border-[16px] border-[#d8a860] bg-paperi text-muste shadow-2xl"><div style={{ transform: `scale(${liuku(k, 0, 0.9, 5, 1.05)})`, transformOrigin: '38% 30%' }}><Ikoni n="squirrel" className="h-72 w-72" /></div></div><div className="text-[26px]"><Pelaaja h="aino" ajattelee={k < 0.35 ? 'Mikä ihme?' : k < 0.7 ? 'Onko tuo häntä?' : 'Orava!'} /></div></Rivi>),
    s(N, 'Kaikki näkevät saman kuvan televisiossa ja samat vaihtoehdot puhelimessa.', (k) => <Huone mode="suurennus" tv={<div className="grid h-[15em] w-[15em] place-items-center overflow-hidden rounded-full border-[.6em] border-[#d8a860] bg-paperi text-muste"><div style={{ transform: `scale(${liuku(k, 0, 1, 4, 2)})`, transformOrigin: '38% 30%' }}><Ikoni n="squirrel" className="h-[11em] w-[11em]" /></div></div>} vaki={(['aino', 'mikko', 'ritva', 'onni'] as const).map((h) => ({ h, puhelin: <Kysely rivit={['Kettu', 'Orava', 'Majava']} /> }))} />),
    s(T, 'Lukitse vastaus heti, kun tunnistat kuvan. Lukittua vastausta ei voi enää vaihtaa.', (k) => <Lahikuva h="aino" puhelin={<><Kysely rivit={['Kettu', 'Orava', 'Majava']} valittu={k > 0.45 ? 1 : undefined} />{k > 0.65 && <Esiin><Ikoni n="padlock" className="h-[2.4em] w-[2.4em] text-accent" /></Esiin>}</>}><Pelaaja h="aino" ajattelee={k < 0.45 ? 'Tuuhea häntä…' : undefined} sanoo={k > 0.65 ? 'Lukittu!' : undefined} /></Lahikuva>),
    s(V, 'Älä arvaa umpimähkään: väärästä vastauksesta ei saa pisteitä.', (k) => <Vertaa k={k} hyva={{ h: 'ritva', sanoo: 'Odotan vielä hetken.', miksi: 'Varma vastaus kannattaa.' }} huono={{ h: 'onni', sanoo: 'Kettu! Tai ihan mikä vain!', miksi: 'Lukittua ei voi muuttaa.' }} />),
    s(P, 'Aivan alussa oikeasta vastauksesta saa 100 pistettä, lopussa enää 20.', (k) => <Rivi><div className="flex h-72 items-end gap-3">{[100, 80, 60, 40, 20].map((n, i) => <motion.span key={n} initial={{ height: 0 }} animate={{ height: k > i * 0.13 ? `${(n / 100) * 17 + 1}rem` : 0 }} className="flex w-28 items-start justify-center overflow-hidden rounded-t-2xl bg-accent pt-2 font-display text-3xl font-extrabold text-muste">{n}</motion.span>)}</div><div className="flex flex-col gap-3 text-2xl font-bold"><span>Vasemmalla: lukitsit heti</span><span>Oikealla: lukitsit viime hetkellä</span></div></Rivi>),
  ],

  kartta: [
    s(I, 'Televisio kysyy, missä jokin paikka on. Etsikää se kartalta.', () => <Huone mode="kartta" tv={<><TvTeksti kuva="compass">Missä on Rovaniemi?</TvTeksti></>} vaki={[{ h: 'aino', ilme: 'mietti' }, { h: 'mikko', ajattelee: 'Lapissa!' }, { h: 'ritva', ajattelee: 'Napapiirillä…' }, { h: 'onni', ajattelee: 'Pohjoisessa?' }]} />),
    s(N, 'Jokaisella on kartta puhelimessa. Lapsi valitsee kolmesta alueesta, muut napauttavat paikan itse.', () => <Rivi vali="gap-16"><div className="flex flex-col items-center gap-3 text-[27px]"><Puhelin vari={VARI.punainen}><Ruutu><span className="mb-1 block">Valitse alue</span></Ruutu>{['A', 'B', 'C'].map((x, i) => <span key={x} className="grid h-[2.3em] w-[2.3em] place-items-center rounded-full text-muste" style={{ background: Object.values(VARI)[i] }}>{x}</span>)}</Puhelin><b>Lapsi</b></div><div className="flex flex-col items-center gap-3 text-[27px]"><Puhelin vari="#8bd36b"><Kartta map="suomi" className="h-full w-auto" /></Puhelin><b>Aikuinen</b></div></Rivi>),
    s(T, 'Napauta karttaa kohdasta, jossa arvelet paikan olevan. Lähetä sitten vastaus.', (k) => <Rivi vali="gap-16"><Kartta map="suomi" className="h-full w-auto">{k > 0.4 && <Nasta map="suomi" at={[27.4, 65.6]} color="#8bd36b" r={34} />}</Kartta><div className="text-[27px]"><Pelaaja h="mikko" ajattelee={k < 0.4 ? 'Tuossa jossain…' : 'Tuohon!'} /></div></Rivi>),
    s(V, 'Älä kurki vieruskaverin karttaa äläkä näytä omaasi.', (k) => <Vertaa k={k} hyva={{ h: 'ritva', sanoo: 'Kävin siellä kerran!', miksi: 'Muistella saa ääneen.' }} huono={{ h: 'onni', sanoo: 'Laitan samaan kuin sinä.', miksi: 'Jokainen arvaa itse.' }} />),
    s(P, 'Mitä lähempänä oikeaa paikkaa olet, sitä enemmän saat pisteitä. Täysosumasta saa 100.', (k) => <Rivi vali="gap-14"><Kartta map="suomi" className="h-full w-auto"><Nasta map="suomi" at={[27.4, 65.6]} color="#8bd36b" r={30} /><Nasta map="suomi" at={[29.6, 63]} color="#ff7f95" r={30} />{k > 0.35 && <Nasta map="suomi" at={[25.73, 66.5]} color="#ffffff" r={42} />}</Kartta>{k > 0.5 && <div className="flex gap-10 text-[21px]"><Pelaaja h="mikko" ilme="ilo" pisteet={43} /><Pelaaja h="ritva" pisteet={6} /></div>}</Rivi>),
  ],

  lahin: [
    s(I, 'Televisio kysyy jotain, johon vastaus on luku. Kukaan tuskin tietää sitä tarkasti.', () => <Huone mode="lahin" tv={<TvTeksti kuva="sitting-dog">Montako hammasta on aikuisella koiralla?</TvTeksti>} vaki={[{ h: 'aino', ajattelee: 'Paljon!' }, { h: 'mikko', ajattelee: 'Enemmän kuin ihmisellä?' }, { h: 'ritva', ilme: 'mietti' }, { h: 'onni', ilme: 'mietti' }]} />),
    s(N, 'Jokainen arvaa luvun salaa omasta puhelimestaan. Lapselle väli on kapeampi, joten arvaaminen on helpompaa.', () => <Huone mode="lahin" tv={<TvTeksti pieni>Montako hammasta on aikuisella koiralla?</TvTeksti>} vaki={([['aino', '38'], ['mikko', '30'], ['ritva', '20'], ['onni', '50']] as const).map(([h, n]) => ({ h, lukossa: true, puhelin: <><span className="font-display text-[2.4em]">{n}</span><span className="text-[.85em] text-white/75">{VAKI[h].lapsi ? 'väliltä 30–55' : 'väliltä 0–120'}</span></> }))} />),
    s(T, 'Sitten veikataan, kuka arvasi lähimmäksi. Luvut ovat vielä piilossa.', (k) => <Huone mode="lahin" tv={<TvTeksti kuva="think">Kuka arvasi lähimmäksi?</TvTeksti>} vaki={(['aino', 'mikko', 'ritva', 'onni'] as const).map((h, i) => ({ h, puhelin: <Kysely rivit={['Aino', 'Mikko', 'Onni']} valittu={k > 0.45 ? [0, 0, 1, 2][i] : undefined} /> }))} />),
    s(V, 'Älä sano lukuasi ääneen ennen kuin kaikki ovat veikanneet.', (k) => <Vertaa k={k} hyva={{ h: 'aino', sanoo: 'Luotan omaan arvaukseeni.', miksi: 'Muut saavat päätellä, uskaltavatko veikata sinua.' }} huono={{ h: 'mikko', sanoo: 'Laitoin kolmekymmentä.', miksi: 'Luku ohjaa muiden veikkauksia.' }} />),
    s(P, 'Mitä lähemmäs osut, sitä enemmän saat pisteitä. Oikeasta veikkauksesta saa 50 lisää.', (k) => <Huone mode="lahin" tv={<><TvTeksti pieni>Oikea vastaus</TvTeksti><span className="varjo font-display text-[6.5em]">42</span></>} vaki={([['aino', 38, 50], ['mikko', 30, 50], ['ritva', 20, 0], ['onni', 50, 0]] as const).map(([h, n, veto]) => ({ h, puhelin: <><span className="font-display text-[2.4em]">{n}</span>{k > 0.65 && veto > 0 && <Esiin className="rounded-md bg-accent px-[.4em] text-muste">veikkaus +50</Esiin>}</>, pisteet: k > 0.35 ? lahinPisteet(n, { answer: 42, max: 120 }) : null, ilme: h === 'aino' ? 'ilo' : 'hymy' }))} />),
  ],

  verivisa: [
    s(I, 'Olette tulleet yöksi motelliin, josta vain yksi pääsee ulos. Motellia pitää Isäntä. Peli on vain aikuisille.', () => <Rivi vali="gap-10"><Veri n="isanta" className="h-[27rem]" /><div className="flex flex-col items-start gap-5 text-[23px]"><Kupla>Sisään pääsee kuka tahansa. Ulos pääsee yksi.</Kupla><span className="rounded-md bg-[#d8281c] px-3 py-1.5 font-display text-4xl leading-none text-white">K-18</span></div></Rivi>),
    s(T, 'Televisio esittää kysymyksen ja jokainen vastaa itse. Oikeasta vastauksesta saa sata euroa.', (k) => <Huone mode="verivisa" tv={<TvTeksti>Mikä myrkky tuoksuu karvasmantelilta?</TvTeksti>} vaki={[
      { h: 'mikko', puhelin: <Kysely rivit={['Syanidi', 'Arsenikki', 'Risiini']} valittu={k > 0.35 ? 0 : undefined} />, juhla: k > 0.7, ...(k > 0.7 ? { sanoo: '100 €' } : {}) },
      { h: 'ritva', puhelin: <Kysely rivit={['Syanidi', 'Arsenikki', 'Risiini']} valittu={k > 0.5 ? 1 : undefined} />, ilme: k > 0.7 ? 'huoli' : 'mietti' },
    ]} />),
    s(T, 'Väärin vastanneet joutuvat kellariin Isännän kokeeseen. Kokeita on kuusitoista: muistia, päättelyä, uhkapeliä ja petosta. Jos kaikki tietävät, rikkain joutuu alas.', (k) => <Rivi vali="gap-8">{([['maljat', 'malja', 'Isännän maljat'], ['ovet', 'ovi-kiinni', 'Valehtelevat ovet'], ['salkku', 'salkku', 'Salkku'], ['hissit', 'hissi-kiinni', 'Kaksi hissiä']] as const).map(([id, n, nimi], i) => <Laatta key={id} className="w-60" vari={Math.floor(k * 4.2) === i ? '#e8452f' : undefined}><Veri n={n} className="h-52 max-w-full" />{nimi}</Laatta>)}</Rivi>),
    s(T, 'Kokeessa voi menettää hengen tai sormen. Menetetty sormi vie yhden vastausvaihtoehdon koko pelin ajaksi.', (k) => <Rivi vali="gap-14"><Kasi sormet={k > 0.45 ? [1] : []} className="h-[27rem]"><Sormikirjaimet sormet={k > 0.45 ? [1] : []} className="h-12 w-12 text-2xl" /></Kasi><div className="flex w-80 flex-col gap-3 text-3xl font-extrabold">{['A', 'B', 'C', 'D'].map((x, i) => <span key={x} className={`rounded-lg px-5 py-3 ${i === 1 && k > 0.45 ? 'bg-black/60 text-white/60 line-through' : 'bg-paperi text-muste'}`}>{x}</span>)}</div></Rivi>),
    s(T, 'Kuollut jatkaa aaveena. Hän vastaa kysymyksiin, kerää rahaa ja voi myrkyttää maljan jollekin toiselle.', (k) => <Rivi vali="gap-14"><Pelaaja h="susanna" ilme="juoni" {...(k < 0.5 ? { sanoo: 'Kuolin. Peli jatkuu.' } : { ajattelee: 'Myrkkyä maljaan B.' })} /><div className="flex items-end gap-5">{['A', 'B', 'C'].map((x, i) => <span key={x} className="flex flex-col items-center gap-2 font-display text-4xl"><Veri n="malja" className="h-60" /><span className={i === 1 && k > 0.5 ? 'text-accent' : ''}>{x}</span></span>)}</div></Rivi>),
    s(T, 'Kysymysten jälkeen ulko-ovi aukeaa ja kaikki juoksevat. Valitse kolmesta vaihtoehdosta ne, jotka sopivat aiheeseen. Oikea valinta on askel kohti ovea, väärä askel kohti Isäntää.', (k) => <div className="flex h-full flex-col items-center justify-center gap-7"><div className="text-3xl font-extrabold">Mitkä näistä ovat myrkkyjä?</div><Rivi vali="gap-8">{([['Syanidi', true], ['Kollageeni', false], ['Arsenikki', true]] as const).map(([n, ok]) => <Laatta key={n} className="h-36 w-72 !text-3xl" vari={k > 0.5 && ok ? '#a9c977' : undefined}>{n}{k > 0.5 && <span className="text-xl">{ok ? 'sopii' : 'ei sovi'}</span>}</Laatta>)}</Rivi></div>),
    s(T, 'Vain elävä pääsee ulos. Kun aave ohittaa elävän, hän vie tämän ruumiin. Viimeisenä juoksevan nappaa Isäntä.', (k) => <Rivi vali="gap-16"><Veri n="isanta" className="h-72" /><Pelaaja h="mikko" ilme={k > 0.5 ? 'huoli' : 'puhuu'} himmea={k > 0.5} sanoo={k > 0.5 ? 'Hei, se oli minun ruumiini!' : 'Olen melkein ulkona!'} /><Pelaaja h="susanna" ilme="juoni" himmea={k <= 0.5} juhla={k > 0.5} sanoo={k > 0.5 ? 'Kiitos lainasta.' : 'Vielä yksi askel.'} /><Veri n="ovi-auki" className="h-80" /></Rivi>),
    s(V, 'Älä luovuta, vaikka kuolisit heti. Aave voi voittaa koko pelin.', (k) => <Vertaa k={k} hyva={{ h: 'susanna', sanoo: 'Kerään rahaa ja otan jonkun ruumiin.', miksi: 'Rikas aave lähtee lopussa lähempää ovea.' }} huono={{ h: 'mikko', sanoo: 'Kuolin jo. En jaksa vastata.', miksi: 'Ilman rahaa jäät paossa jälkeen.' }} />),
    s(P, 'Ulos päässyt voittaa ja saa 300 pistettä. Muut saavat sitä enemmän pisteitä, mitä lähemmäs ovea he pääsivät.', () => <Rivi vali="gap-10"><Veri n="ovi-auki" className="h-80" /><Laatta vari="#e8452f" className="h-52 w-64 !text-3xl">Susanna<span className="font-display text-6xl">+300</span></Laatta><Laatta className="h-44 w-56">Mikko<span className="font-display text-5xl">+185</span></Laatta><Laatta className="h-44 w-56">Ritva<span className="font-display text-5xl">+92</span></Laatta></Rivi>),
  ],

  kummitus: [
    s(I, 'Mökin kummituksella on tylsää, eikä se päästäisi teitä vielä kotiin. Ensimmäisenä ulos päässyt tiimi voittaa.', () => <div className="flex h-full flex-col items-center justify-center gap-6"><Haamu nappaa className="h-40 w-48" /><Kaytava korkeus="14rem" className="w-full" pos={{ a: 0, b: 0, c: 0 }} maali={6} leirit={TIIMIT} /></div>),
    s(T, 'Joka huoneessa odottaa kysymys tai kummituksen leikki. Kaikki leikkivät yhtä aikaa ja aikuisten tehtävä on vaikeampi.', (k) => <Rivi vali="gap-10">{([['arkku', 'locked-chest', 'Seuraa arkkua'], ['kaappi', 'locked-chest', 'Muista kaapit'], ['lepakko', 'bat', 'Laske lepakot']] as const).map(([oma, ikoni, n], i) => <div key={n} className={`transition-transform duration-500 ${Math.floor(k * 3.2) === i ? 'scale-115' : ''}`}><Laatta className="w-60" vari={Math.floor(k * 3.2) === i ? VARI.punainen : undefined}><Kuva n={oma} ikoni={ikoni} className="h-32 max-w-full" ikoniin="h-24 w-24" />{n}</Laatta></div>)}</Rivi>),
    s(T, 'Tiimi onnistuu, kun ainakin puolet siitä onnistuu. Muut jäävät hetkeksi kummituksen seuraan.', (k) => <Rivi vali="gap-14"><Pelaaja h="aino" vari={VARI.punainen} juhla={k > 0.4} sanoo={k > 0.4 ? 'Osasin!' : undefined} /><Pelaaja h="onni" vari={VARI.punainen} sanoo={k > 0.4 ? 'Pelastit meidät!' : undefined} /><Haamu nappaa className="h-44 w-56" /></Rivi>),
    s(T, 'Onnistunut tiimi valitsee salaa yhden, kaksi tai kolme askelta. Enemmistö päättää.', (k) => <Rivi vali="gap-10">{[1, 2, 3].map((n) => <div key={n} className={`transition-transform duration-500 ${k > 0.6 && n === 3 ? 'scale-115' : ''}`}><Laatta kuva="footprint" className="w-52" vari={k > 0.6 && n === 3 ? VARI.punainen : undefined}><span className="font-display text-6xl">{n}</span></Laatta></div>)}<div className="text-[23px]"><Pelaaja h="aino" vari={VARI.punainen} {...(k < 0.6 ? { ajattelee: 'Montako uskalletaan?' } : { sanoo: 'Kolme!' })} /></div></Rivi>),
    s(T, 'Jos kaksi tiimiä valitsee saman määrän, kummitus kuulee askeleet ja tiimit jäävät paikalleen.', (k) => <div className="flex h-full flex-col items-center justify-center gap-5"><Rivi vali="gap-6">{([['Keltaiset', 3, VARI.punainen], ['Turkoosit', 3, VARI.sininen], ['Pinkit', 2, VARI.keltainen]] as const).map(([n, a, c]) => <Laatta key={n} vari={c} className="h-36 w-56 !gap-0">{n}<span className="font-display text-5xl">{a}</span>{k > 0.5 && <span className="text-xl">{a === 3 ? 'jäävät paikalleen' : 'etenevät 2'}</span>}</Laatta>)}</Rivi><Kaytava korkeus="14rem" className="w-full" pos={{ a: 1, b: 2, c: k > 0.55 ? 3 : 1 }} maali={6} leirit={TIIMIT} /></div>),
    s(T, 'Viimeisen huoneen jälkeen ulko-ovi aukeaa ja alkaa loppujuoksu. Valitkaa kolmesta vaihtoehdosta ne, jotka sopivat aiheeseen. Oikea valinta vie askeleen eteenpäin ja väärä askeleen taaksepäin.', (k) => <div className="flex h-full flex-col items-center justify-center gap-5"><div className="text-3xl font-extrabold">Mitkä osaavat lentää?</div><Rivi vali="gap-8">{([['bat', 'Lepakko', true], ['penguin', 'Pingviini', false], ['owl', 'Pöllö', true]] as const).map(([kuva, n, ok]) => <Laatta key={n} kuva={kuva} className="w-44" vari={k > 0.5 && ok ? VARI.punainen : undefined}>{n}</Laatta>)}</Rivi><Kaytava korkeus="13rem" className="w-full" pos={{ a: k > 0.6 ? 6 : 3, b: 3, c: 2 }} maali={6} leirit={TIIMIT} /></div>),
    s(V, 'Älkää paljastako muille tiimeille, montako askelta otatte.', (k) => <Vertaa k={k} hyva={{ h: 'aino', sanoo: 'Tiimi, katsokaa minun sormiani!', miksi: 'Sopikaa askeleet hiljaa keskenänne.' }} huono={{ h: 'onni', sanoo: 'Me otetaan kolme!', miksi: 'Toinen tiimi voi valita saman ja pysäyttää teidät.' }} />),
    s(P, 'Pisimmälle päässyt tiimi saa 300 pistettä. Muut saavat pisteitä sen mukaan, kuinka lähelle ovea pääsivät.', () => <div className="flex h-full flex-col items-center justify-center gap-6"><Rivi vali="gap-10"><Laatta vari={VARI.punainen} className="w-52">Keltaiset<span className="font-display text-4xl">+300</span></Laatta><Laatta vari={VARI.keltainen} className="w-52">Pinkit<span className="font-display text-4xl">+133</span></Laatta><Laatta vari={VARI.sininen} className="w-52">Turkoosit<span className="font-display text-4xl">+100</span></Laatta></Rivi><Kaytava korkeus="14rem" className="w-full" pos={{ a: 6, b: 3, c: 4 }} maali={6} leirit={TIIMIT} /></div>),
  ],

  vakooja: [
    s(I, 'Kaikki ovat samassa paikassa, mutta yksi teistä on vakooja. Hän ei tiedä, missä muut ovat.', () => <Rivi vali="gap-12"><PaikkaKuva p={ZOO} className="h-full rounded-2xl shadow-2xl" /><div className="text-[27px]"><Pelaaja h="onni" ilme="juoni" merkki="spy" ajattelee="Missä nuo muut oikein ovat?" /></div></Rivi>),
    s(N, 'Muut näkevät puhelimestaan kuvan samasta paikasta. Vakooja näkee vain, että hän on vakooja.', () => <Huone mode="vakooja" tv={<TvTeksti kuva="sherlock-holmes">Katsokaa kortti salaa</TvTeksti>} vaki={[...(['aino', 'mikko', 'ritva'] as const).map((h) => ({ h, puhelin: <Zoo /> })), { h: 'onni' as const, korosta: true, ilme: 'juoni' as const, puhelin: <Ruutu kuva="spy" vari="#ffd34d">Olet vakooja!</Ruutu> }]} />),
    s(N, 'Kaikki mahdolliset paikat näkyvät televisiossa. Ne voi katsoa myös omasta puhelimesta kuvina tai listana.', (k) => <Rivi vali="gap-12"><Tv mode="vakooja" className="h-[22rem] w-[37rem]"><div className="grid grid-cols-4 gap-2">{PAIKAT.map((p) => <PaikkaKuva key={p.id} p={p} className="h-36 rounded-md" />)}</div></Tv><div className="text-[29px]"><Puhelin vari="#8bd36b" korosta><span className="grid w-full grid-cols-2 gap-[.2em] rounded bg-black/30 p-[.15em] text-[.72em]"><span className={`rounded py-[.2em] ${k < 0.55 ? 'bg-paperi text-muste' : ''}`}>Kuvina</span><span className={`rounded py-[.2em] ${k < 0.55 ? '' : 'bg-paperi text-muste'}`}>Listana</span></span>{k < 0.55 ? <span className="grid grid-cols-2 gap-[.25em]">{PAIKAT.slice(0, 4).map((p) => <PaikkaKuva key={p.id} p={p} className="w-[3em] rounded" />)}</span> : PAIKAT.slice(0, 5).map((p) => <span key={p.id} className="w-full rounded bg-white/12 py-[.15em] text-[.8em]">{p.nimi}</span>)}</Puhelin></div></Rivi>),
    s(T, 'Kysykää paikasta ääneen. Vastannut kysyy aina seuraavaksi, mutta ei siltä, joka juuri kysyi häneltä.', (k) => <Huone mode="vakooja" tv={<TvTeksti kuva="conversation">Kysykää toisiltanne</TvTeksti>} vaki={[{ h: 'aino', sanoo: k < 0.4 ? 'Mitä täällä kannattaa tehdä?' : undefined }, { h: 'mikko', sanoo: k > 0.25 && k < 0.55 ? 'Kävellä hitaasti ja katsella.' : k >= 0.6 ? 'Ritva, millainen sää täällä pitää olla?' : undefined }, { h: 'ritva' }, { h: 'onni', ilme: 'juoni', ajattelee: k > 0.4 ? 'Museo? Vai eläintarha?' : undefined }]} />),
    s(V, 'Älä vastaa liian tarkasti. Silloin vakooja keksii paikan.', (k) => <Vertaa k={k} hyva={{ h: 'mikko', sanoo: 'Täällä on joskus aika äänekästä.', miksi: 'Muut nyökkäävät, mutta vakooja ei saa varmuutta.' }} huono={{ h: 'ritva', sanoo: 'Leijona nukkui aidan takana!', miksi: 'Vakooja tietää heti, missä olette.' }} />),
    s(T, 'Vakooja voi arvata paikan puhelimestaan milloin vain, mutta vain kerran. Arvaus päättää kierroksen heti.', (k) => <Lahikuva h="onni" puhelin={k < 0.45 ? <><span className="text-[.9em]">Arvaa paikka</span><span className="grid grid-cols-2 gap-[.3em]">{PAIKAT.slice(0, 4).map((p) => <PaikkaKuva key={p.id} p={p} className="w-[2.9em] rounded" />)}</span></> : <><PaikkaKuva p={ZOO} className="w-[5em] rounded" /><span className="relative rounded-md bg-accent px-[.5em] py-[.25em] text-muste">Arvaa tämä{k > 0.6 && <Sormi />}</span></>}><Pelaaja h="onni" ilme="juoni" sanoo={k > 0.72 ? 'Olette eläintarhassa!' : undefined} ajattelee={k < 0.45 ? 'Äänekästä… hidasta kävelyä…' : undefined} /></Lahikuva>),
    s(T, 'Äänestys alkaa, kun yli puolet haluaa äänestää. Vakooja saa sen jälkeen vielä arvata paikan.', (k) => <Huone mode="vakooja" tv={<TvTeksti kuva="vote">Kuka on vakooja?</TvTeksti>} vaki={[{ h: 'aino', puhelin: <Kysely rivit={['Mikko', 'Onni', 'Ritva']} valittu={k > 0.35 ? 1 : undefined} /> }, { h: 'mikko', puhelin: <Kysely rivit={['Aino', 'Onni', 'Ritva']} valittu={k > 0.45 ? 1 : undefined} /> }, { h: 'ritva', puhelin: <Kysely rivit={['Aino', 'Mikko', 'Onni']} valittu={k > 0.4 ? 2 : undefined} /> }, { h: 'onni', ilme: k > 0.5 ? 'huoli' : 'juoni', puhelin: <Kysely rivit={['Aino', 'Mikko', 'Ritva']} valittu={k > 0.4 ? 0 : undefined} /> }]} />),
    s(P, 'Vakoojaa äänestänyt saa 100. Vakooja saa 100, jos ei jää kiinni. Oikeasta paikasta saa toiset 100. Kesken pelin oikein arvannut vakooja saa 200, mutta väärästä kaikki muut saavat 100.', (k) => <Rivi vali="gap-6">{([['vote', 'Äänestit vakoojaa', '+100', 0], ['spy', 'Vakooja ei jäänyt kiinni', '+100', 0.2], ['treasure-map', 'Vakooja arvasi paikan lopussa', '+100', 0.4], ['lightning-arc', 'Vakooja arvasi paikan kesken pelin', '+200', 0.6]] as const).map(([kuva, x, p, a]) => <div key={x} className="w-68">{k >= a && <Esiin><Laatta kuva={kuva} className="h-80">{x}<span className="font-display text-4xl">{p}</span></Laatta></Esiin>}</div>)}</Rivi>),
  ],

  potypuhe: [
    s(I, 'Televisio esittää oudon kysymyksen. Siihen on yksi oikea vastaus, jota tuskin kukaan tietää.', () => <Huone mode="potypuhe" tv={<TvTeksti kuva="elephant">Mihin norsu käyttää mutaa?</TvTeksti>} vaki={[{ h: 'aino', ilme: 'mietti' }, { h: 'mikko', ajattelee: 'Ei aavistustakaan!' }, { h: 'ritva', ilme: 'mietti' }, { h: 'onni', ilme: 'ilo' }]} />),
    s(T, 'Keksi todelta kuulostava väärä vastaus ja kirjoita se puhelimeen.', (k) => <Lahikuva h="mikko" puhelin={<Kirjoitus teksti="Naamioitumiseen" osuus={k * 1.5} />}><Pelaaja h="mikko" ilme="juoni" ajattelee="Tähän ne kyllä uskovat…" /></Lahikuva>),
    s(N, 'Oikea vastaus ja kaikkien keksinnöt tulevat televisioon sekaisin. Kukaan ei näe, kuka kirjoitti minkäkin.', () => <Huone mode="potypuhe" tv={<div className="flex w-full flex-col gap-[.5em]">{['Naamioitumiseen', 'Aurinkovoiteeksi', 'Pesän rakentamiseen', 'Lasten leikkeihin'].map((x) => <span key={x} className="rounded-[.5em] bg-paperi py-[.4em] text-[1.5em] text-muste">{x}</span>)}</div>} vaki={[{ h: 'aino', ilme: 'mietti' }, { h: 'mikko', ilme: 'juoni' }, { h: 'ritva', ilme: 'juoni' }, { h: 'onni', ilme: 'mietti' }]} />),
    s(T, 'Valitse vastaus, jota pidät oikeana. Omaa keksintöä ei voi valita.', (k) => <Huone mode="potypuhe" tv={<TvTeksti kuva="think">Mikä on totta?</TvTeksti>} vaki={(['aino', 'mikko', 'ritva', 'onni'] as const).map((h, i) => ({ h, puhelin: <Kysely rivit={['Naamio', 'Aurinko', 'Pesä']} valittu={k > 0.4 ? [0, 1, 1, 0][i] : undefined} /> }))} />),
    s(V, 'Älä kirjoita liian hullua vastausta: kukaan ei usko sitä, etkä saa pisteitä.', (k) => <Vertaa k={k} hyva={{ h: 'mikko', sanoo: 'Naamioitumiseen', miksi: 'Voisi hyvin olla totta.' }} huono={{ h: 'onni', sanoo: 'Kakun leipomiseen kuussa', miksi: 'Hauska, mutta kukaan ei lankea.' }} />),
    s(P, 'Oikean vastauksen löytänyt saa 100 pistettä. Lisäksi saat pisteitä jokaisesta, joka uskoi keksintöösi.', (k) => <Huone mode="potypuhe" tv={<><TvTeksti pieni>Oikea vastaus</TvTeksti><TvTeksti kuva="sun">Aurinkovoiteeksi</TvTeksti></>} vaki={[{ h: 'aino', ilme: 'huoli', pisteet: k > 0.4 ? 0 : null }, { h: 'mikko', ilme: 'juoni', sanoo: k > 0.55 ? 'Kaksi uskoi minua!' : undefined, pisteet: null, rooli: k > 0.4 ? '100 + 67' : undefined }, { h: 'ritva', ilme: 'ilo', pisteet: k > 0.4 ? 100 : null }, { h: 'onni', ilme: 'huoli', pisteet: k > 0.4 ? 0 : null }]} />),
  ],

  porukka: [
    s(I, 'Kuinka hyvin tunnette toisenne? Tässä visassa jokainen kysymys kertoo teistä.', () => <Huone mode="porukka" tv={<TvTeksti kuva="photo-camera">Kuka teistä tekisi näin?</TvTeksti>} vaki={[{ h: 'aino', ilme: 'ilo' }, { h: 'mikko', ajattelee: 'En minä ainakaan!' }, { h: 'ritva', ilme: 'juoni' }, { h: 'onni', ilme: 'mietti' }]} />),
    s(T, 'Ensin jokainen vastaa omasta puhelimestaan muutamaan kysymykseen itsestään.', (k) => <Lahikuva h="mikko" puhelin={<Kysely kysymys="Mitä teet, kun häviät pelissä?" rivit={['Vaadin uusinnan', 'Syytän sääntöjä', 'Onnittelen']} valittu={k > 0.45 ? 1 : undefined} />}><Pelaaja h="mikko" ilme="juoni" ajattelee={k > 0.5 ? 'No, sehän on totta.' : undefined} /></Lahikuva>),
    s(N, 'Kyllä vai ei -kysymyksistä näytetään vain, kuinka moni vastasi kyllä. Nimiä ei kerrota.', (k) => <Huone mode="porukka" tv={<><TvTeksti pieni>Kuinka moni teistä on huijannut pelissä?</TvTeksti>{k > 0.55 && <TvTeksti>3 / 4</TvTeksti>}</>} vaki={[{ h: 'aino', ilme: 'ilo' }, { h: 'mikko', ilme: k > 0.55 ? 'huoli' : 'mietti' }, { h: 'ritva', ilme: 'juoni', ajattelee: k > 0.6 ? 'Onneksi nimeä ei näy.' : undefined }, { h: 'onni', ilme: 'ilo' }]} />),
    s(T, 'Sitten arvataan, mitä joku vastasi tai kuka on kirjoittanut vastauksen.', (k) => <Huone mode="porukka" tv={<><TvTeksti pieni>Mitä Mikko vastasi?</TvTeksti><TvTeksti kuva="think">Mitä teet, kun häviät?</TvTeksti></>} vaki={[{ h: 'aino', puhelin: <Kysely rivit={['Uusinta', 'Säännöt', 'Onnittelu']} valittu={k > 0.4 ? 1 : undefined} /> }, { h: 'mikko', ilme: 'juoni', rooli: 'pitää naaman peruslukemilla' }, { h: 'ritva', puhelin: <Kysely rivit={['Uusinta', 'Säännöt', 'Onnittelu']} valittu={k > 0.5 ? 1 : undefined} /> }, { h: 'onni', puhelin: <Kysely rivit={['Uusinta', 'Säännöt', 'Onnittelu']} valittu={k > 0.45 ? 0 : undefined} /> }]} />),
    s(V, 'Älä paljasta omaa vastaustasi. Vastaa kyselyyn rehellisesti: se on kaikille hauskempaa.', (k) => <Vertaa k={k} hyva={{ h: 'ritva', sanoo: 'Kukahan tuon kirjoitti?', miksi: 'Muut saavat arvata rauhassa.' }} huono={{ h: 'onni', sanoo: 'Tuo on minun!', miksi: 'Kysymys meni pilalle.' }} />),
    s(P, 'Oikeasta arvauksesta saa 50 pistettä. Itse saat pisteitä sen mukaan, kuinka moni tunsi sinut.', (k) => <Huone mode="porukka" tv={<><TvTeksti pieni>Mikko vastasi</TvTeksti><TvTeksti>Syytän sääntöjä</TvTeksti></>} vaki={[{ h: 'aino', ilme: 'ilo', pisteet: k > 0.35 ? 50 : null }, { h: 'mikko', ilme: 'ilo', pisteet: k > 0.6 ? 30 : null, sanoo: k > 0.65 ? 'Te tunnette minut!' : undefined }, { h: 'ritva', ilme: 'ilo', pisteet: k > 0.35 ? 50 : null }, { h: 'onni', ilme: 'huoli', pisteet: k > 0.35 ? 0 : null }]} />),
  ],

  puhelin: [
    s(I, 'Lause muuttuu piirrokseksi ja piirros taas lauseeksi. Matkalla se muuttuu joksikin ihan muuksi!', (k) => <Rivi vali="gap-3"><Laatta className="h-52 w-60">Karhu ajaa polkupyörällä</Laatta>{k > 0.25 && <><Nuolioikealle /><Esiin className="h-52 w-60 rounded-3xl bg-white p-3"><Piirros /></Esiin></>}{k > 0.5 && <><Nuolioikealle /><Esiin><Laatta className="h-52 w-60">Hiiri myy silmälaseja</Laatta></Esiin></>}</Rivi>),
    s(T, 'Aluksi jokainen keksii hassun lauseen ja kirjoittaa sen puhelimeen.', (k) => <Lahikuva h="aino" puhelin={<Kirjoitus teksti="Karhu ajaa polkupyörällä" osuus={k * 1.4} />}><Pelaaja h="aino" ilme="ilo" ajattelee="Tätä on vaikea piirtää!" /></Lahikuva>),
    s(N, 'Lause siirtyy seuraavalle, joka piirtää sen. Sitä seuraava näkee vain piirroksen ja kuvailee sen lauseella.', (k) => <Rivi vali="gap-8"><div className="text-[19px]"><Pelaaja h="mikko" korosta={k < 0.5} puhelin={<><span className="text-[.85em]">Karhu ajaa polkupyörällä</span><span className="h-[6.2em] w-full"><Piirros osuus={k * 2.2} /></span></>} rooli="piirtää" /></div><Nuolioikealle /><div className="text-[19px]">{k > 0.5 ? <Pelaaja h="ritva" korosta puhelin={<><span className="h-[5em] w-full"><Piirros /></span><Kirjoitus teksti="Hiiri myy silmälaseja" osuus={(k - 0.6) * 3.5} /></>} rooli="kuvailee" /> : <Pelaaja h="ritva" puhelin={<Ruutu kuva="hourglass">Odota</Ruutu>} />}</div></Rivi>),
    s(V, 'Älä kirjoita piirrokseen kirjaimia tai numeroita, äläkä kerro, mitä se esittää.', (k) => <Vertaa k={k} hyva={{ h: 'mikko', sanoo: 'Valmis, ole hyvä!', miksi: 'Pelkkä piirros riittää, vaikka se olisi hassu.' }} huono={{ h: 'onni', sanoo: 'Se on siis karhu!', miksi: 'Hauskuus syntyy väärinkäsityksistä.' }} />),
    s(T, 'Lopuksi ketju avataan televisiossa kohta kerrallaan. Vetäjä painaa Jatka, kun kaikki ovat nauraneet.', (k) => <Rivi><Tv mode="puhelin" className="h-[23rem] w-[52rem] text-[18px]"><Rivi vali="gap-2"><Laatta className="h-44 w-52 !text-xl">Karhu ajaa polkupyörällä</Laatta>{k > 0.3 && <Esiin className="h-44 w-52 rounded-3xl bg-white p-2"><Piirros /></Esiin>}{k > 0.55 && <Esiin><Laatta className="h-44 w-52 !text-xl">Hiiri myy silmälaseja</Laatta></Esiin>}</Rivi></Tv></Rivi>),
    s(P, 'Äänestäkää ketjun hauskinta kohtaa. Sen tekijä saa pisteet.', (k) => <Rivi vali="gap-16"><div className="relative h-64 w-72 rounded-3xl bg-white p-4 outline-8 outline-accent"><Piirros />{k > 0.35 && <Esiin className="absolute -top-8 -right-8"><Ikoni n="crown" className="h-20 w-20 text-accent" /></Esiin>}</div><div className="text-[26px]"><Pelaaja h="mikko" ilme="ilo" juhla={k > 0.45} pisteet={k > 0.45 ? 100 : null} /></div></Rivi>),
  ],

  peitesanat: [
    s(I, 'Kaksi puolta etsii omia sanojaan samalta pöydältä. Kaikki sanansa ensin löytänyt puoli voittaa.', () => <Rivi vali="gap-10"><Hahmo h="aino" vari={VARI.punainen} className="h-44" /><Tv mode="peitesanat" className="h-[23rem] w-[42rem] text-[17px]"><Lauta /></Tv><Hahmo h="mikko" vari={VARI.sininen} className="h-56" /></Rivi>),
    s(N, 'Vain vihjeen antaja näkee puhelimestaan, mitkä sanat ovat omia. Sama pelaaja antaa puolensa vihjeet koko kierroksen ajan.', () => <Rivi vali="gap-10"><Tv mode="peitesanat" className="h-[21rem] w-[36rem] text-[15px]"><Lauta /></Tv><div className="flex flex-col items-center gap-3"><div className="w-[26rem] rounded-3xl border-8 border-accent bg-[#0b171f] p-3 text-[12.5px] font-extrabold"><Lauta kaikki /></div><span className="text-2xl font-extrabold">Vihjeen antajan puhelin</span><span className="flex gap-5 text-lg font-bold"><span style={{ color: OMA_VARI }}>omat</span><span style={{ color: '#ff7f82' }}>vastustajan</span><span>musta: varo!</span></span></div></Rivi>),
    s(T, 'Hän sanoo yhden sanan ja luvun. Luku kertoo, moneenko korttiin vihje sopii.', (k) => <Rivi vali="gap-12"><div className="text-[27px]"><Pelaaja h="aino" vari={VARI.punainen} {...(k < 0.4 ? { ajattelee: 'Lumi ja Hiihto…' } : { sanoo: 'Talvi, kaksi!' })} /></div>{k > 0.4 && <><Sana vari={VARI.punainen}>Lumi</Sana><Sana vari={VARI.punainen}>Hiihto</Sana></>}</Rivi>),
    s(T, 'Muu puoli neuvottelee ja avaa kortteja puhelimesta. Omasta sanasta saa jatkaa, väärästä vuoro vaihtuu.', (k) => <Huone mode="peitesanat" tv={<Lauta auki={[...(k > 0.3 ? ['Lumi'] : []), ...(k > 0.55 ? ['Hiihto'] : []), ...(k > 0.8 ? ['Silta'] : [])]} />} vaki={[{ h: 'onni', vari: VARI.punainen, sanoo: k < 0.3 ? 'Lumi on talvea!' : k > 0.55 && k < 0.8 ? 'Jatketaan!' : undefined }, { h: 'ritva', vari: VARI.punainen, sanoo: k > 0.3 && k < 0.55 ? 'Sitten Hiihto.' : k > 0.82 ? 'Voi ei, vuoro vaihtuu.' : undefined }]} />),
    s(V, 'Varokaa mustaa korttia: sen avannut puoli häviää heti. Vihjeessä ei saa sanoa pöydällä olevaa sanaa.', (k) => <Rivi vali="gap-14"><Sana vari="#0c1216"><span className="flex items-center gap-3 text-white"><Ikoni n="skull-crossed-bones" className="h-16 w-16" />Kirves</span></Sana>{k > 0.5 && <div className="flex items-center gap-4 text-[24px]"><Pelaaja h="mikko" ilme="huoli" vari={VARI.sininen} sanoo="Lumi, yksi!" /><Esiin className="grid h-24 w-24 place-items-center rounded-full bg-[#ff8f7a] text-muste"><Tulos ok={false} className="h-14 w-14" /></Esiin></div>}</Rivi>),
    s(P, 'Voittaneen puolen jokainen pelaaja saa 100 pistettä.', (k) => <Rivi vali="gap-6">{(['aino', 'onni', 'ritva'] as const).map((h) => <div key={h} className="text-[24px]"><Pelaaja h={h} vari={VARI.punainen} ilme="ilo" juhla={k > 0.3} pisteet={k > 0.3 ? 100 : null} /></div>)}</Rivi>),
  ],

  koodikuvat: [
    s(I, 'Kaksi puolta etsii omia kuviaan samalta pöydältä. Kaikki kuvansa ensin löytänyt puoli voittaa.', () => <Rivi vali="gap-10"><Hahmo h="aino" vari={VARI.punainen} className="h-44" /><Tv mode="koodikuvat" className="h-[24rem] w-[34rem] text-[17px]"><Kuvalauta /></Tv><Hahmo h="mikko" vari={VARI.sininen} className="h-56" /></Rivi>),
    s(N, 'Vain vihjeen antaja näkee puhelimestaan, mitkä kuvat ovat omia. Sama pelaaja antaa puolensa vihjeet koko kierroksen ajan.', () => <Rivi vali="gap-10"><Tv mode="koodikuvat" className="h-[21rem] w-[30rem] text-[15px]"><Kuvalauta /></Tv><div className="flex flex-col items-center gap-3"><div className="w-[24rem] rounded-3xl border-8 border-accent bg-[#0b171f] p-3 text-[12.5px]"><Kuvalauta kaikki /></div><span className="text-2xl font-extrabold">Vihjeen antajan puhelin</span><span className="flex gap-5 text-lg font-bold"><span style={{ color: OMA_VARI }}>omat</span><span style={{ color: '#ff7f82' }}>vastustajan</span><span>musta: varo!</span></span></div></Rivi>),
    s(T, 'Hän sanoo yhden sanan ja luvun. Luku kertoo, moneenko korttiin vihje sopii.', (k) => <Rivi vali="gap-12"><div className="text-[27px]"><Pelaaja h="aino" vari={VARI.punainen} {...(k < 0.4 ? { ajattelee: 'Valas ja purjelaiva…' } : { sanoo: 'Meri, kaksi!' })} /></div>{k > 0.4 && <><Kuvakortti kuva="12" /><Kuvakortti kuva="14" /></>}</Rivi>),
    s(T, 'Kuvissa on monta asiaa yhtä aikaa. Vihje voi osua mihin tahansa niistä.', (k) => <Rivi vali="gap-14"><Kuvakortti kuva="1" koko="h-80 w-80" /><div className="flex gap-8 text-[25px]"><Pelaaja h="onni" vari={VARI.punainen} sanoo={k > 0.3 ? 'Hidas!' : undefined} /><Pelaaja h="ritva" vari={VARI.punainen} sanoo={k > 0.6 ? 'Vai eläin?' : undefined} /></div></Rivi>),
    s(T, 'Muu puoli neuvottelee ja avaa kortteja puhelimesta. Omasta kuvasta saa jatkaa, väärästä vuoro vaihtuu.', (k) => <Huone mode="koodikuvat" tv={<Kuvalauta leveys="74%" auki={[...(k > 0.3 ? ['12'] : []), ...(k > 0.55 ? ['14'] : []), ...(k > 0.8 ? ['15'] : [])]} />} vaki={[{ h: 'onni', vari: VARI.punainen, sanoo: k < 0.3 ? 'Valas ui meressä!' : k > 0.55 && k < 0.8 ? 'Jatketaan!' : undefined }, { h: 'ritva', vari: VARI.punainen, sanoo: k > 0.3 && k < 0.55 ? 'Sitten laiva.' : k > 0.82 ? 'Voi ei, vuoro vaihtuu.' : undefined }]} />),
    s(V, 'Varokaa mustaa korttia: sen avannut puoli häviää heti.', () => <Rivi vali="gap-14"><span className="relative block h-64 w-64"><KuvaPinta k={{ text: '', pic: 'photo-camera', kuva: '9', vari: 'musta', auki: false }} merkki="musta" varit={{ a: VARI.punainen, b: VARI.sininen }} /></span><div className="text-[25px]"><Pelaaja h="mikko" ilme="huoli" vari={VARI.sininen} sanoo="Hups…" /></div></Rivi>),
    s(P, 'Voittaneen puolen jokainen pelaaja saa 100 pistettä.', (k) => <Rivi vali="gap-6">{(['aino', 'onni', 'ritva'] as const).map((h) => <div key={h} className="text-[24px]"><Pelaaja h={h} vari={VARI.punainen} ilme="ilo" juhla={k > 0.3} pisteet={k > 0.3 ? 100 : null} /></div>)}</Rivi>),
  ],

  koodipari: [
    s(I, 'Kaikki pelaavat yhdessä. Pöydällä on 20 korttia ja niistä pitää löytää 12 vihreää kahdeksassa vuorossa.', () => <Rivi vali="gap-10"><Hahmo h="aino" vari={VARI.punainen} className="h-44" /><Tv mode="koodipari" className="h-[23rem] w-[42rem] text-[17px]"><Parilauta /></Tv><Hahmo h="mikko" vari={VARI.sininen} className="h-56" /></Rivi>),
    s(T, 'Aluksi äänestetään, pelataanko sanoilla vai kuvilla.', (k) => <Rivi vali="gap-14"><Sana>Vene</Sana><Kuvakortti kuva="12" /><div className="flex gap-8 text-[25px]"><Pelaaja h="ritva" vari={VARI.sininen} sanoo={k > 0.25 ? 'Sanoilla!' : undefined} /><Pelaaja h="onni" vari={VARI.punainen} sanoo={k > 0.55 ? 'Kuvilla!' : undefined} /></div></Rivi>),
    s(N, 'Kummallakin puolella on puhelimessaan oma karttansa. Se näyttää, mitkä kortit toisen puolen pitää löytää.', () => <Rivi vali="gap-12"><Parikartta kartta="a" nimi="Ainon kartta" /><Parikartta kartta="b" nimi="Mikon kartta" /></Rivi>),
    s(T, 'Vihjeitä annetaan vuorotellen: yksi sana ja luku. Toinen puoli arvaa ja vihjeen antajan kartta ratkaisee.', (k) => <Huone mode="koodipari" tv={<Parilauta loydetty={[...(k > 0.5 ? ['Lumi'] : []), ...(k > 0.75 ? ['Hiihto'] : [])]} />} vaki={[{ h: 'aino', vari: VARI.punainen, sanoo: k < 0.45 ? 'Talvi, kaksi!' : undefined }, { h: 'mikko', vari: VARI.sininen, sanoo: k > 0.45 && k < 0.7 ? 'Lumi!' : k > 0.7 ? 'Ja Hiihto.' : undefined }]} />),
    s(T, 'Oikeasta saa jatkaa. Ohi mennyt arvaus päättää vuoron, mutta sama kortti voi silti olla toiselle puolelle oikea.', (k) => <Huone mode="koodipari" tv={<Parilauta loydetty={['Lumi', 'Hiihto', ...(k > 0.7 ? ['Silta'] : [])]} ohi={k > 0.3 ? ['Silta'] : []} />} vaki={[{ h: 'mikko', vari: VARI.sininen, sanoo: k < 0.3 ? 'Olisiko Silta?' : k < 0.55 ? 'Ohi meni.' : undefined }, { h: 'aino', vari: VARI.punainen, sanoo: k > 0.7 ? 'Minulle se oli oikea!' : undefined }]} />),
    s(V, 'Varokaa mustia kortteja: yksikin osuma päättää pelin. Kun vuorot loppuvat, saa vielä arvata ilman vihjeitä.', () => <Rivi vali="gap-14"><Sana vari="#0c1216"><span className="flex items-center gap-3 text-white"><Ikoni n="skull-crossed-bones" className="h-16 w-16" />Kirves</span></Sana><div className="text-[25px]"><Pelaaja h="mikko" ilme="huoli" vari={VARI.sininen} sanoo="Hups…" /></div></Rivi>),
    s(P, 'Voitatte yhdessä, kun kaikki vihreät on löydetty.', () => <Yhdessa kuva="party-popper" teksti="Löydetty" n="12/12" />),
  ],

  samavihje: [
    s(I, 'Yksi yrittää arvata salaisen sanan ja kaikki muut auttavat häntä. Pelaatte samalla puolella.', () => <Rivi vali="gap-10"><div className="text-[24px]"><Pelaaja h="onni" ajattelee="Mikähän sana se on?" rooli="arvaa" /></div><Laatta kuva="hidden" className="w-60">Salainen sana</Laatta>{(['aino', 'mikko', 'ritva'] as const).map((h) => <Hahmo key={h} h={h} ilme="ilo" className="h-44" />)}</Rivi>),
    s(N, 'Muut näkevät sanan puhelimestaan. Arvaaja ei näe sitä, eikä televisio paljasta sitä.', () => <Huone mode="samavihje" tv={<TvTeksti kuva="talk">Onni arvaa. Muut kirjoittavat vihjeen!</TvTeksti>} vaki={[{ h: 'onni', puhelin: <Ruutu kuva="hidden">Odota vihjeitä</Ruutu>, rooli: 'arvaa' }, ...(['aino', 'mikko', 'ritva'] as const).map((h) => ({ h, korosta: true, puhelin: <Ruutu kuva="snowman">Lumiukko</Ruutu> }))]} />),
    s(T, 'Jokainen kirjoittaa vihjeeksi yhden ainoan sanan. Älä näytä sitä muille.', (k) => <Huone vaki={([['aino', 'Porkkana'], ['mikko', 'Talvi'], ['ritva', 'Talvi']] as const).map(([h, x]) => ({ h, puhelin: <><span className="text-[.9em]">Lumiukko</span><Kirjoitus teksti={x} osuus={k * 1.6} /></> }))} />),
    s(V, 'Samanlaiset vihjeet katoavat ennen kuin arvaaja näkee ne. Älä siis kirjoita sitä ilmeisintä.', (k) => <Rivi vali="gap-8">{([['aino', 'Porkkana'], ['mikko', 'Talvi'], ['ritva', 'Talvi']] as const).map(([h, x]) => { const pois = k > 0.45 && x === 'Talvi'; return <div key={h} className="flex flex-col items-center gap-4"><motion.div animate={{ opacity: pois ? 0.25 : 1, rotate: pois ? 8 : 0, y: pois ? 24 : 0 }}><Laatta className="h-36 w-64 !text-4xl"><span className={pois ? 'line-through' : ''}>{x}</span></Laatta></motion.div><Hahmo h={h} ilme={pois ? 'huoli' : 'hymy'} className="h-44" /></div>; })}</Rivi>),
    s(T, 'Arvaaja näkee jäljelle jääneet vihjeet ja sanoo arvauksensa.', (k) => <Rivi vali="gap-14"><Laatta className="h-40 w-72 !text-4xl">Porkkana</Laatta><div className="text-[27px]"><Pelaaja h="onni" {...(k < 0.5 ? { ajattelee: 'Jänis? Vai…' } : { sanoo: 'Lumiukko!' })} /></div></Rivi>),
    s(P, 'Omia pisteitä ei ole. Laskette yhdessä, montako sanaa saatte oikein.', () => <Yhdessa kuva="snowman" teksti="Sanoja oikein" n="5/6" />),
  ],

  ihmissusi: [
    s(I, 'Mökkiin on hiipinyt ihmissusi, joka näyttää aivan tavalliselta pelaajalta. Löytäkää hänet ajoissa!', (k) => <Rivi vali="gap-8">{(['aino', 'mikko', 'ritva', 'onni', 'susanna'] as const).map((h) => <div key={h} className="flex flex-col items-center gap-2"><span className="grid h-28 place-items-center">{k > 0.5 && h === 'ritva' && <Esiin><Kuva n="susi" ikoni="werewolf" className="h-32 w-auto" ikoniin="h-28 w-28 text-[#ffd98a]" /></Esiin>}</span><Hahmo h={h} ilme={h === 'ritva' ? 'juoni' : 'hymy'} className="h-44" /></div>)}</Rivi>),
    s(N, 'Puhelin kertoo salaisen roolin. Tietäjä saa yöllä tietää, onko joku ihmissusi. Saunatonttu suojelee yhtä pelaajaa.', () => <Rivi vali="gap-6">{([['mikko', 'mokkilainen'], ['aino', 'tietaja'], ['onni', 'tonttu'], ['ritva', 'susi']] as const).map(([h, r]) => <div key={h} className="text-[14.6px]"><Pelaaja h={h} korosta={r === 'susi'} puhelin={<Rooliruutu r={r} />} /></div>)}</Rivi>),
    s(T, 'Yöllä kaikki ovat hiljaa ja valitsevat puhelimestaan yhden pelaajan. Kukaan ei voi nähdä, kuka on susi.', (k) => <Huone mode="ihmissusi" tv={<TvTeksti kuva="wolf-howl">Yö. Olkaa aivan hiljaa.</TvTeksti>} vaki={([['aino', ['Mikko', 'Onni', 'Ritva'], 2], ['mikko', ['Aino', 'Onni', 'Ritva'], 1], ['ritva', ['Aino', 'Mikko', 'Onni'], 1], ['onni', ['Aino', 'Mikko', 'Ritva'], 0]] as const).map(([h, r, v]) => ({ h, puhelin: <Kysely rivit={[...r]} valittu={k > 0.45 ? v : undefined} />, ilme: 'mietti' }))} />),
    s(T, 'Aamulla televisio kertoo, kuka löytyi saunan takaa. Sitten keskustellaan ja äänestetään, kuka on ihmissusi.', (k) => <Huone mode="ihmissusi" tv={<TvTeksti kuva={k < 0.45 ? 'sunrise' : 'vote'}>{k < 0.45 ? 'Mikko löytyi saunan takaa!' : 'Kuka on ihmissusi?'}</TvTeksti>} vaki={[{ h: 'aino', sanoo: k > 0.5 ? 'Ritva on epäilyttävän hiljaa.' : undefined }, { h: 'mikko', himmea: true, merkki: 'wood-cabin' }, { h: 'ritva', ilme: 'juoni', sanoo: k > 0.7 ? 'Minäkö? Onnihan se on!' : undefined }, { h: 'onni', ilme: 'huoli' }]} />),
    s(V, 'Älä koskaan näytä puhelintasi muille. Saunan taakse viety ei enää vihjaa, mutta saa yhä veikata.', (k) => <Vertaa k={k} hyva={{ h: 'aino', sanoo: 'Epäilen Ritvaa, koska hän vaihtoi puheenaihetta.', miksi: 'Perustele puhumalla.' }} huono={{ h: 'onni', sanoo: 'Katso vaikka puhelimestani!', miksi: 'Roolit eivät ole enää salaisia.' }} />),
    s(P, 'Mökki voittaa, kun kaikki sudet on löydetty. Sudet voittavat, kun niitä on yhtä monta kuin muita. Voittajat saavat vähintään 200 pistettä.', () => <Rivi vali="gap-16"><Laatta kuva="wood-cabin" className="w-80">Kaikki sudet löytyivät<span className="font-display text-3xl">Mökki voittaa</span></Laatta><Laatta kuva="werewolf" vari="#58cbe0" className="w-80">Susia yhtä monta kuin muita<span className="font-display text-3xl">Sudet voittavat</span></Laatta></Rivi>),
  ],

  pommi: [
    s(I, 'Saunassa tikittää pommi! Purkakaa se yhdessä pelkästään puhumalla, ennen kuin aika loppuu.', () => <Rivi vali="gap-12"><Hahmo h="aino" ilme="huoli" className="h-44" /><motion.div animate={{ rotate: [-4, 4, -4], scale: [1, 1.05, 1] }} transition={{ duration: 0.8, repeat: Infinity }}><Kuva n="pommi" ikoni="time-bomb" className="h-80 w-auto" ikoniin="h-72 w-72 text-[#ffd98a]" /></motion.div><Hahmo h="mikko" ilme="huoli" className="h-56" /></Rivi>),
    s(N, 'Joka toisessa kohdassa puretaan laitteita pareittain. Toinen näkee laitteen ja toisella on ohje.', () => <Huone mode="pommi" tv={<><TvTeksti kuva="stopwatch" /><span className="varjo font-display text-[4em]">4:32</span></>} vaki={[{ h: 'aino', korosta: true, rooli: 'purkaa', puhelin: <Johdot /> }, { h: 'mikko', rooli: 'neuvoo', puhelin: <Ruutu kuva="open-book">Ohje: johdot</Ruutu> }, { h: 'ritva', korosta: true, rooli: 'purkaa', puhelin: <Ruutu kuva="owl">Neljä kuvaa</Ruutu> }, { h: 'onni', rooli: 'neuvoo', puhelin: <Ruutu kuva="open-book">Ohje: kuvat</Ruutu> }]} />),
    s(T, 'Purkaja kertoo, mitä näkee. Pari etsii oikean ohjeen ja sanoo, mitä pitää tehdä.', (k) => <Huone vaki={[{ h: 'aino', puhelin: <Johdot leikattu={k > 0.75 ? 3 : undefined} />, korosta: true, sanoo: k < 0.4 ? 'Neljä johtoa, kaksi keltaista!' : k > 0.75 ? 'Leikattu!' : undefined }, { h: 'mikko', puhelin: <Ruutu kuva="open-book">Kaksi keltaista? Leikkaa viimeinen keltainen.</Ruutu>, sanoo: k > 0.4 && k < 0.75 ? 'Leikkaa viimeinen keltainen!' : undefined }]} />),
    s(T, 'Joka toinen kohta on koko porukan yhteinen. Esimerkiksi oman vivun väri näkyy aina jonkun toisen puhelimessa.', (k) => <Huone mode="pommi" tv={<TvTeksti kuva="lever">Kääntäkää vivut oikeille väreille</TvTeksti>} vaki={([['aino', 'Mikko: sininen', 'Mikko, sininen!'], ['mikko', 'Ritva: punainen', undefined], ['ritva', 'Onni: vihreä', 'Onni, vihreä!'], ['onni', 'Aino: keltainen', undefined]] as const).map(([h, x, puhe], i) => ({ h, korosta: true, puhelin: <Ruutu kuva="lever">{x}</Ruutu>, sanoo: puhe && (i < 2 ? k < 0.5 : k >= 0.5) ? puhe : undefined }))} />),
    s(V, 'Älkää näyttäkö puhelimia toisillenne. Virhe vie 15 sekuntia ja kolmannesta virheestä pommi pamahtaa.', (k) => <Vertaa k={k} hyva={{ h: 'ritva', sanoo: 'Minkä värinen on alin johto?', miksi: 'Kysykää, jos jokin jää epäselväksi.' }} huono={{ h: 'onni', sanoo: 'Näytä, minä katson!', miksi: 'Pommi puretaan vain puhumalla.' }} />),
    s(P, 'Kun kuusi kohtaa on purettu, pommi on vaaraton. Voitatte tai häviätte kaikki yhdessä.', (k) => (k < 0.55 ? <Rivi vali="gap-6">{[0, 1, 2, 3, 4, 5].map((i) => <motion.span key={i} animate={{ backgroundColor: k > (i + 1) * 0.08 ? '#8fd6b4' : '#ffffff22', scale: k > (i + 1) * 0.08 ? 1.08 : 1 }} className="grid h-32 w-32 place-items-center rounded-3xl text-muste">{k > (i + 1) * 0.08 && <Tulos ok className="h-20 w-20" />}</motion.span>)}</Rivi> : <Yhdessa kuva="unlit-bomb" teksti="Pommeja purettu" n="1/1" />)),
  ],

  aalto: [
    s(I, 'Pelaajat jaetaan pareiksi. Pari yrittää päätyä samaan sanaan puhumatta lainkaan.', () => <Rivi vali="gap-24">{([['aino', 'mikko'], ['ritva', 'onni']] as const).map(([a, b]) => <div key={a} className="flex items-end gap-4"><Hahmo h={a} className="h-48" /><Ikoni n="sound-waves" className="mb-12 h-24 w-24 text-accent" /><Hahmo h={b} className="h-48" /></div>)}</Rivi>),
    s(T, 'Ensin kumpikin kirjoittaa yhtä aikaa minkä tahansa sanan.', (k) => <Huone vaki={[{ h: 'aino', puhelin: <Kirjoitus teksti="Kissa" osuus={k * 2} /> }, { h: 'mikko', puhelin: <Kirjoitus teksti="Meri" osuus={k * 2} /> }]} />),
    s(N, 'Sanat paljastuvat kummallekin ja televisioon.', () => <Huone mode="aalto" tv={<div className="flex items-center gap-[1em]"><span className="rounded-[.5em] bg-paperi px-[.8em] py-[.5em] text-[2em] text-muste">Kissa</span><span className="rounded-[.5em] bg-paperi px-[.8em] py-[.5em] text-[2em] text-muste">Meri</span></div>} vaki={[{ h: 'aino', puhelin: <Ruutu>Kissa<br />Meri</Ruutu> }, { h: 'mikko', puhelin: <Ruutu>Kissa<br />Meri</Ruutu> }]} />),
    s(T, 'Sitten kumpikin miettii, mikä sana on niiden kahden välissä. Samaa jatketaan, kunnes sanat osuvat yhteen.', (k) => <Rivi vali="gap-10"><div className="text-[23px]"><Pelaaja h="aino" {...(k < 0.6 ? { ajattelee: 'Kissa ja meri…' } : { ilme: 'ilo', juhla: true })} /></div><div className="flex flex-col items-center gap-4"><div className="flex items-center gap-5"><Sana>Kissa</Sana><Sana>Meri</Sana></div><Ikoni n="think" className="h-16 w-16 text-accent" />{k > 0.6 && <div className="flex gap-5"><Sana vari={VARI.punainen}>Kala</Sana><Sana vari={VARI.punainen}>Kala</Sana></div>}</div><div className="text-[23px]"><Pelaaja h="mikko" {...(k < 0.6 ? { ajattelee: 'Meri ja kissa…' } : { ilme: 'ilo', juhla: true })} /></div></Rivi>),
    s(V, 'Ei puhetta, eleitä eikä vihjeitä. Jo käytettyä sanaa ei voi kirjoittaa uudelleen.', (k) => <Vertaa k={k} hyva={{ h: 'aino', sanoo: '…', miksi: 'Katso vain sanoja ja mieti, mitä parisi miettii.' }} huono={{ h: 'onni', sanoo: 'Laita se, mikä ui!', miksi: 'Vihjaaminen vie ilon pelistä.' }} />),
    s(P, 'Mitä vähemmillä yrityksillä sanat osuvat yhteen, sitä enemmän pari saa pisteitä. Yrityksiä on enintään seitsemän.', (k) => <Rivi vali="gap-3">{[150, 120, 100, 80, 60, 40, 20].map((n, i) => <div key={n} className="flex w-32 flex-col items-center gap-2"><span className="text-xl font-bold">{i + 1}. yritys</span><motion.span animate={{ height: k > i * 0.08 ? n * 1.6 + 40 : 30 }} className="grid w-28 place-items-center rounded-2xl bg-accent font-display text-3xl font-extrabold text-muste">{n}</motion.span></div>)}</Rivi>),
  ],

  kolme: [
    s(I, 'Samat sanat pelataan kolme kertaa, joka kerta vaikeammalla tavalla. Kaikki ovat samalla puolella.', (k) => <Rivi vali="gap-8">{([['conversation', 'Selitä vapaasti'], ['lips', 'Sano yksi sana'], ['drama-masks', 'Esitä ilman ääntä']] as const).map(([kuva, x], i) => <Laatta key={x} kuva={kuva} himmea={k < i * 0.25} className="h-72 w-72"><span className="font-display text-4xl">{i + 1}.</span>{x}</Laatta>)}</Rivi>),
    s(N, 'Vain selittäjä näkee sanan puhelimestaan. Muut arvaavat ääneen.', () => <Huone mode="kolme" tv={<TvTeksti kuva="public-speaker">Ritva selittää, muut arvaavat!</TvTeksti>} vaki={[{ h: 'ritva', korosta: true, rooli: 'selittää', puhelin: <Ruutu kuva="lighthouse">Majakka</Ruutu> }, { h: 'aino', ilme: 'mietti' }, { h: 'mikko', ilme: 'mietti' }, { h: 'onni', ilme: 'mietti' }]} />),
    s(T, 'Ensimmäisellä kierroksella sanan saa selittää omin sanoin.', (k) => <Rivi vali="gap-12"><div className="text-[24px]"><Pelaaja h="ritva" puhelin={<Ruutu kuva="lighthouse">Majakka</Ruutu>} sanoo="Korkea torni meren rannalla ja sen valo auttaa laivoja!" /></div><div className="text-[24px]"><Pelaaja h="onni" sanoo={k > 0.6 ? 'Majakka!' : undefined} ilme={k > 0.6 ? 'ilo' : 'mietti'} /></div></Rivi>),
    s(T, 'Toisella kierroksella samat sanat selitetään vain yhdellä sanalla. Muistelkaa ensimmäistä kierrosta!', (k) => <Rivi vali="gap-12"><div className="text-[24px]"><Pelaaja h="ritva" puhelin={<Ruutu kuva="lighthouse">Majakka</Ruutu>} sanoo="Torni!" /></div><div className="text-[24px]"><Pelaaja h="aino" sanoo={k > 0.55 ? 'Se oli majakka!' : undefined} ajattelee={k > 0.25 && k <= 0.55 ? 'Mitä tornia äsken…' : undefined} /></div></Rivi>),
    s(T, 'Kolmannella kierroksella ne esitetään ilman ääntä.', (k) => <Rivi vali="gap-12"><div className="text-[24px]"><Pelaaja h="ritva" puhelin={<Ruutu kuva="lighthouse">Majakka</Ruutu>} ilme="mietti" esittaa /></div><div className="text-[24px]"><Pelaaja h="mikko" sanoo={k > 0.6 ? 'Majakka taas!' : undefined} ilme={k > 0.6 ? 'ilo' : 'mietti'} /></div></Rivi>),
    s(T, 'Kun aika loppuu, seuraava selittäjä jatkaa samasta pakasta. Jos pakka tyhjenee ensin, sama selittäjä aloittaa uuden kierroksen jäljellä olevalla ajalla.', (k) => <Rivi vali="gap-10"><Laatta kuva="stopwatch" className="h-72 w-80">Aika loppui: seuraava jatkaa</Laatta><Laatta kuva="card-pick" himmea={k < 0.45} className="h-72 w-80">Pakka tyhjeni: sama jatkaa</Laatta></Rivi>),
    s(V, 'Selittäjä ei saa sanoa itse sanaa eikä sen osaa. Vaikean sanan voi ohittaa.', (k) => <Vertaa k={k} hyva={{ h: 'ritva', sanoo: 'Tämä ohjaa laivoja.', miksi: 'Kuvaile asiaa toisilla sanoilla.' }} huono={{ h: 'onni', sanoo: 'Se on maja ja kka!', miksi: 'Sanan osia ei saa sanoa.' }} />),
    s(P, 'Yritätte yhdessä tyhjentää koko pakan joka kierroksella. Omia pisteitä ei ole.', () => <Yhdessa kuva="card-pick" teksti="Sanoja arvattu" n="25/27" />),
  ],

  sammakko: [
    s(I, 'Pöydässä on herkkuja, mutta osa niistä on taiottu. Jos otat taiotun herkun, muutut sammakoksi.', (k) => <Rivi vali="gap-12"><div className="text-[26px]"><Pelaaja h="aino" ilme="mietti" ajattelee="Minkä uskallan ottaa?" /></div><Herkkupoyta taika={k > 0.45 ? 4 : undefined} className="w-[25rem]" />{k > 0.7 ? <Esiin><Sammakko className="h-56 w-56" /></Esiin> : <span className="w-56" />}</Rivi>),
    s(T, 'Ensin jokainen taikoo puhelimestaan salaa yhden herkun.', (k) => <Lahikuva h="onni" puhelin={<Herkkupoyta taika={k > 0.45 ? 1 : undefined} className="w-full" />}><Pelaaja h="onni" ilme="juoni" ajattelee={k < 0.45 ? 'Minkähän taikoisin?' : 'Hihii, donitsi!'} /></Lahikuva>),
    s(N, 'Kaikki näkevät herkut, mutta vain sinä näet oman taikasi.', () => <Huone mode="sammakko" tv={<Herkkupoyta className="w-[17em]" />} vaki={([['aino', 7], ['mikko', 4], ['ritva', 2], ['onni', 1]] as const).map(([h, taika]) => ({ h, korosta: true, puhelin: <Herkkupoyta taika={taika} className="w-full" /> }))} />),
    s(T, 'Sitten herkkuja otetaan vuorotellen. Jos kukaan ei ollut taikonut herkkua, olet turvassa.', (k) => <Lahikuva h="aino" puhelin={<Herkkupoyta valittu={k > 0.35 ? 0 : undefined} className="w-full" />}><Pelaaja h="aino" ilme={k > 0.6 ? 'ilo' : 'mietti'} sanoo={k > 0.6 ? 'Nam, mansikka!' : undefined} /></Lahikuva>),
    s(T, 'Taiotusta herkusta tulee sammakko. Silloin vanhat taiat raukeavat ja kaikki taikovat uuden herkun, myös sammakot.', (k) => <Rivi vali="gap-14"><div className="flex flex-col items-center gap-3 text-2xl font-extrabold">{k < 0.25 ? <Hahmo h="mikko" className="h-56" /> : <Esiin><Sammakko className="h-56 w-56" /></Esiin>}Mikko</div><Herkku n="donitsi" className="h-36 w-36" />{k > 0.6 && <Esiin><Laatta kuva="magic-hat" className="w-64">Kaikki taikovat uudestaan</Laatta></Esiin>}</Rivi>),
    s(V, 'Älä kerro, minkä herkun taioit.', (k) => <Vertaa k={k} hyva={{ h: 'ritva', sanoo: 'Ota ihan mikä vain!', miksi: 'Taika pysyy salassa.' }} huono={{ h: 'onni', sanoo: 'Älä ota donitsia!', miksi: 'Kaikki tietävät taian.' }} />),
    s(P, 'Viimeinen, joka ei ole sammakko, voittaa ja saa 100 pistettä. Muut saavat sitä enemmän, mitä pidempään he välttivät taiat.', (k) => <Rivi vali="gap-12">{([['Mikko', 0], ['Onni', 30], ['Ritva', 70]] as const).map(([nimi, p]) => <div key={nimi} className="flex flex-col items-center gap-2 text-2xl font-extrabold"><Sammakko className="h-36 w-36" />{nimi}<span className="font-display text-3xl text-accent">{p}</span></div>)}<div className="flex flex-col items-center gap-2 text-2xl font-extrabold"><Hahmo h="aino" ilme="ilo" className="h-56" />Aino{k > 0.3 && <Esiin><span className="font-display text-5xl text-accent">100</span></Esiin>}</div></Rivi>),
  ],

  hukkasana: [
    s(I, 'Kylä etsii salaista sanaa kysymällä. Joukossa on hukka, joka tietää sanan ja johtaa muita harhaan.', (k) => <Rivi vali="gap-8">{(['aino', 'mikko', 'ritva', 'onni', 'susanna'] as const).map((h) => <div key={h} className="flex flex-col items-center gap-2"><span className="grid h-28 place-items-center">{k > 0.5 && h === 'mikko' && <Esiin><Kuva n="hukka" ikoni="werewolf" className="h-32 w-auto" ikoniin="h-28 w-28 text-[#ffd98a]" /></Esiin>}</span><Hahmo h={h} ilme={h === 'mikko' ? 'juoni' : 'mietti'} className="h-44" /></div>)}</Rivi>),
    s(N, 'Puhelin kertoo salaisen roolin. Hukka ja tietäjä näkevät sanan, kyläläiset eivät.', () => <Rivi vali="gap-6">{([['aino', 'kylalainen'], ['mikko', 'hukka'], ['ritva', 'tietaja'], ['onni', 'kylalainen']] as const).map(([h, r]) => <div key={h} className="text-[14.6px]"><Pelaaja h={h} korosta={r !== 'kylalainen'} puhelin={<><Kuva n={HUKKAROOLIT[r].oma} ikoni={HUKKAROOLIT[r].kuva} className="h-[4.6em] w-auto" ikoniin="h-[4em] w-[4em]" /><span>{HUKKAROOLIT[r].nimi}</span>{r !== 'kylalainen' && <span className="rounded-[.4em] bg-paperi px-[.5em] text-muste">Majakka</span>}</>} /></div>)}</Rivi>),
    s(T, 'Yksi on kylänvanhin. Hän valitsee sanan ja vastaa kysymyksiin puhelimestaan. Hänelläkin on salainen rooli.', (k) => <Huone mode="hukkasana" tv={k < 0.5 ? <><Kuva n="kylanvanhin" ikoni="crown" className="h-[10em] w-auto" ikoniin="h-[5em] w-[5em]" /><TvTeksti>Kysykää Susannalta!</TvTeksti></> : <Esiin><span className="flex items-center gap-[.25em] rounded-[.4em] bg-[#8bd36b] px-[.5em] font-display text-[4em] text-muste"><Kuva n="kylla" ikoni="high-five" className="h-[1.1em] w-auto" />Kyllä</span></Esiin>} vaki={[{ h: 'susanna', korosta: true, rooli: 'vastaa', puhelin: <Lista rivit={['Kyllä', 'Ei', 'Ehkä']} valittu={k > 0.45 ? 0 : undefined} /> }, { h: 'aino', sanoo: 'Onko se iso?' }, { h: 'mikko', ilme: 'juoni' }, { h: 'onni', ilme: 'mietti' }]} />),
    s(T, 'Muut kysyvät ääneen vapaassa järjestyksessä ja arvaavat sanaa, kunnes aika loppuu.', (k) => <Rivi vali="gap-10"><div className="text-[23px]"><Pelaaja h="ritva" sanoo={k < 0.5 ? 'Auttaako se laivoja?' : undefined} /></div><Laatta kuva="stopwatch" className="w-56">{k < 0.5 ? '2:10' : '1:55'}</Laatta><div className="text-[23px]"><Pelaaja h="onni" sanoo={k > 0.55 ? 'Majakka!' : undefined} ilme={k > 0.55 ? 'ilo' : 'mietti'} /></div></Rivi>),
    s(T, 'Jos sana löytyy, hukka saa vielä yhden mahdollisuuden. Hän voittaa, jos hän arvaa, kuka on tietäjä.', (k) => <Rivi vali="gap-12"><div className="text-[23px]"><Pelaaja h="mikko" ilme="juoni" puhelin={<Lista kysymys="Kuka on tietäjä?" rivit={['Aino', 'Ritva', 'Onni']} valittu={k > 0.5 ? 1 : undefined} />} /></div><div className="text-[23px]"><Pelaaja h="ritva" ilme={k > 0.6 ? 'huoli' : 'hymy'} merkki={k > 0.6 ? 'crystal-ball' : undefined} /></div></Rivi>),
    s(T, 'Jos sana jää löytymättä, kaikki äänestävät. Kylä voittaa, jos hukka saa eniten ääniä.', (k) => <Huone mode="hukkasana" tv={<TvTeksti kuva="vote">Kuka on hukka?</TvTeksti>} vaki={([['aino', ['Mikko', 'Onni', 'Ritva'], 0], ['mikko', ['Aino', 'Onni', 'Ritva'], 1], ['ritva', ['Aino', 'Mikko', 'Onni'], 1], ['onni', ['Aino', 'Mikko', 'Ritva'], 1]] as const).map(([h, r, v]) => ({ h, puhelin: <Lista rivit={[...r]} valittu={k > 0.45 ? v : undefined} />, ilme: h === 'mikko' ? 'huoli' : 'mietti' }))} />),
    s(V, 'Tietäjä ei saa auttaa liian selvästi, koska hukka etsii häntä koko ajan.', (k) => <Vertaa k={k} hyva={{ h: 'ritva', sanoo: 'Näkyykö se pimeässä?', miksi: 'Vihjaa oikeaan suuntaan kysymyksellä.' }} huono={{ h: 'onni', sanoo: 'Onko se majakka? Kokeillaan!', miksi: 'Hukka arvaa heti, että olet tietäjä.' }} />),
    s(P, 'Voittaneen puolen jokainen pelaaja saa 100 pistettä.', () => <Rivi vali="gap-16"><Laatta kuva="wood-cabin" className="w-80">Kylä voittaa<span className="font-display text-5xl">+100</span></Laatta><Laatta kuva="werewolf" vari="#58cbe0" className="w-80">Hukka voittaa<span className="font-display text-5xl">+100</span></Laatta></Rivi>),
  ],

  vaisto: [
    s(I, 'Saatte numerokortteja yhdestä sataan. Ne lasketaan samaan pinoon pienimmästä suurimpaan, puhumatta sanaakaan.', (k) => <Rivi vali="gap-8">{[7, 23, 48, 81].map((n, i) => <span key={n} className="grid h-64 w-44 place-items-center">{k > i * 0.2 && <Esiin><Kortti n={n} className="text-[8.5rem]" /></Esiin>}</span>)}</Rivi>),
    s(N, 'Jokainen näkee vain omat korttinsa. Televisio näyttää, mikä kortti on pinossa päällimmäisenä.', () => <Huone mode="vaisto" tv={<Kortti n={12} className="text-[8em]" />} vaki={([['aino', 23], ['mikko', 48], ['ritva', 81], ['onni', 35]] as const).map(([h, n]) => ({ h, korosta: true, puhelin: <Kortti n={n} className="text-[4em]" /> }))} />),
    s(T, 'Vuoroja ei ole. Odota hetki ja laske korttisi, kun uskot sen olevan pienin jäljellä oleva.', (k) => <Huone mode="vaisto" tv={<Kortti n={k < 0.4 ? 12 : k < 0.75 ? 23 : 35} className="text-[8em]" />} vaki={[{ h: 'aino', puhelin: k < 0.4 ? <Kortti n={23} className="text-[4em]" /> : <Ruutu kuva="high-five">Laskettu</Ruutu>, ajattelee: k < 0.4 ? 'Nyt minä!' : undefined }, { h: 'mikko', puhelin: <Kortti n={48} className="text-[4em]" />, ajattelee: k < 0.75 ? 'Ei vielä…' : undefined }, { h: 'onni', puhelin: k < 0.75 ? <Kortti n={35} className="text-[4em]" /> : <Ruutu kuva="high-five">Laskettu</Ruutu> }]} />),
    s(T, 'Jos jollakin oli vielä pienempi kortti, menetätte yhden elämän ja pienemmät kortit lähtevät pois.', (k) => <Rivi vali="gap-12"><div className="text-[23px]"><Pelaaja h="mikko" ilme={k > 0.45 ? 'huoli' : 'hymy'} puhelin={<Kortti n={48} className="text-[4em]" />} /></div><Laatta kuva="heart-beats" himmea={k < 0.45} className="w-64">Yksi elämä pois</Laatta><div className="text-[23px]"><Pelaaja h="onni" ilme="huoli" puhelin={<Kortti n={35} himmea={k > 0.45} className="text-[4em]" />} /></div></Rivi>),
    s(T, 'Vaikeassa paikassa voi ehdottaa tähteä. Jos kaikki haluavat sitä, jokaisen pienin kortti lähtee pois.', (k) => <Huone mode="vaisto" tv={<><Kuva n="tahti" ikoni="round-star" className="h-[7em] w-auto" ikoniin="h-[5em] w-[5em]" /><TvTeksti>{k < 0.5 ? '1/4 haluaa käyttää tähden' : '4/4 haluaa käyttää tähden'}</TvTeksti></>} vaki={([['aino', 50], ['mikko', 52], ['ritva', 53], ['onni', 55]] as const).map(([h, n]) => ({ h, puhelin: <Kortti n={n} himmea={k > 0.65} className="text-[4em]" />, merkki: k > 0.45 || h === 'aino' ? 'round-star' : undefined, ilme: 'mietti' }))} />),
    s(V, 'Älä puhu, näytä sormilla tai kerro, onko korttisi suuri vai pieni.', (k) => <Vertaa k={k} hyva={{ h: 'ritva', sanoo: '…', miksi: 'Odottaminen kertoo jo paljon.' }} huono={{ h: 'onni', sanoo: 'Minulla on tosi iso!', miksi: 'Silloin järjestystä ei tarvitse aistia.' }} />),
    s(P, 'Joka tasolla jokainen saa yhden kortin enemmän. Montako tasoa pääsette yhdessä?', () => <Yhdessa kuva="brain" teksti="Tasoja läpäisty" n="6/8" />),
  ],

  kuutamo: tikkiEsittely('kuutamo', {
    idea: 'Lennätte raketilla kuuhun ja takaisin. Kaikki ovat samalla puolella ja jokaisella on oma tehtävä.', laatat: ['Lähtölaskenta', 'Kuuhun!'],
    omaksi: 'Tehtävä on kortti, joka sinun on voitettava itsellesi. Se koskee vain sinua, mutta muut voivat auttaa.',
    tehtavat: [tehtava('k5'), tehtava('s8')],
    valtti: 'Raketti voittaa kaikki värit. Sen saa lyödä vain, jos aloittajan väriä ei ole.', hyva: 'Voisin ottaa tuon keltaisen.', tulos: 'Matkoja onnistui',
  }),

  syvyys: tikkiEsittely('syvyys', {
    idea: 'Sukellatte kotijärven pohjaan. Kaikki ovat samalla puolella ja jokaisella on oma tehtävä.', laatat: ['Laiturin alla', 'Kohti syvää'],
    omaksi: 'Tehtävä koskee vain sitä, joka sen ottaa. Yhden on voitettava jokin kortti ja toinen ei saa voittaa yhtään punaista.',
    tehtavat: [tehtava('k5'), { id: 'eimaata', ehto: { t: 'eimaata', maat: ['p'] }, tila: 'auki' }],
    valtti: 'Sukellusvene voittaa kaikki värit. Sen saa lyödä vain, jos aloittajan väriä ei ole.', hyva: 'Voisin ottaa tuon keltaisen.', tulos: 'Sukelluksia onnistui',
  }),

  saanto: [
    s(I, 'Kaikki muut noudattavat samaa salaista sääntöä, kun he vastaavat. Yksi yrittää päätellä, mikä sääntö on.', () => <Rivi vali="gap-10"><div className="text-[24px]"><Pelaaja h="ritva" ajattelee="Mitä outoa noissa vastauksissa on?" rooli="arvaa" /></div><Laatta kuva="secret-book" className="w-60">Salainen sääntö</Laatta>{(['aino', 'mikko', 'onni'] as const).map((h) => <Hahmo key={h} h={h} ilme="juoni" className="h-44" />)}</Rivi>),
    s(N, 'Muut näkevät säännön puhelimestaan. Arvaaja ei näe sitä.', () => <Huone mode="saanto" tv={<TvTeksti kuva="conversation">Ritva kysyy mitä vain</TvTeksti>} vaki={[{ h: 'ritva', rooli: 'arvaa', puhelin: <Ruutu kuva="think">Kysy ja vertaa vastauksia</Ruutu> }, ...(['aino', 'mikko', 'onni'] as const).map((h) => ({ h, korosta: true, puhelin: <Ruutu kuva="wooden-chair">Vastaa kuin vasemmalla istuva</Ruutu> }))]} />),
    s(T, 'Arvaaja kysyy mitä vain. Vastaa ihan tavallisella äänellä, mutta noudata sääntöä. Tässä Onni vastaa kuin vieressä istuva Mikko.', (k) => <Huone vaki={[{ h: 'ritva', sanoo: k < 0.45 ? 'Onni, juotko sinä kahvia?' : undefined, ilme: 'puhuu' }, { h: 'onni', sanoo: k > 0.45 ? 'Kolme kuppia joka aamu.' : undefined }, { h: 'mikko', ilme: k > 0.45 ? 'juoni' : 'hymy' }]} />),
    s(T, 'Vertaa vastauksia. Kenen suulla he puhuvat? Puhuvatko he totta? Vastaavatko he siihen, mitä kysyit?', (k) => <Rivi vali="gap-8"><div className="text-[23px]"><Pelaaja h="ritva" ajattelee={k > 0.65 ? 'Onni ei juo kahvia, mutta Mikko juo!' : 'Hmm…'} /></div>{([['conversation', 'Kenen suulla?'], ['scales', 'Onko se totta?'], ['bullseye', 'Vastattiinko kysymykseen?']] as const).map(([kuva, x], i) => <Laatta key={x} kuva={kuva} himmea={k < 0.15 + i * 0.2} className="h-60 w-60">{x}</Laatta>)}</Rivi>),
    s(V, 'Älä vihjaa sääntöä ilmeillä tai äänensävyllä. Vastaa niin kuin vastaus olisi ihan normaali.', (k) => <Vertaa k={k} hyva={{ h: 'onni', sanoo: 'Kolme kuppia joka aamu.', miksi: 'Tyyni ja tavallinen vastaus.' }} huono={{ h: 'aino', sanoo: 'Hihii, Mikko sanoisi että kolme!', miksi: 'Sääntö paljastui heti.' }} />),
    s(T, 'Arvaaja sanoo arvauksensa ääneen ja muut merkitsevät puhelimesta, osuiko se. Arvauksia on kolme.', (k) => <Huone mode="saanto" tv={<TvTeksti kuva="talk">Ritva arvaa ääneen</TvTeksti>} vaki={[{ h: 'ritva', rooli: 'arvaa', ilme: k > 0.7 ? 'ilo' : 'puhuu', sanoo: k > 0.12 ? 'Kaikki vastaavat kuin vasemmalla istuva!' : undefined }, ...(['aino', 'mikko', 'onni'] as const).map((h, i) => ({ h, korosta: k > 0.5 + i * 0.1, puhelin: <Kysely rivit={['Oikein', 'Väärin']} valittu={k > 0.5 + i * 0.1 ? 0 : undefined} /> }))]} />),
    s(P, 'Pelaatte yhdessä: montako sääntöä saatte selville? Arvaaja vaihtuu joka kierroksella.', () => <Yhdessa kuva="secret-book" teksti="Sääntöjä selvitetty" n="2/3" />),
  ],
};

// Sama loppukohtaus peleihin, joissa lisäpisteet ovat käytössä
for (const mode of [...TUPLAPELIT, 'huijari'] as LeiriModeId[]) {
  const tupla = TUPLAPELIT.includes(mode);
  ESITTELYT[mode].push(
    s(P, `Tehtävän ainoa paras saa ${YKSIN_PARAS} lisää. Kun olet parhaiden joukossa monta kertaa peräkkäin, lisä kasvaa joka kerta.${tupla ? ' Viimeisestä tehtävästä saa tuplapisteet, joten peli on auki loppuun asti.' : ''}`, (k) => (
      <Rivi vali="gap-10">
        <Esiin><Laatta kuva="trophy" className="w-64"><span>Yksin paras</span><span className="font-display text-5xl">+{YKSIN_PARAS}</span></Laatta></Esiin>
        {k > 0.3 && <Esiin><Laatta kuva="campfire" className="w-64"><span>Putki</span><span className="font-display text-4xl">+{PUTKI}, +{PUTKI * 2}…</span></Laatta></Esiin>}
        {tupla && k > 0.6 && <Esiin><Laatta kuva="checkered-flag" className="w-64"><span>Viimeinen tehtävä</span><span className="font-display text-5xl">× 2</span></Laatta></Esiin>}
      </Rivi>
    )),
  );
}

export type { PelaajaTiedot };
