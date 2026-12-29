import { kestona } from '../lib/nimet.ts';
import { motion } from 'motion/react';
import { luettele, POMMI_VARIT, type YhteinenLaji } from '@halina/engine';
import { Kello } from './uudetStage.tsx';
import { Ohje, Otsikko, Rasti, Tehtava, type C } from './palikat.tsx';
import { Ikoni } from './osat.tsx';
import { Kuva } from './kuvat.tsx';
import { VARI_PARTITIIVI } from './uudet.ts';

function PommiTila({ c }: { c: C }) {
  const { v } = c;
  return (
    <div className="flex flex-wrap items-center justify-center gap-10">
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-lg font-bold @3xl:text-2xl">Purettu {v.k}/{v.maara}</span>
        <span className="flex gap-2">{Array.from({ length: v.maara }, (_, i) => <span key={i} className={`grid h-6 w-10 place-items-center rounded-full text-muste transition-colors @3xl:h-8 @3xl:w-14 ${i < v.k ? 'bg-good' : 'bg-white/20'}`}>{i < v.k && <Rasti className="h-4 w-4 @3xl:h-6 @3xl:w-6" />}</span>)}</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-lg font-bold @3xl:text-2xl">Virheitä {v.virheet}/{v.virheita}</span>
        <span className="flex gap-2">{Array.from({ length: v.virheita }, (_, i) => <span key={i} className={`grid h-6 w-10 place-items-center rounded-full text-xl font-black @3xl:h-8 @3xl:w-14 ${i < v.virheet ? 'bg-bad' : 'bg-white/20'}`}>{i < v.virheet ? '×' : ''}</span>)}</span>
      </div>
    </div>
  );
}

const YHTEISET: Record<YhteinenLaji, { kuva: string; otsikko: string; ohje: string }> = {
  jarjestys: { kuva: 'pointing', otsikko: 'Painakaa oikeassa järjestyksessä', ohje: 'Jokaisella on oma kuva ja yksi vihje järjestyksestä. Kertokaa vihjeet toisillenne ja painakaa vuorollanne.' },
  vivut: { kuva: 'lever', otsikko: 'Kääntäkää vivut oikeille väreille', ohje: 'Oman vivun väri näkyy jonkun toisen puhelimessa. Huutakaa toisillenne, mihin vipu käännetään!' },
  lamput: { kuva: 'light-bulb', otsikko: 'Laskekaa lamput yhteen', ohje: 'Jokaisessa puhelimessa on kolme lamppua. Laskekaa kaikki yhteen ja valitkaa kaikki sama luku.' },
  parit: { kuva: 'shaking-hands', otsikko: 'Etsikää parinne', ohje: 'Jollakin toisella on sama kuva kuin sinulla. Kysy ääneen ja valitse hänet puhelimesta.' },
  yhdessa: { kuva: 'high-five', otsikko: 'Painakaa kaikki yhtä aikaa!', ohje: 'Sopikaa merkistä ja painakaa samalla hetkellä.' },
};

