import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { SAHKE_KOODI, SAHKE_MAX, SAHKE_SANOJA, vihjeVirhe, type Puoli, type Sahke } from '@halina/engine';
import { Kasvot } from '../components/ui.tsx';
import { useAskelet } from '../lib/animaatiot.ts';
import { Kuvio } from './koodinimet.tsx';
import { Ikoni, Nappi } from './osat.tsx';
import { Ohje, Otsikko, Pilleri, Rasti, type C, type V } from './palikat.tsx';
import { Iso, Kehote, Merkki, Pieni, Vihje, type LeiriCtx } from './puhelinosat.tsx';

/** Salasähke: televisio ja puhelin. Säännöt: packages/engine/src/modes/leiri/salasahke.ts */
type PuoliId = 'a' | 'b';
const PUOLET: PuoliId[] = ['a', 'b'];
const toinen = (p: PuoliId): PuoliId => (p === 'a' ? 'b' : 'a');
const samat = (a: number[] | null, b: number[]) => !!a && a.join() === b.join();

const Numero = ({ n, className = 'h-9 w-9 text-xl' }: { n: number | string; className?: string }) => <span className={`grid shrink-0 place-items-center rounded-full bg-accent leading-none font-black text-muste tabular-nums ${className}`}>{n}</span>;
const Koodi = ({ k, className }: { k: number[]; className?: string }) => <span role="img" aria-label={`Koodi ${k.map((x) => x + 1).join(', ')}`} className="flex gap-2">{k.map((x, i) => <Numero key={i} n={x + 1} className={className} />)}</span>;
/** Vanhat vihjeet numeroittain: vain paljastetuista koodeista. */
const numeroittain = (h: Sahke[]): string[][] => Array.from({ length: SAHKE_SANOJA }, (_, n) => h.flatMap((x) => { const i = x.koodi.indexOf(n); return i >= 0 && x.vihjeet[i] ? [x.vihjeet[i]] : []; }));

// ---------- televisio ----------

/** Kaksi paikkaa: täyttyy, kun tapahtuu. */
const Paikat = ({ n, max, kuva, teksti, paha }: { n: number; max: number; kuva: string; teksti: string; paha?: boolean }) => (
  <span className="flex items-center gap-2" role="img" aria-label={`${teksti} ${n}/${max}`}>
    <span className="text-base font-bold @3xl:text-xl">{teksti}</span>
    {Array.from({ length: max }, (_, i) => <span key={i} className={`grid h-8 w-8 place-items-center rounded-full @3xl:h-11 @3xl:w-11 ${i < n ? (paha ? 'bg-[#f2a79b] text-muste' : 'bg-good text-muste') : 'text-white/35 ring-2 ring-white/35 ring-inset'}`}><Ikoni n={kuva} className="h-[66%] w-[66%]" /></span>)}
  </span>
);

function Historia({ v, p, sanat }: { v: V; p: PuoliId; sanat?: { text: string; pic: string }[] }) {
  const rivit = numeroittain(v.historia[p]);
  return (
    <div className="grid w-full grid-cols-4 gap-2 @3xl:gap-3">
      {rivit.map((x, n) => (
        <div key={n} className="flex min-w-0 flex-col items-center gap-1 rounded-2xl bg-black/35 px-1.5 py-2 text-center @3xl:min-h-[calc(var(--tvh,1vh)*17)]">
          {sanat ? <span className="w-full rounded-xl bg-paperi px-1 py-1 text-muste"><span className="flex flex-col items-center [container-type:inline-size]"><Ikoni n={sanat[n].pic} className="h-9 w-9 @3xl:h-12 @3xl:w-12" /><b className="leading-tight whitespace-nowrap" style={{ fontSize: `min(1.6rem, ${(155 / Math.max(6, sanat[n].text.length)).toFixed(1)}cqw)` }}>{sanat[n].text}</b></span></span> : <Numero n={n + 1} className="h-7 w-7 text-base @3xl:h-9 @3xl:w-9 @3xl:text-xl" />}
          {x.map((y, i) => <span key={i} className="max-w-full text-sm leading-tight font-semibold [overflow-wrap:anywhere] @3xl:text-lg">{y}</span>)}
        </div>
      ))}
    </div>
  );
}

