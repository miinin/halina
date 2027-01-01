import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { HUKKA_VASTAUKSET, lueKysely, luettele, type Hukkarooli, type HukkaVastaus } from '@halina/engine';
import { Kasvot } from '../components/ui.tsx';
import { varise } from '../lib/mukavuus.ts';
import { sfx } from '../lib/sound.ts';
import { Kuva, omaKuva, type KuvaNimi } from './kuvat.tsx';
import { Ikoni, Nappi } from './osat.tsx';
import { Nimi, Ohje, Otsikko, Pilleri, Tehtava, Vastaus, type C } from './palikat.tsx';
import { Iso, Kehote, Merkki, Pelaajat, Pieni, Piilokortti, Vihje, type LeiriCtx } from './puhelinosat.tsx';

/** Hukkasana: televisio ja puhelin. Säännöt: packages/engine/src/modes/leiri/hukkasana.ts */
export const HUKKAROOLIT: Record<Hukkarooli, { nimi: string; kuva: string; oma: KuvaNimi; ohje: string }> = {
  hukka: { nimi: 'Hukka', kuva: 'werewolf', oma: 'hukka', ohje: 'Johda muita harhaan, mutta älä paljastu. Jos sana löytyy, voitat vielä arvaamalla, kuka on tietäjä.' },
  tietaja: { nimi: 'Tietäjä', kuva: 'crystal-ball', oma: 'hukkatietaja', ohje: 'Auta muita löytämään sana hyvillä kysymyksillä. Älä auta liian selvästi, koska hukka etsii sinua!' },
  kylalainen: { nimi: 'Kyläläinen', kuva: 'wood-cabin', oma: 'kylalainen', ohje: 'Etsi sana kysymällä ja tarkkaile, kuka johtaa harhaan.' },
};
interface Sana { text: string; pic: string }
const VARI: Record<HukkaVastaus, string> = { k: '#8bd36b', e: '#ff8f86', h: '#f3e2c4', l: '#ffcf5c', c: '#8cc4d6' };
/** Vastauksen merkki: sen tunnistaa kaukaa ja ilman lukemista */
const MERKKI: Record<HukkaVastaus, { oma: KuvaNimi; kuva: string }> = {
  k: { oma: 'kylla', kuva: 'high-five' }, e: { oma: 'ei', kuva: 'hand' }, h: { oma: 'ehka', kuva: 'scales' }, l: { oma: 'lahella', kuva: 'flame' }, c: { oma: 'kaukana', kuva: 'snowflake-2' },
};
const LAJIT = Object.keys(HUKKA_VASTAUKSET) as HukkaVastaus[];

// ---------- televisio ----------

