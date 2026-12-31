import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ARKKUJA, juhlakysymys, KAAPPEJA, KAATO_ENINTAAN, kokeenOhje, lapsenAihe, lastenJuhlakysymys, NOPPA_RAJA, noppasumma, type Juoksuaihe, type KoeLaji, type Kuva as Tavara } from '@halina/engine';
import { kokeenKesto } from './kokeet.tsx';
import { Avainkuva, Juhlija, Lukko } from './leikkikuvat.tsx';
import { Kuva, LEPAKKO, omaKuva, PIILOKUVAT } from './kuvat.tsx';
import { Ikoni, Muki, Nappi, Noppa } from './osat.tsx';
import { Iso, Kehote, Kuuntele, Merkki, useAjanLoppu, type LeiriCtx } from './puhelinosat.tsx';

/** Kummitusmökin leikit ja loppujuoksu puhelimessa. */

const KIRJAIMET = 'ABCDEFGHI';
interface Osa { c: LeiriCtx; lapsi: boolean }

/** Huoneen tulos: miten kävi itselle, miten tiimille ja mitä seuraavaksi. */
export function Huonetulos({ c }: { c: LeiriCtx }) {
  const v = c.view;
  const t = c.me.team ?? '';
  const lista = (x: unknown) => ((x ?? []) as string[]);
  const itse = lista(v.tiesivat).includes(c.uid);
  const ok = lista(v.oikein).includes(t);
  const n = (v.liikkui ?? {})[t] as number | undefined;
  const viimeinen = v.index + 1 >= v.total;
  const jatko = !ok
    ? `Ette menetä mitään. ${viimeinen ? 'Loppujuoksussa voi vielä ottaa muut kiinni!' : 'Seuraavassa huoneessa on uusi yritys!'}`
    : v.yksin === t ? (n ? `Vain te onnistuitte: ${n === 1 ? 'yksi askel' : `${n} askelta`} rauhassa!` : 'Vain te onnistuitte ja olette jo ulko-ovella. Se on vielä lukossa.') : 'Seuraavaksi valitsette, montako askelta otatte.';
  return (
    <div className="flex flex-col items-center gap-2 text-center text-2xl leading-tight font-bold matala:text-xl">
      {!ok && <Kuva n="kummitus-nappaa" ikoni="ghost" className="h-28 w-auto matala:h-16" ikoniin="h-16 w-16" />}
      {!ok ? 'Kummitus pyysi teidät vielä leikkimään.' : itse ? 'Onnistui!' : 'Tiimi pelasti sinut!'}
      <div className="text-lg leading-snug font-normal matala:text-base">{!ok && itse ? 'Sinä onnistuit, mutta tiimistä liian harva. ' : ok && !itse ? 'Ainakin puolet tiimistä onnistui. ' : ''}{jatko}</div>
    </div>
  );
}

