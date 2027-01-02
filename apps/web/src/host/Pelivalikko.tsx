import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  aikuistenKarki, DEFAULT_COUNTS, k18Viimeisena, kestoArvio, LUKEMATTA, MAX_KIERROKSIA, onK18, ohjelmanTapa, onVakiomittainen, pelinPerhe, pelaajiaVahintaan, pelinTyyppi, rajaaKierrokset,
  tapaValittavissa, type LeiriModeId, type PlanItem, type Tapa, type Team,
} from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { Ikoni } from '../leiri/osat.tsx';
import { kansikuva, kuvapohja, PeliKuva, PeliLogo, runko, savy } from '../leiri/pelikuvat.tsx';
import { Juliste, JULISTERUUDUKKO, Nauha, Pelattu, useSarakkeet, Varit } from './Juliste.tsx';
import { KysymysNappi, type KysymysValinta } from './Kysymykset.tsx';
import { PaikkaNappi, type PaikkaValinta } from './Paikat.tsx';
import type { Valinta } from '../lib/ohjelma.ts';
import type { Valikko } from '../lib/shared.ts';
import { avatunYmparilla, pelinTapa, perheittain, suodata, tarvitaanValikossa } from '../lib/suodatin.ts';
import { Haku, Pikatiedot, useSuodatin, valikonNimi } from './Suodattimet.tsx';

