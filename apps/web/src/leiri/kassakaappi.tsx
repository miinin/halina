import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { KAAPPI_PITUUS, KAAPPIKUVAT, type Kaappimerkki } from '@halina/engine';
import { Kasvot } from '../components/ui.tsx';
import { Kuva, type KuvaNimi } from './kuvat.tsx';
import { Nappi } from './osat.tsx';
import { Ohje, Otsikko, Pilleri, Rasti, Tehtava, type C } from './palikat.tsx';
import { Iso, Kehote, Merkki, Pieni, Vihje, type LeiriCtx } from './puhelinosat.tsx';

/** Kassakaappi: televisio ja puhelin. Säännöt: packages/engine/src/modes/leiri/kassakaappi.ts */
interface Rivi { oikein: number; vaarin: number; k?: number[]; merkit?: Kaappimerkki[] }

const OMAT: KuvaNimi[] = ['koodi-avain', 'koodi-sieni', 'koodi-kala', 'koodi-tahti', 'koodi-kuu', 'koodi-omena', 'koodi-ankkuri', 'koodi-kynttila'];
/** Jokaisella kuvalla on oma väri, joten ne erottaa vilkaisulla. Siluetti näkyy, kunnes oma kuva on tuotu. */
const VARIT = ['#a8741a', '#b23a2e', '#25688f', '#b98a10', '#3d5a73', '#3f7d3a', '#1f5f66', '#c0602a'];
export const KoodiKuva = ({ i, className = 'h-10 w-10' }: { i: number; className?: string }) => (
  <span role="img" aria-label={KAAPPIKUVAT[i].n} className={`grid shrink-0 grid-cols-[100%] grid-rows-[100%] place-items-center rounded-[22%] bg-paperi ${className}`} style={{ color: VARIT[i] }}><Kuva n={OMAT[i]} ikoni={KAAPPIKUVAT[i].pic} className="h-[84%] w-[84%]" /></span>
);
const Nuolet = ({ className }: { className: string }) => <svg viewBox="0 0 32 32" aria-hidden className={className}><path d="M4 11h20l-6-6M28 21H8l6 6" fill="none" stroke="currentColor" strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" /></svg>;

/** Lamppu: vihreä ja väkänen = oikealla paikalla, keltainen ja nuolet = väärällä paikalla, tumma = ei koodissa. */
export const Lamppu = ({ m, className = 'h-6 w-6' }: { m: Kaappimerkki; className?: string }) => (
  <span className={`grid shrink-0 place-items-center rounded-full ${m === 'o' ? 'bg-[#4fc27f] text-[#0c2a1a]' : m === 'v' ? 'bg-accent text-[#3a2700]' : 'bg-black/45 ring-2 ring-white/35 ring-inset'} ${className}`}>{m === 'o' ? <Rasti className="h-[68%] w-[68%]" /> : m === 'v' ? <Nuolet className="h-[68%] w-[68%]" /> : null}</span>
);
const lamput = (r: Rivi): Kaappimerkki[] => [...Array<Kaappimerkki>(r.oikein).fill('o'), ...Array<Kaappimerkki>(r.vaarin).fill('v'), ...Array<Kaappimerkki>(Math.max(0, KAAPPI_PITUUS - r.oikein - r.vaarin)).fill('x')];
export const Lamput = ({ r, koko, className = '' }: { r: Rivi; koko?: string; className?: string }) => <span role="img" aria-label={`Oikealla paikalla ${r.oikein}, väärällä paikalla ${r.vaarin}`} className={`flex gap-1.5 ${className}`}>{lamput(r).map((m, i) => <Lamppu key={i} m={m} className={koko} />)}</span>;
const Selite = () => (
  <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 rounded-full bg-black/40 px-7 py-2 text-lg font-bold @3xl:text-2xl">
    <span className="flex items-center gap-2.5"><Lamppu m="o" className="h-7 w-7 @3xl:h-9 @3xl:w-9" />Oikea kuva, oikea paikka</span><span className="flex items-center gap-2.5"><Lamppu m="v" className="h-7 w-7 @3xl:h-9 @3xl:w-9" />Oikea kuva, väärä paikka</span>
  </div>
);

// ---------- televisio ----------

function Kortisto({ c, children }: { c: C; children: (u: string) => ReactNode }) {
  const { v, g } = c;
  return (
    <ul className="flex max-w-[94rem] flex-wrap justify-center gap-4 @3xl:gap-6">
      {(v.murtajat as string[]).filter((u) => g.players[u]).map((u) => {
        const auki = (v.avasi as string[] | undefined)?.includes(u);
        return <li key={u} className={`flex flex-col items-center gap-3 rounded-3xl bg-black/50 px-5 py-4 ${auki ? 'ring-4 ring-good' : ''}`}><span className="flex max-w-72 items-center gap-2.5 text-xl font-extrabold @3xl:text-3xl"><Kasvot id={g.players[u].avatar} /><span className="truncate">{g.players[u].name}</span></span>{children(u)}</li>;
      })}
    </ul>
  );
}

