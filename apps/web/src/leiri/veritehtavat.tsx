import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { ARVIO, LEIKKAUSALA, KUKA_PITUUS, osumaKerroin, puuttuvatNumerot, rontgenValintoja, SORMIHAITTA, TEHTAVAOHJEET, type GameState, type Kuva, type Tehtavamuoto, type Varjopala } from '@halina/engine';
import { Ikoni, Nappi } from './osat.tsx';
import { luku, Rasti, type C, type V } from './palikat.tsx';
import { Kehote, Tayttokuva, Tekstikentta, type LeiriCtx } from './puhelinosat.tsx';
import { KIRJAIMET, Veri } from './verivisa.tsx';
import { Iso, Lappu, Muotokuva, nimet, Teksti, vakiOf } from './verivisaOsat.tsx';

/**
 * Kuoppajaisvisan muut tehtävät kuin neljän vaihtoehdon kysymykset: kuvat, television näkymät ja puhelimen vastaustavat.
 * Säännöt ovat moottorissa (tehtavat.ts).
 */

type Piste = [number, number];
const [LEVEYS, PITUUS] = LEIKKAUSALA;
const vh = (n: number) => `calc(var(--tvh, 1vh) * ${n})`;

// ---------- ruumis liidulla ----------

const LIITU = '#ece3cf';
/** Puolikas ääriviiva kaulasta haaraan. Toinen puoli on sama peilattuna. */
const PUOLI = 'M133 107C133 124 128 134 112 140C92 146 80 152 76 170C70 206 58 246 46 286C38 326 28 362 22 396C14 414 10 430 18 442C28 452 42 448 47 434C52 420 50 408 53 396C62 362 72 328 80 294C88 266 96 240 101 212C104 246 106 276 104 302C101 330 95 350 94 374C94 410 97 440 98 470C97 506 100 534 102 556C98 570 88 578 90 588C98 596 122 594 130 586C133 574 129 566 129 554C132 526 138 500 138 472C142 446 147 420 150 396';

/** Uhrin ääriviivat lattialla. Televisiossa hän makaa vaakatasossa, puhelimessa pystyssä. Merkit ovat samoissa yksiköissä molemmissa. */
export function Ruumis({ vaaka = false, kohdat = [], merkit = [], className = '', style, children }: { vaaka?: boolean; kohdat?: readonly (readonly [number, number, number])[]; merkit?: readonly { p: Piste; nimi: string; ok: boolean }[]; className?: string; style?: CSSProperties; children?: ReactNode }) {
  const pysty = (x: number, y: number) => (vaaka ? `rotate(90 ${x} ${y})` : undefined);
  return (
    <svg viewBox={vaaka ? `-8 -4 ${PITUUS + 16} ${LEVEYS + 8}` : `-4 -8 ${LEVEYS + 8} ${PITUUS + 16}`} className={className} style={style} aria-hidden>
      <g transform={vaaka ? `matrix(0 -1 1 0 0 ${LEVEYS})` : undefined}>
        <path d="M176 8C214 2 246 24 238 54C232 76 208 70 200 88C190 104 168 96 172 74C176 50 150 26 176 8Z" fill="#6d120b" opacity=".62" />
        <g fill="none" stroke={LIITU} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="150" cy="66" rx="37" ry="45" />
          <path d={PUOLI} /><path d={PUOLI} transform={`matrix(-1 0 0 1 ${LEVEYS} 0)`} />
          <path d="M129 56l13 13M142 56l-13 13M158 56l13 13M171 56l-13 13M139 92q11-8 22 0" strokeWidth="4.5" />
        </g>
        {kohdat.map(([x, y, r]) => <circle key={`${x}-${y}`} data-testid="oikea-vastaus" cx={x} cy={y} r={r} fill="#35d07f" fillOpacity=".38" stroke="#35d07f" strokeWidth="4" />)}
        {merkit.map((m, i) => (
          <g key={i} transform={pysty(...m.p)}>
            <circle cx={m.p[0]} cy={m.p[1]} r="12" fill={m.ok ? '#35d07f' : '#ff7a66'} stroke="#120d0b" strokeWidth="2.5" />
            <text x={m.p[0]} y={m.p[1] + 5} textAnchor="middle" fontSize="13" fontWeight="800" fill="#120d0b">{m.nimi}</text>
          </g>
        ))}
        {children}
      </g>
    </svg>
  );
}

