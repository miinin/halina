import { useEffect, useState, type ReactNode } from 'react';
import { KAAPIT, KAAPPEJA, kellarinKesto, KELLARIRAHAT, KELLARITEKSTI, KIELTAYTYY, luettele, MUKEJA, NOPPA_RAJA, VALEJA, type Kellarikoe, type Kellarilaji, type Kohtalo, type Kuva } from '@halina/engine';
import { Kasvot } from '../components/ui.tsx';
import { Noppapeli, Saannot, Sana, useKaato, Viesti } from './kokeetPlayer.tsx';
import { omaVastaus } from './omavastaus.tsx';
import { t } from '../i18n/fi.ts';
import { Ikoni, Nappi } from './osat.tsx';
import { Iso, Kehote, Tayttokuva, Tekstikentta, useAjanLoppu, type LeiriCtx } from './puhelinosat.tsx';
import { OMA_RATKAISU, PuhelinRatkaisu, PuhelinTehtava } from './veritehtavat.tsx';
import { euroa, KADEN_SUHDE, Kasi, KIRJAIMET, Leima, Luunoppa, SORMEN, SORMET, sormenMerkki, Sormikirjaimet, valinPaikka, vastausSanoina, Veri, Veripussi } from './verivisa.tsx';

/** Kuoppajaisvisa puhelimessa: jokainen pelaa itse, joten puhelin puhuttelee yhtä. */

/** Näissä kokeissa vastausta ei voi enää vaihtaa. */
export const VERI_KERRASTA = ['luukut', 'verta', 'nopat'];

const Pieni = ({ children }: { children: ReactNode }) => <p className="text-center text-base leading-snug text-white/80 matala:text-sm">{children}</p>;
const minaOf = (c: LeiriCtx) => ((c.view.vaki ?? []) as { uid: string; raha: number; kuollut: boolean; sormet: number[] }[]).find((x) => x.uid === c.uid);
const nimi = (c: LeiriCtx, u: string) => c.players[u]?.name ?? '';
const Kuvaruutu = ({ kuva, children }: { kuva: string; children: ReactNode }) => <Iso><Veri n={kuva} className="h-60 w-auto matala:h-44" />{children}</Iso>;
const Huomautus = ({ children }: { children: ReactNode }) => <div className="text-lg leading-snug font-normal text-white/85 matala:text-base">{children}</div>;

// ---------- kysymys ----------

function Kysymys({ c }: { c: LeiriCtx }) {
  const mina = minaOf(c)!;
  if (c.view.muoto !== 'valinta') return <PuhelinTehtava c={c} sormet={mina.sormet} />;
  const options = c.view.options as string[];
  return (
    <>
      <Kehote>{c.view.prompt}</Kehote>
      {mina.sormet.length > 0 && <Tayttokuva suhde={KADEN_SUHDE} className="min-h-28 matala:min-h-20"><Kasi sormet={mina.sormet} className="h-full w-full"><Sormikirjaimet sormet={mina.sormet} className="h-6 w-6 text-sm" /></Kasi></Tayttokuva>}
      <div className={`grid gap-2.5 matala:gap-2 ${mina.sormet.length ? '' : 'flex-1 content-center'}`}>
        {options.map((o, i) => {
          const poissa = mina.sormet.includes(i);
          return (
            <Nappi key={i} disabled={!c.canAnswer || poissa} valittu={c.sent === i} onClick={() => c.send(i)} className={`!justify-start !px-2.5 text-left ${mina.sormet.length ? 'matala:!min-h-11 matala:!py-1.5' : 'min-h-18 !text-xl matala:min-h-15 matala:!text-lg'}`}>
              <span aria-hidden className={`grid h-9 w-9 shrink-0 place-items-center rounded-sm font-display text-xl leading-none matala:h-8 matala:w-8 ${poissa ? 'bg-accent text-muste' : c.sent === i ? 'bg-muste text-paperi' : 'bg-paperi text-muste'}`}>{KIRJAIMET[i]}</span>
              <span className={`min-w-0 flex-1 ${poissa ? 'line-through' : ''}`}>{o}</span>
              {poissa && <span className="shrink-0 text-sm font-semibold">Sormi poissa</span>}
            </Nappi>
          );
        })}
      </div>
      {mina.kuollut && <Pieni>Olet aave. Kerää rahaa: pääset paossa lähemmäs eläviä.</Pieni>}
    </>
  );
}