function PuoliTv({ c, p, children, sanat }: { c: C; p: PuoliId; children?: ReactNode; sanat?: { text: string; pic: string }[] }) {
  const { v, g } = c;
  const puoli = v.puolet[p] as Puoli;
  return (
    <section aria-label={puoli.nimi} className="flex min-w-0 flex-1 flex-col items-center gap-3 rounded-3xl bg-[#101d26]/85 px-4 py-4 @3xl:gap-4 @3xl:px-6" style={{ boxShadow: `inset 0 8px 0 ${puoli.color}` }}>
      <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-1">
        <span className="flex min-w-0 items-center gap-2.5 text-xl font-extrabold @3xl:text-3xl"><Kuvio m={p} className="h-7 w-7 @3xl:h-9 @3xl:w-9" style={{ color: puoli.color }} /><span className="truncate">{puoli.nimi}</span></span>
        <span className="flex flex-wrap gap-x-5 gap-y-1"><Paikat n={v.siepatut[p]} max={v.raja} kuva="spy" teksti="Siepattu" /><Paikat n={v.virheet[p]} max={v.raja} kuva="unlit-bomb" teksti="Virheitä" paha /></span>
      </div>
      <div className="flex min-h-32 w-full flex-col items-center justify-center gap-2 @3xl:min-h-[calc(var(--tvh,1vh)*25)]">{children ?? (v.antajat[p] && g.players[v.antajat[p]] && <><Kasvot id={g.players[v.antajat[p]].avatar} className="h-16 w-16 @3xl:h-24 @3xl:w-24" /><span className="text-center text-lg font-bold text-balance @3xl:text-2xl"><b>{g.players[v.antajat[p]].name}</b> keksii vihjeitä</span></>)}</div>
      <Historia v={v} p={p} sanat={sanat} />
    </section>
  );
}

const Sahkerivit = ({ vihjeet, koodi }: { vihjeet: string[]; koodi?: number[] }) =>
  vihjeet.length ? <ol className="kortti flex w-full max-w-xl flex-col gap-1.5 px-5 py-3">{vihjeet.map((x, i) => <li key={i} className="flex items-center gap-4 text-xl leading-tight font-extrabold @3xl:text-3xl">{koodi ? <Numero n={koodi[i] + 1} className="h-9 w-9 text-xl @3xl:h-11 @3xl:w-11 @3xl:text-2xl" /> : <Numero n="?" className="h-9 w-9 !bg-black/15 text-xl @3xl:h-11 @3xl:w-11 @3xl:text-2xl" />}<span className="min-w-0 [overflow-wrap:anywhere]">{x}</span></li>)}</ol> : <Ohje>Sähkettä ei lähetetty.</Ohje>;

function Tulos({ c, p, k }: { c: C; p: PuoliId; k: number }) {
  const { v } = c;
  const x = (v.historia[p] as Sahke[]).at(-1)!;
  if (!x.vihjeet.length) return <Ohje>Sähkettä ei lähetetty.</Ohje>;
  const oma = samat(x.oma, x.koodi);
  const siepattu = samat(x.muut, x.koodi);
  return (
    <>
      <Sahkerivit vihjeet={x.vihjeet} koodi={k > 0 ? x.koodi : undefined} />
      <div className={`flex flex-wrap justify-center gap-2 ${k > 1 ? '' : 'invisible'}`}>
        <span className={`flex items-center gap-2 rounded-full px-4 py-1 text-base font-extrabold text-muste @3xl:text-2xl ${oma ? 'bg-good' : 'bg-[#f2a79b]'}`}>{oma ? <><Rasti className="h-5 w-5" />Oma puoli osasi</> : <><Ikoni n="unlit-bomb" className="h-6 w-6" />Oma puoli erehtyi</>}</span>
        {siepattu && <span className="flex items-center gap-2 rounded-full bg-accent px-4 py-1 text-base font-extrabold text-muste @3xl:text-2xl"><Ikoni n="spy" className="h-6 w-6" />Vastapuoli sieppasi!</span>}
      </div>
    </>
  );
}