// ---------- röntgenkuva ----------

const RONTGENVARIT = ['#ffb931', '#58cbe0', '#7ddf8f', '#ff8a70'];
export const Rontgenkuva = ({ osat, paljasta = false, className = '', style }: { osat: readonly Varjopala[]; paljasta?: boolean; className?: string; style?: CSSProperties }) => (
  <div className={`relative aspect-[8/5] shrink-0 overflow-hidden rounded-md border-[6px] border-[#2b3a3f] ${className}`} style={{ background: 'radial-gradient(circle at 50% 52%, #24505c, #0a1f27 72%)', ...style }}>
    <svg viewBox="0 0 800 500" aria-hidden className="absolute inset-0 h-full w-full" fill="none" stroke="#cfeaf0" strokeLinecap="round">
      <g opacity=".2" strokeWidth="26"><path d="M400 0V500" strokeWidth="46" strokeDasharray="34 12" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M372 ${20 + i * 62}C250 ${10 + i * 62} 150 ${60 + i * 62} 92 ${140 + i * 66}M428 ${20 + i * 62}C550 ${10 + i * 62} 650 ${60 + i * 62} 708 ${140 + i * 66}`} />)}</g>
      <path d="M452 40C600 60 640 210 560 330C500 420 330 440 250 380C190 330 220 280 290 290C380 300 430 230 420 130Z" strokeWidth="7" opacity=".5" fill="#cfeaf0" fillOpacity=".1" />
    </svg>
    {osat.map((x, i) => (
      <span key={x.e} className="absolute aspect-square h-[44%]" style={{ left: `${50 + x.x}%`, top: `${50 + x.y}%`, transform: `translate(-50%, -50%) rotate(${x.kulma}deg) scaleX(${x.peili ? -1 : 1})`, color: paljasta ? RONTGENVARIT[i] : '#e6f8fc', opacity: paljasta ? 0.92 : 0.62, filter: paljasta ? undefined : 'blur(1px)' }}>
        <Ikoni n={x.e} className="h-full w-full" />
      </span>
    ))}
  </div>
);

/** Etsintäkuulutus: kasvot puuttuvat, kunnes nimi selviää. */
const Juliste = ({ nimi }: { nimi?: string }) => (
  <div className="kortti flex shrink-0 -rotate-2 flex-col items-center justify-between px-[.8em] py-[.8em] text-center" style={{ fontSize: vh(2.6), width: vh(nimi ? 36 : 40), height: vh(nimi ? 44 : 50) }}>
    <span className="font-display leading-none tracking-wide" style={{ fontSize: vh(7) }}>Etsitään</span>
    <span className="grid w-full flex-1 place-items-center">
      {nimi ? <span data-testid="oikea-vastaus" className="font-display leading-[1.05] text-balance text-[#9a1c10]" style={{ fontSize: vh(Math.min(8, 58 / Math.max(...nimi.split(/[\s-]/).map((x) => x.length)))) }}>{nimi}</span>
        : <span aria-hidden className="grid place-items-center rounded-sm bg-muste font-display leading-none text-paperi" style={{ fontSize: vh(19), width: vh(23), height: vh(25) }}>?</span>}
    </span>
    <span className="kirjoituskone leading-tight">{nimi ? 'Tunnistettu' : 'Kuollut, elävä tai siltä väliltä'}</span>
  </div>
);

/** Kysytty luku puuttuu lapusta, mutta yksikkö näkyy: televisiossa on heti jotain, mihin katse osuu. */
const Lukulappu = ({ yksikko }: { yksikko: string }) => (
  <div aria-hidden className="kortti flex shrink-0 rotate-2 flex-col items-center justify-center gap-[1.5vh] px-[2vh] text-center" style={{ width: vh(46), height: vh(40) }}>
    <span className="font-display leading-none text-[#9a1c10]" style={{ fontSize: vh(22) }}>?</span>
    <span className="font-display leading-none" style={{ fontSize: vh(Math.min(7, 60 / Math.max(5, yksikko.length))) }}>{yksikko}</span>
  </div>
);

const Kirjain = ({ i, className = '' }: { i: number; className?: string }) => <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-sm bg-paperi font-display text-2xl leading-none text-muste ${className}`}>{KIRJAIMET[i]}</span>;

