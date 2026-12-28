import { useRef, useState, type ReactNode } from 'react';
import { luettele, POMMI_VARIT, type Moduuli, type Pala, type Sivu } from '@halina/engine';
import { Ikoni, Nappi } from './osat.tsx';
import { Iso, Kehote, Kuuntele, Merkki, type LeiriCtx } from './puhelinosat.tsx';
import { VARI_PARTITIIVI } from './uudet.ts';
import { Kuva } from './kuvat.tsx';

const Vihje = ({ children }: { children: ReactNode }) => <p className="text-center text-white/80 matala:text-sm">{children}</p>;

const Vari = ({ i, koko = 'h-7 w-7' }: { i: number; koko?: string }) => <span role="img" aria-label={POMMI_VARIT[i].nimi} className={`inline-block shrink-0 rounded-full border-2 border-black/30 ${koko}`} style={{ background: POMMI_VARIT[i].hex }} />;

function Laitekuva({ c, m, neuvojat }: { c: LeiriCtx; m: Moduuli; neuvojat: string }) {
  const [v, setV] = useState('');
  const valmis = m.laji === 'koodi' ? v.length === m.valot.length : v !== '';
  const laheta = { johdot: 'Leikkaa johto', kuvat: 'Paina kuvaa', taulukko: 'Paina numeroa', koodi: 'Syötä koodi' }[m.laji];
  return (
    <>
      <Kehote>{{ johdot: 'Minkä johdon leikkaat?', kuvat: 'Mitä kuvaa painat ensin?', taulukko: 'Mitä numeroa painat?', koodi: 'Mitkä värit syötät?' }[m.laji]}</Kehote>
      <Vihje>Kerro, mitä näet: <b>{neuvojat}</b> näkee ohjeen.</Vihje>
      <div className="flex flex-col gap-2.5 rounded-3xl bg-[#26333c] p-4 shadow-inner matala:p-3">
        {m.laji === 'johdot' && m.johdot.map((x, i) => (
          <button key={i} type="button" aria-pressed={v === String(i)} disabled={!c.canAnswer} onClick={() => setV(String(i))} className={`flex min-h-14 items-center gap-3 rounded-xl px-3 ${v === String(i) ? 'bg-paperi text-muste' : 'bg-black/30'}`}>
            <span className="h-4 flex-1 rounded-full shadow" style={{ background: POMMI_VARIT[x].hex }} /><span className="w-24 text-left font-extrabold">{POMMI_VARIT[x].nimi}</span>
          </button>
        ))}
        {m.laji === 'kuvat' && (
          <div className="grid grid-cols-2 gap-2.5">
            {m.kuvat.map((k, i) => <Nappi key={i} disabled={!c.canAnswer} valittu={v === String(i)} onClick={() => setV(String(i))} className="min-h-28 flex-col matala:min-h-20"><Ikoni n={k.e} className="h-14 w-14 matala:h-10 matala:w-10" />{k.n}</Nappi>)}
          </div>
        )}
        {m.laji === 'taulukko' && (
          <>
            <div className="flex items-center justify-around py-3 text-lg font-extrabold">
              <span className="flex flex-col items-center gap-1"><Vari i={m.vari} koko="h-20 w-20" />{POMMI_VARIT[m.vari].nimi} valo</span>
              <span className="flex flex-col items-center gap-1"><Ikoni n={m.elain.e} className="h-20 w-20" />{m.elain.n}</span>
            </div>
            <div className="grid grid-cols-4 gap-2">{['1', '2', '3', '4'].map((n) => <Nappi key={n} disabled={!c.canAnswer} valittu={v === n} onClick={() => setV(n)} className="!text-3xl">{n}</Nappi>)}</div>
          </>
        )}
        {m.laji === 'koodi' && (
          <>
            <div className="flex justify-around py-2">{m.valot.map((x, i) => <span key={i} className="flex flex-col items-center gap-1 font-bold"><Vari i={x} koko="h-16 w-16" />{POMMI_VARIT[x].nimi}</span>)}</div>
            <div className="flex items-center justify-center gap-3 rounded-xl bg-black/35 p-2.5">
              {m.valot.map((_, i) => v[i] ? <Vari key={i} i={Number(v[i])} koko="h-10 w-10" /> : <span key={i} className="h-10 w-10 rounded-full border-2 border-dashed border-white/50" />)}
              <button type="button" disabled={!v} onClick={() => setV(v.slice(0, -1))} className="min-h-10 rounded-lg bg-white/12 px-3 font-bold disabled:opacity-40">Kumoa</button>
            </div>
            <div className="grid grid-cols-4 gap-2">{POMMI_VARIT.map((x, i) => <Nappi key={i} color={x.hex} disabled={!c.canAnswer || valmis} onClick={() => setV(v + i)} className="!px-1 !text-sm">{x.nimi}</Nappi>)}</div>
          </>
        )}
      </div>
      <Nappi paa disabled={!c.canAnswer || !valmis} onClick={() => c.send(v)}>{laheta}</Nappi>
    </>
  );
}

