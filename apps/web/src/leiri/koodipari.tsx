import type { ReactNode } from 'react';
import type { PariKortti, PariLaji } from '@halina/engine';
import { Ikoni, Nappi } from './osat.tsx';
import { Otsikko, Ohje, type C } from './palikat.tsx';
import { Iso, Kehote, Merkki, type LeiriCtx } from './puhelinosat.tsx';
import { Koodikuva, koodikuva, himmea, kortinTieto, KORTTIPOHJA, KorttiPinta, KuvaPinta, Kuvio, Laita, laitaan, OMA_VARI, Poyta, Rasti, VihjeKentta } from './koodinimet.tsx';
import { KUVIA_RINNAKKAIN } from '../lib/ruudukko.ts';
import { KuvaPoyta, kuvanOhje, KuvaRuudukko, pino } from './kuvapoyta.tsx';

/**
 * Parioperaatio: Peiteoperaatio yhteispelinä. Puolet erottuvat kuviosta, väristä ja nimestä: pallot ja timantit.
 * Vihreä tarkoittaa aina löydettävää korttia, joten puolten väreissä ei ole vihreää.
 */
type Puoli = 'a' | 'b';
const PUOLET = ['a', 'b'] as const;
export const PARI_PUOLET: Record<Puoli, { nimi: string; vari: string }> = { a: { nimi: 'Pallot', vari: '#ffb931' }, b: { nimi: 'Timantit', vari: '#58cbe0' } };
const LOYTYI = '#3fcf80';
const toinen = (p: Puoli): Puoli => (p === 'a' ? 'b' : 'a');
const VARIT = { a: LOYTYI, b: LOYTYI };

/** Kortti pöydällä. laji = oman kartan merkintä puhelimessa, tai lopussa kortin oikea laji. oma = puoli, jonka puhelin tämä on. */
export function PariPinta({ k, kuvina, laji, oma, valittu = false }: { k: PariKortti; kuvina?: boolean; laji?: PariLaji | null; oma?: Puoli; valittu?: boolean }) {
  if (k.loydetty)
    return (
      <div className="absolute inset-0 [container-type:inline-size]">
        <div className={`absolute inset-0 grid place-items-center overflow-hidden ${kuvina ? 'rounded-[9cqw]' : 'rounded-[8cqw]'}`} style={{ background: himmea(LOYTYI), color: '#06291a' }}>
          {kuvina && <span className="absolute inset-0 opacity-25"><Koodikuva k={k} /></span>}
          <span className="relative flex flex-col items-center gap-[1cqw] leading-none font-extrabold">
            <Rasti ok className={kuvina ? 'h-[52cqw] w-[52cqw]' : 'h-[32cqw] w-[32cqw]'} />
            {!kuvina && <span className="whitespace-nowrap" style={{ fontSize: `${Math.min(14, 150 / Math.max(6, k.text.length))}cqw` }}>{k.text}</span>}
          </span>
        </div>
      </div>
    );
  const Pinta = kuvina ? KuvaPinta : KorttiPinta;
  // oma vihreä = "a", jolloin Peiteoperaation kartan merkinnät toimivat sellaisinaan
  const merkki = !laji ? null : laji === 'oma' ? 'a' : laji;
  const kiinni = oma ? k.ohi[oma] : k.ohi.a && k.ohi.b;
  return (
    <div className="absolute inset-0 [container-type:inline-size]">
      <div className={`absolute inset-0 ${kiinni && !laji ? 'opacity-35' : ''}`}><Pinta k={{ ...k, auki: false, vari: null }} merkki={merkki} varit={VARIT} antaja={laji ? 'a' : undefined} valittu={valittu} /></div>
      {(k.ohi.a || k.ohi.b) && (
        <span className="absolute right-[4cqw] bottom-[4cqw] flex gap-[2cqw]">
          {PUOLET.filter((p) => k.ohi[p]).map((p) => (
            <span key={p} className="relative grid h-[20cqw] w-[20cqw] place-items-center rounded-full bg-[#14222d]" style={{ color: PARI_PUOLET[p].vari }}>
              <Kuvio m={p} className="h-[12cqw] w-[12cqw]" />
              <span className="absolute h-[2.4cqw] w-[20cqw] -rotate-45 rounded-full bg-white" />
            </span>
          ))}
        </span>
      )}
    </div>
  );
}

