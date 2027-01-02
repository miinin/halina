import { Kasvot } from '../components/ui.tsx';
import { pisinPala, rivitettava } from '../lib/nimet.ts';
import { Fragment, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { kolmeArvatut } from '@halina/engine';
import { SAHKE_MS, useAnimaatiot, useAskelet } from '../lib/animaatiot.ts';
import { t } from '../i18n/fi.ts';
import { Kuvakortti, Nimi, Ohje, Otsikko, Pilleri, Rasti, Tehtava, Vastaus, type C } from './palikat.tsx';
import { Ikoni, Laite } from './osat.tsx';
import { Piirros } from './piirto.tsx';
import { Pommi } from './pommiStage.tsx';
import { PorukkaTv } from './porukka.tsx';
import { PaikkaKuva, type Paikka } from './paikat.tsx';
import { Koodikuva, KORTTIPOHJA, Kuvio, Laita, laitaan, Poyta, TvKortti, type PoydanKortti } from './koodinimet.tsx';
import { KUVIA_RINNAKKAIN } from '../lib/ruudukko.ts';
import { KuvaRuudukko, onKuvapoyta } from './kuvapoyta.tsx';
import { PariTv } from './koodipari.tsx';
import { SammakkoTv } from './sammakko.tsx';
import { HukkaTv } from './hukkasana.tsx';
import { VaistoTv } from './vaisto.tsx';
import { PokkaTv } from './pokkanoppa.tsx';
import { KaappiTv } from './kassakaappi.tsx';
import { KarkuriTv } from './karkuri.tsx';
import { HiiriTv } from './hiiri.tsx';
import { ApinoiTv } from './apinoi.tsx';
import { KymppiTv } from './kymppi.tsx';
import { SahkeTv } from './salasahke.tsx';
import { LonkeroTv } from './lonkero.tsx';
import { TikkiTv } from './tikkipelit.tsx';
import { KOLME_OSAT, ROOLIT, type Rooli } from './uudet.ts';
import { Kuva } from './kuvat.tsx';

/** Joulukuun 2026 uusien pelien iso näyttö. Koko: 1280 × 720, josta otsikko ja vastanneet vievät noin 170. */

const nousu = (i: number, askel = 0.06) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * askel, duration: 0.35 } });

/** Laitteiden nimilaput. */
export function Laput({ uids, c, tyhja = 'ei kukaan', pieni = false }: { uids: string[]; c: C; tyhja?: string; pieni?: boolean }) {
  if (!uids.length) return <span className="text-white/75">{tyhja}</span>;
  return <span className={`inline-flex flex-wrap items-center justify-center gap-1.5 ${pieni ? '[&>span]:!px-2.5 [&>span]:!py-0.5 [&>span]:!text-base @3xl:[&>span]:!text-xl' : ''}`}>{uids.map((u) => <Laite key={u} p={c.g.players[u]} leirit={c.leirit} />)}</span>;
}

/** Jäljellä oleva aika isona: minuutit ja sekunnit. */
export function Kello({ c, iso = false }: { c: C; iso?: boolean }) {
  const s = Math.max(0, Math.ceil(((c.aika?.kesto ?? 0) - (c.aika?.kulunut ?? 0)) / 1000));
  return (
    <div role="timer" className={`varjo font-display font-extrabold tabular-nums ${iso ? 'text-6xl @3xl:text-[8.5rem]' : 'text-5xl @3xl:text-8xl'} leading-none ${s <= 10 ? 'text-accent2' : ''}`}>
      {Math.floor(s / 60)}:{String(s % 60).padStart(2, '0')}
    </div>
  );
}