// ---------- kokeet ----------

function Sormikoe({ c }: { c: LeiriCtx }) {
  const mina = minaOf(c)!;
  return (
    <>
      <Kehote>Minkä sormen annat?</Kehote>
      <Tayttokuva suhde={KADEN_SUHDE} className="min-h-52 matala:min-h-40">
        <Kasi sormet={mina.sormet} className="h-full w-full">
          {SORMET.map((x, i) => {
            const poissa = mina.sormet.includes(i);
            return !poissa && <button key={x} type="button" aria-label={`Anna ${SORMEN[i]}`} aria-pressed={c.sent === i} disabled={!c.canAnswer} onClick={() => c.send(i)} style={sormenMerkki(i, false)} className={`absolute grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-display text-2xl leading-none shadow-lg matala:h-11 matala:w-11 ${c.sent === i ? 'bg-accent text-muste outline-4 outline-white' : 'bg-paperi text-muste'}`}>{KIRJAIMET[i]}</button>;
          })}
        </Kasi>
      </Tayttokuva>
      <Pieni>Et voi enää koko pelissä vastata sillä kirjaimella.</Pieni>
      <Nappi disabled={!c.canAnswer} valittu={c.sent === KIELTAYTYY} onClick={() => c.send(KIELTAYTYY)}>Kieltäydyn</Nappi>
    </>
  );
}

const VALIT = ['peukalon ja etusormen väli', 'etusormen ja keskisormen väli', 'keskisormen ja nimettömän väli', 'nimettömän ja pikkurillin väli', 'pikkurillin ulkopuoli'];
function Puukko({ c }: { c: LeiriCtx }) {
  const n = (c.view.jono as number[]).length;
  const [x, setX] = useState<number[]>(Array.isArray(c.sent) ? (c.sent as number[]) : []);
  useAjanLoppu(c, x.length === n ? x : undefined);
  return (
    <>
      <Kehote>Toista {n} iskua samassa järjestyksessä. Isku {Math.min(x.length + 1, n)}/{n}</Kehote>
      <Tayttokuva suhde={KADEN_SUHDE} className="min-h-56 matala:min-h-44">
        <Kasi className="h-full w-full">
          {Array.from({ length: VALEJA }, (_, i) => {
            const iskut = x.flatMap((y, k) => (y === i ? [k + 1] : []));
            return <button key={i} type="button" aria-label={`Iske: ${VALIT[i]}`} disabled={!c.canAnswer || x.length >= n} onClick={() => setX([...x, i])} style={valinPaikka(i)} className={`absolute grid h-12 min-w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full px-1 font-display leading-none shadow-lg matala:h-11 matala:min-w-11 ${iskut.length ? 'bg-accent text-muste' : 'bg-paperi/90 text-muste'} ${iskut.length > 3 ? 'text-xs' : 'text-lg'}`}>{iskut.join(' ')}</button>;
          })}
        </Kasi>
      </Tayttokuva>
      <div className="grid grid-cols-2 gap-2">
        <Nappi disabled={!c.canAnswer || !x.length} onClick={() => setX(x.slice(0, -1))}>Kumoa</Nappi>
        <Nappi paa disabled={!c.canAnswer || x.length !== n} onClick={() => c.send(x)}>Lukitse iskut</Nappi>
      </div>
    </>
  );
}

const Ovet = ({ c }: { c: LeiriCtx }) => (
  <>
    <Kehote>{c.view.tosia === 'yksi-totta' ? 'Vain yksi kyltti puhuu totta.' : 'Vain yksi kyltti valehtelee.'} Mikä ovi vie ulos?</Kehote>
    <div className="grid flex-1 content-center gap-2.5">
      {(c.view.kyltit as string[]).map((x, i) => (
        <Nappi key={i} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)} className="!justify-start !gap-4 !px-3 text-left !text-xl matala:!py-1.5">
          <Veri n="ovi-kiinni" className={`w-auto shrink-0 ${(c.view.kyltit as string[]).length > 3 ? 'h-24 matala:h-18' : 'h-32 matala:h-26'}`} /><span className="font-display text-3xl leading-none">{i + 1}</span><span className="kirjoituskone min-w-0 flex-1">{x}</span>
        </Nappi>
      ))}
    </div>
  </>
);