/** Kylänvanhimman vastaukset: viimeisin isona ja kaikki laskettuna. Aika käy ylimpänä. */
function KyselyTv({ c }: { c: C }) {
  const { v, g } = c;
  const { s } = lueKysely(c.syotteet?.[v.vanhin]?.value);
  const viime = s.at(-1) as HukkaVastaus | undefined;
  const ennen = useRef(s.length);
  // uusi vastaus kuuluu: kaikki eivät katso televisiota koko ajan
  useEffect(() => {
    if (s.length > ennen.current) sfx.pop();
    ennen.current = s.length;
  }, [s.length]);
  const sek = Math.max(0, Math.ceil(((c.aika?.kesto ?? 0) - (c.aika?.kulunut ?? 0)) / 1000));
  return (
    <>
      <div className="flex w-full max-w-7xl items-center justify-center gap-8 @3xl:gap-12">
        <div role="timer" className={`varjo w-[4.2ch] shrink-0 text-center font-display text-6xl leading-none font-extrabold tabular-nums @3xl:text-[8rem] ${sek <= 30 ? 'text-accent' : ''}`}>{Math.floor(sek / 60)}:{String(sek % 60).padStart(2, '0')}</div>
        {omaKuva('kylanvanhin') && <Kuva n="kylanvanhin" ikoni="crown" className="h-28 w-auto shrink-0 @3xl:h-44" />}
        <div className="flex flex-col gap-2">
          <h1 className="varjo text-3xl leading-tight font-extrabold @3xl:text-5xl">Kysykää: <Nimi>{g.players[v.vanhin]?.name}</Nimi></h1>
          <p className="varjo text-lg font-semibold text-white/90 @3xl:text-3xl">Onko se eläin? Mahtuuko se taskuun?</p>
        </div>
      </div>
      <div className="grid min-h-28 place-items-center @3xl:min-h-48" aria-live="polite">
        {viime ? (
          <motion.div key={s.length} data-testid="viime-vastaus" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 340, damping: 18 }} className="flex items-center gap-[.3em] rounded-3xl px-10 py-3 font-display text-6xl leading-tight font-extrabold text-muste shadow-2xl @3xl:px-16 @3xl:text-[8rem]" style={{ background: VARI[viime] }}><Kuva n={MERKKI[viime].oma} ikoni={MERKKI[viime].kuva} className="h-[1.15em] w-[1.15em] shrink-0" />{HUKKA_VASTAUKSET[viime]}</motion.div>
        ) : <Ohje>Kysykää ääneen ja missä järjestyksessä tahansa. Vastaus ilmestyy tähän.</Ohje>}
      </div>
      <ul className="flex flex-wrap justify-center gap-3">
        {LAJIT.map((k) => (
          <li key={k} className="flex items-center gap-3 rounded-2xl bg-black/45 px-5 py-2 text-lg font-bold @3xl:text-3xl"><Kuva n={MERKKI[k].oma} ikoni={MERKKI[k].kuva} className="h-8 w-8 @3xl:h-12 @3xl:w-12" />{HUKKA_VASTAUKSET[k].replace('!', '')}<b className="tabular-nums">{[...s].filter((x) => x === k).length}</b></li>
        ))}
      </ul>
    </>
  );
}

function Tulos({ c }: { c: C }) {
  const { v, g } = c;
  const nimi = (u: string) => g.players[u]?.name ?? '';
  const roolit = v.roolit as Record<string, Hukkarooli>;
  const kuka = (r: Hukkarooli) => Object.keys(roolit).filter((u) => roolit[u] === r);
  const hukat = kuka('hukka');
  const kyla = v.voitto === 'kyla';
  const useita = hukat.length > 1;
  const miksi = v.loytyi
    ? kyla ? `Sana löytyi ja ${useita ? 'hukat eivät löytäneet' : 'hukka ei löytänyt'} tietäjää.` : `Sana löytyi, mutta ${useita ? 'hukat löysivät' : 'hukka löysi'} tietäjän.`
    : kyla ? 'Sana jäi löytymättä, mutta hukka jäi kiinni.' : `Sana jäi löytymättä ja ${useita ? 'hukat pääsivät' : 'hukka pääsi'} pakoon.`;
  // hukat ja tietäjä ensin: heistä kaikki haluavat tietää
  const jono = [...hukat, ...kuka('tietaja'), ...kuka('kylalainen')];
  const monta = jono.length > 8;
  return (
    <>
      <Otsikko>{kyla ? 'Kylä voitti!' : useita ? 'Hukat voittivat!' : 'Hukka voitti!'}</Otsikko>
      <Ohje>{miksi}</Ohje>
      <Vastaus tiivis kuva={v.sana.pic} otsikko="Salainen sana">{v.sana.text}</Vastaus>
      <div className="flex max-w-7xl flex-wrap items-stretch justify-center gap-3">
        {jono.map((u) => {
          const r = HUKKAROOLIT[roolit[u]];
          const aania = ((v.aanet?.[u] ?? []) as string[]).length;
          return (
            <div key={u} className={`flex flex-col items-center gap-0.5 rounded-2xl px-4 py-2 text-muste shadow-lg ${monta ? 'min-w-28' : 'min-w-36'}`} style={{ background: '#fff1dc' }}>
              <Kuva n={r.oma} ikoni={r.kuva} className={monta ? 'h-14 w-16 @3xl:h-20 @3xl:w-24' : 'h-16 w-20 @3xl:h-28 @3xl:w-32'} ikoniin="h-12 w-12" />
              <span className="inline-flex items-center gap-1.5 text-lg leading-tight font-extrabold @3xl:text-2xl"><Kasvot id={g.players[u]?.avatar} />{nimi(u)}</span>
              <span className={`font-bold @3xl:text-xl ${roolit[u] === 'hukka' ? 'rounded-full bg-bad px-3 text-white' : ''}`}>{r.nimi}</span>
              {(u === v.vanhin || aania > 0) && <span className="text-sm font-semibold @3xl:text-base">{[u === v.vanhin && 'kylänvanhin', aania > 0 && (aania === 1 ? '1 ääni' : `${aania} ääntä`)].filter(Boolean).join(', ')}</span>}
            </div>
          );
        })}
      </div>
    </>
  );
}