/** Leikki: napit aukeavat, kun television esitys on ohi. */
export function KoePlayer({ c, lapsi }: Osa) {
  const v = c.view;
  const laji = v.laji as KoeLaji;
  const kesto = kokeenKesto(v);
  const [auki, setAuki] = useState(kesto === 0);
  useEffect(() => {
    const id = setTimeout(() => setAuki(true), kesto);
    return () => clearTimeout(id);
  }, [kesto]);
  const ika = lapsi ? 'kids' : 'adults';
  const o = kokeenOhje({ laji, pituus: v.pituus, ehto: v.ehto });
  const ohje = o.yhdessa ?? (lapsi ? o.kids : o.adults)!;
  if (!auki) return <Iso><Merkki n="eye-target" />Katsokaa televisiota tarkasti!<div className="text-lg font-normal">{ohje}</div>{laji === 'kaapit' && !lapsi && <div className="flex flex-wrap justify-center gap-2 text-base">{(v.haettavat as Tavara[]).map((x) => <span key={x.e} className="flex items-center gap-2 rounded-xl bg-black/35 px-3 py-1"><Ikoni n={x.e} className="h-8 w-8" />{x.n}</span>)}</div>}{lapsi && <Kuuntele text={`Lapset: ${ohje}`} />}</Iso>;
  switch (laji) {
    case 'arkku': return <Arkut c={c} lapsi={lapsi} />;
    case 'polku': return <Polku c={c} lapsi={lapsi} />;
    case 'lepakot':
      return (
        <>
          <Kehote>{lapsi ? 'Montako hiirtä juoksi ohi?' : 'Montako lepakkoa jäi mökkiin?'}</Kehote>
          <Kuva n={lapsi ? 'hiiri' : 'lepakko'} ikoni={lapsi ? 'mouse' : 'bat'} className={`mx-auto w-40 matala:w-28 ${lapsi ? '' : LEPAKKO}`} ikoniin="mx-auto h-20 w-20" />
          <div className="grid grid-cols-2 gap-3">
            {(v.vaihtoehdot[ika] as number[]).map((n) => <Nappi key={n} disabled={!c.canAnswer} valittu={c.sent === n} onClick={() => c.send(n)} className="min-h-20 !text-4xl">{n}</Nappi>)}
          </div>
        </>
      );
    case 'kaapit': return <Kaapit c={c} lapsi={lapsi} />;
    case 'piilo': return <Piilo c={c} />;
    case 'kaato': return <Kaato c={c} lapsi={lapsi} />;
    case 'varjo': return lapsi
      ? <><Kehote>Mikä näistä näkyy varjossa?</Kehote><Kuuntele text={`Lapset: ${ohje}`} /><Kuvavalinta c={c} kuvat={v.vaihtoehdot.kids} montako={1} sarakkeita={2} /></>
      : <><Kehote>{`Valitkaa varjosta ${v.osat.length} kuvaa.`}</Kehote><Kuvavalinta c={c} kuvat={v.vaihtoehdot.adults} montako={v.osat.length} sarakkeita={3} /></>;
    case 'langat': return lapsi
      ? <><Kehote>Mitä ison kummituksen langan päässä on?</Kehote><Kuuntele text={`Lapset: ${ohje}`} /><Kuvavalinta c={c} kuvat={v.paat} montako={1} sarakkeita={2} /></>
      : <><Kehote>Mitkä kaksi ovat kummitusten lankojen päissä?</Kehote><Kuvavalinta c={c} kuvat={v.paat} montako={2} sarakkeita={2} /></>;
    case 'juhlat':
      return (
        <>
          <Kehote>{lapsi ? lastenJuhlakysymys(v.ehto.kids) : juhlakysymys(v.ehto.adults)}</Kehote>
          {lapsi && <><Juhlija asut={[v.ehto.kids]} className="mx-auto h-40 matala:h-24" /><Kuuntele text={`Lapset: ${ohje}`} /></>}
          <div className={`grid gap-3 ${lapsi ? 'grid-cols-2' : 'grid-cols-3'}`}>
            {(v.vaihtoehdot[ika] as number[]).map((n) => <Nappi key={n} disabled={!c.canAnswer} valittu={c.sent === n} onClick={() => c.send(n)} className="min-h-20 !text-4xl">{n}</Nappi>)}
          </div>
        </>
      );
    case 'avain':
      return (
        <>
          <Kehote>Mikä avain sopii lukkoon?</Kehote>
          <Lukko rajaa lukko={v.lukko} className="mx-auto h-24 matala:h-16" />
          {lapsi && <Kuuntele text={o.yhdessa!} />}
          <div className="grid grid-cols-2 gap-2.5">
            {(v.vaihtoehdot[ika] as number[][]).map((h, i) => <Nappi key={i} aria-label={`Avain ${i + 1}`} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)} className="min-h-24 !px-2 matala:min-h-16"><Avainkuva hampaat={h} className="h-auto w-full" /></Nappi>)}
          </div>
        </>
      );
    case 'silmat': return <Silmat c={c} lapsi={lapsi} />;
    case 'purkki':
      return (
        <>
          <Kehote>Otatteko viimeisen piparin?</Kehote>
          <p className="text-center text-white/85">Jos kukaan ei ota, kaikki onnistuvat. Jos vain osa ottaa, vain ottajat onnistuvat. Jos kaikki ottavat, kukaan ei onnistu.</p>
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

/** Kuvia vaihtoehtoina. Yksi valinta lähtee heti, useampi vasta lukitsemalla. */
function Kuvavalinta({ c, kuvat, montako, sarakkeita }: { c: LeiriCtx; kuvat: readonly Tavara[]; montako: number; sarakkeita: 2 | 3 }) {
  const [x, setX] = useState<number[]>(Array.isArray(c.sent) ? (c.sent as number[]) : []);
  const paina = (i: number) => (montako === 1 ? c.send(i) : setX(x.includes(i) ? x.filter((y) => y !== i) : [...x, i].slice(-montako)));
  return (
    <>
      <div className={`grid gap-2 ${sarakkeita === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {kuvat.map((k, i) => <Nappi key={k.e} disabled={!c.canAnswer} valittu={montako === 1 ? c.sent === i : x.includes(i)} onClick={() => paina(i)} className="min-h-24 flex-col !gap-1 !px-1 !text-sm matala:min-h-16"><Ikoni n={k.e} className={montako === 1 ? 'h-16 w-16 matala:h-10 matala:w-10' : 'h-12 w-12 matala:h-8 matala:w-8'} />{k.n}</Nappi>)}
      </div>
      {montako > 1 && <Nappi paa disabled={!c.canAnswer || x.length !== montako} onClick={() => c.send(x)}>Lukitse valinnat</Nappi>}
    </>
  );
}

/** Lapsi näyttää kummituksen kaapin, aikuinen yhden tavaran paikan kerrallaan. */
function Kaapit({ c, lapsi }: Osa) {
  const haettavat = c.view.haettavat as Tavara[];
  const [x, setX] = useState<number[]>(Array.isArray(c.sent) ? (c.sent as number[]) : []);
  const nyt = haettavat[x.length];
  return (
    <>
      <Kehote>{lapsi ? 'Missä kaapissa kummitus on?' : nyt ? `Missä kaapissa on ${nyt.n.toLowerCase()}?` : 'Ovatko tavarat oikein?'}</Kehote>
      {!lapsi && <div className="flex justify-center gap-2">{haettavat.map((t, i) => <span key={t.e} className={`grid place-items-center rounded-xl px-2 py-1 ${i === x.length ? 'bg-accent text-muste' : 'bg-white/14'}`}><Ikoni n={t.e} className="h-9 w-9" /><span className="font-display text-xl leading-none font-extrabold">{i < x.length ? x[i] + 1 : '?'}</span></span>)}</div>}
      <div className="grid grid-cols-3 gap-2.5">
        {Array.from({ length: KAAPPEJA }, (_, i) => {
          const k = lapsi ? -1 : x.indexOf(i);
          return (
            <Nappi key={i} aria-label={`Kaappi ${i + 1}`} disabled={!c.canAnswer || (!lapsi && k < 0 && !nyt)} valittu={lapsi ? c.sent === i : k >= 0} onClick={() => (lapsi ? c.send(i) : setX(k < 0 ? [...x, i] : x.slice(0, k)))} className={`relative min-h-24 matala:min-h-16 ${omaKuva('kaappi') ? '!py-1' : ''}`}>
              {k >= 0 ? <Ikoni n={haettavat[k].e} className="h-14 w-14 matala:h-10 matala:w-10" /> : omaKuva('kaappi') ? <Kuva n="kaappi" ikoni="" className="h-24 matala:h-14" /> : null}
              <span className="absolute top-1 left-2 font-display text-2xl font-extrabold">{i + 1}</span>
            </Nappi>
          );
        })}
      </div>
      {!lapsi && <Nappi paa disabled={!c.canAnswer || !!nyt} onClick={() => c.send(x)}>Lukitse kaapit</Nappi>}
    </>
  );
}

function Piilo({ c }: { c: LeiriCtx }) {
  return (
    <>
      <Kehote>Mihin piiloudutte? Älkää kertoko muille!</Kehote>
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
export function Noppapeli({ c, ohje, noppa = (x) => <Noppa n={x} className="h-14 w-14 matala:h-10 matala:w-10" /> }: { c: LeiriCtx; ohje: string; noppa?: (n: number) => ReactNode }) {
  const nopat = (c.secret?.nopat ?? []) as number[];
  const lukittu = typeof c.sent === 'number';
  const [n, setN] = useState(lukittu ? (c.sent as number) : 0);
  const summa = noppasumma(nopat, n);
  useAjanLoppu(c, n || undefined);
  const heita = () => {
    setN(n + 1);
    // 21 tai enemmän päättää pelin heti
    if (noppasumma(nopat, n + 1) >= NOPPA_RAJA) c.send(n + 1);
  };
  return (
    <>
      <Kehote>{summa > NOPPA_RAJA ? 'Yli meni!' : lukittu ? 'Tulos on lukittu.' : ohje}</Kehote>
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
  useAjanLoppu(c, x.length ? x : undefined);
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
  useAjanLoppu(c, x.length === kirjaimet.length ? sana : undefined);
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
  useAjanLoppu(c, x.trim() || undefined);
  return (
    <>
      <Kehote>{otsikko}</Kehote>
      <textarea value={x} onChange={(e) => setX(e.target.value.replace(/\n/g, ' ').slice(0, 60))} maxLength={60} rows={3} aria-label="Viesti muistista" disabled={!c.canAnswer} autoComplete="off" className="rounded-xl bg-paperi p-4 text-xl font-bold text-muste shadow-xl" />
      <p className="text-center text-white/75">Pienet kirjoitusvirheet eivät haittaa.</p>
      <Nappi paa disabled={!c.canAnswer || !x.trim()} onClick={() => c.send(x.trim())}>Lukitse viesti</Nappi>
    </>
  );
}

/** Loppujuoksu: valitaan aiheeseen sopivat, väärä valinta vie taaksepäin. Vastaus on bittikartta, sillä tyhjä lista katoaisi matkalla. */
export function JuoksuPlayer({ c, lapsi }: Osa) {
  const a = c.view[lapsi ? 'kids' : 'adults'] as Juoksuaihe;
  const karki = c.view.karki === c.me.team;
  const items = karki ? a.items.slice(0, 2) : a.items;
  const [x, setX] = useState(typeof c.sent === 'number' ? c.sent : 0);
  return (
    <>
      <Kehote>{a.prompt}</Kehote>
      <p className="text-center text-white/80">{karki ? 'Olette kärjessä, joten näette vain kaksi vaihtoehtoa. ' : ''}Oikea valinta on askel eteenpäin, väärä taaksepäin.</p>
      {lapsi && <Kuuntele text={`Lapset: ${lapsenAihe(a)}`} />}
      <div className="grid flex-1 content-center gap-3">
        {items.map((k, i) => (
          <Nappi key={k.n} disabled={!c.canAnswer} valittu={!!(x & (1 << i))} onClick={() => setX(x ^ (1 << i))} className="min-h-20 gap-4 matala:min-h-14">{k.e && <Ikoni n={k.e} className="h-14 w-14 shrink-0 matala:h-10 matala:w-10" />}<span>{k.n}</span></Nappi>
        ))}
      </div>
      <Nappi paa disabled={!c.canAnswer} onClick={() => c.send(x)}>{x ? 'Lukitse valinnat' : 'Lukitse ilman valintoja'}</Nappi>
    </>
  );
}