function Epaillyt({ c }: { c: LeiriCtx }) {
  const kysymykset = c.view.kysymykset as { teksti: string; options: Kuva[] }[];
  const [x, setX] = useState<number[]>(Array.isArray(c.sent) ? (c.sent as number[]) : []);
  const i = x.length;
  if (i >= kysymykset.length)
    return (
      <>
        <Kehote>Vastauksesi</Kehote>
        <div className="grid flex-1 content-center gap-3">{kysymykset.map((q, k) => <div key={q.teksti} className="rounded-md bg-black/40 px-4 py-3 text-center"><div className="text-white/80">{q.teksti}</div><div className="text-2xl font-extrabold">{q.options[x[k]].n}</div></div>)}</div>
        <Nappi disabled={!c.canAnswer} onClick={() => setX([])}>Vastaa uudestaan</Nappi>
      </>
    );
  const q = kysymykset[i];
  return (
    <>
      <Pieni>Kysymys {i + 1}/{kysymykset.length}</Pieni>
      <Kehote>{q.teksti}</Kehote>
      <div className="grid flex-1 content-center gap-2.5">
        {q.options.map((o, k) => (
          <Nappi key={o.n} disabled={!c.canAnswer} onClick={() => { const y = [...x, k]; setX(y); if (y.length === kysymykset.length) c.send(y); }} className="!justify-start"><Ikoni n={o.e} className="h-10 w-10 shrink-0 matala:h-8 matala:w-8" />{o.n}</Nappi>
        ))}
      </div>
    </>
  );
}

/** Kaksi vaihtoehtoa isoina: salkku ja hissit. */
const Kahdesta = ({ c, otsikko, ohje, vaihtoehdot, vierekkain = false }: { c: LeiriCtx; otsikko: string; ohje?: string; vaihtoehdot: { arvo: number; nimi: string; kuva?: string }[]; vierekkain?: boolean }) => (
  <>
    <Kehote>{otsikko}</Kehote>
    {ohje && <Pieni>{ohje}</Pieni>}
    <div className={`grid flex-1 content-center gap-3 ${vierekkain ? 'grid-cols-2' : ''}`}>
      {vaihtoehdot.map((x) => <Nappi key={x.arvo} disabled={!c.canAnswer} valittu={c.sent === x.arvo} onClick={() => c.send(x.arvo)} className="min-h-44 flex-col !gap-2 !px-2 !text-2xl matala:min-h-36">{x.kuva && <Veri n={x.kuva} className={`w-auto max-w-full ${vierekkain ? 'h-60 matala:h-52' : 'h-28 matala:h-22'}`} />}{x.nimi}</Nappi>)}
    </div>
  </>
);

export const Maljat = ({ c, otsikko, ohje }: { c: LeiriCtx; otsikko: string; ohje?: string }) => (
  <>
    <Kehote>{otsikko}</Kehote>
    {ohje && <Pieni>{ohje}</Pieni>}
    <div className="grid flex-1 grid-cols-3 content-center gap-2.5">
      {Array.from({ length: MUKEJA }, (_, i) => <Nappi key={i} aria-label={`Malja ${KIRJAIMET[i]}`} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)} className="min-h-48 flex-col !gap-1.5 !px-1 matala:!min-h-36"><Veri n="malja" className="h-34 w-auto max-w-full matala:h-24" /><span className="font-display text-2xl leading-none">{KIRJAIMET[i]}</span></Nappi>)}
    </div>
  </>
);

