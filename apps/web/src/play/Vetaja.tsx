import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { luettele, ohjelmanTapa, tarvitseeLeirit, type LeiriModeId, type Team } from '@halina/engine';
import { lueTunnukset, lueValintaKymppi } from '../lib/muisti.ts';
import { luePlan, onValikko, type Valinta } from '../lib/ohjelma.ts';
import { kaikkiLeirit, onVari, pelaavat, type Joukkueet } from '../lib/joukkueet.ts';
import { t } from '../i18n/fi.ts';
import { Button, Varmistus } from '../components/ui.tsx';
import { Icon } from '../components/icons.tsx';
import { JatkoTaytto, useSuoja } from '../components/Jatko.tsx';
import { Koputukset, OviNappi } from '../components/Ovi.tsx';
import { Ikoni, Paita } from '../leiri/osat.tsx';
import { AsetusOsa, AsetusRivi } from '../host/Asetukset.tsx';
import { Merkki, Pelivalikko } from '../host/Pelivalikko.tsx';
import { PelatutPelit } from '../host/PelatutPelit.tsx';
import { TiimiValinta } from '../host/Tiimit.tsx';
import { varise } from '../lib/mukavuus.ts';
import type { AulaRow, KomentoTyyppi, Koputtaja, PlayerRow, StateRow } from '../lib/shared.ts';
import { Arkki } from './Arkki.tsx';
import { LeirinNimi } from './OmaLeiri.tsx';
import { jarjestyksessa, PelaajaMuokkaus, PelaajaRivi, Poistetut, type HallintaTiedot } from './Hallinta.tsx';

/** Vetäjän puhelin: komennot kulkevat ison näytön kautta, joka tekee varsinaisen työn. */
export interface VetajaOhjaus {
  aula: AulaRow | null;
  laheta: (tyyppi: KomentoTyyppi, arvo?: string) => void;
  /** ohje, jolla peli jatkuu toisella koneella (ei Kokeile-tilassa) */
  vaihdaRuutu?: () => void;
  /** huoneen ovi (ei Kokeile-tilassa) */
  ovi?: { kiinni: boolean; koputtajat: Koputtaja[] };
}

/** Oven takana odottaja näkyy vetäjän alapalkin yllä missä vaiheessa iltaa tahansa. Puhelin värähtää, kun jono syntyy. */
function Ovelta({ ohjaus: { ovi, laheta } }: { ohjaus: VetajaOhjaus }) {
  const jono = !!ovi?.koputtajat.length;
  useEffect(() => {
    if (jono) varise(60);
  }, [jono]);
  if (!ovi || !jono) return null;
  return <Koputukset koputtajat={ovi.koputtajat} paasta={(u) => laheta('paasta', u)} hylkaa={(u) => laheta('hylkaa', u)} className="mx-auto mb-2 w-full max-w-md" />;
}
const Ovi = ({ ohjaus: { ovi, laheta } }: { ohjaus: VetajaOhjaus }) => ovi ? (
  <div className="flex items-center gap-3">
    <OviNappi kiinni={ovi.kiinni} vaihda={(k) => laheta('ovi', k ? '1' : '0')} className="shrink-0" />
    <p className="text-sm leading-snug text-white/80">{ovi.kiinni ? t.ovi.ohjeKiinni : t.ovi.ohjeAuki}</p>
  </div>
) : null;

/** Pelataanko valittu ohjelma tiimeinä. Muuten tiimeistä ei puhuta puhelimessa lainkaan. */
export const leirejaTarvitaan = (aula: AulaRow | null | undefined) => {
  const plan = luePlan(aula?.plan) ?? [];
  return ohjelmanTapa(plan, aula?.tapa ?? 'tiimi') === 'tiimi' && plan.some((x) => tarvitseeLeirit(x.mode));
};