export function HukkaTv({ c }: { c: C }) {
  const { v, g } = c;
  const vanhin = <Nimi>{g.players[v.vanhin]?.name}</Nimi>;
  const hukkia = v.hukkia === 1 ? 'yksi hukka' : `${v.hukkia} hukkaa`;
  switch (v.kind) {
    case 'l-hukka-valinta':
      return <Tehtava kuva="crown" peli="hukkasana" oma="kylanvanhin" otsikko={<>{vanhin} on kylänvanhin</>}>Hän valitsee salaisen sanan ja vastaa kohta muiden kysymyksiin.</Tehtava>;
    case 'l-hukka-rooli':
      return <Tehtava kuva="domino-mask" peli="hukkasana" otsikko="Katsokaa roolinne salaa">Joukossa on tietäjä ja {hukkia}. He näkevät sanan, samoin kylänvanhin. Myös kylänvanhin voi olla hukka!</Tehtava>;
    case 'l-hukka-kysely':
      return <KyselyTv c={c} />;
    case 'l-hukka-hukat': {
      const hukat = v.hukat as string[];
      return (
        <>
          <Vastaus kuva={v.sana.pic} otsikko="Sana löytyi!">{v.sana.text}</Vastaus>
          <Otsikko>{hukat.length === 1 ? <>Hukka <Nimi>{g.players[hukat[0]]?.name}</Nimi> voi vielä voittaa</> : 'Hukat voivat vielä voittaa'}</Otsikko>
          {hukat.length > 1 && <Pilleri>Hukat: {luettele(hukat.map((u) => g.players[u]?.name ?? ''))}</Pilleri>}
          <Ohje>{hukat.length === 1 ? 'Kuka on tietäjä? Jos hukka osuu oikeaan, hän voittaa.' : 'Kuka on tietäjä? Sopikaa yhdessä ja valitkaa sama pelaaja.'} Muut ovat hiljaa!</Ohje>
        </>
      );
    }
    case 'l-hukka-aanestys':
      return (
        <>
          <Vastaus kuva={v.sana.pic} otsikko="Salainen sana">{v.sana.text}</Vastaus>
          <Otsikko>Aika loppui! Kuka on hukka?</Otsikko>
          <Ohje>Jutelkaa ja äänestäkää puhelimesta. Kylä voittaa, jos hukka saa eniten ääniä.</Ohje>
        </>
      );
    default:
      return <Tulos c={c} />;
  }
}

// ---------- puhelin ----------

