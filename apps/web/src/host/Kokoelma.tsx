import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  arvoPelit, DEFAULT_COUNTS, KATEGORIAT, kestoArvio, kokoelmaOf, KOODIPELIT, LEIRIPELIT, LUKEMATTA, MAX_KIERROKSIA, ohjelmanPelaajat, ohjelmanTapa, onValikossa, pelaajiaVahintaan, PLAN_TEMPLATES, rajaaKierrokset,
  tapaValittavissa, vaatiiTiimit, type Kategoria, type LeiriModeId, type ModeId, type PlanItem, type Tapa, type Team,
} from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { Ikoni, Nuoli } from '../leiri/osat.tsx';
import { kansikuva, KokoelmaKuva, kuvapohja, PeliKuva, PeliLogo, runko, savy } from '../leiri/pelikuvat.tsx';
import { Juliste, JULISTERUUDUKKO, Koodinauha, useSarakkeet } from './Juliste.tsx';
import { PaikkaNappi, type PaikkaValinta } from './Paikat.tsx';
import { lueKokoelmat, poistaKokoelma, tallennaKokoelma } from '../lib/kokoelmat.ts';
import { type Valinta } from '../lib/ohjelma.ts';
import type { Valikko } from '../lib/shared.ts';
import { avatunYmparilla, pelinTapa, perheittain, suodata, tarvitaanSivulla } from '../lib/suodatin.ts';
import { Haku, Pikatiedot, useSuodatin, valikonNimi } from './Suodattimet.tsx';

/** Kierroksilla-pelissä luku on sanojen määrä: kierroksia on aina kolme. */
export const maaranNimi = (m: ModeId) => (m === 'kolme' ? t.host.sanoja : t.host.kierroksia);
const ARVONTA = [3, 5, 8, 10];
/** Television aloitusnappi. valmis = sillä voi aloittaa; muuten se vain kertoo, mitä puuttuu. */
type Aloitus = { nappi: ReactNode; valmis: boolean };
const kopio = (p: readonly PlanItem[]) => p.map((x) => ({ ...x }));
const toiminto = 'flex min-h-11 items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 font-bold hover:bg-white/18 disabled:opacity-40';
/** Asetusrivi avatussa kortissa: nimi vasemmalla, säädin oikealla. */
const rivi = 'flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2';
const askel = 'grid h-11 w-11 place-items-center rounded-full text-2xl font-black hover:bg-white/15 disabled:opacity-25';

/** Himmennys alkaa vasta, kun pelaajia on kaksi: tyhjässä aulassa kaikki olisi himmeänä. */
const puuttuu = (tarvitaan: number, pelaajia: number | undefined) => pelaajia !== undefined && pelaajia >= 2 && pelaajia < tarvitaan;

/** Saavatko tiimit eri määrän vuoroja: vain Saunamittarissa yksi tiimi on vuorollaan pääosassa. */
const epatasan = (item: PlanItem, leirit: Team[] | undefined) => item.mode === 'mittari' && !!leirit?.length && item.count % leirit.length !== 0;

/** Pelin tunnus pienenä. */
export const Merkki = ({ m }: { m: LeiriModeId }) => <span className="block h-12 w-12 shrink-0 overflow-hidden rounded-lg"><PeliKuva m={m} /></span>;

/** Luku, jota säädetään − ja + -napeilla. */
const Askellin = ({ nimi, arvo, vahenna, lisaa }: { nimi: string; arvo?: number; vahenna?: () => void; lisaa?: () => void }) => (
  <div className={rivi}>
    <span className="font-bold">{nimi}</span>
    <span className="flex items-center rounded-full bg-black/30 p-1">
      <button type="button" disabled={!vahenna} onClick={vahenna} aria-label={t.host.vahemman} className={askel}>−</button>
      {arvo !== undefined && <output aria-live="polite" className="w-10 text-center text-2xl font-black tabular-nums">{arvo}</output>}
      <button type="button" disabled={!lisaa} onClick={lisaa} aria-label={t.host.enemman} className={askel}>+</button>
    </span>
  </div>
);
const Kierrokset = ({ item, aseta }: { item: PlanItem; aseta: (n: number) => void }) => (
  <Askellin nimi={maaranNimi(item.mode)} arvo={item.count} vahenna={item.count > 1 ? () => aseta(item.count - 1) : undefined} lisaa={item.count < MAX_KIERROKSIA ? () => aseta(item.count + 1) : undefined} />
);