const OTSIKOT: Record<Sivu['laji'], { nimi: string; merkki: string }> = {
  johdot: { nimi: 'Johtoja', merkki: 'plug' }, kuvat: { nimi: 'Neljä kuvaa', merkki: 'strawberry' }, taulukko: { nimi: 'Valo ja eläin', merkki: 'duck' }, koodi: { nimi: 'Kolme valoa', merkki: 'traffic-lights-red' },
};

/** Neuvojan ohjeet: ensin kysytään, millainen laite on ja vain sen ohje aukeaa. Kellon käydessä ei tarvitse vierittää. */
function Ohjeet({ sivut, kuka }: { sivut: Sivu[]; kuka: string }) {
  const [auki, setAuki] = useState(0);
  const [avattu, setAvattu] = useState(sivut.length < 2);
  return (
    <>
      <Kehote>{avattu ? `Kysy, mitä ${kuka} näkee. Neuvo sitten!` : `Kysy: mitä ${kuka} näkee laitteessa?`}</Kehote>
      {sivut.length > 1 && (
        <div role="tablist" aria-label="Ohjeet" className="grid grid-cols-2 gap-2">
          {sivut.map((s, i) => (
            <button key={s.laji} type="button" role="tab" aria-selected={avattu && auki === i} onClick={() => { setAuki(i); setAvattu(true); }} className={`flex items-center gap-2 rounded-xl px-3 text-left leading-tight font-extrabold ${avattu ? 'min-h-12' : 'min-h-24 flex-col justify-center text-center text-lg'} ${avattu && auki === i ? 'bg-accent text-muste' : 'bg-white/12'}`}>
              <Ikoni n={OTSIKOT[s.laji].merkki} className={avattu ? 'h-7 w-7 shrink-0' : 'h-11 w-11'} />{OTSIKOT[s.laji].nimi}
            </button>
          ))}
        </div>
      )}
      {avattu && <Ohjesivu s={sivut[auki]} />}
    </>
  );
}

