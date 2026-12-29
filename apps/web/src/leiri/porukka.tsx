import { Kasvot } from '../components/ui.tsx';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Icon } from '../components/icons.tsx';
import { Kuvakortti, Nimi, Ohje, Otsikko, Rasti, Tehtava, Vastaus, type C } from './palikat.tsx';
import { Iso, Kehote, Kuuntele, Kuvanapit, Merkki, type LeiriCtx } from './puhelinosat.tsx';
import { Nappi } from './osat.tsx';
import { Laput } from './uudetStage.tsx';

/** Meidän porukan visa: iso näyttö ja puhelin. */

const TEKSTI_MAX = 45;
const osuneet = (v: C['v']) => Object.entries((v.arvaukset ?? {}) as Record<string, unknown>).filter(([u, x]) => u !== v.uid && x === (v.laji === 'kuka' ? v.uid : v.oikea)).map(([u]) => u);

// ---------- iso näyttö ----------

/** Alkuperäinen kysymys korttina: sama teksti, johon vastaaja vastasi puhelimessaan. */
const Kysymys = ({ children }: { children: string }) => <p className="varjo max-w-5xl text-center text-xl leading-tight font-bold text-balance text-white/90 @3xl:text-4xl">{children}</p>;

function Mita({ c: { v, g, leirit }, c }: { c: C }) {
  const reveal = v.kind === 'l-porukka-reveal';
  const arvaukset = Object.entries((v.arvaukset ?? {}) as Record<string, number>);
  return (
    <>
      <Otsikko>{reveal ? <><Nimi><Kasvot id={g.players[v.uid]?.avatar} className="mr-[.25em] h-[1.1em] w-[1.1em] align-[-.15em]" />{g.players[v.uid]?.name}</Nimi> vastasi näin</> : <>Mitä <Nimi><Kasvot id={g.players[v.uid]?.avatar} className="mr-[.25em] h-[1.1em] w-[1.1em] align-[-.15em]" />{g.players[v.uid]?.name}</Nimi> vastasi?</>}</Otsikko>
      <Kysymys>{v.prompt}</Kysymys>
      <div className="grid w-full max-w-6xl grid-cols-2 gap-3 @3xl:gap-4">
        {(v.options as string[]).map((o, i) => {
          const totta = reveal && i === v.oikea;
          const ketka = arvaukset.filter(([, x]) => x === i).map(([u]) => u);
          return (
            <motion.div key={i} data-testid={totta ? 'oikea-vastaus' : undefined} initial={reveal ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, scale: totta ? 1.03 : 1 }} transition={{ delay: reveal ? 0 : i * 0.06, duration: 0.3 }}
              className={`flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-2xl px-5 py-3 text-center @3xl:min-h-32 ${totta ? 'z-10 bg-good text-muste outline-[6px] outline-white' : reveal ? 'bg-black/45' : 'kortti'}`}>
              <span className={`flex items-center gap-3 text-xl leading-tight font-extrabold text-balance @3xl:text-[2.1rem] ${reveal && !totta ? 'opacity-70' : ''}`}>{totta && <Rasti className="h-7 w-7 @3xl:h-9 @3xl:w-9" />}{o}</span>
              {ketka.length > 0 && <Laput uids={ketka} c={{ ...c, leirit }} pieni />}
            </motion.div>
          );
        })}
      </div>
    </>
  );
}

function Kuka({ c }: { c: C }) {
  const { v, g } = c;
  const reveal = v.kind === 'l-porukka-reveal';
  const osui = osuneet(v);
  return (
    <>
      <Otsikko pieni={reveal}>{reveal ? v.prompt : 'Kuka vastasi näin?'}</Otsikko>
      {!reveal && <Kysymys>{v.prompt}</Kysymys>}
      <motion.blockquote layout className={`kortti max-w-6xl text-center leading-tight font-extrabold text-balance break-words ${reveal ? 'px-8 py-4 text-2xl @3xl:text-4xl' : 'px-10 py-8 text-4xl @3xl:px-14 @3xl:py-12 @3xl:text-7xl'}`}>”{v.vastaus}”</motion.blockquote>
      {reveal && (
        <>
          <Vastaus otsikko="Sen kirjoitti">{g.players[v.uid]?.name ?? '?'}</Vastaus>
          <div className="varjo flex flex-wrap items-center justify-center gap-3 text-xl font-bold @3xl:text-3xl">{osui.length ? <>Tunnistivat: <Laput uids={osui} c={c} /></> : 'Kukaan ei arvannut!'}</div>
        </>
      )}
    </>
  );
}