/** Aula: pelin valinta. Aloitus, pelaajat ja asetukset ovat alapalkissa. */
export function VetajaAula({ ohjaus, players, joukkueet }: { ohjaus: VetajaOhjaus; players: Record<string, PlayerRow>; joukkueet?: Joukkueet | null }) {
  const { aula, laheta } = ohjaus;
  return (
    <div className="flex flex-col gap-3">
      <h2 className="sr-only">{t.host.plan}</h2>
      <div className="flex items-center gap-2.5">
        <Ikoni n="crown" className="h-8 w-8 shrink-0 text-accent" />
        <p className="leading-tight"><b className="block text-lg">{t.vetaja.otsikko}</b><span className="text-sm text-white/80">{t.vetaja.ohje}</span></p>
        {ohjaus.ovi && <OviNappi kiinni={ohjaus.ovi.kiinni} vaihda={(k) => laheta('ovi', k ? '1' : '0')} className="ml-auto shrink-0" />}
      </div>
      <PelatutPelit puhelin pelatut={lueTunnukset(aula?.pelatut)} className="self-start" />
      {aula ? (
        <Pelivalikko
          valinta={{ plan: luePlan(aula.plan) ?? [], tapa: aula.tapa ?? 'tiimi', kategoria: onValikko(aula.kategoria) ? aula.kategoria : 'kaikki' }}
          aseta={(v: Valinta) => laheta('valinta', JSON.stringify(v))}
          esittely={(m) => laheta('esittely', m)}
          esittelyTeksti={t.host.esittelyTv}
          paikat={{ pois: lueTunnukset(aula.paikatPois), aseta: (p) => laheta('paikat', JSON.stringify(p)) }}
          kysymykset={{ valinta: lueValintaKymppi(aula.kymppiValinta), aseta: (p) => laheta('kysymykset', JSON.stringify(p)) }}
          pelaajia={Object.keys(players).length}
          leirit={leirejaTarvitaan(aula) ? pelaavat(joukkueet, Object.values(players)) : undefined}
          pelatut={lueTunnukset(aula.pelatut)}
          karkeen={!!aula.nukkumassa && !Object.values(players).some((p) => p.lapsi)}
          lapsia={Object.values(players).some((p) => p.lapsi)}
        />
      ) : (
        <p className="text-center text-white/75">{t.vetaja.odotetaan}</p>
      )}
    </div>
  );
}

/** Palkin todellinen korkeus talteen: sisältö varaa sen verran tilaa, eikä mikään jää palkin alle. */
function useAlapalkki(nav: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = nav.current;
    if (!el) return;
    const juuri = document.documentElement.style;
    const ro = new ResizeObserver(() => juuri.setProperty('--alapalkki', `${Math.ceil(el.getBoundingClientRect().height)}px`));
    ro.observe(el);
    return () => {
      ro.disconnect();
      juuri.removeProperty('--alapalkki');
    };
  }, [nav]);
}
const palkkiLuokat = 'fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-ink/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] matala:pt-1.5 backdrop-blur';
const palkkiNappi = 'flex min-h-14 w-18 shrink-0 flex-col items-center justify-center gap-0.5 rounded-2xl bg-white/12 px-1 text-xs font-bold matala:min-h-12';

/** Lapset nukkumaan yhdellä napilla: aulassa, kesken pelin ja lopputuloksissa. Tarvitaan, kun mukana on sekä lapsia että aikuisia. */
function Nukkumaan({ players, laheta, kesken, sulje }: { players: Record<string, PlayerRow>; laheta: VetajaOhjaus['laheta']; kesken: boolean; sulje: () => void }) {
  const lapset = jarjestyksessa(players).filter(([, p]) => p.lapsi).map(([, p]) => p.name);
  if (!lapset.length || lapset.length === Object.keys(players).length) return null;
  return (
    <div className="flex flex-col gap-1.5 rounded-xl bg-white/6 p-2.5">
      <Varmistus onClick={() => { laheta('nukkumaan'); sulje(); }} varmista={t.yo.varmista(luettele(lapset))}><span className="flex items-center gap-2.5"><Ikoni n="night-sleep" className="h-6 w-6" />{t.yo.nappi}</span></Varmistus>
      <p className="text-sm leading-snug text-white/75">{kesken ? t.yo.ohjeKesken : t.yo.ohje}</p>
    </div>
  );
}