/** Paljastus kolmessa nopeassa askeleessa: kuka valitsi mitä, kuka keksi valheet ja lopuksi totuus. Yhteensä vajaat kaksi sekuntia. */
function Vaihtoehdot({ c }: { c: C }) {
  const { v } = c;
  const reveal = v.kind === 'l-valhe-reveal';
  const askel = useAskelet(2, 750, 550);
  const o = v.options as { id: string; text: string; uids: string[]; truth?: boolean; talo?: boolean }[];
  const tiivis = o.length > 8;
  return (
    <div className={`grid w-full gap-2.5 @3xl:gap-3.5 ${o.length > 4 ? 'grid-cols-2' : 'max-w-5xl'} ${o.length > 8 ? '@3xl:grid-cols-3' : ''}`}>
      {o.map((x, i) => {
        const totta = reveal && x.truth && askel >= 2;
        const vale = reveal && !x.truth && askel >= 1;
        return (
          <motion.div key={x.id} {...(reveal ? { initial: false, animate: { scale: totta ? 1.04 : 1 } } : nousu(i, 0.04))} className={`flex flex-col justify-center rounded-2xl px-4 transition-colors duration-200 ${tiivis ? 'min-h-12 py-1.5' : 'min-h-16 py-2'} ${totta ? 'z-10 bg-good text-muste outline-[6px] outline-white' : vale ? 'bg-black/55' : 'lasi'}`}>
            <span className={`leading-tight font-extrabold text-balance ${tiivis ? 'text-lg @3xl:text-2xl' : 'text-xl @3xl:text-3xl'} ${vale ? 'opacity-75' : ''}`}>{x.text}</span>
            {reveal && (
              <span className="mt-1 flex min-h-7 flex-wrap items-center gap-1.5 text-base font-bold @3xl:min-h-9 @3xl:text-xl">
                {totta && <span className="flex items-center gap-1.5 rounded-full bg-muste px-3 text-lg text-good @3xl:text-2xl"><Rasti />{t.oikeaVastaus}</span>}
                {vale && (x.talo ? <span className="opacity-80">Pelin keksimä</span> : <span>Keksi: <b className="text-accent">{x.uids.map((u) => c.g.players[u]?.name).join(', ')}</b></span>)}
                {(v.aanet[x.id] ?? []).length > 0 && <Laput uids={v.aanet[x.id]} c={c} pieni />}
              </span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

function Valhe({ c }: { c: C }) {
  const { v } = c;
  const kysy = v.kind === 'l-valhe-write';
  return (<><Otsikko pieni={!kysy}>{v.prompt}</Otsikko>{kysy ? <Ohje>Keksikää uskottava väärä vastaus. Pisteitä saa, kun muut uskovat sen.</Ohje> : <Vaihtoehdot c={c} />}</>);
}

// ---------- rikkinäinen puhelin ----------

/** Ketju aukeaa kohta kerrallaan vetäjän tahtiin: uusin kohta on isoin ja vanhat siirtyvät sen viereen. */
function Ketju({ c }: { c: C }) {
  const { v } = c;
  const reveal = v.kind === 'l-puhelin-reveal';
  const avaus = v.kind === 'l-puhelin-avaus';
  const k = v.ketju as { laji: 'lause' | 'kuva'; arvo: string; uid?: string }[];
  const eniten = Math.max(1, ...Object.values((v.aanet ?? {}) as Record<string, string[]>).map((a) => a.length));
  return (
    <>
      <Otsikko pieni>{reveal ? 'Näin siinä kävi' : k.length === 1 && avaus ? 'Tästä se alkoi' : 'Mitä lauseelle tapahtui?'}</Otsikko>
      <div className="flex w-full items-stretch justify-center gap-7">
        {k.map((x, i) => {
          const n = ((v.aanet?.[String(i)] ?? []) as string[]).length;
          const uusin = avaus && i === k.length - 1;
          return (
            <motion.div key={i} initial={reveal ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} style={{ flexGrow: uusin ? 2.4 : 1 }} className={`relative flex w-0 flex-col items-center gap-2 transition-all duration-300 ${uusin ? 'max-w-[34rem]' : 'max-w-60'}`}>
              {i > 0 && <span aria-hidden className="varjo absolute top-1/2 -left-6 -translate-y-1/2 text-3xl font-black">›</span>}
              <span className="rounded-full bg-black/45 px-3 text-lg font-extrabold">{i + 1}</span>
              <div className={`grid w-full place-items-center overflow-hidden rounded-2xl ${avaus ? 'h-[calc(var(--tvh,1vh)*46)]' : 'h-[calc(var(--tvh,1vh)*33)]'} ${reveal && n === eniten ? 'outline-8 outline-accent' : ''} ${x.laji === 'lause' ? 'kortti p-3 [container-type:inline-size]' : ''}`}>
                {/* pisin sana mahtuu aina riville */}
                {x.laji === 'lause' ? <span className="text-center leading-tight font-extrabold text-balance" style={{ fontSize: `min(${uusin ? 3.75 : 1.7}rem, ${(155 / pisinPala(x.arvo)).toFixed(1)}cqi)` }}>{x.arvo}</span> : <Piirros kuva={x.arvo} className="h-full w-full" />}
              </div>
              {x.uid && <Laput uids={[x.uid]} c={c} />}
              {reveal && <span className="varjo text-xl font-bold @3xl:text-2xl">{n ? (n === 1 ? '1 ääni' : `${n} ääntä`) : ' '}</span>}
            </motion.div>
          );
        })}
      </div>
      {!reveal && <Ohje>{avaus ? `Kohta ${k.length}/${v.pituus}. Seuraava kohta aukeaa Jatka-napista.` : 'Äänestäkää puhelimesta ketjun hauskinta kohtaa. Omaa kohtaa ei voi valita.'}</Ohje>}
    </>
  );
}

const Askeleet = ({ askel, pituus }: { askel: number; pituus: number }) => (
  <div className="flex gap-3" role="img" aria-label={`Vaihe ${askel + 1}/${pituus}`}>
    {Array.from({ length: pituus }, (_, i) => (
      <span key={i} className={`grid h-12 w-12 place-items-center rounded-full @3xl:h-16 @3xl:w-16 ${i === askel ? 'bg-accent text-muste' : i < askel ? 'bg-paperi text-muste' : 'bg-black/40 text-white/60'}`}>
        <Ikoni n={i % 2 ? 'paint-brush' : 'conversation'} className="h-7 w-7 @3xl:h-9 @3xl:w-9" />
      </span>
    ))}
  </div>
);

// ---------- vakooja ----------

/**
 * Kuvat liukuvat hitaasti ohi kahtena rivinä. Nauha on noin kahden ruudun levyinen, joten kuvat ovat kokonaisia ja
 * isoja ja jokainen paikka tulee näkyviin noin puolessa minuutissa. Koko luettelo on aina myös puhelimissa.
 * Jos koneen animaatiot on kytketty pois, kaikki paikat näkyvät yhtä aikaa pienempinä.
 */
function Vakooja({ c }: { c: C }) {
  const { v } = c;
  const paikallaan = !useAnimaatiot();
  const paikat = v.paikat as Paikka[];
  const reveal = v.kind === 'l-vakooja-reveal';
  const parit = Array.from({ length: Math.ceil(paikat.length / 2) }, (_, i) => paikat.slice(i * 2, i * 2 + 2));
  return (
    <div className="relative isolate -mx-1.5 flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden [container-type:size]">
      <div className={`min-h-0 flex-1 transition-opacity duration-700 ${reveal ? 'opacity-25' : ''}`}>
        {paikallaan ? (
          <div className="grid h-full grid-cols-8 content-center justify-items-center gap-1">{paikat.map((p) => <PaikkaKuva key={p.id} p={p} pieni className="h-[calc(24.3cqh-4px)] rounded-md" />)}</div>
        ) : (
          <div className="kuvanauha flex w-max" data-testid="kuvanauha">
            {[0, 1].map((k) => parit.map((x, i) => (
              <div key={`${k}-${i}`} aria-hidden={k > 0} className="flex flex-col gap-1.5 pr-1.5">{x.map((p) => <PaikkaKuva key={p.id} p={p} pieni className="h-[calc(36.5cqh-6px)] rounded-lg" />)}</div>
            )))}
          </div>
        )}
      </div>
      {reveal ? <VakoojanTulos c={c} /> : <VakoojaPalkki c={c} />}
    </div>
  );
}

const MORSE: Record<string, string> = {
  a: '.-', b: '-...', c: '-.-.', d: '-..', e: '.', f: '..-.', g: '--.', h: '....', i: '..', j: '.---', k: '-.-', l: '.-..', m: '--', n: '-.', o: '---', p: '.--.', q: '--.-',
  r: '.-.', s: '...', t: '-', u: '..-', v: '...-', w: '.--', x: '-..-', y: '-.--', z: '--..', å: '.--.-', ä: '.-.-', ö: '---.',
};

/** Vakoojan arvaus naputetaan näkyviin morsetuksen tahdissa. Merkit ovat paikan nimi oikeasti sähkötettynä. */
function Sahke({ nimi, paikka, kesken }: { nimi: string; paikka: string; kesken: boolean }) {
  const kirjaimet = [...paikka];
  const otsikko = `Vakooja ${nimi} ${kesken ? 'keskeyttää pelin ja arvaa' : 'arvaa paikan'}`;
  // viimeinen kirjain ehtii näkyä hetken ennen tulosta
  const askel = (SAHKE_MS - 1000) / 1000 / kirjaimet.length;
  const ilmesty = (i: number) => ({ initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.35 + i * askel, duration: 0.05 } });
  return (
    <div className="absolute inset-0 grid place-items-center">
      <motion.div data-testid="sahke" initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.2 }} className="kortti flex w-[74cqw] flex-col items-center gap-[3.5cqh] px-[4cqw] py-[6cqh] text-center">
        <p className="flex items-center justify-center gap-[1.4cqw] leading-tight font-extrabold whitespace-nowrap" style={{ fontSize: `min(6cqh, ${(105 / otsikko.length).toFixed(2)}cqw)` }}><Ikoni n="spy" className="h-[11cqh] w-[11cqh] shrink-0" />{otsikko}</p>
        <div aria-hidden className="flex min-h-[3cqh] flex-wrap items-center justify-center gap-x-[1.1cqw] gap-y-[1.4cqh]">
          {kirjaimet.map((k, i) => (
            <motion.span key={i} {...ilmesty(i)} className="flex gap-[0.3cqw]">
              {[...(MORSE[k.toLowerCase()] ?? '')].map((m, j) => <span key={j} className={`h-[1.4cqh] rounded-full bg-muste/70 ${m === '-' ? 'w-[3.6cqh]' : 'w-[1.4cqh]'}`} />)}
            </motion.span>
          ))}
        </div>
        <p aria-label={paikka} className="font-display leading-tight font-extrabold" style={{ fontSize: `min(13cqh, ${(88 / Math.max(8, paikka.length)).toFixed(2)}cqw)` }}>{kirjaimet.map((k, i) => <motion.span key={i} aria-hidden {...ilmesty(i)}>{k}</motion.span>)}</p>
      </motion.div>
    </div>
  );
}

/** Kierroksen loppu: ensin vakoojan sähke ja sitten sanoina, mitä tapahtui, oikea paikka ja pisteet. */
function VakoojanTulos({ c }: { c: C }) {
  const { v, g } = c;
  const askel = useAskelet(v.arvaus ? 1 : 0, SAHKE_MS);
  const nimi = g.players[v.vakooja]?.name ?? '';
  const paikat = v.paikat as Paikka[];
  const oikea = paikat.find((p) => p.id === v.paikka);
  const arvaus = paikat.find((p) => p.id === v.arvaus);
  if (!oikea) return null;
  if (arvaus && askel < 1) return <Sahke nimi={nimi} paikka={arvaus.nimi} kesken={v.kesken} />;
  const osui = arvaus?.id === oikea.id;
  const otsikko = !arvaus ? `Vakooja ${nimi} ei arvannut paikkaa` : osui ? `Vakooja ${nimi} selvitti, missä olitte!` : `Vakooja ${nimi} arvasi väärin!`;
  const selitys = [
    v.kesken ? 'Arvaus keskeytti pelin.' : v.kiinni ? 'Äänestys paljasti vakoojan.' : 'Vakooja ei jäänyt kiinni äänestyksessä.',
    !arvaus ? '' : osui ? `${oikea.nimi} oli oikea paikka.` : `Arvaus oli ${arvaus.nimi}, mutta oikea paikka oli ${oikea.nimi}.`,
  ].join(' ');
  // samat pisteet saaneet yhteen: rivi pysyy lyhyenä isollakin porukalla
  const saivat = Object.entries((v.saivat ?? {}) as Record<string, number>).filter(([u, n]) => n > 0 && g.players[u]);
  const summat = [...new Set(saivat.map(([, n]) => n))].sort((a, b) => b - a);
  const kuvat = osui || !arvaus
    ? [{ p: oikea, nimi: 'Täällä oltiin', vari: osui ? 'outline-good' : 'outline-accent', leima: osui ? 'Oikein!' : '' }]
    : [{ p: arvaus, nimi: 'Vakoojan arvaus', vari: 'outline-bad', leima: 'Väärin!' }, { p: oikea, nimi: 'Täällä oltiin', vari: 'outline-accent', leima: '' }];
  return (
    <>
      <div className="absolute inset-x-0 top-0 bottom-[27cqh] flex items-center justify-center gap-[3cqw]">
        {Object.keys(v.aanet ?? {}).length > 0 && <Epailyt c={c} />}
        {kuvat.map((x) => (
          <figure key={x.p.id} className="flex flex-col items-center gap-[1.5cqh]">
            <figcaption className="varjo text-[4.5cqh] leading-none font-extrabold">{x.nimi}</figcaption>
            <div className="relative">
              <PaikkaKuva p={x.p} className={`h-[62cqh] rounded-2xl shadow-2xl outline-8 ${x.vari}`} />
              {x.leima && (
                <motion.span initial={{ scale: 2.4, opacity: 0, rotate: -12 }} animate={{ scale: 1, opacity: 1, rotate: -12 }} transition={{ duration: 0.22, ease: 'easeIn' }} className={`absolute inset-x-0 top-[38%] mx-auto w-max rounded-xl px-[1.6cqw] py-[1cqh] font-display text-[8cqh] leading-none font-extrabold text-muste shadow-2xl ring-[0.8cqh] ring-white ${osui ? 'bg-good' : 'bg-bad'}`}>{x.leima}</motion.span>
              )}
            </div>
          </figure>
        ))}
      </div>
      <div data-testid="vakoojan-tulos" className={`flex h-[27cqh] shrink-0 flex-col items-center justify-center gap-[1.1cqh] rounded-2xl bg-[#0f1b24] px-[2cqw] text-center ring-4 ring-inset ${!arvaus ? 'ring-accent' : osui ? 'ring-good' : 'ring-bad'}`}>
        <h1 className="leading-none font-extrabold" style={{ fontSize: `min(8.5cqh, ${(165 / otsikko.length).toFixed(2)}cqw)` }}>{otsikko}</h1>
        <p className="text-[3.7cqh] leading-tight font-semibold text-white/85">{selitys}</p>
        <p className="line-clamp-2 text-[3.9cqh] leading-tight font-bold">
          {summat.length ? summat.map((n) => <span key={n} className="mx-[1cqw]"><span className="text-accent">+{n}</span> {saivat.filter(([, x]) => x === n).map(([u]) => g.players[u].name).join(', ')}</span>) : 'Kukaan ei saanut pisteitä.'}
        </p>
      </div>
    </>
  );
}

/** Kuka epäili ketäkin: vasemmalla epäilijät, nuoli ja oikealla epäilty. Vakooja ensin, sitten eniten epäillyt syyttömät. */
function Epailyt({ c: { v, g } }: { c: C }) {
  const rivit = Object.entries(v.aanet as Record<string, string[]>).filter(([u, a]) => g.players[u] && a.length).sort(([a, x], [b, y]) => Number(b === v.vakooja) - Number(a === v.vakooja) || y.length - x.length).slice(0, 7);
  const tiivis = rivit.length > 4;
  return (
    <section aria-label="Kuka epäili ketä" className={`grid max-h-[72cqh] w-[31cqw] shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)] items-center gap-x-[1.6cqh] self-center rounded-2xl bg-black/80 p-[2.4cqh] ${tiivis ? 'gap-y-[1cqh]' : 'gap-y-[1.8cqh]'}`}>
      <h2 className="text-[3.2cqh] leading-none font-bold text-white/80">Epäilijä</h2><span /><h2 className="text-[3.2cqh] leading-none font-bold text-white/80">Epäilty</h2>
      {rivit.map(([u, a]) => {
        const osui = u === v.vakooja;
        return (
          <Fragment key={u}>
            <ul className="flex flex-col gap-[0.5cqh] text-right">
              {a.map((x) => <li key={x} className={`leading-tight font-semibold ${tiivis ? 'text-[3cqh]' : 'text-[3.6cqh]'}`}>{rivitettava(g.players[x]?.name ?? '')}</li>)}
            </ul>
            <svg viewBox="0 0 40 24" aria-label="epäili" role="img" className={`h-[3.6cqh] w-[6cqh] ${osui ? 'text-good' : 'text-white/70'}`}><path d="M2 12h32M25 3l10 9-10 9" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <div className={`rounded-xl px-[1.8cqh] leading-tight ${tiivis ? 'py-[0.8cqh]' : 'py-[1.3cqh]'} ${osui ? 'bg-good text-muste' : 'bg-white/14'}`}>
              <div className="font-extrabold" style={{ fontSize: `min(${tiivis ? 3.5 : 4}cqh, ${(17 / pisinPala(g.players[u].name)).toFixed(2)}cqw)` }}>{rivitettava(g.players[u].name)}</div>
              {(osui || !tiivis) && <div className="text-[2.7cqh] font-bold">{osui ? 'Vakooja!' : 'Syytön'}</div>}
            </div>
          </Fragment>
        );
      })}
    </section>
  );
}

/** Näkymä täyttää koko television. */
export const onTaysi = (v: C['v']) => String(v.kind).startsWith('l-vakooja') || onKuvapoyta(v);
/** Vakoojan ylälaita: pelin nimi ja kierros. Kaikki muu on kuvien alla isolla. */
export function VakoojaOtsikko({ c }: { c: C }) {
  const { v } = c;
  return <span className="varjo font-display text-lg font-extrabold @3xl:text-xl">Kaksoisagentti{v.total > 1 ? <span className="ml-3 font-sans text-base font-semibold text-white/75">Kierros {v.index + 1}/{v.total}</span> : null}</span>;
}

/** Pelaajan nimi niin isona, että sen lukee sohvan toisesta päästä. */
const Nimilaatta = ({ rooli, nimi }: { rooli: string; nimi: string }) => (
  <motion.div initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.25 }} className="flex min-w-0 flex-1 flex-col items-center justify-center rounded-2xl bg-accent px-[2cqw] py-[1.2cqh] text-center text-muste">
    <span className="text-[3.6cqh] leading-none font-bold tracking-wide uppercase opacity-75">{rooli}</span>
    {/* pitkä nimi pienenee, jotta se näkyy aina kokonaan */}
    <span className="mt-[0.8cqh] max-w-full leading-[1.05] font-extrabold" style={{ fontSize: `min(${pisinPala(nimi) < nimi.length && nimi.length > 6 ? 8 : 11}cqh, ${(33 / pisinPala(nimi)).toFixed(2)}cqw)` }}>{rivitettava(nimi)}</span>
  </motion.div>
);

/** Kuvien alla koko ruudun levyinen palkki: mitä nyt tehdään ja kuka aloittaa. */
function VakoojaPalkki({ c: { v, g } }: { c: C }) {
  const nimi = (u: string) => g.players[u]?.name ?? '';
  const palkki = 'flex h-[27cqh] shrink-0 items-stretch gap-[1.4cqw] rounded-2xl bg-[#0f1b24] p-[1.4cqh]';
  if (v.kind === 'l-vakooja-ask')
    return (
      <div className={palkki} data-testid="vuoro">
        <Nimilaatta rooli="Aloittaa" nimi={nimi(v.aloittaa)} />
        <ol className="flex flex-[2.1] flex-col justify-center gap-[1.5cqh]">
          {['Kysy paikasta keneltä tahansa.', 'Vastannut kysyy seuraavaksi.', 'Älä kysy siltä, joka juuri kysyi sinulta.'].map((x, i) => (
            <li key={x} className="flex items-center gap-[1.2cqw] text-[4.1cqh] leading-tight font-bold"><span className="grid h-[6cqh] w-[6cqh] shrink-0 place-items-center rounded-full bg-white/15 text-[3.8cqh] font-extrabold">{i + 1}</span>{x}</li>
          ))}
        </ol>
        <p className="w-[19cqw] self-center text-[3.2cqh] leading-snug font-semibold text-white/85">Vakooja voi painaa puhelimestaan Arvaa paikka milloin vain. Äänestys alkaa, kun yli puolet haluaa.</p>
      </div>
    );
  const [otsikko, ohje] = {
    'l-vakooja-read': ['Katsokaa salaa, missä olette', 'Yksi teistä on vakooja, joka ei tiedä paikkaa. Hän saa arvata sen puhelimestaan milloin vain.'],
    'l-vakooja-vote': ['Kuka on vakooja?', 'Äänestäkää puhelimesta. Vakoojakin äänestää, ettei paljastu.'],
    'l-vakooja-guess': [`${nimi(v.vakooja)} on vakooja${v.kiinni ? ' ja jäi kiinni' : ' ja pääsi pakoon'}!`, `${nimi(v.vakooja)} arvaa nyt puhelimestaan, missä muut ovat. Älkää paljastako sitä!`],
  }[v.kind as string] ?? ['', ''];
  return (
    <div className={`${palkki} flex-col !justify-center !gap-[1.4cqh] text-center`}>
      <h1 className="text-[9cqh] leading-none font-extrabold">{otsikko}</h1>
      <p className="text-[4cqh] leading-tight font-semibold text-white/85">{ohje}</p>
    </div>
  );
}

// ---------- ihmissusi ----------

function Kyla({ c }: { c: C }) {
  const { v, g } = c;
  const roolit = v.roolit as Record<string, Rooli> | undefined;
  const kaikki = [...(v.elossa as string[]), ...(v.poissa as string[])].sort((a, b) => (g.players[a]?.name ?? '').localeCompare(g.players[b]?.name ?? '', 'fi'));
  return (
    <div className="flex max-w-6xl flex-wrap items-stretch justify-center gap-3">
      {kaikki.map((u) => {
        const poissa = (v.poissa as string[]).includes(u);
        const aania = ((v.aanet?.[u] ?? []) as string[]).length;
        return (
          <div key={u} className={`flex min-w-32 flex-col items-center gap-1 rounded-2xl px-4 py-2.5 text-muste shadow-lg ${poissa && !roolit ? 'opacity-85 grayscale' : ''}`} style={{ background: '#fff1dc' }}>
            {roolit ? <Kuva n={roolit[u]} ikoni={ROOLIT[roolit[u]].kuva} className="h-20 w-24 @3xl:h-32 @3xl:w-36" ikoniin="h-10 w-10 @3xl:h-12 @3xl:w-12" /> : <Kuva n={poissa ? 'sauna' : 'mokki'} ikoni={poissa ? 'heat-haze' : 'wood-cabin'} className="h-14 w-auto @3xl:h-20" ikoniin="h-10 w-10 @3xl:h-12 @3xl:w-12" />}
            <span className="inline-flex items-center gap-1.5 text-lg leading-tight font-extrabold @3xl:text-2xl"><Kasvot id={g.players[u]?.avatar} />{g.players[u]?.name}</span>
            {roolit ? <span className={`font-bold @3xl:text-xl ${roolit[u] === 'susi' ? 'rounded-full bg-bad px-3 text-white' : ''}`}>{ROOLIT[roolit[u]].nimi}</span> : <span className="font-bold @3xl:text-lg">{[poissa && 'saunan takana', aania > 0 && (aania === 1 ? '1 ääni' : `${aania} ääntä`)].filter(Boolean).join(', ')}</span>}
          </div>
        );
      })}
    </div>
  );
}

/** Montako mitäkin salaista roolia: kerrotaan alussa, jotta uudet roolit eivät tule yllätyksenä. */
const roolilista = (mukana: Rooli[]) => mukana.filter((r) => r !== 'susi' && r !== 'mokkilainen').map((r) => ({ tietaja: 'tietäjä', tonttu: 'saunatonttu', kaksonen: 'kaksi kaksosta', narri: 'mökin narri', naapuri: 'utelias naapuri' })[r as 'narri']);

/** Saunan taakse viedyn rooli isona kuvana. */
const Paljastui = ({ rooli }: { rooli?: Rooli }) => rooli ? <Kuva key={rooli} n={rooli} ikoni={ROOLIT[rooli].kuva} className="h-32 w-auto drop-shadow-2xl @3xl:h-52" ikoniin="h-20 w-20 @3xl:h-28 @3xl:w-28" /> : null;

function Susi({ c }: { c: C }) {
  const { v } = c;
  const roolina = (r: Rooli) => <>Rooli oli <b className="text-accent">{ROOLIT[r].nimi.toLocaleLowerCase('fi')}</b>.</>;
  const nimi = (u: string) => c.g.players[u]?.name;
  switch (v.kind) {
    case 'l-susi-roolit': {
      const muut = roolilista(v.mukana ?? ['tietaja', 'tonttu']);
      return <Tehtava kuva="werewolf" oma="susi" otsikko="Katsokaa roolinne salaa">Joukossa on {v.susia === 1 ? 'yksi ihmissusi' : `${v.susia} ihmissutta`}{muut.length > 0 && <>, {muut.slice(0, -1).join(', ')}{muut.length > 1 ? ' ja ' : ''}{muut.at(-1)}</>}. Älkää näyttäkö puhelinta kenellekään.</Tehtava>;
    }
    case 'l-susi-yo':
      return (<><Ikoni n="wolf-howl" className="h-32 w-32 text-white/90 @3xl:h-44 @3xl:w-44" /><Otsikko>Yö {v.yo}</Otsikko><Ohje>Kaikki valitsevat puhelimesta, ihan hiljaa. Pitäkää ruutu piilossa.</Ohje><Kyla c={c} /></>);
    case 'l-susi-aamu':
      return (
        <>
          <Paljastui rooli={v.uhri ? v.rooli : v.pelastui ? 'tonttu' : undefined} />
          <Otsikko>{v.uhri ? <><span className="text-accent">{nimi(v.uhri)}</span> löytyi aamulla saunan takaa!</> : v.pelastui ? 'Saunatonttu pelasti jonkun!' : 'Kaikki ovat tallella'}</Otsikko>
          <Ohje>{v.uhri ? roolina(v.rooli) : v.pelastui ? 'Ihmissusi yritti sisään, mutta ovi pysyi kiinni.' : 'Mutta joukossa on ihmissusi. Katsokaa yön viesti puhelimesta.'}</Ohje>
          <Kyla c={c} />
        </>
      );
    case 'l-susi-paiva':
      return (<><Otsikko>Kuka on ihmissusi?</Otsikko><Ohje>Jutelkaa ensin ja äänestäkää sitten. Eniten ääniä saanut viedään saunan taakse. Sieltä saa veikata, mutta ei puhua.</Ohje><Kyla c={c} /></>);
    case 'l-susi-tuomio':
      return (<><Paljastui rooli={v.tuomittu ? v.rooli : undefined} /><Otsikko>{v.tuomittu ? <><span className="text-accent">{nimi(v.tuomittu)}</span> viedään saunan taakse</> : 'Kukaan ei joudu saunan taakse'}</Otsikko><Ohje>{v.tuomittu ? <>{roolina(v.rooli)}{v.rooli === 'narri' && ' Juuri sitä narri halusi ja peli jatkuu!'}</> : 'Äänet menivät tasan tai kukaan ei saanut ääniä.'}</Ohje><Kyla c={c} /></>);
    default:
      return (<><Otsikko>{v.voitto === 'mokki' ? 'Mökki voitti!' : 'Ihmissudet voittivat!'}</Otsikko>{v.narriVoitti && <Pilleri>Myös mökin narri voitti: muut äänestivät hänet saunan taakse.</Pilleri>}<Kyla c={c} /></>);
  }
}

// ---------- peitesanat ----------

function Peite({ c }: { c: C }) {
  const { v } = c;
  const reveal = v.kind === 'l-peite-reveal';
  const varit = { a: v.puolet.a.color as string, b: v.puolet.b.color as string };
  const viime = v.viime as { text: string; vari: string; puoli: string } | null;
  // Kuvaoperaatiossa viimeksi avattu kortti näytetään pienenä kuvana, koska avattu kortti pöydällä on jo pelkkä väri
  const viimeKuva = v.kuvina && viime ? (v.lauta as PoydanKortti[]).find((k) => k.text === viime.text) : undefined;
  const kortti = v.kuvina ? 'kuva' : 'sana';
  const tulkinta = (x: { vari: string; puoli: string }) => x.vari === 'musta' ? 'musta kortti!' : x.vari === x.puoli ? 'oikein!' : x.vari === 'ei' ? `ei kummankaan ${kortti}, vuoro vaihtui` : `toisen puolen ${kortti}, vuoro vaihtui`;
  // kaikki vuoroon liittyvä on vuorossa olevan puolen laidassa: katse löytää sen värin ja paikan perusteella
  const laita = (p: 'a' | 'b') => {
    const vuorossa = !reveal && v.vuoro === p;
    const voitti = reveal && v.voittaja === p;
    return (
      <Laita nimi={v.puolet[p].nimi} vari={varit[p]} nyt={vuorossa || voitti}>
        <h2 className="leading-tight font-extrabold break-words" style={laitaan(4.6, v.puolet[p].nimi)}>{v.puolet[p].nimi}{!reveal && <span className="mt-[.6cqh] block text-[3cqh] leading-tight font-semibold">Vihjeet: {c.g.players[v.antajat[p]]?.name}</span>}</h2>
        <div className="flex items-center gap-[1.6cqh]" style={{ color: varit[p] }}>
          <Kuvio m={p} className="h-[6cqh] w-[6cqh]" />
          <span className="font-display text-[11cqh] leading-none font-extrabold" role="img" aria-label={`${v.kuvina ? 'Kuvia' : 'Sanoja'} jäljellä ${v.jaljella[p]}`}>{v.jaljella[p]}</span>
        </div>
        <span className="-mt-[1.8cqh] text-[3cqh] font-semibold text-white/70">{v.kuvina ? 'kuvaa' : 'sanaa'} jäljellä</span>
        <div className={`flex w-full flex-1 flex-col items-center justify-center ${v.kuvina ? 'gap-[1cqh]' : 'gap-[1.6cqh]'}`}>
          {voitti && <span className="font-display leading-tight font-extrabold" style={laitaan(8, 'Voitto!!!')}>Voitto!</span>}
          {v.kuvina && reveal && !v.voittaja && <span className="leading-tight font-extrabold" style={laitaan(6, 'Tasapeli!')}>Tasapeli!</span>}
          {vuorossa && v.kind === 'l-peite-vihje' && <span className="text-[4.6cqh] leading-tight font-bold"><b className="block font-extrabold break-words" style={laitaan(6, c.g.players[v.antaja]?.name ?? '')}>{c.g.players[v.antaja]?.name}</b><span style={laitaan(4.6, 'vihjettä')}>keksii vihjettä</span></span>}
          {vuorossa && v.kind === 'l-peite-arvaa' && (
            <>
              <span className="text-[3.6cqh] font-bold">Vihje</span>
              <span className="w-full rounded-2xl bg-white/8 px-[1cqh] py-[2cqh] [container-type:inline-size]"><b className="block leading-tight font-extrabold break-words" style={{ fontSize: `min(8cqh, ${150 / Math.max(5, ...(v.vihje.s || 'Kuunnelkaa').split(/[\s-]/).map((x: string) => x.length))}cqw)` }}>{v.vihje.s || 'Kuunnelkaa'}</b><b className="block font-display text-[10cqh] leading-none font-extrabold">{v.vihje.n}</b></span>
              <span className="leading-tight font-bold" style={{ fontSize: 'min(3.6cqh, 9.5cqw)' }}>Arvauksia jäljellä {v.arvauksia}</span>
            </>
          )}
        </div>
        {v.kuvina && (reveal ? viime?.vari === 'musta' && viime.puoli === p : vuorossa) && viime && <p className="text-[3.2cqh] leading-tight font-extrabold">{viimeKuva && <span className="mx-auto mb-[.8cqh] block h-[8cqh] w-[8cqh] overflow-hidden rounded-xl" style={{ background: KORTTIPOHJA }}><Koodikuva k={viimeKuva} /></span>}{tulkinta(viime)}</p>}
        {v.kuvina && (reveal ? p === 'b' : vuorossa) && c.tilanne}
      </Laita>
    );
  };
  const lauta = v.lauta as PoydanKortti[];
  const poydalle = (i: number) => <TvKortti k={lauta[i]} i={i} kuvina={v.kuvina} varit={varit} reveal={reveal} viime={viime?.text} />;
  if (v.kuvina)
    return (
      <div className="flex min-h-0 w-full flex-1 [container-type:size]">
        <KuvaRuudukko n={lauta.length} vali={6} rinnakkain={KUVIA_RINNAKKAIN} laidat={[laita('a'), laita('b')]}>{poydalle}</KuvaRuudukko>
      </div>
    );
  return (
    <div className="relative min-h-[24rem] w-full flex-1">
      <div className="absolute inset-0 flex flex-col gap-[1.6cqh] [container-type:size]">
        <p className="varjo h-[5cqh] text-center text-[4cqh] leading-none font-extrabold">
          {reveal
            ? v.voittaja ? <>{v.puolet[v.voittaja].nimi} voittivat{viime?.vari === 'musta' && <>: musta kortti {viime.text}</>}</> : 'Tasapeli!'
            : viime ? <>{viime.text}: {tulkinta(viime)}</>
              : v.kind === 'l-peite-vihje' ? 'Yksi sana ja luku: kuinka moneen korttiin se sopii?' : 'Valitkaa kortti puhelimesta'}
        </p>
        <div className="flex min-h-0 flex-1 items-center justify-center gap-[2.4cqh]">
          {laita('a')}
          <Poyta className="gap-[1.2cqh]">{lauta.map((_, i) => <div key={i} className="relative aspect-[8/5] h-[17.2cqh]">{poydalle(i)}</div>)}</Poyta>
          {laita('b')}
        </div>
      </div>
    </div>
  );
}

/** Musta kortti: huone pimenee hetkeksi ja kortti kääntyy keskelle ruutua. */
export function MustaKortti({ text, pic, kuva }: { text: string; pic?: string; /** Kuvaoperaatio: kuvakortti sanan tilalla */ kuva?: PoydanKortti }) {
  const ohi = useAskelet(1, 0, 1700);
  if (ohi) return null;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} className="absolute inset-0 z-30 grid place-items-center bg-black/90 [perspective:1200px]">
      <motion.div initial={{ rotateY: 180, scale: 0.4 }} animate={{ rotateY: 0, scale: 1 }} transition={{ duration: 0.6, ease: 'easeOut' }} className="flex flex-col items-center gap-4 rounded-3xl border-4 border-white/70 bg-[#0c1216] px-14 py-9 text-white shadow-[0_0_120px_rgb(255_60_40/.55)]">
        {kuva ? <span className="block h-56 w-56 overflow-hidden rounded-3xl @3xl:h-80 @3xl:w-80" style={{ background: KORTTIPOHJA }}><Koodikuva k={kuva} /></span> : (
          <>
            {pic && <Ikoni n={pic} className="h-32 w-32 @3xl:h-48 @3xl:w-48" />}
            <span className="text-4xl font-extrabold @3xl:text-7xl">{text}</span>
          </>
        )}
        <span className="text-xl font-bold text-accent2 @3xl:text-3xl">Musta kortti!</span>
      </motion.div>
    </motion.div>
  );
}

// ---------- sama vihje, samalla aallolla ----------

function Samavihje({ c }: { c: C }) {
  const { v } = c;
  if (v.kind === 'l-samavihje-clue')
    return <Tehtava kuva="talk" peli="samavihje" otsikko={<><Nimi>{c.g.players[v.arvaaja]?.name}</Nimi> arvaa</>}>Muut näkevät salaisen sanan puhelimessaan. Kirjoittakaa siitä yhden sanan vihje. Samat vihjeet poistuvat, joten keksikää jotain omaa!</Tehtava>;
  if (v.kind === 'l-samavihje-reveal')
    return (
      <>
        <Vastaus kuva={v.pic} otsikko={v.oikein ? 'Oikein!' : t.oikeaVastaus} lisa={!v.oikein && v.arvaus ? `Arvaus: ${v.arvaus}` : undefined}>{v.text}</Vastaus>
        <div className="flex max-w-6xl flex-wrap justify-center gap-2.5">
          {(v.vihjeet as { uid: string; text: string; pois: boolean }[]).map((x) => (
            <span key={x.uid} className={`flex items-center gap-3 rounded-2xl px-4 py-2 text-lg font-extrabold @3xl:text-2xl ${x.pois ? 'bg-black/45' : 'kortti'}`}>{x.pois ? <span className="relative opacity-75">{x.text}<motion.span role="img" aria-label="poistui" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.25, duration: 0.25 }} className="absolute inset-x-0 top-1/2 h-1 origin-left bg-accent2" /></span> : x.text}<Laput uids={[x.uid]} c={c} pieni /></span>
          ))}
        </div>
        <Ohje>Yhteensä oikein {v.yhteensa}</Ohje>
      </>
    );
  const vihjeet = (v.vihjeet ?? []) as string[];
  return (
    <>
      {v.kind === 'l-samavihje-judge' ? (
        <><Otsikko>”{v.arvaus || 'Sanottiin ääneen'}”</Otsikko><Ohje>{c.g.players[v.tuomari]?.name} katsoo, onko vastaus oikein.</Ohje></>
      ) : (
        <>
          <Otsikko><Nimi>{c.g.players[v.arvaaja]?.name}</Nimi>, mikä sana?</Otsikko>
          <div className="flex max-w-6xl flex-wrap justify-center gap-4">
            {vihjeet.map((x, i) => <motion.span key={i} {...nousu(i, 0.07)} className="kortti px-7 py-4 text-2xl font-extrabold @3xl:text-5xl">{x}</motion.span>)}
          </div>
          <Ohje>{!vihjeet.length ? 'Kaikki vihjeet olivat samoja tai puuttuivat! Arvatkaa silti.' : v.poistui ? `${v.poistui} samaa vihjettä poistui. Muut: älkää auttako!` : 'Muut: älkää auttako!'}</Ohje>
        </>
      )}
    </>
  );
}

