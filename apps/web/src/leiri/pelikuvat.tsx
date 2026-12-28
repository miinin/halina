import type { CSSProperties } from 'react';
import type { LeiriModeId } from '@halina/engine';
import { Ikoni } from './osat.tsx';
import { TEEMAT } from './maisema.tsx';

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
  pommi: 28, kolme: 98,
};

/** Siluetti murretulla pohjalla; täyttää kehyksensä. */
export const Tunnus = ({ n, savy, vahva = true }: { n: string; savy: number; vahva?: boolean }) => (
  <span aria-hidden className="grid h-full w-full place-items-center [container-type:size]" style={{ background: `linear-gradient(150deg, oklch(0.47 ${vahva ? 0.062 : 0.02} ${savy}), oklch(0.34 ${vahva ? 0.05 : 0.018} ${savy}))`, color: `oklch(0.93 0.032 ${savy})` }}>
    <Ikoni n={n} className="h-[62cqmin] w-[62cqmin]" />
  </span>
);

export const PeliKuva = ({ m }: { m: LeiriModeId }) =>
  LOGOT[m] ? (
    <span aria-hidden className="grid h-full w-full place-items-center p-[7%]" style={{ background: `linear-gradient(150deg, oklch(0.47 0.062 ${SAVY[m]}), oklch(0.34 0.05 ${SAVY[m]}))` }}>
      <img src={LOGOT[m]} alt="" draggable={false} className="h-full min-h-0 w-full min-w-0 object-contain" />
    </span>
  ) : <Tunnus n={TEEMAT[m].merkki} savy={SAVY[m]} />;

/** Pelin merkki ilman pohjaa (pelin alku televisiossa ja puhelimessa): oma logo tai siluetti. */
export const PeliMerkki = ({ m, className = '', style }: { m: LeiriModeId; className?: string; style?: CSSProperties }) =>
  LOGOT[m] ? <img src={LOGOT[m]} alt="" draggable={false} className={`object-contain ${className}`} /> : <Ikoni n={TEEMAT[m].merkki} className={className} style={style} />;
