import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  aikuistenKarki, arvoPelit, DEFAULT_COUNTS, k18Viimeisena, KATEGORIAT, kestoArvio, kokoelmaOf, KOODIPELIT, LEIRIPELIT, LUKEMATTA, MAX_KIERROKSIA, ohjelmanPelaajat, onK18, ohjelmanTapa, onVakiomittainen, onValikossa, pelaajiaVahintaan, pelinTyyppi, PLAN_TEMPLATES, rajaaKierrokset,
  tapaValittavissa, TYYPIT, vaatiiTiimit, vakiomitat, type Kategoria, type LeiriModeId, type ModeId, type PlanItem, type Tapa, type Team,
} from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { Ikoni, Nuoli } from '../leiri/osat.tsx';
import { kansikuva, KokoelmaKuva, kuvapohja, PeliKuva, PeliLogo, runko, savy } from '../leiri/pelikuvat.tsx';
import { Juliste, JULISTERUUDUKKO, Nauha, Pelattu, useSarakkeet, Varit } from './Juliste.tsx';
import { PaikkaNappi, type PaikkaValinta } from './Paikat.tsx';
import { lueKokoelmat, poistaKokoelma, tallennaKokoelma } from '../lib/kokoelmat.ts';
import { type Valinta } from '../lib/ohjelma.ts';
import type { Valikko } from '../lib/shared.ts';
import { avatunYmparilla, pelinTapa, perheittain, suodata, tarvitaanSivulla } from '../lib/suodatin.ts';
import { Haku, Pikatiedot, useSuodatin, valikonNimi } from './Suodattimet.tsx';

const ARVONTA = [3, 5, 8, 10];
/** Television aloitusnappi. valmis = sillä voi aloittaa; muuten se vain kertoo, mitä puuttuu. */
type Aloitus = { nappi: ReactNode; valmis: boolean };
const kopio = (p: readonly PlanItem[]) => p.map((x) => ({ ...x }));
const toiminto = 'flex min-h-11 items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 font-bold hover:bg-white/18 disabled:opacity-40';
/** Asetus avatussa kortissa: nimi vasemmalla ja säädin oikealla, leveällä näytöllä nimi säätimen päällä. */
const rivi = 'flex min-h-15 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-1.5 @6xl:flex-col @6xl:items-start @6xl:py-0';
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
  <Askellin nimi={t.host.kierroksia} arvo={item.count} vahenna={item.count > 1 ? () => aseta(item.count - 1) : undefined} lisaa={item.count < MAX_KIERROKSIA ? () => aseta(item.count + 1) : undefined} />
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
    <span className="mt-2 inline-block rounded-lg bg-black/45 px-2.5 py-1 text-sm leading-tight font-bold text-balance text-accent">{t.host.puuttuuPelaajia(tarvitaan, pelaajia!)}</span>
  ) : <Pikatiedot tarvitaan={tarvitaan} kesto={kesto} lukematta={lukematta} />;

const perheessa = (m: LeiriModeId) => KOODIPELIT.includes(m);

/** Pelin kulku numeroituina vaiheina rinnakkain: samat vaiheet kuin pelin alussa. */
const Vaiheet = ({ m }: { m: LeiriModeId }) => {
  const vaiheet = t.ohjeet[m];
  return (
    <ol className={`grid gap-x-6 gap-y-3 ${vaiheet.length > 3 ? '@xl:grid-cols-2 @7xl:grid-cols-4' : '@xl:grid-cols-3'}`}>
      {vaiheet.map(([, teksti], i) => (
        <li key={i} className="flex gap-3 leading-snug text-white/90 @7xl:text-lg @7xl:leading-snug">
          <span aria-hidden className="font-display text-3xl leading-[0.9] font-extrabold" style={{ color: `oklch(0.8 0.09 ${savy(m)})` }}>{i + 1}</span>
          <span className="min-w-0">{teksti}</span>
        </li>
      ))}
    </ol>
  );
};

/**
 * Valittu peli tai kokoelma suurennettuna omalla rivillään, sulkunappi oikeassa yläkulmassa. Asettelu täyttää kortin
 * joka leveydellä:
 *  - leveä: kuva koko korkeudelta vasemmalla, oikealla nimi, vaiheet rinnakkain ja alarivissä säätimet ja napit
 *  - keskileveä: kuva ja sen vieressä nimi ja säätimet, vaiheet ja napit niiden alla koko leveydellä
 *  - puhelin: kaikki allekkain
 * Kuva on vähintään 16:9 ja venyy sisällön korkuiseksi, joten kummallekaan puolelle ei jää tyhjää.
 */