/** Parin koko matka: mitä kumpikin kirjoitti milläkin yrityksellä. */
function Sanapolku({ r }: { r: { uids: string[]; sanat: Record<string, string>[]; osuma: number | null } }) {
  // viimeinen pari näkyy jo isona
  const polku = r.sanat.slice(0, -1);
  if (!polku.length) return null;
  return (
    <ol aria-label="Sanojen matka" className="flex w-full flex-wrap items-center justify-center gap-x-1.5 gap-y-1">
      {polku.map((s, i) => (
        <li key={i} className="flex items-center gap-1.5 text-base leading-tight font-bold @3xl:text-xl">
          <span className={`rounded-lg px-2.5 py-0.5 ${r.osuma ? 'bg-black/10' : 'bg-white/15'}`}>{r.uids.map((u) => s[u] ?? '…').join(' + ')}</span>{i < polku.length - 1 && <span aria-hidden>›</span>}
        </li>
      ))}
    </ol>
  );
}

function Aalto({ c }: { c: C }) {
  const { v, g } = c;
  const parit = v.parit as { uids: string[]; sanat: Record<string, string>[]; osuma: number | null; sana: string }[];
  const reveal = v.kind === 'l-aalto-reveal';
  const monta = parit.length > 4;
  return (
    <>
      <Otsikko pieni>{reveal ? 'Näin ajatukset kulkivat' : v.yritys === 1 ? 'Kirjoittakaa mikä tahansa sana' : 'Mikä sana on näiden välissä?'}</Otsikko>
      <div className={`grid w-full max-w-7xl gap-3 ${parit.length === 1 ? '' : parit.length === 2 || parit.length === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {parit.map((r, i) => {
          const viime = r.sanat[r.sanat.length - 1];
          return (
            <div key={i} className={`flex flex-col items-center justify-center gap-2 ${r.osuma ? 'kortti' : 'lasi'} ${monta ? 'min-h-24 p-2.5' : 'min-h-36 p-4'}`}>
              {r.osuma ? (
                <>
                  <span className={`leading-tight font-extrabold ${monta ? 'text-2xl' : 'text-3xl @3xl:text-5xl'}`}>{r.sana}</span>
                  <span className="flex flex-wrap items-center justify-center gap-2 font-bold">Sama sana, yritys {r.osuma} <Laput uids={r.uids} c={c} pieni /></span>
                  {reveal && <Sanapolku r={r} />}
                </>
              ) : (
                <div className="flex w-full flex-wrap items-stretch justify-center gap-x-6 gap-y-1">
                  {r.uids.map((u) => (
                    <span key={u} className="flex min-w-0 flex-col items-center gap-1">
                      <span className="inline-flex items-center gap-1.5 font-bold text-accent @3xl:text-lg"><Kasvot id={g.players[u]?.avatar} />{g.players[u]?.name}</span>
                      <span className={`leading-tight font-extrabold break-words ${monta ? 'text-xl' : 'text-2xl @3xl:text-4xl'}`}>{viime?.[u] ?? '…'}</span>
                    </span>
                  ))}
                  {reveal && <Sanapolku r={r} />}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {v.tauolla && <span className="flex items-center gap-2 text-lg font-bold @3xl:text-2xl">Tauolla <Laput uids={[v.tauolla]} c={c} pieni /></span>}
      {!reveal && <Ohje>{v.yritys === 1 ? 'Parit kirjoittavat yhtä aikaa puhumatta.' : 'Pari yrittää kirjoittaa saman sanan. Vanhoja sanoja ei saa käyttää, eikä puhua saa.'} Yritys {v.yritys}/{v.yrityksia}.</Ohje>}
    </>
  );
}

// ---------- kolme kierrosta ----------

/** Tässä osassa arvatut sanat kertyvät ruudulle: niitä voi muistella seuraavissa osissa. */
const Loydetyt = ({ sanat, kaikki }: { sanat: string[]; kaikki: number }) => (
  <div className="flex max-w-6xl flex-wrap items-center justify-center gap-2">
    <span className="mr-1 text-xl font-extrabold tabular-nums @3xl:text-3xl">{sanat.length}/{kaikki}</span>
    {sanat.map((x) => <motion.span key={x} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 320, damping: 16 }} className="kortti !rounded-xl px-3.5 py-1 text-lg font-extrabold @3xl:text-2xl">{x}</motion.span>)}
  </div>
);

function Kolme({ c }: { c: C }) {
  const { v } = c;
  const osa = KOLME_OSAT[v.osa];
  if (v.kind === 'l-kolme-selita')
    return (
      <>
        <Pilleri>{osa.nimi}</Pilleri>
        <Kello c={c} iso />
        <Otsikko pieni>{osa.saanto}</Otsikko>
        <Ohje><b className="text-accent">{c.g.players[v.uid]?.name}</b> selittää, kaikki muut arvaavat ääneen.</Ohje>
        <Loydetyt sanat={[...v.loydetyt, ...kolmeArvatut(c.g.modeState, c.syotteet?.[v.uid]?.value)]} kaikki={v.sanoja} />
      </>
    );
  if (v.kind === 'l-kolme-reveal')
    return (
      <>
        <Otsikko pieni>{(v.saalis as number[]).every((n) => n === v.sanoja) ? `Kaikki sanat kolmesti, ${v.yhteensaVuoroja} vuorossa!` : `Arvasitte ${(v.saalis as number[]).reduce((a, b) => a + b, 0)}/${v.sanoja * 3} sanaa`}</Otsikko>
        {v.vaikein && <Vastaus tiivis kuva={v.vaikein.pic} otsikko="Illan vaikein sana" lisa={v.vaikein.n === 1 ? 'Jäi kerran arvaamatta' : `Jäi ${v.vaikein.n} kertaa arvaamatta`}>{v.vaikein.text}</Vastaus>}
        <div className="flex max-w-6xl flex-wrap justify-center gap-3">{(v.sanat as { text: string; pic: string }[]).filter((x) => x.text !== v.vaikein?.text).map((x) => <Kuvakortti key={x.text} kuva={x.pic} nimi={x.text} koko="h-12 w-12 @3xl:h-16 @3xl:w-16" className="w-28 @3xl:w-44" />)}</div>
      </>
    );
  return (
    <>
      <div className="flex w-full max-w-5xl gap-3">
        {KOLME_OSAT.map((x, i) => (
          <div key={i} className={`flex flex-1 items-center gap-3 rounded-2xl px-4 py-2.5 ${i === v.osa ? 'kortti' : 'bg-black/40 text-white/65'}`}>
            <Ikoni n={x.kuva} className="h-10 w-10 @3xl:h-12 @3xl:w-12" /><span className="text-lg leading-tight font-extrabold @3xl:text-2xl">{i + 1}. {x.nimi}</span>
          </div>
        ))}
      </div>
      <Otsikko><Nimi>{c.g.players[v.uid]?.name}</Nimi> {v.jatko ? 'jatkaa' : 'selittää'}</Otsikko>
      <Ohje>{osa.saanto} {v.jatko ? `Pakka tyhjeni ajoissa: aikaa on jäljellä ${v.jatko / 1000} sekuntia.` : v.uusi && v.osa > 0 ? 'Sanat ovat samat kuin äsken.' : ''}</Ohje>
      {v.loydetyt.length > 0 ? <Loydetyt sanat={v.loydetyt} kaikki={v.sanoja} /> : <Pilleri>Pakassa {v.jaljella} sanaa</Pilleri>}
    </>
  );
}

// ---------- salainen sääntö ----------

function Saanto({ c }: { c: C }) {
  const { v } = c;
  const arvaaja = <Nimi>{c.g.players[v.arvaaja]?.name}</Nimi>;
  if (v.kind === 'l-saanto-read')
    return <Tehtava kuva="secret-book" peli="saanto" otsikko={<>{arvaaja} arvaa</>}>Muut lukevat puhelimestaan salaisen säännön. Älkää sanoko sitä ääneen!</Tehtava>;
  if (v.kind === 'l-saanto-ask')
    return <Tehtava kuva="conversation" peli="saanto" otsikko={<>{arvaaja} {v.vaarin ? 'kysyy lisää' : 'kysyy mitä vain'}</>}>{v.vaarin ? `Se ei ollut oikea sääntö. Arvauksia on vielä ${v.arvauksia - v.vaarin}.` : 'Muut vastaavat salaisen säännön mukaan. Verratkaa vastauksia: kenen suulla puhutaan, puhutaanko totta ja vastataanko siihen, mitä kysyttiin?'}</Tehtava>;
  if (v.kind === 'l-saanto-arvaus')
    return <Tehtava kuva="talk" peli="saanto" otsikko={<>{arvaaja} arvaa ääneen</>}>Muut kuuntelevat ja merkitsevät puhelimestaan, menikö se oikein. Älkää auttako!</Tehtava>;
  if (v.kind === 'l-saanto-guess') {
    const o = v.options as { text: string; pic: string }[];
    return (
      <>
        <Otsikko pieni>{arvaaja} Mikä on salainen sääntö?</Otsikko>
        <div className="grid w-full max-w-6xl grid-cols-2 gap-2.5">
          {o.map((x, i) => (
            <motion.div key={x.text} {...nousu(i)} className="kortti flex min-h-16 items-center gap-4 px-4 py-2">
              <Ikoni n={x.pic} className="h-11 w-11 shrink-0 @3xl:h-14 @3xl:w-14" /><span className="text-lg leading-tight font-extrabold @3xl:text-2xl">{x.text}</span>
            </motion.div>
          ))}
        </div>
        <Ohje>Vielä saa kysyä. Muut: älkää auttako!</Ohje>
      </>
    );
  }
  return (
    <>
      <Vastaus kuva={v.pic} otsikko={v.oikein ? 'Oikein! Sääntö oli' : 'Sääntö oli'} lisa={v.esim}>{v.text}</Vastaus>
      {v.oikein && !v.apu && v.vaarin === 0 && <Ohje>Ensimmäisellä arvauksella!</Ohje>}
      {!v.oikein && <Ohje>{v.arvaus ? `Arvaus oli: ${v.arvaus}` : 'Sääntö jäi salaisuudeksi.'}</Ohje>}
      {v.paljasti && c.g.players[v.paljasti] && <span className="flex items-center gap-3 text-xl font-bold @3xl:text-3xl">Säännön paljasti vastauksellaan <Laput uids={[v.paljasti]} c={c} /></span>}
      <Pilleri>Sääntöjä selvitetty {v.yhteensa}/{v.index + 1}</Pilleri>
    </>
  );
}

export function UudetNakyma(c: C) {
  const { v } = c;
  const laji = String(v.kind).split('-')[1];
  switch (laji) {
    case 'valhe': return <Valhe c={c} />;
    case 'puhelin':
      if (v.ketju) return <Ketju c={c} />;
      return (
        <>
          <Askeleet askel={v.askel} pituus={v.pituus} />
          <Tehtava peli="puhelin" kuva={v.kind === 'l-puhelin-piirra' ? 'paint-brush' : 'smartphone'} otsikko={v.kind === 'l-puhelin-lause' ? 'Keksikää hassu lause' : v.kind === 'l-puhelin-piirra' ? 'Piirtäkää saamanne lause' : 'Mitä kuvassa tapahtuu?'}>
            {v.kind === 'l-puhelin-lause' ? 'Seuraava pelaaja piirtää sen.' : v.kind === 'l-puhelin-piirra' ? 'Ei kirjaimia eikä numeroita. Seuraava näkee vain piirroksen.' : 'Kuvailkaa piirros yhdellä lauseella. Seuraava näkee vain sen.'}
          </Tehtava>
        </>
      );
    case 'porukka': return <PorukkaTv c={c} />;
    case 'vakooja': return <Vakooja c={c} />;
    case 'susi': return <Susi c={c} />;
    case 'pommi': return <Pommi c={c} />;
    case 'peite': return <Peite c={c} />;
    case 'pari': return <PariTv c={c} />;
    case 'samavihje': return <Samavihje c={c} />;
    case 'aalto': return <Aalto c={c} />;
    case 'kolme': return <Kolme c={c} />;
    case 'saanto': return <Saanto c={c} />;
    case 'sammakko': return <SammakkoTv c={c} />;
    case 'hukka': return <HukkaTv c={c} />;
    case 'vaisto': return <VaistoTv c={c} />;
    case 'tikki': return <TikkiTv c={c} />;
    case 'pokka': return <PokkaTv c={c} />;
    case 'kaappi': return <KaappiTv c={c} />;
    case 'karkuri': return <KarkuriTv c={c} />;
    case 'hiiri': return <HiiriTv c={c} />;
    case 'apinoi': return <ApinoiTv c={c} />;
    case 'kymppi': return <KymppiTv c={c} />;
    case 'sahke': return <SahkeTv c={c} />;
    case 'lonkero': return <LonkeroTv c={c} />;
    default: return null;
  }
}