function Roolikortti({ c, tiivis = false }: { c: LeiriCtx; tiivis?: boolean }) {
  const rooli = c.secret?.rooli as Hukkarooli | undefined;
  if (!rooli) return null;
  const r = HUKKAROOLIT[rooli];
  const sana = c.secret?.sana as Sana | undefined;
  const kaverit = (c.secret?.kaverit ?? []) as string[];
  const vanhin = c.view.vanhin === c.uid;
  return (
    <Piilokortti nimi={vanhin ? 'sana ja rooli' : 'oma rooli'} tiivis={tiivis}>
      <span className="flex items-center justify-center gap-3">
        <Kuva n={r.oma} ikoni={r.kuva} className={tiivis ? 'h-16 w-auto' : 'h-32 w-auto matala:h-20'} ikoniin="h-16 w-16" />
        <span className="text-2xl font-extrabold">{r.nimi}</span>
      </span>
      {sana && <span className="flex items-center gap-2.5 rounded-xl bg-muste px-4 py-1.5 text-2xl leading-tight font-extrabold text-white"><Ikoni n={sana.pic} className="h-9 w-9 shrink-0" />{sana.text}</span>}
      <span className="leading-snug">{rooli === 'kylalainen' && vanhin ? 'Näet sanan, koska olet kylänvanhin. Vastaa aina totta.' : r.ohje}{kaverit.length > 0 && ` Toinen hukka: ${luettele(kaverit.map((u) => c.players[u]?.name))}.`}</span>
    </Piilokortti>
  );
}

const KYSYTTAVAA = ['Onko se elävä?', 'Mahtuuko se taskuun?', 'Onko se sisällä?', 'Voiko sitä syödä?', 'Onko se ihmisen tekemä?', 'Näkeekö sellaisen joka päivä?', 'Onko se isompi kuin koira?', 'Pitääkö siitä ääntä?', 'Maksaako se paljon?', 'Liikkuuko se itse?', 'Onko se pehmeä?', 'Käytetäänkö sitä kesällä?'];

/** Kylänvanhimman napit. Oikean sanan merkitseminen päättää kyselyn, joten se vahvistetaan. */
function Vastaaja({ c }: { c: LeiriCtx }) {
  const [s, setS] = useState(() => lueKysely(c.sent).s);
  const [varmista, setVarmista] = useState(false);
  const valmis = lueKysely(c.sent).o;
  const laheta = (x: string, o = false) => {
    setS(x);
    setVarmista(false);
    varise(30);
    c.send({ s: x, o });
  };
  const viime = s.at(-1) as HukkaVastaus | undefined;
  return (
    <>
      <Roolikortti c={c} tiivis />
      <Kehote>Vastaa kysymyksiin totta</Kehote>
      <div className="grid flex-1 auto-rows-fr grid-cols-2 gap-2.5">
        {LAJIT.map((k) => (
          <button key={k} type="button" disabled={!c.canAnswer || valmis} onClick={() => laheta(s + k)} className={`nappi flex min-h-14 items-center justify-center gap-1.5 rounded-2xl px-2 font-display text-xl font-extrabold text-muste shadow-lg disabled:opacity-45 ${k === 'h' ? 'col-span-2' : ''}`} style={{ background: VARI[k] }}><Kuva n={MERKKI[k].oma} ikoni={MERKKI[k].kuva} className="h-11 w-11 shrink-0 matala:h-8 matala:w-8" />{HUKKA_VASTAUKSET[k]}</button>
        ))}
      </div>
      <div className="flex min-h-11 items-center justify-between gap-2 font-bold">
        <span role="status">{viime ? `${s.length}. vastaus: ${HUKKA_VASTAUKSET[viime].replace('!', '')}` : 'Ei vielä vastauksia'}</span>
        <button type="button" disabled={!s || !c.canAnswer || valmis} onClick={() => laheta(s.slice(0, -1))} className="min-h-11 rounded-full bg-white/14 px-4 disabled:opacity-40">Peru viimeisin</button>
      </div>
      <Nappi paa disabled={!c.canAnswer || valmis} onClick={() => (varmista ? laheta(s, true) : setVarmista(true))}>{varmista ? 'Varmasti oikein? Paina uudelleen' : 'Oikea sana löytyi!'}</Nappi>
    </>
  );
}

