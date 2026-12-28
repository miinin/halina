import type { LeiriModeId } from '@halina/engine';
import { Ikoni } from './osat.tsx';
import { TEEMAT } from './maisema.tsx';
import { korttitausta } from './taustat.ts';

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
  pommi: 36, kolme: 98, porukka: 50,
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
      <img src={LOGOT[m]} alt="" loading="lazy" fetchPriority="low" draggable={false} className="h-full min-h-0 w-full min-w-0 object-contain" />
    </span>
  ) : <Tunnus n={TEEMAT[m].merkki} savy={SAVY[m]} />;

/** Kortin pohja pelin omalla sävyllä: ylhäältä vaalea, alhaalta tumma. Keskikohta on sen verran tumma, että tarran valkoinen reuna erottuu. */
export const pohja = (savy: number, k = 1) => `linear-gradient(to bottom, oklch(0.64 ${0.078 * k} ${savy}), oklch(0.44 ${0.07 * k} ${savy}) 48%, oklch(0.24 ${0.045 * k} ${savy}))`;
/** Valikon luokan tarrakuva (scripts/luokkakuvat.py). Kahdella luokalla se on jonkin kokoelman logo. Selaindemossa kuvaa ei ole. */
export const luokkakuva = (luokka: string): string | undefined => LOGOT[({ yhteistyo: 'kokoelma-yhdessa', kokoelma: 'kokoelma-aarre' } as Record<string, string>)[luokka] ?? `luokka-${luokka}`] || undefined;
/** Pelin logo kortin laidassa. Täyttää kehyksensä. */
export const PeliLogo = ({ m }: { m: LeiriModeId }) => <span className="block h-full w-full" style={{ background: pohja(SAVY[m]) }}><PeliKuva m={m} /></span>;

/** Koosteen paikat prosentteina: [vasen, ylä, koko, kallistus] */
const KOOSTE: Record<number, [number, number, number, number][]> = {
  1: [[8, 8, 84, 0]],
  2: [[2, 6, 58, -5], [40, 38, 58, 5]],
  3: [[23, 0, 54, 0], [0, 45, 54, -6], [46, 45, 54, 6]],
  4: [[0, 0, 53, -6], [47, 0, 53, 6], [0, 47, 53, 6], [47, 47, 53, -6]],
  5: [[0, 0, 46, -6], [54, 0, 46, 6], [0, 54, 46, 6], [54, 54, 46, -6], [25, 25, 50, 0]],
};
/** Kokoelman kuva: oma logo (logot/kokoelma-<tunnus>.webp) tai kooste kokoelman pelien logoista. Täyttää kehyksensä. */
export const KokoelmaKuva = ({ id, pelit }: { id?: string; pelit: readonly LeiriModeId[] }) => {
  const oma = id && LOGOT[`kokoelma-${id}`];
  const m = [...new Set(pelit)].slice(0, 5);
  return (
    <span aria-hidden className="grid h-full w-full place-items-center p-[6%]" style={{ background: pohja(SAVY[m[0]] ?? 225, 0.75) }}>
      {oma ? <img src={oma} alt="" loading="lazy" fetchPriority="low" draggable={false} className="h-full min-h-0 w-full min-w-0 object-contain" /> : (
        <span className="relative block aspect-square w-full max-w-36">
          {m.map((x, i) => {
            const [left, top, koko, kulma] = KOOSTE[m.length][i];
            return <span key={x} className="absolute" style={{ left: `${left}%`, top: `${top}%`, width: `${koko}%`, height: `${koko}%`, rotate: `${kulma}deg` }}><PeliTunnus m={x} className="h-full w-full" /></span>;
          })}
        </span>
      )}
    </span>
  );
};

/** Pelikortin tekstiosan tausta: pelin oma kohtaus tummennettuna. Ei liiku. Vanhempi tarvitsee luokat `relative isolate overflow-hidden`. */
export const PeliTausta = ({ m, himmea = false }: { /** 'mansikkaniemi' = neutraali tausta (kokoelmat) */ m: LeiriModeId | 'mansikkaniemi'; himmea?: boolean }) => {
  const src = korttitausta(m);
  return src ? (
    <span aria-hidden className={`absolute inset-0 -z-10 ${himmea ? 'opacity-35 grayscale' : ''}`}>
      <img src={src} alt="" loading="lazy" fetchPriority="low" draggable={false} className="h-full w-full object-cover" />
      <span className="absolute inset-0 bg-linear-to-r from-[#0c161e]/82 to-[#0c161e]/52" />
    </span>
  ) : null;
};

/** Pelin tunnus pelin alussa ja esittelyssä: tarra sellaisenaan tai siluetti teeman värisessä ympyrässä. */
export const PeliTunnus = ({ m, className = '' }: { m: LeiriModeId; className?: string }) =>
  LOGOT[m] ? <img src={LOGOT[m]} alt="" draggable={false} className={`object-contain ${className}`} /> : (
    <span className={`grid place-items-center rounded-full ${className}`} style={{ background: TEEMAT[m].valo, color: TEEMAT[m].tumma }}><Ikoni n={TEEMAT[m].merkki} className="h-[66%] w-[66%]" /></span>
  );