function Ohjesivu({ s }: { s: Sivu }) {
  const johto = s.laji === 'johdot' && [
    `Jos ${POMMI_VARIT[s.useita].monikko} johtoja on vähintään kaksi, leikkaa niistä alin.`,
    `Muuten, jos ${POMMI_VARIT[s.puuttuu].monikko} ei ole yhtään, leikkaa ylin johto.`,
    `Muuten, jos alin johto on ${POMMI_VARIT[s.alin].nimi}, leikkaa toinen ylhäältä.`,
    'Muuten leikkaa alin johto.',
  ];
  return (
    <section className="kortti flex flex-col gap-2 p-3">
      <h3 className="text-lg font-extrabold">{OTSIKOT[s.laji].nimi}</h3>
      {johto && (
        <>
          <ol className="flex flex-col gap-1.5 leading-snug font-semibold">{johto.map((x, i) => <li key={i} className="flex gap-2"><b>{i + 1}.</b><span>{x}</span>{i < 3 && <span className="ml-auto"><Vari i={[s.useita, s.puuttuu, s.alin][i]} /></span>}</li>)}</ol>
          <Kuuntele text={johto.join(' ')} className="!mx-0 self-start !bg-black/10" />
        </>
      )}
      {s.laji === 'kuvat' && (
        <>
          <p className="leading-snug font-semibold">Mikä laitteen kuvista tulee tässä ensin? Paina sitä.</p>
          <ol className="grid grid-cols-4 gap-1.5">{s.jarjestys.map((k, i) => <li key={k.e} className="flex flex-col items-center rounded-lg bg-black/8 p-1 text-center text-[0.7rem] leading-tight font-bold"><span className="self-start">{i + 1}.</span><Ikoni n={k.e} className="h-9 w-9" />{k.n}</li>)}</ol>
        </>
      )}
      {s.laji === 'taulukko' && (
        <>
          <p className="leading-snug font-semibold">Etsi rivi valon värillä ja sarake eläimellä.</p>
          <table className="w-full table-fixed text-center text-xl font-extrabold">
            <thead><tr><th />{s.elaimet.map((e) => <th key={e.e} className="pb-1 text-xs"><Ikoni n={e.e} className="mx-auto h-9 w-9" />{e.n}</th>)}</tr></thead>
            <tbody>{s.rivit.map((r, i) => <tr key={i} className="border-t border-black/15"><th className="py-1"><Vari i={i} /></th>{r.map((n, k) => <td key={k}>{n}</td>)}</tr>)}</tbody>
          </table>
        </>
      )}
      {s.laji === 'koodi' && (
        <>
          <p className="leading-snug font-semibold">Jokainen valo vaihtuu toiseksi väriksi. Syötä uudet värit samassa järjestyksessä.</p>
          <ul className="grid grid-cols-2 gap-2">{s.vaihto.map((b, a) => <li key={a} className="flex items-center justify-center gap-2 rounded-lg bg-black/8 p-2 text-xl font-extrabold"><Vari i={a} koko="h-9 w-9" />→<Vari i={b} koko="h-9 w-9" /></li>)}</ul>
        </>
      )}
    </section>
  );
}

// ---------- yhteiset tehtävät ----------

type Kuvake = { e: string; n: string };
const Kuvake = ({ k, iso = false }: { k: Kuvake; iso?: boolean }) => (
  <span className="flex min-w-0 flex-col items-center gap-1 text-center leading-tight font-extrabold"><Ikoni n={k.e} className={iso ? 'h-24 w-24 matala:h-16 matala:w-16' : 'h-14 w-14 matala:h-11 matala:w-11'} />{k.n}</span>
);
/** Tieto, joka pitää kertoa ääneen muille. */
const Kerro = ({ children, otsikko = 'Kerro tämä muille' }: { children: ReactNode; otsikko?: string }) => (
  <section className="kortti flex flex-col items-center gap-2 p-4 text-center matala:p-2.5"><h3 className="text-sm font-bold opacity-75">{otsikko}</h3>{children}</section>
);

