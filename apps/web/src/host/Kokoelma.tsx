import { useEffect, useState, type ReactNode } from 'react';
import {
  arvoPelit, DEFAULT_COUNTS, KATEGORIAT, kestoArvio, kokoelmaOf, LEIRIPELIT, LUKEMATTA, MAX_KIERROKSIA, ohjelmanPelaajat, ohjelmanTapa, onValikossa, pelaajiaVahintaan, PLAN_TEMPLATES, rajaaKierrokset,
  tapaValittavissa, vaatiiTiimit, type Kategoria, type LeiriModeId, type ModeId, type PlanItem, type Tapa, type Team,
} from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { Ikoni, Nuoli } from '../leiri/osat.tsx';
import { KokoelmaKuva, PeliKuva, PeliLogo, PeliTausta } from '../leiri/pelikuvat.tsx';
import { PaikkaNappi, type PaikkaValinta } from './Paikat.tsx';
import { lueKokoelmat, poistaKokoelma, tallennaKokoelma } from '../lib/kokoelmat.ts';
import { type Valinta } from '../lib/ohjelma.ts';
import type { Valikko } from '../lib/shared.ts';
import { pelinTapa, perheittain, suodata, tarvitaanSivulla } from '../lib/suodatin.ts';
import { Haku, Koodiperhe, Luokat, Pikatiedot, useSuodatin, valikonNimi } from './Suodattimet.tsx';

/** Kierroksilla-pelissä luku on sanojen määrä: kierroksia on aina kolme. */
export const maaranNimi = (m: ModeId) => (m === 'kolme' ? t.host.sanoja : t.host.kierroksia);
const ARVONTA = [3, 5, 8, 10];
const kopio = (p: readonly PlanItem[]) => p.map((x) => ({ ...x }));
const toiminto = 'flex min-h-11 items-center gap-2 rounded-xl bg-white/12 px-3.5 py-2 font-bold hover:bg-white/20 disabled:opacity-40';

/** Himmennys alkaa vasta, kun pelaajia on kaksi: tyhjässä aulassa kaikki olisi himmeänä. */
const puuttuu = (tarvitaan: number, pelaajia: number | undefined) => pelaajia !== undefined && pelaajia >= 2 && pelaajia < tarvitaan;

/** Saavatko tiimit eri määrän vuoroja: vain Saunamittarissa yksi tiimi on vuorollaan pääosassa. */
const epatasan = (item: PlanItem, leirit: Team[] | undefined) => item.mode === 'mittari' && !!leirit?.length && item.count % leirit.length !== 0;

/** Pelin tunnus pienenä. */
export const Merkki = ({ m }: { m: LeiriModeId }) => <span className="block h-12 w-12 shrink-0 overflow-hidden rounded-lg"><PeliKuva m={m} /></span>;

/** Luku, jota säädetään isoilla − ja + -napeilla. */
const Askellin = ({ nimi, arvo, vahenna, lisaa }: { nimi: string; arvo?: number; vahenna?: () => void; lisaa?: () => void }) => (
  <span className="flex flex-wrap items-center gap-2">
    <span className="font-bold">{nimi}</span>
    <button type="button" disabled={!vahenna} onClick={vahenna} aria-label={t.host.vahemman} className="grid h-12 w-12 place-items-center rounded-xl bg-white/12 text-2xl font-black hover:bg-white/20 disabled:opacity-30">−</button>
    {arvo !== undefined && <output aria-live="polite" className="w-10 text-center text-3xl font-black tabular-nums">{arvo}</output>}
    <button type="button" disabled={!lisaa} onClick={lisaa} aria-label={t.host.enemman} className="grid h-12 w-12 place-items-center rounded-xl bg-white/12 text-2xl font-black hover:bg-white/20 disabled:opacity-30">+</button>
  </span>
);
const Kierrokset = ({ item, aseta }: { item: PlanItem; aseta: (n: number) => void }) => (
  <Askellin nimi={maaranNimi(item.mode)} arvo={item.count} vahenna={item.count > 1 ? () => aseta(item.count - 1) : undefined} lisaa={item.count < MAX_KIERROKSIA ? () => aseta(item.count + 1) : undefined} />
);