function Luukut({ c }: { c: LeiriCtx }) {
  const vaarat = (c.secret?.vaarat ?? []) as number[];
  const [x, setX] = useState<number[]>(Array.isArray(c.sent) ? (c.sent as number[]) : []);
  const osui = x.some((i) => vaarat.includes(i));
  useAjanLoppu(c, x.length >= KAAPIT.pakko ? x : undefined);
  const valmis = osui || x.length >= KAAPIT.enintaan || (Array.isArray(c.sent) && c.sent.length > 0);
  const avaa = (i: number) => {
    const y = [...x, i];
    setX(y);
    if (vaarat.includes(i) || y.length >= KAAPIT.enintaan) c.send(y);
  };
  const lisaa = Math.max(0, x.length - KAAPIT.pakko) * KELLARIRAHAT.luukku;
  return (
    <>
      <Kehote>{osui ? 'Isäntä odotti luukun takana.' : valmis ? 'Selvisit!' : x.length < KAAPIT.pakko ? `Avaa vielä ${KAAPIT.pakko - x.length === 1 ? 'yksi luukku' : 'kaksi luukkua'}` : `Uskallatko avata vielä yhden? +${KELLARIRAHAT.luukku} €`}</Kehote>
      <div className="mx-auto grid w-full max-w-96 flex-1 grid-cols-3 content-center gap-2 matala:max-w-80">
        {Array.from({ length: KAAPPEJA }, (_, i) => (
          <button key={i} type="button" aria-label={`Luukku ${i + 1}`} disabled={!c.canAnswer || valmis || x.includes(i)} onClick={() => avaa(i)} className={`relative aspect-square ${!x.includes(i) && valmis ? 'opacity-45' : ''}`}>
            <Veri n={!x.includes(i) ? 'luukku-kiinni' : vaarat.includes(i) ? 'luukku-isanta' : 'luukku-auki'} className="h-full w-full" />
            {!x.includes(i) && <span className="absolute top-0 left-0 grid h-7 w-7 place-items-center rounded-br bg-paperi font-display text-base leading-none text-muste">{i + 1}</span>}
          </button>
        ))}
      </div>
      {!valmis && x.length >= KAAPIT.pakko && <Nappi paa disabled={!c.canAnswer} onClick={() => c.send(x)}>{lisaa ? `Lopeta ja ota ${lisaa} €` : 'Lopeta tähän'}</Nappi>}
    </>
  );
}

function Verta({ c }: { c: LeiriCtx }) {
  const { n, kaataa, setKaataa } = useKaato(c.view.vauhti as number, typeof c.sent === 'number' ? c.sent : 0);
  const lukittu = typeof c.sent === 'number';
  useAjanLoppu(c, n > 0 ? Math.round(n) : undefined, () => setKaataa(false));
  const tayta = !c.canAnswer || lukittu ? undefined : () => setKaataa(true);
  const lopeta = () => setKaataa(false);
  return (
    <>
      <Kehote>{lukittu ? (n > 100 ? 'Pussi halkesi!' : `Pussissa on ${Math.round(n)} %`) : `Täytä vähintään ${c.view.raja} %, mutta älä yli.`}</Kehote>
      <div className="grid flex-1 place-items-center"><Veripussi maara={n} raja={c.view.raja} peitossa={!lukittu} className="h-80 matala:h-56" /></div>
      {!lukittu && (
        <>
          <button type="button" disabled={!tayta} onPointerDown={tayta} onPointerUp={lopeta} onPointerLeave={lopeta} onPointerCancel={lopeta} onContextMenu={(e) => e.preventDefault()} className={`nappi min-h-24 touch-none rounded-2xl text-xl font-bold select-none matala:min-h-16 ${kaataa ? 'bg-paperi text-muste' : 'bg-white/14 text-white'}`}>{kaataa ? 'Vuotaa…' : 'Pidä pohjassa ja täytä'}</button>
          <Nappi paa disabled={!c.canAnswer || n === 0} onClick={() => { setKaataa(false); c.send(Math.round(n)); }}>Lukitse pussi</Nappi>
        </>
      )}
    </>
  );
}

