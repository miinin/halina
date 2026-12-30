import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ARKKUJA, KAAPIT, KAAPPEJA, KAATO_ENINTAAN, kokeenOhje, lapsenAihe, MUKEJA, NOPPA_RAJA, noppasumma, type Juoksuaihe, type KoeLaji } from '@halina/engine';
import { kokeenKesto } from './kokeet.tsx';
import { Kuva, LEPAKKO, omaKuva, PIILOKUVAT } from './kuvat.tsx';
import { Ikoni, Muki, Nappi, Noppa } from './osat.tsx';
import { Iso, Kehote, Kuuntele, Merkki, type LeiriCtx } from './puhelinosat.tsx';

/** Kummitusmökin kokeet ja loppujuoksu puhelimessa. */

const KIRJAIMET = 'ABCDEFGHI';
interface Osa { c: LeiriCtx; lapsi: boolean }

/** Koe: napit aukeavat, kun television esitys on ohi. */
export function KoePlayer({ c, lapsi }: Osa) {
  const v = c.view;
  const laji = v.laji as KoeLaji;
  const kesto = kokeenKesto(v);
  const [auki, setAuki] = useState(kesto === 0);
  useEffect(() => {
    const id = setTimeout(() => setAuki(true), kesto);
    return () => clearTimeout(id);
  }, [kesto]);
  const o = kokeenOhje({ laji, pituus: v.pituus });
  const ohje = o.yhdessa ?? (lapsi ? o.kids : o.adults)!;
  if (!auki) return <Iso><Merkki n="eye-target" />Katsokaa televisiota tarkasti!<div className="text-lg font-normal">{ohje}</div>{lapsi && <Kuuntele text={`Lapset: ${ohje}`} />}</Iso>;
  switch (laji) {
    case 'arkku': return <Arkut c={c} lapsi={lapsi} />;
    case 'polku': return <Polku c={c} lapsi={lapsi} />;
    case 'lepakot':
      return (
        <>
          <Kehote>{lapsi ? 'Montako hiirtä juoksi ohi?' : 'Montako lepakkoa jäi mökkiin?'}</Kehote>
          <Kuva n={lapsi ? 'hiiri' : 'lepakko'} ikoni={lapsi ? 'mouse' : 'bat'} className={`mx-auto w-40 matala:w-28 ${lapsi ? '' : LEPAKKO}`} ikoniin="mx-auto h-20 w-20" />
          <div className="grid grid-cols-2 gap-3">
            {(v.vaihtoehdot[lapsi ? 'kids' : 'adults'] as number[]).map((n) => <Nappi key={n} disabled={!c.canAnswer} valittu={c.sent === n} onClick={() => c.send(n)} className="min-h-20 !text-4xl">{n}</Nappi>)}
          </div>
        </>
      );
    case 'mukit': return <Mukit c={c} otsikko="Mistä mukista juotte?" />;
    case 'kaapit': return <Kaapit c={c} />;
    case 'piilo': return <Piilo c={c} />;
    case 'kaato': return <Kaato c={c} lapsi={lapsi} />;
    case 'noppa': return <Noppapeli c={c} />;
    case 'silmat': return <Silmat c={c} lapsi={lapsi} />;
    case 'purkki':
      return (
        <>
          <Kehote>Otatteko viimeisen piparin?</Kehote>
          <p className="text-center text-white/85">Jos kukaan ei ota, kaikki pääsevät pakoon. Jos vain osa ottaa, ottajat etenevät ja muut jäävät kiinni. Jos kaikki ottavat, kaikki jäävät kiinni.</p>
          {lapsi && <Kuuntele text={o.yhdessa!} />}
          <div className="grid gap-3">
            <Nappi disabled={!c.canAnswer} valittu={c.sent === 1} onClick={() => c.send(1)} className="min-h-28"><Kuva n="pipari" ikoni="cookie" className="h-20 w-20" ikoniin="h-16 w-16" />Otamme</Nappi>
            <Nappi disabled={!c.canAnswer} valittu={c.sent === 0} onClick={() => c.send(0)} className="min-h-28"><Ikoni n="hand" className="h-16 w-16" />Jätämme</Nappi>
          </div>
        </>
      );
    case 'vene':
      return (
        <>
          <Kehote>Kumpaan veneeseen? Älkää puhuko!</Kehote>
          <div className="grid gap-3">
            {['Keltainen vene', 'Sininen vene'].map((x, i) => <Nappi key={x} color={i ? '#58cbe0' : '#ffb931'} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)} className="min-h-32 flex-col"><Kuva n={i ? 'vene-sininen' : 'vene-keltainen'} ikoni="canoe" className="w-48" ikoniin="h-16 w-16" />{x}</Nappi>)}
          </div>
        </>
      );
    case 'saannot': return <Saannot c={c} />;
    case 'sana': return <Sana c={c} />;
    case 'viesti': return <Viesti c={c} />;
  }
}