/** Jäljellä olevat vuorot: käytetty vuoro himmenee. */
const Vuorot = ({ n, kaikki, className }: { n: number; kaikki: number; className: string }) => (
  <span role="img" aria-label={`Vuoroja jäljellä ${n}`} className="flex flex-wrap items-center justify-center gap-[.35em]">
    {Array.from({ length: kaikki }, (_, i) => <span key={i} className={`rounded-full ${className} ${i < n ? 'bg-paperi' : 'border-2 border-white/35'}`} />)}
  </span>
);

// ---------- televisio ----------

function Valinta({ v }: { v: C['v'] }) {
  void v;
  const sanat = [['Kello', 'alarm-clock'], ['Vene', 'sailboat'], ['Karhu', 'polar-bear']];
  const Laatikko = ({ nimi, children }: { nimi: string; children: ReactNode }) => (
    <section className="flex flex-col items-center gap-5 rounded-3xl bg-black/45 px-8 py-7">
      <h2 className="font-display text-4xl font-extrabold @3xl:text-6xl">{nimi}</h2>
      <div className="flex gap-4">{children}</div>
    </section>
  );
  return (
    <>
      <Otsikko>Sanoilla vai kuvilla?</Otsikko>
      <div className="flex flex-wrap items-center justify-center gap-8">
        <Laatikko nimi="Sanat">{sanat.map(([text, pic]) => <span key={text} className="relative h-20 w-32 @3xl:h-28 @3xl:w-44"><KorttiPinta k={{ text, pic, auki: false, vari: null }} merkki={null} varit={VARIT} /></span>)}</Laatikko>
        <Laatikko nimi="Kuvat">{['12', '1', '14'].map((kuva) => <span key={kuva} className="relative h-20 w-20 @3xl:h-28 @3xl:w-28"><KuvaPinta k={{ text: kuva, pic: 'photo-camera', kuva, auki: false, vari: null }} merkki={null} varit={VARIT} /></span>)}</Laatikko>
      </div>
      <Ohje>Äänestäkää puhelimella. Jos äänet menevät tasan, pelataan kuvilla.</Ohje>
    </>
  );
}

export const pariTulos = (v: C['v']): string => (v.loppu === 'voitto' ? 'Kaikki vihreät löytyivät!' : v.loppu === 'musta' ? 'Osuitte mustaan korttiin' : 'Tällä kertaa ei aivan riittänyt');