// ---------- televisio: tehtävä ----------

const Otsikko = ({ v, keskella = true }: { v: V; keskella?: boolean }) => (
  <div className={`flex flex-col gap-3 @3xl:gap-4 ${keskella ? 'items-center' : 'items-start [&_h1]:!text-left [&_p]:!text-left'}`}>
    <Lappu className="text-lg @3xl:text-2xl">{v.nimi}{v.topic && v.topic !== v.nimi ? `: ${v.topic.toLocaleLowerCase('fi')}` : ''}</Lappu>
    <Iso className={v.prompt.length > 60 ? 'text-3xl @3xl:text-[2.9rem]' : 'text-4xl @3xl:text-6xl'}>{v.muoto === 'tuomio' ? `Kuka teistä ${v.prompt}` : v.prompt}</Iso>
    <Teksti>{TEHTAVAOHJEET[v.muoto as Tehtavamuoto]}</Teksti>
  </div>
);
const Sivuttain = ({ kuva, children }: { kuva: ReactNode; children: ReactNode }) => (
  <div className="flex w-full max-w-[112rem] flex-col items-center justify-center gap-6 @3xl:flex-row @3xl:gap-14">{kuva}<div className="min-w-0 max-w-[52rem] flex-1">{children}</div></div>
);

export function TvTehtava({ v }: C) {
  switch (v.muoto as Tehtavamuoto) {
    case 'leikkaus': return <div className="flex w-full flex-col items-center gap-4"><Otsikko v={v} /><div className="rounded-lg bg-[#1a1512]/90 px-6 py-2"><Ruumis vaaka style={{ height: vh(40), width: vh(80) }} /></div></div>;
    case 'rontgen': return <Sivuttain kuva={<Rontgenkuva osat={v.osat} style={{ height: vh(50) }} />}><Otsikko v={v} keskella={false} /></Sivuttain>;
    case 'kuka': return <Sivuttain kuva={<Juliste />}><Otsikko v={v} keskella={false} /></Sivuttain>;
    case 'jarjestys': return (
      <div className="flex w-full max-w-[100rem] flex-col items-center gap-5 @3xl:gap-7">
        <Otsikko v={v} />
        <div className="grid w-full gap-2.5 @3xl:grid-cols-2 @3xl:gap-3.5">
          {(v.items as string[]).map((x, i) => <div key={x} className="flex min-h-16 items-center gap-4 rounded-md bg-[#120d0b]/88 px-3 py-2 @3xl:min-h-22 @3xl:px-4"><Kirjain i={i} className="@3xl:h-14 @3xl:w-14 @3xl:text-4xl" /><span className={`min-w-0 flex-1 leading-tight font-extrabold text-balance ${x.length > 24 ? 'text-xl @3xl:text-[1.8rem]' : 'text-2xl @3xl:text-[2.4rem]'}`}>{x}</span></div>)}
        </div>
      </div>
    );
    case 'arvio': return <Sivuttain kuva={<Lukulappu yksikko={v.yksikko} />}><Otsikko v={v} keskella={false} /></Sivuttain>;
    default: return <Sivuttain kuva={<Veri n="isanta" className="w-auto shrink-0" style={{ height: vh(56) }} />}><Otsikko v={v} keskella={false} /></Sivuttain>;
  }
}

// ---------- televisio: ratkaisu ----------

const Rivi = ({ ok, children }: { ok?: boolean; children: ReactNode }) => <li className={`flex min-w-0 items-center gap-3 rounded-md px-3 py-1.5 text-lg leading-tight font-bold @3xl:text-2xl ${ok ? 'bg-good text-muste' : 'bg-[#120d0b]/85'}`}>{children}</li>;
const lyhyt = (g: GameState, u: string) => (g.players[u]?.name ?? '').slice(0, 2);

