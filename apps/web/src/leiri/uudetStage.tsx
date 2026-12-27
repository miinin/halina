import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Kuvakortti, Ohje, Otsikko, Pilleri, Tehtava, type C } from './palikat.tsx';
import { Ikoni, Laite, Piirros } from './osat.tsx';
import { PaikkaKuva, type Paikka } from './paikat.tsx';
import { KOLME_OSAT, KORTIN_VARIT, ROOLIT, type Rooli } from './uudet.ts';

/** Joulukuun 2026 uusien pelien iso näyttö. Koko: 1280 × 720, josta otsikko ja vastanneet vievät noin 170. */

const nousu = (i: number, askel = 0.06) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * askel, duration: 0.35 } });

/** Laitteiden nimilaput. */
function Laput({ uids, c, tyhja = 'ei kukaan', pieni = false }: { uids: string[]; c: C; tyhja?: string; pieni?: boolean }) {
  if (!uids.length) return <span className="text-white/75">{tyhja}</span>;
  return <span className={`inline-flex flex-wrap items-center justify-center gap-1.5 ${pieni ? '[&>span]:!px-2.5 [&>span]:!py-0.5 [&>span]:!text-sm' : ''}`}>{uids.map((u) => <Laite key={u} p={c.g.players[u]} leirit={c.leirit} />)}</span>;
}

/** Jäljellä oleva aika isona: minuutit ja sekunnit. */
function Kello({ c, iso = false }: { c: C; iso?: boolean }) {
  const s = Math.max(0, Math.ceil(((c.aika?.kesto ?? 0) - (c.aika?.kulunut ?? 0)) / 1000));
  return (
    <div role="timer" className={`varjo font-display font-extrabold tabular-nums ${iso ? 'text-6xl @3xl:text-[8.5rem]' : 'text-5xl @3xl:text-8xl'} leading-none ${s <= 10 ? 'text-accent2' : ''}`}>
      {Math.floor(s / 60)}:{String(s % 60).padStart(2, '0')}
    </div>
  );
}