function Arkut({ c, lapsi }: Osa) {
  const [x, setX] = useState<number[]>(Array.isArray(c.sent) ? (c.sent as number[]) : []);
  const paina = (i: number) => (lapsi ? c.send(i) : setX(x.includes(i) ? x.filter((y) => y !== i) : [...x, i].slice(-2)));
  return (
    <>
      <Kehote>{lapsi ? 'Missä arkussa iso kummitus on?' : 'Valitkaa kaksi arkkua, joissa kummitukset ovat.'}</Kehote>
      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: ARKKUJA }, (_, i) => (
          <Nappi key={i} disabled={!c.canAnswer} valittu={lapsi ? c.sent === i : x.includes(i)} onClick={() => paina(i)} className="min-h-28 flex-col !px-1 matala:min-h-20"><Kuva n="arkku" ikoni="locked-chest" className="h-16 matala:h-11" ikoniin="h-14 w-14" /><span className="text-2xl">{KIRJAIMET[i]}</span></Nappi>
        ))}
      </div>
      {!lapsi && <Nappi paa disabled={!c.canAnswer || x.length !== 2} onClick={() => c.send(x)}>Lukitse arkut</Nappi>}
    </>
  );
}

/** Montaa ikkunaa painetaan: kahta, kolmea… */
const MONTAA = ['kahta', 'kolmea', 'neljää', 'viittä'];
function Polku({ c, lapsi }: Osa) {
  const n = c.view.pituus[lapsi ? 'kids' : 'adults'] as number;
  const [x, setX] = useState<number[]>(Array.isArray(c.sent) ? (c.sent as number[]) : []);
  return (
    <>
      <Kehote>{lapsi ? `Missä kummitus kävi ensin? Painakaa ${MONTAA[n - 2]} ikkunaa.` : `Painakaa kaikki ${n} ikkunaa samassa järjestyksessä.`}</Kehote>
      <div className="grid grid-cols-3 gap-2.5">
        {Array.from({ length: 9 }, (_, i) => {
          const k = x.indexOf(i);
          return (
            <Nappi key={i} aria-label={`Ikkuna ${i + 1}`} disabled={!c.canAnswer || (k < 0 && x.length >= n)} valittu={k >= 0} onClick={() => setX(k < 0 ? [...x, i] : x.filter((y) => y !== i))} className="min-h-24 matala:min-h-16">
              {k >= 0 ? <span className="font-display text-4xl font-extrabold">{k + 1}</span> : <Ikoni n="window" className="h-12 w-12 opacity-60" />}
            </Nappi>
          );
        })}
      </div>
      <Nappi paa disabled={!c.canAnswer || x.length !== n} onClick={() => c.send(x)}>Lukitse reitti</Nappi>
    </>
  );
}