export function TvRatkaisu({ v, g }: Pick<C, 'v' | 'g'>) {
  const vastaukset = (v.vastaukset ?? {}) as Record<string, any>;
  const tiesivat = v.tiesivat as string[];
  const vastanneet = Object.keys(vastaukset).filter((u) => g.players[u]);
  const oikein = tiesivat.length > 0 && <p className="varjo text-xl leading-snug font-bold text-balance @3xl:text-2xl">Oikein: {nimet(g, tiesivat)}</p>;
  switch (v.muoto as Tehtavamuoto) {
    case 'jarjestys': return (
      <>
        <ol className="grid gap-2 @3xl:gap-2.5">
          {(v.oikea as number[]).map((k, i) => (
            <li key={k} data-testid="oikea-vastaus" className="flex min-h-14 items-center gap-4 rounded-md bg-[#120d0b]/88 px-3 py-1.5 @3xl:min-h-18">
              <span className="w-8 text-center font-display text-3xl leading-none text-good @3xl:text-4xl">{i + 1}</span>
              <span className="min-w-0 flex-1 text-xl leading-tight font-extrabold text-balance @3xl:text-[1.9rem]">{v.items[k]}</span>
              <span className="shrink-0 text-base leading-tight font-semibold text-white/85 @3xl:text-xl">{v.tiedot[k]}</span>
            </li>
          ))}
        </ol>
        {oikein}
      </>
    );
    case 'leikkaus': return (
      <>
        <p className="varjo font-display text-3xl leading-none text-good @3xl:text-5xl">{v.vastaus}</p>
        <div className="grid place-items-center rounded-lg bg-[#1a1512]/90 px-4 py-2"><Ruumis vaaka kohdat={v.kohdat} merkit={vastanneet.map((u) => ({ p: vastaukset[u], nimi: lyhyt(g, u), ok: tiesivat.includes(u) }))} className="w-full" style={{ maxHeight: vh(42) }} /></div>
      </>
    );
    case 'arvio': {
      const rivit = vastanneet.sort((a, b) => Math.abs(vastaukset[a] - v.vastaus) - Math.abs(vastaukset[b] - v.vastaus));
      return (
        <>
          <p data-testid="oikea-vastaus" className="varjo font-display text-5xl leading-none text-good @3xl:text-7xl">{luku(v.vastaus)} <span className="text-3xl @3xl:text-4xl">{v.yksikko}</span></p>
          <ul className={`grid gap-2 ${rivit.length > 5 ? 'grid-cols-2' : ''}`}>{rivit.map((u) => <Rivi key={u} ok={tiesivat.includes(u)}><span className="min-w-0 flex-1 truncate">{g.players[u].name}</span><span className="shrink-0 font-display">{luku(vastaukset[u])}</span></Rivi>)}</ul>
        </>
      );
    }
    case 'kuka': return (
      <div className="flex items-center gap-6">
        <Juliste nimi={v.vastaus} />
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <ul className="grid gap-1.5">{(v.vihjeet as string[]).map((x, i) => <li key={x} className="varjo flex items-start gap-3 text-lg leading-snug font-semibold @3xl:text-2xl @3xl:leading-snug"><Kirjain i={i} className="!h-8 !w-8 !text-xl" /><span className="min-w-0">{x}</span></li>)}</ul>
          <ul className="flex flex-wrap gap-1.5">{vastanneet.map((u) => <li key={u} className={`rounded-md px-2.5 py-1 text-base leading-tight font-bold @3xl:text-lg ${tiesivat.includes(u) ? 'bg-good text-muste' : 'bg-[#120d0b]/85'}`}>{g.players[u].name}: {vastaukset[u]}</li>)}</ul>
        </div>
      </div>
    );
    case 'rontgen': return (
      <>
        <div className="flex items-center gap-5">
          <Rontgenkuva osat={v.osat} paljasta style={{ height: vh(38) }} />
          <ul className="grid gap-2">{(v.osat as Varjopala[]).map((x, i) => <li key={x.e} data-testid="oikea-vastaus" className="flex items-center gap-3 rounded-md bg-[#120d0b]/88 px-3 py-1.5 text-lg font-extrabold @3xl:text-2xl" style={{ color: RONTGENVARIT[i] }}><Ikoni n={x.e} className="h-8 w-8 @3xl:h-11 @3xl:w-11" />{(v.vaihtoehdot as Kuva[]).find((k) => k.e === x.e)?.n}</li>)}</ul>
        </div>
        {oikein}
      </>
    );
    case 'tuomio': {
      const saaneet = [...new Set(vastanneet.map((u) => vastaukset[u] as string))].map((u) => ({ u, aanet: vastanneet.filter((x) => vastaukset[x] === u) })).sort((a, b) => b.aanet.length - a.aanet.length).slice(0, 5);
      return (
        <ul className="grid gap-2">
          {saaneet.map(({ u, aanet }) => {
            const ok = (v.valitut as string[]).includes(u);
            return (
              <li key={u} data-testid={ok ? 'oikea-vastaus' : undefined} className={`flex items-center gap-4 rounded-md p-2 pr-4 ${ok ? 'bg-good text-muste' : 'bg-[#120d0b]/85'}`}>
                <Muotokuva g={g} uid={u} kuollut={!!vakiOf(v).find((x) => x.uid === u)?.kuollut} className={ok ? 'h-16 w-16 @3xl:h-20 @3xl:w-20' : 'h-12 w-12 @3xl:h-14 @3xl:w-14'} />
                <span className="min-w-0 flex-1 leading-tight"><span className={`block truncate font-extrabold ${ok ? 'text-2xl @3xl:text-4xl' : 'text-xl @3xl:text-2xl'}`}>{g.players[u]?.name}</span><span className="block text-base font-semibold @3xl:text-lg">Äänestivät: {nimet(g, aanet)}</span></span>
                <span className="shrink-0 font-display text-3xl leading-none @3xl:text-5xl">{aanet.length}</span>
              </li>
            );
          })}
        </ul>
      );
    }
    default: return null;
  }
}