export function SahkeTv({ c }: { c: C }) {
  const { v } = c;
  const k = useAskelet(v.kind === 'l-sahke-tulos' ? 2 : 0, 600, 400);
  const rinnan = (f: (p: PuoliId) => ReactNode) => <div className="flex w-full max-w-[110rem] items-stretch gap-4 @3xl:gap-6">{PUOLET.map(f)}</div>;
  const kierros = <Pilleri>Kierros {v.kierros + 1}/{v.kierroksia}</Pilleri>;
  switch (v.kind) {
    case 'l-sahke-arvaus':
      return <><div className="flex flex-wrap items-center justify-center gap-4"><Otsikko pieni>{v.sieppaus ? 'Selvittäkää oma koodi ja siepatkaa toisen' : 'Mihin sanoihin vihjeet kuuluvat?'}</Otsikko>{kierros}</div>{rinnan((p) => <PuoliTv key={p} c={c} p={p}><Sahkerivit vihjeet={v.nyt[p]} /></PuoliTv>)}<Ohje>{v.sieppaus ? 'Neuvotelkaa kuiskaten. Vanhat vihjeet kertovat, mitä numeroiden takana on.' : 'Neuvotelkaa kuiskaten. Ensimmäisellä kierroksella ei voi siepata.'}</Ohje></>;
    case 'l-sahke-tulos':
      return <><div className="flex flex-wrap items-center justify-center gap-4"><Otsikko pieni>Oikeat koodit</Otsikko>{kierros}</div>{rinnan((p) => <PuoliTv key={p} c={c} p={p}><Tulos c={c} p={p} k={k} /></PuoliTv>)}</>;
    case 'l-sahke-loppu': {
      const voittaja = v.voittaja ? (v.puolet[v.voittaja] as Puoli) : null;
      return <><Otsikko>{voittaja ? <>Voittaja: {voittaja.nimi}</> : 'Tasapeli!'}</Otsikko>{rinnan((p) => <PuoliTv key={p} c={c} p={p} sanat={v.sanat[p]}><span className="text-2xl font-extrabold @3xl:text-4xl">{v.voittaja === p ? 'Voitti!' : v.voittaja ? 'Hyvä yritys!' : 'Yhtä hyvät'}</span><Ohje>Salaiset sanat olivat</Ohje></PuoliTv>)}</>;
    }
    default:
      return <><div className="flex flex-wrap items-center justify-center gap-4"><Otsikko pieni>Lähettäjät keksivät vihjeitä</Otsikko>{kierros}</div>{rinnan((p) => <PuoliTv key={p} c={c} p={p} />)}<Ohje>Sanat ovat puhelimissa. Kaksi siepattua sähkettä voittaa ja kaksi omaa virhettä häviää.</Ohje></>;
  }
}

// ---------- puhelin ----------

type Sanat = { text: string; pic: string }[];
const Sanalista = ({ sanat, historia }: { sanat: Sanat; historia?: Sahke[] }) => {
  const vanhat = historia ? numeroittain(historia) : null;
  return (
    <ul data-testid="sahke-sanat" className="grid grid-cols-2 gap-2 matala:gap-1.5">{sanat.map((x, n) => (
      <li key={n} className="flex min-w-0 items-center gap-2 rounded-xl bg-paperi px-1.5 py-1.5 text-muste"><span className="relative shrink-0 pt-1.5 pl-2.5"><Ikoni n={x.pic} className="h-8 w-8" /><Numero n={n + 1} className="absolute -top-0.5 -left-0.5 h-5.5 w-5.5 text-sm" /></span><span className="min-w-0 leading-tight"><b className={`block hyphens-auto ${x.text.length > 11 ? 'text-xs' : 'text-sm'}`}>{x.text}</b>{!!vanhat?.[n].length && <span className="block text-xs leading-tight [overflow-wrap:anywhere]">{vanhat[n].join(', ')}</span>}</span></li>
    ))}</ul>
  );
};

/** Lähettäjä: vihje jokaiselle koodin numerolle. */
function Lahetys({ c, sanat, koodi, vanhat }: { c: LeiriCtx; sanat: Sanat; koodi: number[]; vanhat: string[] }) {
  const [t, setT] = useState<string[]>(() => (Array.isArray(c.sent) ? (c.sent as string[]) : Array(SAHKE_KOODI).fill('')));
  const lahetetty = Array.isArray(c.sent);
  const virheet = t.map((x, i) => (x.trim() ? vihjeVirhe(x, sanat.map((y) => y.text), [...vanhat, ...t.slice(0, i).filter((y) => y.trim())]) : null));
  const virhe = virheet.find(Boolean);
  return (
    <form className="flex flex-1 flex-col gap-3 matala:gap-2" onSubmit={(e) => { e.preventDefault(); if (!virhe && t.every((x) => x.trim())) c.send(t.map((x) => x.trim())); }}>
      <div className="flex items-center justify-center gap-3 text-lg font-bold">Koodisi on <Koodi k={koodi} /></div>
      {koodi.map((n, i) => (
        <label key={i} className="flex flex-col gap-1 rounded-2xl bg-black/35 p-2">
          <span className="flex items-center gap-2 font-extrabold"><Numero n={n + 1} className="h-7 w-7 text-base" /><Ikoni n={sanat[n].pic} className="h-7 w-7 shrink-0" />{sanat[n].text}</span>
          <input value={t[i]} disabled={!c.canAnswer || lahetetty} maxLength={SAHKE_MAX} autoComplete="off" placeholder="Vihje" aria-label={`Vihje sanalle ${sanat[n].text}`} aria-invalid={!!virheet[i]} onChange={(e) => setT(t.map((x, j) => (j === i ? e.target.value : x)))} className={`h-12 min-w-0 rounded-xl bg-paperi px-3 text-lg font-bold text-muste matala:h-10 ${virheet[i] ? 'outline-4 outline-bad' : ''}`} />
        </label>
      ))}
      <Vihje>{virhe === 'sana' ? 'Vihjeessä ei saa olla oman puolen sanaa.' : virhe === 'vanha' ? 'Tämä vihje on jo käytetty. Keksi uusi.' : 'Oman puolen pitää ymmärtää vihje, mutta vastapuolen ei.'}</Vihje>
      <button type="submit" disabled={!c.canAnswer || lahetetty || !!virhe || t.some((x) => !x.trim())} className="nappi mt-auto min-h-13 rounded-2xl bg-accent px-4 text-xl font-bold text-muste disabled:opacity-40">{lahetetty ? 'Lähetetty' : 'Lähetä sähke'}</button>
    </form>
  );
}