export function HukkaPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, secret, uid } = c;
  const vanhin = v.vanhin === uid;
  const nimi = c.players[v.vanhin]?.name ?? '';
  switch (v.kind) {
    case 'l-hukka-valinta':
      if (!vanhin || !secret?.sanat) return <Iso><Merkki n="crown" oma="kylanvanhin" />{nimi} on kylänvanhin<Pieni>Hän valitsee salaisen sanan.</Pieni></Iso>;
      return (
        <>
          <Kehote>Olet kylänvanhin! Valitse salainen sana</Kehote>
          <div className="grid flex-1 content-center gap-3">
            {(secret.sanat as Sana[]).map((x, i) => <Nappi key={x.text} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)} className="min-h-24 !gap-4 !text-2xl matala:min-h-18"><Ikoni n={x.pic} className="h-14 w-14 shrink-0 matala:h-10 matala:w-10" />{x.text}</Nappi>)}
          </div>
          <Vihje>Älä näytä sanaa muille. Mitä vaikeampi sana, sitä hauskempi kysely.</Vihje>
        </>
      );
    case 'l-hukka-rooli':
      if (!secret?.rooli) return <Iso><Merkki n="tv" />Pääset mukaan seuraavalla kierroksella</Iso>;
      return (<><Kehote>{vanhin ? 'Sinä olet kylänvanhin' : 'Oma rooli'}</Kehote><Roolikortti c={c} /><Nappi paa disabled={!c.canAnswer || c.sent === true} onClick={() => c.send(true)}>Katsoin, valmis</Nappi></>);
    case 'l-hukka-kysely': {
      if (vanhin && c.minun) return <Vastaaja c={c} />;
      const siemen = [...uid].reduce((a, x) => a + x.charCodeAt(0), v.index * 5);
      return (
        <>
          <Kehote>Kysy ja arvaa ääneen!</Kehote>
          <Vihje>{nimi} vastaa puhelimestaan. Kysymykseen pitää voida vastata kyllä tai ei.</Vihje>
          <div className="flex flex-1 flex-col justify-center gap-3 rounded-2xl bg-black/30 p-4">
            <span className="text-sm font-bold text-white/75">Kysy esimerkiksi</span>
            {[0, 4, 8].map((k) => <span key={k} className="text-xl leading-tight font-semibold">{KYSYTTAVAA[(siemen + k) % KYSYTTAVAA.length]}</span>)}
          </div>
          <Roolikortti c={c} tiivis />
        </>
      );
    }
    case 'l-hukka-hukat': {
      const hukat = v.hukat as string[];
      if (!c.minun) return <Iso><Merkki n="crystal-ball" oma="hukkatietaja" />Hukka etsii tietäjää<Pieni>Ole hiljaa ja pidä naama peruslukemilla!</Pieni></Iso>;
      return (
        <>
          <Kehote>Sana löytyi! Kuka on tietäjä?</Kehote>
          <Vihje>{hukat.length > 1 ? 'Sopikaa yhdessä: hukkien pitää valita sama pelaaja.' : 'Jos osut oikeaan, voitat.'}</Vihje>
          <Pelaajat c={c} uids={Object.keys(c.players).filter((u) => c.players[u].team && !hukat.includes(u))} />
        </>
      );
    }
    case 'l-hukka-aanestys':
      return (
        <>
          <Kehote>Kuka on hukka?</Kehote>
          <Vihje>Sana oli {String(v.sana.text).toLocaleLowerCase('fi')}. Kuka johti teitä harhaan?</Vihje>
          <Pelaajat c={c} uids={Object.keys(c.players).filter((u) => c.players[u].team)} />
        </>
      );
    default: {
      const oma = (v.roolit as Record<string, Hukkarooli>)?.[uid];
      const sain = (v.saivat as Record<string, number> | undefined)?.[uid] ?? 0;
      return <Iso>{oma && <Merkki n={HUKKAROOLIT[oma].kuva} oma={HUKKAROOLIT[oma].oma} />}{v.voitto === 'kyla' ? 'Kylä voitti!' : v.hukkia > 1 ? 'Hukat voittivat!' : 'Hukka voitti!'}<Pieni>{sain ? `Sait ${sain} pistettä!` : 'Et saanut pisteitä.'}</Pieni></Iso>;
    }
  }
}