// ---------- puhelin: vastaaminen ----------

const Ohje = ({ children }: { children: ReactNode }) => <p className="text-center text-base leading-snug text-white/85 matala:text-sm">{children}</p>;
const Haitta = ({ c, sormet }: { c: LeiriCtx; sormet: readonly number[] }) => (sormet.length > 0 ? <p className="rounded-md bg-[#5d0f0a] px-3 py-1.5 text-center text-base leading-snug font-bold matala:text-sm">{SORMIHAITTA[c.view.muoto as Tehtavamuoto]}</p> : null);

function Jarjestys({ c, sormet }: { c: LeiriCtx; sormet: readonly number[] }) {
  const items = c.view.items as string[];
  const paat = c.view.paat as [string, string];
  const [x, aseta] = useState<number[]>(Array.isArray(c.sent) ? (c.sent as number[]) : []);
  const paina = (i: number) => {
    if (x.includes(i)) return aseta(x.filter((k) => k !== i));
    const uusi = [...x, i];
    // viimeinen paikka täyttyy itsestään
    aseta(uusi.length === items.length - 1 ? [...uusi, items.findIndex((_, k) => !uusi.includes(k))] : uusi);
  };
  return (
    <>
      <Kehote>{c.view.prompt}</Kehote>
      {sormet.length ? <Haitta c={c} sormet={sormet} /> : <Ohje>Napauta järjestyksessä. Kaksi vierekkäistä saa olla väärin päin.</Ohje>}
      <div className="grid flex-1 content-center gap-2.5 matala:gap-2">
        {items.map((o, i) => {
          const n = x.indexOf(i);
          return (
            <Nappi key={o} disabled={!c.canAnswer} valittu={n >= 0} onClick={() => paina(i)} className="min-h-16 !justify-start !px-2.5 text-left !text-xl matala:min-h-13 matala:!text-lg">
              <span aria-hidden className={`grid h-10 w-10 shrink-0 place-items-center rounded-sm font-display text-2xl leading-none ${n >= 0 ? 'bg-muste text-paperi' : 'bg-white/15'}`}>{n >= 0 ? n + 1 : ''}</span>
              <span className="min-w-0 flex-1">{o}</span>
              {n >= 0 && (n === 0 || n === items.length - 1) && <span className="shrink-0 text-sm font-semibold">{paat[n ? 1 : 0]}</span>}
            </Nappi>
          );
        })}
      </div>
      <Nappi paa disabled={!c.canAnswer || x.length < items.length} onClick={() => c.send(x)}>{x.length < items.length ? (x.length ? 'Mikä on seuraava?' : `Aloita: ${paat[0].toLocaleLowerCase('fi')}`) : 'Lukitse järjestys'}</Nappi>
    </>
  );
}

