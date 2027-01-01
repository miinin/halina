import { LEIRIPELIT, pelinTyyppi, PLAN_TEMPLATES, type Kategoria, type LeiriModeId } from '@halina/engine';
import { Ikoni } from './osat.tsx';
import { TEEMAT } from './maisema.tsx';
import { taustakuva } from './taustat.ts';

/**
 * Pelin tunnus: yksi siluetti murretulla pohjavärillä. Kaikissa on sama vaaleus ja kylläisyys ja vain sävy vaihtuu, joten
 * valikko pysyy rauhallisena mutta pelit erottuvat toisistaan.
 *
 * Jos kansiossa logot/ on pelin tunnuksen niminen kuva (esim. logot/vakooja.webp), sitä käytetään siluetin tilalla.
 */
const LOGOT = Object.fromEntries(Object.entries(import.meta.glob<string>('./logot/*.{webp,png,svg,jpg}', { eager: true, query: '?url', import: 'default' })).map(([k, url]) => [k.replace(/^.*\/|\.\w+$/g, ''), url]));

/** Ei violettia (sävyt 260–345): käyttäjä ei pidä siitä. */
const SAVY: Record<LeiriModeId, number> = {
  mittari: 38, eniten: 82, sutkaus: 24, huijari: 195, /* koodipelit ovat samaa perhettä: sama pohja */ peitesanat: 82, koodikuvat: 82, koodipari: 82, lahin: 135, kummitus: 225, harakka: 170, tasovisa: 62,
  suurennus: 145, kartta: 112, vakooja: 72, ihmissusi: 242, potypuhe: 30, puhelin: 200, aalto: 232, saanto: 160, samavihje: 122,
  pommi: 36, kolme: 98, porukka: 50, verivisa: 22, sammakko: 130, hukkasana: 205, vaisto: 48,
};

/** Siluetti murretulla pohjalla; täyttää kehyksensä. */
export const Tunnus = ({ n, savy, vahva = true }: { n: string; savy: number; vahva?: boolean }) => (
  <span aria-hidden className="grid h-full w-full place-items-center [container-type:size]" style={{ background: `linear-gradient(150deg, oklch(0.47 ${vahva ? 0.062 : 0.02} ${savy}), oklch(0.34 ${vahva ? 0.05 : 0.018} ${savy}))`, color: `oklch(0.93 0.032 ${savy})` }}>
    <Ikoni n={n} className="h-[62cqmin] w-[62cqmin]" />
  </span>
);

export const PeliKuva = ({ m, vali = 'p-[6%]' }: { m: LeiriModeId; vali?: string }) =>
  LOGOT[m] ? (
    // tarra sellaisenaan: valkoinen reuna erottaa sen taustasta, joten omaa pohjaa ei tarvita
    <span aria-hidden className={`grid h-full w-full place-items-center ${vali}`}>
      <img src={LOGOT[m]} alt="" loading="lazy" fetchPriority="low" draggable={false} className="h-full min-h-0 w-full min-w-0 object-contain" />
    </span>
  ) : <Tunnus n={TEEMAT[m].merkki} savy={SAVY[m]} />;

/**
 * Valikon korttien värit kertovat pelin tyypin: järvi = tiimit vastakkain, metsä = yhteistyö, puolukka = yksilöpelit ja
 * auringonlasku = pienimmille sopivat. Ei violettia.
 */