/** Tiimeinä vai jokainen itse. */
const TapaValinta = ({ tapa, aseta }: { tapa: Tapa; aseta: (x: Tapa) => void }) => (
  <div role="group" aria-label={t.host.tapa} className={rivi}>
    <span className="font-bold">{t.host.tapa}</span>
    <span className="flex rounded-full bg-black/30 p-1">
      {(['tiimi', 'yksin'] as const).map((x) => (
        <button key={x} type="button" aria-pressed={tapa === x} onClick={() => aseta(x)} className={`min-h-11 rounded-full px-4 font-bold ${tapa === x ? 'bg-paperi text-muste' : 'text-white/80 hover:text-white'}`}>{x === 'tiimi' ? t.host.tiimeina : t.host.yksin}</button>
      ))}
    </span>
  </div>
);

/** Pelaajamäärä ja kesto; himmeässä kortissa se, montako pelaajaa puuttuu. */
const Tiedot = ({ tarvitaan, kesto, pelaajia, himmea, lukematta = false }: { tarvitaan: number; kesto: number; pelaajia?: number; himmea: boolean; lukematta?: boolean }) =>
  himmea ? (
    <span className="mt-2 inline-block rounded-lg bg-black/45 px-2.5 py-1 text-sm leading-tight font-bold text-accent">{t.host.puuttuuPelaajia(tarvitaan, pelaajia!)}</span>
  ) : <Pikatiedot tarvitaan={tarvitaan} kesto={kesto} lukematta={lukematta} />;

const perheessa = (m: LeiriModeId) => KOODIPELIT.includes(m);

/**
 * Valittu peli tai kokoelma suurennettuna omalla rivillään. Ylhäällä nimi ja oikeassa yläkulmassa sulkunappi, niiden
 * alla vierekkäin kansikuva esittelyineen ja säätimet, alimpana koko leveydellä kuvaus. Kapealla näytöllä allekkain.
 */
