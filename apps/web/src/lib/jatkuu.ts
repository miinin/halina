import { useSyncExternalStore } from 'react';
import { nukkuvat, stepKey, type GameState, type Uid } from '@halina/engine';
import { t } from '../i18n/fi.ts';
import { julkinenVaihe, type StateRow } from './shared.ts';
import { puhuuko } from './speech.ts';

/**
 * Peli jatkuu itsestään: tulokset ja ohjeet, joista pääsee eteenpäin vain Jatka-napilla, vaihtuvat hetken päästä,
 * jos vetäjä ei paina nappia. Vaiheet, joissa vastataan, odottavat kaikkia pitkään. Jos joku puhelin unohtuu, televisio ja
 * puhelimet näyttävät lähtölaskennan ja peli jatkuu ilman puuttuvaa vastausta (odotus).
 */
const KEY = 'halina.automaatti';
let paalla = (() => {
  try {
    return localStorage.getItem(KEY) !== '0';
  } catch {
    return true;
  }
})();
const kuuntelijat = new Set<() => void>();
export const kuunteleAutomaatti = (fn: () => void) => {
  kuuntelijat.add(fn);
  return () => void kuuntelijat.delete(fn);
};
export const automaattiOn = () => paalla;
export function setAutomaatti(on: boolean) {
  if (paalla === on) return;
  paalla = on;
  try {
    localStorage.setItem(KEY, on ? '1' : '0');
  } catch {
    /* ei tallennusta */
  }
  kuuntelijat.forEach((f) => f());
}
export const useAutomaatti = () => useSyncExternalStore(kuunteleAutomaatti, automaattiOn);

/** Sekunteja vaihetta kohti. Muut paljastukset kestävät OLETUS sekuntia. */
const OLETUS = 10.5;
const KESTOT: Record<string, number> = {
  'l-ovi': 6, 'l-askel-reveal': 6, 'l-juoksu-reveal': 8, 'l-koe-reveal': 9, 'l-pako-loppu': 14,
  'l-huijari-act': 10.5, 'l-puhelin-avaus': 7, 'l-porukka-reveal': 9, 'l-suurennus-reveal': 9, 'l-aalto-reveal': 9,
  'l-sutkaus-reveal': 13, 'l-vakooja-reveal': 17, 'l-peite-reveal': 14, 'l-pari-reveal': 14, 'l-saanto-reveal': 14, 'l-pommi-reveal': 12,
  // turvallinen herkku ei hidasta peliä, sammakkoa ehtii nauraa
  'l-sammakko-nam': 4.2, 'l-sammakko-hups': 8, 'l-sammakko-loppu': 10,
  'l-tikki-matka': 10, 'l-tikki-vaihto': 7, 'l-tikki-tulos': 9, 'l-tikki-loppu': 11,
  'l-vaisto-virhe': 7, 'l-vaisto-loppu': 11, 'l-hukka-reveal': 17,
  'l-pokka-tulos': 8, 'l-kaappi-auki': 11, 'l-karkuri-tulos': 10, 'l-hiiri-tulos': 6, 'l-apinoi-tulos': 7,
  'l-kymppi-tulos': 12, 'l-sahke-tulos': 12, 'l-sahke-loppu': 16, 'l-lonkero-tulos': 11,
  'l-veri-alku': 8, 'l-veri-vastaus': 8, 'l-veri-tulos': 10, 'l-veri-ovi': 8, 'l-veri-pako-tulos': 7, 'l-veri-loppu': 14,
  'l-susi-aamu': 12, 'l-susi-tuomio': 10.5, 'l-susi-loppu': 17, scoreboard: 11,
};
/** hitaan lukijan vauhti: merkkejä sekunnissa */
const LUKUVAUHTI = 15;
const LUETTAVAA_ENINTAAN = 12;
/** pitkät tekstit (esim. vastauksen selitys) tuovat lisää aikaa, lyhyet nimet ja vaihtoehdot eivät */
const PITKA_TEKSTI = 40;

const pitkat = (x: unknown): number =>
  typeof x === 'string' ? (x.length >= PITKA_TEKSTI && x.includes(' ') ? x.length : 0) : x && typeof x === 'object' ? Object.values(x).reduce((n: number, y) => n + pitkat(y), 0) : 0;

/** Kuinka pitkään vaihe näkyy, ennen kuin peli jatkuu itsestään. 0 = ei jatku: vastataan, kello käy tai peli on ohi. */
export function jatkoaika(g: Pick<GameState, 'phase' | 'stage'>): number {
  const p = g.phase;
  if (!p || p.input || p.durationMs > 0 || g.stage === 'podium' || g.stage === 'lobby') return 0;
  const view = p.view as Record<string, unknown>;
  // sisältövaroitus: vetäjä päättää, jatketaanko
  if (view.kind === 'l-veri-varoitus') return 0;
  if (view.kind === 'intro') {
    const ohje = t.ohjeet[view.mode as keyof typeof t.ohjeet]?.map((x) => x[1]).join(' ') ?? '';
    return Math.round((7 + ohje.length / LUKUVAUHTI) * 1000);
  }
  return Math.round(((KESTOT[String(view.kind)] ?? OLETUS) + Math.min(LUETTAVAA_ENINTAAN, pitkat({ ...view, say: '', lauta: null }) / LUKUVAUHTI)) * 1000);
}

/** Vaiheen alussa Jatka lepää hetken. Jos peli vaihtoi vaiheen itse, vetäjä on ehkä juuri painamassa: suoja on pidempi. */
export const SUOJA_MS = { itse: 600, peli: 1600 };
export const suoja = (s: Pick<StateRow, 'itsestaan'>) => (s.itsestaan ? SUOJA_MS.peli : SUOJA_MS.itse);
export const suojattu = (s: Pick<StateRow, 'itsestaan' | 'startedAt'>, now: number) => now - s.startedAt < suoja(s);