/** Television aloitusnappi. valmis = sillä voi aloittaa; muuten se vain kertoo, mitä puuttuu. */
type Aloitus = { nappi: ReactNode; valmis: boolean };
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
export const TapaValinta = ({ tapa, aseta }: { tapa: Tapa; aseta: (x: Tapa) => void }) => (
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
 * Valittu peli suurennettuna omalla rivillään, sulkunappi oikeassa yläkulmassa. Asettelu täyttää kortin
 * joka leveydellä:
 *  - leveä: kuva koko korkeudelta vasemmalla, oikealla nimi, vaiheet rinnakkain ja alarivissä säätimet ja napit
 *  - keskileveä: kuva ja sen vieressä nimi ja säätimet, vaiheet ja napit niiden alla koko leveydellä
 *  - puhelin: kaikki allekkain
 * Kuva on vähintään 16:9 ja venyy sisällön korkuiseksi, joten kummallekaan puolelle ei jää tyhjää.
 */
function Avattu({ id, kuva, merkki, nimi, iskulause, tiedot, sulje, vaiheet, toiminnot, este, pelattu = 0, children }: {
  id: LeiriModeId; pelattu?: number; kuva?: string; merkki: ReactNode; nimi: string; iskulause: string; tiedot: ReactNode; sulje: () => void;
  vaiheet: ReactNode; toiminnot?: ReactNode; este?: ReactNode; children: ReactNode;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // ilman säätimiä napit nousevat niiden paikalle kuvan viereen, ettei siihen jää tyhjää
  const saatimia = Children.toArray(children).length > 0;
  // avattu kortti tuodaan näkyviin; ruudukon sarakemäärä on mitattu vasta ensimmäisen piirron jälkeen
  useEffect(() => {
    const kehys = requestAnimationFrame(() => {
      // kortti on voinut sulkeutua juuri ennen piirtoa
      const el = ref.current;
      if (!el) return;
      const { top, bottom, height } = el.getBoundingClientRect();
      if (top < 0 || bottom > innerHeight) el.scrollIntoView({ block: height > innerHeight ? 'start' : 'nearest' });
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
          <Nauha m={id} />
          {pelattu > 0 && <Pelattu n={pelattu} className="bottom-3 left-3" />}
        </div>
        <div className="px-4 [grid-area:nimi] @xl:pt-4 @xl:pl-0 @6xl:pt-5">
          <h3 className="font-display text-2xl leading-tight font-extrabold wrap-break-word @xl:pr-26 @3xl:text-3xl @7xl:text-4xl">{nimi}</h3>
          <p className="mt-1 text-lg leading-snug text-white/90 @xl:pr-26 @7xl:text-xl">{iskulause}</p>
          <div className="flex flex-wrap items-center gap-x-4">{tiedot}{este && <div className="mt-2">{este}</div>}</div>
        </div>
        {saatimia && <div className="mx-4 flex flex-col divide-y divide-white/10 border-t border-white/10 [grid-area:saadot] @xl:ml-0 @xl:self-end @6xl:mr-0 @6xl:mb-5 @6xl:flex-row @6xl:flex-wrap @6xl:items-end @6xl:gap-x-7 @6xl:gap-y-3 @6xl:divide-y-0 @6xl:border-t-0">{children}</div>}
        <div className="px-4 [grid-area:vaiheet] @6xl:self-center @6xl:pr-6 @6xl:pl-0">{vaiheet}</div>
        {toiminnot && <div className={`flex flex-wrap gap-2 px-4 [grid-area:napit] @6xl:mb-5 @6xl:items-end @6xl:justify-end @6xl:self-end @6xl:pr-6 @6xl:pl-0 ${saatimia ? '' : '@xl:self-end @xl:pl-0 @xl:[grid-area:saadot] @6xl:[grid-area:napit]'}`}>{toiminnot}</div>}
      </div>
    </li>
  );
}

/** Pelin valinta. Sama valikko on televisiossa ja vetäjän puhelimessa. */
export function Pelivalikko({ valinta, aseta, pelaajia, leirit, esittely, esittelyTeksti = t.host.katsoEsittely, paikat, kysymykset, aloitus, karkeen = false, lapsia = false, pelatut = [] }: {
  /** tämän illan aikana loppuun pelatut, sama peli joka kerralta: kortissa Pelattu-merkki */
  pelatut?: readonly string[];
  valinta: Valinta;
  aseta: (v: Valinta) => void;
  /** puuttuu, kun pelaajamäärällä ei ole väliä (kokeilu) */
  pelaajia?: number;
  leirit?: Team[];
  /** avaa pelin esittelyn televisiossa */
  esittely?: (m: LeiriModeId) => void;
  esittelyTeksti?: string;
  /** lapset ovat nukkumassa: pelit, joissa on aikuisten tehtäviä, ensimmäisiksi */
  karkeen?: boolean;
  /** mukana on lapsi: K-18-peli on piilossa */
  lapsia?: boolean;
  /** Vakoojan paikkojen valinta */
  paikat?: PaikkaValinta;
  kysymykset?: KysymysValinta;
  /** television aloitusnappi: pelin sivulla säätimien alla, muuten ruudukon alalaidassa */
  aloitus?: Aloitus;
}) {
  const kerrat = (m: string) => pelatut.filter((x) => x === m).length;
  const { plan } = valinta;
  const [sivulla, setSivulla] = useState<Valikko>(valinta.kategoria);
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
  const ohje = (teksti: string, himmeita: boolean) => (
    <p className="leading-snug text-white/85">{teksti} {pelaajia !== undefined && pelaajia < 2 ? <b className="text-white">{t.host.liittykaa}</b> : himmeita ? t.host.himmeat : ''}</p>
  );

  // aloitusnappi pysyy ruudun alalaidassa; jos peliä ei vielä voi aloittaa, syy lukee avatussa kortissa
  const jalka = aloitus?.valmis && <div className="sticky bottom-4 z-10 mt-auto">{aloitus.nappi}</div>;
  const este = aloitus && !aloitus.valmis && aloitus.nappi;

  const yksi = plan.length === 1 ? plan[0] : null;
  const loydetyt = suodata(sivulla, rajaus);
  const pelit = (karkeen ? aikuistenKarki(loydetyt) : loydetyt).filter((m) => !(lapsia && onK18(m)));
  const himmeat = pelit.filter((m) => puuttuu(tarvitaanValikossa(m), pelaajia));
  const valittu = yksi && valinta.kategoria === sivulla ? yksi : null;

  // pelit, joita ei nyt voi pelata, ovat lopussa; saman perheen pelit pysyvät vierekkäin
  const estynyt = (r: LeiriModeId[]) => r.every((m) => himmeat.includes(m));
  const ryhmat = perheittain(pelit);
  const jarjestys = k18Viimeisena([...ryhmat.filter((r) => !estynyt(r)), ...ryhmat.filter(estynyt)].flat());
  const avattu = auki && valittu ? (valittu.mode as LeiriModeId) : undefined;
  const { ennen, jalkeen } = avatunYmparilla(jarjestys, (m) => m === avattu, pelinPerhe, sarakkeita);
  const kortti = (m: LeiriModeId) => {
    const pelitapa = pelinTapa(m, valinta.tapa, pelaajia);
    const on = yksi?.mode === m;
    const item = on ? yksi! : { mode: m, count: DEFAULT_COUNTS[m] };
    const himmea = himmeat.includes(m);
    return (
      <Juliste
        key={m} id={m} m={m} merkki={<PeliLogo m={m} />} nimi={t.modes[m].name} iskulause={t.iskulauseet[m]} valittu={on} himmea={himmea} pelattu={kerrat(m)}
        onValitse={() => valitse(on && valinta.kategoria === sivulla, () => aseta({ plan: [item], tapa: pelitapa, kategoria: sivulla }))}
        tiedot={<Tiedot tarvitaan={on ? pelaajiaVahintaan(m, ohjelmanTapa(plan, valinta.tapa)) : tarvitaanValikossa(m)} kesto={kestoArvio([item])} pelaajia={pelaajia} himmea={himmea} lukematta={LUKEMATTA.includes(m)} />}
      />
    );
  };
  const suurena = (m: LeiriModeId) => {
    const item = valittu!;
    const tarvitaan = pelaajiaVahintaan(m, ohjelmanTapa(plan, valinta.tapa));
    return (
      <Avattu
        key={`auki-${m}`} id={m} pelattu={kerrat(m)} kuva={kansikuva(m)} merkki={<PeliKuva m={m} />} nimi={t.modes[m].name} iskulause={t.iskulauseet[m]} vaiheet={<Vaiheet m={m} />} sulje={sulje} este={este}
        tiedot={<Tiedot tarvitaan={tarvitaan} kesto={kestoArvio([item])} pelaajia={pelaajia} himmea={!este && puuttuu(tarvitaan, pelaajia)} lukematta={LUKEMATTA.includes(m)} />}
        toiminnot={(
          <>
            {esittely && <button type="button" data-testid="esittely" onClick={() => esittely(m)} className={toiminto}><Icon.play /> {esittelyTeksti}</button>}
            <a href={`/kokeile?peli=${m}&kierroksia=${item.count}`} target="_blank" rel="noopener" data-testid="kokeile" className={toiminto}>
              <Icon.kokeile />{t.host.kokeileYksin}
            </a>
            {m === 'vakooja' && paikat && <PaikkaNappi {...paikat} />}
            {m === 'kymppi' && kysymykset && <KysymysNappi {...kysymykset} />}
          </>
        )}
      >
        {tapaValittavissa(m) && <TapaValinta tapa={valinta.tapa} aseta={(tapa) => aseta({ ...valinta, tapa })} />}
        {!onVakiomittainen(m) && <Kierrokset item={item} aseta={(n) => aseta({ ...valinta, plan: [{ ...item, count: rajaaKierrokset(n) }] })} />}
        {epatasan(item, leirit) && <p className="basis-full py-2 text-sm text-white/75 @6xl:py-0">{t.host.turnsNote}</p>}
      </Avattu>
    );
  };
  return (
    <div className="@container flex flex-1 flex-col gap-4">
      <Haku s={rajaus} aseta={setRajaus} osumia={pelit.length} luokka={sivulla} setLuokka={setSivulla} />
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