function Yhteinen({ c, pala, lapsi }: { c: LeiriCtx; pala: Pala; lapsi: boolean }) {
  const lahetetty = c.sent !== undefined && c.sent !== null;
  // painallus lähtee heti sormen osuessa ja vain kerran: aika ratkaisee
  const painoi = useRef(false);
  const paina = () => {
    if (painoi.current) return;
    painoi.current = true;
    c.send('1');
  };
  const painettu = <Iso><Merkki n="party-popper" />Painettu!<span className="text-lg font-normal text-white/85">Muut painavat vielä.</span></Iso>;
  switch (pala.laji) {
    case 'jarjestys': {
      if (lahetetty) return painettu;
      const vihje = pala.ennen ? `Heti kun ${pala.ennen.n.toLocaleLowerCase('fi')} on painettu, vuorossa on ${pala.jalkeen.n.toLocaleLowerCase('fi')}.` : `Ensimmäisenä vuorossa on ${pala.jalkeen.n.toLocaleLowerCase('fi')}.`;
      return (
        <>
          <Kerro>
            <div className="flex items-center justify-center gap-4">{pala.ennen ? <Kuvake k={pala.ennen} /> : <span className="text-xl font-black">1.</span>}<span aria-hidden className="text-3xl font-black">→</span><Kuvake k={pala.jalkeen} /></div>
            <span className="leading-snug font-semibold">{vihje}</span>
          </Kerro>
          {lapsi && <Kuuntele text={`${pala.ennen ? `Ensin painetaan tämä. ${pala.ennen.n}. Heti sen jälkeen tämä.` : 'Ensin painetaan tämä.'} ${pala.jalkeen.n}. Sinun kuvasi on tämä. ${pala.oma.n}.`} />}
          <Vihje>Paina omaa kuvaasi, kun on sen vuoro. Selvittäkää järjestys ensin!</Vihje>
          <Nappi paa disabled={!c.canAnswer} onClick={() => c.send('1')} className="flex-1 flex-col !gap-2 !text-2xl"><Ikoni n={pala.oma.e} className="h-28 w-28 matala:h-20 matala:w-20" />{pala.oma.n}</Nappi>
        </>
      );
    }
    case 'vivut': {
      const kaveri = c.players[pala.uid]?.name;
      return (
        <>
          <Kerro>
            <span className="text-xl leading-tight font-extrabold">{kaveri}: käännä vipu väriin</span>
            <span className="flex items-center gap-3 text-2xl font-extrabold"><Vari i={pala.vari} koko="h-12 w-12" />{POMMI_VARIT[pala.vari].nimi}</span>
          </Kerro>
          {lapsi && <Kuuntele text={`Sano kaverille: käännä vipu väriin ${POMMI_VARIT[pala.vari].nimi}.`} />}
          <Kehote>Mihin väriin oma vipusi kuuluu?</Kehote>
          <Vihje>Joku muista tietää sen.</Vihje>
          <div className="grid flex-1 grid-cols-2 content-center gap-3">{POMMI_VARIT.map((x, i) => <Nappi key={i} color={x.hex} disabled={!c.canAnswer} valittu={c.sent === String(i)} onClick={() => c.send(String(i))} className="min-h-20 !text-xl matala:min-h-14">{x.nimi}</Nappi>)}</div>
        </>
      );
    }
    case 'lamput':
      return (
        <>
          <Kerro otsikko="Sinun lamppusi">
            <div className="flex items-center justify-center gap-5">{pala.lamput.map((x, i) => <Vari key={i} i={x} koko="h-16 w-16 matala:h-12 matala:w-12" />)}</div>
            <span className="leading-snug font-semibold">{(() => { const n = pala.lamput.filter((x) => x === c.view.vari).length; return n ? `Sinulla on ${n} ${n === 1 ? POMMI_VARIT[c.view.vari].nimi : VARI_PARTITIIVI[c.view.vari]}.` : `Sinulla ei ole yhtään ${VARI_PARTITIIVI[c.view.vari]}.`; })()}</span>
          </Kerro>
          <Kehote>Montako {VARI_PARTITIIVI[c.view.vari]} lamppua kaikilla on yhteensä?</Kehote>
          <div className="grid flex-1 grid-cols-3 content-center gap-3">{(c.view.luvut as number[]).map((n) => <Nappi key={n} disabled={!c.canAnswer} valittu={c.sent === String(n)} onClick={() => c.send(String(n))} className="min-h-20 !text-4xl matala:min-h-14 matala:!text-3xl">{n}</Nappi>)}</div>
        </>
      );
    case 'parit':
      return (
        <>
          <Kerro otsikko="Sinun kuvasi"><Kuvake k={pala.oma} iso /></Kerro>
          <Kehote>Kenellä on sama kuva?</Kehote>
          <Vihje>Kysykää ääneen, mutta älkää näyttäkö puhelinta.</Vihje>
          <div className="grid grid-cols-2 gap-2.5">{Object.keys(c.players).filter((u) => u !== c.uid && c.players[u].connected !== false).map((u) => <Nappi key={u} disabled={!c.canAnswer} valittu={c.sent === u} onClick={() => c.send(u)} className="!px-2">{c.players[u].name}</Nappi>)}</div>
        </>
      );
    default:
      if (lahetetty) return painettu;
      return (
        <>
          <Kehote>Laskekaa yhdessä kolmeen ja painakaa kaikki samalla hetkellä!</Kehote>
          <button type="button" disabled={!c.canAnswer} onPointerDown={paina} onClick={paina} className="nappi mx-auto my-auto grid aspect-square w-[min(75vw,18rem)] place-items-center rounded-full border-[14px] border-[#7a1b14] bg-[#e0392f] font-display text-4xl font-extrabold text-white disabled:opacity-40">Paina</button>
        </>
      );
  }
}