function ArvausTv({ c }: { c: C }) {
  const { v } = c;
  const rivit = v.rivit as Record<string, Rivi[]>;
  const n = (v.murtajat as string[]).length;
  // isolla porukalla ruutuun mahtuu viimeisin kokeilu jokaiselta
  const nakyvat = n > 6 ? 1 : n > 4 ? 3 : 8;
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-4"><Otsikko pieni>{v.kaksin ? 'Avaa toisen kassakaappi' : 'Kaikki murtavat samaa kaappia'}</Otsikko><Pilleri>Yritys {v.kierros + 1}/{v.yrityksia}</Pilleri></div>
      <Kortisto c={c}>{(u) => (
        <span className="flex min-w-60 flex-col items-center gap-2 @3xl:min-w-64">
          {!rivit[u]?.length && <span className="py-6 text-lg font-semibold text-white/80 @3xl:text-2xl">Ensimmäinen yritys</span>}
          {rivit[u]?.slice(-nakyvat).map((r, i) => <span key={i} className="flex items-center gap-4">{r.k && <span className="flex gap-1.5">{r.k.map((x, j) => <KoodiKuva key={j} i={x} className="h-9 w-9 @3xl:h-[min(3.4rem,calc(var(--tvh,1vh)*5))] @3xl:w-[min(3.4rem,calc(var(--tvh,1vh)*5))]" />)}</span>}<Lamput r={r} koko="h-7 w-7 @3xl:h-9 @3xl:w-9" /></span>)}
        </span>
      )}</Kortisto>
      <Selite />
    </>
  );
}

const Koodi = ({ k, koko }: { k: number[]; koko: string }) => <span className="flex gap-2.5">{k.map((x, i) => <motion.span key={i} initial={{ rotateY: 90 }} animate={{ rotateY: 0 }} transition={{ duration: 0.25, delay: 0.15 + i * 0.3 }}><KoodiKuva i={x} className={koko} /></motion.span>)}</span>;

export function KaappiTv({ c }: { c: C }) {
  const { v, g } = c;
  const nimi = (u: string) => g.players[u]?.name ?? '';
  switch (v.kind) {
    case 'l-kaappi-koodi':
      return <Tehtava peli="kaappi" kuva="padlock" otsikko="Keksikää toisillenne koodi">Valitkaa puhelimesta neljä eri kuvaa. Toinen yrittää murtaa kaappisi.</Tehtava>;
    case 'l-kaappi-auki': {
      const avasi = v.avasi as string[];
      const uids = v.murtajat as string[];
      return (
        <>
          <Otsikko>{avasi.length ? (avasi.length === 1 ? <>{nimi(avasi[0])} sai kaapin auki!</> : v.kaksin ? 'Molemmat kaapit aukesivat!' : 'Kaappi aukesi!') : v.kaksin ? 'Kaapit pysyivät kiinni' : 'Kaappi pysyi kiinni'}</Otsikko>
          {!v.kaksin && <div data-testid="oikea-vastaus" className="flex flex-col items-center gap-4"><Pilleri>Koodi oli</Pilleri><Koodi k={v.koodit[uids[0]]} koko="h-20 w-20 @3xl:h-32 @3xl:w-32" /></div>}
          <Kortisto c={c}>{(u) => {
            const r = (v.kokeilut[u] as Rivi[]).at(-1);
            return <>{v.kaksin && <><span className="text-base font-semibold @3xl:text-2xl">Murrettava koodi oli</span><Koodi k={v.koodit[u]} koko="h-16 w-16 @3xl:h-24 @3xl:w-24" /></>}{r ? <Lamput r={r} koko="h-7 w-7 @3xl:h-10 @3xl:w-10" /> : <span className="font-semibold text-white/75">ei yrityksiä</span>}</>;
          }}</Kortisto>
          <Ohje>{avasi.length ? `Yrityksiä tarvittiin ${v.kierros}.` : 'Koodi oli tällä kertaa liian hyvä.'}</Ohje>
        </>
      );
    }
    default:
      return <ArvausTv c={c} />;
  }
}

// ---------- puhelin ----------

