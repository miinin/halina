import { useEffect, useState, type ReactNode } from 'react';
import type { Kuva, Team } from '@halina/engine';
import type { PlayerRow } from '../lib/shared.ts';
import { speak } from '../lib/speech.ts';
import { Icon } from '../components/icons.tsx';
import { kokeenKesto } from './kummitus.tsx';
import { Ikoni, Kartta, karttaPiste, Lause, leiritOf, Mittari, Nappi, Nasta, Paita, Piirros, Piirtoalusta, Nousu } from './osat.tsx';

type V = Record<string, any>;
export interface LeiriCtx {
  uid: string;
  me: PlayerRow;
  players: Record<string, PlayerRow>;
  view: V;
  teams: Team[];
  secret: V | null;
  /** tämän laitteen vuoro vastata */
  minun: boolean;
  canAnswer: boolean;
  sent: unknown;
  send: (v: unknown) => void;
  error: string | null;
}

const Iso = ({ children }: { children: ReactNode }) => <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center text-2xl font-bold">{children}</div>;
/** Tilannetta kuvaava iso merkki. */
const Merkki = ({ n }: { n: string }) => <span className="kortti grid h-28 w-28 place-items-center !rounded-full matala:h-20 matala:w-20"><Ikoni n={n} className="h-16 w-16 matala:h-12 matala:w-12" /></span>;
const Kehote = ({ children }: { children: ReactNode }) => <h2 className="text-center text-xl leading-tight font-black text-balance">{children}</h2>;
/** Laite lukee tekstin ääneen: lapsille, jotka eivät vielä lue. */
const Kuuntele = ({ text }: { text: string }) => (
  <button type="button" onClick={() => speak(text, true)} className="mx-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-white/12 px-4 font-semibold matala:min-h-9 matala:text-sm">
    <Icon.sound /> Kuuntele
  </button>
);

/** Paitapajan piirustusaihe. Laite saa muutaman aiheen; seuraavan saa napista. */
function PaitaAihe({ aiheet, lapsi }: { aiheet?: { aihe: string; pic: string }[]; lapsi: boolean }) {
  const [i, setI] = useState(0);
  if (!aiheet?.length) return <Kehote>Piirtäkää paitaan mitä haluatte</Kehote>;
  const a = aiheet[i % aiheet.length];
  const nappi = 'grid min-h-11 shrink-0 place-items-center rounded-xl bg-white/12 px-3 text-sm font-bold matala:min-h-10';
  return (
    <div className="flex items-center gap-2 rounded-2xl bg-black/30 p-2 pl-3">
      <Ikoni n={a.pic} className="h-10 w-10 text-accent matala:hidden" />
      <div className="min-w-0 flex-1">
        <div className="text-xs font-semibold text-white/70">Piirtäkää paitaan</div>
        <div className="text-lg leading-tight font-black text-balance" aria-live="polite">{a.aihe}</div>
      </div>
      {lapsi && (
        <button type="button" aria-label="Kuuntele aihe" onClick={() => speak(`Piirtäkää paitaan: ${a.aihe}`, true)} className={nappi}>
          <Icon.sound />
        </button>
      )}
      {aiheet.length > 1 && (
        <button type="button" aria-label="Toinen aihe" onClick={() => setI(i + 1)} className={nappi}>
          Vaihda
        </button>
      )}
    </div>
  );
}

/** Leiripelien puhelinnäkymä. Kaikki toimii ilman kirjoittamista, kun leiri on lasten. */
export function LeiriPlayer(c: LeiriCtx) {
  return (
    <div className="flex flex-1 flex-col gap-4 matala:gap-2.5">
      <Vaihe {...c} />
      {c.error && <p className="rounded-xl bg-bad/25 p-3 text-center font-bold">{c.error}</p>}
      {c.minun && c.sent !== undefined && c.sent !== null && !c.error && <p className="text-center font-semibold text-good">Lähetetty. Voitte vielä vaihtaa.</p>}
    </div>
  );
}