function Leikkaus({ c, sormet }: { c: LeiriCtx; sormet: readonly number[] }) {
  const [p, setP] = useState<Piste | null>(Array.isArray(c.sent) ? (c.sent as Piste) : null);
  const ref = useRef<HTMLDivElement>(null);
  const rajaa = (x: number, y: number): Piste => [Math.round(Math.min(LEVEYS, Math.max(0, x))), Math.round(Math.min(PITUUS, Math.max(0, y)))];
  const osoita = (e: PointerEvent) => {
    if (!c.canAnswer || (e.type === 'pointermove' && !e.buttons)) return;
    const svg = ref.current?.querySelector('svg');
    const m = svg?.querySelector('g')?.getScreenCTM()?.inverse();
    if (!m) return;
    if (e.type === 'pointerdown') ref.current!.setPointerCapture(e.pointerId);
    const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
    setP(rajaa(q.x, q.y));
  };
  const nuolella = (e: KeyboardEvent) => {
    const s = ({ ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] } as Record<string, Piste>)[e.key];
    if (!s || !c.canAnswer) return;
    e.preventDefault();
    const [x, y] = p ?? [LEVEYS / 2, PITUUS / 2];
    setP(rajaa(x + s[0], y + s[1]));
  };
  return (
    <>
      <Kehote>{c.view.prompt}</Kehote>
      {sormet.length ? <Haitta c={c} sormet={sormet} /> : <Ohje>Uhri makaa selällään. Vedä tähtäin paikalleen.</Ohje>}
      <Tayttokuva suhde={(LEVEYS + 8) / (PITUUS + 16)} className="min-h-72">
        <div ref={ref} role="application" aria-label="Tähtäin: liikuta nuolinäppäimillä" tabIndex={0} onPointerDown={osoita} onPointerMove={osoita} onKeyDown={nuolella} className="h-full w-full touch-none rounded-lg bg-[#1a1512]/90 select-none">
          <Ruumis className="h-full w-full">
            {p && <g stroke="#ffb931" strokeWidth="2.5" fill="none"><path d={`M0 ${p[1]}H${p[0] - 14}M${p[0] + 14} ${p[1]}H${LEVEYS}M${p[0]} 0V${p[1] - 14}M${p[0]} ${p[1] + 14}V${PITUUS}`} opacity=".55" /><circle cx={p[0]} cy={p[1]} r={26 * osumaKerroin(sormet)} strokeWidth="5" /><circle cx={p[0]} cy={p[1]} r="3" fill="#ffb931" /></g>}
          </Ruumis>
        </div>
      </Tayttokuva>
      <Nappi paa disabled={!c.canAnswer || !p} onClick={() => c.send(p)}>{p ? 'Leikkaa tästä' : 'Osoita kohta'}</Nappi>
    </>
  );
}

function Arvio({ c, sormet }: { c: LeiriCtx; sormet: readonly number[] }) {
  const [x, setX] = useState(typeof c.sent === 'number' ? String(c.sent) : '');
  const poissa = puuttuvatNumerot(sormet);
  const lisaa = (n: number) => setX((s) => (Number(s + n) > ARVIO.enintaan ? s : String(Number(s + n))));
  const numero = (n: number) => (poissa.includes(n)
    ? <span key={n} role="img" aria-label={`Numero ${n} puuttuu`} className="grid min-h-13 place-items-center rounded-xl bg-[#5d0f0a] font-display text-3xl text-white/70 line-through matala:min-h-11">{n}</span>
    : <Nappi key={n} disabled={!c.canAnswer} onClick={() => lisaa(n)} className="min-h-13 !py-1 font-display !text-3xl matala:!min-h-11">{n}</Nappi>);
  return (
    <>
      <Kehote>{c.view.prompt}</Kehote>
      {sormet.length ? <Haitta c={c} sormet={sormet} /> : <Ohje>{TEHTAVAOHJEET.arvio}</Ohje>}
      <div aria-live="polite" className="flex items-baseline justify-center gap-3 rounded-xl bg-paperi px-4 py-2 text-muste"><span className="font-display text-4xl leading-tight matala:text-3xl">{x ? luku(Number(x)) : '–'}</span><span className="text-xl font-bold">{c.view.yksikko}</span></div>
      <div className="grid flex-1 grid-cols-3 content-center gap-2">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(numero)}
        <span />{numero(0)}
        <Nappi disabled={!c.canAnswer || !x} onClick={() => setX(x.slice(0, -1))} className="min-h-13 !py-1 matala:!min-h-11">Pyyhi</Nappi>
      </div>
      <Nappi paa disabled={!c.canAnswer || !x} onClick={() => c.send(Number(x))}>Lukitse arvaus</Nappi>
    </>
  );
}