type AsetusProps = { aula: AulaRow; laheta: VetajaOhjaus['laheta']; vaihdaRuutu?: () => void };
/** Ison näytön asetukset, joita voi muuttaa aulassa ja kesken pelin. */
const AaniJaEteneminen = ({ aula, laheta }: AsetusProps) => (
  <>
    <AsetusOsa otsikko={t.asetukset.aanet}>
      <AsetusRivi tila={aula.ohjeet !== false} muuta={(v) => laheta('ohjeet', v ? '1' : '0')} teksti={t.host.ohjeetAaneen} ohje={aula.aani === 'ei-kertojaa' ? t.host.eiKertojaa : t.host.ohjeetItse} />
      <AsetusRivi tila={aula.puhe} muuta={(v) => laheta('puhe', v ? '1' : '0')} teksti={t.host.puhe} />
      <AsetusRivi tila={aula.aani !== 'pois'} muuta={(v) => laheta('aanet', v ? '1' : '0')} teksti={t.host.aanetPaalla} ohje={t.asetukset.aanetInfo} />
    </AsetusOsa>
    <AsetusOsa otsikko={t.asetukset.eteneminen}>
      <AsetusRivi tila={aula.automaatti !== false} muuta={(v) => laheta('automaatti', v ? '1' : '0')} teksti={t.host.automaatti} ohje={t.host.automaattiInfo} />
    </AsetusOsa>
  </>
);
const Naytto = ({ aula, laheta, vaihdaRuutu }: AsetusProps) => (
  <AsetusOsa otsikko={t.asetukset.naytto}>
    <AsetusRivi tila={aula.animaatiot !== false} muuta={(v) => laheta('animaatiot', v ? '1' : '0')} teksti={t.host.animaatiotPaalla} ohje={t.host.animaatiotInfo} />
    {vaihdaRuutu && <button type="button" onClick={vaihdaRuutu} className="min-h-12 rounded-xl bg-white/8 px-3.5 py-2.5 text-left leading-tight font-bold">{t.siirto.vaihda}<span className="mt-0.5 block text-sm leading-snug font-normal text-white/75">{t.siirto.vaihdaInfo}</span></button>}
  </AsetusOsa>
);

