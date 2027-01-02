import { useEffect, useId, type CSSProperties, type ReactNode } from 'react';
import { HIIRI_ALKU_MS, HIIRI_JUOKSU_MS, hiiriKesto, type HiiriLiike, type HiiriPiilo } from '@halina/engine';
import { useAskelet } from '../lib/animaatiot.ts';
import { sfx } from '../lib/sound.ts';
import { Kuva } from './kuvat.tsx';
import { Hahmo } from './sammakko.tsx';
import { Nappi } from './osat.tsx';
import { Ohje, Otsikko, type C } from './palikat.tsx';
import { Iso, Kehote, Pieni, Tayttokuva, type LeiriCtx } from './puhelinosat.tsx';

/** Missä hiiri?: televisio ja puhelin. Säännöt: packages/engine/src/modes/leiri/hiiri.ts */

/** Ylösalaisin oleva emalimuki. Kaikki mukit ovat täsmälleen samanlaisia, joten niistä ei voi päätellä mitään. */
export function Muki({ className = 'h-full w-full' }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="-5 0 200 200" aria-hidden className={className}>
      <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#d9cdaf" /><stop offset=".28" stopColor="#fbf4e2" /><stop offset=".7" stopColor="#efe5cc" /><stop offset="1" stopColor="#cbbd9b" /></linearGradient></defs>
      <g stroke="#3a2a22" strokeWidth="5" strokeLinejoin="round">
        <path d="M150 62C186 54 196 84 189 112C183 138 164 146 152 138L151 121C160 126 169 118 172 104C176 86 168 78 151 82Z" fill="#e4d9bf" />
        <path d="M36 34C36 20 46 12 60 12H130C144 12 154 20 154 34L161 176H29Z" fill={`url(#${id})`} />
        <rect x="20" y="172" width="150" height="20" rx="10" fill="#2d5f96" />
      </g>
      <path d="M51 42L46 158" stroke="#fff" strokeOpacity=".75" strokeWidth="9" strokeLinecap="round" />
      <path d="M62 24H122" stroke="#fff" strokeOpacity=".5" strokeWidth="5" strokeLinecap="round" />
      <g fill="#a89875">{[[80, 62], [122, 50], [104, 98], [136, 120], [72, 132], [118, 150], [92, 36], [140, 82]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.2" />)}</g>
    </svg>
  );
}
export const PiiloKuva = ({ n, className = '' }: { n: HiiriPiilo; className?: string }) => <Kuva n={n} ikoni={n === 'hiiri' ? 'mouse' : 'cookie'} className={className} ikoniin={`${className} text-[#e9dccb]`} />;

interface LautaMuki { paikka: number; nosto?: boolean; /** -1 = väistää taakse, 1 = kulkee edestä */ kaari?: -1 | 0 | 1; /** päällekkäisyys koko vaihdon ajan, jotta järjestys ei vaihdu kesken */ taso?: number }
interface LautaPiilo { paikka: number; nakyy: boolean; peili?: boolean; liike?: string; edessa?: boolean }
/** Mitat mukin paikan leveyksinä: nostovara, muki, numerot ja arvaajien kasvot. */
const KORKEUS = 2.08;
const POHJA = 1.4;
const MUKI = 0.9;
const PIILOT: Record<HiiriPiilo, [leveys: number, korkeus: number]> = { hiiri: [0.78, 0.27], pipari: [0.4, 0.4] };
export const laudanSuhde = (n: number) => n / KORKEUS;

/** Pöytä, mukit ja niiden alla olevat. Koko tulee ympäröivästä laatikosta (suhde: laudanSuhde). */
export function Mukilauta({ mukit, piilot, siirto = 0, numerot = false, oikea, alle }: { mukit: LautaMuki[]; piilot: Partial<Record<HiiriPiilo, LautaPiilo>>; /** vaihdon kesto (ms) */ siirto?: number; numerot?: boolean; /** paikka, joka näytetään oikeana */ oikea?: number; alle?: (paikka: number) => ReactNode }) {
  const n = mukit.length;
  const u = (x: number) => `${(x * 100) / n}cqw`;
  const kohta = (p: number): CSSProperties => ({ left: `${((p + 0.5) * 100) / n}%` });
  return (
    <div className="[container-type:inline-size] absolute inset-0">
      <div aria-hidden className="absolute inset-x-0 bottom-0 rounded-[4cqw] border-t-[1cqw] border-[#f3dcb0] shadow-2xl" style={{ top: u(1.16), background: 'repeating-linear-gradient(0deg,#d3a871 0 5cqw,#b98d58 5cqw 5.3cqw)' }} />
      {(Object.keys(piilot) as HiiriPiilo[]).map((k) => {
        const p = piilot[k]!;
        const [w, h] = PIILOT[k];
        return (
          <div key={k} data-piilo={k} className={`aina absolute ${p.nakyy ? '' : 'opacity-0'}`} style={{ ...kohta(p.paikka), top: u(POHJA - h), width: u(w), height: u(h), marginLeft: u(-w / 2), transition: p.liike, ...(p.edessa ? { zIndex: 4 } : {}) }}>
            <span className="block h-full w-full" style={p.peili ? { transform: 'scaleX(-1)' } : undefined}><PiiloKuva n={k} className="h-full w-full" /></span>
          </div>
        );
      })}
      {mukit.map((m, i) => (
        // mukien liike on koko peli: se näkyy, vaikka animaatiot olisivat pois
        <div key={i} className="aina absolute" style={{ ...kohta(m.paikka), top: u(POHJA - MUKI), width: u(MUKI), height: u(MUKI), marginLeft: u(-MUKI / 2), zIndex: m.taso ?? 2, transform: `translateY(${u(m.nosto ? -0.47 : (m.kaari ?? 0) * 0.27)})`, transition: `left ${siirto}ms ease-in-out, transform ${m.kaari || !m.nosto ? Math.max(siirto / 2, 300) : 400}ms ease-in-out` }}>
          <Muki className="h-full w-full drop-shadow-[0_6px_6px_rgba(0,0,0,.35)]" />
        </div>
      ))}
      {numerot && mukit.map((_, p) => (
        <div key={p} className="absolute flex -translate-x-1/2 flex-col items-center" style={{ ...kohta(p), top: u(1.46), width: u(0.96), gap: u(0.04) }}>
          <span data-testid={oikea === p ? 'oikea-vastaus' : undefined} className={`grid place-items-center rounded-full font-display leading-none font-extrabold ${oikea === p ? 'bg-good text-muste ring-[.6cqw] ring-white' : 'bg-paperi text-muste'}`} style={{ width: u(0.29), height: u(0.29), fontSize: u(0.19) }}>{p + 1}</span>
          {alle?.(p)}
        </div>
      ))}
    </div>
  );
}

/** Mukien tilanne hetkellä t (ms vaiheen alusta). */
export function hiiriTilanne({ mukeja, alku, liikkeet, ms }: { mukeja: number; alku: Partial<Record<HiiriPiilo, number>>; liikkeet: HiiriLiike[]; ms: number }, t: number) {
  const paikat = Array.from({ length: mukeja }, (_, i) => i);
  const hiiri: LautaPiilo = { paikka: alku.hiiri!, nakyy: t < 2500 };
  const pipari: LautaPiilo | undefined = alku.pipari === undefined ? undefined : { paikka: alku.pipari, nakyy: t < 2500 };
  const mukit: LautaMuki[] = paikat.map((paikka) => ({ paikka, nosto: t < 1900 && (paikka === alku.hiiri || paikka === alku.pipari) }));
  let alkaa = HIIRI_ALKU_MS;
  let monesko = 0;
  for (const { t: laji, a, b } of liikkeet) {
    if (t < alkaa) break;
    monesko++;
    const kulunut = t - alkaa;
    const ma = mukit.find((m) => m.paikka === a)!;
    const mb = mukit.find((m) => m.paikka === b)!;
    if (laji === 'vaihto') {
      const kaari = kulunut < ms / 2 ? 1 : 0;
      Object.assign(ma, { paikka: b, kaari, taso: kulunut < ms ? 3 : 2 });
      Object.assign(mb, { paikka: a, kaari: -kaari, taso: kulunut < ms ? 1 : 2 });
      for (const p of [hiiri, pipari]) if (p) p.paikka = p.paikka === a ? b : p.paikka === b ? a : p.paikka;
      alkaa += ms;
    } else {
      const juoksee = kulunut < HIIRI_JUOKSU_MS;
      ma.nosto = mb.nosto = kulunut < 1500;
      if (kulunut >= 450) hiiri.paikka = b;
      Object.assign(hiiri, { nakyy: kulunut < 2000, peili: juoksee && b < a, edessa: kulunut >= 450 && kulunut < 1300, liike: juoksee && kulunut >= 450 ? 'left 850ms ease-in-out' : undefined });
      alkaa += HIIRI_JUOKSU_MS;
    }
  }
  return { mukit, piilot: { hiiri, ...(pipari ? { pipari } : {}) }, monesko };
}

// ---------- televisio ----------

function SekoitusTv({ c }: { c: C }) {
  const { v, aika } = c;
  // pelin yleinen tahti voi venyttää vaihetta: esitys venyy samassa suhteessa
  const suhde = aika ? hiiriKesto(v as never) / aika.kesto : 1;
  const { mukit, piilot, monesko } = hiiriTilanne(v as never, (aika?.kulunut ?? 0) * suhde);
  useEffect(() => {
    if (!monesko) return;
    if (v.liikkeet[monesko - 1].t === 'juoksu') sfx.pop();
    else sfx.tick();
  }, [monesko]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Otsikko pieni>{v.alku.pipari !== undefined ? 'Seuratkaa hiirtä ja piparia' : 'Seuratkaa hiirtä'}</Otsikko>
      <Tayttokuva suhde={laudanSuhde(v.mukeja)} className="min-h-72"><Mukilauta mukit={mukit} piilot={piilot} siirto={(v.ms * 0.92) / suhde} /></Tayttokuva>
    </>
  );
}

const paikoillaan = (n: number, nosto = false): LautaMuki[] => Array.from({ length: n }, (_, paikka) => ({ paikka, nosto }));
const Kysytty = ({ n }: { n: HiiriPiilo }) => <PiiloKuva n={n} className={n === 'hiiri' ? 'h-10 w-auto @3xl:h-16' : 'h-12 w-auto @3xl:h-20'} />;

function TulosTv({ c }: { c: C }) {
  const { v, g } = c;
  const auki = useAskelet(1, 700) >= 1;
  const loppu = v.loppu as Record<HiiriPiilo, number>;
  const kysymys = v.kysymys as HiiriPiilo;
  const arvaajat = Object.entries(v.valinnat as Record<string, number>).filter(([u]) => g.players[u]);
  const osui = arvaajat.filter(([, p]) => p === loppu[kysymys]).length;
  const nimi = kysymys === 'hiiri' ? ['hiiren', 'Hiiri'] : ['piparin', 'Pipari'];
  return (
    <>
      <Otsikko>{!auki ? 'Mukit ylös!' : !osui ? `${nimi[1]} oli hyvässä piilossa!` : osui === arvaajat.length && osui > 1 ? `Kaikki löysivät ${nimi[0]}!` : `${nimi[1]} löytyi!`}</Otsikko>
      <Tayttokuva suhde={laudanSuhde(v.mukeja)} className="min-h-72">
        <Mukilauta mukit={paikoillaan(v.mukeja, auki)} numerot oikea={auki ? loppu[kysymys] : undefined} piilot={Object.fromEntries(Object.entries(loppu).map(([k, paikka]) => [k, { paikka, nakyy: auki }]))}
          alle={(p) => {
            const omat = arvaajat.filter(([, x]) => x === p);
            return <span className="flex flex-wrap justify-center gap-[.4cqw]">{omat.map(([u]) => <Hahmo key={u} c={g} u={u} className={omat.length > 3 ? 'h-[2.5cqw] w-[2.5cqw]' : 'h-[4.3cqw] w-[4.3cqw]'} />)}</span>;
          }} />
      </Tayttokuva>
    </>
  );
}

export function HiiriTv({ c }: { c: C }) {
  const { v } = c;
  if (v.kind === 'l-hiiri-sekoitus') return <SekoitusTv key={v.index} c={c} />;
  if (v.kind === 'l-hiiri-tulos') return <TulosTv key={v.index} c={c} />;
  return (
    <>
      <div className="flex items-center justify-center gap-6"><Kysytty n={v.kysymys} /><Otsikko>{v.kysymys === 'hiiri' ? 'Missä hiiri on?' : 'Missä pipari on?'}</Otsikko></div>
      <Tayttokuva suhde={laudanSuhde(v.mukeja)} className="min-h-72"><Mukilauta mukit={paikoillaan(v.mukeja)} piilot={{}} numerot /></Tayttokuva>
      <Ohje>Painakaa puhelimesta samaa mukia.</Ohje>
    </>
  );
}

// ---------- puhelin ----------

export function HiiriPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, secret, uid } = c;
  const kysymys = (v.kysymys ?? 'hiiri') as HiiriPiilo;
  const iso = kysymys === 'hiiri' ? 'h-auto w-52 matala:w-40' : 'h-36 w-auto matala:h-24';
  if (v.kind === 'l-hiiri-sekoitus')
    return <Iso><span className="flex items-center gap-4"><PiiloKuva n="hiiri" className={v.alku.pipari !== undefined ? 'h-auto w-40' : 'h-auto w-56'} />{v.alku.pipari !== undefined && <PiiloKuva n="pipari" className="h-24 w-auto" />}</span>Katso televisiota!<Pieni>{v.alku.pipari !== undefined ? 'Minkä mukien alle nämä jäävät?' : 'Minkä mukin alle hiiri jää?'}</Pieni></Iso>;
  if (v.kind === 'l-hiiri-tulos') {
    const oikea = v.loppu[kysymys] as number;
    const oma = v.valinnat[uid] as number | undefined;
    const osui = oma === oikea;
    return (
      <Iso>
        <PiiloKuva n={kysymys} className={iso} />
        {osui ? (kysymys === 'hiiri' ? 'Löysit hiiren!' : 'Löysit piparin!') : kysymys === 'hiiri' ? 'Hiiri olikin täällä' : 'Pipari olikin täällä'}
        <span className={`relative block h-32 w-32 ${osui ? '' : 'opacity-90'}`}><Muki /><span className="absolute inset-x-0 top-[38%] pr-[3%] text-center font-display text-5xl leading-none font-extrabold text-muste">{oikea + 1}</span></span>
        {osui && <span className="rounded-full bg-good px-5 py-1.5 font-display text-3xl font-extrabold text-muste">+100</span>}
      </Iso>
    );
  }
  return (
    <>
      <Kehote>{kysymys === 'hiiri' ? 'Missä hiiri on?' : 'Missä pipari on?'}</Kehote>
      <div className="grid flex-1 place-items-center"><PiiloKuva n={kysymys} className={iso} /></div>
      <div role="group" aria-label="Mukit" className="grid flex-[1.6] gap-1.5" style={{ gridTemplateColumns: `repeat(${v.mukeja}, minmax(0, 1fr))` }}>
        {Array.from({ length: v.mukeja as number }, (_, p) => {
          const pois = secret?.pois === p;
          return (
            <Nappi key={p} aria-label={`Muki ${p + 1}`} disabled={!c.canAnswer || pois} valittu={c.sent === p} onClick={() => c.send(p)} className={`min-h-36 !flex-col !justify-center !gap-2 !px-0.5 ${pois ? '!opacity-25' : ''}`}>
              <Muki className="h-auto w-full max-w-24" />
              <span className="font-display text-3xl leading-none font-extrabold">{p + 1}</span>
            </Nappi>
          );
        })}
      </div>
    </>
  );
}