function Vaihtoehdot({ c }: { c: C }) {
  const { v } = c;
  const reveal = v.kind === 'l-valhe-reveal';
  const o = v.options as { id: string; text: string; uids: string[]; truth?: boolean; talo?: boolean }[];
  const tiivis = o.length > 8;
  return (
    <div className={`grid w-full gap-2.5 ${o.length > 4 ? 'grid-cols-2' : 'max-w-5xl'} ${o.length > 8 ? '@3xl:grid-cols-3' : ''}`}>
      {o.map((x, i) => (
        <motion.div key={x.id} {...nousu(i)} className={`flex flex-col justify-center rounded-2xl px-4 ${tiivis ? 'min-h-12 py-1.5' : 'min-h-16 py-2'} ${reveal ? (x.truth ? 'kortti outline-4 outline-white' : 'bg-black/50') : 'lasi'}`}>
          <span className={`leading-tight font-extrabold text-balance ${tiivis ? 'text-lg @3xl:text-2xl' : 'text-xl @3xl:text-3xl'}`}>{x.text}</span>
          {reveal && (
            <span className="mt-1 flex flex-wrap items-center gap-1.5 text-sm font-bold @3xl:text-base">
              {x.truth ? <span className="rounded-full bg-good px-2.5 text-muste">Totta!</span> : x.talo ? <span className="opacity-75">Pelin keksimä</span> : <span className="opacity-90">Keksi: <b className="text-accent">{x.uids.map((u) => c.g.players[u]?.name).join(', ')}</b></span>}
              {(v.aanet[x.id] ?? []).length > 0 && <Laput uids={v.aanet[x.id]} c={c} pieni />}
            </span>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function Valhe({ c }: { c: C }) {
  const { v } = c;
  const kysy = v.kind === 'l-valhe-write';
  return (<><Otsikko pieni={!kysy}>{v.prompt}</Otsikko>{kysy ? <Ohje>Keksikää uskottava väärä vastaus. Pisteitä saa, kun muut uskovat sen.</Ohje> : <Vaihtoehdot c={c} />}</>);
}

// ---------- rikkinäinen puhelin ----------

function Ketju({ c }: { c: C }) {
  const { v } = c;
  const reveal = v.kind === 'l-puhelin-reveal';
  const k = v.ketju as { laji: 'lause' | 'kuva'; arvo: string; uid?: string }[];
  const eniten = Math.max(1, ...Object.values((v.aanet ?? {}) as Record<string, string[]>).map((a) => a.length));
  return (
    <>
      <Otsikko pieni>{reveal ? 'Näin siinä kävi' : 'Mitä lauseelle tapahtui?'}</Otsikko>
      <div className="flex w-full items-stretch justify-center gap-7">
        {k.map((x, i) => {
          const n = ((v.aanet?.[String(i)] ?? []) as string[]).length;
          return (
            <motion.div key={i} initial={reveal ? false : { opacity: 0, scale: 0.7, x: -50 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: reveal ? 0 : 0.4 + i * 1.6, duration: 0.5 }} className="relative flex w-0 max-w-60 flex-1 flex-col items-center gap-2">
              {i > 0 && <span aria-hidden className="varjo absolute top-1/2 -left-6 -translate-y-1/2 text-3xl font-black">›</span>}
              <span className="rounded-full bg-black/45 px-3 text-lg font-extrabold">{i + 1}</span>
              <div className={`grid h-[calc(var(--tvh,1vh)*33)] w-full place-items-center overflow-hidden rounded-2xl ${reveal && n === eniten ? 'outline-6 outline-accent' : ''} ${x.laji === 'lause' ? 'kortti p-3' : ''}`}>
                {x.laji === 'lause' ? <span className="text-center text-xl leading-tight font-extrabold break-words text-balance @3xl:text-[1.7rem]">{x.arvo}</span> : <Piirros kuva={x.arvo} className="h-full w-full" />}
              </div>
              {x.uid && <Laput uids={[x.uid]} c={c} />}
              {reveal && <span className="text-lg font-bold">{n ? (n === 1 ? '1 ääni' : `${n} ääntä`) : ' '}</span>}
            </motion.div>
          );
        })}
      </div>
      {!reveal && <Ohje>Äänestäkää puhelimesta ketjun hauskinta kohtaa. Omaa kohtaa ei voi valita.</Ohje>}
    </>
  );
}

const Askeleet = ({ askel, pituus }: { askel: number; pituus: number }) => (
  <div className="flex gap-3" aria-label={`Vaihe ${askel + 1}/${pituus}`}>
    {Array.from({ length: pituus }, (_, i) => (
      <span key={i} className={`grid h-12 w-12 place-items-center rounded-full @3xl:h-16 @3xl:w-16 ${i === askel ? 'bg-accent text-muste' : i < askel ? 'bg-paperi text-muste' : 'bg-black/40 text-white/60'}`}>
        <Ikoni n={i % 2 ? 'paint-brush' : 'conversation'} className="h-7 w-7 @3xl:h-9 @3xl:w-9" />
      </span>
    ))}
  </div>
);

// ---------- vakooja ----------

/** Nauhan pari päällekkäisiä kuvia. Korkeus on puolet laatikosta, ja leveys seuraa kuvan muotoa. */
const NAUHAKUVA = 'h-[calc(50cqh-3px)] rounded-lg';

/**
 * Kuvat liukuvat hitaasti ohi kahtena rivinä. Nauha on noin kahden ruudun levyinen, joten kuvat ovat kokonaisia ja
 * isoja, ja jokainen paikka tulee näkyviin noin puolessa minuutissa. Koko luettelo on aina myös puhelimissa.
 * Jos koneen animaatiot on kytketty pois, kaikki paikat näkyvät yhtä aikaa pienempinä.
 */
function Vakooja({ c }: { c: C }) {
  const { v } = c;
  const paikallaan = useReducedMotion();
  const paikat = v.paikat as Paikka[];
  const reveal = v.kind === 'l-vakooja-reveal';
  const parit = Array.from({ length: Math.ceil(paikat.length / 2) }, (_, i) => paikat.slice(i * 2, i * 2 + 2));
  const oikea = reveal && paikat.find((p) => p.id === v.paikka);
  const arvaus = reveal && v.arvaus !== v.paikka && paikat.find((p) => p.id === v.arvaus);
  return (
    <div className="relative isolate -mx-1.5 min-h-0 flex-1 overflow-hidden [container-type:size]">
      <div className={`h-full transition-opacity duration-700 ${reveal ? 'opacity-25' : ''}`}>
        {paikallaan ? (
          <div className="grid h-full grid-cols-8 content-center justify-items-center gap-1">{paikat.map((p) => <PaikkaKuva key={p.id} p={p} className="h-[calc(33.3cqh-4px)] rounded-md" />)}</div>
        ) : (
          <div className="kuvanauha flex w-max" data-testid="kuvanauha">
            {[0, 1].map((k) => parit.map((x, i) => (
              <div key={`${k}-${i}`} aria-hidden={k > 0} className="flex flex-col gap-1.5 pr-1.5">{x.map((p) => <PaikkaKuva key={p.id} p={p} className={NAUHAKUVA} />)}</div>
            )))}
          </div>
        )}
      </div>
      {oikea && (
        <div className="absolute inset-0 flex items-end justify-center gap-[6cqw] pb-[2cqh]">
          {[{ p: oikea, nimi: 'Täällä oltiin', vari: 'outline-accent' }, ...(arvaus ? [{ p: arvaus, nimi: 'Vakoojan arvaus', vari: 'outline-bad' }] : [])].map((x, i) => (
            <motion.figure key={x.p.id} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 + i * 0.5, type: 'spring', stiffness: 120, damping: 16 }} className="flex flex-col items-center gap-[1.5cqh]">
              <figcaption className="varjo text-[4.5cqh] leading-none font-extrabold">{x.nimi}</figcaption>
              <PaikkaKuva p={x.p} className={`h-[88cqh] rounded-2xl shadow-2xl outline-8 ${x.vari}`} />
            </motion.figure>
          ))}
        </div>
      )}
    </div>
  );
}

/** Vakoojan ylälaita: otsikko ja sen alla yksi rivi ohjetta tai pisteitä. */
export const onTaysi = (v: C['v']) => typeof v.kind === 'string' && v.kind.startsWith('l-vakooja');
export function VakoojaOtsikko({ c }: { c: C }) {
  const { v, g } = c;
  // yksinpeli: nimet ilman leirien värejä
  const nimi = (u: string) => <span className="rounded-full bg-paperi px-3.5 py-0.5 text-muste [text-shadow:none]">{g.players[u]?.name}</span>;
  // samat pisteet saaneet yhteen: rivi pysyy lyhyenä isollakin porukalla
  const saivat = Object.entries((v.saivat ?? {}) as Record<string, number>).filter(([u, n]) => n > 0 && g.players[u]);
  const summat = [...new Set(saivat.map(([, n]) => n))].sort((a, b) => b - a);
  const otsikko: Record<string, ReactNode> = {
    'l-vakooja-read': 'Katsokaa puhelimesta salaa, missä olette',
    'l-vakooja-ask': <>{nimi(v.aloittaa)} aloittaa: kysy joltakulta paikasta!</>,
    'l-vakooja-vote': 'Kuka on vakooja?',
    'l-vakooja-guess': <>{nimi(v.vakooja)} on vakooja{v.kiinni ? ' ja jäi kiinni' : ' ja pääsi pakoon'}! Missä muut ovat?</>,
    'l-vakooja-reveal': <>Vakooja {g.players[v.vakooja]?.name} {v.kesken ? 'keskeytti pelin ja ' : ''}{v.arvaus === v.paikka ? 'arvasi paikan oikein!' : v.arvaus ? 'arvasi paikan väärin' : 'ei arvannut paikkaa'}</>,
  };
  const ohje: Record<string, string> = {
    'l-vakooja-read': 'Yksi teistä on vakooja, joka ei tiedä paikkaa. Vakooja saa arvata sen milloin vain.',
    'l-vakooja-ask': 'Vastannut kysyy seuraavaksi. Vastatkaa niin, että muut uskovat teitä mutta vakooja ei arvaa paikkaa.',
    'l-vakooja-vote': 'Äänestäkää puhelimesta. Vakoojakin äänestää, ettei paljastu.',
    'l-vakooja-guess': 'Vakooja valitsee paikan puhelimestaan. Älkää paljastako sitä!',
  };
  return (
    <div className="flex min-w-0 flex-col">
      <h1 className="varjo flex flex-wrap items-center gap-x-2 text-xl leading-tight font-extrabold @3xl:text-[1.7rem]">{otsikko[v.kind]}</h1>
      {v.saivat ? (
        <div className="mt-0.5 flex flex-wrap gap-x-5 text-sm leading-tight font-bold @3xl:text-lg">
          {summat.length ? summat.map((n) => <span key={n} className="varjo"><span className="text-accent">+{n}</span> {saivat.filter(([, x]) => x === n).map(([u]) => g.players[u].name).join(', ')}</span>) : <span className="varjo">Kukaan ei saanut pisteitä.</span>}
        </div>
      ) : (
        <p className="varjo text-sm leading-tight font-medium text-white/90 @3xl:text-lg">{ohje[v.kind]}</p>
      )}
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
          <div key={u} className={`flex min-w-32 flex-col items-center gap-1 rounded-2xl px-4 py-2.5 text-muste shadow-lg ${poissa && !roolit ? 'opacity-55' : ''}`} style={{ background: '#fff1dc' }}>
            <Ikoni n={roolit ? ROOLIT[roolit[u]].kuva : poissa ? 'heat-haze' : 'wood-cabin'} className="h-10 w-10 @3xl:h-12 @3xl:w-12" />
            <span className="text-lg leading-tight font-extrabold @3xl:text-2xl">{g.players[u]?.name}</span>
            {roolit ? <span className="font-bold">{ROOLIT[roolit[u]].nimi}</span> : <span className="font-bold">{[poissa && 'saunassa', aania > 0 && (aania === 1 ? '1 ääni' : `${aania} ääntä`)].filter(Boolean).join(', ')}</span>}
          </div>
        );
      })}
    </div>
  );
}

function Susi({ c }: { c: C }) {
  const { v } = c;
  const roolina = (r: Rooli) => <>Rooli oli <b className="text-accent">{ROOLIT[r].nimi.toLocaleLowerCase('fi')}</b>.</>;
  switch (v.kind) {
    case 'l-susi-roolit':
      return <Tehtava kuva="werewolf" otsikko="Katsokaa roolinne salaa">{v.susia === 1 ? 'Joukossa on yksi ihmissusi' : `Joukossa on ${v.susia} ihmissutta`}, tietäjä ja saunatonttu. Älkää näyttäkö puhelinta kenellekään.</Tehtava>;
    case 'l-susi-yo':
      return (<><Ikoni n="wolf-howl" className="h-32 w-32 text-white/90 @3xl:h-44 @3xl:w-44" /><Otsikko>Yö {v.yo}</Otsikko><Ohje>Kaikki valitsevat puhelimesta, ihan hiljaa. Pitäkää ruutu piilossa.</Ohje><Kyla c={c} /></>);
    case 'l-susi-aamu':
      return (
        <>
          <Otsikko>{v.uhri ? <>{c.g.players[v.uhri]?.name} pakeni yöllä saunaan!</> : v.pelastui ? 'Saunatonttu pelasti jonkun!' : 'Kaikki ovat tallella'}</Otsikko>
          <Ohje>{v.uhri ? roolina(v.rooli) : v.pelastui ? 'Ihmissusi yritti sisään, mutta ovi pysyi kiinni.' : 'Mutta joukossa on ihmissusi. Tietäjä sai yöllä vihjeen.'}</Ohje>
          <Kyla c={c} />
        </>
      );
    case 'l-susi-paiva':
      return (<><Otsikko>Kuka on ihmissusi?</Otsikko><Ohje>Jutelkaa ensin ja äänestäkää sitten. Eniten ääniä saanut lähtee saunaan. Saunasta saa veikata, mutta ei puhua.</Ohje><Kyla c={c} /></>);
    case 'l-susi-tuomio':
      return (<><Otsikko>{v.tuomittu ? `${c.g.players[v.tuomittu]?.name} lähtee saunaan` : 'Kukaan ei lähde saunaan'}</Otsikko><Ohje>{v.tuomittu ? roolina(v.rooli) : 'Äänet menivät tasan tai kukaan ei saanut ääniä.'}</Ohje><Kyla c={c} /></>);
    default:
      return (<><Otsikko>{v.voitto === 'mokki' ? 'Mökki voitti!' : 'Ihmissudet voittivat!'}</Otsikko><Kyla c={c} /></>);
  }
}

// ---------- pommi ----------

function PommiTila({ c }: { c: C }) {
  const { v } = c;
  return (
    <div className="flex flex-wrap items-center justify-center gap-10">
      <div className="flex flex-col items-center gap-2">
        <span className="text-lg font-bold @3xl:text-2xl">Purettu {v.k}/{v.maara}</span>
        <span className="flex gap-2">{Array.from({ length: v.maara }, (_, i) => <span key={i} className={`h-6 w-12 rounded-full @3xl:h-8 @3xl:w-16 ${i < v.k ? 'bg-good' : 'bg-white/20'}`} />)}</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-lg font-bold @3xl:text-2xl">Virheitä {v.virheet}/{v.virheita}</span>
        <span className="flex gap-2">{Array.from({ length: v.virheita }, (_, i) => <span key={i} className={`grid h-6 w-12 place-items-center rounded-full text-xl font-black @3xl:h-8 @3xl:w-16 ${i < v.virheet ? 'bg-bad' : 'bg-white/20'}`}>{i < v.virheet ? '×' : ''}</span>)}</span>
      </div>
    </div>
  );
}

function Pommi({ c }: { c: C }) {
  const { v } = c;
  if (v.kind === 'l-pommi-valmis')
    return <Tehtava kuva="time-bomb" otsikko={<><Laput uids={[v.purkaja]} c={c} /> purkaa pommin</>}>Vain purkaja näkee laitteen, ja ohjeet ovat muiden puhelimissa. Kertokaa toisillenne ääneen, mitä näette. Aikaa on {Math.round(v.aika / 60)} minuuttia.</Tehtava>;
  if (v.kind === 'l-pommi-purku') {
    const puuttuu = (c.aika?.kesto ?? 0) - (c.aika?.kulunut ?? 0);
    return (
      <>
        <div className="flex items-center gap-10">
          <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: puuttuu < 30_000 ? 0.5 : 1, repeat: Infinity }}><Ikoni n="time-bomb" className="h-32 w-32 @3xl:h-52 @3xl:w-52" /></motion.div>
          <Kello c={c} iso />
        </div>
        <PommiTila c={c} />
        <Ohje>{v.viime === 'oikein' ? 'Oikein! Seuraava kohta.' : v.viime === 'vaarin' ? 'Väärin! Aikaa meni 15 sekuntia, ja kohta vaihtui.' : <>{c.g.players[v.purkaja]?.name} kuvailee laitetta, muut etsivät oikean ohjeen.</>}</Ohje>
      </>
    );
  }
  return (
    <>
      <motion.div initial={{ scale: v.purettu ? 0.7 : 2.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }}><Ikoni n={v.purettu ? 'party-popper' : 'mushroom-cloud'} className={`h-32 w-32 @3xl:h-48 @3xl:w-48 ${v.purettu ? 'text-good' : 'text-accent2'}`} /></motion.div>
      <Otsikko>{v.purettu ? 'Pommi purettu, sauna pelastui!' : 'Pam! Kiuas lensi järveen.'}</Otsikko>
      <PommiTila c={c} />
      <Ohje>{v.purettu ? `Aikaa jäi ${v.aika} sekuntia.` : 'Seuraavalla kerralla onnistuu!'}</Ohje>
    </>
  );
}