/** Neljä paikkaa ja kahdeksan kuvaa: kuva menee ensimmäiseen vapaaseen paikkaan, ja paikkaa painamalla sen saa pois. */
function Koodilukko({ c, teksti }: { c: LeiriCtx; teksti: string }) {
  const alku = Array.isArray(c.sent) ? (c.sent as number[]) : [];
  const [paikat, setPaikat] = useState<(number | null)[]>(Array.from({ length: KAAPPI_PITUUS }, (_, i) => alku[i] ?? null));
  const valmis = paikat.every((x) => x !== null);
  const sama = valmis && Array.isArray(c.sent) && paikat.every((x, i) => x === (c.sent as number[])[i]);
  const paina = (x: number) => {
    const on = paikat.indexOf(x);
    const vapaa = paikat.indexOf(null);
    if (on < 0 && vapaa < 0) return;
    setPaikat(paikat.map((y, i) => (on >= 0 ? (i === on ? null : y) : i === vapaa ? x : y)));
  };
  return (
    <div className="mt-auto flex flex-col gap-3 matala:gap-2">
      <div className="flex justify-center gap-2.5" role="group" aria-label="Koodi">{paikat.map((x, i) => (
        <button key={i} type="button" disabled={!c.canAnswer || x === null} aria-label={x === null ? `Paikka ${i + 1}, tyhjä` : `Paikka ${i + 1}, ${KAAPPIKUVAT[x].n}. Poista`} onClick={() => setPaikat(paikat.map((y, j) => (j === i ? null : y)))} className={`grid h-16 w-16 place-items-center rounded-2xl matala:h-14 matala:w-14 ${x === null ? 'border-3 border-dashed border-white/50 text-2xl font-extrabold text-white/55' : ''}`}>{x === null ? i + 1 : <KoodiKuva i={x} className="h-full w-full" />}</button>
      ))}</div>
      <div className="grid grid-cols-4 gap-2 rounded-2xl bg-black/35 p-2.5 matala:p-2" role="group" aria-label="Kuvat">{KAAPPIKUVAT.map((k, x) => {
        const kaytossa = paikat.includes(x);
        return <button key={k.n} type="button" data-koodikuva={x} disabled={!c.canAnswer} aria-pressed={kaytossa} onClick={() => paina(x)} className={`nappi grid h-16 place-items-center rounded-2xl matala:h-13 ${kaytossa ? 'bg-accent' : 'bg-white/12'}`}><KoodiKuva i={x} className={`h-13 w-13 matala:h-11 matala:w-11 ${kaytossa ? 'opacity-60' : ''}`} /></button>;
      })}</div>
      <Nappi paa disabled={!c.canAnswer || !valmis || sama} onClick={() => c.send(paikat)}>{sama ? 'Lähetetty' : teksti}</Nappi>
    </div>
  );
}

const Kokeiltu = ({ r, iso }: { r: Rivi; iso: boolean }) => (
  <div className={`flex items-center justify-between gap-1 rounded-xl bg-black/35 px-2 py-1 ${iso ? '!px-4 !py-2' : ''}`}>
    <span className="flex gap-1">{r.k!.map((x, i) => <span key={i} className={`relative ${r.merkit?.[i] === 'x' ? 'opacity-40' : ''}`}><KoodiKuva i={x} className={iso ? 'h-12 w-12' : r.merkit ? 'h-8 w-8' : 'h-6 w-6'} />{r.merkit && r.merkit[i] !== 'x' && <span className="absolute -right-1 -bottom-1"><Lamppu m={r.merkit[i]} className={iso ? 'h-5.5 w-5.5' : 'h-4 w-4'} /></span>}</span>)}</span>
    {!r.merkit && <span className={`flex items-center gap-1 font-extrabold tabular-nums ${iso ? 'text-xl' : 'text-sm'}`} role="img" aria-label={`Oikealla paikalla ${r.oikein}, väärällä paikalla ${r.vaarin}`}><Lamppu m="o" className={iso ? 'h-6 w-6' : 'h-4 w-4'} />{r.oikein}<Lamppu m="v" className={iso ? 'h-6 w-6' : 'h-4 w-4'} />{r.vaarin}</span>}
  </div>
);

export function KaappiPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, secret, uid } = c;
  if (v.kind === 'l-kaappi-auki') {
    if (!v.murtajat.includes(uid)) return <Iso><Merkki n="tv" />Pääset mukaan seuraavalla kaapilla</Iso>;
    const auki = v.avasi.includes(uid);
    return <Iso><Merkki n={auki ? 'party-popper' : 'padlock'} />{auki ? 'Sait kaapin auki!' : 'Kaappi pysyi kiinni'}<Koodi k={v.koodit[uid]} koko="h-14 w-14" /><Pieni>{auki ? 'Hyvää työtä!' : v.avasi.length ? 'Toinen ehti ensin.' : 'Tämä oli koodi.'}</Pieni></Iso>;
  }
  if (!c.minun) return <Iso><Merkki n="tv" />Pääset mukaan seuraavalla kaapilla</Iso>;
  if (v.kind === 'l-kaappi-koodi')
    return (
      <>
        <Kehote>Keksi koodi kaappiisi</Kehote>
        <Vihje>Valitse neljä kuvaa. Myös järjestys on tärkeä. Älä näytä ruutua toiselle.</Vihje>
        <Koodilukko c={c} teksti="Lukitse kaappi" />
      </>
    );
  const rivit = (secret?.kokeilut ?? []) as Rivi[];
  const iso = rivit.length <= 2;
  return (
    <>
      {rivit.length === 0 && <><Kehote>Kokeile neljää kuvaa</Kehote><Vihje>{secret?.lapsi ? 'Vihreä: oikea paikka. Keltainen: väärä paikka. Haalea: ei koodissa.' : 'Lamput kertovat, moniko kuva on oikein. Koodissa ei ole samaa kuvaa kahdesti.'}</Vihje></>}
      <div data-testid="kokeilut" className={`grid gap-1.5 ${iso ? 'grid-cols-1' : 'grid-cols-2'}`}>{rivit.map((r, i) => <Kokeiltu key={i} r={r} iso={iso} />)}</div>
      <Koodilukko c={c} teksti="Kokeile" />
    </>
  );
}