/** Kun puhelin sammuu, sen tiedot puuttuvat: muut saavat silloin arvata, eikä pommi rankaise siitä. */
export function Pommi({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const nukkuu = c.view.kind === 'l-pommi-purku' ? Object.values(c.players).filter((p) => p.connected === false).map((p) => p.name) : [];
  return (
    <>
      {nukkuu.length > 0 && <p role="status" className="rounded-xl bg-accent px-3 py-2 text-center leading-snug font-bold text-muste">{nukkuu.join(', ')}: puhelin nukkuu. Herättäkää se tai arvatkaa, mitä siinä lukee.</p>}
      <PommiNakyma c={c} lapsi={lapsi} />
    </>
  );
}

function PommiNakyma({ c, lapsi }: { c: LeiriCtx; lapsi: boolean }) {
  const { view: v, secret } = c;
  const nimet = (uids: string[]) => luettele(uids.map((u) => c.players[u]?.name));
  if (v.kind === 'l-pommi-valmis')
    return (
      <>
        <Iso><Kuva n="pommi" ikoni="time-bomb" className="h-40 w-auto" ikoniin="h-20 w-20" />Kohta puretaan pommi!<span className="text-lg font-normal text-white/85">Älä näytä puhelintasi. Kerro ääneen, mitä näet. Kuuntele myös muita.</span></Iso>
        <Nappi paa disabled={!c.canAnswer || c.sent === true} onClick={() => c.send(true)}>Valmis</Nappi>
      </>
    );
  if (secret?.pala) return <Yhteinen c={c} pala={secret.pala as Pala} lapsi={lapsi} />;
  const ryhma = ((v.ryhmat ?? []) as { jasenet: string[]; purkaja: string }[]).find((r) => r.jasenet.includes(c.uid));
  if (secret?.moduuli) {
    if (c.sent !== undefined && c.sent !== null) return <Iso><Merkki n="hourglass" />Lähetetty!<span className="text-lg font-normal text-white/85">Odotetaan muita laitteita.</span></Iso>;
    return <Laitekuva c={c} m={secret.moduuli as Moduuli} neuvojat={nimet(ryhma?.jasenet.filter((u) => u !== c.uid) ?? [])} />;
  }
  if (secret?.sivut)
    return <Ohjeet sivut={secret.sivut as Sivu[]} kuka={c.players[secret.purkaja as string]?.name ?? 'pari'} />;
  return <Iso><Merkki n="shaking-hands" />Teidän laitteenne on purettu!<span className="text-lg font-normal text-white/85">Muut purkavat vielä omiaan.</span></Iso>;
}