function Avattu({ id, kuva, merkki, nimi, iskulause, kuvaus, tiedot, perhe = false, sulje, vaiheet, toiminnot, este, alaosa, pelattu = false, children }: {
  id: string; pelattu?: boolean; kuva?: string; merkki: ReactNode; nimi: string; iskulause?: string; kuvaus?: string; tiedot: ReactNode; perhe?: boolean; sulje: () => void;
  vaiheet: ReactNode; toiminnot?: ReactNode; este?: ReactNode; alaosa?: ReactNode; children: ReactNode;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // ilman säätimiä napit nousevat niiden paikalle kuvan viereen, ettei siihen jää tyhjää
  const saatimia = Children.toArray(children).length > 0;
  // avattu kortti tuodaan näkyviin; ruudukon sarakemäärä on mitattu vasta ensimmäisen piirron jälkeen
  useEffect(() => {
    const kehys = requestAnimationFrame(() => {
      const { top, bottom, height } = ref.current!.getBoundingClientRect();
      if (top < 0 || bottom > innerHeight) ref.current!.scrollIntoView({ block: height > innerHeight ? 'start' : 'nearest' });
    });
    return () => cancelAnimationFrame(kehys);
  }, [id]);
  return (
    <li ref={ref} data-valittu={id} aria-label={nimi} style={{ background: runko(savy(id)) }} className="relative col-span-full scroll-mt-3 scroll-mb-24 overflow-hidden rounded-3xl ring-2 ring-accent">
      <button type="button" onClick={sulje} aria-label={t.host.suljeKortti} className="absolute top-3 right-3 z-10 flex min-h-11 items-center gap-1.5 rounded-full bg-paperi pr-4 pl-3 font-bold text-muste shadow-lg hover:brightness-95">
        <Icon.close /> {t.host.sulje}
      </button>
      <div className="grid gap-x-6 gap-y-3 pb-4 [grid-template-areas:'kuva''nimi''saadot''vaiheet''napit'] @xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] @xl:grid-rows-[auto_1fr] @xl:gap-y-4 @xl:[grid-template-areas:'kuva_nimi''kuva_saadot''vaiheet_vaiheet''napit_napit'] @6xl:grid-cols-[min(38%,46rem)_auto_minmax(0,1fr)] @6xl:grid-rows-[auto_1fr_auto] @6xl:gap-y-5 @6xl:pb-0 @6xl:[grid-template-areas:'kuva_nimi_nimi''kuva_vaiheet_vaiheet''kuva_saadot_napit']">
        <div className="relative overflow-hidden [grid-area:kuva] @xl:rounded-br-2xl @6xl:rounded-none" style={{ background: kuvapohja(savy(id)) }}>
          <span aria-hidden className="block aspect-video w-full" />
          {kuva && <img src={kuva} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover brightness-[0.72]" />}
          <span className="absolute inset-0 p-[4%] drop-shadow-[0_10px_18px_rgb(0_0_0/0.5)]">{merkki}</span>
          <Nauha m={id as LeiriModeId} />
          {pelattu && <Pelattu className="bottom-3 left-3" />}
        </div>
        <div className="px-4 [grid-area:nimi] @xl:pt-4 @xl:pl-0 @6xl:pt-5">
          <h3 className="font-display text-2xl leading-tight font-extrabold wrap-break-word @xl:pr-26 @3xl:text-3xl @7xl:text-4xl">{nimi}</h3>
          {iskulause && <p className="mt-1 text-lg leading-snug text-white/90 @xl:pr-26 @7xl:text-xl">{iskulause}</p>}
          <div className="flex flex-wrap items-center gap-x-4">{tiedot}{este && <div className="mt-2">{este}</div>}</div>
          {kuvaus && <p className="mt-2 leading-snug text-white/75">{kuvaus}</p>}
        </div>
        {saatimia && <div className="mx-4 flex flex-col divide-y divide-white/10 border-t border-white/10 [grid-area:saadot] @xl:ml-0 @xl:self-end @6xl:mr-0 @6xl:mb-5 @6xl:flex-row @6xl:flex-wrap @6xl:items-end @6xl:gap-x-7 @6xl:gap-y-3 @6xl:divide-y-0 @6xl:border-t-0">{children}</div>}
        <div className="px-4 [grid-area:vaiheet] @6xl:self-center @6xl:pr-6 @6xl:pl-0">{vaiheet}</div>
        {toiminnot && <div className={`flex flex-wrap gap-2 px-4 [grid-area:napit] @6xl:mb-5 @6xl:items-end @6xl:justify-end @6xl:self-end @6xl:pr-6 @6xl:pl-0 ${saatimia ? '' : '@xl:self-end @xl:pl-0 @xl:[grid-area:saadot] @6xl:[grid-area:napit]'}`}>{toiminnot}</div>}
      </div>
      {alaosa && <div className="px-4 pb-4 @6xl:pt-4">{alaosa}</div>}
    </li>
  );
}

/**
 * Pelin valinta: luokat välilehtinä ja kokoelmat omallaan. Sama valikko on televisiossa, vetäjän puhelimessa ja Kokeile-sivulla.
 * Omat kokoelmat talletetaan tämän selaimen muistiin.
 */
export function Kokoelma({ valinta, aseta, pelaajia, leirit, esittely, esittelyTeksti = t.host.katsoEsittely, vainKokoelmat = false, paikat, aloitus, karkeen = false, lapsia = false, pelatut = [] }: {
  /** tämän illan aikana loppuun pelatut: kortissa Pelattu-merkki */
  pelatut?: readonly string[];
  valinta: Valinta;
  aseta: (v: Valinta) => void;
  /** puuttuu, kun pelaajamäärällä ei ole väliä (kokeilu) */
  pelaajia?: number;
  leirit?: Team[];
  /** avaa pelin esittelyn televisiossa */
  esittely?: (m: LeiriModeId) => void;
  esittelyTeksti?: string;
  vainKokoelmat?: boolean;
  /** lapset ovat nukkumassa: pelit, joissa on aikuisten tehtäviä, ensimmäisiksi */
  karkeen?: boolean;
  /** mukana on lapsi: K-18-peli on piilossa */
  lapsia?: boolean;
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
        <Kokoelmat valinta={valinta} aseta={aseta} pelaajia={pelaajia} leirit={leirit} paikat={paikat} auki={auki && valinta.kategoria === 'kokoelma'} sulje={sulje} valitse={valitse} este={este} lapsia={lapsia} />
        {jalka}
      </div>
    );
  }

  const yksi = plan.length === 1 ? plan[0] : null;
  const loydetyt = suodata(sivulla, rajaus, valinta.tapa);
  const pelit = (karkeen ? aikuistenKarki(loydetyt) : loydetyt).filter((m) => !(lapsia && onK18(m)));
  const himmeat = pelit.filter((m) => puuttuu(tarve(m, sivulla), pelaajia));
  const valittu = yksi && valinta.kategoria === sivulla ? yksi : null;

  // pelit, joita ei nyt voi pelata, ovat lopussa; saman perheen pelit pysyvät vierekkäin
  const estynyt = (r: LeiriModeId[]) => r.every((m) => himmeat.includes(m));
  const ryhmat = perheittain(pelit);
  const jarjestys = k18Viimeisena([...ryhmat.filter((r) => !estynyt(r)), ...ryhmat.filter(estynyt)].flat());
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
        key={m} id={m} m={m} merkki={<PeliLogo m={m} />} nimi={t.modes[m].name} iskulause={t.iskulauseet[m]} valittu={on} himmea={himmea} pelattu={pelatut.includes(m)}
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
        key={`auki-${m}`} id={m} pelattu={pelatut.includes(m)} kuva={kansikuva(m)} merkki={<PeliKuva m={m} />} nimi={t.modes[m].name} iskulause={t.iskulauseet[m]} vaiheet={<Vaiheet m={m} />} perhe={perheessa(m)} sulje={sulje} este={este}
        tiedot={<Tiedot tarvitaan={tarvitaan} kesto={kestoArvio([item])} pelaajia={pelaajia} himmea={!este && puuttuu(tarvitaan, pelaajia)} lukematta={LUKEMATTA.includes(m)} />}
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
        {!onVakiomittainen(m) && <Kierrokset item={item} aseta={(n) => aseta({ ...valinta, plan: [{ ...item, count: rajaaKierrokset(n) }] })} />}
        {epatasan(item, leirit) && <p className="basis-full py-2 text-sm text-white/75 @6xl:py-0">{t.host.turnsNote}</p>}
      </Avattu>
    );
  };
  return (
    <div className="@container flex flex-1 flex-col gap-4">
      <Haku s={rajaus} aseta={setRajaus} osumia={pelit.length} luokka={sivulla} setLuokka={setSivulla} alku={vaihto} />
      {karkeen && <p className="flex items-center gap-2.5 leading-snug font-semibold"><Ikoni n="night-sleep" className="h-7 w-7 shrink-0" />{t.yo.karki}</p>}
      {sivulla !== 'kaikki' && ohje(t.kategoriat[sivulla].kuvaus, himmeat.length > 0)}
      <Varit tyypit={pelit.filter((m) => !onK18(m)).map(pelinTyyppi)} />
      <ul ref={ruudukko} aria-label={valikonNimi(sivulla)} className={JULISTERUUDUKKO}>
        {[...ennen.map(kortti), ...(avattu && jarjestys.includes(avattu) ? [suurena(avattu)] : []), ...jalkeen.map(kortti)]}
      </ul>
      {jalka}
    </div>
  );
}

