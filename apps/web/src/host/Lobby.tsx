import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import QRCode from 'qrcode';
import { isSuspicious, luettele, onK18, ohjelmanPelaajat, ohjelmanTapa, tarvitseeLeirit, type KymppiValinta } from '@halina/engine';
import { sisalto } from '../lib/sisalto.ts';
import { LAN_ORIGIN } from '../lib/firebase.ts';
import { t } from '../i18n/fi.ts';
import { Avatar, Button, Varmistus } from '../components/ui.tsx';
import { Maisema } from '../leiri/maisema.tsx';
import { lataaKartat } from '../leiri/kartat.ts';
import { esilataaTaustat } from '../leiri/taustat.ts';
import { ALKUVALINTA, lueValinta, type Valinta } from '../lib/ohjelma.ts';
import type { AulaRow, TiimiAsetus, Uni } from '../lib/shared.ts';
import { lueKymppiValinta, lueNahdyt, luePaikatPois, lueTunnukset, lueValintaKymppi, talletaKymppiValinta, talletaPaikatPois, unohdaNahdyt } from '../lib/muisti.ts';
import { Icon } from '../components/icons.tsx';
import type { HostLike } from './controller.ts';
import { Pelivalikko } from './Pelivalikko.tsx';
import { PelatutPelit } from './PelatutPelit.tsx';
import { TiimiValinta } from './Tiimit.tsx';
import { setOhjeet, setPuhe, useOhjeet, usePuhe, useKertoja } from '../lib/speech.ts';
import { setAnimaatiot } from '../lib/animaatiot.ts';
import { setAutomaatti } from '../lib/jatkuu.ts';
import { useAanetEstetty, useMykistetty } from '../lib/sound.ts';
import { AsetusIkkuna, AsetusNappi, AsetusOsa, AsetusRivi, LaitteenAsetukset } from './Asetukset.tsx';
import { Ikoni, Paita } from '../leiri/osat.tsx';
import { HyvaaYotaTv } from '../leiri/hyvaayota.tsx';
import { Esittely } from '../esittely/Esittely.tsx';
import { Koputukset, OviNappi } from '../components/Ovi.tsx';
import { ElavaLogo } from '../components/Logo.tsx';
import { jaaLeirit, joukkue, kaikkiLeirit, onVari, pelaavat, sijoitaUudet, TIIMEJA_ENINTAAN, VARIT } from '../lib/joukkueet.ts';

const MIN_TO_START = 2;
/** Tällä laitteella muistettavat asetukset */
const OMA_PAKETTI_AVAIN = 'halina.omaPaketti';
const AIKUISET_AVAIN = 'halina.aikuiset';
/** Aulaan palatessa valinta on tallessa: saman pelin voi aloittaa heti uudelleen. */
let muistettu: { valinta: Valinta; joulu: boolean } = { valinta: ALKUVALINTA, joulu: false };
/** Peli siirtyi tälle ruudulle toisesta: huoneen valinnat ja asetukset tulevat mukana. */
export function kayttoonAsetukset(a: AulaRow) {
  muistettu = { valinta: lueValinta(JSON.stringify({ plan: lueJson(a.plan), tapa: a.tapa, kategoria: a.kategoria })) ?? ALKUVALINTA, joulu: !!a.joulu };
  localStorage.setItem(OMA_PAKETTI_AVAIN, a.omaPaketti ? '1' : '0');
  if (a.aikuiset !== undefined) localStorage.setItem(AIKUISET_AVAIN, a.aikuiset ? '1' : '0');
  if (a.paikatPois !== undefined) talletaPaikatPois(lueTunnukset(a.paikatPois));
  if (a.kymppiValinta !== undefined) talletaKymppiValinta(lueValintaKymppi(a.kymppiValinta));
  if (a.tiimit) asetus = { maara: a.tiimit.maara, lapsetOmaan: a.tiimit.lapsetOmaan };
  if (a.puhe !== undefined) setPuhe(a.puhe);
  if (a.ohjeet !== undefined) setOhjeet(a.ohjeet);
  if (a.animaatiot !== undefined) setAnimaatiot(a.animaatiot);
  if (a.automaatti !== undefined) setAutomaatti(a.automaatti);
}
const lueJson = (x: string): unknown => {
  try {
    return JSON.parse(x);
  } catch {
    return null;
  }
};
/**
 * Tiimien jako huoneittain. Peli ehdottaa jakoa, kunnes se lukitaan: joku on siirretty tai vaihtanut itse tiimiä, tai
 * tiimeillä on jo pelattu. asetettu = pelaajat, joille ehdotettu jako on jo voimassa.
 */
