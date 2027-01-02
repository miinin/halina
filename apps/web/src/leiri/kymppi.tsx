import { useState } from 'react';
import { motion } from 'motion/react';
import { KYMPPI_PISTEET, type KymppiAihe, type KymppiTaso, type KymppiTila, type KymppiViime } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Kasvot } from '../components/ui.tsx';
import { Nappi } from './osat.tsx';
import { Nimi, Ohje, Otsikko, Pilleri, Rasti, type C, type V } from './palikat.tsx';
import { Iso, Kehote, Merkki, Pieni, Vihje, type LeiriCtx } from './puhelinosat.tsx';

/** Täysi kymppi: televisio ja puhelin. Säännöt: packages/engine/src/modes/leiri/kymppi.ts */
interface Kohta { n: string; v?: number; uid?: string; oikein?: boolean }

const Risti = ({ className = 'h-6 w-6' }: { className?: string }) => <svg viewBox="0 0 32 32" aria-hidden className={`shrink-0 ${className}`}><path d="M7 7l18 18M25 7 7 25" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" /></svg>;
/** Oikea vastaus luettavana: järjestyksessä sija pisteen kanssa. */
const sanoin = (v: V, i: number) => `${v.vaihtoehdot[i]}${v.tyyppi === 'jarjestys' ? '.' : ''}`;
/** Vastaus virkkeen lopussa: sijalla on jo piste. */
const virke = (x: string) => (x.endsWith('.') ? x : `${x}.`);
const kohtaa = (n: number) => (n === 1 ? '1 kohdan' : `${n} kohtaa`);

// ---------- televisio ----------

function Ruudut({ c, loppu }: { c: C; loppu: boolean }) {
  const { v, g } = c;
  const kohdat = (v.kohdat as Kohta[]).map((x, k) => ({ ...x, k }));
  // lopuksi järjestyskysymys näytetään oikeassa järjestyksessä
  const rivit = loppu && v.tyyppi === 'jarjestys' ? [...kohdat].sort((a, b) => a.v! - b.v!) : kohdat;
  const viime = v.viime as KymppiViime | null;
  return (
    <ol data-testid="kymppi-kohdat" className={`grid w-full max-w-[100rem] gap-3 @3xl:gap-4 ${loppu && v.tyyppi === 'jarjestys' ? 'grid-flow-col grid-rows-5 [grid-auto-columns:minmax(0,1fr)]' : 'grid-cols-5'}`}>
      {rivit.map((x) => {
        const auki = x.v !== undefined;
        const nyt = viime?.k === x.k && !loppu;
        const jono = loppu && v.tyyppi === 'jarjestys';
        return (
          <motion.li key={x.k} initial={false} animate={{ scale: nyt ? [1, 1.07, 1] : 1 }} transition={{ duration: 0.4 }} className={`flex min-w-0 rounded-2xl text-center ${jono ? 'items-center gap-4 px-4 py-1.5 @3xl:py-2.5' : 'min-h-24 flex-col items-center justify-center gap-1.5 px-2 py-2 @3xl:min-h-[calc(var(--tvh,1vh)*18)]'} ${auki ? 'bg-paperi text-muste' : 'bg-[#14202c]/88 text-white ring-2 ring-white/25 ring-inset'} ${nyt ? 'outline-[6px] outline-accent' : ''}`}>
            {jono && <b className="w-[1.6em] shrink-0 text-right text-2xl tabular-nums @3xl:text-4xl">{x.v! + 1}.</b>}
            <span className={`max-w-full leading-[1.05] font-extrabold text-balance hyphens-auto ${x.n.length > 20 ? 'text-base @3xl:text-2xl' : x.n.length > 12 ? 'text-lg @3xl:text-[1.9rem]' : 'text-xl @3xl:text-4xl'} ${jono ? 'text-left' : ''}`}>{x.n}</span>
            {auki && !jono && (
              <span className={`flex max-w-full items-center gap-2 rounded-full px-3 py-0.5 text-base leading-tight font-extrabold @3xl:text-2xl ${x.oikein ? 'bg-good text-muste' : 'bg-black/12'}`}>
                {x.oikein && <Rasti className="h-5 w-5 @3xl:h-6 @3xl:w-6" />}<span className="min-w-0">{sanoin(v, x.v!)}</span>
              </span>
            )}
            {auki && x.uid && g.players[x.uid] && <Kasvot id={g.players[x.uid].avatar} className={`h-7 w-7 @3xl:h-9 @3xl:w-9 ${jono ? 'ml-auto shrink-0' : ''}`} />}
          </motion.li>
        );
      })}
    </ol>
  );
}