function Kuvanapit({ c, options, pics, cols = 2 }: { c: LeiriCtx; options: string[]; pics?: string[]; cols?: 1 | 2 }) {
  return (
    <div className={`grid flex-1 content-center gap-3 matala:gap-2 ${cols === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
      {options.map((o, i) => (
        <Nappi key={i} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)} className={pics ? 'min-h-28 flex-col matala:min-h-16 matala:flex-row matala:!gap-2 matala:!px-2 matala:text-left matala:!text-base' : 'min-h-16 matala:min-h-12'}>
          {pics && <Ikoni n={pics[i]} className="h-16 w-16 shrink-0 matala:h-9 matala:w-9" />}
          <span>{o}</span>
        </Nappi>
      ))}
    </div>
  );
}

/** Teksti kirjoittamalla tai valmiista paloista (lapset). Palan voi valita yhdellä painalluksella. */
/** Kirjoitettaessa näkyy jo lopullinen asu: ensimmäinen kirjain isolla, muut pienellä. */
const samaAsu = (s: string) => {
  const x = s.replace(/^\s+/, '').toLocaleLowerCase('fi');
  return x.charAt(0).toLocaleUpperCase('fi') + x.slice(1);
};

function Tekstikentta({ c, max, vihje, muotoile = false }: { c: LeiriCtx; max: number; vihje: string; muotoile?: boolean }) {
  const [text, setText] = useState(typeof c.sent === 'string' ? c.sent : '');
  const palat = (c.secret?.palat ?? []) as string[];
  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (text.trim()) c.send(text.trim());
      }}
    >
      {palat.length > 0 && (
        <>
          <p className="text-center text-white/75">Valitkaa valmis tai keksikää oma. Näppäimistön mikrofonilla voi sanella.</p>
          <div className="grid grid-cols-2 gap-2">
            {palat.map((p) => (
              <Nappi key={p} disabled={!c.canAnswer} valittu={c.sent === p} onClick={() => { setText(p); speak(p, true); c.send(p); }} className="min-h-16 !text-base">
                {p}
              </Nappi>
            ))}
          </div>
        </>
      )}
      <input
        value={text}
        onChange={(e) => setText((muotoile ? samaAsu(e.target.value) : e.target.value).slice(0, max))}
        maxLength={max}
        placeholder={vihje}
        aria-label={vihje}
        disabled={!c.canAnswer}
        autoComplete="off"
        className="h-16 rounded-xl bg-paperi px-4 text-xl font-bold text-muste shadow-xl"
      />
      <button type="submit" disabled={!c.canAnswer || !text.trim()} className="min-h-14 nappi rounded-2xl bg-accent text-xl font-bold text-muste disabled:opacity-40">
        Lähetä
      </button>
    </form>
  );
}

function Numero({ c }: { c: LeiriCtx }) {
  // lapsilla on kapeampi haarukka: arvaus tehdään sen sisältä
  const haarukka = c.secret?.haarukka as [number, number] | undefined;
  const min = haarukka?.[0] ?? 0;
  const max = haarukka?.[1] ?? (c.view.max as number);
  const [n, setN] = useState(typeof c.sent === 'number' ? c.sent : Math.round((min + max) / 2));
  const aseta = (x: number) => setN(Math.max(min, Math.min(haarukka ? max : 1e9, Math.round(x) || 0)));
  const vali = max - min;
  const askel = vali >= 1000 ? [1, 10, 100] : vali >= 40 ? [1, 10] : [1];
  return (
    <div className="flex flex-1 flex-col justify-center gap-5 matala:gap-2.5">
      <Kehote>{c.view.prompt}</Kehote>
      <Kuuntele text={c.view.prompt} />
      {/* pitkä yksikkö rivittyy luvun alle eikä työnny ruudun yli */}
      <label className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-2xl font-bold">
        {/* lapset valitsevat liukusäätimellä ja napeilla: kirjoittaessa luku ei saa hyppiä rajoille */}
        <input
          type="number" inputMode="numeric" min={min} value={n} disabled={!c.canAnswer} readOnly={!!haarukka} onChange={(e) => aseta(Number(e.target.value))} aria-label="Arvaus"
          className="h-20 w-44 max-w-full rounded-xl bg-paperi text-center font-display text-4xl font-extrabold text-muste shadow-xl matala:h-14 matala:text-3xl"
        />
        <span className="min-w-0 break-words">{c.view.unit}</span>
      </label>
      {haarukka && <p className="text-center text-lg font-semibold">Luku on välillä {min.toLocaleString('fi-FI')}–{max.toLocaleString('fi-FI')}</p>}
      <input type="range" min={min} max={max} value={Math.max(min, Math.min(n, max))} disabled={!c.canAnswer} onChange={(e) => aseta(Number(e.target.value))} aria-label="Säädä arvausta" className="h-12 w-full accent-[var(--color-accent)] matala:h-9" />
      {/* kuusi nappia ei mahdu kapeaan puhelimeen yhdelle riville: miinukset ja plussat omille riveilleen */}
      <div className={askel.length > 2 ? 'grid grid-cols-3 gap-2' : 'flex justify-center gap-2'}>
        {[...askel.map((a) => -a).reverse(), ...askel].map((a) => (
          <Nappi key={a} disabled={!c.canAnswer} onClick={() => aseta(n + a)} className="min-w-12 flex-1 !px-1">{a > 0 ? `+${a.toLocaleString('fi-FI')}` : `−${(-a).toLocaleString('fi-FI')}`}</Nappi>
        ))}
      </div>
      <Nappi paa disabled={!c.canAnswer} onClick={() => c.send(n)}>Lukitse {n.toLocaleString('fi-FI')}</Nappi>
    </div>
  );
}

function Karttavastaus({ c }: { c: LeiriCtx }) {
  const [at, setAt] = useState<[number, number] | null>(Array.isArray(c.sent) ? (c.sent as [number, number]) : null);
  const [zoom, setZoom] = useState(1);
  const color = leiritOf(c.teams)[c.me.team ?? '']?.color ?? '#fff';
  const alueet = c.secret?.alueet as [number, number][] | undefined;
  const map = c.view.map as string;
  // Suomen kartta on pystymallinen: korkeus sovitetaan ruutuun, jotta napit jäävät näkyviin
  const pysty = map === 'suomi' ? `mx-auto ${alueet ? 'h-[clamp(10rem,calc(100dvh-26rem),20rem)]' : 'h-[clamp(11rem,calc(100dvh-21rem),24rem)]'}` : 'w-full';
  if (alueet) {
    const varit = ['#ffb931', '#ff7f95', '#58cbe0'];
    return (
      <div className="flex flex-1 flex-col justify-center gap-3 matala:gap-2">
        <Ikoni n={c.view.pic} className="mx-auto h-14 w-14 matala:h-9 matala:w-9" />
        <Kehote>Missä on {c.view.name}?</Kehote>
        <p className="text-center text-lg matala:text-base matala:leading-snug">Valitkaa oikea alue: A, B vai C?</p>
        <Kuuntele text={`Missä on ${c.view.name}? Valitkaa A, B tai C.`} />
        <Kartta map={map} className={pysty}>
          {alueet.map((a, i) => {
            const [x, y] = karttaPiste(map, a);
            const r = map === 'suomi' ? 62 : 46;
            const valittu = Array.isArray(c.sent) && (c.sent as number[])[0] === a[0] && (c.sent as number[])[1] === a[1];
            return (
              <g key={i} onClick={() => c.canAnswer && c.send(a)} className="cursor-pointer">
                <circle cx={x} cy={y} r={r} fill={varit[i]} fillOpacity={valittu ? 0.95 : 0.6} stroke="#fff" strokeWidth={valittu ? 10 : 4} />
                <text x={x} y={y + r * 0.35} textAnchor="middle" fontSize={r} fontWeight="900" fill="#12222e">{'ABC'[i]}</text>
              </g>
            );
          })}
        </Kartta>
        <div className="grid grid-cols-3 gap-2">
          {alueet.map((a, i) => (
            <Nappi key={i} color={varit[i]} disabled={!c.canAnswer} valittu={Array.isArray(c.sent) && (c.sent as number[])[0] === a[0]} onClick={() => c.send(a)}>{'ABC'[i]}</Nappi>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-1 flex-col justify-center gap-3 matala:gap-2">
      <Ikoni n={c.view.pic} className="mx-auto h-14 w-14 matala:h-9 matala:w-9" />
      <Kehote>Missä on {c.view.name}?</Kehote>
      <p className="text-center text-white/75 matala:text-sm">Napauttakaa karttaa. Tarkentakaa plussalla.</p>
      <Kartta map={map} zoom={zoom} center={at} onPick={c.canAnswer ? setAt : undefined} className={pysty}>
        {at && <Nasta map={map} at={at} color={color} r={(map === 'suomi' ? 22 : 26) / zoom} />}
      </Kartta>
      <div className="grid grid-cols-[auto_auto_1fr] gap-2">
        <Nappi disabled={!at || zoom <= 1} onClick={() => setZoom(zoom / 2)} aria-label="Loitonna">−</Nappi>
        <Nappi disabled={!at || zoom >= 8} onClick={() => setZoom(zoom * 2)} aria-label="Lähennä">+</Nappi>
        <Nappi paa disabled={!c.canAnswer || !at} onClick={() => c.send(at)}>Lukitse paikka</Nappi>
      </div>
    </div>
  );
}

function Yhdista({ c }: { c: LeiriCtx }) {
  const kuvat = (c.secret?.kuvat ?? []) as { id: string; kuva: string }[];
  const tekstit = (c.secret?.tekstit ?? []) as { id: string; text: string }[];
  const [d, setD] = useState(kuvat[0]?.id);
  const [s, setS] = useState(tekstit[0]?.id);
  const k = kuvat.find((x) => x.id === d);
  const x = tekstit.find((y) => y.id === s);
  return (
    <div className="flex flex-col gap-3 matala:gap-2">
      {k && x && <Paita kuva={k.kuva} text={x.text} className="mx-auto h-[clamp(7rem,24dvh,14rem)]" />}
      <div className="grid grid-cols-4 gap-2">
        {kuvat.map((y) => (
          <button key={y.id} type="button" aria-label="Kuva" aria-pressed={d === y.id} onClick={() => setD(y.id)} className={`rounded-xl ${d === y.id ? 'ring-4 ring-accent' : ''}`}>
            <Piirros kuva={y.kuva} className="w-full" />
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {tekstit.map((y) => (
          <Nappi key={y.id} valittu={s === y.id} className="min-h-12 !px-2 !text-base" onClick={() => { setS(y.id); if (leiritOf(c.teams)[c.me.team ?? '']?.level === 'kids') speak(y.text, true); }}>{y.text}</Nappi>
        ))}
      </div>
      {/* valintoja voi olla paljon: tallennusnappi pysyy aina näkyvissä ruudun alareunassa */}
      <div className="sticky bottom-[var(--alapalkki,0px)] -mx-1 bg-gradient-to-t from-black/60 to-transparent px-1 pt-3 pb-1">
        <Nappi paa disabled={!c.canAnswer || !d || !s} onClick={() => c.send({ d, s })} className="w-full">Tämä paita!</Nappi>
      </div>
    </div>
  );
}

function Mittariarvaus({ c }: { c: LeiriCtx }) {
  const [n, setN] = useState(typeof c.sent === 'number' ? c.sent : 50);
  const color = leiritOf(c.teams)[c.me.team ?? '']?.color ?? '#fff';
  return (
    <div className="flex flex-1 flex-col justify-center gap-6 matala:gap-3">
      <div className="kortti p-5 text-center text-2xl font-extrabold matala:p-3 matala:text-xl">{c.view.vihje || 'Kuunnelkaa vihje!'}</div>
      <Kuuntele text={`${c.view.vihje ? `Vihje on ${c.view.vihje}. ` : ''}Onko se lähempänä: ${c.view.ala} vai ${c.view.yla}?`} />
      <Mittari ala={c.view.ala} yla={c.view.yla} viisarit={[{ n, color }]} />
      <input type="range" min={0} max={100} value={n} disabled={!c.canAnswer} onChange={(e) => setN(Number(e.target.value))} aria-label="Siirrä merkkiä" className="h-14 w-full accent-[var(--color-accent)]" />
      <Nappi paa disabled={!c.canAnswer} onClick={() => c.send(n)}>Lukitse kohta</Nappi>
    </div>
  );
}

/** Saunamittarin tavarakierros: tavara asteikolle. */
function Keskitie({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const [n, setN] = useState(typeof c.sent === 'number' ? c.sent : 50);
  const color = leiritOf(c.teams)[c.me.team ?? '']?.color ?? '#fff';
  const v = c.view;
  return (
    <div className="flex flex-1 flex-col justify-center gap-4 matala:gap-2.5">
      <div className="kortti flex items-center justify-center gap-4 p-4 text-2xl font-extrabold matala:p-2.5 matala:text-xl"><Ikoni n={v.esine.e} className="h-14 w-14 matala:h-10 matala:w-10" />{v.esine.n}</div>
      {lapsi && <Kuuntele text={`${v.esine.n}. Onko se enemmän ${v.ala} vai ${v.yla}?`} />}
      <Mittari ala={v.ala} yla={v.yla} viisarit={[{ n, color }]} />
      <input type="range" min={0} max={100} value={n} disabled={!c.canAnswer} onChange={(e) => setN(Number(e.target.value))} aria-label="Siirrä merkkiä" className="h-14 w-full accent-[var(--color-accent)]" />
      <p className="text-center text-white/75">Osukaa sinne, minne muutkin.</p>
      <Nappi paa disabled={!c.canAnswer} onClick={() => c.send(n)}>Lukitse kohta</Nappi>
    </div>
  );
}

/** Kummitusmökin koe: napit aukeavat, kun television esitys on ohi. */
function Koe({ c }: { c: LeiriCtx }) {
  const v = c.view;
  const [auki, setAuki] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setAuki(true), kokeenKesto(v));
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (!auki) return <Iso><Merkki n="eye-target" />Katsokaa televisiota tarkasti!<div className="text-lg font-normal">{v.laji === 'arkku' ? 'Missä arkussa kummitus on lopuksi?' : 'Missä ikkunassa kummitus ei käy?'}</div></Iso>;
  return (
    <>
      <Kehote>{v.laji === 'arkku' ? 'Missä arkussa kummitus on?' : 'Missä ikkunassa kummitus ei käynyt?'}</Kehote>
      <div className="grid grid-cols-4 gap-2">
        {['A', 'B', 'C', 'D'].map((x, i) => (
          <Nappi key={x} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)} className="min-h-32 flex-col !px-1 matala:min-h-24">
            <Ikoni n={v.laji === 'arkku' ? 'locked-chest' : 'window'} className="h-14 w-14" /><span className="text-2xl">{x}</span>
          </Nappi>
        ))}
      </div>
    </>
  );
}

function Vaihe(c: LeiriCtx) {
  const { view: v, secret, me, players, uid } = c;
  const leirit = leiritOf(c.teams);
  const oma = leirit[me.team ?? ''];
  const lapsi = oma?.level === 'kids';
  const katso = <Iso><Merkki n="tv" />Katsokaa televisiota</Iso>;
  const odota = <Iso><Merkki n="hourglass" />{v.star && v.star !== me.team ? `Vuorossa: ${leirit[v.star]?.name}` : 'Nyt on toisen laitteen vuoro'}</Iso>;

  if (v.tulos) {
    const r = (v.tulos as { team: string; points: number; note?: string }[]).find((x) => x.team === me.team);
    return (
      <Iso>
        <div className={`font-display text-7xl font-black tabular-nums ${r?.points ? 'text-good' : 'text-white/50'}`}>+<Nousu n={r?.points ?? 0} /></div>
        <div>{oma?.name}</div>
        {r?.note && <div className="text-lg font-normal text-white/80">{r.note}</div>}
      </Iso>
    );
  }

  switch (v.kind) {
    case 'l-harakka-ask':
      return (
        <>
          <Kehote>Mikä katosi pöydältä?</Kehote>
          <Kuvanapit c={c} options={(v.options as Kuva[]).map((x) => x.n)} pics={(v.options as Kuva[]).map((x) => x.e)} />
        </>
      );
    case 'l-visa-question': {
      const q = lapsi ? v.kids : v.adults;
      return (
        <>
          <p className="text-center text-sm text-white/70">Nyt loistavat <b className="text-accent">{q.star}</b></p>
          <Kehote>{q.prompt}</Kehote>
          {lapsi && <Kuuntele text={`${q.prompt} ${(q.options as string[]).join(', ')}`} />}
          <Kuvanapit c={c} options={q.options} pics={q.pics} cols={q.pics ? 2 : 1} />
        </>
      );
    }
    case 'l-suurennus': {
      const o = v.options as Kuva[];
      if (!c.minun) return <Iso><Merkki n="padlock" />Vastaus on lukittu. Katsokaa, osuiko!</Iso>;
      return (
        <>
          <Kehote>Mikä kuvassa on?</Kehote>
          <div className="grid grid-cols-2 gap-2">
            {o.map((x, i) => (
              <Nappi key={i} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)} className="min-h-24 flex-col !gap-1 matala:min-h-16 matala:flex-row matala:!gap-2 matala:!px-2 matala:!text-base">
                <Ikoni n={x.e} className="h-12 w-12 shrink-0 matala:h-9 matala:w-9" /><span>{x.n}</span>
              </Nappi>
            ))}
          </div>
          <p className="text-center text-sm text-white/80">Katsokaa kuvaa televisiosta. Mitä aiemmin lukitset oikean vastauksen, sitä enemmän pisteitä.</p>
        </>
      );
    }
    case 'l-kartta-question':
      return <Karttavastaus c={c} />;
    case 'l-lahin-guess':
      return <Numero c={c} />;
    case 'l-lahin-bet':
      return (
        <>
          <Kehote>Kuka arvasi lähimmäksi?</Kehote>
          <p className="text-center text-white/75">{v.prompt}</p>
          <div className="grid gap-2">
            {(v.arvaajat as string[]).map((u) => (
              <Nappi key={u} color={leirit[players[u]?.team ?? '']?.color} disabled={!c.canAnswer} valittu={c.sent === u} onClick={() => c.send(u)}>
                {players[u]?.name}{u === uid ? ' (te itse)' : ''}
              </Nappi>
            ))}
          </div>
        </>
      );
    case 'l-visa-reveal': {
      // vain kummitusmökissä: muissa peleissä tulosrivi näytetään ylempänä
      const kiinni = (v.kokeessa as string[] | undefined)?.includes(me.team ?? '');
      return kiinni
        ? <Iso><Merkki n="ghost" />Kummitus nappasi teidät!<div className="text-lg font-normal">Seuraavaksi koe. Katsokaa tarkasti televisiota.</div></Iso>
        : <Iso><Merkki n="run" />Oikein!<div className="text-lg font-normal">Seuraavaksi valitsette, montako askelta otatte.</div></Iso>;
    }
    case 'l-askel': {
      const valitsija = (v.valitsijat as Record<string, string>)[me.team ?? ''];
      if (c.minun)
        return (
          <>
            <Kehote>Montako askelta otatte?</Kehote>
            <p className="text-center text-white/80">Neuvotelkaa hiljaa: leirin enemmistö päättää{valitsija ? `, ja tasatilanteessa ratkaisee ${players[valitsija]?.name}` : ''}. Jos toinen leiri valitsee saman määrän, kummitus kuulee teidät, ettekä liiku.</p>
            <div className="grid gap-3">
              {[1, 2, 3].map((n, i) => (
                <Nappi key={n} paa disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)}>
                  {n === 1 ? '1 askel' : `${n} askelta`}
                </Nappi>
              ))}
            </div>
          </>
        );
      return <Iso><Merkki n="ghost" />Muut valitsevat askeleita.<div className="text-lg font-normal">Katsokaa televisiota.</div></Iso>;
    }
    case 'l-askel-reveal': {
      const valinta = (v.valinnat as Record<string, number>)[me.team ?? ''];
      if (valinta === undefined) return katso;
      const n = (v.liikkui as Record<string, number>)[me.team ?? ''];
      return n
        ? <Iso><Merkki n="run" />{n === 1 ? 'Etenitte askeleen!' : `Etenitte ${n} askelta!`}</Iso>
        : <Iso><Merkki n="ghost" />Toinen leiri valitsi saman.<div className="text-lg font-normal">Kummitus kuuli teidät, ja jäätte paikallenne.</div></Iso>;
    }
    case 'l-koe':
      return c.minun ? <Koe c={c} /> : <Iso><Merkki n="old-lantern" />Olette turvassa. Katsokaa, miten muiden käy!</Iso>;
    case 'l-koe-reveal': {
      const ok = (v.selvisi as Record<string, boolean>)[me.team ?? ''];
      if (ok === undefined) return katso;
      return ok ? <Iso><Merkki n="run" />Pääsitte pakoon!</Iso> : <Iso><Merkki n="ghost" />Väärin. Askel taaksepäin.</Iso>;
    }

    case 'l-piirra':
      if (!c.minun || !secret) return <Iso><Merkki n="paint-brush" />Auttakaa piirtäjää!</Iso>;
      return (
        <>
          <div className="rounded-xl bg-accent p-3 text-center text-ink matala:px-2 matala:py-1.5">
            <div className="text-sm font-semibold matala:text-xs">Piirtäkää salaa</div>
            <div className="flex items-center justify-center gap-3 text-2xl font-black leading-tight matala:text-xl"><Ikoni n={secret.pic} className="h-10 w-10 shrink-0 matala:h-8 matala:w-8" /> {secret.title}</div>
          </div>
          {lapsi && <Kuuntele text={secret.title} />}
          <Piirtoalusta onSend={c.send} disabled={!c.canAnswer} sent={c.sent != null} />
        </>
      );
    case 'l-sutkaus-vote':
    case 'l-lause-vote':
      if (!c.minun) return v.kind === 'l-lause-vote' ? <Iso><Merkki n="domino-mask" />Muut etsivät oikeaa vastausta. Pitäkää pokka!</Iso> : odota;
      return (
        <>
          <Kehote>{v.kind === 'l-sutkaus-vote' ? v.prompt : `Mitä ${players[v.uid]?.name ?? ''} oikeasti vastasi?`}</Kehote>
          {v.kind === 'l-lause-vote' && players[v.uid]?.team === me.team && <p className="rounded-xl bg-white/10 p-2 text-center text-sm">Arvatkaa tekin! Oma leiri ei saa tästä pisteitä, mutta näette, tunnetteko omanne.</p>}
          {v.kind === 'l-lause-vote' && <p className="text-center text-lg"><Lause prompt={v.prompt} /></p>}
          {lapsi && <Kuuntele text={(v.options as { text: string }[]).map((o) => o.text).join('. ')} />}
          <div className="grid gap-3 matala:gap-2">
            {(v.options as { id: string; text: string }[]).map((o) => {
              const own = (secret?.omat as string[] | undefined)?.includes(o.id);
              return (
                <Nappi key={o.id} disabled={!c.canAnswer || own} valittu={c.sent === o.id} onClick={() => c.send(o.id)}>
                  {o.text}{own && <span className="text-sm font-normal">(teidän oma)</span>}
                </Nappi>
              );
            })}
          </div>
        </>
      );
    case 'l-lause-write': {
      if (!c.minun)
        return lapsi
          ? <Iso><Merkki n="magnifying-glass" />{players[v.uid]?.name} vastaa nyt, ja aikuiset keksivät vääriä vastauksia.<div className="text-lg font-normal">Te pääsette arvaamaan. Oikea arvaus tuo teille tuplapisteet!</div></Iso>
          : <Iso><Merkki n="domino-mask" />{players[v.uid]?.name} vastaa nyt. Voitte auttaa kirjoittamisessa.</Iso>;
      const itse = v.uid === uid;
      const nimi = players[v.uid]?.name ?? '';
      return (
        <>
          <p className={`rounded-xl p-3 text-center text-lg font-bold ${itse ? 'bg-accent text-ink' : 'bg-white/12'}`}>{itse ? 'Vastaa totta itsestäsi!' : `Mitä ${nimi} voisi vastata? Keksikää uskottava vastaus.`}</p>
          <Kehote><Lause prompt={v.prompt} /></Kehote>
          {lapsi && <Kuuntele text={`${String(v.prompt).replace('____', '')}. ${itse ? 'Vastaa totta itsestäsi.' : `Mitä ${nimi} voisi vastata?`}`} />}
          <Tekstikentta c={c} max={40} vihje={itse ? 'Sinun vastauksesi' : `Näin ${nimi} voisi vastata`} muotoile />
        </>
      );
    }
    case 'l-eniten-vote':
      return (
        <>
          <Kehote>Kuka meistä {v.prompt}</Kehote>
          {lapsi && <Kuuntele text={`Kuka meistä ${v.prompt} ${(v.henkilot as { name: string }[]).map((h) => h.name).join(', ')}`} />}
          <div className="grid grid-cols-2 gap-2.5">
            {(v.henkilot as { id: string; name: string; team: string }[]).map((h) => (
              <Nappi key={h.id} color={leirit[h.team]?.color} disabled={!c.canAnswer} valittu={c.sent === h.id} onClick={() => c.send(h.id)}>{h.name}</Nappi>
            ))}
          </div>
        </>
      );
    case 'l-mittari-clue':
      if (!c.minun || !secret) return <Iso><Merkki n="think" />{players[v.uid]?.name} keksii vihjettä</Iso>;
      return (
        <>
          <p className="rounded-xl bg-accent p-3 text-center text-lg font-bold text-muste matala:p-2 matala:text-base">Salainen kohta on valkoisen viivan kohdalla</p>
          <Mittari ala={v.ala} yla={v.yla} kohta={secret.kohta} />
          <Kehote>Mikä asia sopii juuri tähän kohtaan?</Kehote>
          {lapsi && <Kuuntele text={`Toinen pää on ${v.ala}. Toinen pää on ${v.yla}. Mikä asia sopii valkoisen viivan kohdalle?`} />}
          <Nappi paa disabled={!c.canAnswer} valittu={c.sent === true} onClick={() => c.send(true)}>Sanon vihjeen ääneen</Nappi>
          {c.sent === true ? <p className="text-center text-lg font-bold">Sano vihje nyt ääneen kaikille!</p> : <p className="text-center text-white/75">tai kirjoita vihje</p>}
          <Tekstikentta c={c} max={40} vihje="Vihje" muotoile />
        </>
      );
    case 'l-mittari-guess':
      if (!c.minun) return v.aaneen && v.uid === uid ? <Iso><Merkki n="conversation" />Sano vihjeesi nyt ääneen kaikille!<div className="text-lg font-normal">Sen jälkeen muut arvaavat. Älä auta enempää.</div></Iso> : <Iso><Merkki n="domino-mask" />Muut arvaavat nyt. Älkää auttako!</Iso>;
      return <Mittariarvaus c={c} />;
    case 'l-sutkaus-write':
      if (!c.minun) return odota;
      return (
        <>
          <Kehote>{v.prompt}</Kehote>
          {lapsi && <Kuuntele text={v.prompt} />}
          <Tekstikentta c={c} max={60} vihje="Hauska vastaus" muotoile />
          {lapsi && <p className="text-center text-white/75">Voitte myös sanella näppäimistön mikrofonilla.</p>}
        </>
      );
    case 'l-paita-draw':
      if (!c.minun) return <Iso><Merkki n="t-shirt" />Auttakaa piirtäjää! Te pääsette seuraavaksi keksimään tekstin.</Iso>;
      return (<><PaitaAihe aiheet={secret?.aiheet as { aihe: string; pic: string }[] | undefined} lapsi={lapsi} /><Piirtoalusta onSend={c.send} disabled={!c.canAnswer} sent={c.sent != null} /></>);
    case 'l-paita-slogan':
      if (!c.minun) return odota;
      return (<><Kehote>Mitä paidassa lukee?</Kehote><Tekstikentta c={c} max={40} vihje="Motto, vitsi tai mainoslause" /></>);
    case 'l-paita-combine':
      if (!c.minun) return odota;
      return <Yhdista c={c} />;
    case 'l-paita-vote':
      return (
        <>
          <Kehote>Minkä paidan ottaisitte?</Kehote>
          <div className="grid gap-3 matala:grid-cols-2 matala:gap-2">
            {(v.paidat as { id: string; kuva: string; text: string }[]).map((p, i) => {
              const own = (secret?.omat as string[] | undefined)?.includes(p.id);
              return (
                <Nappi key={p.id} disabled={!c.canAnswer || own} valittu={c.sent === p.id} onClick={() => c.send(p.id)} className="matala:flex-col matala:!gap-1 matala:!px-1 matala:!py-1.5 matala:!text-sm">
                  <Paita kuva={p.kuva} text={p.text} n={i} className="h-28 shrink-0 matala:h-20" />
                  <span className="flex-1">{p.text}{own && <span className="block text-sm font-normal">teidän oma</span>}</span>
                </Nappi>
              );
            })}
          </div>
        </>
      );

    case 'l-nayttele':
      if (!c.minun || !secret) return v.star === me.team ? <Iso><Merkki n="drama-masks" />Auttakaa näyttelijää!</Iso> : <Iso><Merkki n="public-speaker" />Arvatkaa ääneen!</Iso>;
      return (
        <>
          <div className="kortti p-5 text-center matala:flex matala:items-center matala:gap-3 matala:p-2.5 matala:text-left">
            <Ikoni n={secret.pic} className="mx-auto h-28 w-28 shrink-0 matala:mx-0 matala:h-14 matala:w-14" />
            <div className="text-2xl font-black matala:text-xl">{secret.text}</div>
            {secret.istuen && <div className="text-sm">Voi esittää istuen</div>}
          </div>
          {lapsi && <Kuuntele text={secret.text} />}
          <Kehote>Kuka arvasi?</Kehote>
          <div className="grid gap-2">
            {c.teams.filter((x) => x.id !== me.team && Object.values(players).some((p) => p.team === x.id)).map((x) => (
              <Nappi key={x.id} color={x.color} disabled={!c.canAnswer} onClick={() => c.send(x.id)}>{x.name}</Nappi>
            ))}
            <div className="grid grid-cols-2 gap-2">
              <Nappi disabled={!c.canAnswer || !secret.vaihda} onClick={() => c.send('vaihda')}>Uusi kortti</Nappi>
              <Nappi disabled={!c.canAnswer} onClick={() => c.send('ohi')}>Ei arvattu</Nappi>
            </div>
          </div>
        </>
      );

    case 'l-huijari-read':
      if (!secret) return katso;
      return (
        <>
          <div className={`rounded-2xl p-6 text-center text-muste shadow-xl matala:p-3 ${secret.huijari ? 'bg-accent2' : 'bg-paperi'}`}>
            <Ikoni n={secret.huijari ? 'spy' : secret.pic} className="mx-auto h-28 w-28 matala:h-16 matala:w-16" />
            <div className="text-2xl font-black text-balance">{secret.huijari ? 'Sinä olet huijari!' : secret.task}</div>
            {secret.huijari && (
              <div className="mt-2 text-lg">{{ kasi: 'Muut nostavat ehkä käden.', sormet: 'Muut näyttävät jonkin määrän sormia.', osoita: 'Muut osoittavat jotakuta.', ilme: 'Muut tekevät ilmeen.' }[v.tapa as string]} Matki heitä!</div>
            )}
          </div>
          {lapsi && (
            <div className="text-center text-sm text-white/70">
              Pitäkää laitetta korvalla <Kuuntele text={secret.huijari ? 'Sinä olet huijari. Matki muita!' : secret.task} />
            </div>
          )}
          <Nappi paa disabled={!c.canAnswer || c.sent === true} onClick={() => c.send(true)}>Luettu, piilota kortti muilta</Nappi>
        </>
      );
    case 'l-huijari-act':
      return (
        <Iso>
          <Merkki n="eye-target" />
          Tee se nyt!
        </Iso>
      );
    case 'l-huijari-vote':
      return (
        <>
          <Kehote>Kuka on huijari?</Kehote>
          <div className="grid gap-2">
            {Object.entries(players).filter(([u, p]) => u !== uid && p.team).map(([u, p]) => (
              <Nappi key={u} color={leirit[p.team!]?.color} disabled={!c.canAnswer} valittu={c.sent === u} onClick={() => c.send(u)}>{p.name}</Nappi>
            ))}
          </div>
        </>
      );

    case 'l-totta-claim': {
      if (!c.minun || !secret) return v.star === me.team ? <Iso><Merkki n="poker-hand" />{players[v.uid]?.name} päättää, mitä väittää. Pitäkää pokka!</Iso> : <Iso><Merkki n="eye-target" />Katsokaa televisiota</Iso>;
      const o = secret.options as string[];
      return (
        <>
          <p className="rounded-xl bg-accent p-3 text-center text-lg font-bold text-muste matala:p-2 matala:text-sm matala:leading-snug">Vain sinä näet oikean vastauksen. Väitä se, tai valitse väärä ja pidä pokka!</p>
          <Kehote>{v.prompt}</Kehote>
          {lapsi && <div className="text-center text-sm text-white/70">Pitäkää laitetta korvalla <Kuuntele text={`${v.prompt} Oikea vastaus on ${o[secret.correct]}. Muut vaihtoehdot: ${o.filter((_, i) => i !== secret.correct).join(', ')}.`} /></div>}
          <div className="grid gap-2.5 matala:gap-2">
            {o.map((x, i) => (
              <Nappi key={i} disabled={!c.canAnswer} valittu={c.sent === i} onClick={() => c.send(i)} className={i === secret.correct ? '!bg-good !text-muste' : ''}>
                {x}{i === secret.correct && <span className="text-sm font-semibold">(oikea)</span>}
              </Nappi>
            ))}
          </div>
        </>
      );
    }
    case 'l-totta-vote':
      if (!c.minun) return <Iso><Merkki n="poker-hand" />Muut arvioivat nyt. Ei ilmeitä!</Iso>;
      return (
        <>
          <p className="text-center text-white/80">{v.prompt}</p>
          <div className="kortti p-4 text-center text-2xl font-extrabold">{players[v.uid]?.name} väittää: {v.vaite}</div>
          {v.star === me.team && <p className="rounded-xl bg-white/10 p-2 text-center text-sm">Arvatkaa tekin! Oma leiri ei saa tästä pisteitä, mutta näette, tunnetteko omanne.</p>}
          {lapsi && <Kuuntele text={`${v.prompt} ${players[v.uid]?.name ?? ''} väittää: ${v.vaite}. Totta vai tarua?`} />}
          <div className="grid flex-1 grid-cols-2 content-center gap-3">
            <Nappi disabled={!c.canAnswer} valittu={c.sent === 0} onClick={() => c.send(0)} className="min-h-32 !text-2xl matala:min-h-20" color="#7fd49a">Totta</Nappi>
            <Nappi disabled={!c.canAnswer} valittu={c.sent === 1} onClick={() => c.send(1)} className="min-h-32 !text-2xl matala:min-h-20" color="#ff9b8a">Tarua</Nappi>
          </div>
        </>
      );
    case 'l-toherrys-guess':
      if (!c.minun) return v.star === me.team ? <Iso><Merkki n="easel" />Teidän piirros! Muut arvaavat, mikä se on.</Iso> : odota;
      return (
        <>
          <Piirros kuva={v.kuva} className="mx-auto h-44 shrink-0 matala:h-[clamp(7rem,24dvh,11rem)]" />
          <Kehote>Mikä tämä on?</Kehote>
          {lapsi && <Kuuntele text={`Mikä tämä on? ${(v.options as string[]).join(', ')}`} />}
          <Kuvanapit c={c} options={v.options} pics={v.pics} />
        </>
      );
    case 'l-keskitie-place':
      return <Keskitie c={c} lapsi={lapsi} />;
    default:
      return katso;
  }
}