function Kuka({ c, sormet }: { c: LeiriCtx; sormet: readonly number[] }) {
  const vihjeet = (c.secret?.vihjeet ?? []) as string[];
  return (
    <>
      <Kehote>{c.view.prompt}</Kehote>
      <ul className="grid flex-1 content-center gap-2 matala:gap-1.5">
        {vihjeet.map((x, i) => (
          <li key={i} className={`flex min-h-14 items-center gap-3 rounded-md px-2.5 py-1.5 text-lg leading-tight font-semibold matala:min-h-11 matala:text-base ${x ? 'bg-black/45' : 'bg-[#5d0f0a]'}`}>
            <Kirjain i={i} className={`!h-8 !w-8 !text-xl ${x ? '' : 'line-through opacity-80'}`} /><span className="min-w-0">{x || 'Sormi poissa: tämä vihje jää pimeäksi.'}</span>
          </li>
        ))}
      </ul>
      {sormet.length === 0 && <Ohje>Kirjoita, kuka tai mikä puhuu.</Ohje>}
      <Tekstikentta c={c} max={KUKA_PITUUS} vihje="Kuka minä olen?" />
    </>
  );
}

function Rontgen({ c, sormet }: { c: LeiriCtx; sormet: readonly number[] }) {
  const [x, setX] = useState<number[]>(Array.isArray(c.sent) ? (c.sent as number[]) : []);
  const n = rontgenValintoja(sormet);
  return (
    <>
      <Kehote>{c.view.prompt}</Kehote>
      {sormet.length ? <Haitta c={c} sormet={sormet} /> : <Ohje>Katso kuvaa televisiosta. Valitse neljä: yksi saa mennä väärin.</Ohje>}
      <div className="grid flex-1 grid-cols-3 content-center gap-2">
        {(c.view.vaihtoehdot as Kuva[]).map((k, i) => (
          <Nappi key={k.e} disabled={!c.canAnswer || (x.length >= n && !x.includes(i))} valittu={x.includes(i)} onClick={() => setX(x.includes(i) ? x.filter((y) => y !== i) : [...x, i])} className={`min-h-24 !flex-col !gap-1 !px-0.5 !py-1.5 leading-tight whitespace-nowrap matala:min-h-20 ${k.n.length > 12 ? '!text-[.82rem] matala:!text-[.74rem]' : k.n.length > 9 ? '!text-sm' : '!text-base matala:!text-sm'}`}>
            <Ikoni n={k.e} className="h-11 w-11 matala:h-9 matala:w-9" />{k.n}
          </Nappi>
        ))}
      </div>
      <Nappi paa disabled={!c.canAnswer || x.length < n} onClick={() => c.send(x)}>{x.length < n ? `Valittu ${x.length}/${n}` : 'Lukitse esineet'}</Nappi>
    </>
  );
}