/** Uhrin koe: napit aukeavat, kun television esitys on ohi. */
function Koe({ c }: { c: LeiriCtx }) {
  const v = c.view;
  const kesto = kellarinKesto(v as { laji: string });
  const [auki, setAuki] = useState(kesto === 0);
  useEffect(() => {
    const id = setTimeout(() => setAuki(true), kesto);
    return () => clearTimeout(id);
  }, [kesto]);
  if (!auki) return <Kuvaruutu kuva="isanta">Katso televisiota tarkasti!<Huomautus>{v.ohje}</Huomautus></Kuvaruutu>;
  switch (v.laji as Kellarilaji) {
    case 'sormi': return <Sormikoe c={c} />;
    case 'puukko': return <Puukko c={c} />;
    case 'ovet': return <Ovet c={c} />;
    case 'mieli': return <div className="flex flex-1 flex-col justify-center gap-4"><Kehote>{v.aihe}</Kehote><Pieni>Kirjoita yksi sana. Selviät, jos joku toinen kirjoittaa saman.</Pieni><Tekstikentta c={c} max={KELLARITEKSTI.mieli} vihje="Yksi sana" muotoile /></div>;
    case 'anomus': return <div className="flex flex-1 flex-col justify-center gap-4"><Kehote>{v.aihe}</Kehote><Pieni>Muut äänestävät. Vähiten ääniä saanut kuolee.</Pieni><Tekstikentta c={c} max={KELLARITEKSTI.anomus} vihje="Miksi sinut säästetään?" muotoile /></div>;
    case 'epaillyt': return <Epaillyt c={c} />;
    case 'salkku': return <Kahdesta c={c} otsikko="Otatko salkun?" ohje="Jos kukaan ei ota, kaikki selviävät. Jos vain osa ottaa, muut kuolevat. Jos kaikki ottavat, kaikki kuolevat." vaihtoehdot={[{ arvo: 1, nimi: `Otan (+${KELLARIRAHAT.salkku} €)`, kuva: 'salkku' }, { arvo: 0, nimi: 'Jätän' }]} />;
    case 'hissit': return <Kahdesta c={c} otsikko="Kumpaan hissiin? Älä sano sanaakaan!" vaihtoehdot={[0, 1].map((arvo) => ({ arvo, nimi: `Hissi ${KIRJAIMET[arvo]}`, kuva: 'hissi-kiinni' }))} vierekkain />;
    case 'maljat': return <Maljat c={c} otsikko="Minkä maljan juot?" />;
    case 'luukut': return <Luukut c={c} />;
    case 'vieraat': return (
      <>
        <Kehote>Montako vierasta jäi yöksi?</Kehote>
        <Tayttokuva suhde={420 / 900} className="min-h-28 max-h-72"><Veri n="vieras" className="h-full w-full" /></Tayttokuva>
        <div className="grid grid-cols-2 gap-3">{(v.vaihtoehdot as number[]).map((n) => <Nappi key={n} disabled={!c.canAnswer} valittu={c.sent === n} onClick={() => c.send(n)} className="min-h-18 font-display !text-4xl !font-normal">{n}</Nappi>)}</div>
      </>
    );
    case 'lunnas': return <Viesti c={c} otsikko="Mitä kirjeessä luki?" />;
    case 'verisana': return <Sana c={c} luovuta="En keksi" />;
    case 'ehdot': return <Saannot c={c} />;
    case 'verta': return <Verta c={c} />;
    case 'nopat': return <Noppapeli c={c} ohje={`Isäntä sai ${v.tavoite}. Heitä vähintään saman verran, enintään ${NOPPA_RAJA}.`} noppa={(n) => <Luunoppa n={n} className="h-14 w-14 matala:h-10 matala:w-10" />} />;
  }
}

/** Turvassa olevat ja aaveet veikkaavat, kuka kuolee. */
function Veikkaus({ c }: { c: LeiriCtx }) {
  const uhrit = c.view.uhrit as string[];
  return (
    <>
      <Kehote>{uhrit.length > 1 ? 'Kuka näistä kuolee?' : `Kuoleeko ${nimi(c, uhrit[0])}?`}</Kehote>
      <Pieni>Oikeasta veikkauksesta saat {KELLARIRAHAT.veto} €.{uhrit.length > 1 ? ' Riittää, että valitsemasi on yksi kuolleista.' : ''}</Pieni>
      <div className={`grid flex-1 content-center gap-2.5 ${uhrit.length > 5 ? 'grid-cols-2' : ''}`}>
        {uhrit.map((u) => <Nappi key={u} disabled={!c.canAnswer} valittu={c.sent === u} onClick={() => c.send(u)}><Kasvot id={c.players[u]?.avatar} className="h-[1.9em] w-[1.9em]" /><span className="min-w-0">{uhrit.length > 1 ? nimi(c, u) : 'Kuolee'}</span></Nappi>)}
        <Nappi disabled={!c.canAnswer} valittu={c.sent === 'ei'} onClick={() => c.send('ei')}>{uhrit.length > 1 ? 'Kaikki selviävät' : 'Selviää'}</Nappi>
      </div>
    </>
  );
}

