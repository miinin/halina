import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { luettele, onLapsi } from '@halina/engine';
import { Icon } from '../components/icons.tsx';
import { Ikoni, Nappi, Nousu } from './osat.tsx';
import { Piirros, Piirtoalusta } from './piirto.tsx';
import { Pommi } from './pommiPlayer.tsx';
import { PorukkaPuhelin } from './porukka.tsx';
import { haeKuva, KuvaTausta, PaikkaKuva, SovitettuKuva, type Paikka } from './paikat.tsx';
import { Iso, Kehote, Kuuntele, Kuvanapit, Merkki, Tekstikentta, type LeiriCtx } from './puhelinosat.tsx';
import { KOLME_OSAT, KORTIN_VARIT, ROOLIT, type Rooli } from './uudet.ts';

/** Vaiheet, joissa lähetetty vastaus on välitieto tai lopullinen: "voitte vielä vaihtaa" ei pidä paikkaansa. */
export const KESKEN = ['l-kolme-selita', 'l-pommi-purku', 'l-porukka-kysely'];

const Pieni = ({ children }: { children: ReactNode }) => <div className="text-lg font-normal text-white/85">{children}</div>;
const Vihje = ({ children }: { children: ReactNode }) => <p className="text-center text-white/80 matala:text-sm">{children}</p>;

/** Salainen kortti pysyy piilossa, kunnes sitä painaa: vieressä istuva ei näe vahingossa. */
function Piilokortti({ children, nimi, tiivis = false }: { children: ReactNode; nimi: string; tiivis?: boolean }) {
  const [auki, setAuki] = useState(false);
  return (
    <button type="button" aria-expanded={auki} onClick={() => setAuki(!auki)} className={`kortti flex w-full flex-col items-center justify-center gap-2 p-4 text-center matala:p-2.5 ${tiivis ? 'min-h-20' : 'min-h-60 matala:min-h-44'}`}>
      {auki ? children : <><Ikoni n="padlock" className={tiivis ? 'h-8 w-8' : 'h-16 w-16'} /><span className="text-xl font-extrabold">Näytä {nimi}</span></>}
      <span className="text-sm font-semibold opacity-70">{auki ? 'Piilota painamalla' : 'Varmista, ettei kukaan muu näe'}</span>
    </button>
  );
}

function Pelaajat({ c, uids, omaKay = false, lisa }: { c: LeiriCtx; uids: string[]; omaKay?: boolean; lisa?: ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {uids.filter((u) => omaKay || u !== c.uid).map((u) => (
        <Nappi key={u} disabled={!c.canAnswer} valittu={c.sent === u} onClick={() => c.send(u)} className="!px-2">{c.players[u]?.name}{u === c.uid ? ' (sinä)' : ''}</Nappi>
      ))}
      {lisa}
    </div>
  );
}

// ---------- vakooja ----------

const KYSYMYKSIA = [
  'Mitä täällä on jalassa?', 'Miltä täällä haisee?', 'Onko täällä kylmä vai kuuma?', 'Mitä täällä syödään?', 'Kuka täällä on töissä?', 'Millaisia ääniä täältä kuuluu?',
  'Kuinka usein käyt täällä?', 'Mitä ottaisit tänne mukaan?', 'Voiko täällä juosta?', 'Tulisitko tänne lapsen kanssa?', 'Mihin aikaan täällä on eniten väkeä?', 'Maksaako tänne tulo jotain?',
];

/** Vakoojan oma kortti: koko ruudun kuva kuten muillakin, joten vakoojaa ei tunnista vilkaisemalla. */
const VAKOOJAN_KUVA: Paikka = { id: 'vakooja', nimi: 'Sinä olet vakooja!', pic: 'spy' };

/** Koko ruudun kuva: paikka näkyy kokonaisena reunasta reunaan. Napautus sulkee. */
function Kuvaruutu({ p, onClose, children }: { p?: Paikka; onClose: () => void; children?: ReactNode }) {
  return (
    <div role="dialog" aria-modal="true" aria-label={p?.nimi ?? 'Oma kortti'} onClick={onClose} className="fixed inset-0 isolate z-40 mx-auto flex max-w-md flex-col items-center gap-2 overflow-hidden bg-[#0b171f] pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      {p && <KuvaTausta p={p} />}
      {p && (
        <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.25 }} className="flex min-h-0 w-full flex-1 flex-col">
          <SovitettuKuva p={p} className="shadow-2xl" />
        </motion.div>
      )}
      {children}
    </div>
  );
}

/** Kuvina vai listana: valinta pysyy samana koko pelin ajan. */
let paikatListana = false;