function Tuomio({ c }: { c: LeiriCtx }) {
  const vaki = c.view.vaki as { uid: string }[];
  const monta = vaki.length > 5;
  return (
    <>
      <Kehote>Kuka teistä {c.view.prompt}</Kehote>
      <Ohje>Vähemmistö joutuu kellariin. Myös itseään saa äänestää.</Ohje>
      <div className={`grid flex-1 content-center gap-2.5 matala:gap-2 ${monta ? 'grid-cols-2' : ''}`}>
        {vaki.map(({ uid }) => <Nappi key={uid} disabled={!c.canAnswer} valittu={c.sent === uid} onClick={() => c.send(uid)} className={`min-h-15 !text-xl matala:min-h-12 ${monta ? '!px-2 !text-lg' : ''}`}><span className="min-w-0 truncate">{c.players[uid]?.name}</span></Nappi>)}
      </div>
    </>
  );
}

export function PuhelinTehtava({ c, sormet }: { c: LeiriCtx; sormet: readonly number[] }) {
  const p = { c, sormet };
  switch (c.view.muoto as Tehtavamuoto) {
    case 'jarjestys': return <Jarjestys {...p} />;
    case 'leikkaus': return <Leikkaus {...p} />;
    case 'arvio': return <Arvio {...p} />;
    case 'kuka': return <Kuka {...p} />;
    case 'rontgen': return <Rontgen {...p} />;
    case 'tuomio': return <Tuomio c={c} />;
    default: return null;
  }
}

/** Oma vastaus ratkaisun vieressä niissä tehtävissä, joita kaksi vierekkäistä korttia ei selitä. */
export function PuhelinRatkaisu({ c }: { c: LeiriCtx }) {
  const { view: v } = c;
  const oma = v.vastaukset?.[c.uid];
  switch (v.muoto as Tehtavamuoto) {
    case 'jarjestys': return (
      <ol className="grid gap-2 matala:gap-1.5">
        {(v.oikea as number[]).map((k, i) => {
          const minun = Array.isArray(oma) ? oma.indexOf(k) : -1;
          return (
            <li key={k} className="flex min-h-12 items-center gap-3 rounded-md bg-black/45 px-3 py-1.5 text-lg leading-tight font-extrabold matala:text-base">
              <span className="font-display text-2xl leading-none text-good">{i + 1}</span><span className="min-w-0 flex-1">{v.items[k]}{v.tiedot[k] && <span className="block text-sm font-semibold text-white/80">{v.tiedot[k]}</span>}</span>
              {minun >= 0 && <span className={`shrink-0 rounded-full px-2.5 py-1 text-sm ${minun === i ? 'bg-good text-muste' : 'bg-white/15'}`}>Sinulla {minun + 1}.</span>}
            </li>
          );
        })}
      </ol>
    );
    case 'leikkaus': return (
      <>
        <p className="text-center text-xl font-extrabold">{v.prompt} <span className="text-good">{v.vastaus}</span></p>
        <Tayttokuva suhde={(LEVEYS + 8) / (PITUUS + 16)} className="min-h-60 max-h-[26rem]"><Ruumis className="h-full w-full rounded-lg bg-[#1a1512]/90" kohdat={v.kohdat} merkit={oma ? [{ p: oma as Piste, nimi: 'S', ok: (v.tiesivat as string[]).includes(c.uid) }] : []} /></Tayttokuva>
      </>
    );
    case 'rontgen': {
      const kuvat = v.vaihtoehdot as Kuva[];
      const omat = Array.isArray(oma) ? (oma as number[]) : [];
      return (
        <ul className="grid gap-2 matala:gap-1.5">
          {[...(v.oikeat as number[]), ...omat.filter((i) => !v.oikeat.includes(i))].map((i) => {
            const ok = (v.oikeat as number[]).includes(i);
            return <li key={i} className={`flex min-h-12 items-center gap-3 rounded-md px-3 py-1 text-lg leading-tight font-extrabold ${ok ? 'bg-good text-muste' : 'bg-black/45'}`}><Ikoni n={kuvat[i].e} className="h-8 w-8 shrink-0" /><span className={`min-w-0 flex-1 break-words ${ok ? '' : 'line-through'}`}>{kuvat[i].n}</span>{omat.includes(i) && (ok ? <Rasti /> : <span className="shrink-0 text-sm">Valitsit</span>)}</li>;
          })}
        </ul>
      );
    }
    default: return null;
  }
}
export const OMA_RATKAISU: readonly string[] = ['jarjestys', 'leikkaus', 'rontgen'];