function Mukit({ c, otsikko }: { c: LeiriCtx; otsikko: string }) {
  return (
    <>
      <Kehote>{otsikko}</Kehote>
      <div className="grid grid-cols-3 gap-2.5">
        {Array.from({ length: MUKEJA }, (_, i) => <Nappi key={i} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)} className="min-h-32 flex-col !px-1 matala:min-h-20"><Kuva n="muki" ikoni="coffee-mug" className="h-20 matala:h-12" ikoniin="h-16 w-16 matala:h-10 matala:w-10" /><span className="text-2xl">{KIRJAIMET[i]}</span></Nappi>)}
      </div>
    </>
  );
}

/** Turvassa olevat suolaavat salaa yhden mukin. */
export const AnsaPlayer = ({ c }: { c: LeiriCtx }) =>
  c.minun ? <><Ikoni n="salt-shaker" className="mx-auto h-16 w-16" /><Mukit c={c} otsikko="Mihin mukiin kaadatte suolaa? Älkää näyttäkö muille!" /></> : <Iso><Merkki n="coffee-mug" oma="muki" />Saatte kohta kaakaota…<div className="text-lg font-normal">Muut tiimit suolaavat juuri mukeja.</div></Iso>;

function Kaapit({ c }: { c: LeiriCtx }) {
  const aaveet = (c.secret?.aaveet ?? []) as number[];
  const [x, setX] = useState<number[]>(Array.isArray(c.sent) ? (c.sent as number[]) : []);
  const osui = x.some((i) => aaveet.includes(i));
  const valmis = osui || x.length >= KAAPIT.enintaan || (Array.isArray(c.sent) && c.sent.length > 0);
  const avaa = (i: number) => {
    const y = [...x, i];
    setX(y);
    // kummitus tai neljäs kaappi päättää kokeen
    if (aaveet.includes(i) || y.length >= KAAPIT.enintaan) c.send(y);
  };
  return (
    <>
      <Kehote>{osui ? 'Kummitus oli kaapissa!' : valmis ? 'Selvisitte!' : x.length < KAAPIT.pakko ? `Avatkaa vielä ${KAAPIT.pakko - x.length === 1 ? 'yksi kaappi' : 'kaksi kaappia'}` : 'Uskallatteko avata vielä yhden?'}</Kehote>
      <div className="grid grid-cols-3 gap-2.5">
        {Array.from({ length: KAAPPEJA }, (_, i) => (
          <Nappi key={i} aria-label={`Kaappi ${i + 1}`} disabled={!c.canAnswer || valmis || x.includes(i)} valittu={x.includes(i)} onClick={() => avaa(i)} className={`relative min-h-24 matala:min-h-16 ${omaKuva('kaappi') ? '!py-1' : ''}`}>
            {x.includes(i) ? <Ikoni n={aaveet.includes(i) ? 'ghost' : 'spider-web'} className="h-14 w-14" /> : omaKuva('kaappi') ? <><Kuva n="kaappi" ikoni="" className="h-24 matala:h-16" /><span className="absolute top-1 left-2 font-display text-2xl font-extrabold">{i + 1}</span></> : <span className="font-display text-3xl font-extrabold">{i + 1}</span>}
          </Nappi>
        ))}
      </div>
      {!valmis && x.length >= KAAPIT.pakko && <Nappi paa disabled={!c.canAnswer} onClick={() => c.send(x)}>{x.length > KAAPIT.pakko ? `Lukitse ja ota ${x.length - KAAPIT.pakko} askel` : 'Lukitse ja lopeta tähän'}</Nappi>}
    </>
  );
}