/** Aulan alapalkki: aloitus on aina näkyvissä, vaikka pelilista olisi pitkä. */
export function AulaPalkki({ ohjaus, uid, players, joukkueet }: { ohjaus: VetajaOhjaus; uid: string; players: Record<string, PlayerRow>; joukkueet?: Joukkueet | null }) {
  const { aula, laheta } = ohjaus;
  const nav = useRef<HTMLElement>(null);
  useAlapalkki(nav);
  const [auki, setAuki] = useState<'pelaajat' | 'asetukset' | 'tarkistus' | null>(null);
  const [muokattava, setMuokattava] = useState<string | null>(null);
  const jarjestys = jarjestyksessa(players);
  const leireja = leirejaTarvitaan(aula);
  const leirit = leireja ? pelaavat(joukkueet, Object.values(players)) : [];
  const lapsia = jarjestys.some(([, p]) => p.lapsi);
  const h: HallintaTiedot = { laheta, uid, players, tiimit: leireja ? kaikkiLeirit(joukkueet) : null, kesken: false };
  const rivi = ([u]: [string, PlayerRow]) => <PelaajaRivi key={u} u={u} h={h} muokkaa={setMuokattava} poisto />;

  return (
    <>
      <nav ref={nav} aria-label={t.host.vetaja} className={palkkiLuokat}>
        <Ovelta ohjaus={ohjaus} />
        <div className="mx-auto flex max-w-md flex-col gap-2 matala:gap-1.5">
          {aula?.aani === 'estetty' && <p role="status" className="flex items-center gap-2 rounded-xl bg-accent2 px-3 py-1.5 text-sm leading-snug font-bold text-ink"><Icon.mute /> {t.vetaja.aanetEstetty}</p>}
          {leirit.length > 1 && (
            <button type="button" onClick={() => setAuki('pelaajat')} className="flex min-h-11 items-center gap-2 rounded-xl bg-white/8 px-3 text-left text-sm matala:min-h-9">
              <span className="flex shrink-0">{leirit.map((l) => <Paita key={l.id} color={l.color} size={30} />)}</span>
              <span className="min-w-0 flex-1 leading-tight font-semibold">{aula?.tiimit?.viimeksi === 'on' ? t.vetaja.leiritSamat(leirit.length) : t.vetaja.leiritValmiit(leirit.length)}</span>
              <span className="shrink-0 font-bold underline underline-offset-4">{t.vetaja.katsoLeirit}</span>
            </button>
          )}
          <div className="flex items-stretch gap-2">
            <button type="button" className={palkkiNappi} onClick={() => setAuki('pelaajat')}>
              <span className="flex items-center gap-1 text-base"><Icon.users /> {jarjestys.length}</span> {t.vetaja.pelaajat}
            </button>
            <button type="button" className={palkkiNappi} onClick={() => setAuki('asetukset')} disabled={!aula} aria-label={t.vetaja.asetukset}>
              <Icon.settings />{t.vetaja.asetukset}
            </button>
            <Button className="min-h-14 min-w-0 flex-1 !px-3 !py-1.5 leading-tight text-balance matala:min-h-12" disabled={!aula?.valmis} onClick={() => (aula?.ekapeli && ohjaus.ovi ? setAuki('tarkistus') : laheta('aloita'))}>
              {aula?.nappi ?? t.vetaja.odotetaan}
            </Button>
          </div>
        </div>
      </nav>
      {auki === 'pelaajat' && (
        <Arkki otsikko={leireja ? t.vetaja.pelaajatLeirit : t.host.players(jarjestys.length)} sulje={() => setAuki(null)}>
          <Ovi ohjaus={ohjaus} />
          <Nukkumaan players={players} laheta={laheta} kesken={false} sulje={() => setAuki(null)} />
          {leireja && aula?.tiimit && leirit.length > 1 && (
            <TiimiValinta asetus={aula.tiimit} tiimeja={leirit.length} pelaajia={jarjestys.length} lapsia={jarjestys.some(([, p]) => p.lapsi) && jarjestys.some(([, p]) => !p.lapsi)} onSamat={() => laheta('samat')} onArvo={() => laheta('jaa')} onAsetus={(a) => laheta('tiimit', JSON.stringify(a))} />
          )}
          <p className="text-sm text-white/75">{leireja ? t.vetaja.leiritOhje : t.vetaja.pelaajatOhje}</p>
          {leirit.map((l) => (
            <section key={l.id} aria-label={l.name} className="flex flex-col gap-2 rounded-xl bg-white/6 p-2.5" style={{ boxShadow: `inset 5px 0 0 ${l.color}` }}>
              <LeirinNimi leiri={l} tallenna={(nimi) => laheta('joukkue', JSON.stringify({ id: l.id, nimi }))} />
              <ul className="flex flex-col gap-1.5">{jarjestys.filter(([, p]) => p.team === l.id).map(rivi)}</ul>
            </section>
          ))}
          <ul className="flex flex-col gap-1.5 empty:hidden">{jarjestys.filter(([, p]) => !leireja || !onVari(p.team)).map(rivi)}</ul>
          {!!aula?.nukkumassa && <Button variant="ghost" onClick={() => laheta('herata')}>{t.yo.herataLapset(aula.nukkumassa)}</Button>}
          <Poistetut aula={aula} laheta={laheta} />
        </Arkki>
      )}
      {auki === 'tarkistus' && (
        <Arkki
          otsikko={t.ovi.tarkista}
          sulje={() => setAuki(null)}
          alaosa={
            <div className="flex gap-2">
              <Button variant="ghost" className="!px-3" onClick={() => setAuki(null)}>{t.ovi.takaisin}</Button>
              <Button className="min-h-14 min-w-0 flex-1 !px-3 leading-tight" disabled={!aula?.valmis} onClick={() => { setAuki(null); laheta('aloita'); }}>{aula?.valmis ? t.ovi.aloita : aula?.nappi}</Button>
            </div>
          }
        >
          <p className="leading-snug text-white/85">{t.ovi.tarkistaOhje}</p>
          <ul className="flex flex-col gap-1.5">
            {jarjestys.map(([u, p]) => (
              <li key={u} className={`flex min-h-12 items-center gap-2 rounded-xl bg-white/8 pl-3 text-lg font-bold ${p.connected === false ? 'opacity-60' : ''}`}>
                <span className="min-w-0 truncate">{p.name}</span>
                {p.lapsi && <Ikoni n="kid-slide" className="h-5 w-5 shrink-0" />}
                {u === uid ? <Ikoni n="crown" className="mr-3 ml-auto h-6 w-6 shrink-0 text-accent" /> : <button type="button" onClick={() => laheta('poista', u)} aria-label={t.ovi.poista(p.name)} className="ml-auto flex min-h-12 shrink-0 items-center gap-1.5 rounded-xl bg-white/12 px-3 text-base"><Icon.close /> {t.host.kick}</button>}
              </li>
            ))}
          </ul>
          <Poistetut aula={aula} laheta={laheta} />
        </Arkki>
      )}
      {auki === 'asetukset' && aula && (
        <Arkki otsikko={t.vetaja.asetukset} sulje={() => setAuki(null)}>
          <AaniJaEteneminen aula={aula} laheta={laheta} />
          <AsetusOsa otsikko={t.asetukset.tehtavat}>
            {t.host.omaPaketti && <AsetusRivi tila={!!aula.omaPaketti} muuta={(v) => laheta('omaPaketti', v ? '1' : '0')} teksti={t.host.omaPaketti} ohje={t.host.omaPakettiInfo} />}
            <AsetusRivi tila={aula.aikuiset !== false && !lapsia} lukossa={lapsia} muuta={(v) => laheta('aikuiset', v ? '1' : '0')} teksti={t.host.aikuiset} ohje={lapsia ? t.host.aikuisetLapsia : t.host.aikuisetInfo} />
            <AsetusRivi tila={!!aula.joulu} muuta={(v) => laheta('joulu', v ? '1' : '0')} teksti={t.host.christmas} ohje={t.host.christmasInfo} />
          </AsetusOsa>
          <Naytto aula={aula} laheta={laheta} vaihdaRuutu={ohjaus.vaihdaRuutu} />
        </Arkki>
      )}
      {muokattava && <PelaajaMuokkaus key={muokattava} u={muokattava} h={h} sulje={() => setMuokattava(null)} />}
    </>
  );
}