/** Uuden vaiheen julkinen tila: sama oikealla hostilla ja Kokeile-tilassa. */
export function vaiheenTila(g: GameState, now: number, itsestaan: boolean): StateRow {
  const phase = g.phase!;
  const jatkoMs = jatkoaika(g);
  return {
    stepKey: stepKey(g),
    stage: g.stage,
    round: g.roundIndex,
    mode: g.plan[g.roundIndex]?.mode ?? null,
    phase: phase.name,
    input: phase.input,
    startedAt: now,
    deadline: phase.durationMs > 0 ? now + phase.durationMs : 0,
    durationMs: phase.durationMs,
    paused: false,
    remainingMs: 0,
    data: julkinenVaihe(g),
    jatkoMs,
    jatkuu: jatkoMs ? now + jatkoMs : 0,
    itsestaan,
  };
}

/** Tauolle: kello ja automaattinen jatko pysähtyvät. */
export function tauolle(s: StateRow, now: number, vahintaan = 0): Pick<StateRow, 'paused' | 'remainingMs'> {
  const loppu = s.durationMs > 0 ? s.deadline : s.jatkuu || 0;
  return { paused: true, remainingMs: loppu ? Math.max(loppu - now, vahintaan, 0) : 0 };
}
export function tauolta(s: StateRow, now: number): Pick<StateRow, 'paused' | 'remainingMs' | 'deadline' | 'startedAt' | 'jatkuu'> {
  const deadline = s.durationMs > 0 ? now + Math.max(s.remainingMs, 1500) : 0;
  return {
    paused: false,
    remainingMs: 0,
    deadline,
    // startedAt siirtyy tauon verran, jotta nopeuspisteet pysyvät reiluina
    startedAt: s.durationMs > 0 ? deadline - s.durationMs : s.startedAt,
    jatkuu: s.jatkoMs ? now + Math.max(s.remainingMs, 4000) : 0,
  };
}

let puheLoppui = 0;
const kuuntelePuhetta = () => {
  if (puhuuko()) puheLoppui = Date.now();
  return Date.now() - puheLoppui;
};

/** Lähtölaskenta ennen kuin peli jatkuu ilman puuttuvia vastauksia. */
export const LASKENTA_MS = 30_000;
/** Näin monen peräkkäisen tyhjän vaiheen jälkeen peli menee tauolle: huoneessa ei ole ketään. */
export const TYHJIA_ENINTAAN = 3;
/** Sekunteja hiljaisuutta ennen lähtölaskentaa. Nopeus ei ratkaise missään pelissä, joten odotus on aina reilu. */
const ODOTUS = { tavallinen: 75, kirjoitus: 150, keskustelu: 300, nukkuu: 20 };
const ODOTUKSET: Record<string, number> = { 'l-sammakko-taio': 40, 'l-sammakko-vuoro': 40, 'l-hiiri-arvaus': 40, 'l-apinoi-valinta': 45, 'l-tikki-tulos': 30, 'l-tikki-jatko': 45 };
/** Pohdittavat ja keskusteltavat vaiheet: puhelin voi olla pitkään koskematta, vaikka kaikki pelaavat. */
const KESKUSTELUT = /^l-(vakooja-(ask|vote|guess)|susi-paiva|hukka-(hukat|aanestys)|peite-(vihje|arvaa)|pari-(vihje|arvaa)|saanto-(ask|arvaus|guess)|sahke-(vihje|arvaus)|kaappi-(arvaus|koodi)|mittari-guess|huijari-vote|pommi-purku|tikki-(peli|valinta|valmis)|porukka-kysely|vaisto-peli|veri-aanestys)$/;
export function odotusaika(g: Pick<GameState, 'phase'>): number {
  const kind = String(g.phase?.view.kind);
  return 1000 * (ODOTUKSET[kind] ?? (KESKUSTELUT.test(kind) ? ODOTUS.keskustelu : g.phase?.input === 'text' || g.phase?.input === 'draw' ? ODOTUS.kirjoitus : ODOTUS.tavallinen));
}

/**
 * Vastauksia odottava vaihe: milloin lähtölaskenta alkaa ja milloin uusi vastaus peruu sen. viimeksi = hetki, jolloin
 * joku viimeksi vastasi. Palauttaa tilan muutoksen tai null, jos mikään ei muutu.
 */
export function odotus(g: GameState, s: StateRow, viimeksi: number, now: number): Partial<StateRow> | null {
  const puheesta = kuuntelePuhetta();
  if (!s.input || s.paused || s.durationMs > 0) return null;
  const pois = s.jatkuu ? { jatkoMs: 0, jatkuu: 0 } : null;
  if (!paalla) return pois;
  // vuorossa on vain sammuneita puhelimia: kukaan ei ole miettimässä
  const raja = nukkuvat(g).length ? Math.min(odotusaika(g), ODOTUS.nukkuu * 1000) : odotusaika(g);
  const hiljaa = Math.min(now - Math.max(s.startedAt, viimeksi), puheesta);
  if (hiljaa < raja) return pois;
  return s.jatkuu ? null : { jatkoMs: LASKENTA_MS, jatkuu: now + LASKENTA_MS, hoputus: now };
}

/** Onko aika siirtyä eteenpäin. Kertojaa ei keskeytetä ja puheen jälkeen on hetki hengähtää. */
export function jatketaanko(s: StateRow, now: number): boolean {
  const hiljaa = kuuntelePuhetta();
  return paalla && !!s.jatkuu && !s.paused && now >= s.jatkuu && hiljaa > 1500;
}