/** Kokeessa olevat piiloutuvat, turvassa olevat etsivät. */
function Piilo({ c }: { c: LeiriCtx }) {
  const piiloon = (c.view.kokeessa as string[]).includes(c.me.team ?? '');
  return (
    <>
      <Kehote>{piiloon ? 'Mihin piiloudutte?' : 'Mistä etsitte muita?'}</Kehote>
      <div className="grid grid-cols-3 gap-2">
        {(c.view.paikat as { e: string; n: string }[]).map((x, i) => <Nappi key={x.n} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)} className="min-h-28 flex-col !gap-1 !px-1 !text-sm matala:min-h-20"><Kuva n={PIILOKUVAT[i]} ikoni={x.e} className="h-16 max-w-full matala:h-10" ikoniin="h-12 w-12 matala:h-9 matala:w-9" />{x.n}</Nappi>)}
      </div>
    </>
  );
}

/** Määrä kasvaa, kun nappia pidetään pohjassa, ja vauhti kiihtyy hieman. */
export function useKaato(vauhti: number, alussa: number) {
  const [n, setN] = useState(alussa);
  const [kaataa, setKaataa] = useState(false);
  const alku = useRef(0);
  useEffect(() => {
    if (!kaataa) return;
    alku.current = performance.now();
    let ed = alku.current;
    let id = requestAnimationFrame(function kierros(nyt) {
      const dt = Math.max(0, nyt - ed) / 1000;
      ed = nyt;
      const kesto = Math.max(0, nyt - alku.current) / 1000;
      setN((x) => Math.min(KAATO_ENINTAAN, x + dt * vauhti * (1 + kesto * 0.25)));
      id = requestAnimationFrame(kierros);
    });
    return () => cancelAnimationFrame(id);
  }, [kaataa, vauhti]);
  return { n, kaataa, setKaataa };
}
/** Kaadetaan pitämällä nappia pohjassa. Pintaa ei näe vaahdon alta. */
function Kaato({ c, lapsi }: Osa) {
  const { n, kaataa, setKaataa } = useKaato(c.view.vauhti as number, typeof c.sent === 'number' ? c.sent : 0);
  const lukittu = typeof c.sent === 'number';
  const kaada = !c.canAnswer || lukittu ? undefined : () => setKaataa(true);
  const lopeta = () => setKaataa(false);
  return (
    <>
      <Kehote>{lukittu ? (n > 100 ? 'Yli meni!' : `Mukissa on ${Math.round(n)} %`) : `Kaatakaa vähintään ${c.view.raja[lapsi ? 'kids' : 'adults']} %, mutta ei yli.`}</Kehote>
      <div className="grid flex-1 place-items-center"><Muki maara={n} vaahto={!lukittu} className="h-56 matala:h-36" /></div>
      {!lukittu && (
        <>
          <button type="button" disabled={!kaada} onPointerDown={kaada} onPointerUp={lopeta} onPointerLeave={lopeta} onPointerCancel={lopeta} onContextMenu={(e) => e.preventDefault()} className={`nappi min-h-24 touch-none rounded-2xl text-xl font-bold select-none matala:min-h-16 ${kaataa ? 'bg-paperi text-muste' : 'bg-white/14 text-white'}`}>{kaataa ? 'Kaataa…' : 'Pitäkää pohjassa ja kaatakaa'}</button>
          <Nappi paa disabled={!c.canAnswer || n === 0} onClick={() => { setKaataa(false); c.send(Math.round(n)); }}>Lukitse muki</Nappi>
        </>
      )}
    </>
  );
}

