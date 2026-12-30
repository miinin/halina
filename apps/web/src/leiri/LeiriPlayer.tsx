import { Kasvot } from '../components/ui.tsx';
import { Kuva as OmaKuva } from './kuvat.tsx';
import { useState } from 'react';
import { lapsenKysymys, onLapsi, type Kuva } from '@halina/engine';
import { AnsaPlayer, JuoksuPlayer, KoePlayer } from './kokeetPlayer.tsx';
import { Iso, Kehote, Kuuntele, Kuvanapit, Merkki, Tayttokuva, Tekstikentta, type LeiriCtx } from './puhelinosat.tsx';
import { KESKEN, UusiVaihe } from './uudetPlayer.tsx';
import { VERI_KERRASTA } from './verivisaPlayer.tsx';
import { JuoksuVertailu, omaVastaus, Tulosruutu } from './omavastaus.tsx';
import { Ikoni, Kartta, karttaKoko, karttaPiste, leiritOf, Nappi, Nasta } from './osat.tsx';
import { Saunamittari } from './saunamittari.tsx';

/** Mittari täyttää tilan, joka jää otsikon ja lukitusnapin väliin. */
const MITTARIN_KORKEUS = 'shrink-0 grow basis-0 !min-h-64 max-h-[34rem]';

/** Pelien puhelinnäkymä. Lapsi pärjää ilman kirjoittamista. */
export function LeiriPlayer(c: LeiriCtx) {
  const kuittaus = c.minun && c.sent !== undefined && c.sent !== null && !c.error && !KESKEN.includes(c.view.kind) && !['kaapit', 'kaato', 'noppa', ...VERI_KERRASTA].includes(c.view.laji);
  // Kuoppajaisvisassa jokainen pelaa itse
  const yksin = String(c.view.kind).startsWith('l-veri-');
  return (
    <div className="flex flex-1 flex-col gap-4 matala:gap-2.5">
      <Vaihe {...c} />
      {c.error && <p className="rounded-xl bg-bad/25 p-3 text-center font-bold">{c.error}</p>}
      {(kuittaus || c.odotus) && (
        <p className="text-center leading-snug font-semibold text-good">
          {kuittaus && (c.sent === true ? 'Valmis! ' : yksin ? 'Lähetetty. Voit vielä vaihtaa. ' : 'Lähetetty. Voitte vielä vaihtaa. ')}
          {c.odotus && <span role="status" className="text-sm font-normal text-white/75">{c.odotus}</span>}
        </p>
      )}
    </div>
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
          className={`h-20 max-w-full rounded-xl bg-paperi text-center font-display text-4xl font-extrabold text-muste shadow-xl matala:h-14 matala:text-3xl ${max >= 1e5 ? 'w-60' : 'w-44'}`}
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
  // kartta täyttää otsikon ja nappien väliin jäävän tilan
  const [leveys, korkeus] = karttaKoko(map);
  const tila = { suhde: leveys / korkeus, className: map === 'suomi' ? 'min-h-48 max-h-[30rem]' : 'min-h-40 max-h-80' };
  if (alueet) {
    const varit = ['#ffb931', '#ff7f95', '#58cbe0'];
    return (
      <div className="flex flex-1 flex-col justify-center gap-3 matala:gap-2">
        <Ikoni n={c.view.pic} className="mx-auto h-14 w-14 matala:h-9 matala:w-9" />
        <Kehote>Missä on {c.view.name}?</Kehote>
        <p className="text-center text-lg matala:text-base matala:leading-snug">Valitkaa oikea alue: A, B vai C?</p>
        <Kuuntele text={`Missä on ${c.view.name}? Valitkaa A, B tai C.`} />
        <Tayttokuva {...tila}><Kartta map={map} className="h-full w-full">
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
        </Kartta></Tayttokuva>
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
      <Tayttokuva {...tila}><Kartta map={map} zoom={zoom} center={at} onPick={c.canAnswer ? setAt : undefined} className="h-full w-full">
        {at && <Nasta map={map} at={at} color={color} r={(map === 'suomi' ? 22 : 26) / zoom} />}
      </Kartta></Tayttokuva>
      <div className="grid grid-cols-[auto_auto_1fr] gap-2">
        <Nappi disabled={!at || zoom <= 1} onClick={() => setZoom(zoom / 2)} aria-label="Loitonna">−</Nappi>
        <Nappi disabled={!at || zoom >= 8} onClick={() => setZoom(zoom * 2)} aria-label="Lähennä">+</Nappi>
        <Nappi paa disabled={!c.canAnswer || !at} onClick={() => c.send(at)}>Lukitse paikka</Nappi>
      </div>
    </div>
  );
}

/** Asteikon päät samalla lauseella kuin televisiossa, jotta kertojan äänite löytyy. */
const asteikko = (v: LeiriCtx['view']) => `${v.ala}, vai ${v.yla.toLowerCase()}?`;

function Mittariarvaus({ c }: { c: LeiriCtx }) {
  const [n, setN] = useState(typeof c.sent === 'number' ? c.sent : 50);
  return (
    <div className="flex flex-1 flex-col justify-center gap-3 matala:gap-2">
      <div className="kortti p-3.5 text-center text-2xl font-extrabold matala:p-2.5 matala:text-xl">{c.view.vihje || 'Kuunnelkaa vihje!'}</div>
      <Kuuntele text={asteikko(c.view)} />
      <Saunamittari ala={c.view.ala} yla={c.view.yla} arvo={n} onMuuta={c.canAnswer ? setN : undefined} className={MITTARIN_KORKEUS} />
      <Nappi paa disabled={!c.canAnswer} onClick={() => c.send(n)}>Lukitse kohta</Nappi>
    </div>
  );
}

/** Saunamittarin tavarakierros: tavara asteikolle. */
function Keskitie({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const [n, setN] = useState(typeof c.sent === 'number' ? c.sent : 50);
  const v = c.view;
  return (
    <div className="flex flex-1 flex-col justify-center gap-3 matala:gap-2">
      <div className="kortti flex items-center justify-center gap-4 p-2.5 text-2xl font-extrabold matala:p-2.5 matala:text-xl"><Ikoni n={v.esine.e} className="h-14 w-14 matala:h-10 matala:w-10" />{v.esine.n}</div>
      {lapsi && <Kuuntele text={`${v.esine.n}. ${asteikko(v)}`} />}
      <p className="text-center font-semibold text-white/85">Osu sinne, minne muutkin.</p>
      <Saunamittari ala={v.ala} yla={v.yla} arvo={n} onMuuta={c.canAnswer ? setN : undefined} className={MITTARIN_KORKEUS} />
      <Nappi paa disabled={!c.canAnswer} onClick={() => c.send(n)}>Lukitse kohta</Nappi>
    </div>
  );
}

function Vaihe(c: LeiriCtx) {
  const { view: v, secret, me, players, uid } = c;
  const leirit = leiritOf(c.teams);
  const oma = leirit[me.team ?? ''];
  const lapsi = onLapsi(me, c.teams);
  const katso = <Iso><Merkki n="tv" />Katsokaa televisiota</Iso>;
  const odota = <Iso><Merkki n="hourglass" />{v.star && v.star !== me.team ? `Vuorossa: ${leirit[v.star]?.name}` : 'Nyt on toisen laitteen vuoro'}</Iso>;

  if (v.tulos) {
    const r = (v.tulos as { team: string; points: number; note?: string; lisa?: string }[]).find((x) => x.team === me.team);
    return (
      <Tulosruutu pisteita={r?.points ?? 0} vastaus={omaVastaus(c, lapsi)}>
        {oma && oma.id !== uid && <div>{oma.name}</div>}
        {r?.note && <div className="font-normal text-white/80">{r.note}</div>}
        {r?.lisa && <div className="text-accent">{r.lisa}</div>}
      </Tulosruutu>
    );
  }

  switch (v.kind) {
    case 'l-harakka-ask':
      return (
        <>
          <Kehote>{c.view.kysymys}</Kehote>
          <Kuvanapit c={c} options={(v.options as Kuva[]).map((x) => x.n)} pics={(v.options as Kuva[]).map((x) => x.e)} cols={(v.options as Kuva[]).some((x) => x.e.includes(' ')) ? 1 : 2} />
        </>
      );
    case 'l-visa-question': {
      const q = lapsi ? v.kids : v.adults;
      return (
        <>
          <Kehote>{q.prompt}</Kehote>
          {lapsi && <Kuuntele text={`Lapset: ${lapsenKysymys(q)}`} />}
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
          <div className={`grid gap-2 ${(v.arvaajat as string[]).length > 4 ? 'grid-cols-2' : ''}`}>
            {(v.arvaajat as string[]).map((u) => (
              <Nappi key={u} color={leirit[players[u]?.team ?? '']?.color} disabled={!c.canAnswer} valittu={c.sent === u} onClick={() => c.send(u)}>
                <span className="inline-flex max-w-full items-center justify-center gap-2"><Kasvot id={players[u]?.avatar} className="h-[1.9em] w-[1.9em]" /><span className="min-w-0">{players[u]?.name}{u === uid ? ' (te itse)' : ''}</span></span>
              </Nappi>
            ))}
          </div>
        </>
      );
    case 'l-visa-reveal': {
      // vain kummitusmökissä: muissa peleissä tulosrivi näytetään ylempänä
      const kiinni = (v.kokeessa as string[] | undefined)?.includes(me.team ?? '');
      const tiesin = (v.tiesivat as string[] | undefined)?.includes(c.uid) ?? !kiinni;
      return (
        <div className="flex flex-1 flex-col justify-center gap-5 matala:gap-3">
          <div className="flex flex-col items-center gap-2 text-center text-2xl leading-tight font-bold matala:text-xl">
            {kiinni && <OmaKuva n="kummitus-nappaa" ikoni="ghost" className="haamu h-28 w-auto matala:h-16" ikoniin="h-16 w-16" />}
            {kiinni ? 'Kummitus nappasi teidät!' : tiesin ? 'Oikein!' : 'Tiimi pelasti sinut!'}
            <div className="text-lg leading-snug font-normal matala:text-base">{kiinni ? `${tiesin ? 'Sinä tiesit oikean vastauksen, mutta tiimistä liian moni vastasi väärin. ' : ''}Seuraavaksi koe: katsokaa tarkasti televisiota.` : `${tiesin ? '' : 'Tiimin enemmistö tiesi. '}Seuraavaksi valitsette, montako askelta otatte.`}</div>
          </div>
          {omaVastaus(c, lapsi)}
        </div>
      );
    }
    case 'l-askel': {
      const valitsija = (v.valitsijat as Record<string, string>)[me.team ?? ''];
      if (c.minun)
        return (
          <>
            <Kehote>Montako askelta otatte?</Kehote>
            <p className="text-center text-white/80">Neuvotelkaa hiljaa: tiimin enemmistö päättää{valitsija ? ` ja tasatilanteessa ratkaisee ${players[valitsija]?.name}` : ''}. Jos toinen tiimi valitsee saman määrän, kummitus kuulee teidät, ettekä liiku.</p>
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
        : <Iso><OmaKuva n="kummitus-nappaa" ikoni="ghost" className="haamu h-36 w-auto" ikoniin="h-20 w-20" />Toinen tiimi valitsi saman.<div className="text-lg font-normal">Kummitus kuuli teidät ja jäätte paikallenne.</div></Iso>;
    }
    case 'l-koe':
      return c.minun ? <KoePlayer c={c} lapsi={lapsi} /> : <Iso><Merkki n="old-lantern" />Olette turvassa. Katsokaa, miten muiden käy!</Iso>;
    case 'l-koe-reveal': {
      if (v.koe?.laji === 'piilo' && !(me.team! in v.selvisi)) return <Iso><Merkki n="flashlight" />Löytyikö ketään? Katsokaa televisiota.</Iso>;
      const n = (v.selvisi as Record<string, number>)[me.team ?? ''];
      if (n === undefined) return katso;
      return n < 0 ? <Iso><OmaKuva n="kummitus-nappaa" ikoni="ghost" className="haamu h-36 w-auto" ikoniin="h-20 w-20" />Kummitus voitti. Askel taaksepäin.</Iso> : <Iso><Merkki n="run" />{n ? `Pääsitte pakoon ja etenitte ${n === 1 ? 'askeleen' : `${n} askelta`}!` : 'Pääsitte pakoon!'}</Iso>;
    }
    case 'l-koe-ansa':
      return <AnsaPlayer c={c} />;
    case 'l-ovi':
      return <Iso><Merkki n="exit-door" />Ulko-ovi aukesi!<div className="text-lg font-normal">Loppujuoksu alkaa. Valitkaa joka kerta kaikki, jotka sopivat aiheeseen.</div></Iso>;
    case 'l-juoksu':
      return c.minun ? <JuoksuPlayer key={v.kierros} c={c} lapsi={lapsi} /> : katso;
    case 'l-juoksu-reveal': {
      const n = (v.liikkui as Record<string, number>)[me.team ?? ''];
      if (n === undefined) return katso;
      return (
        <div className="flex flex-1 flex-col justify-center gap-5 matala:gap-3">
          <div className="text-center text-2xl leading-tight font-bold">{n ? `Etenitte ${n === 1 ? 'askeleen' : `${n} askelta`}!` : 'Ette päässeet eteenpäin.'}</div>
          <JuoksuVertailu c={c} lapsi={lapsi} />
        </div>
      );
    }

    case 'l-sutkaus-vote':
      if (!c.minun) return odota;
      return (
        <>
          <Kehote>{v.prompt}</Kehote>
          {lapsi && <Kuuntele text={v.prompt} />}
          <div className={`grid gap-3 matala:gap-2 ${v.options.length > 7 ? 'grid-cols-2' : ''}`}>
            {(v.options as { id: string; text: string }[]).map((o) => {
              const own = (secret?.omat as string[] | undefined)?.includes(o.id);
              return (
                <Nappi key={o.id} disabled={!c.canAnswer || own} valittu={c.sent === o.id} onClick={() => c.send(o.id)} className={v.options.length > 7 ? 'flex-col !gap-0 !px-2 !text-base' : ''}>
                  <span>{o.text}</span>{own && <span className="text-sm font-normal">(teidän oma)</span>}
                </Nappi>
              );
            })}
          </div>
        </>
      );
    case 'l-eniten-vote':
      return (
        <>
          <Kehote>Kuka meistä {v.prompt}</Kehote>
          {lapsi && <Kuuntele text={`Kuka meistä ${v.prompt}`} />}
          <div className={`grid gap-2.5 matala:gap-2 ${v.henkilot.length > 12 ? 'grid-cols-3' : 'grid-cols-2'}`}>
            {(v.henkilot as { id: string; name: string; team: string }[]).map((h) => (
              <Nappi key={h.id} color={leirit[h.team]?.color} disabled={!c.canAnswer} valittu={c.sent === h.id} onClick={() => c.send(h.id)} className="!px-2"><span className="inline-flex max-w-full items-center justify-center gap-2"><Kasvot id={players[h.id.split(':')[0]]?.avatar} className="h-[1.9em] w-[1.9em]" /><span className="min-w-0">{h.name}</span></span></Nappi>
            ))}
          </div>
        </>
      );
    case 'l-mittari-clue':
      if (!c.minun || !secret) return <Iso><Merkki n="think" />{players[v.uid]?.name} keksii vihjettä</Iso>;
      return (
        <>
          <Kehote>Mikä asia osuu juuri tähän kohtaan?</Kehote>
          <p className="-mt-2 text-center font-semibold text-white/85">Vain sinä näet sykkivän merkin. Keksi vihje, jolla muut löytävät sen.</p>
          <Saunamittari ala={v.ala} yla={v.yla} kohta={secret.kohta} className="shrink-0 grow basis-0 !min-h-60 max-h-[28rem]" />
          {lapsi && <Kuuntele text={`${asteikko(v)} Mikä asia sopii sykkivän merkin kohdalle?`} />}
          <Nappi paa disabled={!c.canAnswer} valittu={c.sent === true} onClick={() => c.send(true)}>Sanon vihjeen ääneen</Nappi>
          {c.sent === true && <p className="text-center text-lg font-bold">Sano vihje nyt ääneen kaikille!</p>}
          <Tekstikentta c={c} max={40} vihje="tai kirjoita vihje" muotoile rivi />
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
          <div className="grid grid-cols-2 gap-2.5">
            {Object.entries(players).filter(([u, p]) => u !== uid && p.team).map(([u, p]) => (
              <Nappi key={u} color={leirit[p.team!]?.color} disabled={!c.canAnswer} valittu={c.sent === u} onClick={() => c.send(u)}><span className="inline-flex max-w-full items-center justify-center gap-2"><Kasvot id={p.avatar} className="h-[1.9em] w-[1.9em]" /><span className="min-w-0">{p.name}</span></span></Nappi>
            ))}
          </div>
        </>
      );

    case 'l-keskitie-place':
      return <Keskitie c={c} lapsi={lapsi} />;
    default:
      return <UusiVaihe {...c} />;
  }
}