function Avattu({ id, kuva, merkki, nimi, iskulause, kuvaus, tiedot, perhe = false, sulje, toiminnot, este, alaosa, children }: {
  id: string; kuva?: string; merkki: ReactNode; nimi: string; iskulause?: string; kuvaus?: string; tiedot: ReactNode; perhe?: boolean; sulje: () => void;
  toiminnot?: ReactNode; este?: ReactNode; alaosa?: ReactNode; children: ReactNode;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // avattu kortti tuodaan näkyviin; ruudukon sarakemäärä on mitattu vasta ensimmäisen piirron jälkeen
  useEffect(() => {
    const kehys = requestAnimationFrame(() => {
      const { top, bottom, height } = ref.current!.getBoundingClientRect();
      if (top < 0 || bottom > innerHeight) ref.current!.scrollIntoView({ block: height > innerHeight ? 'start' : 'nearest' });
    });
    return () => cancelAnimationFrame(kehys);
  }, [id]);
  return (
    <li ref={ref} data-valittu={id} aria-label={nimi} style={{ background: runko(savy(id)) }} className="col-span-full flex scroll-mt-3 scroll-mb-24 flex-col gap-3 rounded-3xl p-3 ring-2 ring-accent @xl:p-4">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-2xl leading-tight font-extrabold wrap-break-word @xl:text-3xl">{nimi}</h3>
          {iskulause && <p className="mt-1 text-lg leading-snug text-white/90">{iskulause}</p>}
          {tiedot}
        </div>
        <button type="button" onClick={sulje} aria-label={t.host.suljeKortti} className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-paperi pr-4 pl-3 font-bold text-muste shadow-lg hover:brightness-95">
          <Icon.close /> {t.host.sulje}
        </button>
      </div>
      <div className="grid grid-cols-1 gap-x-6 gap-y-3 @xl:grid-cols-2 @xl:items-start">
        <div className="contents @xl:flex @xl:flex-col @xl:gap-3">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl" style={{ background: kuvapohja(savy(id)) }}>
            {kuva && <img src={kuva} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover brightness-[0.72]" />}
            <span className="absolute inset-0 p-[4%] drop-shadow-[0_10px_18px_rgb(0_0_0/0.5)]">{merkki}</span>
            {perhe && <Koodinauha />}
          </div>
          {toiminnot && <div className="flex flex-wrap gap-2">{toiminnot}</div>}
        </div>
        <div className="contents @xl:flex @xl:flex-col @xl:gap-3">
          <div className="flex flex-col divide-y divide-white/10 border-t border-white/10">{children}</div>
          {este}
        </div>
      </div>
      {alaosa}
      {/* kapealla näytöllä säätimet ovat ennen pitkää kuvausta */}
      {kuvaus && <p className="leading-relaxed text-white/75">{kuvaus}</p>}
    </li>
  );
}

/**
 * Pelin valinta: luokat välilehtinä ja kokoelmat omallaan. Sama valikko on televisiossa, vetäjän puhelimessa ja Kokeile-sivulla.
 * Omat kokoelmat talletetaan tämän selaimen muistiin.
 */
export function Kokoelma({ valinta, aseta, pelaajia, leirit, esittely, esittelyTeksti = t.host.katsoEsittely, vainKokoelmat = false, paikat, aloitus }: {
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
  /** television aloitusnappi: pelin sivulla säätimien alla, muuten ruudukon alalaidassa */
  aloitus?: Aloitus;
}) {
  const { plan } = valinta;
  const [sivulla, setSivulla] = useState<Valikko>(vainKokoelmat ? 'kokoelma' : valinta.kategoria);
  // valittu kortti on auki, kunnes se suljetaan
  const [auki, setAuki] = useState(true);
  const sulje = () => setAuki(false);
  const valitse = (sama: boolean, v: () => void) => {
    if (!sama) v();
    setAuki(true);
  };
  const [ruudukko, sarakkeita] = useSarakkeet();
  // välilehti seuraa toisella laitteella tehtyä valintaa
  const avain = `${valinta.kategoria}/${plan.map((x) => x.mode).join()}`;
  useEffect(() => {
    if (plan.length) {
      setSivulla(valinta.kategoria);
      setAuki(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [avain]);
  const [rajaus, setRajaus] = useSuodatin();
  const tarve = (m: LeiriModeId, k: Valikko) => tarvitaanSivulla(m, k, valinta.tapa);
  // Pelit ja kokoelmat ovat eri näkymiä. Pelien luokka on rajaus, joka säilyy näkymää vaihdettaessa.
  const luokkaMuisti = useRef<Kategoria | 'kaikki'>('kaikki');
  if (sivulla !== 'kokoelma') luokkaMuisti.current = sivulla;
  const vaihto = !vainKokoelmat && (
    <div role="tablist" aria-label={t.host.plan} className="flex min-h-12 basis-full rounded-xl bg-black/30 p-1 @xl:basis-auto">
      {([false, true] as const).map((k) => (
        <button key={String(k)} type="button" role="tab" aria-selected={(sivulla === 'kokoelma') === k} onClick={() => { setSivulla(k ? 'kokoelma' : luokkaMuisti.current); setAuki(false); }} className={`min-h-10 flex-1 rounded-lg px-4 font-bold ${(sivulla === 'kokoelma') === k ? 'bg-accent text-muste' : 'text-white/80 hover:text-white'}`}>
          {k ? t.host.kokoelmalla : t.host.pelitSivu}
        </button>
      ))}
    </div>
  );
  const ohje = (teksti: string, himmeita: boolean) => (
    <p className="leading-snug text-white/85">{teksti} {pelaajia !== undefined && pelaajia < 2 ? <b className="text-white">{t.host.liittykaa}</b> : himmeita ? t.host.himmeat : ''}</p>
  );

  // aloitusnappi pysyy ruudun alalaidassa; jos peliä ei vielä voi aloittaa, syy lukee avatussa kortissa
  const jalka = aloitus?.valmis && <div className="sticky bottom-4 z-10 mt-auto">{aloitus.nappi}</div>;
  const este = aloitus && !aloitus.valmis && aloitus.nappi;

  if (sivulla === 'kokoelma') {
    return (
      <div className="@container flex flex-1 flex-col gap-4">
        {vaihto && <div className="flex">{vaihto}</div>}
        {ohje(t.host.kokoelmaOhje, PLAN_TEMPLATES.some((x) => puuttuu(ohjelmanPelaajat(x.plan, x.tapa), pelaajia)))}
        <Kokoelmat valinta={valinta} aseta={aseta} pelaajia={pelaajia} leirit={leirit} paikat={paikat} auki={auki && valinta.kategoria === 'kokoelma'} sulje={sulje} valitse={valitse} este={este} />
        {jalka}
      </div>
    );
  }

  const yksi = plan.length === 1 ? plan[0] : null;
  const pelit = suodata(sivulla, rajaus, valinta.tapa);
  const himmeat = pelit.filter((m) => puuttuu(tarve(m, sivulla), pelaajia));
  const valittu = yksi && valinta.kategoria === sivulla ? yksi : null;

  // pelit, joita ei nyt voi pelata, ovat lopussa; saman perheen pelit pysyvät vierekkäin
  const estynyt = (r: LeiriModeId[]) => r.every((m) => himmeat.includes(m));
  const ryhmat = perheittain(pelit);
  const jarjestys = [...ryhmat.filter((r) => !estynyt(r)), ...ryhmat.filter(estynyt)].flat();
  const avattu = auki && valittu ? (valittu.mode as LeiriModeId) : undefined;
  const { ennen, jalkeen } = avatunYmparilla(jarjestys, (m) => m === avattu, perheessa, sarakkeita);
  const kortti = (m: LeiriModeId) => {
    const pelitapa = pelinTapa(m, sivulla, valinta.tapa, pelaajia);
    // sama peli voi olla usealla välilehdellä: valittuna se näkyy siellä, missä sen tapa on sama
    const on = yksi?.mode === m && ohjelmanTapa(plan, valinta.tapa) === ohjelmanTapa([{ mode: m, count: 1 }], sivulla === 'kaikki' ? valinta.tapa : pelitapa);
    const item = on ? yksi! : { mode: m, count: DEFAULT_COUNTS[m] };
    const himmea = himmeat.includes(m);
    return (
      <Juliste
        key={m} id={m} m={m} merkki={<PeliLogo m={m} />} nimi={t.modes[m].name} iskulause={t.iskulauseet[m]} valittu={on} himmea={himmea}
        onValitse={() => valitse(on && valinta.kategoria === sivulla, () => aseta({ plan: [item], tapa: pelitapa, kategoria: sivulla }))}
        tiedot={<Tiedot tarvitaan={on ? pelaajiaVahintaan(m, ohjelmanTapa(plan, valinta.tapa)) : tarve(m, sivulla)} kesto={kestoArvio([item])} pelaajia={pelaajia} himmea={himmea} lukematta={LUKEMATTA.includes(m)} />}
      />
    );
  };
  const suurena = (m: LeiriModeId) => {
    const item = valittu!;
    const tarvitaan = pelaajiaVahintaan(m, ohjelmanTapa(plan, valinta.tapa));
    return (
      <Avattu
        key={`auki-${m}`} id={m} kuva={kansikuva(m)} merkki={<PeliKuva m={m} />} nimi={t.modes[m].name} iskulause={t.iskulauseet[m]} kuvaus={t.modes[m].rule} perhe={perheessa(m)} sulje={sulje} este={este}
        tiedot={<Tiedot tarvitaan={tarvitaan} kesto={kestoArvio([item])} pelaajia={pelaajia} himmea={puuttuu(tarvitaan, pelaajia)} lukematta={LUKEMATTA.includes(m)} />}
        toiminnot={(
          <>
            {esittely && <button type="button" data-testid="esittely" onClick={() => esittely(m)} className={toiminto}><Icon.play /> {esittelyTeksti}</button>}
            <a href={`/kokeile?peli=${m}&kierroksia=${item.count}`} target="_blank" rel="noopener" data-testid="kokeile" className={toiminto}>
              <Icon.kokeile />{t.host.kokeileYksin}
            </a>
            {m === 'vakooja' && paikat && <PaikkaNappi {...paikat} />}
          </>
        )}
      >
        {(sivulla === 'lapset' || sivulla === 'kaikki') && tapaValittavissa(m) && <TapaValinta tapa={valinta.tapa} aseta={(tapa) => aseta({ ...valinta, tapa })} />}
        <Kierrokset item={item} aseta={(n) => aseta({ ...valinta, plan: [{ ...item, count: rajaaKierrokset(n) }] })} />
        {epatasan(item, leirit) && <p className="py-2 text-sm text-white/75">{t.host.turnsNote}</p>}
      </Avattu>
    );
  };
  return (
    <div className="@container flex flex-1 flex-col gap-4">
      <Haku s={rajaus} aseta={setRajaus} osumia={pelit.length} luokka={sivulla} setLuokka={setSivulla} alku={vaihto} />
      {sivulla !== 'kaikki' && ohje(t.kategoriat[sivulla].kuvaus, himmeat.length > 0)}
      <ul ref={ruudukko} aria-label={valikonNimi(sivulla)} className={JULISTERUUDUKKO}>
        {[...ennen.map(kortti), ...(avattu && jarjestys.includes(avattu) ? [suurena(avattu)] : []), ...jalkeen.map(kortti)]}
      </ul>
      {jalka}
    </div>
  );
}

// ---------- kokoelmat ----------

/** Kokoelman osat järjestyksessä: mikä osa kullakin pelillä on tarinassa. */
export const Juoni = ({ plan, nyt, vaaka = false }: { plan: readonly PlanItem[]; nyt?: number; vaaka?: boolean }) => {
  const k = kokoelmaOf(plan);
  return (
    <ol className={vaaka ? 'grid grid-cols-1 gap-x-4 @xl:grid-cols-2 @4xl:grid-cols-4' : 'flex flex-col'}>
      {plan.map((x, i) => (
        <li key={i} className={`relative flex items-center gap-3 py-1.5 ${nyt !== undefined && i !== nyt ? 'opacity-60' : ''}`}>
          {i > 0 && !vaaka && <span aria-hidden className="absolute -top-2 left-6 h-4 w-0.5 bg-white/35" />}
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

function Kokoelmat({ valinta, aseta, pelaajia, leirit, paikat, auki, sulje, valitse, este }: {
  paikat?: PaikkaValinta; valinta: Valinta; aseta: (v: Valinta) => void; pelaajia?: number; leirit?: Team[];
  auki: boolean; sulje: () => void; valitse: (sama: boolean, v: () => void) => void; este?: ReactNode;
}) {
  const { plan } = valinta;
  const [omat, setOmat] = useState(lueKokoelmat);
  const [muokkaus, setMuokkaus] = useState(false);
  const [arvottavia, setArvottavia] = useState(3);
  const [luokka, setLuokka] = useState<Kategoria>('tiimi');
  const [ruudukko, sarakkeita] = useSarakkeet();
  const monta = valinta.kategoria === 'kokoelma' && plan.length > 0;
  const valmis = monta ? kokoelmaOf(plan) : undefined;
  const muuta = (p: PlanItem[], tapa = valinta.tapa) => aseta({ plan: p, tapa, kategoria: 'kokoelma' });
  const oma = monta && !valmis;
  const samat = (p: PlanItem[]) => p.length === plan.length && p.every((x, i) => x.mode === plan[i].mode);
  const omaValittu = oma ? omat.find((x) => samat(x.plan)) : undefined;
  const tapaVapaa = (p: readonly PlanItem[]) => p.some((x) => tapaValittavissa(x.mode)) && !p.some((x) => vaatiiTiimit(x.mode));
  const kaikkiin = (d: number) => muuta(plan.map((x) => ({ ...x, count: rajaaKierrokset(x.count + d) })));
  const tiedot = (p: PlanItem[], tapa: Tapa) => {
    const tarvitaan = ohjelmanPelaajat(p, tapa);
    const himmea = puuttuu(tarvitaan, pelaajia);
    return { himmea, tiedot: <Tiedot tarvitaan={tarvitaan} kesto={kestoArvio(p)} pelaajia={pelaajia} himmea={himmea} /> };
  };
  const rivit = PLAN_TEMPLATES.map((x) => {
    const on = valmis?.id === x.id;
    return { x, on, ...tiedot(on ? plan : x.plan, on ? valinta.tapa : x.tapa) };
  });
  const kortit = [
    ...[...rivit.filter((r) => !r.himmea), ...rivit.filter((r) => r.himmea)].map(({ x, on, himmea, tiedot: luvut }) => ({
      on,
      kortti: <Juliste key={x.id} id={x.id} nimi={t.kokoelmat[x.id].nimi} iskulause={t.kokoelmat[x.id].iskulause} merkki={<KokoelmaKuva id={x.id} pelit={x.plan.map((p) => p.mode)} />} valittu={on} himmea={himmea} tiedot={luvut} onValitse={() => valitse(on, () => muuta(kopio(x.plan), x.tapa))} />,
    })),
    ...omat.map((x) => {
      const on = omaValittu === x;
      const tapa = x.tapa ?? 'tiimi';
      return { on, kortti: <Juliste key={`oma-${x.nimi}`} id={`oma-${x.nimi}`} nimi={x.nimi} iskulause={x.plan.map((p) => t.modes[p.mode].name).join(', ')} merkki={<KokoelmaKuva pelit={x.plan.map((p) => p.mode)} />} valittu={on} {...tiedot(on ? plan : x.plan, on ? valinta.tapa : tapa)} onValitse={() => valitse(on, () => muuta(kopio(x.plan), tapa))} /> };
    }),
  ];
  const { ennen, jalkeen } = avatunYmparilla(kortit, (k) => auki && k.on, () => false, sarakkeita);
  // tallentamattomalla kokoelmalla ei ole omaa korttia: se avautuu listan loppuun
  const suurena = auki && monta && (
    <Avattu
      key="auki" id={valmis?.id ?? (omaValittu ? `oma-${omaValittu.nimi}` : 'oma')} kuva={kansikuva()} sulje={sulje} tiedot={tiedot(plan, valinta.tapa).tiedot} este={este}
      merkki={<KokoelmaKuva id={valmis?.id} pelit={plan.map((p) => p.mode)} pohjaton />}
      nimi={valmis ? t.kokoelmat[valmis.id].nimi : omaValittu ? omaValittu.nimi : `${t.host.tamaKokoelma}: ${t.host.pelia(plan.length)}`}
      iskulause={valmis ? t.kokoelmat[valmis.id].iskulause : undefined} kuvaus={valmis ? t.kokoelmat[valmis.id].idea : undefined}
      toiminnot={(
        <>
          <button type="button" aria-expanded={muokkaus} onClick={() => setMuokkaus(!muokkaus)} className={toiminto}><Icon.edit /> {t.host.muokkaaKokoelmaa}</button>
          {paikat && plan.some((x) => x.mode === 'vakooja') && <PaikkaNappi {...paikat} />}
        </>
      )}
      alaosa={(
        <>
          <Juoni plan={plan} vaaka />
          {muokkaus && <Muokkain plan={plan} muuta={(p) => muuta(p)} tapa={valinta.tapa} pelaajia={pelaajia} leirit={leirit} tallenna={(nimi) => setOmat(tallennaKokoelma(nimi, kopio(plan), valinta.tapa))} />}
        </>
      )}
    >
      {tapaVapaa(plan) && <TapaValinta tapa={valinta.tapa} aseta={(tapa) => muuta(plan, tapa)} />}
      <Askellin nimi={t.host.allLength} vahenna={plan.some((x) => x.count > 1) ? () => kaikkiin(-1) : undefined} lisaa={() => kaikkiin(1)} />
      {omaValittu && <div className="py-2"><button type="button" onClick={() => setOmat(poistaKokoelma(omaValittu.nimi))} className="min-h-11 font-bold underline underline-offset-4">{t.host.remove} {omaValittu.nimi}</button></div>}
    </Avattu>
  );
  return (
    <div className="flex flex-col gap-5">
      <ul ref={ruudukko} aria-label={t.host.kokoelmalla} className={JULISTERUUDUKKO}>
        {[...ennen.map((k) => k.kortti), ...(suurena ? [suurena] : []), ...jalkeen.map((k) => k.kortti)]}
      </ul>
      <section aria-label={t.host.arvonta} className="flex flex-col gap-2 rounded-2xl bg-white/8 p-3">
        <h3 className="flex items-center gap-2 text-lg font-extrabold"><Ikoni n="dice-six-faces-five" className="h-8 w-8" />{t.host.arvonta}</h3>
        <p className="text-sm leading-snug text-white/80">{t.host.arvontaOhje}</p>
        <div className="flex flex-wrap gap-2">
          <select value={luokka} onChange={(e) => setLuokka(e.target.value as Kategoria)} aria-label={t.host.plan} className="min-h-11 rounded-lg bg-black/40 px-2 font-bold [&_option]:bg-ink2">
            {KATEGORIAT.map((k) => <option key={k} value={k}>{t.kategoriat[k].nimi}</option>)}
          </select>
          <select value={arvottavia} onChange={(e) => setArvottavia(Number(e.target.value))} aria-label={t.host.arvottavia} className="min-h-11 rounded-lg bg-black/40 px-2 font-bold [&_option]:bg-ink2">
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