/** Tiimeinä vai jokainen itse. */
const TapaValinta = ({ tapa, aseta }: { tapa: Tapa; aseta: (x: Tapa) => void }) => (
  <div role="group" aria-label={t.host.tapa} className="flex flex-wrap items-center gap-2">
    <span className="font-bold">{t.host.tapa}</span>
    <span className="flex gap-1">
      {(['tiimi', 'yksin'] as const).map((x) => (
        <button key={x} type="button" aria-pressed={tapa === x} onClick={() => aseta(x)} className={`min-h-11 rounded-lg px-3 font-bold ${tapa === x ? 'bg-paperi text-muste' : 'bg-white/10'}`}>{x === 'tiimi' ? t.host.tiimeina : t.host.yksin}</button>
      ))}
    </span>
  </div>
);

/** Pelaajamäärä ja kesto; himmeässä kortissa se, montako pelaajaa puuttuu. */
const Tiedot = ({ tarvitaan, kesto, pelaajia, himmea, lukematta = false }: { tarvitaan: number; kesto: number; pelaajia?: number; himmea: boolean; lukematta?: boolean }) =>
  himmea ? (
    <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-0.5 text-sm font-bold text-accent [&_svg]:h-4 [&_svg]:w-4"><Icon.users /> {t.host.puuttuuPelaajia(tarvitaan, pelaajia!)}</span>
  ) : <Pikatiedot tarvitaan={tarvitaan} kesto={kesto} lukematta={lukematta} />;

/** Valintakortti pelille ja kokoelmalle. Valittu kortti levenee koko riville ja näyttää loput tiedot. */
function Kortti({ merkki, tausta, nimi, kuvaus, valittu, himmea, onValitse, tiedot, children, id, pysty = false }: {
  /** kuva kortin vasempaan laitaan reunasta reunaan */
  merkki: ReactNode; /** tekstiosan taustakuva */ tausta?: ReactNode; nimi: string; kuvaus: string; valittu: boolean; himmea: boolean; onValitse: () => void; tiedot: ReactNode; children?: ReactNode; id: string;
  /** kolmen rivissä kuva on tekstin yläpuolella, kun sivulle ei jää tilaa */
  pysty?: boolean;
}) {
  const p = pysty && !valittu;
  return (
    <li data-kortti={id} data-himmea={himmea || undefined} className={`relative overflow-hidden rounded-2xl ${valittu ? 'col-span-full bg-[#22303b] ring-3 ring-accent' : himmea ? 'pelikortti bg-[#18232c]' : 'pelikortti bg-[#1b2731]'}`}>
      <button type="button" aria-pressed={valittu} onClick={onValitse} className={`flex w-full items-stretch text-left ${p ? '@3xl:flex-col @5xl:flex-row' : ''} ${valittu ? 'min-h-40' : 'h-full min-h-28'}`}>
        <span className={`relative block shrink-0 ${valittu ? 'w-28 @xl:w-44' : 'w-24 @xl:w-32'} ${p ? '@3xl:h-36 @3xl:w-full @5xl:h-auto @5xl:w-32' : ''} ${himmea ? 'opacity-45 grayscale' : ''}`}><span className="absolute inset-0">{merkki}</span></span>
        <span className="relative isolate flex min-w-0 flex-1 items-center">
          {tausta}
          <span className="min-w-0 flex-1 px-4 py-3">
          <span className={himmea ? 'block opacity-50' : 'block'}>
            <span className={`block leading-tight font-bold ${valittu ? 'text-2xl' : 'text-xl'}`}>{nimi}</span>
            <span className="mt-0.5 block text-[0.95rem] leading-snug text-white/80">{kuvaus}</span>
          </span>
          {tiedot}
          </span>
          {valittu && <span className="m-3 hidden shrink-0 self-start rounded-full bg-accent px-3 py-1 text-sm font-extrabold text-muste @lg:block">{t.host.valittu}</span>}
        </span>
      </button>
      {valittu && children && <div className="flex flex-col gap-3 px-4 pt-3 pb-4">{children}</div>}
    </li>
  );
}