/** Numero jokaiselle vihjeelle. Sama numero ei voi olla kahdella: se siirtyy viimeksi painetulle. */
const Koodinvalinta = ({ vihjeet, k, aseta, lukossa }: { vihjeet: string[]; k: (number | null)[]; aseta: (k: (number | null)[]) => void; lukossa: boolean }) => (
  <div className="flex flex-col gap-2 matala:gap-1.5">{vihjeet.map((x, i) => (
    <div key={i} className="flex flex-col gap-1 rounded-2xl bg-black/35 px-2.5 py-2 matala:py-1.5" role="group" aria-label={x}>
      <b className="text-center text-lg leading-tight [overflow-wrap:anywhere] matala:text-base">{x}</b>
      <span className="grid grid-cols-4 gap-2">{Array.from({ length: SAHKE_SANOJA }, (_, n) => <button key={n} type="button" data-numero={`${i}-${n}`} disabled={lukossa} aria-pressed={k[i] === n} onClick={() => aseta(k.map((y, j) => (j === i ? (y === n ? null : n) : y === n ? null : y)))} className={`nappi h-11 rounded-xl text-xl font-black matala:h-10 ${k[i] === n ? 'bg-accent text-muste' : 'bg-white/14'}`}>{n + 1}</button>)}</span>
    </div>
  ))}</div>
);

function Arvaus({ c, p, sanat }: { c: LeiriCtx; p: PuoliId; sanat: Sanat }) {
  const { view: v, uid } = c;
  const q = toinen(p);
  const ratkaisija = v.ratkaisijat[p] as string;
  const saaOman = !!v.nyt[p].length && (uid !== v.antajat[p] || ratkaisija === uid);
  const saaMuut = v.sieppaus && !!v.nyt[q].length;
  const lahetetty = c.sent as { oma?: number[]; muut?: number[] } | null | undefined;
  const tyhja = (): (number | null)[] => Array(SAHKE_KOODI).fill(null);
  const [oma, setOma] = useState<(number | null)[]>(lahetetty?.oma ?? tyhja());
  const [muut, setMuut] = useState<(number | null)[]>(lahetetty?.muut ?? tyhja());
  const [sivu, setSivu] = useState<'oma' | 'muut'>(saaOman ? 'oma' : 'muut');
  const taysi = (k: (number | null)[]) => k.every((x) => x !== null);
  const laheta = () => c.send({ ...(saaOman ? { oma } : {}), ...(saaMuut ? { muut } : {}) });
  const nimi = (u: string) => (u === uid ? 'sinä ratkaiset' : `${c.players[u]?.name} ratkaisee`);
  const nappi = (ok: boolean) => <Nappi paa disabled={!c.canAnswer || !ok || !!lahetetty} onClick={laheta}>{lahetetty ? 'Lähetetty' : 'Lähetä'}</Nappi>;
  if (sivu === 'oma')
    return (
      <>
        <Kehote>{uid === v.antajat[p] ? 'Merkitse, mitä muut arvaavat' : 'Oma sähke: mihin sanoihin vihjeet kuuluvat?'}</Kehote>
        <Sanalista sanat={sanat} />
        <Koodinvalinta vihjeet={v.nyt[p]} k={oma} aseta={setOma} lukossa={!c.canAnswer || !!lahetetty} />
        <span className="flex-1" />
        <p className="text-center text-sm text-white/80">Sopikaa yhdessä. Jos olette eri mieltä, {nimi(ratkaisija)}.</p>
        {saaMuut ? <Nappi paa disabled={!taysi(oma)} onClick={() => setSivu('muut')}>Seuraavaksi sieppaus</Nappi> : nappi(taysi(oma))}
      </>
    );
  const vanhat = numeroittain(v.historia[q]);
  return (
    <>
      <Kehote>Sieppaa vastapuolen koodi</Kehote>
      <ul data-testid="sahke-vanhat" className="flex flex-col gap-1">{vanhat.map((x, n) => <li key={n} className="flex min-h-8 items-center gap-2 rounded-xl bg-paperi px-2 py-0.5 text-sm leading-tight font-bold text-muste"><Numero n={n + 1} className="h-6 w-6 text-sm" /><span className="min-w-0 [overflow-wrap:anywhere]">{x.length ? x.join(', ') : 'ei vielä vihjeitä'}</span></li>)}</ul>
      <Koodinvalinta vihjeet={v.nyt[q]} k={muut} aseta={setMuut} lukossa={!c.canAnswer || !!lahetetty} />
      <span className="flex-1" />
      <div className={`grid gap-2 ${saaOman ? 'grid-cols-2' : ''}`}>{saaOman && <Nappi onClick={() => setSivu('oma')}>Takaisin</Nappi>}{nappi(taysi(muut) && (!saaOman || taysi(oma)))}</div>
    </>
  );
}