/** Esittely on auki televisiossa: vetäjä selaa sitä puhelimestaan ja aloittaa pelin suoraan siitä. */
export function EsittelyPalkki({ ohjaus, mode, state }: { ohjaus: VetajaOhjaus; mode: LeiriModeId; /** aulassa puuttuu: silloin valittu peli alkaa */ state?: StateRow }) {
  const pelaa = () => {
    // molemmat komennot sulkevat samalla esittelyn
    if (!state) ohjaus.laheta('aloita');
    else if (state.stage === 'intro') ohjaus.laheta('jatka', state.stepKey);
    else ohjaus.laheta('esittely', '');
  };
  const nav = useRef<HTMLElement>(null);
  useAlapalkki(nav);
  const nuoli = 'grid h-14 w-16 shrink-0 place-items-center rounded-2xl bg-white/12';
  return (
    <nav ref={nav} aria-label={t.host.vetaja} className={palkkiLuokat}>
      <div className="mx-auto flex max-w-md flex-col gap-2">
        <p className="text-center text-sm font-bold">{t.vetaja.esittelyKaynnissa(t.modes[mode].name)}</p>
        <div className="flex items-center gap-2">
          <button type="button" className={nuoli} aria-label={t.vetaja.edellinen} onClick={() => ohjaus.laheta('esittelyKohta', '-1')}><span className="-scale-x-100"><Icon.skip /></span></button>
          <Button variant="ghost" className="min-h-14 min-w-0 flex-1 !px-2" onClick={() => ohjaus.laheta('esittely', '')}><Icon.close /> {t.vetaja.suljeEsittely}</Button>
          <button type="button" className={nuoli} aria-label={t.vetaja.seuraava} onClick={() => ohjaus.laheta('esittelyKohta', '1')}><Icon.skip /></button>
        </div>
        <Button className="min-h-14 w-full !px-3 leading-tight text-balance" disabled={!state && !ohjaus.aula?.valmis} onClick={pelaa}>{!state && !ohjaus.aula?.valmis ? ohjaus.aula?.nappi : <><Icon.play /> {t.kokeile.pelaaPeli}</>}</Button>
      </div>
    </nav>
  );
}