function Moni({ c }: { c: C }) {
  const { v } = c;
  const reveal = v.kind === 'l-porukka-reveal';
  const osui = osuneet(v);
  if (!reveal)
    return (
      <>
        <Otsikko>{v.prompt}</Otsikko>
        <Kuvakortti kuva="domino-mask" koko="h-24 w-24 @3xl:h-36 @3xl:w-36" className="!rounded-full !p-8" />
        <Ohje>Kyselyyn vastasi {v.kaikki}. Arvatkaa lukumäärä puhelimesta. Nimiä ei paljasteta.</Ohje>
      </>
    );
  return (
    <>
      <Otsikko pieni>{v.prompt}</Otsikko>
      <Vastaus lisa={v.oikea === 0 ? 'Kukaan ei ainakaan myönnä.' : v.oikea === v.kaikki ? 'Ihan jokainen!' : 'Nimiä emme kerro.'}>{v.oikea} / {v.kaikki}</Vastaus>
      <div className="varjo flex flex-wrap items-center justify-center gap-3 text-xl font-bold @3xl:text-3xl">{osui.length ? <>Osuivat oikeaan: <Laput uids={osui} c={c} /></> : 'Kukaan ei arvannut täsmälleen.'}</div>
    </>
  );
}

export function PorukkaTv({ c }: { c: C }) {
  const { v } = c;
  if (v.kind === 'l-porukka-kysely') return <Tehtava kuva="smartphone" peli="porukka" otsikko="Vastatkaa puhelimesta itsestänne">Vastauksista tehdään visa. Rehellisyys on hauskempaa kuin fiksuus.</Tehtava>;
  return v.laji === 'mita' ? <Mita c={c} /> : v.laji === 'kuka' ? <Kuka c={c} /> : <Moni c={c} />;
}

// ---------- puhelin ----------

type Oma = { laji: 'valinta' | 'moni' | 'teksti'; prompt: string; options?: string[] };

/** Kysely yksi kysymys kerrallaan. Vastaukset lähtevät yhdellä kertaa, joten edelliseen voi palata. */
function Kysely({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const kysymykset = (c.secret?.kysymykset ?? []) as Oma[];
  const [i, setI] = useState(0);
  const [v, setV] = useState<(number | boolean | string)[]>([]);
  const [teksti, setTeksti] = useState('');
  if (!kysymykset.length) return <Iso><Merkki n="tv" />Katso televisiota</Iso>;
  if (Array.isArray(c.sent) || !c.canAnswer) return <Iso><Merkki n="party-popper" />Kiitos!<div className="text-lg font-normal text-white/85">Visa alkaa, kun kaikki ovat vastanneet. Älä kerro vastauksiasi muille.</div></Iso>;
  const k = kysymykset[i];
  const siirry = (n: number, arvot = v) => {
    setTeksti(typeof arvot[n] === 'string' ? (arvot[n] as string) : '');
    setI(n);
  };
  const vastaa = (x: number | boolean | string) => {
    const uudet = [...v];
    uudet[i] = x;
    setV(uudet);
    if (i + 1 < kysymykset.length) siirry(i + 1, uudet);
    else c.send(uudet);
  };
  return (
    <>
      <div className="flex min-h-11 items-center gap-3">
        <button type="button" onClick={() => siirry(i - 1)} disabled={!i} className="min-h-11 rounded-full bg-white/12 px-4 font-semibold disabled:invisible">Takaisin</button>
        <span className="flex flex-1 justify-center gap-1.5" role="img" aria-label={`Kysymys ${i + 1}/${kysymykset.length}`}>{kysymykset.map((_, n) => <span key={n} className={`h-2.5 rounded-full ${n === i ? 'w-7 bg-accent' : n < i ? 'w-2.5 bg-white/75' : 'w-2.5 bg-white/25'}`} />)}</span>
        <span className="w-20 text-right font-bold tabular-nums text-white/80">{i + 1}/{kysymykset.length}</span>
      </div>
      <Kehote>{k.prompt}</Kehote>
      <p className="-mt-2 flex items-center justify-center gap-2 text-center leading-snug text-white/85 matala:-mt-1 matala:text-sm">{k.laji === 'moni' ? <><Icon.shield /> Nimeäsi ei näytetä: vain se, kuinka moni vastasi kyllä.</> : 'Tämä voi tulla visaan nimesi kanssa.'}</p>
      {lapsi && <Kuuntele text={k.options ? `${k.prompt} ${k.options.join('. ')}.` : k.prompt} />}
      {k.laji === 'valinta' && <div className="grid gap-2.5">{k.options!.map((o, n) => <Nappi key={`${i}-${n}`} valittu={v[i] === n} onClick={() => vastaa(n)} className="min-h-16 matala:min-h-12">{o}</Nappi>)}</div>}
      {k.laji === 'moni' && <div className="grid grid-cols-2 gap-3">{([['Kyllä', true], ['En', false]] as const).map(([n, x]) => <Nappi key={n} valittu={v[i] === x} onClick={() => vastaa(x)} className="min-h-28 !text-3xl matala:min-h-20">{n}</Nappi>)}</div>}
      {k.laji === 'teksti' && (
        <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); if (teksti.trim()) vastaa(teksti.trim()); }}>
          <input key={i} value={teksti} onChange={(e) => setTeksti(e.target.value.slice(0, TEKSTI_MAX))} maxLength={TEKSTI_MAX} placeholder="Omin sanoin, lyhyesti" aria-label="Oma vastaus" autoComplete="off" className="h-16 rounded-xl bg-paperi px-4 text-xl font-bold text-muste shadow-xl" />
          <button type="submit" disabled={!teksti.trim()} className="nappi min-h-14 rounded-2xl bg-accent text-xl font-bold text-muste disabled:opacity-40">Seuraava</button>
          <button type="button" onClick={() => vastaa('')} className="min-h-11 font-semibold text-white/80 underline underline-offset-4">Ohita tämä</button>
        </form>
      )}
    </>
  );
}