export function SahkePuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, secret, uid, me } = c;
  const p = (secret?.puoli as PuoliId | undefined) ?? PUOLET.find((x) => v.puolet[x].teams.includes(me.team));
  if (!p) return <Iso><Merkki n="tv" />Pääset mukaan seuraavassa pelissä</Iso>;
  if (v.kind === 'l-sahke-loppu') return <Iso><Merkki n={v.voittaja === p ? 'party-popper' : 'envelope'} />{v.voittaja === p ? 'Teidän puolenne voitti!' : v.voittaja ? 'Vastapuoli voitti' : 'Tasapeli!'}<Pieni>{v.siepatut[p] ? `Sieppasitte ${v.siepatut[p] === 1 ? '1 sähkeen' : `${v.siepatut[p]} sähkettä`}.` : 'Katso salaiset sanat televisiosta.'}</Pieni></Iso>;
  if (v.kind === 'l-sahke-tulos') {
    const [oma, muu] = [p, toinen(p)].map((x) => (v.historia[x] as Sahke[]).at(-1)!);
    const osui = oma.vihjeet.length && samat(oma.oma, oma.koodi);
    const sieppasi = samat(muu.muut, muu.koodi);
    return <Iso><Merkki n={sieppasi ? 'spy' : osui ? 'envelope' : 'unlit-bomb'} />{sieppasi ? 'Sieppasitte sähkeen!' : osui ? 'Oma koodi meni oikein!' : 'Oma koodi meni väärin'}<Koodi k={oma.koodi} className="h-12 w-12 text-2xl" /><Pieni>{samat(oma.muut, oma.koodi) ? 'Vastapuoli sieppasi teidän sähkeenne.' : sieppasi && !osui ? 'Oma koodi meni väärin.' : 'Vastapuoli ei saanut koodianne selville.'}</Pieni></Iso>;
  }
  const sanat = (secret?.sanat ?? []) as Sanat;
  if (!sanat.length) return <Iso><Merkki n="envelope" />Odota hetki</Iso>;
  if (v.kind === 'l-sahke-arvaus' && c.minun) return <Arvaus key={`${uid}-${v.kierros}`} c={c} p={p} sanat={sanat} />;
  if (secret?.koodi && c.minun) return <Lahetys key={v.kierros} c={c} sanat={sanat} koodi={secret.koodi} vanhat={(v.historia[p] as Sahke[]).flatMap((x) => x.vihjeet)} />;
  return (
    <>
      <Kehote>Oman puolenne salaiset sanat</Kehote>
      <Sanalista sanat={sanat} historia={v.historia[p]} />
      <Iso><motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{v.kind === 'l-sahke-arvaus' ? 'Muut selvittävät vihjeitäsi' : `${c.players[v.antajat[p]]?.name ?? 'Lähettäjä'} keksii vihjeitä`}</motion.span><Pieni>{v.kind === 'l-sahke-arvaus' ? 'Pidä pokerinaama!' : 'Paina sanat mieleen. Älä näytä niitä vastapuolelle.'}</Pieni></Iso>
    </>
  );
}