/** Kaikki paikat kuvina tai listana. Napautus avaa paikan isona. */
function Paikat({ paikat, valittu, onValitse }: { paikat: Paikka[]; valittu?: unknown; onValitse: (p: Paikka) => void }) {
  const [lista, setLista] = useState(paikatListana);
  const vaihda = (x: boolean) => {
    paikatListana = x;
    setLista(x);
  };
  return (
    <div className="flex flex-col gap-3">
      <div role="tablist" aria-label="Näytä paikat" className="grid grid-cols-2 gap-1 rounded-xl bg-black/35 p-1">
        {[false, true].map((x) => (
          <button key={String(x)} type="button" role="tab" aria-selected={lista === x} onClick={() => vaihda(x)} className={`flex min-h-11 items-center justify-center gap-2 rounded-lg font-bold ${lista === x ? 'bg-paperi text-muste' : 'text-white/85'}`}>
            <Ikoni n={x ? 'abacus' : 'photo-camera'} className="h-6 w-6" />{x ? 'Listana' : 'Kuvina'}
          </button>
        ))}
      </div>
      {lista ? (
        <ul className="flex flex-col gap-1.5">
          {paikat.map((p) => (
            <li key={p.id}>
              <button type="button" aria-pressed={valittu === undefined ? undefined : valittu === p.id} onClick={() => onValitse(p)} className={`flex min-h-12 w-full items-center gap-3 rounded-xl bg-black/35 px-3 text-left text-lg leading-tight font-bold ${valittu === p.id ? 'outline-4 -outline-offset-4 outline-accent' : ''}`}>
                <Ikoni n={p.pic} className="h-8 w-8 shrink-0" />{p.nimi}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {paikat.map((p) => (
            <button key={p.id} type="button" aria-label={p.nimi} aria-pressed={valittu === undefined ? undefined : valittu === p.id} onClick={() => onValitse(p)} className={`rounded-xl ${valittu === p.id ? 'outline-4 outline-accent' : ''}`}>
              <PaikkaKuva p={p} laiska className="w-full rounded-xl" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Kenen vuoro on. Kysyjä napauttaa sitä, jolta kysyy, ja nimet näkyvät heti televisiossa. Vastannut kysyy seuraavaksi.
 * Jos joku unohtaa napauttaa, vuoron voi ottaa kuka tahansa.
 */
function Kysymysvuoro({ c }: { c: LeiriCtx }) {
  const { view: v } = c;
  const [otan, setOtan] = useState(false);
  // valmiiksi ilmoittautunut pysyy valmiina, vaikka vuoro vaihtuu
  const valmis = (v.valmiit as string[] | undefined)?.includes(c.uid) && c.sent === undefined && c.canAnswer;
  useEffect(() => { if (valmis) c.send(true); }, [valmis]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => setOtan(false), [v.kysyy, v.vastaa]);
  const nimi = (u: string) => c.players[u]?.name;
  const aloitan = v.kysyy === c.uid && !v.vastaa;
  const vastaan = v.vastaa === c.uid;
  const muut = Object.keys(c.players).filter((u) => u !== c.uid && c.players[u].team && c.players[u].connected !== false);
  const nimet = (
    <div className="grid grid-cols-2 gap-2.5">
      {muut.map((u) => <Nappi key={u} paa disabled={!c.canAnswer} onClick={() => c.send({ kysyn: u })} className="!px-2">{nimi(u)}</Nappi>)}
    </div>
  );
  if (aloitan || vastaan)
    return (
      <section data-testid="oma-vuoro" className="flex flex-col gap-3 rounded-2xl bg-[#0f1b24]/85 p-4 ring-3 ring-accent">
        <h2 className="text-center text-2xl leading-tight font-extrabold">{vastaan ? `${nimi(v.kysyy)} kysyy sinulta` : 'Sinä kysyt ensin!'}</h2>
        <p className="text-center leading-snug font-semibold text-white/85">{vastaan ? 'Vastaa ääneen. Sitten on sinun vuorosi kysyä. Keneltä kysyt?' : 'Keneltä kysyt? Napauta nimeä ja kysy ääneen.'}</p>
        {nimet}
      </section>
    );
  return (
    <section className="flex flex-col gap-3 rounded-2xl bg-black/30 p-4 text-center">
      <h2 className="text-2xl leading-tight font-extrabold">{nimi(v.kysyy)} kysyy{v.vastaa ? `, ${nimi(v.vastaa)} vastaa` : ''}</h2>
      {otan ? <><p className="font-semibold text-white/85">Keneltä kysyt?</p>{nimet}</> : <button type="button" disabled={!c.canAnswer} onClick={() => setOtan(true)} className="min-h-11 font-semibold text-white/80 underline underline-offset-4">Vuoro on minulla</button>}
    </section>
  );
}

function Vakooja({ c }: { c: LeiriCtx }) {
  const { view: v, secret } = c;
  const paikat = v.paikat as Paikka[];
  const oma = paikat.find((p) => p.id === secret?.paikka);
  const vakooja = !!secret?.vakooja;
  /** isona näkyvä kuva; 'oma' = salainen kortti */
  const [auki, setAuki] = useState<Paikka | 'oma' | null>(null);
  const [luettelo, setLuettelo] = useState(false);
  // oma kuva haetaan jo valmiiksi, jotta se näkyy heti, kun kortin avaa
  useEffect(() => {
    if (vakooja) haeKuva(VAKOOJAN_KUVA.id);
    else if (secret?.paikka) haeKuva(String(secret.paikka));
  }, [secret?.paikka, vakooja]);
  const sulje = () => setAuki(null);
  // jokaisella laitteella on eri kysymykset, ja ne pysyvät samoina koko kierroksen
  const siemen = [...c.uid].reduce((a, x) => a + x.charCodeAt(0), v.index * 5);
  // vakooja voi arvata milloin vain, muut vain katsovat paikkoja
  const arvaus = v.kind === 'l-vakooja-guess' ? c.minun : vakooja && v.kind !== 'l-vakooja-reveal';
  const kesken = v.kind !== 'l-vakooja-guess';
  const isona = auki && auki !== 'oma' && (
    <Kuvaruutu p={auki} onClose={sulje}>
      {arvaus ? (
        <div className="flex w-full flex-col gap-2 px-3" onClick={(e) => e.stopPropagation()}>
          {kesken && <p className="varjo text-center leading-tight font-bold">Arvaus keskeyttää kierroksen: oikeasta saat 200 pistettä, väärästä muut saavat 100.</p>}
          <div className="grid grid-cols-2 gap-2">
            <Nappi onClick={sulje}>Takaisin</Nappi>
            <Nappi paa disabled={!c.canAnswer} onClick={() => { c.send(kesken ? { arvaus: auki.id } : auki.id); sulje(); setLuettelo(false); }}>Arvaa tämä</Nappi>
          </div>
        </div>
      ) : <p className="varjo px-4 text-center text-lg font-extrabold">{auki.nimi} <span className="font-semibold text-white/85">Sulje napauttamalla.</span></p>}
    </Kuvaruutu>
  );
  if (v.kind === 'l-vakooja-guess') {
    if (!c.minun) return <Iso><Merkki n="spy" />{c.players[v.vakooja]?.name} arvaa paikkaa<Pieni>Älkää paljastako sitä!</Pieni></Iso>;
    return (
      <>
        <Kehote>Missä muut ovat?</Kehote>
        <Vihje>Avaa paikka napauttamalla ja arvaa sitten.</Vihje>
        <Paikat paikat={paikat} valittu={c.sent} onValitse={setAuki} />
        {isona}
      </>
    );
  }
  if (v.kind === 'l-vakooja-reveal') {
    const paikka = paikat.find((p) => p.id === v.paikka);
    const sain = (v.saivat as Record<string, number> | undefined)?.[c.uid] ?? 0;
    return (
      <>
        <Kehote>{v.vakooja === c.uid ? 'Sinä olit vakooja' : `Vakooja oli ${c.players[v.vakooja]?.name}`}. {sain ? `Sait ${sain} pistettä!` : 'Et saanut pisteitä.'}</Kehote>
        {paikka && <button type="button" aria-label={`Avaa isona: ${paikka.nimi}`} onClick={() => setAuki(paikka)}><PaikkaKuva p={paikka} className="w-full rounded-2xl shadow-2xl" /></button>}
        {isona}
      </>
    );
  }
  const luku = v.kind === 'l-vakooja-read';
  // suljettu kortti on kaikilla samanlainen, ja avattu täyttää aina koko ruudun
  const kortti = (
    <button type="button" onClick={() => setAuki('oma')} className={`kortti flex w-full items-center justify-center gap-2.5 p-3 text-center ${luku ? 'min-h-60 flex-1 flex-col matala:min-h-44' : 'min-h-16'}`}>
      <Ikoni n="padlock" className={luku ? 'h-16 w-16' : 'h-8 w-8 shrink-0'} />
      <span className={luku ? 'text-xl font-extrabold' : 'text-lg leading-tight font-extrabold'}>Näytä kortti</span>
      {luku && <span className="text-sm font-semibold opacity-70">Varmista, ettei kukaan muu näe</span>}
    </button>
  );
  const kaikki = (
    <button type="button" onClick={() => setLuettelo(true)} className="flex min-h-16 w-full items-center justify-center gap-2.5 rounded-[1.25rem] bg-black/40 p-3 text-lg leading-tight font-extrabold ring-2 ring-white/25">
      <Ikoni n="treasure-map" className="h-8 w-8 shrink-0" />Kaikki paikat
    </button>
  );
  const ruudut = (
    <>
      {luettelo && (
        <div role="dialog" aria-modal="true" aria-label="Kaikki paikat" className="fixed inset-0 z-30 mx-auto flex max-w-md flex-col bg-[#0b171f]">
          <div className="flex items-center gap-3 px-4 py-2.5">
            <h2 className="flex-1 font-display text-xl font-extrabold">Kaikki paikat ({paikat.length})</h2>
            <Nappi onClick={() => setLuettelo(false)} className="!min-h-11">Sulje</Nappi>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"><Paikat paikat={paikat} onValitse={setAuki} /></div>
        </div>
      )}
      {auki === 'oma' ? (
        <Kuvaruutu p={vakooja ? VAKOOJAN_KUVA : oma} onClose={sulje}>
          <p className="varjo px-4 text-center text-lg leading-tight font-extrabold">{vakooja ? 'Sinä olet vakooja! Kun keksit, missä muut ovat, avaa Kaikki paikat ja arvaa. Se käy milloin vain.' : 'Älä sano paikkaa ääneen.'} <span className="font-semibold text-white/85">Piilota napauttamalla.</span></p>
        </Kuvaruutu>
      ) : isona}
    </>
  );
  if (v.kind === 'l-vakooja-vote')
    return (
      <>
        <Kehote>Kuka on vakooja?</Kehote>
        <Pelaajat c={c} uids={Object.keys(c.players).filter((u) => c.players[u].team)} />
        <div className="grid grid-cols-2 gap-2.5">{kortti}{kaikki}</div>
        {ruudut}
      </>
    );
  if (v.kind === 'l-vakooja-ask')
    return (
      <>
        <Kysymysvuoro c={c} />
        <div className="grid grid-cols-2 gap-2.5">{kortti}{kaikki}</div>
        <div className="flex flex-1 flex-col justify-center gap-3 rounded-2xl bg-black/30 p-4">
          <span className="text-sm font-bold text-white/75">Kysy esimerkiksi</span>
          {[0, 4, 8].map((k) => <span key={k} className="text-xl leading-tight font-semibold">{KYSYMYKSIA[(siemen + k) % KYSYMYKSIA.length]}</span>)}
        </div>
        <Nappi paa={v.vastaa !== c.uid && !(v.kysyy === c.uid && !v.vastaa)} disabled={!c.canAnswer || c.sent === true} onClick={() => c.send(true)}>Valmis äänestämään</Nappi>
        {ruudut}
      </>
    );
  return (<><Kehote>Missä olette?</Kehote>{kortti}{kaikki}<Nappi paa disabled={!c.canAnswer || c.sent === true} onClick={() => c.send(true)}>Katsoin, valmis</Nappi>{ruudut}</>);
}

// ---------- ihmissusi ----------

function Roolikortti({ c, tiivis = false }: { c: LeiriCtx; tiivis?: boolean }) {
  const rooli = c.secret?.rooli as Rooli | undefined;
  if (!rooli) return null;
  const r = ROOLIT[rooli];
  const kaverit = (c.secret?.kaverit ?? []) as string[];
  return (
    <Piilokortti nimi="oma rooli" tiivis={tiivis}>
      <Ikoni n={r.kuva} className={tiivis ? 'h-12 w-12' : 'h-24 w-24 matala:h-16 matala:w-16'} />
      <span className="text-2xl font-extrabold">{r.nimi}</span>
      <span className="leading-snug">{r.ohje}{kaverit.length > 0 && ` ${rooli === 'kaksonen' ? 'Kaksosesi' : 'Toinen ihmissusi'}: ${luettele(kaverit.map((u) => c.players[u]?.name))}.`}</span>
    </Piilokortti>
  );
}

const YOTEHTAVA: Record<Rooli, string> = {
  susi: 'Kenet ajat saunaan?',
  tietaja: 'Kenestä haluat tietää?',
  tonttu: 'Ketä suojelet tänä yönä?',
  naapuri: 'Ketä vahdit tänä yönä?',
  kaksonen: 'Ketä epäilet?',
  narri: 'Ketä epäilet?',
  mokkilainen: 'Ketä epäilet?',
};

function Susi({ c }: { c: LeiriCtx }) {
  const { view: v, secret, uid } = c;
  const rooli = secret?.rooli as Rooli | undefined;
  const elossa = v.elossa as string[];
  const saunassa = (v.poissa as string[]).includes(uid);
  const kaverit = (secret?.kaverit ?? []) as string[];
  if (!rooli) return <Iso><Merkki n="wood-cabin" />Seuratkaa peliä televisiosta</Iso>;
  switch (v.kind) {
    case 'l-susi-roolit':
      return (<><Kehote>Oma rooli</Kehote><Roolikortti c={c} /><Nappi paa disabled={!c.canAnswer || c.sent === true} onClick={() => c.send(true)}>Katsoin, valmis</Nappi></>);
    case 'l-susi-yo':
      if (!c.minun) return <Iso><Merkki n="heat-haze" />Olet saunassa<Pieni>Muut valitsevat hiljaa.</Pieni></Iso>;
      return (
        <>
          <Kehote>{YOTEHTAVA[rooli]}</Kehote>
          <Vihje>{['mokkilainen', 'kaksonen', 'narri'].includes(rooli) ? 'Valinta jää omaan tietoosi. Kaikki painavat jotain, jotta roolit pysyvät salassa.' : rooli === 'susi' && v.yo === 1 ? 'Ensimmäisenä yönä kukaan ei vielä katoa. Valitse silti joku.' : 'Valitse hiljaa ja pidä ruutu piilossa.'}</Vihje>
          <Pelaajat c={c} uids={elossa.filter((u) => rooli !== 'susi' || !kaverit.includes(u))} omaKay={rooli === 'tonttu'} />
        </>
      );
    case 'l-susi-paiva':
      return (
        <>
          <Kehote>{saunassa ? 'Olet saunassa: veikkaa, kuka on ihmissusi' : 'Kuka lähtee saunaan?'}</Kehote>
          <Vihje>{saunassa ? 'Veikkaus ei ratkaise äänestystä, mutta osuma tuo sinulle pisteitä. Älä puhu muille!' : 'Jutelkaa ensin. Äänen voi vaihtaa, kunnes kaikki ovat äänestäneet.'}</Vihje>
          <Pelaajat c={c} uids={elossa} lisa={<Nappi disabled={!c.canAnswer} valittu={c.sent === 'ohi'} onClick={() => c.send('ohi')}>En tiedä</Nappi>} />
          <Roolikortti c={c} tiivis />
        </>
      );
    case 'l-susi-aamu': {
      const naky = secret?.naky as { uid: string; susi: boolean } | undefined;
      const vahti = secret?.vahti as { uid: string; liikkui: boolean } | undefined;
      // kaikilla on samanlainen kortti: tietäjää ei tunnista ruudusta
      return (
        <>
          <Kehote>Huomenta! Yön viesti sinulle</Kehote>
          <Piilokortti nimi="viesti">
            {naky ? <><Ikoni n={naky.susi ? 'werewolf' : 'wood-cabin'} className="h-20 w-20" /><span className="text-2xl font-extrabold">{c.players[naky.uid]?.name} {naky.susi ? 'on ihmissusi!' : 'ei ole ihmissusi'}</span><span>Mieti, miten kerrot tästä paljastumatta.</span></>
              : vahti ? <><Ikoni n={vahti.liikkui ? 'running-shoe' : 'night-sleep'} className="h-20 w-20" /><span className="text-2xl font-extrabold">{c.players[vahti.uid]?.name} {vahti.liikkui ? 'liikkui yöllä!' : 'nukkui koko yön'}</span><span>{vahti.liikkui ? 'Liikkeellä ovat ihmissusi, tietäjä ja saunatonttu.' : 'Hän ei siis ole ihmissusi, tietäjä eikä saunatonttu.'}</span></>
              : <><Ikoni n={ROOLIT[rooli].kuva} className="h-20 w-20" /><span className="text-2xl font-extrabold">{ROOLIT[rooli].nimi}</span><span>Yöllä ei tullut uutta tietoa.</span></>}
          </Piilokortti>
        </>
      );
    }
    case 'l-susi-tuomio':
      return <Iso><Merkki n={v.tuomittu ? 'heat-haze' : 'wood-cabin'} />{v.tuomittu === uid ? 'Sinä lähdet saunaan' : v.tuomittu ? `${c.players[v.tuomittu]?.name} lähtee saunaan` : 'Kukaan ei lähde saunaan'}</Iso>;
    default:
      return <Iso><Merkki n="tv" />Katsokaa televisiota</Iso>;
  }
}

// ---------- peitesanat ----------

type Kortti = { text: string; pic: string; auki: boolean; vari: string | null };

function Peite({ c }: { c: LeiriCtx }) {
  const { view: v, secret } = c;
  const [teksti, setTeksti] = useState('');
  const [n, setN] = useState(2);
  const lauta = v.lauta as Kortti[];
  const omaPuoli = (['a', 'b'] as const).find((p) => v.puolet[p].teams.includes(c.me.team ?? ''));
  const vuorossa = omaPuoli === v.vuoro;
  const vari = (x: string | null | undefined) => (x === 'a' || x === 'b' ? v.puolet[x].color : x ? KORTIN_VARIT[x] : undefined);
  const ruudukko = (varit: (string | null)[] | null, valitse: boolean) => (
    <div className="grid grid-cols-4 gap-1.5">
      {lauta.map((k, i) => {
        const x = k.auki ? k.vari : varit?.[i];
        const valittu = c.sent === String(i);
        return (
          <button key={i} type="button" disabled={!valitse || !c.canAnswer || k.auki} aria-pressed={valittu} onClick={() => c.send(String(i))} className={`flex min-h-[4.6rem] flex-col items-center justify-center gap-0.5 rounded-lg px-0.5 py-1 text-center leading-tight font-extrabold ${k.text.length > 10 ? 'text-[0.58rem] tracking-tight' : 'text-[0.72rem]'} ${varit ? '!min-h-[3.6rem]' : ''} matala:min-h-[3.7rem] ${x === 'musta' ? 'text-white outline-2 outline-white/70' : 'text-muste'} ${k.auki ? 'opacity-30' : ''} ${valittu ? 'outline-4 outline-accent' : ''}`} style={{ background: vari(x) ?? '#fff6e6' }} lang="fi">
            <Ikoni n={k.pic} className="h-8 w-8 matala:h-6 matala:w-6" /><span className="max-w-full">{k.text}</span>
          </button>
        );
      })}
    </div>
  );
  if (v.kind === 'l-peite-vihje') {
    if (!c.minun) return <Iso><Merkki n="think" />{c.players[v.antaja]?.name} keksii vihjettä<Pieni>{vuorossa ? 'Te arvaatte kohta. Katsokaa sanoja televisiosta.' : 'Toinen puoli on vuorossa.'}</Pieni></Iso>;
    const varit = (secret?.varit ?? null) as (string | null)[] | null;
    return (
      <>
        <Kehote>Yhdistä omia sanojasi yhdellä vihjeellä</Kehote>
        {varit && ruudukko(varit, false)}
        <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-semibold">
          {([[v.vuoro, 'oma'], [v.vuoro === 'a' ? 'b' : 'a', 'toisten'], ['ei', 'sivullinen'], ['musta', 'häviö']] as const).map(([x, nimi]) => <span key={nimi} className="flex items-center gap-1"><span className="h-4 w-4 rounded border border-white/60" style={{ background: vari(x) }} />{nimi}</span>)}
        </p>
        <div className="flex items-center gap-2">
          <span className="font-bold">Montako sanaa?</span>
          <Nappi disabled={n <= 1} onClick={() => setN(n - 1)} aria-label="Vähemmän" className="!min-h-11 w-11 !px-0">−</Nappi>
          <output className="w-8 text-center text-2xl font-black">{n}</output>
          <Nappi disabled={n >= 9} onClick={() => setN(n + 1)} aria-label="Enemmän" className="!min-h-11 w-11 !px-0">+</Nappi>
        </div>
        <input value={teksti} onChange={(e) => setTeksti(e.target.value.slice(0, 30))} placeholder="Vihje, yksi sana" aria-label="Vihje" autoComplete="off" disabled={!c.canAnswer} className="h-14 rounded-xl bg-paperi px-4 text-xl font-bold text-muste shadow-xl" />
        <div className="grid grid-cols-2 gap-2">
          <Nappi disabled={!c.canAnswer} onClick={() => c.send({ s: '', n })}>Sanon ääneen</Nappi>
          <Nappi paa disabled={!c.canAnswer || !teksti.trim()} onClick={() => c.send({ s: teksti.trim(), n })}>Lähetä</Nappi>
        </div>
      </>
    );
  }
  if (!c.minun) {
    if (v.antaja === c.uid) return <Iso><Merkki n="public-speaker" />{v.vihje.s ? `Vihjeesi: ${v.vihje.s}, ${v.vihje.n}` : `Sano vihjeesi ja luku ${v.vihje.n} ääneen!`}<Pieni>Älä auta enempää, älä edes ilmeillä.</Pieni></Iso>;
    return <Iso><Merkki n="hourglass" />Toinen puoli arvaa</Iso>;
  }
  return (
    <>
      <Kehote>{v.vihje.s || 'Vihje sanotaan ääneen'}: {v.vihje.n}</Kehote>
      <Vihje>{v.yksin ? 'Näytä, mihin muut osoittavat televisiosta. Älä neuvo itse.' : 'Sopikaa yhdessä. Eniten ääniä saanut kortti avataan.'}</Vihje>
      {ruudukko(null, true)}
      <Nappi disabled={!c.canAnswer} valittu={c.sent === 'ohi'} onClick={() => c.send('ohi')}>Lopeta vuoro</Nappi>
    </>
  );
}

// ---------- sanapelit ----------

const Sanakortti = ({ text, pic }: { text: string; pic: string }) => (
  <div className="kortti flex items-center justify-center gap-4 p-4 matala:p-2.5"><Ikoni n={pic} className="h-16 w-16 matala:h-11 matala:w-11" /><span className="text-2xl font-extrabold">{text}</span></div>
);

function Samavihje({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const { view: v, secret } = c;
  const arvaaja = v.arvaaja === c.uid;
  if (v.kind === 'l-samavihje-clue') {
    if (!c.minun || !secret) return <Iso><Merkki n="think" />{arvaaja ? 'Sinä arvaat!' : 'Odottakaa vihjeitä'}<Pieni>{arvaaja ? 'Muut kirjoittavat sinulle vihjeitä.' : ''}</Pieni></Iso>;
    return (
      <>
        <Kehote>Kirjoita vihje: {c.players[v.arvaaja]?.name} arvaa</Kehote>
        <Sanakortti text={secret.text} pic={secret.pic} />
        {lapsi && <Kuuntele text={`Sana on ${secret.text}. Keksikää siitä vihje.`} />}
        <Tekstikentta c={c} max={30} vihje="Yhden sanan vihje" muotoile />
        <Vihje>Jos joku muu kirjoittaa saman, kumpikin poistuu.</Vihje>
      </>
    );
  }
  if (v.kind === 'l-samavihje-guess') {
    if (!c.minun) return <Iso><Merkki n="domino-mask" />{c.players[v.arvaaja]?.name} arvaa<Pieni>Älkää auttako!</Pieni></Iso>;
    return (
      <>
        <Kehote>Mikä sana?</Kehote>
        <div className="flex flex-wrap justify-center gap-2">{(v.vihjeet as string[]).map((x, i) => <span key={i} className="kortti px-4 py-2 text-lg font-extrabold">{x}</span>)}</div>
        {lapsi && v.vihjeet.length > 0 && <Kuuntele text={(v.vihjeet as string[]).join('. ')} />}
        <Tekstikentta c={c} max={30} vihje="Arvaus" muotoile />
        <div className="grid grid-cols-2 gap-2">
          <Nappi disabled={!c.canAnswer} valittu={c.sent === true} onClick={() => c.send(true)}>Sanoin ääneen</Nappi>
          <Nappi disabled={!c.canAnswer} valittu={c.sent === false} onClick={() => c.send(false)}>En tiedä</Nappi>
        </div>
      </>
    );
  }
  if (!c.minun || !secret) return <Iso><Merkki n="hourglass" />{c.players[v.tuomari]?.name} tarkistaa vastauksen</Iso>;
  return (
    <>
      <Kehote>Oliko vastaus oikein?</Kehote>
      <Sanakortti text={secret.text} pic={secret.pic} />
      <p className="text-center text-xl font-bold">{v.arvaus ? `Arvaus: ${v.arvaus}` : `${c.players[v.arvaaja]?.name} sanoi vastauksen ääneen.`}</p>
      <div className="grid grid-cols-2 gap-3">
        <Nappi paa disabled={!c.canAnswer} valittu={c.sent === 1} onClick={() => c.send(1)}>Oikein</Nappi>
        <Nappi disabled={!c.canAnswer} valittu={c.sent === 0} onClick={() => c.send(0)}>Väärin</Nappi>
      </div>
    </>
  );
}

function Aalto({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const { view: v } = c;
  const r = (v.parit as { uids: string[]; sanat: Record<string, string>[]; osuma: number | null; sana: string }[]).find((x) => x.uids.includes(c.uid));
  if (!r)
    return v.tauolla === c.uid
      ? <Iso><Merkki n="tv" />Sinulla on nyt tauko<Pieni>Pelaajia on pariton määrä, joten yksi vuorollaan jää ilman paria. {v.index + 1 < v.total ? 'Seuraavalla kierroksella pääset taas mukaan.' : 'Seuraa televisiosta, löytävätkö muut saman sanan.'}</Pieni></Iso>
      : <Iso><Merkki n="tv" />Katsokaa televisiota</Iso>;
  if (r.osuma) return <Iso><Merkki n="shaking-hands" />Sama sana: {r.sana}!<Pieni>Odottakaa muita pareja.</Pieni></Iso>;
  const kumppani = c.players[r.uids.find((u) => u !== c.uid) ?? '']?.name;
  const viime = r.sanat[r.sanat.length - 1];
  const sanat = viime ? [...new Set(r.uids.map((u) => viime[u]).filter(Boolean))] : [];
  return (
    <>
      <Kehote>{viime ? 'Mikä sana on näiden välissä?' : 'Kirjoita mikä tahansa sana'}</Kehote>
      <Vihje>Parisi: <b>{kumppani}</b>. Älkää puhuko!</Vihje>
      {sanat.length > 0 && <div className="flex flex-wrap justify-center gap-2">{sanat.map((x) => <span key={x} className="kortti px-5 py-3 text-2xl font-extrabold matala:py-2">{x}</span>)}</div>}
      {lapsi && <Kuuntele text={sanat.length ? `${sanat.join(' ja ')}. Mikä sana on näiden välissä?` : 'Kirjoittakaa mikä tahansa sana.'} />}
      <Tekstikentta c={c} max={30} vihje="Yksi sana" muotoile />
      {r.sanat.length > 1 && <Vihje>Jo käytetty: {[...new Set(r.sanat.slice(0, -1).flatMap((x) => Object.values(x)))].join(', ')}</Vihje>}
    </>
  );
}

// ---------- kolme kierrosta ----------

const kirjain = (i: number) => String.fromCharCode(97 + i);

/** Selittäjän pakka. Jokainen arvattu kortti lähtee heti matkaan: jos aika loppuu, arvatut ovat jo tallessa. */
function Selitys({ c, sanat, lapsi }: { c: LeiriCtx; sanat: { text: string; pic: string }[]; lapsi: boolean }) {
  const [arvatut, setArvatut] = useState<number[]>(() => (typeof c.sent === 'string' ? [...c.sent.slice(1).split('-')[0]].map((x) => x.charCodeAt(0) - 97) : []));
  /** kortit, jotka ovat käyneet näkyvissä: arvaamatta jääneistä löytyy illan vaikein sana */
  const [ohi, setOhi] = useState<number[]>([]);
  const [jono, setJono] = useState<number[]>(() => sanat.map((_, i) => i).filter((i) => !arvatut.includes(i)));
  const osa = KOLME_OSAT[c.view.osa];
  const laheta = (a: number[], seuraava: number | undefined, ohitetut = ohi) => {
    const nahdyt = [...new Set([...ohitetut, ...(seuraava === undefined ? [] : [seuraava])])].filter((i) => !a.includes(i));
    c.send(`${a.length >= sanat.length ? 1 : 0}${a.map(kirjain).join('')}${nahdyt.length ? `-${nahdyt.map(kirjain).join('')}` : ''}`);
  };
  const nyt = jono[0];
  if (nyt === undefined) return <Iso><Merkki n="party-popper" />Pakka on tyhjä!</Iso>;
  const x = sanat[nyt];
  return (
    <>
      <p className="rounded-xl bg-black/30 p-2.5 text-center font-bold">{osa.saanto}</p>
      <div className="kortti flex flex-1 flex-col items-center justify-center gap-3 p-4 matala:p-2.5">
        <Ikoni n={x.pic} className="h-32 w-32 matala:h-20 matala:w-20" /><span className="text-center text-3xl font-extrabold matala:text-2xl">{x.text}</span>
      </div>
      {lapsi && <Kuuntele text={x.text} />}
      <Nappi paa disabled={!c.canAnswer} onClick={() => { const a = [...arvatut, nyt]; setArvatut(a); setJono(jono.slice(1)); laheta(a, jono[1]); }} className="min-h-20 !text-2xl matala:min-h-16">Arvattu!</Nappi>
      <div className="grid grid-cols-2 gap-2">
        <Nappi disabled={!c.canAnswer || jono.length < 2} onClick={() => { const o = [...new Set([...ohi, nyt])]; setOhi(o); setJono([...jono.slice(1), nyt]); laheta(arvatut, jono[1], o); }}>Ohita</Nappi>
        <Nappi disabled={!c.canAnswer || !arvatut.length} onClick={() => { const a = arvatut.slice(0, -1); setJono([arvatut[arvatut.length - 1], ...jono]); setArvatut(a); laheta(a, arvatut[arvatut.length - 1]); }}>Kumoa</Nappi>
      </div>
      <Vihje>Arvattu {arvatut.length}, jäljellä {jono.length}</Vihje>
    </>
  );
}

function Kolme({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const { view: v, secret } = c;
  const osa = KOLME_OSAT[v.osa];
  if (v.uid !== c.uid) {
    return <Iso><Merkki n="public-speaker" />{v.kind === 'l-kolme-vuoro' ? `${c.players[v.uid]?.name} selittää kohta` : 'Arvatkaa ääneen!'}</Iso>;
  }
  if (v.kind === 'l-kolme-vuoro')
    return (
      <>
        <Iso><Merkki n={osa.kuva} />Sinä selität!<Pieni>{osa.saanto} Aikaa on {lapsi ? 90 : 60} sekuntia.</Pieni></Iso>
        {lapsi && <Kuuntele text={`Sinä selität. ${osa.saanto}`} />}
        <Nappi paa disabled={!c.canAnswer || c.sent === true} onClick={() => c.send(true)} className="min-h-18 !text-2xl">Aloita</Nappi>
      </>
    );
  return secret ? <Selitys c={c} sanat={secret.sanat} lapsi={lapsi} /> : null;
}

// ---------- salainen sääntö ----------

/**
 * Kolme erilaista kysymystä kerrallaan: kyllä tai ei, mielipide ja tosiasia. Eri lajin säännöt paljastuvat erilaisista
 * kysymyksistä, joten arvaajan kannattaa vaihdella niitä.
 */
const KYSY = {
  kylla: ['Pidätkö kahvista?', 'Osaatko uida?', 'Oletko nyt väsynyt?', 'Asutko täällä?', 'Pelkäätkö hämähäkkejä?', 'Käytkö usein saunassa?', 'Onko sinulla nälkä?', 'Lähtisitkö tänään lenkille?'],
  mieli: ['Mikä on paras ruoka?', 'Kumpi on parempi, kesä vai talvi?', 'Mikä on sinusta tylsintä?', 'Kuka täällä on hauskin?', 'Millainen on hyvä loma?', 'Mitä toivot lahjaksi?', 'Mikä eläin on hienoin?', 'Mitä tekisit miljoonalla eurolla?'],
  tieto: ['Mitä söit aamulla?', 'Kuinka vanha olet?', 'Mitä teit eilen illalla?', 'Millä tulit tänne?', 'Missä asut?', 'Mihin aikaan heräsit?', 'Mitä teet huomenna?', 'Kuka vieressäsi istuu?'],
};

function Saanto({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const { view: v, secret } = c;
  /** montako kertaa arvaaja on pyytänyt uudet kysymykset */
  const [vaihto, setVaihto] = useState(0);
  /** valittu sääntö: vielä kysytään, kenen vastaus paljasti sen */
  const [valinta, setValinta] = useState<number | null>(null);
  const arvaaja = c.players[v.arvaaja]?.name;
  if (v.arvaaja === c.uid) {
    if (v.kind === 'l-saanto-read') return <Iso><Merkki n="think" />Sinä arvaat!<Pieni>Muut lukevat nyt salaisen sääntönsä. Älä katso heidän puhelimiaan.</Pieni></Iso>;
    if (v.kind === 'l-saanto-ask') {
      const siemen = [...c.uid].reduce((a, x) => a + x.charCodeAt(0), v.index * 3);
      const kysymykset = Object.values(KYSY).map((k, i) => k[(siemen + i * 3 + vaihto) % k.length]);
      return (
        <>
          <Kehote>{v.vaarin ? 'Ei ollut se! Kysy lisää.' : 'Kysy muilta mitä vain ja vertaa vastauksia'}</Kehote>
          <div className="flex flex-1 flex-col justify-center gap-3 rounded-2xl bg-black/30 p-4 matala:gap-2 matala:p-3">
            <span className="text-sm font-bold text-white/75">Kysy esimerkiksi</span>
            {kysymykset.map((k) => <span key={k} className="text-xl leading-tight font-semibold matala:text-lg">{k}</span>)}
            <button type="button" onClick={() => setVaihto(vaihto + 1)} className="min-h-11 self-start rounded-full bg-white/14 px-5 font-bold">Uudet kysymykset</button>
          </div>
          {lapsi && <Kuuntele text={`Kysy muilta esimerkiksi näin. ${kysymykset.join(' ')}`} />}
          <Vihje>Kaikki noudattavat samaa sääntöä. Kenen suulla he puhuvat? Puhuvatko he totta? Vastaavatko he siihen, mitä kysyit?</Vihje>
          <Vihje><b>Kysy sama asia kahdelta:</b> silloin sääntö paljastuu nopeimmin.</Vihje>
          <Nappi paa disabled={!c.canAnswer || c.sent === true} onClick={() => c.send(true)}>Haluan arvata</Nappi>
        </>
      );
    }
    if (v.kind === 'l-saanto-arvaus')
      return (
        <>
          <Iso><Merkki n="talk" />Sano arvauksesi ääneen!<Pieni>Muut merkitsevät puhelimestaan, osuiko se. {v.arvauksia - v.vaarin === 1 ? 'Tämä on viimeinen arvaus.' : `Arvauksia on ${v.arvauksia - v.vaarin}.`}</Pieni></Iso>
          {lapsi && <Kuuntele text="Sano arvauksesi ääneen!" />}
          <div className="grid grid-cols-2 gap-2.5">
            <Nappi disabled={!c.canAnswer} onClick={() => c.send('lisaa')} className="!px-2">Kysyn vielä</Nappi>
            <Nappi disabled={!c.canAnswer} onClick={() => c.send('vaihtoehdot')} className="!px-2">En keksi, anna vaihtoehdot</Nappi>
          </div>
        </>
      );
    const o = v.options as { text: string; pic: string }[];
    if (valinta !== null) {
      const laheta = (uid?: string) => c.send(uid ? { n: valinta, uid } : valinta);
      const valittu = (c.sent as { uid?: string } | null | undefined)?.uid;
      return (
        <>
          <div className="kortti flex items-center gap-3 p-3 text-lg leading-tight font-extrabold"><Ikoni n={o[valinta].pic} className="h-11 w-11 shrink-0" />{o[valinta].text}</div>
          <Kehote>Kenen vastaus paljasti säännön?</Kehote>
          <Pelaajat c={{ ...c, sent: valittu, send: (u) => laheta(u as string) }} uids={Object.keys(c.players).filter((u) => c.players[u].connected !== false)} lisa={<Nappi disabled={!c.canAnswer} valittu={c.sent === valinta} onClick={() => laheta()} className="!px-2">En osaa sanoa</Nappi>} />
          <Nappi onClick={() => setValinta(null)} className="mt-auto">Vaihda sääntöä</Nappi>
        </>
      );
    }
    return (
      <>
        <Kehote>Mikä on salainen sääntö?</Kehote>
        {lapsi && <Kuuntele text={`Mikä on salainen sääntö? ${o.map((x) => x.text).join('. ')}.`} />}
        {lapsi ? <Kuvanapit c={{ ...c, send: (n) => setValinta(n as number) }} options={o.map((x) => x.text)} pics={o.map((x) => x.pic)} /> : (
          // kahdeksan vaihtoehtoa mahtuu ruudulle ilman vieritystä
          <div className="flex flex-col gap-2 matala:gap-1.5">
            {o.map((x, i) => <Nappi key={i} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => setValinta(i)} className="!min-h-13 !justify-start !py-1 text-left !text-base matala:!min-h-11"><Ikoni n={x.pic} className="h-9 w-9 shrink-0 matala:h-7 matala:w-7" /><span className="leading-tight">{x.text}</span></Nappi>)}
          </div>
        )}
      </>
    );
  }
  if (!secret) return <Iso><Merkki n="tv" />Katsokaa televisiota</Iso>;
  const luku = v.kind === 'l-saanto-read';
  if (v.kind === 'l-saanto-arvaus')
    return (
      <>
        <Kehote>Kuunnelkaa, mitä {arvaaja} arvaa</Kehote>
        <div className="kortti flex flex-col items-center gap-2 p-4 text-center">
          <span className="text-sm font-semibold opacity-70">Oikea sääntö on</span>
          <span className="text-xl leading-tight font-extrabold text-balance">{secret.text}</span>
        </div>
        <Vihje>Oikein, jos ajatus on sama. Sanojen ei tarvitse olla.</Vihje>
        <div className="mt-auto grid grid-cols-2 gap-2.5">
          <Nappi disabled={!c.canAnswer} valittu={c.sent === 'vaarin'} onClick={() => c.send('vaarin')} className="min-h-24 flex-col"><Icon.close />Väärin</Nappi>
          <Nappi paa disabled={!c.canAnswer} valittu={c.sent === 'oikein'} onClick={() => c.send('oikein')} className="min-h-24 flex-col"><Icon.check />Oikein</Nappi>
        </div>
      </>
    );
  return (
    <>
      <Kehote>{luku ? `Salainen sääntö: ${arvaaja} yrittää arvata sen` : v.kind === 'l-saanto-ask' ? `Vastaa säännön mukaan, kun ${arvaaja} kysyy` : `${arvaaja} arvaa. Älkää auttako!`}</Kehote>
      <Piilokortti nimi="sääntö">
        <Ikoni n={secret.pic} className="h-24 w-24 matala:h-16 matala:w-16" />
        <span className="text-2xl leading-tight font-extrabold text-balance">{secret.text}</span>
        <span className="text-lg leading-snug font-semibold text-balance">{secret.esim}</span>
      </Piilokortti>
      <Vihje>{luku ? 'Kaikilla muilla vastaajilla on sama sääntö. Älkää sanoko sitä ääneen.' : 'Vastaa tavallisella äänellä ja kokonaisella lauseella, niin kuin vastaus olisi ihan normaali. Noudata sääntöä joka kerta.'}</Vihje>
      {luku && lapsi && <Vihje>Jos et osaa vielä lukea, pyydä jotakuta kuiskaamaan. {arvaaja} ei saa kuulla!</Vihje>}
      {luku && <Nappi paa disabled={!c.canAnswer || c.sent === true} onClick={() => c.send(true)}>Luin, valmis</Nappi>}
    </>
  );
}

// ---------- valheet ja rikkinäinen puhelin ----------

function Valhe({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const { view: v, secret } = c;
  const kysymys = v.prompt as string;
  if (v.kind === 'l-valhe-write')
    return (
      <>
        <Kehote>{kysymys}</Kehote>
        {lapsi && <Kuuntele text={kysymys} />}
        <Tekstikentta c={c} max={45} vihje="Uskottava väärä vastaus" muotoile />
        {lapsi && <Vihje>Voitte sanella vastauksen näppäimistön mikrofonilla.</Vihje>}
      </>
    );
  const o = v.options as { id: string; text: string }[];
  return (
    <>
      <Kehote>{kysymys}</Kehote>
      {lapsi && <Kuuntele text={`${kysymys} ${o.map((x) => x.text).join('. ')}`} />}
      <div className="grid gap-2.5 matala:gap-2">
        {o.map((x) => {
          const oma = (secret?.omat as string[] | undefined)?.includes(x.id);
          return <Nappi key={x.id} disabled={!c.canAnswer || oma} valittu={c.sent === x.id} onClick={() => c.send(x.id)}>{x.text}{oma && <span className="text-sm font-normal">(oma)</span>}</Nappi>;
        })}
      </div>
    </>
  );
}

function Puhelin({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const { view: v, secret } = c;
  if (v.kind === 'l-puhelin-avaus') return <Iso><Merkki n="tv" />Katsokaa televisiota<Pieni>Ketju aukeaa kohta kerrallaan.</Pieni></Iso>;
  if (v.kind === 'l-puhelin-esitys') {
    if (!c.minun) return <Iso><Merkki n="tv" />Katsokaa televisiota</Iso>;
    const k = v.ketju as { laji: string; arvo: string }[];
    return (
      <>
        <Kehote>Mikä kohta oli hauskin?</Kehote>
        <div className="grid grid-cols-2 gap-2.5">
          {k.map((x, i) => {
            if (!i) return null;
            const oma = (secret?.omat as string[] | undefined)?.includes(String(i));
            return (
              <Nappi key={i} disabled={!c.canAnswer || oma} valittu={c.sent === String(i)} onClick={() => c.send(String(i))} className="min-h-36 flex-col !gap-1 !px-2 !py-2 matala:min-h-28">
                <span className="self-start text-sm">{i + 1}.</span>
                {x.laji === 'kuva' ? <Piirros kuva={x.arvo} className="h-28 matala:h-20" /> : <span className="my-auto !text-base break-words">{x.arvo}</span>}
                {oma && <span className="text-xs font-normal">oma</span>}
              </Nappi>
            );
          })}
        </div>
      </>
    );
  }
  if (!c.minun || !secret) return <Iso><Merkki n="hourglass" />Odottakaa hetki</Iso>;
  if (v.kind === 'l-puhelin-lause')
    return (<><Kehote>Keksi hassu lause, jonka joku piirtää</Kehote><Tekstikentta c={c} max={60} vihje="Lause" muotoile /></>);
  if (v.kind === 'l-puhelin-piirra')
    return (
      <>
        <div className="flex items-center justify-center gap-2 rounded-xl bg-accent p-3 text-center text-muste matala:p-2">
          <div><div className="text-sm font-semibold matala:text-xs">Piirrä tämä</div><div className="text-xl leading-tight font-black matala:text-lg">{secret.lause}</div></div>
        </div>
        {lapsi && <Kuuntele text={secret.lause} />}
        <Piirtoalusta onSend={c.send} disabled={!c.canAnswer} sent={c.sent != null} />
      </>
    );
  return (
    <>
      {secret.kuva ? <Piirros kuva={secret.kuva} className="mx-auto h-60 shrink-0 matala:h-[clamp(8rem,30dvh,14rem)]" /> : <Vihje>Edellinen piirros jäi puuttumaan. Keksi itse lause!</Vihje>}
      <Kehote>{secret.kuva ? 'Mitä kuvassa tapahtuu?' : 'Mitä kuvassa voisi tapahtua?'}</Kehote>
      <Tekstikentta c={c} max={60} vihje="Yksi lause" muotoile />
      {lapsi && <Vihje>Voitte sanella lauseen näppäimistön mikrofonilla.</Vihje>}
    </>
  );
}

/** Yhteispelin kohdan tulos sanoina. */
const yhteinen = (v: LeiriCtx['view']): string =>
  v.kind === 'l-pommi-reveal' ? (v.purettu ? 'Pommi purettu!' : 'Pam!') : v.kind === 'l-samavihje-reveal' ? (v.oikein ? 'Oikein!' : `Sana oli ${v.text}`) : v.kind === 'l-saanto-reveal' ? `${v.oikein ? 'Oikein!' : 'Ei osunut.'} Sääntö oli: ${v.text}` : 'Kaikki kolme kierrosta pelattu!';

/** Joulukuun 2026 uusien pelien puhelinnäkymät. */
export function UusiVaihe(c: LeiriCtx) {
  const lapsi = onLapsi(c.me, c.teams);
  const laji = String(c.view.kind).split('-')[1];
  if (laji !== 'vakooja' && c.view.saivat) {
    if (laji === 'aalto' && c.view.tauolla === c.uid) return <Iso><Merkki n="tv" />Sinulla oli tauko</Iso>;
    const sain = (c.view.saivat as Record<string, number>)[c.uid] ?? 0;
    return <Iso><div className={`font-display text-7xl font-black tabular-nums ${sain ? 'text-good' : 'text-white/50'}`}>+<Nousu n={sain} /></div>{sain ? 'Hienoa!' : 'Tällä kertaa ei pisteitä'}</Iso>;
  }
  if (['pommi', 'samavihje', 'kolme', 'saanto'].includes(laji) && String(c.view.kind).endsWith('-reveal')) return <Iso><Merkki n={c.view.purettu === false || c.view.oikein === false ? 'shaking-hands' : 'party-popper'} />{yhteinen(c.view)}</Iso>;
  switch (laji) {
    case 'valhe': return <Valhe c={c} lapsi={lapsi} />;
    case 'puhelin': return <Puhelin c={c} lapsi={lapsi} />;
    case 'porukka': return <PorukkaPuhelin c={c} lapsi={lapsi} />;
    case 'vakooja': return <Vakooja c={c} />;
    case 'susi': return <Susi c={c} />;
    case 'pommi': return <Pommi c={c} lapsi={lapsi} />;
    case 'peite': return <Peite c={c} />;
    case 'samavihje': return <Samavihje c={c} lapsi={lapsi} />;
    case 'aalto': return <Aalto c={c} lapsi={lapsi} />;
    case 'kolme': return <Kolme c={c} lapsi={lapsi} />;
    case 'saanto': return <Saanto c={c} lapsi={lapsi} />;
    default: return <Iso><Merkki n="tv" />Katsokaa televisiota</Iso>;
  }
}