/** Pelaajat ja heidän kohtansa. Tila kerrotaan sanalla, ei pelkällä värillä. */
function Saaliit({ c, vuoro }: { c: C; vuoro: string }) {
  const { v, g } = c;
  return (
    <ul className="flex max-w-[100rem] flex-wrap justify-center gap-2.5 @3xl:gap-3.5">
      {(v.jono as string[]).filter((u) => g.players[u]).map((u) => {
        const tila = v.tilat[u] as KymppiTila | undefined;
        const n = (v.saalis[u] ?? 0) as number;
        return (
          <li key={u} className={`flex items-center gap-2.5 rounded-2xl px-3.5 py-1.5 text-lg font-extrabold @3xl:text-2xl ${tila === 'mukana' ? 'bg-black/55' : 'bg-black/30 text-white/75'} ${u === vuoro ? 'ring-4 ring-accent' : ''}`}>
            <Kasvot id={g.players[u].avatar} /><span className="max-w-44 truncate">{g.players[u].name}</span>
            <span className="rounded-full bg-paperi px-3 text-muste tabular-nums">{n}</span>
            {tila !== 'mukana' && <span className="text-base font-bold @3xl:text-xl">{tila === 'putosi' ? 'putosi' : 'lopetti'}</span>}
          </li>
        );
      })}
    </ul>
  );
}