const TYYPIN_SAVY: Record<Kategoria, number> = { tiimi: 232, yhteistyo: 152, yksin: 22, lapset: 65 };
/** Itse tehty kokoelma: lampi */
const OMA = 196;
/** Kuoppajaisvisan (K-18) kortti on tumma: se erottuu perheen peleistä jo värillään. */
const VERI = 21;
/** Kokoelmat, joiden tyyppiä pelitapa ei kerro */
const KOKOELMAN_TYYPPI: Record<string, Kategoria> = { yhdessa: 'yhteistyo', pikkuvaki: 'lapset' };
/** Pelin tai kokoelman väri sen tunnuksen mukaan. */
export const savy = (tunnus: string): number => {
  if (tunnus === 'verivisa') return VERI;
  if ((LEIRIPELIT as string[]).includes(tunnus)) return TYYPIN_SAVY[pelinTyyppi(tunnus as LeiriModeId)];
  const kokoelma = PLAN_TEMPLATES.find((x) => x.id === tunnus);
  return kokoelma ? TYYPIN_SAVY[KOKOELMAN_TYYPPI[tunnus] ?? kokoelma.tapa] : OMA;
};
/** Tyypin väri selitteessä ja luokkien napeissa: sama sävy kuin korteissa, mutta kirkkaampi, koska pinta on pieni. */
export const tyypinVari = (k: Kategoria) => (k === 'lapset' ? 'oklch(0.74 0.135 58)' : `oklch(0.72 0.11 ${TYYPIN_SAVY[k]})`);
/** Tarran takana pehmeä liukuväri, ylhäältä vaalea. */
export const kuvapohja = (h: number) => (h === VERI ? 'radial-gradient(circle at 50% 45%, #7d1a12, #2a0b08 62%, #120706)' : h === 65 ? 'linear-gradient(180deg, oklch(0.7 0.098 58), oklch(0.5 0.105 46))' : `linear-gradient(180deg, oklch(0.68 0.07 ${h}), oklch(0.47 0.072 ${h}))`);
/** Kortin tekstiosa samaa sävyä syvänä ja hillittynä. Oranssi on muita vahvempi, koska hillittynä se näyttäisi ruskealta. */
export const runko = (h: number) => (h === VERI ? '#1c0f0c' : h === 65 ? 'oklch(0.37 0.078 42)' : `oklch(0.32 0.043 ${h})`);
/** Valikon luokan tarrakuva (scripts/luokkakuvat.py). Kahdella luokalla se on jonkin kokoelman logo. Selaindemossa kuvaa ei ole. */
export const luokkakuva = (luokka: string): string | undefined => LOGOT[({ yhteistyo: 'kokoelma-yhdessa', kokoelma: 'kokoelma-aarre' } as Record<string, string>)[luokka] ?? `luokka-${luokka}`] || undefined;
/** Pelin logo kortin laidassa. Täyttää kehyksensä. */
export const PeliLogo = ({ m }: { m: LeiriModeId }) => <span className="block h-full w-full" style={{ background: kuvapohja(savy(m)) }}><PeliKuva m={m} vali="p-2" /></span>;

/** Koosteen paikat prosentteina: [vasen, ylä, koko, kallistus] */
const KOOSTE: Record<number, [number, number, number, number][]> = {
  1: [[8, 8, 84, 0]],
  2: [[2, 6, 58, -5], [40, 38, 58, 5]],
  3: [[23, 0, 54, 0], [0, 45, 54, -6], [46, 45, 54, 6]],
  4: [[0, 0, 53, -6], [47, 0, 53, 6], [0, 47, 53, 6], [47, 47, 53, -6]],
  5: [[0, 0, 46, -6], [54, 0, 46, 6], [0, 54, 46, 6], [54, 54, 46, -6], [25, 25, 50, 0]],
};
/** Kokoelman kuva: oma logo (logot/kokoelma-<tunnus>.webp) tai kooste kokoelman pelien logoista. Täyttää kehyksensä. */
export const KokoelmaKuva = ({ id, pelit, pohjaton = false }: { id?: string; pelit: readonly LeiriModeId[]; pohjaton?: boolean }) => {
  const oma = id && LOGOT[`kokoelma-${id}`];
  const m = [...new Set(pelit)].slice(0, 5);
  return (
    <span aria-hidden className={`grid h-full w-full place-items-center ${pohjaton ? 'p-[6%]' : 'p-2'}`} style={pohjaton ? undefined : { background: kuvapohja(savy(id ?? 'oma')) }}>
      {oma ? <img src={oma} alt="" loading="lazy" fetchPriority="low" draggable={false} className="h-full min-h-0 w-full min-w-0 object-contain" /> : (
        <span className="relative block aspect-square h-full max-w-full">
          {m.map((x, i) => {
            const [left, top, koko, kulma] = KOOSTE[m.length][i];
            return <span key={x} className="absolute" style={{ left: `${left}%`, top: `${top}%`, width: `${koko}%`, height: `${koko}%`, rotate: `${kulma}deg` }}><PeliTunnus m={x} className="h-full w-full" /></span>;
          })}
        </span>
      )}
    </span>
  );
};

const MOKKI = Object.values(import.meta.glob<string>('./kummitusmokki/tausta.webp', { eager: true, query: '?url', import: 'default' }))[0];
/** Pelin oman sivun kansikuva (16:9). Jos pelillä ei ole omaa kohtausta, näkyy Mansikkaniemen maisema. */
export const kansikuva = (m?: LeiriModeId): string | undefined => (m === 'kummitus' ? MOKKI : m && taustakuva(m)) || taustakuva('mansikkaniemi');

/** Pelin tunnus pelin alussa ja esittelyssä: tarra sellaisenaan tai siluetti teeman värisessä ympyrässä. */
export const PeliTunnus = ({ m, className = '' }: { m: LeiriModeId; className?: string }) =>
  LOGOT[m] ? <img src={LOGOT[m]} alt="" draggable={false} className={`object-contain ${className}`} /> : (
    <span className={`grid place-items-center rounded-full ${className}`} style={{ background: TEEMAT[m].valo, color: TEEMAT[m].tumma }}><Ikoni n={TEEMAT[m].merkki} className="h-[66%] w-[66%]" /></span>
  );