let jako = { code: '', lukossa: false, siemen: 0, asetettu: '' };
let asetus: Pick<TiimiAsetus, 'maara' | 'lapsetOmaan'> = { maara: 0, lapsetOmaan: true };
/** edellisen tiimipelin tiimit */
let viimeksi: Record<string, string> | null = null;
const uusiSiemen = () => crypto.getRandomValues(new Uint32Array(1))[0] | 0;

/** Vetäjän puhelimesta tulleet tiimien asetukset. */
function lueAsetus(arvo: string | undefined): typeof asetus | null {
  try {
    const { maara, lapsetOmaan } = JSON.parse(arvo ?? '') as typeof asetus;
    return { maara: Number.isInteger(maara) ? Math.max(0, Math.min(TIIMEJA_ENINTAAN, maara)) : 0, lapsetOmaan: lapsetOmaan !== false };
  } catch {
    return null;
  }
}

export function joinUrl(code: string) {
  return `${LAN_ORIGIN || location.origin}/play?code=${code}`;
}

export function Lobby({
  ctrl,
  joinPanel,
  extraSettings,
  showSpeed = import.meta.env.DEV,
  jatkaPelia,
}: {
  ctrl: HostLike;
  /** korvaa QR-koodin ja osoitteen (esim. selaindemossa) */
  joinPanel?: ReactNode;
  extraSettings?: ReactNode;
  showSpeed?: boolean;
  /** kesken olevan pelin tuominen tälle ruudulle (tarjotaan vain tyhjässä huoneessa) */
  jatkaPelia?: () => void;
}) {
  const [valinta, setValintaTila] = useState<Valinta>(() => ctrl.odottava ?? muistettu.valinta);
  const { plan } = valinta;
  const setValinta = (v: Valinta) => {
    muistettu = { ...muistettu, valinta: v };
    setValintaTila(v);
  };
  const [speed, setSpeed] = useState(() => Number(new URLSearchParams(location.search).get('speed')) || 1);
  const [joulu, setJouluTila] = useState(muistettu.joulu);
  const setJoulu = (j: boolean) => {
    muistettu = { ...muistettu, joulu: j };
    setJouluTila(j);
  };
  // Oma paketti muistetaan tällä laitteella
  const [omaPaketti, setOmaPakettiTila] = useState(() => localStorage.getItem(OMA_PAKETTI_AVAIN) === '1');
  const setOmaPaketti = (m: boolean) => {
    localStorage.setItem(OMA_PAKETTI_AVAIN, m ? '1' : '0');
    setOmaPakettiTila(m);
  };
  // aikuisten tehtävät ovat päällä, ellei niitä ole tällä laitteella otettu pois; lapsen mukanaolo ohittaa valinnan
  const [aikuiset, setAikuisetTila] = useState(() => localStorage.getItem(AIKUISET_AVAIN) !== '0');
  const setAikuiset = (a: boolean) => {
    localStorage.setItem(AIKUISET_AVAIN, a ? '1' : '0');
    setAikuisetTila(a);
  };
  const [paikatPois, setPaikatTila] = useState(luePaikatPois);
  const setPaikatPois = (p: string[]) => {
    talletaPaikatPois(p);
    setPaikatTila(p);
  };
  const [kymppiValinta, setKymppiTila] = useState(lueKymppiValinta);
  const setKymppiValinta = (p: KymppiValinta) => {
    talletaKymppiValinta(p);
    setKymppiTila(p);
  };
  const puhe = usePuhe();
  const ohjeet = useOhjeet();
  const mykistetty = useMykistetty();
  const estetty = useAanetEstetty();
  const kertoja = useKertoja();
  const aani = mykistetty ? 'pois' : estetty ? 'estetty' : (puhe || ohjeet) && !kertoja ? 'ei-kertojaa' : 'ok';
  const [nahdyt, setNahdyt] = useState(() => lueNahdyt().length);
  const [qr, setQr] = useState('');
  const url = joinUrl(ctrl.code);
  const players = Object.entries(ctrl.roster).sort((a, b) => (a[1].joinedAt ?? 0) - (b[1].joinedAt ?? 0));
  const n = players.length;
  // iso porukka: nimet kahteen palstaan ja pienemmin, jotta kaikki näkyvät aulassa kerralla
  const tiivis = n > 8;
  const nappiLeveys = tiivis ? 'w-6 shrink-0' : 'w-8';
  const lapsia = players.some(([, p]) => p.lapsi);
  const [asetukset, setAsetukset] = useState(false);
  // lapset nukkumaan: toivotus televisioon, tiimit uusiksi ja aikuisten pelit valikon kärkeen
  const [yo, setYo] = useState<Uni[] | null>(null);
  const nukkujat = Object.values(ctrl.nukkumassa ?? {});
  const lastenNimet = luettele(players.filter(([, p]) => p.lapsi).map(([, p]) => p.name));
  const nukkumaan = () => {
    if (!ctrl.nukkumaan || !lapsia || players.every(([, p]) => p.lapsi)) return;
    // pelaajat poistuvat paikallisesti heti, joten uusi tiimijako koskee vain jäljelle jääneitä
    void ctrl.nukkumaan();
    aikuistenIlta(Object.values(ctrl.nukkumassa ?? {}));
  };
  const aikuistenIlta = (uni: Uni[]) => {
    setYo(uni);
    window.scrollTo(0, 0);
    setAikuiset(true);
    setValinta(ALKUVALINTA);
    jaaUudelleen();
  };
  // vetäjä lähetti lapset nukkumaan kesken pelin
  useEffect(() => {
    if (!ctrl.unille) return;
    const uni = ctrl.unille;
    ctrl.unille = null;
    aikuistenIlta(uni);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctrl]);
  // poistettu pelaaja ei pääse takaisin, joten poisto vahvistetaan
  const [poistettava, setPoistettava] = useState<string | null>(null);
  // asetukset ovat rattaan takana, joten tehtäviin vaikuttavat valinnat kerrotaan otsikon vieressä
  const mukana = [omaPaketti && t.host.omaPaketti, aikuiset && !lapsia && t.host.aikuiset.toLowerCase(), joulu && t.host.christmas.toLowerCase()].filter(Boolean) as string[];
  // tiimejä tarvitaan vain, kun pelataan tiimeinä: muuten niistä ei puhuta
  const yksin = ohjelmanTapa(plan, valinta.tapa) === 'yksin';
  const leireja = !yksin && plan.some((x) => tarvitseeLeirit(x.mode));
  const [, paivita] = useState(0);
  const lukitse = () => void (jako.lukossa = true);
  const jaaUudelleen = (a = asetus) => {
    asetus = a;
    jako = { code: ctrl.code, lukossa: false, siemen: uusiSiemen(), asetettu: '' };
    paivita((x) => x + 1);
  };
  const samatTiimit = () => {
    if (!viimeksi) return;
    lukitse();
    void ctrl.setTeams(viimeksi);
  };
  // peli ehdottaa jakoa itse; tyhjä = kaikki ovat jo paikoillaan
  let siirrot: Record<string, string> = {};
  if (leireja && n > 1) {
    if (jako.code !== ctrl.code) {
      // iso näyttö on ladattu uudelleen kesken illan: huoneen tiimit ovat edellisen pelin tiimit
      const vanhat = players.filter(([, p]) => onVari(p.team)).map(([u, p]) => [u, p.team!] as const);
      jako = { code: ctrl.code, lukossa: vanhat.length > 0, siemen: uusiSiemen(), asetettu: '' };
      viimeksi = vanhat.length > 1 ? Object.fromEntries(vanhat) : null;
    }
    const erot = (tavoite: Record<string, string>) => Object.fromEntries(Object.entries(tavoite).filter(([u, x]) => ctrl.roster[u]?.team !== x));
    if (!jako.lukossa) {
      const vaki = players.map(([u, p]) => `${u}${p.lapsi ? '*' : ''}`).sort().join();
      siirrot = erot(jaaLeirit(ctrl.roster, jako.siemen, asetus));
      if (!Object.keys(siirrot).length) jako.asetettu = vaki;
      // jako oli jo voimassa samoille pelaajille: joku vaihtoi tiimiä puhelimestaan ja valinta jää voimaan
      else if (jako.asetettu === vaki) jako.lukossa = true;
    }
    if (jako.lukossa) siirrot = erot(sijoitaUudet(ctrl.roster));
  }
  const siirtoAvain = JSON.stringify(siirrot);
  useEffect(() => {
    if (siirtoAvain !== '{}') void ctrl.setTeams(JSON.parse(siirtoAvain) as Record<string, string>);
  }, [ctrl, siirtoAvain]);
  const leirit = pelaavat(ctrl.joukkueet, players.map(([, p]) => p));
  const vahintaan = plan.length ? ohjelmanPelaajat(plan, valinta.tapa) : MIN_TO_START;
  const samana = !!viimeksi && players.every(([u, p]) => !viimeksi![u] || viimeksi![u] === p.team) && players.some(([u]) => viimeksi![u]);
  const tiimit: TiimiAsetus = { ...asetus, ...(viimeksi ? { viimeksi: samana ? 'on' : 'tallessa' } : {}) };
  const jaossa = leireja && siirtoAvain !== '{}';
  // lapsi tuli mukaan: K-18-peli katoaa valikosta ja valinnasta
  const kielletty = lapsia && plan.some((x) => onK18(x.mode));
  useEffect(() => {
    if (kielletty) setValinta({ ...valinta, plan: plan.filter((x) => !onK18(x.mode)) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kielletty]);
  const voiko = n >= vahintaan && plan.length > 0 && !kielletty && !jaossa && (!leireja || leirit.length > 1);
  const nappi =
    !plan.length || kielletty ? t.host.valitsePeli
    : n < vahintaan ? t.host.needPlayers(vahintaan)
    : jaossa ? t.host.jaetaan
    : leireja && leirit.length < 2 ? t.host.needTeams
    : t.host.aloitaPeli(t.modes[plan[0].mode].name);
  const aloita = () => {
    if (leireja) {
      lukitse();
      viimeksi = Object.fromEntries(players.filter(([, p]) => onVari(p.team)).map(([u, p]) => [u, p.team!]));
    }
    void sisalto().then((pack) => ctrl.start(plan, pack, speed, { joulu, omaPaketti, aikuiset, paikatPois, kymppiValinta, yksin, teams: leirit, luokka: { tapa: valinta.tapa, kategoria: valinta.kategoria } }));
  };
  // tehtävät ladataan aulan aikana, joten peli alkaa odottamatta
  useEffect(() => void sisalto().catch(() => {}), []);
  const pelit = plan.map((x) => x.mode).join();
  useEffect(() => {
    void esilataaTaustat(pelit ? pelit.split(',') : []);
    if (pelit.includes('kartta')) void lataaKartat();
  }, [pelit]);
  // lopputuloksissa valittu peli alkaa heti, kun leirit on jaettu; jos se ei voi alkaa, se jää valituksi
  useEffect(() => {
    if (!ctrl.odottava || jaossa) return;
    ctrl.odottava = null;
    muistettu = { ...muistettu, valinta };
    if (voiko) aloita();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctrl, jaossa, voiko]);
  // pelaajat tiimeittäin: ensin värien järjestyksessä, sitten tiimittömät
  const ryhmat = !leireja ? [{ id: null, jasenet: players }].filter((r) => r.jasenet.length) : [
    ...VARIT.map((v) => ({ id: v.id as string | null, jasenet: players.filter(([, p]) => p.team === v.id) })).filter((r) => r.jasenet.length),
    { id: null, jasenet: players.filter(([, p]) => !onVari(p.team)) },
  ].filter((r) => r.jasenet.length);
  const vetaja = ctrl.vetaja ? ctrl.roster[ctrl.vetaja] : undefined;

  const tiimiAvain = JSON.stringify(tiimit);
  // vetäjä näkee aulan asetukset puhelimessaan ja muuttaa niitä komennoilla
  useEffect(() => {
    ctrl.julkaiseAula?.({ plan: JSON.stringify(plan), tapa: valinta.tapa, kategoria: valinta.kategoria, joulu, omaPaketti, aikuiset, paikatPois: JSON.stringify(paikatPois), kymppiValinta: JSON.stringify(kymppiValinta), tiimit: JSON.parse(tiimiAvain) as TiimiAsetus, valmis: voiko, nappi, aani, ...(nukkujat.length ? { nukkumassa: nukkujat.length } : {}), ...(ctrl.pelatut?.length ? { pelatut: JSON.stringify(ctrl.pelatut) } : {}) });
  }, [ctrl, nukkujat.length, valinta, plan, joulu, omaPaketti, aikuiset, paikatPois, kymppiValinta, tiimiAvain, voiko, nappi, puhe, aani]);
  // vetäjä painoi Aloita juuri, kun tiimejä vielä jaettiin: peli alkaa heti jaon jälkeen, eikä painallus katoa
  const [pyydetty, setPyydetty] = useState(0);
  useEffect(() => {
    if (!pyydetty || !voiko) return;
    setPyydetty(0);
    if (Date.now() - pyydetty < 5000) aloita();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pyydetty, voiko]);
  const tuoreet = useRef({ voiko, aloita, setOmaPaketti, setAikuiset, setPaikatPois, setKymppiValinta, jaaUudelleen, samatTiimit, nukkumaan });
  tuoreet.current = { voiko, aloita, setOmaPaketti, setAikuiset, setPaikatPois, setKymppiValinta, jaaUudelleen, samatTiimit, nukkumaan };
  useEffect(
    () =>
      ctrl.kuuntele?.((k) => {
        if (k.tyyppi === 'valinta') {
          const v = lueValinta(k.arvo);
          if (v) setValinta(v);
          setYo(null);
        } else if (k.tyyppi === 'joulu') setJoulu(k.arvo === '1');
        else if (k.tyyppi === 'omaPaketti') tuoreet.current.setOmaPaketti(k.arvo === '1');
        else if (k.tyyppi === 'aikuiset') tuoreet.current.setAikuiset(k.arvo === '1');
        else if (k.tyyppi === 'paikat') tuoreet.current.setPaikatPois(lueTunnukset(k.arvo));
        else if (k.tyyppi === 'kysymykset') tuoreet.current.setKymppiValinta(lueValintaKymppi(k.arvo));
        else if (k.tyyppi === 'leiri') jako.lukossa = true;
        else if (k.tyyppi === 'samat') tuoreet.current.samatTiimit();
        else if (k.tyyppi === 'tiimit') {
          const a = lueAsetus(k.arvo);
          if (a) tuoreet.current.jaaUudelleen(a);
        }
        else if (k.tyyppi === 'jaa') tuoreet.current.jaaUudelleen();
        else if (k.tyyppi === 'nukkumaan') tuoreet.current.nukkumaan();
        else if (k.tyyppi === 'herata') void ctrl.herata?.();
        else if (k.tyyppi === 'aloita') {
          ctrl.asetaEsittely(null);
          if (tuoreet.current.voiko) tuoreet.current.aloita();
          else setPyydetty(Date.now());
        }
      }),
    [ctrl],
  );

  useEffect(() => {
    if (joinPanel) return;
    void QRCode.toString(url, { type: 'svg', margin: 1, color: { dark: '#12222e', light: '#ffffff' } }).then(setQr);
  }, [url, joinPanel]);

  // nappi näkyy vasta, kun peli on valittu; jos se ei voi vielä alkaa, pieni ilmoitus kertoo miksi
  const aloitus = !plan.length ? undefined : { valmis: voiko, nappi: voiko ? (
    <div className="rounded-2xl bg-ink2 shadow-[0_-12px_30px_rgba(0,0,0,.35)]"><Button className="w-full text-2xl" onClick={aloita}>{nappi}</Button></div>
  ) : (
    <p className="w-fit rounded-full bg-black/35 px-3.5 py-1 font-bold text-white/90">{nappi}</p>
  ) };

  return (
    <>
    {ctrl.esittely && <Esittely key={ctrl.esittely} mode={ctrl.esittely} sulje={() => ctrl.asetaEsittely(null)} pelaa={() => { ctrl.asetaEsittely(null); aloita(); }} este={voiko ? undefined : nappi} kuuntele={(fn) => ctrl.kuuntele?.((k) => k.tyyppi === 'esittelyKohta' && fn(k.arvo === '-1' ? -1 : 1))} />}
    {yo && yo.length > 0 && <HyvaaYotaTv lapset={yo} sulje={() => setYo(null)} />}
    <main className="relative isolate grid min-h-full gap-6 p-6 lg:grid-cols-[minmax(0,32rem)_minmax(0,1fr)] lg:p-10">
      <div className="fixed inset-0 -z-10"><Maisema id="leiri" takana himmea={0.25} /></div>
      <section className="flex flex-col gap-6 self-start">
        <div className="flex items-center gap-4">
          <ElavaLogo className="h-20" />
          <h1 className="varjo font-display text-4xl font-extrabold">{t.appName}</h1>
        </div>
        {/* liittymisohje ja pelaajat samassa paneelissa */}
        <div className="flex flex-col lasi">
        {joinPanel ?? (
        <div className="flex flex-wrap items-center gap-6 border-b border-white/10 p-6">
          <div className="w-40 shrink-0 overflow-hidden rounded-2xl bg-white p-2" dangerouslySetInnerHTML={{ __html: qr }} role="img" aria-label={t.host.qr(url)} />
          <div className="min-w-0">
            <div className="text-lg text-white/70">
              {t.host.joinAt} <span className="font-bold break-all text-white">{url.replace(/^https?:\/\//, '').replace(/\?.*$/, '')}</span> {t.host.withCode}
            </div>
            <div className="font-display text-[4.5rem] leading-none font-extrabold tracking-[0.1em] text-accent" data-testid="room-code">
              {ctrl.code}
            </div>
          </div>
        </div>
        )}

        <div className="p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-black">{t.host.players(n)}</h2>
            {ctrl.ovi && <OviNappi kiinni={ctrl.ovi.kiinni} vaihda={(k) => void ctrl.asetaOvi?.(k)} />}
          </div>
          {ctrl.ovi && <Koputukset koputtajat={ctrl.ovi.koputtajat} paasta={(u) => void ctrl.paasta?.(u)} hylkaa={(u) => void ctrl.hylkaa?.(u)} className="mb-4 text-lg" />}
          {leireja && leirit.length > 1 && (
            <div className="mb-3">
              <TiimiValinta asetus={tiimit} tiimeja={leirit.length} pelaajia={n} lapsia={players.some(([, p]) => p.lapsi) && players.some(([, p]) => !p.lapsi)} onSamat={samatTiimit} onArvo={() => jaaUudelleen()} onAsetus={jaaUudelleen} />
              <p className="mt-2 text-white/75">{t.host.valitseTiimi}</p>
            </div>
          )}
          {n === 0 && <p className="text-xl text-white/80">{t.host.noPlayers}</p>}
          <div className="flex flex-col gap-3">
            {ryhmat.map((r) => {
              const l = r.id ? joukkue(r.id, ctrl.joukkueet) : null;
              return (
                <div key={r.id ?? '-'} className="rounded-2xl bg-white/6 p-3" style={l ? { boxShadow: `inset 6px 0 0 ${l.color}` } : undefined}>
                  {leireja && <div className="mb-2 flex flex-wrap items-center gap-2 pl-2">
                    {l ? (
                      <>
                        <Paita color={l.color} size={40} />
                        <span className="text-xl font-extrabold" style={{ color: l.color }}>{l.name}</span>
                        {isSuspicious(l.name) && <span title={t.host.flaggedName} className="text-accent2"><Icon.warn /></span>}
                      </>
                    ) : (
                      <span className="font-bold text-white/70">{t.host.ilmanLeiria}</span>
                    )}
                  </div>}
          <div className={tiivis ? 'grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-1.5' : 'flex flex-wrap gap-2'}>
            <AnimatePresence>
              {r.jasenet.map(([uid, p]) => (
                <motion.div
                  key={uid}
                  layout
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className={`group flex items-center bg-white/10 ${tiivis ? `min-w-0 gap-1 rounded-xl p-1 ${leireja ? 'pl-2.5' : ''} ${poistettava === uid ? 'col-span-full' : ''}` : 'gap-2 rounded-2xl py-1.5 pr-2 pl-2'} ${p.connected === false ? 'opacity-40' : ''}`}
                >
                  {!(tiivis && leireja) && <Avatar id={p.avatar} name={p.name} size="sm" />}
                  <span title={p.name} className={tiivis ? 'min-w-0 flex-1 truncate font-bold' : 'text-lg font-bold'}>{p.name}</span>
                  <button
                    type="button"
                    aria-pressed={!!p.lapsi}
                    aria-label={t.host.onLapsi(p.name)}
                    title={t.host.onLapsi(p.name)}
                    onClick={() => void ctrl.muokkaa(uid, { lapsi: !p.lapsi })}
                    className={`grid h-8 ${nappiLeveys} place-items-center rounded-lg ${p.lapsi ? 'bg-paperi text-muste' : 'text-white/60 hover:bg-white/15 hover:text-white'}`}
                  >
                    <Ikoni n="kid-slide" className="h-6 w-6" />
                  </button>
                  {leireja && <select
                    value={onVari(p.team) ? p.team : ''}
                    onChange={(e) => {
                      lukitse();
                      void ctrl.setTeam(uid, e.target.value);
                    }}
                    aria-label={`${t.host.team}: ${p.name}`}
                    className={`rounded-lg py-1 text-sm font-bold text-ink ${tiivis ? 'h-7 w-7 shrink-0 appearance-none overflow-hidden pl-8' : 'max-w-32 px-1.5'}`}
                    style={{ background: VARIT.find((x) => x.id === p.team)?.color ?? '#9fb3b6' }}
                  >
                    <option value="" disabled>{t.host.team}…</option>
                    {kaikkiLeirit(ctrl.joukkueet).map((x) => (
                      <option key={x.id} value={x.id}>{x.name}</option>
                    ))}
                  </select>}
                  {isSuspicious(p.name) && <span title={t.host.flaggedName} className="text-accent2"><Icon.warn /></span>}
                  {ctrl.asetaVetaja && (uid === ctrl.vetaja ? (
                    <span title={t.host.vetaja} role="img" aria-label={t.host.vetaja} className={`grid h-8 ${nappiLeveys} place-items-center rounded-lg bg-accent text-ink`}><Ikoni n="crown" className="h-6 w-6" /></span>
                  ) : (
                    <button type="button" onClick={() => void ctrl.asetaVetaja!(uid)} aria-label={t.host.teeVetajaksi(p.name)} title={t.host.teeVetajaksi(p.name)} className={`grid h-8 ${nappiLeveys} place-items-center rounded-lg text-white/60 hover:bg-white/15 hover:text-white`}>
                      <Ikoni n="crown" className="h-5 w-5" />
                    </button>
                  ))}
                  {poistettava === uid ? (
                    <Button variant="danger" autoFocus onBlur={() => setPoistettava(null)} onClick={() => { setPoistettava(null); void ctrl.kick(uid); }} className="!min-h-8 !px-2.5 !py-1 text-sm">{t.host.kickVarmista(p.name)}</Button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPoistettava(uid)}
                      className={`grid h-8 ${nappiLeveys} place-items-center rounded-lg text-white/70 hover:bg-white/15 hover:text-white`}
                      aria-label={`${t.host.kick} ${p.name}`}
                    >
                      <Icon.close />
                    </button>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
                </div>
              );
            })}
          </div>
          {ctrl.asetaVetaja && <p className="mt-2 text-white/75">{vetaja ? t.host.vetajaOn(vetaja.name) : t.host.vetajaEi}</p>}
          {jatkaPelia && n === 0 && <button type="button" onClick={jatkaPelia} className="mt-3 min-h-11 text-left font-bold underline underline-offset-4">{t.siirto.linkki}</button>}
          {ctrl.nukkumaan && lapsia && players.some(([, p]) => !p.lapsi) && (
            <div className="mt-4 flex flex-col items-start gap-2 border-t border-white/10 pt-4">
              <Varmistus onClick={nukkumaan} varmista={t.yo.varmista(lastenNimet)}><span className="flex items-center gap-2.5"><Ikoni n="night-sleep" className="h-7 w-7" />{t.yo.nappi}</span></Varmistus>
              <p className="leading-snug text-white/75">{t.yo.ohje}</p>
            </div>
          )}
          {nukkujat.length > 0 && (
            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/10 pt-3 text-lg">
              <span className="flex items-center gap-2.5 font-semibold"><Ikoni n="night-sleep" className="h-7 w-7 shrink-0" />{t.yo.nukkumassa(luettele(nukkujat.map((x) => x.nimi)))}</span>
              <button type="button" onClick={() => void ctrl.herata?.()} className="min-h-11 font-bold underline underline-offset-4">{t.yo.herata}</button>
            </p>
          )}
        </div>
        </div>
      </section>

      <section className="flex flex-col gap-4 self-start lasi p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h2 className="font-display text-3xl font-extrabold">{t.host.plan}</h2>
          {mukana.length > 0 && <p className="text-white/80">{t.host.mukana} <b className="text-white">{mukana.join(', ')}</b></p>}
          <div className="ml-auto flex flex-wrap gap-2">
            <PelatutPelit pelatut={ctrl.pelatut ?? []} />
            <AsetusNappi onClick={() => setAsetukset(true)} />
          </div>
        </div>
        <Pelivalikko valinta={valinta} aseta={setValinta} pelatut={ctrl.pelatut} pelaajia={n} leirit={leireja ? leirit : undefined} karkeen={nukkujat.length > 0 && !lapsia} lapsia={lapsia} esittely={(m) => ctrl.asetaEsittely(m)} paikat={{ pois: paikatPois, aseta: setPaikatPois }} kysymykset={{ valinta: kymppiValinta, aseta: setKymppiValinta }} aloitus={aloitus} />
        {asetukset && (
          <AsetusIkkuna sulje={() => setAsetukset(false)}>
            <LaitteenAsetukset />
            <AsetusOsa otsikko={t.asetukset.tehtavat}>
              {t.host.omaPaketti && <AsetusRivi tila={omaPaketti} muuta={setOmaPaketti} teksti={t.host.omaPaketti} ohje={t.host.omaPakettiInfo} testid="omaPaketti" />}
              <AsetusRivi tila={aikuiset && !lapsia} lukossa={lapsia} muuta={setAikuiset} teksti={t.host.aikuiset} ohje={lapsia ? t.host.aikuisetLapsia : t.host.aikuisetInfo} testid="aikuiset" />
              <AsetusRivi tila={joulu} muuta={setJoulu} teksti={t.host.christmas} ohje={t.host.christmasInfo} />
            </AsetusOsa>
            {nahdyt > 0 && (
              <AsetusOsa otsikko={t.asetukset.muisti}>
                <p className="text-white/85">{t.host.seen(nahdyt)}</p>
                <button type="button" className="min-h-11 self-start rounded-xl bg-white/12 px-4 font-bold hover:bg-white/20" onClick={() => { unohdaNahdyt(); setNahdyt(0); }}>{t.host.forgetSeen}</button>
              </AsetusOsa>
            )}
            {ctrl.lopetaIlta && (
              <AsetusOsa otsikko={t.tietosuoja.linkki}>
                <p className="leading-snug text-white/85">{t.host.lopetaIltaOhje} <a href="/tietosuoja" target="_blank" className="inline-block py-1 font-bold underline underline-offset-4">{t.tietosuoja.lisaa}</a></p>
                <Varmistus className="self-start" onClick={() => void ctrl.lopetaIlta!()} varmista={t.host.lopetaIltaVarmista}>{t.host.lopetaIlta}</Varmistus>
              </AsetusOsa>
            )}
            {extraSettings}
            {showSpeed && (
              <label className="flex items-center gap-2 text-sm text-white/60">
                {t.host.speed}
                <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="rounded bg-ink2 px-2 py-1" data-testid="speed">
                  {[1, 0.5, 0.25, 0.1].map((s) => (
                    <option key={s} value={s}>
                      ×{1 / s}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </AsetusIkkuna>
        )}
      </section>
    </main>
    </>
  );
}