/** Mitä edellinen teki: yksi rivi, joka on aina samassa paikassa. */
function Viime({ c }: { c: C }) {
  const { v, g } = c;
  const x = v.viime as KymppiViime | null;
  const nimi = x ? (g.players[x.uid]?.name ?? 'Pelaaja') : '';
  return (
    <div className="flex min-h-11 items-center @3xl:min-h-16" aria-live="polite">
      {x && (
        <motion.p key={`${x.uid}-${x.k}-${(v.kohdat as Kohta[]).filter((y) => y.v !== undefined).length}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className={`flex items-center gap-3 rounded-full px-6 py-1.5 text-center text-lg leading-tight font-extrabold @3xl:text-[1.7rem] ${x.k === undefined ? 'bg-black/50' : x.oikein ? 'bg-good text-muste' : 'bg-[#f2a79b] text-muste'}`}>
          {x.k === undefined ? <>{nimi} lopetti ja pitää {v.saalis[x.uid] ? kohtaa(v.saalis[x.uid]) : 'tyhjät kädet'}</> : x.oikein ? <><Rasti /> {nimi} vastasi oikein!</> : <><Risti /> <span>{nimi} vastasi: {virke(sanoin(v, x.vastaus!))} {x.armo ? 'Ensimmäinen virhe ei haittaa!' : x.menetti ? `Virhe vei ${kohtaa(x.menetti)}.` : 'Väärin!'}</span></>}
        </motion.p>
      )}
    </div>
  );
}

export function KymppiTv({ c }: { c: C }) {
  const { v, g } = c;
  const loppu = v.kind === 'l-kymppi-tulos';
  const valitut = v.tyyppi === 'valinta' && !loppu;
  return (
    <>
      <div className="flex flex-col items-center gap-1">
        <p data-testid="kymppi-aihe" className="varjo text-base leading-tight font-bold text-accent @3xl:text-2xl">{t.kymppi.aiheet[v.aihe as KymppiAihe]}, {t.kymppi.taso[v.taso as KymppiTaso].toLowerCase()}</p>
        <Otsikko pieni={(v.prompt as string).length > 44}>{v.prompt}</Otsikko>
      </div>
      {loppu ? <Pilleri>{(v.kohdat as Kohta[]).every((x) => x.oikein) ? 'Täysi kymppi! Kaikki kohdat menivät oikein.' : 'Kaikki oikeat vastaukset'}</Pilleri> : (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {valitut ? (v.vaihtoehdot as string[]).map((x) => <Pilleri key={x}>{x}</Pilleri>) : <Pilleri>{v.tyyppi === 'totta' ? 'Kyllä vai ei?' : 'Sijat 1–10'}</Pilleri>}
        </div>
      )}
      <Ruudut c={c} loppu={loppu} />
      {!loppu && (
        <>
          <Viime c={c} />
          <div className="flex flex-wrap items-center justify-center gap-4"><Otsikko pieni>Vuorossa <Nimi>{g.players[v.vuoro]?.name}</Nimi></Otsikko><Ohje>Valitse kohta tai lopeta ajoissa.</Ohje></div>
          <Saaliit c={c} vuoro={v.vuoro} />
        </>
      )}
    </>
  );
}

// ---------- puhelin ----------

function Vuoro({ c }: { c: LeiriCtx }) {
  const { view: v, uid } = c;
  const kohdat = (v.kohdat as Kohta[]).map((x, k) => ({ ...x, k })).filter((x) => x.v === undefined);
  const [k, setK] = useState<number | null>(null);
  const valittu = kohdat.find((x) => x.k === k);
  const n = (v.saalis[uid] ?? 0) as number;
  const lahetetty = c.sent !== undefined && c.sent !== null;
  const kaytetyt = v.tyyppi === 'jarjestys' ? (v.kohdat as Kohta[]).flatMap((x) => (x.v === undefined ? [] : [x.v])) : [];
  const vaihtoehdot = (v.vaihtoehdot as string[]).map((o, i) => ({ o, i })).filter((x) => !kaytetyt.includes(x.i));
  if (valittu)
    return (
      <>
        <Vihje>{v.prompt}</Vihje>
        <div className="kortti grid min-h-20 place-items-center px-4 py-3 text-center text-3xl leading-tight font-black text-balance matala:min-h-16 matala:text-2xl">{valittu.n}</div>
        <div className={`grid flex-1 content-center gap-3 matala:gap-2 ${v.tyyppi === 'jarjestys' ? 'grid-cols-5' : 'grid-cols-1'}`} role="group" aria-label="Vastaus">
          {vaihtoehdot.map(({ o, i }) => <Nappi key={i} data-vastaus={i} disabled={!c.canAnswer || lahetetty} valittu={(c.sent as { v?: number } | null)?.v === i} onClick={() => c.send({ k: valittu.k, v: i })} className={v.tyyppi === 'jarjestys' ? '!px-1 !text-2xl' : '!text-xl'}>{o}</Nappi>)}
        </div>
        <Nappi disabled={lahetetty} onClick={() => setK(null)}>Valitse toinen kohta</Nappi>
      </>
    );
  return (
    <>
      <Kehote>{v.prompt}</Kehote>
      <div className="grid flex-1 grid-cols-2 content-center gap-2.5 matala:gap-1.5" role="group" aria-label="Kohdat">
        {kohdat.map((x) => <Nappi key={x.k} data-kohta={x.k} disabled={!c.canAnswer || lahetetty} onClick={() => setK(x.k)} className="min-w-0 !px-2 !py-1.5 !text-base hyphens-auto"><span className="min-w-0">{x.n}</span></Nappi>)}
      </div>
      {v.lapsi && <Vihje>Ensimmäinen virheesi ei vie mitään.</Vihje>}
      <Nappi data-testid="kymppi-seis" paa disabled={!c.canAnswer || lahetetty} valittu={c.sent === 'seis'} onClick={() => c.send('seis')}>{n ? `Lopeta ja pidä ${kohtaa(n)}` : 'Jätä tämä kysymys väliin'}</Nappi>
    </>
  );
}

export function KymppiPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, uid } = c;
  const tila = v.tilat[uid] as KymppiTila | undefined;
  const n = (v.saalis[uid] ?? 0) as number;
  if (!tila) return <Iso><Merkki n="tv" />Pääset mukaan seuraavaan kysymykseen</Iso>;
  if (v.kind === 'l-kymppi-tulos') return <Iso><Merkki n={n ? 'party-popper' : 'tv'} />{n ? `Sait ${n * KYMPPI_PISTEET} pistettä!` : 'Tästä ei tullut pisteitä'}<Pieni>{n ? `${n === 1 ? '1 kohta' : `${n} kohtaa`} oikein` : 'Seuraava kysymys on uusi mahdollisuus.'}</Pieni></Iso>;
  if (c.minun) return <Vuoro key={(v.kohdat as Kohta[]).filter((x) => x.v !== undefined).length} c={c} />;
  const x = v.viime as KymppiViime | null;
  const oma = x?.uid === uid && x.k !== undefined ? x : null;
  return <Odotus oma={oma} tila={tila} n={n} vuorossa={c.players[v.vuoro]?.name} />;
}
function Odotus({ oma, tila, n, vuorossa }: { oma: KymppiViime | null; tila: KymppiTila; n: number; vuorossa?: string }) {
  return (
    <Iso>
      {oma ? <span className={`grid h-24 w-24 place-items-center rounded-full text-muste ${oma.oikein ? 'bg-good' : 'bg-[#f2a79b]'}`}>{oma.oikein ? <Rasti className="h-14 w-14" /> : <Risti className="h-12 w-12" />}</span> : <Merkki n={tila === 'mukana' ? 'hourglass' : 'tv'} />}
      {oma ? (oma.oikein ? 'Oikein!' : oma.armo ? 'Väärin, mutta ei haittaa!' : 'Väärin!') : tila === 'putosi' ? 'Putosit tästä kysymyksestä' : tila === 'lopetti' ? 'Lopetit ajoissa' : `Vuorossa ${vuorossa ?? ''}`}
      <Pieni>{oma?.menetti ? `Menetit ${kohtaa(oma.menetti)}. Pääset mukaan seuraavaan kysymykseen.` : tila === 'putosi' ? 'Pääset mukaan seuraavaan kysymykseen.' : n ? `Sinulla on ${n === 1 ? '1 kohta' : `${n} kohtaa`}.` : 'Mieti jo, minkä kohdan tiedät.'}</Pieni>
    </Iso>
  );
}