export function PariTv({ c }: { c: C }) {
  const { v } = c;
  if (v.kind === 'l-pari-valinta') return <Valinta v={v} />;
  const reveal = v.kind === 'l-pari-reveal';
  const arvaa = v.kind === 'l-pari-arvaa';
  const vuoro = v.vuoro as Puoli;
  const toimii = reveal ? null : arvaa ? toinen(vuoro) : vuoro;
  const kuvina = !!v.kuvina;
  const lauta = v.lauta as PariKortti[];
  const nimi = (u: string) => c.g.players[u]?.name ?? '';
  const viime = v.viime as { text: string; laji: PariLaji } | null;
  const viimeKuva = kuvina && viime ? lauta.find((k) => k.text === viime.text) : undefined;
  const laita = (p: Puoli) => {
    const nyt = toimii === p;
    const { nimi: puoli, vari } = PARI_PUOLET[p];
    const vihjeet = (v.vihjeet[p] as { s: string; n: number }[]);
    return (
      <Laita nimi={puoli} vari={vari} nyt={nyt}>
        {/* kuvapöydässä ei ole otsikkoriviä: yhteinen tilanne on laitojen yläosassa */}
        {kuvina && (p === 'a'
          ? <span className="flex items-center gap-[1cqh] text-[3.6cqh] leading-none font-extrabold"><Rasti ok className="h-[4.6cqh] w-[4.6cqh] text-[#3fcf80]" />Löydetty {v.loydetty}/{v.kaikki}</span>
          : <span className="flex flex-col items-center gap-[1cqh] text-[3.6cqh] leading-none font-extrabold">{v.rutistus ? 'Vuorot loppuivat' : <>Vuoroja jäljellä<Vuorot n={v.vuoroja} kaikki={v.kaikkiVuorot} className="h-[2cqh] w-[2cqh]" /></>}</span>)}
        <h2 className="flex items-center gap-[1.4cqh] leading-none font-extrabold" style={laitaan(4.6, `${puoli}MM`)}><span style={{ color: vari }}><Kuvio m={p} className="h-[5.4cqh] w-[5.4cqh]" /></span>{puoli}</h2>
        <p className="text-[3.1cqh] leading-tight font-semibold text-balance">{(v.puolet[p] as string[]).map(nimi).join(', ')}</p>
        <div className="flex w-full flex-1 flex-col items-center justify-center gap-[1.4cqh]">
          {nyt && !arvaa && <span className="text-[4.4cqh] leading-tight font-bold"><b className="block font-extrabold break-words" style={laitaan(5.6, nimi(v.antajat[p]))}>{nimi(v.antajat[p])}</b><span style={laitaan(4.4, 'vihjeen')}>lähettää vihjeen</span></span>}
          {nyt && arvaa && (v.rutistus
            ? <span className="text-[5cqh] leading-tight font-extrabold"><span style={laitaan(5, 'Arvatkaa')}>Arvatkaa ilman vihjettä!</span></span>
            : (
              <>
                <span className="text-[3.8cqh] leading-none font-bold">Arvatkaa</span>
                <span className="w-full rounded-2xl bg-white/8 px-[1cqh] py-[1.8cqh] [container-type:inline-size]"><b className="block leading-tight font-extrabold break-words" style={{ fontSize: `min(8cqh, ${150 / Math.max(5, ...(v.vihje.s || 'Kuunnelkaa').split(/[\s-]/).map((x: string) => x.length))}cqw)` }}>{v.vihje.s || 'Kuunnelkaa'}</b><b className="block font-display text-[9cqh] leading-none font-extrabold">{v.vihje.n}</b></span>
              </>
            ))}
          {v.valmis[p] && !reveal && <span className="text-[3.8cqh] leading-tight font-extrabold" style={{ color: LOYTYI }}>Tämän puolen kortit on löydetty</span>}
        </div>
        {/* aiemmat vihjeet jäävät näkyviin: niitä tarvitaan myöhemmillä vuoroilla ja lopussa */}
        {!reveal && vihjeet.length > 0 && <p className="text-[3cqh] leading-snug font-semibold"><span className="block opacity-75">Annetut vihjeet</span>{vihjeet.map((x, i) => <span key={i} className="mx-[.8cqh] inline-block font-extrabold">{x.s} {x.n}</span>)}</p>}
        {kuvina && (reveal ? p === 'b' : nyt) && (
          <>
            {(reveal || viime) && <p className="text-[3.2cqh] leading-tight font-extrabold">{!reveal && viimeKuva && <span className="mx-auto mb-[.8cqh] block h-[9cqh] w-[9cqh] overflow-hidden rounded-xl" style={{ background: KORTTIPOHJA }}><Koodikuva k={viimeKuva} /></span>}{reveal ? pariTulos(v) : viime!.laji === 'oma' ? 'oikein!' : 'ohi, vuoro vaihtui'}</p>}
            {c.tilanne}
          </>
        )}
      </Laita>
    );
  };
  const kortti = (i: number) => <div className={`absolute inset-0 ${reveal && lauta[i].laji === 'ei' ? 'opacity-45' : ''}`}><PariPinta k={lauta[i]} kuvina={kuvina} laji={reveal ? lauta[i].laji : null} /></div>;
  if (kuvina)
    return (
      <div className="flex min-h-0 w-full flex-1 [container-type:size]">
        <KuvaRuudukko n={lauta.length} vali={6} rinnakkain={KUVIA_RINNAKKAIN} laidat={[laita('a'), laita('b')]}>{kortti}</KuvaRuudukko>
      </div>
    );
  return (
    <div className="relative min-h-[24rem] w-full flex-1">
      <div className="absolute inset-0 flex flex-col gap-[1.6cqh] [container-type:size]">
        <div className="varjo grid h-[5.4cqh] grid-cols-[1fr_auto_1fr] items-center gap-[2cqh] text-[3.8cqh] leading-none font-extrabold">
          <span className="flex items-center gap-[1cqh]"><Rasti ok className="h-[5cqh] w-[5cqh] text-[#3fcf80]" />Löydetty {v.loydetty}/{v.kaikki}</span>
          <p className="text-center">
            {reveal ? pariTulos(v)
              : viime ? <>{viime.text}: {viime.laji === 'oma' ? 'oikein!' : 'ohi, vuoro vaihtui'}</>
                : v.rutistus ? 'Yksikin virhe päättää pelin!' : arvaa ? 'Valitkaa kortti puhelimesta' : 'Yksi sana ja luku'}
          </p>
          <span className="flex items-center justify-end gap-[1.2cqh]">{v.rutistus ? 'Vuorot loppuivat' : <>Vuoroja <Vuorot n={v.vuoroja} kaikki={v.kaikkiVuorot} className="h-[2.6cqh] w-[2.6cqh]" /></>}</span>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center gap-[2.4cqh]">
          {laita('a')}
          <Poyta className="gap-[1.2cqh]">{lauta.map((_, i) => <div key={i} className="relative aspect-[8/5] h-[17cqh]">{kortti(i)}</div>)}</Poyta>
          {laita('b')}
        </div>
      </div>
    </div>
  );
}