/** Pareittain purettavat laitteet: kuka purkaa, kuka neuvoo ja mitkä ovat valmiina. */
function Laitteet({ c }: { c: C }) {
  const ryhmat = c.v.ryhmat as { jasenet: string[]; purkaja: string; ok: boolean }[];
  return (
    <div className={`grid w-full max-w-7xl gap-3 ${ryhmat.length === 1 ? 'max-w-2xl' : ryhmat.length === 2 || ryhmat.length === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
      {ryhmat.map((r) => {
        const lahetti = r.ok || !!c.syotteet?.[r.purkaja];
        return (
          <div key={r.purkaja} className={`flex items-center gap-4 rounded-2xl px-4 py-2.5 transition-colors ${lahetti ? 'bg-good text-muste' : 'lasi'}`}>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xl leading-tight font-extrabold @3xl:text-3xl">{c.g.players[r.purkaja]?.name} purkaa</span>
              <span className="block text-base leading-tight font-semibold @3xl:text-xl">{luettele(r.jasenet.filter((u) => u !== r.purkaja).map((u) => c.g.players[u]?.name))} {r.jasenet.length > 2 ? 'neuvovat' : 'neuvoo'}</span>
            </span>
            {lahetti ? <Rasti className="h-9 w-9 @3xl:h-12 @3xl:w-12" /> : <Ikoni n="unlit-bomb" className="h-10 w-10 text-accent @3xl:h-14 @3xl:w-14" />}
          </div>
        );
      })}
    </div>
  );
}

export function Pommi({ c }: { c: C }) {
  const { v } = c;
  if (v.kind === 'l-pommi-valmis')
    return <Tehtava kuva="time-bomb" oma="pommi" otsikko="Saunassa tikittää pommi!">Purkakaa {v.maara} kohtaa pelkästään puhumalla. Kaikilla on koko ajan tekemistä: ohje on aina jonkun toisen puhelimessa. Aikaa on {Math.round(v.aika / 60)} minuuttia.</Tehtava>;
  if (v.kind === 'l-pommi-purku') {
    const jaljella = (c.aika?.kesto ?? 0) - (c.aika?.kulunut ?? 0);
    const laite = v.laji === 'laite';
    const y = laite ? null : YHTEISET[v.laji as YhteinenLaji];
    return (
      <>
        <div className="flex items-center gap-8 @3xl:gap-14">
          <motion.div key={jaljella < 30_000 ? 'loppu' : 'alku'} animate={{ scale: [1, 1.09, 1] }} transition={{ duration: jaljella < 10_000 ? 0.35 : jaljella < 30_000 ? 0.55 : 1, repeat: Infinity }}><Kuva n="pommi" ikoni="time-bomb" className="h-28 w-auto @3xl:h-48" ikoniin="h-24 w-24 text-[#ffd98a] @3xl:h-40 @3xl:w-40" /></motion.div>
          <Kello c={c} iso />
          <PommiTila c={c} />
        </div>
        <motion.div key={`${v.k}-${v.virheet}`} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }} className="flex w-full flex-col items-center gap-3 @3xl:gap-5">
          {v.viime && <span className={`rounded-full px-5 py-1 text-lg font-extrabold @3xl:text-2xl ${v.viime === 'oikein' ? 'bg-good text-muste' : 'bg-bad text-white'}`}>{v.viime === 'oikein' ? 'Oikein! Seuraava kohta.' : 'Väärin! 15 sekuntia meni. Yrittäkää uudelleen.'}</span>}
          {y ? (
            <>
              <div className="flex items-center gap-5"><Ikoni n={y.kuva} className="h-14 w-14 shrink-0 @3xl:h-20 @3xl:w-20" /><Otsikko>{v.laji === 'lamput' ? <>Montako <span style={{ color: POMMI_VARIT[v.vari].hex, filter: 'brightness(1.35)' }}>{VARI_PARTITIIVI[v.vari]}</span> lamppua?</> : y.otsikko}</Otsikko></div>
              <Ohje>{y.ohje}</Ohje>
            </>
          ) : <><Otsikko pieni>Toinen näkee laitteen, toisella on ohjeet</Otsikko><Laitteet c={c} /></>}
        </motion.div>
      </>
    );
  }
  return (
    <>
      <motion.div initial={{ scale: v.purettu ? 0.7 : 2.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }}><Kuva n={v.purettu ? 'pommi-purettu' : 'pommi-rajahti'} ikoni={v.purettu ? 'party-popper' : 'mushroom-cloud'} className="h-44 w-auto drop-shadow-2xl @3xl:h-80" ikoniin={`h-32 w-32 @3xl:h-48 @3xl:w-48 ${v.purettu ? 'text-good' : 'text-accent2'}`} /></motion.div>
      <Otsikko>{v.purettu ? 'Pommi purettu, sauna pelastui!' : 'Pam! Kiuas lensi järveen.'}</Otsikko>
      <PommiTila c={c} />
      <Ohje>{v.purettu ? `Aikaa jäi ${kestona(v.aika)}.` : 'Seuraavalla kerralla onnistuu!'}</Ohje>
    </>
  );
}