function Aanestys({ c }: { c: LeiriCtx }) {
  const options = c.view.options as { id: string; text: string }[];
  const omat = (c.secret?.omat ?? []) as string[];
  return (
    <>
      <Kehote>Kenet säästetään?</Kehote>
      <div className={`grid flex-1 content-center gap-2.5 ${options.length > 6 ? 'grid-cols-2' : ''}`}>
        {options.map((o) => <Nappi key={o.id} disabled={!c.canAnswer || omat.includes(o.id)} valittu={c.sent === o.id} onClick={() => c.send(o.id)} className={options.length > 6 ? '!px-2 !text-base' : ''}><span className="kirjoituskone">{o.text}{omat.includes(o.id) && <span className="block text-sm">(omasi)</span>}</span></Nappi>)}
      </div>
    </>
  );
}

// ---------- tulokset ----------

function Vastaus({ c }: { c: LeiriCtx }) {
  const v = c.view;
  const alas = (v.kellarissa as string[]).includes(c.uid);
  const tiesin = (v.tiesivat as string[]).includes(c.uid);
  const omaNakyma = OMA_RATKAISU.includes(v.muoto);
  const tuomio = v.muoto === 'tuomio';
  return (
    <div className="flex flex-1 flex-col justify-center gap-4 matala:gap-2.5">
      <div className="flex flex-col items-center gap-1.5 text-center">
        {alas && !omaNakyma && <Veri n="isanta" className="h-28 w-auto matala:h-16" />}
        <div className={`font-display text-4xl leading-none matala:text-3xl ${alas ? 'text-accent' : tiesin ? 'text-good' : ''}`}>{alas ? 'Kellariin!' : tuomio ? (tiesin ? 'Enemmistössä' : 'Vähemmistössä') : tiesin ? 'Oikein' : 'Väärin'}</div>
        <Huomautus>{tiesin && <b className="text-[#e2c48a]">+100 € </b>}{alas ? (v.syy === 'kaikki' ? `${tuomio ? 'Kukaan ei jäänyt vähemmistöön' : 'Kaikki tiesivät'} ja sinä olet rikkain.` : 'Seuraavaksi kellarikoe.') : minaOf(c)?.kuollut ? 'Aaveelle kellari ei tee enää mitään.' : 'Olet turvassa. Toistaiseksi.'}</Huomautus>
      </div>
      {omaNakyma ? <PuhelinRatkaisu c={c} /> : omaVastaus(c, false)}
    </div>
  );
}

function Tulos({ c }: { c: LeiriCtx }) {
  const v = c.view;
  const k = v.koe as Kellarikoe;
  const oma = (v.kohtalot as Record<string, Kohtalo>)[c.uid];
  const sormet = minaOf(c)?.sormet ?? [];
  if (v.ruumis?.uusi === c.uid) return <Kuvaruutu kuva="isanta"><span className="font-display text-4xl leading-none text-good">Olet taas elossa</span><Huomautus>Olit rikkain aave ja veit ruumiin: {nimi(c, v.ruumis.vanha)}.</Huomautus></Kuvaruutu>;
  if (!oma) {
    const uhrit = v.uhrit as string[];
    const kuolivat = uhrit.filter((u) => !v.kohtalot[u]?.elossa);
    const osui = (v.osuneet as string[]).includes(c.uid);
    return (
      <Iso>
        <Veri n={kuolivat.length ? 'kirves' : 'ovi-auki'} className="h-36 w-auto max-w-full matala:h-24" />
        {kuolivat.length ? `Kuoli: ${luettele(kuolivat.map((u) => nimi(c, u)))}` : uhrit.length > 1 ? 'Kaikki selvisivät' : `${nimi(c, uhrit[0])} selvisi`}
        {osui && <div className="font-display text-3xl text-[#e2c48a]">+{euroa(KELLARIRAHAT.veto)}</div>}
        <Huomautus>{osui ? (k.laji === 'mieli' ? 'Kirjoitit saman sanan ja pelastit hengen.' : 'Veikkasit oikein.') : 'Katso televisiota.'}</Huomautus>
      </Iso>
    );
  }
  return (
    <Iso>
      {oma.sormi !== undefined && oma.elossa ? <Tayttokuva suhde={KADEN_SUHDE} className="min-h-40 max-h-80 matala:min-h-32"><Kasi sormet={sormet} className="h-full w-full"><Sormikirjaimet sormet={sormet} className="h-7 w-7 text-base" /></Kasi></Tayttokuva> : <Veri n={oma.elossa ? 'ovi-auki' : 'isanta'} className="h-60 w-auto matala:h-40" />}
      <Leima sinulle elossa={oma.elossa} className="text-5xl matala:text-4xl" />
      <Huomautus>
        {oma.sormi !== undefined ? `${SORMET[oma.sormi][0].toUpperCase()}${SORMET[oma.sormi].slice(1)} on poissa, joten vaihtoehto ${KIRJAIMET[oma.sormi]} on sinulta kielletty loppupelin.` : oma.elossa ? (v.saastetty === c.uid ? 'Isäntä säästi sinut, koska olit rikkain.' : vastausSanoina(k, v.vastaukset?.[c.uid], c.uid, true)) : 'Olet nyt aave. Vastaa oikein, kerää rahaa ja vie lopussa jonkun ruumis.'}
      </Huomautus>
      {oma.raha ? <div className="font-display text-3xl text-[#e2c48a]">+{euroa(oma.raha)}</div> : null}
    </Iso>
  );
}