// ---------- puhelin ----------

/** Oman kartan merkintä ison kuvan alla. */
const PariTieto = ({ laji }: { laji: PariLaji }) => laji === 'oma'
  ? <span className="flex items-center gap-2 rounded-full px-4 py-1 text-[#06331a]" style={{ background: OMA_VARI }}><Rasti ok className="h-5 w-5" />Toinen puoli etsii tätä</span>
  : laji === 'musta' ? <span className="flex items-center gap-2 rounded-full bg-[#050709] px-4 py-1 ring-2 ring-white"><Kuvio m="musta" className="h-5 w-5" />Musta kortti: häviö</span>
    : <span className="text-white/75">Ei tarvitse löytää</span>;

export function PariPuhelin({ c }: { c: LeiriCtx }) {
  const { view: v, secret } = c;
  if (v.kind === 'l-pari-valinta')
    return (
      <>
        <Kehote>Sanoilla vai kuvilla?</Kehote>
        <div className="grid grid-cols-2 gap-3">
          {([['sanat', 'Sanat'], ['kuvat', 'Kuvat']] as const).map(([id, nimi]) => (
            <Nappi key={id} disabled={!c.canAnswer} valittu={c.sent === id} onClick={() => c.send(id)} className="min-h-44 flex-col !gap-3">
              {id === 'kuvat' && koodikuva('12')
                ? <span className="h-24 w-24 overflow-hidden rounded-xl" style={{ background: KORTTIPOHJA }}><Koodikuva k={{ pic: 'photo-camera', kuva: '12' }} /></span>
                : <span className="grid h-24 w-28 place-items-center rounded-xl text-2xl font-black text-muste" style={{ background: KORTTIPOHJA }}>{id === 'sanat' ? 'Vene' : <Ikoni n="photo-camera" className="h-16 w-16" />}</span>}
              {nimi}
            </Nappi>
          ))}
        </div>
        <p className="text-center text-white/80">Jos äänet menevät tasan, pelataan kuvilla.</p>
      </>
    );
  if (v.kind === 'l-pari-reveal') return <Iso><Merkki n={v.loppu === 'voitto' ? 'party-popper' : v.loppu === 'musta' ? 'skull-crossed-bones' : 'shaking-hands'} />{pariTulos(v)}<span className="text-lg font-normal text-white/85">Löysitte yhdessä {v.loydetty}/{v.kaikki}.</span></Iso>;

  const oma = PUOLET.find((p) => (v.puolet[p] as string[]).includes(c.uid));
  const kuvina = !!v.kuvina;
  const lauta = v.lauta as PariKortti[];
  const kartta = secret?.kartta as PariLaji[] | undefined;
  const vuoro = v.vuoro as Puoli;
  const antaja = c.players[v.antajat[vuoro]]?.name;
  const tilanne = (
    <div className="-mx-2 flex min-h-9 items-center justify-between gap-2 rounded-xl bg-black/40 px-2.5 py-1 text-sm font-extrabold">
      {oma && <span className="flex items-center gap-1.5" style={{ color: PARI_PUOLET[oma].vari }}><Kuvio m={oma} className="h-5 w-5" />{PARI_PUOLET[oma].nimi}</span>}
      <span className="flex items-center gap-1" role="img" aria-label={`Löydetty ${v.loydetty}/${v.kaikki}`}><Rasti ok className="h-5 w-5 text-[#3fcf80]" />{v.loydetty}/{v.kaikki}</span>
      <Vuorot n={v.vuoroja} kaikki={v.kaikkiVuorot} className="h-2.5 w-2.5" />
    </div>
  );
  const eiVoi = (i: number) => lauta[i].loydetty || (!!oma && lauta[i].ohi[oma]);
  const poyta = (merkit?: PariLaji[], valitse?: (i: number) => void) => kuvina ? (
    <KuvaPoyta
      kortit={lauta.map((k, i) => ({ i, k, lukossa: !c.canAnswer || eiVoi(i), tieto: merkit && <PariTieto laji={merkit[i]} /> }))}
      avattu={(i) => lauta[i].loydetty}
      nimi={(i) => `Kuva ${i + 1}${kortinTieto({ auki: lauta[i].loydetty }, merkit?.[i] === 'oma' ? 'a' : merkit?.[i], 'a')}`}
      valitse={valitse}
      valittu={valitse && c.sent !== undefined && c.sent !== 'ohi' ? Number(c.sent) : undefined}
    >
      {(i) => <PariPinta k={lauta[i]} kuvina laji={merkit?.[i]} oma={valitse ? oma : undefined} valittu={!!valitse && c.sent === String(i)} />}
    </KuvaPoyta>
  ) : (
    <Poyta className={`-mx-2 ${merkit ? 'gap-2' : 'gap-1'}`}>
      {lauta.map((k, i) => (
        <button key={i} type="button" aria-label={k.text} disabled={!valitse || !c.canAnswer || eiVoi(i)} aria-pressed={valitse ? c.sent === String(i) : undefined} onClick={() => valitse?.(i)} className="relative aspect-[8/5] w-full rounded-lg" lang="fi">
          <PariPinta k={k} laji={merkit?.[i]} oma={valitse ? oma : undefined} valittu={!!valitse && c.sent === String(i)} />
        </button>
      ))}
    </Poyta>
  );
  const jaljella = kartta ? kartta.filter((x, i) => x === 'oma' && !lauta[i].loydetty).length : 0;
  const omaKartta = kartta && (
    <>
      {poyta(kartta)}
      <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-extrabold text-white">
        <span className="flex items-center gap-1.5"><span className="grid h-5 w-5 place-items-center rounded-full text-[#06331a]" style={{ background: OMA_VARI }}><Rasti ok className="h-3.5 w-3.5" /></span>toinen puoli etsii</span>
        <span className="flex items-center gap-1.5"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#050709] ring-2 ring-white"><Kuvio m="musta" className="h-3.5 w-3.5" /></span>häviö</span>
      </p>
    </>
  );
  const seuraa = (otsikko: ReactNode, ohje: string) => <div className={pino(kuvina)}>{tilanne}<Kehote>{otsikko}</Kehote><p className="text-center text-white/80 matala:text-sm">{ohje}</p>{omaKartta}</div>;
  const omallaPuolella = oma === vuoro;

  if (v.kind === 'l-pari-vihje') {
    if (!c.minun) {
      if (omallaPuolella) return seuraa(<>{antaja} lähettää vihjeen</>, 'Keksikää se yhdessä kuiskaten.');
      return seuraa('Toinen puoli keksii vihjettä', v.valmis[oma ?? 'a'] ? 'Teidän korttinne on jo löydetty.' : 'Miettikää jo omaa vihjettänne.');
    }
    return (
      <div className={pino(kuvina)}>
        {tilanne}
        <p className="flex items-center justify-center gap-2 text-center text-lg leading-tight font-extrabold">Vihreitä jäljellä <span className="rounded-lg px-2 py-0.5 text-[#06331a]" style={{ background: OMA_VARI }}>{jaljella}</span></p>
        {omaKartta}
        <VihjeKentta c={c} kuvina={kuvina} />
      </div>
    );
  }
  if (!c.minun)
    return seuraa(v.rutistus ? 'Toinen puoli arvaa ilman vihjettä' : v.vihje.s ? `Vihje: ${v.vihje.s}, ${v.vihje.n}` : `Vihje sanotaan ääneen, ${v.vihje.n}`, v.rutistus ? 'Yksikin virhe päättää pelin. Älkää auttako!' : 'Toinen puoli arvaa. Älkää auttako, älkää edes ilmeillä.');
  const aiemmat = (v.vihjeet[vuoro] as { s: string; n: number }[]).slice(0, v.rutistus || !v.vihje?.s ? undefined : -1);
  return (
    <div className={pino(kuvina)}>
      {tilanne}
      <Kehote>{v.rutistus ? 'Viimeinen mahdollisuus!' : `${v.vihje.s || 'Vihje sanotaan ääneen'}: ${v.vihje.n}`}</Kehote>
      <p className="line-clamp-2 text-center text-sm text-white/85">{aiemmat.length ? <>Aiemmat vihjeet: <b>{aiemmat.map((x) => `${x.s} ${x.n}`).join(', ')}</b></> : kuvina ? kuvanOhje(c.sent, c.odotus) : 'Sopikaa yhdessä. Eniten ääniä saanut kortti avataan.'}</p>
      {poyta(undefined, (i) => c.send(String(i)))}
      {v.rutistus
        ? <p className="text-center font-bold">Vihjeitä ei enää tule ja yksikin virhe päättää pelin.</p>
        : <Nappi disabled={!c.canAnswer || !v.osumia} valittu={c.sent === 'ohi'} onClick={() => c.send('ohi')}>{v.osumia ? 'Lopeta vuoro' : 'Arvatkaa ainakin yksi'}</Nappi>}
    </div>
  );
}