const pieni = 'grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/12 text-white disabled:opacity-40 matala:h-12 matala:w-12';

/** Pelin aikana ruudun alareunassa: Jatka, lue uudelleen, ääneen lukeminen ja lopetus. */
export function VetajaPalkki({ ohjaus, state, leiri, now, uid, players, tiimit, odotetaan }: { /** viimeiset puuttuvat vastaajat nimeltä, kun heitä voi hoputtaa */ odotetaan?: string; ohjaus: VetajaOhjaus; state: StateRow; leiri: boolean; now: () => number; uid: string; players: Record<string, PlayerRow>; /** käynnissä olevan pelin tiimit, jos niitä voi vaihtaa */ tiimit: Team[] | null }) {
  const suojassa = useSuoja(state);
  const { aula, laheta } = ohjaus;
  // painettu vaihe: nappi lepää, kunnes iso näyttö siirtyy seuraavaan
  const [painettu, setPainettu] = useState('');
  const [varmista, setVarmista] = useState(false);
  // jos komento katoaa matkalla, nappia voi painaa uudelleen hetken päästä
  useEffect(() => {
    if (!painettu) return;
    const id = setTimeout(() => setPainettu(''), 3000);
    return () => clearTimeout(id);
  }, [painettu]);
  useEffect(() => {
    if (!varmista) return;
    const id = setTimeout(() => setVarmista(false), 8000);
    return () => clearTimeout(id);
  }, [varmista]);
  const [hoputettu, setHoputettu] = useState(false);
  useEffect(() => {
    if (!hoputettu) return;
    const id = setTimeout(() => setHoputettu(false), 8000);
    return () => clearTimeout(id);
  }, [hoputettu]);
  const podium = state.stage === 'podium';
  const ehdotukset = (podium && luePlan(aula?.ehdotukset)) || [];
  const eteenpain = () => {
    if (suojassa) return;
    setPainettu(state.stepKey);
    laheta('jatka', state.stepKey);
  };
  const [auki, setAuki] = useState<'pelaajat' | 'asetukset' | null>(null);
  const [muokattava, setMuokattava] = useState<string | null>(null);
  const h: HallintaTiedot = { laheta, uid, players, tiimit, kesken: true };
  const rivit = jarjestyksessa(players);
  const hallinta = (
    <button type="button" className={pieni} onClick={() => setAuki('pelaajat')} aria-label={t.vetaja.hallinta}><Icon.users /></button>
  );
  const jatka = state.durationMs <= 0 && leiri;
  // pelin alkuruudussa voi vielä katsoa esittelyn
  const varoitus = state.phase === 'varoitus';
  const alku = state.stage === 'intro' && state.mode && !varoitus;
  const nav = useRef<HTMLElement>(null);
  useAlapalkki(nav);

  return (
    <>
    <nav ref={nav} aria-label={t.host.vetaja} className={palkkiLuokat}>
      <Ovelta ohjaus={ohjaus} />
      {/* sisältövaroitus: yhdellä napautuksella takaisin valikkoon */}
      {varoitus && luePlan(aula?.plan)?.length === 1 && (
        <button type="button" onClick={() => laheta('lopeta')} className="mx-auto mb-2 flex min-h-11 w-full max-w-md items-center justify-center rounded-xl bg-white/12 px-3 font-bold">{t.varoitus.toinen}</button>
      )}
      {odotetaan && (
        <div data-testid="hoputus" className="mx-auto mb-2 flex max-w-md items-center gap-2.5 rounded-xl bg-white/10 py-1 pr-1 pl-3">
          <Ikoni n="hourglass" className="h-6 w-6 shrink-0" />
          <span className="min-w-0 flex-1 truncate font-bold">{t.common.odotetaan(odotetaan)}</span>
          <button type="button" disabled={hoputettu} onClick={() => { setHoputettu(true); laheta('hoputa', state.stepKey); }} className="min-h-11 shrink-0 rounded-lg bg-accent px-4 font-extrabold text-muste disabled:bg-white/12 disabled:text-white">{hoputettu ? t.vetaja.hoputettu : t.vetaja.hoputa}</button>
        </div>
      )}
      {alku && (
        <button type="button" onClick={() => laheta('esittely', state.mode!)} className="mx-auto mb-2 flex min-h-11 w-full max-w-md items-center justify-center gap-2 rounded-xl bg-white/12 px-3 font-bold">
          <Ikoni n="film-projector" className="h-6 w-6" />{t.host.esittelyTv}
        </button>
      )}
      {podium && ehdotukset.length > 0 && (
        <section aria-label={t.vetaja.seuraavaksi} className="mx-auto mb-2 max-w-md">
          <h2 className="mb-1.5 text-sm font-bold text-white/80">{t.vetaja.seuraavaksi}</h2>
          <div className="grid grid-cols-3 gap-2">
            {ehdotukset.map((x) => (
              <button key={x.mode} type="button" disabled={painettu === state.stepKey} onClick={() => { setPainettu(state.stepKey); laheta('pelaa', JSON.stringify([x])); }} className="flex min-h-24 min-w-0 flex-col items-center justify-start gap-1 rounded-2xl bg-accent px-1.5 py-2 text-center text-sm leading-tight font-extrabold text-ink disabled:opacity-50 matala:min-h-20 matala:py-1.5 [&>span:first-child]:matala:h-9 [&>span:first-child]:matala:w-9">
                <Merkki m={x.mode} />
                <span className="w-full hyphens-auto break-words" lang="fi">{t.modes[x.mode].name}</span>
              </button>
            ))}
          </div>
        </section>
      )}
      <div className="mx-auto flex max-w-md items-center gap-2">
        {podium ? (
          <>
            <Button variant="ghost" className="min-h-12 min-w-0 flex-1 !px-2" disabled={painettu === state.stepKey} onClick={() => { setPainettu(state.stepKey); laheta('uusinta'); }}><Icon.repeat /> {t.vetaja.uusinta}</Button>
            <Button variant="ghost" className="min-h-12 min-w-0 flex-1 !px-2" onClick={() => laheta('lopeta')}>{t.vetaja.aulaan}</Button>
            {hallinta}
          </>
        ) : state.stage === 'palkinnot' ? (
          <Button className="min-h-14 min-w-0 flex-1 matala:min-h-12" disabled={painettu === state.stepKey || (suojassa && !!state.itsestaan)} onClick={eteenpain}><Icon.skip /> {t.palkinnot.ohita}</Button>
        ) : varmista ? (
          // varmistus vie koko palkin, joten teksti mahtuu aina. Peruutus on ruksin paikalla: tuplanapautus ei lopeta peliä.
          <>
            <Button variant="danger" className="min-h-14 min-w-0 flex-1 !px-2 matala:min-h-12" onClick={() => { setVarmista(false); laheta('lopeta'); }}>{t.host.endGame}</Button>
            <Button variant="ghost" className="min-h-14 min-w-0 flex-1 !px-2 matala:min-h-12" onClick={() => setVarmista(false)}>{t.vetaja.eiLopeteta}</Button>
          </>
        ) : (
          <>
            {jatka ? (
              <>
                <Button variant={state.input ? 'ghost' : 'primary'} className="relative isolate min-h-14 min-w-0 flex-1 overflow-hidden whitespace-nowrap matala:min-h-12" disabled={painettu === state.stepKey || (suojassa && !!state.itsestaan)} onClick={eteenpain}>
                  <JatkoTaytto state={state} now={now} paalla={aula?.automaatti !== false} />
                  {!state.input && <Icon.play />} <span>{state.input ? t.vetaja.jatkaNyt : t.host.continue}</span>
                </Button>
                <button type="button" className={`${pieni} ${state.paused ? '!bg-accent !text-ink' : ''}`} aria-pressed={state.paused} aria-label={state.paused ? t.host.tauoltaPois : t.host.pause} onClick={() => laheta(state.paused ? 'jatkaTauko' : 'tauko')}><Icon.pause /></button>
              </>
            ) : (
              <>
                {state.paused ? (
                  <Button className="min-h-14 flex-1 matala:min-h-12" onClick={() => laheta('jatkaTauko')}><Icon.play /> {t.host.tauoltaPois}</Button>
                ) : (
                  <Button variant="ghost" className="min-h-14 flex-1 matala:min-h-12" onClick={() => laheta('tauko')}><Icon.pause /> {t.host.pause}</Button>
                )}
                <button type="button" className={pieni} disabled={state.paused || painettu === state.stepKey || (suojassa && !!state.itsestaan)} onClick={eteenpain} aria-label={t.host.skip}><Icon.skip /></button>
              </>
            )}
            {leiri && (
              <button type="button" className={pieni} onClick={() => laheta('lue')} aria-label={t.host.readAgain}><Icon.repeat /></button>
            )}
            {hallinta}
            <button type="button" aria-label={t.vetaja.lopeta} className={pieni} onClick={() => setVarmista(true)}><Icon.close /></button>
          </>
        )}
      </div>
    </nav>
    {auki === 'pelaajat' && (
      <Arkki
        otsikko={t.host.players(rivit.length)}
        sulje={() => setAuki(null)}
        alaosa={
          <div className="flex gap-2">
            <Button variant="ghost" disabled={!aula} onClick={() => setAuki('asetukset')}><Icon.settings /> {t.vetaja.asetukset}</Button>
            <Button className="flex-1" onClick={() => setAuki(null)}>{t.play.close}</Button>
          </div>
        }
      >
        <Ovi ohjaus={ohjaus} />
        <Nukkumaan players={players} laheta={laheta} kesken={state.stage !== 'podium'} sulje={() => setAuki(null)} />
        <p className="text-sm text-white/75">{tiimit ? t.vetaja.hallintaTiimit : t.vetaja.hallintaOhje}</p>
        <ul className="flex flex-col gap-1.5">{rivit.map(([u]) => <PelaajaRivi key={u} u={u} h={h} muokkaa={setMuokattava} />)}</ul>
        <Poistetut aula={aula} laheta={laheta} />
      </Arkki>
    )}
    {auki === 'asetukset' && aula && (
      <Arkki otsikko={t.vetaja.asetukset} sulje={() => setAuki(null)}>
        <AaniJaEteneminen aula={aula} laheta={laheta} />
        <Naytto aula={aula} laheta={laheta} vaihdaRuutu={ohjaus.vaihdaRuutu} />
      </Arkki>
    )}
    {muokattava && <PelaajaMuokkaus key={muokattava} u={muokattava} h={h} sulje={() => setMuokattava(null)} />}
    </>
  );
}