// ---------- pako ----------

function Pako({ c }: { c: LeiriCtx }) {
  const v = c.view;
  const karki = v.pako.karki === c.uid;
  const items = (v.items as string[]).slice(0, karki ? 2 : 3);
  const [x, setX] = useState(typeof c.sent === 'number' ? c.sent : 0);
  return (
    <>
      <Kehote>{v.prompt}</Kehote>
      <Pieni>{karki ? 'Olet kärjessä, joten näet vain kaksi. ' : ''}Valitse kaikki, jotka sopivat.</Pieni>
      <div className="grid flex-1 content-center gap-3 matala:gap-2">
        {items.map((k, i) => <Nappi key={k} disabled={!c.canAnswer} valittu={!!(x & (1 << i))} onClick={() => setX(x ^ (1 << i))} className="min-h-20 !text-xl matala:min-h-14 matala:!text-lg">{k}</Nappi>)}
      </div>
      <Nappi paa disabled={!c.canAnswer} onClick={() => c.send(x)}>{x ? 'Lukitse valinnat' : 'Lukitse: mikään ei sovi'}</Nappi>
    </>
  );
}
function PakoTulos({ c }: { c: LeiriCtx }) {
  const v = c.view;
  const mina = (v.pako.juoksijat as { uid: string; elava: boolean; kiinni: boolean }[]).find((x) => x.uid === c.uid);
  const askeleet = (v.askeleet as Record<string, number>)[c.uid];
  const vei = (v.vaihdot as { uusi: string; vanha: string }[]).find((x) => x.uusi === c.uid);
  const menetti = (v.vaihdot as { uusi: string; vanha: string }[]).find((x) => x.vanha === c.uid);
  if (mina?.kiinni) return <Kuvaruutu kuva="isanta"><span className="font-display text-4xl leading-none text-accent">Isäntä sai sinut kiinni</span></Kuvaruutu>;
  const valinta = v.vastaukset?.[c.uid] as number | undefined;
  return (
    <div className="flex flex-1 flex-col justify-center gap-4 matala:gap-2.5">
      <div className="text-center">
        <div className="font-display text-4xl leading-none matala:text-3xl">{askeleet ? `+${askeleet} ${askeleet === 1 ? 'askel' : 'askelta'}` : 'Jäit paikallesi'}</div>
        <Huomautus>{vei ? `Veit ruumiin: ${nimi(c, vei.vanha)} on nyt aave.` : menetti ? `${nimi(c, menetti.uusi)} vei ruumiisi. Ohita elävä ja vie se takaisin!` : mina?.elava ? 'Olet elossa. Juokse!' : 'Olet aave. Ohita elävä, niin saat hänen ruumiinsa.'}</Huomautus>
      </div>
      <h2 className="text-center text-lg leading-tight font-bold text-balance text-white/90">{v.prompt}</h2>
      <div className="grid gap-2">
        {(v.items as string[]).map((x, i) => (
          <div key={x} className={`flex min-h-12 items-center gap-3 rounded-md px-3 py-1.5 text-lg leading-tight font-extrabold ${v.oikein[i] ? 'bg-good text-muste' : 'bg-black/45'}`}>
            <span className={`min-w-0 flex-1 ${v.oikein[i] ? '' : 'line-through opacity-80'}`}>{x}</span>{!!(valinta && valinta & (1 << i)) && <span className={`shrink-0 rounded-full px-2.5 py-1 text-sm ${v.oikein[i] ? 'bg-muste text-white' : 'bg-white/15'}`}>Valitsit</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export function VeriPuhelin({ c }: { c: LeiriCtx }) {
  const v = c.view;
  if (v.kind === 'l-veri-varoitus')
    return (
      <Iso>
        <span className="rounded-xl bg-[#d8281c] px-4 py-2 font-display text-4xl leading-none text-white matala:text-3xl">{t.host.k18}</span>
        <h1 className="font-display text-3xl leading-none matala:text-2xl">{t.varoitus.otsikko}</h1>
        <ul className="flex w-full flex-col gap-2 text-left text-base leading-snug font-semibold">
          {t.varoitus.kohdat.map(([kuva, teksti]) => <li key={kuva} className="flex items-center gap-3 rounded-md bg-black/45 p-2.5"><Ikoni n={kuva} className="h-9 w-9 shrink-0" />{teksti}</li>)}
        </ul>
        <Huomautus>{t.varoitus.ohje}</Huomautus>
      </Iso>
    );
  const mina = minaOf(c);
  // lapsi on voinut liittyä kesken pelin: hänelle ei näytetä mitään pelistä
  if (!mina) return <Iso><Ikoni n="padlock" className="h-20 w-20" />Tämä peli on aikuisille<Huomautus>Pääset mukaan seuraavaan peliin.</Huomautus></Iso>;
  switch (v.kind) {
    case 'l-veri-alku': return <Kuvaruutu kuva="isanta">Tervetuloa motelliin<Huomautus>Oikeasta vastauksesta saat rahaa. Väärä vie kellariin.</Huomautus></Kuvaruutu>;
    case 'l-veri-kysymys': return <Kysymys c={c} />;
    case 'l-veri-vastaus': return <Vastaus c={c} />;
    case 'l-veri-ansa': return c.minun ? <Maljat c={c} otsikko="Minkä maljan myrkytät?" ohje={`Älä näytä muille. Jos vieras juo sen, saat ${KELLARIRAHAT.myrkky} €.`} /> : <Kuvaruutu kuva="malja">Saat kohta juotavaa…<Huomautus>Muut käyvät juuri maljojen luona.</Huomautus></Kuvaruutu>;
    case 'l-veri-koe':
      if (!c.minun) return <Kuvaruutu kuva="malja">Katso televisiota<Huomautus>{v.uhrit.length > 1 ? 'Uhrit tekevät koettaan.' : `${nimi(c, v.uhrit[0])} tekee koettaan.`}</Huomautus></Kuvaruutu>;
      return v.uhrit.includes(c.uid) || v.laji === 'mieli' ? <Koe c={c} /> : <Veikkaus c={c} />;
    case 'l-veri-aanestys': return <Aanestys c={c} />;
    case 'l-veri-tulos': return <Tulos c={c} />;
    case 'l-veri-ovi': return <Kuvaruutu kuva="ovi-auki">Ulko-ovi aukesi<Huomautus>{mina.kuollut ? 'Olet aave. Ohita elävä, niin saat hänen ruumiinsa. Vain elävä pääsee ulos.' : 'Olet elossa. Juokse ovelle ja pidä aaveet takanasi.'}</Huomautus></Kuvaruutu>;
    case 'l-veri-pako': return c.minun ? <Pako key={v.pako.kierros} c={c} /> : <Kuvaruutu kuva="isanta">Isäntä sai sinut kiinni<Huomautus>Katso, kuka pääsee ulos.</Huomautus></Kuvaruutu>;
    case 'l-veri-pako-tulos': return <PakoTulos c={c} />;
    case 'l-veri-loppu': return v.voittaja === c.uid ? <Kuvaruutu kuva="ovi-auki"><span className="font-display text-5xl leading-none text-good">Pääsit ulos!</span></Kuvaruutu> : <Kuvaruutu kuva="isanta"><span className="font-display text-4xl leading-none">Jäit motelliin</span><Huomautus>Ulos pääsi {nimi(c, v.voittaja)}.</Huomautus></Kuvaruutu>;
    default: return null;
  }
}