/**
 * Pelin valinta: luokat välilehtinä ja kokoelmat omallaan. Sama valikko on televisiossa, vetäjän puhelimessa ja Kokeile-sivulla.
 * Omat kokoelmat talletetaan tämän selaimen muistiin.
 */
export function Kokoelma({ valinta, aseta, pelaajia, leirit, esittely, esittelyTeksti = t.host.katsoEsittely, vainKokoelmat = false, paikat }: {
  valinta: Valinta;
  aseta: (v: Valinta) => void;
  /** puuttuu, kun pelaajamäärällä ei ole väliä (kokeilu) */
  pelaajia?: number;
  leirit?: Team[];
  /** avaa pelin esittelyn televisiossa */
  esittely?: (m: LeiriModeId) => void;
  esittelyTeksti?: string;
  vainKokoelmat?: boolean;
  /** Vakoojan paikkojen valinta */
  paikat?: PaikkaValinta;
}) {
  const { plan } = valinta;
  const [sivulla, setSivulla] = useState<Valikko>(vainKokoelmat ? 'kokoelma' : valinta.kategoria);
  // välilehti seuraa toisella laitteella tehtyä valintaa
  const avain = `${valinta.kategoria}/${plan.map((x) => x.mode).join()}`;
  useEffect(() => {
    if (plan.length) setSivulla(valinta.kategoria);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [avain]);
  const [rajaus, setRajaus] = useSuodatin();
  const tarve = (m: LeiriModeId, k: Valikko) => tarvitaanSivulla(m, k, valinta.tapa);
  const valilehdet = <Luokat sivu={sivulla} aseta={setSivulla} maara={(k) => (k === 'kokoelma' ? PLAN_TEMPLATES.length : suodata(k, rajaus, valinta.tapa).length)} />;
  const ohje = (teksti: string, himmeita: boolean) => (
    <p className="leading-snug text-white/85">{teksti} {pelaajia !== undefined && pelaajia < 2 ? <b className="text-white">{t.host.liittykaa}</b> : himmeita ? t.host.himmeat : ''}</p>
  );

  if (sivulla === 'kokoelma')
    return (
      <div className="@container flex flex-col gap-4">
        {!vainKokoelmat && valilehdet}
        {ohje(t.host.kokoelmaOhje, PLAN_TEMPLATES.some((x) => puuttuu(ohjelmanPelaajat(x.plan, x.tapa), pelaajia)))}
        <Kokoelmat valinta={valinta} aseta={aseta} pelaajia={pelaajia} leirit={leirit} paikat={paikat} />
      </div>
    );

  const yksi = plan.length === 1 ? plan[0] : null;
  const pelit = suodata(sivulla, rajaus, valinta.tapa);
  const himmeat = pelit.filter((m) => puuttuu(tarve(m, sivulla), pelaajia));
  const kortti = (m: LeiriModeId, pysty = false) => {
    const pelitapa = pelinTapa(m, sivulla, valinta.tapa, pelaajia);
    // sama peli voi olla usealla välilehdellä: valittuna se näkyy siellä, missä sen tapa on sama
    const on = yksi?.mode === m && ohjelmanTapa(plan, valinta.tapa) === ohjelmanTapa([{ mode: m, count: 1 }], sivulla === 'kaikki' ? valinta.tapa : pelitapa);
    const item = on ? yksi! : { mode: m, count: DEFAULT_COUNTS[m] };
    const tarvitaan = on ? pelaajiaVahintaan(m, ohjelmanTapa(plan, valinta.tapa)) : tarve(m, sivulla);
    const himmea = himmeat.includes(m);
    return (
      <Kortti
        key={m} id={m} pysty={pysty} nimi={t.modes[m].name} kuvaus={on ? t.modes[m].rule : t.kuvaukset[m]} merkki={<PeliLogo m={m} />} tausta={<PeliTausta m={m} himmea={himmea} />} valittu={on} himmea={himmea}
        onValitse={() => aseta({ plan: [item], tapa: pelitapa, kategoria: sivulla })}
        tiedot={<Tiedot tarvitaan={tarvitaan} kesto={kestoArvio([item])} pelaajia={pelaajia} himmea={himmea} lukematta={LUKEMATTA.includes(m)} />}
      >
        {on && (
          <>
            {(sivulla === 'lapset' || sivulla === 'kaikki') && tapaValittavissa(m) && <TapaValinta tapa={valinta.tapa} aseta={(tapa) => aseta({ ...valinta, tapa })} />}
            <Kierrokset item={item} aseta={(n) => aseta({ ...valinta, plan: [{ ...item, count: rajaaKierrokset(n) }] })} />
            <div className="flex flex-wrap gap-2">
              {m === 'vakooja' && paikat && <PaikkaNappi {...paikat} />}
              {esittely && <button type="button" data-testid="esittely" onClick={() => esittely(m)} className="flex min-h-12 items-center gap-2 rounded-xl bg-paperi px-4 text-lg font-extrabold text-muste hover:brightness-95"><Icon.play /> {esittelyTeksti}</button>}
              <a href={`/kokeile?peli=${m}&kierroksia=${item.count}`} target="_blank" rel="noopener" data-testid="kokeile" className={toiminto}>
                <Icon.kokeile />{t.host.kokeileYksin}
              </a>
            </div>
            {epatasan(item, leirit) && <span className="text-sm text-white/75">{t.host.turnsNote}</span>}
          </>
        )}
      </Kortti>
    );
  };
  // ryhmä on himmeiden joukossa vasta, kun mitään sen peliä ei voi pelata
  const ryhmat = perheittain(pelit);
  const estynyt = (r: LeiriModeId[]) => r.every((m) => himmeat.includes(m));
  return (
    <div className="@container flex flex-col gap-4">
      {valilehdet}
      <Haku s={rajaus} aseta={setRajaus} osumia={pelit.length} />
      {ohje(sivulla === 'kaikki' ? '' : t.kategoriat[sivulla].kuvaus, himmeat.length > 0)}
      <ul aria-label={valikonNimi(sivulla)} className="grid grid-flow-dense grid-cols-1 gap-3 @xl:grid-cols-2 @5xl:grid-cols-3">
        {[...ryhmat.filter((r) => !estynyt(r)), ...ryhmat.filter(estynyt)].map((r) => (r.length === 1 ? kortti(r[0]) : (
          <Koodiperhe key="koodi" pelit={r} valittu={!!yksi && (r as ModeId[]).includes(yksi.mode)} leveys="@xl:col-span-2" ruudukko="grid-flow-dense grid-cols-1 @3xl:grid-cols-3">{r.map((m) => kortti(m, r.length > 2))}</Koodiperhe>
        )))}
      </ul>
    </div>
  );
}

// ---------- kokoelmat ----------

/** Kokoelman osat järjestyksessä: mikä osa kullakin pelillä on tarinassa. */
export const Juoni = ({ plan, nyt }: { plan: readonly PlanItem[]; nyt?: number }) => {
  const k = kokoelmaOf(plan);
  return (
    <ol className="flex flex-col">
      {plan.map((x, i) => (
        <li key={i} className={`relative flex items-center gap-3 py-1.5 ${nyt !== undefined && i !== nyt ? 'opacity-60' : ''}`}>
          {i > 0 && <span aria-hidden className="absolute -top-2 left-6 h-4 w-0.5 bg-white/35" />}
          <Merkki m={x.mode} />
          <span className="min-w-0 leading-tight">
            {k && <span className="block font-extrabold">{t.kokoelmat[k.id].osat[i]}</span>}
            <span className={k ? 'text-sm text-white/75' : 'font-bold'}>{t.modes[x.mode].name}</span>
          </span>
        </li>
      ))}
    </ol>
  );
};

function Kokoelmat({ valinta, aseta, pelaajia, leirit, paikat }: { paikat?: PaikkaValinta; valinta: Valinta; aseta: (v: Valinta) => void; pelaajia?: number; leirit?: Team[] }) {
  const { plan } = valinta;
  const [omat, setOmat] = useState(lueKokoelmat);
  const [muokkaus, setMuokkaus] = useState(false);
  const [arvottavia, setArvottavia] = useState(3);
  const [luokka, setLuokka] = useState<Kategoria>('tiimi');
  const monta = valinta.kategoria === 'kokoelma' && plan.length > 0;
  const valmis = monta ? kokoelmaOf(plan) : undefined;
  const muuta = (p: PlanItem[], tapa = valinta.tapa) => aseta({ plan: p, tapa, kategoria: 'kokoelma' });
  const oma = monta && !valmis;
  const samat = (p: PlanItem[]) => p.length === plan.length && p.every((x, i) => x.mode === plan[i].mode);
  const omaValittu = oma ? omat.find((x) => samat(x.plan)) : undefined;
  const tapaVapaa = (p: readonly PlanItem[]) => p.some((x) => tapaValittavissa(x.mode)) && !p.some((x) => vaatiiTiimit(x.mode));
  const kaikkiin = (d: number) => muuta(plan.map((x) => ({ ...x, count: rajaaKierrokset(x.count + d) })));
  const asetukset = (
    <>
      <Juoni plan={plan} />
      {tapaVapaa(plan) && <TapaValinta tapa={valinta.tapa} aseta={(tapa) => muuta(plan, tapa)} />}
      <Askellin nimi={t.host.allLength} vahenna={plan.some((x) => x.count > 1) ? () => kaikkiin(-1) : undefined} lisaa={() => kaikkiin(1)} />
      {paikat && plan.some((x) => x.mode === 'vakooja') && <PaikkaNappi {...paikat} />}
      <button type="button" aria-expanded={muokkaus} onClick={() => setMuokkaus(!muokkaus)} className={`${toiminto} self-start`}><Icon.edit /> {t.host.muokkaaKokoelmaa}</button>
      {muokkaus && <Muokkain plan={plan} muuta={(p) => muuta(p)} tapa={valinta.tapa} pelaajia={pelaajia} leirit={leirit} tallenna={(nimi) => setOmat(tallennaKokoelma(nimi, kopio(plan), valinta.tapa))} />}
    </>
  );
  const tiedot = (p: PlanItem[], tapa: Tapa) => {
    const tarvitaan = ohjelmanPelaajat(p, tapa);
    const himmea = puuttuu(tarvitaan, pelaajia);
    return { himmea, tiedot: <Tiedot tarvitaan={tarvitaan} kesto={kestoArvio(p)} pelaajia={pelaajia} himmea={himmea} /> };
  };
  const rivit = PLAN_TEMPLATES.map((x) => {
    const on = valmis?.id === x.id;
    return { x, on, ...tiedot(on ? plan : x.plan, on ? valinta.tapa : x.tapa) };
  });
  return (
    <div className="flex flex-col gap-5">
      <ul aria-label={t.host.kokoelmalla} className="grid grid-flow-dense grid-cols-1 gap-2 @3xl:grid-cols-2">
        {[...rivit.filter((r) => !r.himmea), ...rivit.filter((r) => r.himmea)].map(({ x, on, himmea, tiedot: rivi }) => (
          <Kortti key={x.id} id={x.id} nimi={t.kokoelmat[x.id].nimi} kuvaus={t.kokoelmat[x.id].idea} merkki={<KokoelmaKuva id={x.id} pelit={x.plan.map((p) => p.mode)} />} tausta={<PeliTausta m="mansikkaniemi" himmea={himmea} />} valittu={on} himmea={himmea} tiedot={rivi} onValitse={() => muuta(kopio(x.plan), x.tapa)}>
            {on && asetukset}
          </Kortti>
        ))}
        {omat.map((x) => {
          const on = omaValittu === x;
          const tapa = x.tapa ?? 'tiimi';
          return (
            <Kortti key={`oma-${x.nimi}`} id={`oma-${x.nimi}`} nimi={x.nimi} kuvaus={x.plan.map((p) => t.modes[p.mode].name).join(', ')} merkki={<KokoelmaKuva pelit={x.plan.map((p) => p.mode)} />} tausta={<PeliTausta m="mansikkaniemi" />} valittu={on} {...tiedot(on ? plan : x.plan, on ? valinta.tapa : tapa)} onValitse={() => muuta(kopio(x.plan), tapa)}>
              {on && <>{asetukset}<button type="button" onClick={() => setOmat(poistaKokoelma(x.nimi))} className="self-start text-sm font-bold underline underline-offset-4">{t.host.remove} {x.nimi}</button></>}
            </Kortti>
          );
        })}
      </ul>
      {oma && !omaValittu && (
        <section aria-label={t.host.tamaKokoelma} className="flex flex-col gap-3 rounded-2xl bg-white/14 p-3 ring-4 ring-accent">
          <h3 className="text-2xl leading-tight font-extrabold">{t.host.tamaKokoelma}: {t.host.pelia(plan.length)}</h3>
          {tiedot(plan, valinta.tapa).tiedot}
          {asetukset}
        </section>
      )}
      <section aria-label={t.host.arvonta} className="flex flex-col gap-2 rounded-2xl bg-white/8 p-3">
        <h3 className="flex items-center gap-2 text-lg font-extrabold"><Ikoni n="dice-six-faces-five" className="h-8 w-8" />{t.host.arvonta}</h3>
        <p className="text-sm leading-snug text-white/80">{t.host.arvontaOhje}</p>
        <div className="flex flex-wrap gap-2">
          <select value={luokka} onChange={(e) => setLuokka(e.target.value as Kategoria)} aria-label={t.host.plan} className="min-h-11 rounded-lg bg-ink2 px-2 font-bold">
            {KATEGORIAT.map((k) => <option key={k} value={k}>{t.kategoriat[k].nimi}</option>)}
          </select>
          <select value={arvottavia} onChange={(e) => setArvottavia(Number(e.target.value))} aria-label={t.host.arvottavia} className="min-h-11 rounded-lg bg-ink2 px-2 font-bold">
            {ARVONTA.map((m) => <option key={m} value={m}>{t.host.pelia(m)}</option>)}
          </select>
          <button type="button" onClick={() => muuta(arvoPelit(arvottavia, Date.now(), { kategoria: luokka, pelaajia: pelaajia === undefined || pelaajia < 2 ? 99 : pelaajia }), luokka === 'tiimi' || luokka === 'lapset' ? 'tiimi' : 'yksin')} className={toiminto}>{t.host.random}</button>
        </div>
      </section>
      {!monta && <button type="button" onClick={() => { setMuokkaus(true); muuta([{ mode: 'mittari', count: DEFAULT_COUNTS.mittari }, { mode: 'eniten', count: DEFAULT_COUNTS.eniten }]); }} className={`${toiminto} self-start`}>+ {t.host.omaKokoelma}</button>}
    </div>
  );
}

/** Kokoelman pelit yksitellen: järjestys, kierrokset, lisäys ja talletus. */
function Muokkain({ plan, muuta, tapa, pelaajia, leirit, tallenna }: { plan: PlanItem[]; muuta: (p: PlanItem[]) => void; tapa: Tapa; pelaajia?: number; leirit?: Team[]; tallenna: (nimi: string) => void }) {
  const [lisaa, setLisaa] = useState(false);
  const [nimi, setNimi] = useState('');
  const edit = (i: number, count: number) => muuta(plan.map((x, j) => (j === i ? { ...x, count } : x)));
  const siirra = (i: number, d: number) => {
    const p = [...plan];
    [p[i], p[i + d]] = [p[i + d], p[i]];
    muuta(p);
  };
  const nuoli = 'grid h-10 w-10 place-items-center rounded-lg text-white/70 hover:bg-white/10 disabled:opacity-20';
  return (
    <div className="flex flex-col gap-3">
      <ol className="flex flex-col gap-1.5">
        {plan.map((item, i) => {
          const tarvitaan = pelaajiaVahintaan(item.mode, tapa);
          return (
            <li key={i} className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl bg-black/25 px-2 py-1.5">
              <span className="w-5 text-center text-sm font-black text-white/60">{i + 1}</span>
              <span className="min-w-32 flex-1 leading-tight font-bold">
                {t.modes[item.mode].name}
                {puuttuu(tarvitaan, pelaajia) && <span className="block text-sm text-accent">{t.host.puuttuuPelaajia(tarvitaan, pelaajia!)}</span>}
                {epatasan(item, leirit) && <span className="block text-xs font-normal text-white/70">{t.host.turnsNote}</span>}
              </span>
              <input
                type="number" min={1} max={MAX_KIERROKSIA} value={item.count}
                onChange={(e) => edit(i, rajaaKierrokset(Number(e.target.value)))}
                aria-label={`${maaranNimi(item.mode)}: ${t.modes[item.mode].name}`}
                className="h-10 w-14 rounded-lg bg-ink2 px-1 text-center font-bold text-white"
              />
              <span className="flex">
                <button type="button" disabled={i === 0} onClick={() => siirra(i, -1)} aria-label={t.host.moveUp} className={nuoli}><Nuoli ylos className="h-4 w-4" /></button>
                <button type="button" disabled={i === plan.length - 1} onClick={() => siirra(i, 1)} aria-label={t.host.moveDown} className={nuoli}><Nuoli ylos={false} className="h-4 w-4" /></button>
                <button type="button" disabled={plan.length === 1} onClick={() => muuta(plan.filter((_, j) => j !== i))} aria-label={`${t.host.remove} ${t.modes[item.mode].name}`} className={nuoli}><Icon.close /></button>
              </span>
            </li>
          );
        })}
      </ol>
      <button type="button" aria-expanded={lisaa} onClick={() => setLisaa(!lisaa)} disabled={plan.length >= 24} className={`${toiminto} self-start`}>+ {t.host.addGame}</button>
      {lisaa && (
        <div className="grid grid-cols-1 gap-1.5 @xl:grid-cols-2 @5xl:grid-cols-3">
          {LEIRIPELIT.filter(onValikossa).sort((a, b) => t.modes[a].name.localeCompare(t.modes[b].name, 'fi')).map((m) => (
            <button key={m} type="button" onClick={() => muuta([...plan, { mode: m, count: DEFAULT_COUNTS[m] }])} className={`flex items-center gap-2 rounded-xl bg-white/8 px-2 py-1.5 text-left hover:bg-white/16 ${puuttuu(pelaajiaVahintaan(m, tapa), pelaajia) ? 'opacity-45' : ''}`}>
              <Merkki m={m} />
              <span className="min-w-0 leading-tight"><span className="block font-bold">{t.modes[m].name}</span><span className="block text-xs text-white/75">{t.kuvaukset[m]}</span></span>
            </button>
          ))}
        </div>
      )}
      <form
        className="flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const n = nimi.trim().slice(0, 30);
          if (!n || !plan.length) return;
          tallenna(n);
          setNimi('');
        }}
      >
        <input value={nimi} onChange={(e) => setNimi(e.target.value)} maxLength={30} placeholder={t.host.collectionName} aria-label={t.host.collectionName} className="min-h-11 min-w-0 flex-1 rounded-lg bg-ink2 px-3" />
        <button type="submit" disabled={!nimi.trim() || !plan.length} className={toiminto}>{t.host.saveAs}</button>
      </form>
    </div>
  );
}