// ---------- kokoelmat ----------

/** Sarakkeet pelien määrän mukaan, ettei viimeinen peli jää yksin riville. */
const VAAKARIVI: Record<number, string> = { 3: '@xl:grid-cols-3', 4: '@xl:grid-cols-2 @7xl:grid-cols-4' };
/** Kokoelman osat järjestyksessä: mikä osa kullakin pelillä on tarinassa. */
export const Juoni = ({ plan, nyt, vaaka = false }: { plan: readonly PlanItem[]; nyt?: number; vaaka?: boolean }) => {
  const k = kokoelmaOf(plan);
  return (
    <ol className={!vaaka ? 'flex flex-col' : `grid gap-x-4 ${VAAKARIVI[plan.length] ?? 'grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))]'}`}>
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

function Kokoelmat({ valinta, aseta, pelaajia, leirit, paikat, auki, sulje, valitse, este, lapsia }: {
  paikat?: PaikkaValinta; valinta: Valinta; aseta: (v: Valinta) => void; pelaajia?: number; leirit?: Team[];
  auki: boolean; sulje: () => void; valitse: (sama: boolean, v: () => void) => void; este?: ReactNode; lapsia: boolean;
}) {
  const { plan } = valinta;
  const [omat, setOmat] = useState(lueKokoelmat);
  const [muokkaus, setMuokkaus] = useState(false);
  const [arvottavia, setArvottavia] = useState(3);
  const [luokka, setLuokka] = useState<Kategoria>('tiimi');
  const [ruudukko, sarakkeita] = useSarakkeet();
  const monta = valinta.kategoria === 'kokoelma' && plan.length > 0;
  const valmis = monta ? kokoelmaOf(plan) : undefined;
  const muuta = (p: PlanItem[], tapa = valinta.tapa) => aseta({ plan: vakiomitat(p), tapa, kategoria: 'kokoelma' });
  const oma = monta && !valmis;
  const samat = (p: PlanItem[]) => p.length === plan.length && p.every((x, i) => x.mode === plan[i].mode);
  const omaValittu = oma ? omat.find((x) => samat(x.plan)) : undefined;
  const tapaVapaa = (p: readonly PlanItem[]) => p.some((x) => tapaValittavissa(x.mode)) && !p.some((x) => vaatiiTiimit(x.mode));
  const saadettavat = plan.filter((x) => !onVakiomittainen(x.mode));
  const kaikkiin = (d: number) => muuta(plan.map((x) => ({ ...x, count: rajaaKierrokset(x.count + d) })));
  const tiedot = (p: PlanItem[], tapa: Tapa, avattuna = false) => {
    const tarvitaan = ohjelmanPelaajat(p, tapa);
    const himmea = puuttuu(tarvitaan, pelaajia);
    return { himmea, tiedot: <Tiedot tarvitaan={tarvitaan} kesto={kestoArvio(p)} pelaajia={pelaajia} himmea={himmea && !(avattuna && este)} /> };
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
    // oma kokoelma, jossa on K-18-peli, on piilossa lapsilta
    ...omat.filter((x) => !(lapsia && x.plan.some((p) => onK18(p.mode)))).map((x) => {
      const on = omaValittu === x;
      const tapa = x.tapa ?? 'tiimi';
      return { on, kortti: <Juliste key={`oma-${x.nimi}`} id={`oma-${x.nimi}`} nimi={x.nimi} iskulause={x.plan.map((p) => t.modes[p.mode].name).join(', ')} merkki={<KokoelmaKuva pelit={x.plan.map((p) => p.mode)} />} valittu={on} {...tiedot(on ? plan : x.plan, on ? valinta.tapa : tapa)} onValitse={() => valitse(on, () => muuta(kopio(x.plan), tapa))} /> };
    }),
  ];
  const { ennen, jalkeen } = avatunYmparilla(kortit, (k) => auki && k.on, () => false, sarakkeita);
  // tallentamattomalla kokoelmalla ei ole omaa korttia: se avautuu listan loppuun
  const suurena = auki && monta && (
    <Avattu
      key="auki" id={valmis?.id ?? (omaValittu ? `oma-${omaValittu.nimi}` : 'oma')} kuva={kansikuva()} sulje={sulje} tiedot={tiedot(plan, valinta.tapa, true).tiedot} este={este}
      merkki={<KokoelmaKuva id={valmis?.id} pelit={plan.map((p) => p.mode)} pohjaton />}
      nimi={valmis ? t.kokoelmat[valmis.id].nimi : omaValittu ? omaValittu.nimi : `${t.host.tamaKokoelma}: ${t.host.pelia(plan.length)}`}
      iskulause={valmis ? t.kokoelmat[valmis.id].iskulause : undefined} kuvaus={valmis ? t.kokoelmat[valmis.id].idea : undefined}
      toiminnot={(
        <>
          <button type="button" aria-expanded={muokkaus} onClick={() => setMuokkaus(!muokkaus)} className={toiminto}><Icon.edit /> {t.host.muokkaaKokoelmaa}</button>
          {paikat && plan.some((x) => x.mode === 'vakooja') && <PaikkaNappi {...paikat} />}
        </>
      )}
      vaiheet={<Juoni plan={plan} vaaka />}
      alaosa={muokkaus && <Muokkain lapsia={lapsia} plan={plan} muuta={(p) => muuta(p)} tapa={valinta.tapa} pelaajia={pelaajia} leirit={leirit} tallenna={(nimi) => setOmat(tallennaKokoelma(nimi, kopio(plan), valinta.tapa))} />}
    >
      {tapaVapaa(plan) && <TapaValinta tapa={valinta.tapa} aseta={(tapa) => muuta(plan, tapa)} />}
      {saadettavat.length > 0 && <Askellin nimi={t.host.allLength} vahenna={saadettavat.some((x) => x.count > 1) ? () => kaikkiin(-1) : undefined} lisaa={() => kaikkiin(1)} />}
      {omaValittu && <div className="py-2"><button type="button" onClick={() => setOmat(poistaKokoelma(omaValittu.nimi))} className="min-h-11 font-bold underline underline-offset-4">{t.host.remove} {omaValittu.nimi}</button></div>}
    </Avattu>
  );
  return (
    <div className="flex flex-col gap-5">
      <Varit tyypit={TYYPIT} />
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
function Muokkain({ plan, muuta, tapa, pelaajia, leirit, tallenna, lapsia }: { lapsia: boolean; plan: PlanItem[]; muuta: (p: PlanItem[]) => void; tapa: Tapa; pelaajia?: number; leirit?: Team[]; tallenna: (nimi: string) => void }) {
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
              {!onVakiomittainen(item.mode) && (
                <input
                  type="number" min={1} max={MAX_KIERROKSIA} value={item.count}
                  onChange={(e) => edit(i, rajaaKierrokset(Number(e.target.value)))}
                  aria-label={`${t.host.kierroksia}: ${t.modes[item.mode].name}`}
                  className="h-10 w-14 rounded-lg bg-ink2 px-1 text-center font-bold text-white"
                />
              )}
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
          {k18Viimeisena(LEIRIPELIT.filter((m) => onValikossa(m) && !(lapsia && onK18(m))).sort((a, b) => t.modes[a].name.localeCompare(t.modes[b].name, 'fi'))).map((m) => (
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