// ---------- peitesanat ----------

function Peite({ c }: { c: C }) {
  const { v } = c;
  const lauta = v.lauta as { text: string; pic: string; auki: boolean; vari: string | null }[];
  const reveal = v.kind === 'l-peite-reveal';
  const puoli = v.puolet[v.vuoro];
  const vari = (x: string | null) => (x === 'a' || x === 'b' ? v.puolet[x].color : x ? KORTIN_VARIT[x] : undefined);
  const Taulu = ({ p }: { p: 'a' | 'b' }) => (
    <div className={`flex w-64 items-center gap-3 rounded-2xl px-4 py-1.5 text-muste ${!reveal && v.vuoro !== p ? 'opacity-60' : 'shadow-xl'}`} style={{ background: v.puolet[p].color }}>
      <span className="min-w-0 flex-1 text-base leading-tight font-extrabold @3xl:text-xl">{v.puolet[p].nimi}</span>
      <span className="font-display text-3xl font-extrabold @3xl:text-5xl" aria-label={`Sanoja jäljellä ${v.jaljella[p]}`}>{v.jaljella[p]}</span>
    </div>
  );
  return (
    <>
      <div className="flex w-full items-center justify-between gap-4">
        <Taulu p="a" />
        <div className="varjo flex min-w-0 flex-1 flex-col items-center text-center">
          {v.kind === 'l-peite-vihje' && <div className="text-xl font-extrabold @3xl:text-3xl">{c.g.players[v.antaja]?.name} keksii vihjettä</div>}
          {v.kind === 'l-peite-arvaa' && <div className="font-display text-2xl leading-tight font-extrabold break-words @3xl:text-4xl">{v.vihje.s || 'Kuunnelkaa vihje'}: {v.vihje.n}</div>}
          {reveal && <div className="font-display text-2xl leading-tight font-extrabold @3xl:text-4xl">{v.voittaja ? `${v.puolet[v.voittaja].nimi} voittivat!` : 'Tasapeli!'}</div>}
          <div className="text-base font-medium text-white/90 @3xl:text-xl">
            {v.kind === 'l-peite-vihje'
              ? v.viime ? `Viimeksi ${v.viime.text}: ${v.viime.vari === v.viime.puoli ? 'oma sana' : v.viime.vari === 'ei' ? 'sivullinen' : 'toisen puolen sana'}` : 'Yksi sana ja luku: kuinka moneen korttiin se sopii?'
              : v.kind === 'l-peite-arvaa' ? <><b style={{ color: puoli.color }}>{puoli.nimi}</b> valitsevat kortin. Arvauksia jäljellä {v.arvauksia}.</> : v.viime?.vari === 'musta' ? `Musta kortti ${v.viime.text} päätti pelin.` : ''}
          </div>
        </div>
        <Taulu p="b" />
      </div>
      <div className="grid w-full grid-cols-5 gap-2.5">
        {lauta.map((k, i) => {
          const auki = k.auki || reveal;
          return (
            <motion.div key={i} initial={false} animate={{ rotateY: k.auki ? 360 : 0 }} transition={{ duration: 0.5 }} className={`flex items-center gap-2.5 rounded-xl px-3 shadow-lg ${reveal ? 'h-[calc(var(--tvh,1vh)*11.5)]' : 'h-[calc(var(--tvh,1vh)*13.5)]'} ${auki ? (k.vari === 'musta' ? 'text-white' : 'text-muste') : 'bg-paperi text-muste'} ${reveal && !k.auki ? 'opacity-55' : ''}`} style={auki ? { background: vari(k.vari) } : undefined}>
              <Ikoni n={k.pic} className="h-10 w-10 @3xl:h-14 @3xl:w-14" />
              <span className="min-w-0 text-base leading-tight font-extrabold hyphens-auto @3xl:text-[1.35rem]" lang="fi">{k.text}</span>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}

// ---------- sama vihje, samalla aallolla ----------

function Samavihje({ c }: { c: C }) {
  const { v } = c;
  if (v.kind === 'l-samavihje-clue')
    return <Tehtava kuva="talk" otsikko={<><Laput uids={[v.arvaaja]} c={c} /> arvaa</>}>Muut näkevät salaisen sanan puhelimessaan. Kirjoittakaa siitä yhden sanan vihje. Samat vihjeet poistuvat, joten keksikää jotain omaa!</Tehtava>;
  if (v.kind === 'l-samavihje-reveal')
    return (
      <>
        <div className="flex items-center gap-8">
          <Kuvakortti kuva={v.pic} koko="h-24 w-24 @3xl:h-36 @3xl:w-36" className="!p-5" />
          <div className="flex flex-col gap-2">
            <Otsikko>{v.text}</Otsikko>
            <p className="varjo text-center text-xl font-bold @3xl:text-3xl">{v.oikein ? 'Oikein, hienoa yhteistyötä!' : v.arvaus ? `Arvaus oli ${v.arvaus}` : 'Tällä kertaa ei osunut.'}</p>
          </div>
        </div>
        <div className="flex max-w-6xl flex-wrap justify-center gap-2.5">
          {(v.vihjeet as { uid: string; text: string; pois: boolean }[]).map((x) => (
            <span key={x.uid} className={`flex items-center gap-3 rounded-2xl px-4 py-2 text-lg font-extrabold @3xl:text-2xl ${x.pois ? 'bg-black/45 line-through opacity-70' : 'kortti'}`}>{x.text}<Laput uids={[x.uid]} c={c} pieni /></span>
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
          <Otsikko><Laput uids={[v.arvaaja]} c={c} />, mikä sana?</Otsikko>
          <div className="flex max-w-6xl flex-wrap justify-center gap-4">
            {vihjeet.map((x, i) => <motion.span key={i} {...nousu(i, 0.25)} className="kortti px-7 py-4 text-2xl font-extrabold @3xl:text-5xl">{x}</motion.span>)}
          </div>
          <Ohje>{!vihjeet.length ? 'Kaikki vihjeet olivat samoja tai puuttuivat! Arvatkaa silti.' : v.poistui ? `${v.poistui} samaa vihjettä poistui. Muut: älkää auttako!` : 'Muut: älkää auttako!'}</Ohje>
        </>
      )}
    </>
  );
}

function Aalto({ c }: { c: C }) {
  const { v, g } = c;
  const parit = v.parit as { uids: string[]; sanat: Record<string, string>[]; osuma: number | null; sana: string }[];
  const reveal = v.kind === 'l-aalto-reveal';
  const monta = parit.length > 4;
  return (
    <>
      <Otsikko pieni>{reveal ? 'Samalla aallolla' : v.yritys === 1 ? 'Kirjoittakaa mikä tahansa sana' : 'Mikä sana on näiden välissä?'}</Otsikko>
      <div className={`grid w-full max-w-7xl gap-3 ${parit.length === 1 ? '' : parit.length === 2 || parit.length === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {parit.map((r, i) => {
          const viime = r.sanat[r.sanat.length - 1];
          return (
            <div key={i} className={`flex flex-col items-center justify-center gap-2 ${r.osuma ? 'kortti' : 'lasi'} ${monta ? 'min-h-24 p-2.5' : 'min-h-36 p-4'}`}>
              {r.osuma ? (
                <>
                  <span className={`leading-tight font-extrabold ${monta ? 'text-2xl' : 'text-3xl @3xl:text-5xl'}`}>{r.sana}</span>
                  <span className="flex flex-wrap items-center justify-center gap-2 font-bold">Sama sana, yritys {r.osuma} <Laput uids={r.uids} c={c} pieni /></span>
                </>
              ) : (
                <div className="flex w-full flex-wrap items-stretch justify-center gap-x-6 gap-y-1">
                  {r.uids.map((u) => (
                    <span key={u} className="flex min-w-0 flex-col items-center gap-1">
                      <span className="font-bold text-accent @3xl:text-lg">{g.players[u]?.name}</span>
                      <span className={`leading-tight font-extrabold break-words ${monta ? 'text-xl' : 'text-2xl @3xl:text-4xl'}`}>{viime?.[u] ?? '…'}</span>
                    </span>
                  ))}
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

function Kolme({ c }: { c: C }) {
  const { v } = c;
  const osa = KOLME_OSAT[v.osa];
  if (v.kind === 'l-kolme-selita')
    return (
      <>
        <Pilleri>{osa.nimi}</Pilleri>
        <Kello c={c} iso />
        <Otsikko pieni>{osa.saanto}</Otsikko>
        <Ohje><b className="text-accent">{c.g.players[v.uid]?.name}</b> selittää, kaikki muut arvaavat ääneen. Sanoja pakassa {v.jaljella}.</Ohje>
      </>
    );
  if (v.kind === 'l-kolme-reveal')
    return (
      <>
        <Otsikko pieni>{(v.saalis as number[]).every((n) => n === v.sanoja) ? `Kaikki sanat kolmesti, ${v.yhteensaVuoroja} vuorossa!` : `Arvasitte ${(v.saalis as number[]).reduce((a, b) => a + b, 0)}/${v.sanoja * 3} sanaa`}</Otsikko>
        <div className="flex max-w-6xl flex-wrap justify-center gap-3">{(v.sanat as { text: string; pic: string }[]).map((x) => <Kuvakortti key={x.text} kuva={x.pic} nimi={x.text} koko="h-12 w-12 @3xl:h-16 @3xl:w-16" className="w-28 @3xl:w-44" />)}</div>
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
      <Otsikko><Laput uids={[v.uid]} c={c} /> selittää</Otsikko>
      <Ohje>{osa.saanto} {v.uusi && v.osa > 0 ? 'Sanat ovat samat kuin äsken.' : ''}</Ohje>
      {v.viime && <p className="varjo max-w-5xl text-center text-lg font-bold @3xl:text-2xl">Äsken arvattiin: {v.viime.sanat.join(', ') || 'ei yhtään'}</p>}
      <Pilleri>Pakassa {v.jaljella}/{v.sanoja} sanaa</Pilleri>
    </>
  );
}

// ---------- salainen sääntö ----------

function Saanto({ c }: { c: C }) {
  const { v } = c;
  const arvaaja = <Laput uids={[v.arvaaja]} c={c} />;
  if (v.kind === 'l-saanto-read')
    return <Tehtava kuva="secret-book" otsikko={<>{arvaaja} arvaa</>}>Muut lukevat puhelimestaan salaisen säännön. Älkää sanoko sitä ääneen!</Tehtava>;
  if (v.kind === 'l-saanto-ask')
    return <Tehtava kuva="conversation" otsikko={<>{arvaaja} kysyy mitä vain</>}>Muut vastaavat salaisen säännön mukaan. Verratkaa vastauksia: kenen suulla puhutaan, puhutaanko totta ja vastataanko siihen, mitä kysyttiin?</Tehtava>;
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
      <Kuvakortti kuva={v.pic} koko="h-24 w-24 @3xl:h-40 @3xl:w-40" className="!p-6" />
      <Otsikko>{v.text}</Otsikko>
      <Ohje>{v.esim}</Ohje>
      <Ohje>{v.oikein ? 'Oikein, sääntö selvisi!' : v.arvaus ? `Arvaus oli: ${v.arvaus}` : 'Sääntö jäi salaisuudeksi.'}</Ohje>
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
          <Tehtava kuva={v.kind === 'l-puhelin-piirra' ? 'paint-brush' : 'smartphone'} otsikko={v.kind === 'l-puhelin-lause' ? 'Keksikää hassu lause' : v.kind === 'l-puhelin-piirra' ? 'Piirtäkää saamanne lause' : 'Mitä kuvassa tapahtuu?'}>
            {v.kind === 'l-puhelin-lause' ? 'Seuraava pelaaja piirtää sen.' : v.kind === 'l-puhelin-piirra' ? 'Ei kirjaimia eikä numeroita. Seuraava näkee vain piirroksen.' : 'Kuvailkaa piirros yhdellä lauseella. Seuraava näkee vain sen.'}
          </Tehtava>
        </>
      );
    case 'vakooja': return <Vakooja c={c} />;
    case 'susi': return <Susi c={c} />;
    case 'pommi': return <Pommi c={c} />;
    case 'peite': return <Peite c={c} />;
    case 'samavihje': return <Samavihje c={c} />;
    case 'aalto': return <Aalto c={c} />;
    case 'kolme': return <Kolme c={c} />;
    case 'saanto': return <Saanto c={c} />;
    default: return null;
  }
}