/** Kuoppajaisvisassa jokainen pelaa itse: ohje ja noppa ovat omat. */
export function Noppapeli({ c, ohje, noppa = (x) => <Noppa n={x} className="h-14 w-14 matala:h-10 matala:w-10" /> }: { c: LeiriCtx; ohje?: string; noppa?: (n: number) => ReactNode }) {
  const nopat = (c.secret?.nopat ?? []) as number[];
  const lukittu = typeof c.sent === 'number';
  const [n, setN] = useState(lukittu ? (c.sent as number) : 0);
  const summa = noppasumma(nopat, n);
  const heita = () => {
    setN(n + 1);
    // 21 tai enemmän päättää pelin heti
    if (noppasumma(nopat, n + 1) >= NOPPA_RAJA) c.send(n + 1);
  };
  return (
    <>
      <Kehote>{summa > NOPPA_RAJA ? 'Yli meni!' : lukittu ? 'Tulos on lukittu.' : (ohje ?? `Kummitus sai ${c.view.tavoite}. Heittäkää vähintään saman verran, enintään ${NOPPA_RAJA}.`)}</Kehote>
      <div className="grid place-items-center font-display text-8xl font-extrabold text-accent matala:text-6xl">{summa}</div>
      <div className="flex min-h-16 flex-1 flex-wrap content-start justify-center gap-2">{nopat.slice(0, n).map((x, i) => <span key={i}>{noppa(x)}</span>)}</div>
      {!lukittu && (
        <div className="grid gap-3">
          <Nappi disabled={!c.canAnswer || summa >= NOPPA_RAJA} onClick={heita} className="min-h-20 !text-xl matala:min-h-14">Heitä noppaa</Nappi>
          <Nappi paa disabled={!c.canAnswer || !n} onClick={() => c.send(n)}>Lukitse {summa}</Nappi>
        </div>
      )}
    </>
  );
}

function Silmat({ c, lapsi }: Osa) {
  const [n, setN] = useState(typeof c.sent === 'number' ? c.sent : 25);
  if (lapsi)
    return (
      <>
        <Kehote>Montako olentoa pimeässä oli?</Kehote>
        <div className="grid gap-3">{(c.view.vaihtoehdot as number[]).map((x) => <Nappi key={x} disabled={!c.canAnswer} valittu={c.sent === x} onClick={() => c.send(x)} className="min-h-20 !text-4xl">{x}</Nappi>)}</div>
      </>
    );
  const aseta = (x: number) => setN(Math.max(0, Math.min(99, x)));
  return (
    <>
      <Kehote>Montako olentoa pimeässä oli?</Kehote>
      <div className="grid place-items-center font-display text-8xl font-extrabold text-accent matala:text-6xl">{n}</div>
      <input type="range" min={0} max={60} value={Math.min(n, 60)} disabled={!c.canAnswer} onChange={(e) => aseta(Number(e.target.value))} aria-label="Säädä arviota" className="h-12 w-full accent-[var(--color-accent)]" />
      <div className="grid grid-cols-2 gap-2"><Nappi disabled={!c.canAnswer} onClick={() => aseta(n - 1)}>−1</Nappi><Nappi disabled={!c.canAnswer} onClick={() => aseta(n + 1)}>+1</Nappi></div>
      <Nappi paa disabled={!c.canAnswer} onClick={() => c.send(n)}>Lukitse {n}</Nappi>
    </>
  );
}

export function Saannot({ c }: { c: LeiriCtx }) {
  const [x, setX] = useState<number[]>(Array.isArray(c.sent) ? (c.sent as number[]) : []);
  return (
    <>
      <ol className="grid gap-1 text-base leading-snug font-semibold matala:text-sm">{(c.view.saannot as string[]).map((s, i) => <li key={s}><b className="text-accent">{i + 1}.</b> {s}</li>)}</ol>
      <div className="grid grid-cols-3 gap-2">
        {(c.view.ruudut as { e: string; n: string; luku: number }[]).map((r, i) => (
          <Nappi key={r.n} aria-label={`${r.luku}: ${r.n}`} disabled={!c.canAnswer} valittu={x.includes(i)} onClick={() => setX(x.includes(i) ? x.filter((y) => y !== i) : [...x, i])} className="relative min-h-24 !px-1 matala:min-h-16"><Ikoni n={r.e} className="h-12 w-12 matala:h-9 matala:w-9" /><span className="absolute top-1 left-2 font-display text-xl font-extrabold">{r.luku}</span></Nappi>
        ))}
      </div>
      <Nappi paa disabled={!c.canAnswer || !x.length} onClick={() => c.send(x)}>Lukitse ruudut</Nappi>
    </>
  );
}

