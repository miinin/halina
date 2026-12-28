import type { LeiriModeId } from '@halina/engine';
import { Ikoni } from './osat.tsx';
import { TEEMAT } from './maisema.tsx';
import { korttitausta } from './taustat.ts';

/**
 * Pelin tunnus: yksi siluetti murretulla pohjavärillä. Kaikissa on sama vaaleus ja kylläisyys, ja vain sävy vaihtuu, joten
 * valikko pysyy rauhallisena mutta pelit erottuvat toisistaan.
 *
 * Jos kansiossa logot/ on pelin tunnuksen niminen kuva (esim. logot/vakooja.webp), sitä käytetään siluetin tilalla.
 */
const LOGOT = Object.fromEntries(Object.entries(import.meta.glob<string>('./logot/*.{webp,png,svg,jpg}', { eager: true, query: '?url', import: 'default' })).map(([k, url]) => [k.replace(/^.*\/|\.\w+$/g, ''), url]));

const SAVY: Record<LeiriModeId, number> = {
  mittari: 38, eniten: 82, sutkaus: 18, huijari: 300, peitesanat: 252, lahin: 4, kummitus: 282, harakka: 222, tasovisa: 172,
  suurennus: 145, kartta: 112, vakooja: 62, ihmissusi: 262, potypuhe: 350, puhelin: 200, aalto: 235, saanto: 325, samavihje: 158,
  pommi: 28, kolme: 98, porukka: 48,
};

/** Siluetti murretulla pohjalla; täyttää kehyksensä. */
export const Tunnus = ({ n, savy, vahva = true }: { n: string; savy: number; vahva?: boolean }) => (
  <span aria-hidden className="grid h-full w-full place-items-center [container-type:size]" style={{ background: `linear-gradient(150deg, oklch(0.47 ${vahva ? 0.062 : 0.02} ${savy}), oklch(0.34 ${vahva ? 0.05 : 0.018} ${savy}))`, color: `oklch(0.93 0.032 ${savy})` }}>
    <Ikoni n={n} className="h-[62cqmin] w-[62cqmin]" />
  </span>
);

export const PeliKuva = ({ m }: { m: LeiriModeId }) =>
  LOGOT[m] ? (
    // tarra sellaisenaan: valkoinen reuna erottaa sen taustasta, joten omaa pohjaa ei tarvita
    <span aria-hidden className="grid h-full w-full place-items-center p-[6%]">
      <img src={LOGOT[m]} alt="" draggable={false} className="h-full min-h-0 w-full min-w-0 object-contain" />
    </span>
  ) : <Tunnus n={TEEMAT[m].merkki} savy={SAVY[m]} />;

/** Pelin logo kortin laidassa: yksivärinen pohja pelin omalla sävyllä, jotta tarra erottuu selvästi. Täyttää kehyksensä. */
export const PeliLogo = ({ m }: { m: LeiriModeId }) => <span className="block h-full w-full" style={{ background: `oklch(0.43 0.065 ${SAVY[m]})` }}><PeliKuva m={m} /></span>;

/** Pelikortin tekstiosan tausta: pelin oma kohtaus tummennettuna. Ei liiku. Vanhempi tarvitsee luokat `relative isolate overflow-hidden`. */
export const PeliTausta = ({ m, himmea = false }: { m: LeiriModeId; himmea?: boolean }) => {
  const src = korttitausta(m);
  return src ? (
    <span aria-hidden className={`absolute inset-0 -z-10 ${himmea ? 'opacity-35 grayscale' : ''}`}>
      <img src={src} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover" />
      <span className="absolute inset-0 bg-linear-to-r from-[#0c161e]/82 to-[#0c161e]/52" />
    </span>
  ) : null;
};

/** Pelin tunnus pelin alussa ja esittelyssä: tarra sellaisenaan tai siluetti teeman värisessä ympyrässä. */
export const PeliTunnus = ({ m, className = '' }: { m: LeiriModeId; className?: string }) =>
  LOGOT[m] ? <img src={LOGOT[m]} alt="" draggable={false} className={`object-contain ${className}`} /> : (
    <span className={`grid place-items-center rounded-full ${className}`} style={{ background: TEEMAT[m].valo, color: TEEMAT[m].tumma }}><Ikoni n={TEEMAT[m].merkki} className="h-[66%] w-[66%]" /></span>
  );