export function PorukkaPuhelin({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const { view: v } = c;
  if (v.kind === 'l-porukka-kysely') return <Kysely c={c} lapsi={lapsi} />;
  if (v.kind === 'l-porukka-reveal') return <Iso><Merkki n="tv" />Katso televisiota</Iso>;
  if (v.laji === 'mita') {
    if (!c.minun) return <Iso><Merkki n="domino-mask" />Nyt arvaillaan sinua!<div className="text-lg font-normal text-white/85">Pidä naama peruslukemilla. Saat pisteitä, kun muut tuntevat sinut.</div></Iso>;
    return (
      <>
        <Kehote>Mitä {c.players[v.uid]?.name} vastasi?</Kehote>
        <p className="text-center text-lg leading-tight font-semibold text-white/85">{v.prompt}</p>
        {lapsi && <Kuuntele text={`${v.prompt} ${v.options.join('. ')}.`} />}
        <Kuvanapit c={c} options={v.options} cols={1} />
      </>
    );
  }
  if (v.laji === 'moni')
    return (
      <>
        <Kehote>{v.prompt}</Kehote>
        {lapsi && <Kuuntele text={v.prompt} />}
        <div className="grid grid-cols-3 gap-2.5">{Array.from({ length: v.kaikki + 1 }, (_, n) => <Nappi key={n} disabled={!c.canAnswer} valittu={c.sent === n} onClick={() => c.send(n)} className="min-h-16 !text-2xl">{n === 0 ? '0' : n === v.kaikki ? `${n} (kaikki)` : n}</Nappi>)}</div>
      </>
    );
  if (c.secret?.oma)
    return (
      <Iso>
        <Merkki n="domino-mask" />Tämä on sinun vastauksesi!
        <div className="text-lg font-normal text-white/85">Esitä miettivää. Saat pisteitä, kun muut tunnistavat sinut.</div>
        <Nappi disabled={!c.canAnswer} valittu={c.sent === c.uid} onClick={() => c.send(c.uid)}>Selvä, esitän</Nappi>
      </Iso>
    );
  return (
    <>
      <Kehote>Kuka vastasi: ”{v.vastaus}”?</Kehote>
      <p className="text-center text-lg leading-tight font-semibold text-white/85">{v.prompt}</p>
      {lapsi && <Kuuntele text={`${v.prompt} Kuka vastasi näin?`} />}
      <div className="grid grid-cols-2 gap-2.5">{(v.ehdokkaat as string[]).filter((u) => u !== c.uid).map((u) => <Nappi key={u} disabled={!c.canAnswer} valittu={c.sent === u} onClick={() => c.send(u)} className="!px-2"><span className="inline-flex max-w-full items-center justify-center gap-2"><Kasvot id={c.players[u]?.avatar} className="h-[1.9em] w-[1.9em]" /><span className="min-w-0">{c.players[u]?.name}</span></span></Nappi>)}</div>
    </>
  );
}