export function Sana({ c, luovuta = 'Emme keksi' }: { c: LeiriCtx; luovuta?: string }) {
  const kirjaimet = [...(c.view.kirjaimet as string)];
  const [x, setX] = useState<number[]>([]);
  const sana = x.map((i) => kirjaimet[i]).join('');
  return (
    <>
      <Kehote>Vihje: {c.view.vihje}</Kehote>
      <div className="grid min-h-16 place-items-center rounded-xl bg-paperi px-3 font-display text-3xl font-extrabold tracking-widest text-muste">{sana || (typeof c.sent === 'string' && c.sent) || '…'}</div>
      <div className="grid grid-cols-4 gap-2">
        {kirjaimet.map((k, i) => <Nappi key={i} disabled={!c.canAnswer || x.includes(i)} onClick={() => setX([...x, i])} className="min-h-16 !px-1 !text-3xl matala:min-h-12">{k}</Nappi>)}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Nappi disabled={!c.canAnswer || !x.length} onClick={() => setX(x.slice(0, -1))}>Kumoa</Nappi>
        <Nappi disabled={!c.canAnswer} valittu={c.sent === ''} onClick={() => c.send('')}>{luovuta}</Nappi>
      </div>
      <Nappi paa disabled={!c.canAnswer || x.length !== kirjaimet.length} onClick={() => c.send(sana)}>Lukitse sana</Nappi>
    </>
  );
}

export function Viesti({ c, otsikko = 'Mitä viestissä luki?' }: { c: LeiriCtx; otsikko?: string }) {
  const [x, setX] = useState(typeof c.sent === 'string' ? c.sent : '');
  return (
    <>
      <Kehote>{otsikko}</Kehote>
      <textarea value={x} onChange={(e) => setX(e.target.value.replace(/\n/g, ' ').slice(0, 60))} maxLength={60} rows={3} aria-label="Viesti muistista" disabled={!c.canAnswer} autoComplete="off" className="rounded-xl bg-paperi p-4 text-xl font-bold text-muste shadow-xl" />
      <p className="text-center text-white/75">Pienet kirjoitusvirheet eivät haittaa.</p>
      <Nappi paa disabled={!c.canAnswer || !x.trim()} onClick={() => c.send(x.trim())}>Lukitse viesti</Nappi>
    </>
  );
}

/** Loppujuoksu: valitaan kaikki aiheeseen sopivat. Vastaus on bittikartta, sillä tyhjä lista katoaisi matkalla. */
export function JuoksuPlayer({ c, lapsi }: Osa) {
  const a = c.view[lapsi ? 'kids' : 'adults'] as Juoksuaihe;
  const karki = c.view.karki === c.me.team;
  const items = karki ? a.items.slice(0, 2) : a.items;
  const [x, setX] = useState(typeof c.sent === 'number' ? c.sent : 0);
  return (
    <>
      <Kehote>{a.prompt}</Kehote>
      <p className="text-center text-white/80">{karki ? 'Olette kärjessä, joten näette vain kaksi vaihtoehtoa. ' : ''}Valitkaa kaikki, jotka sopivat.</p>
      {lapsi && <Kuuntele text={`Lapset: ${lapsenAihe(a)}`} />}
      <div className="grid flex-1 content-center gap-3">
        {items.map((k, i) => (
          <Nappi key={k.n} disabled={!c.canAnswer} valittu={!!(x & (1 << i))} onClick={() => setX(x ^ (1 << i))} className="min-h-20 gap-4 matala:min-h-14">{k.e && <Ikoni n={k.e} className="h-14 w-14 shrink-0 matala:h-10 matala:w-10" />}<span>{k.n}</span></Nappi>
        ))}
      </div>
      <Nappi paa disabled={!c.canAnswer} onClick={() => c.send(x)}>{x ? 'Lukitse valinnat' : 'Lukitse: mikään ei sovi'}</Nappi>
    </>
  );
}
