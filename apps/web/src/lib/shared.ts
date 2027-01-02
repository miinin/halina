import type { Audience, GameState, InputKind, Kategoria, Muisto, PhaseView, Player, Stage, Tapa, Team } from '@halina/engine';

/** Firebase-vapaat tyypit ja apurit (käytössä myös demossa). */
/** Pelaajan tunnusväri (vanhat id:t säilyvät, jotta tallennetut valinnat toimivat). */
export const AVATARS: Record<string, string> = {
  fox: '#d9623b', cat: '#c9a227', dog: '#8c6d4f', bear: '#6b8f3a', panda: '#4f9d8f', frog: '#3f8fc9', owl: '#4a6fc0', penguin: '#3c9a6e',
  octopus: '#c2527a', unicorn: '#d48aa5', tiger: '#e08e2b', monkey: '#7a8a99', hedgehog: '#5c7c5a', koala: '#4c6fa0', chick: '#b8b04a', whale: '#2f8f9d',
  mopo: '#b5483a', makkara: '#a9774a', saapas: '#2c6b73', orava: '#8ba84a',
};
export const AVATAR_IDS = Object.keys(AVATARS);
/** Väri, jota kenelläkään ei ole. Oma entinen väri säilyy, jos se on vapaa. */
export function vapaaVari(varatut: string[], oma?: string): string {
  if (oma && oma in AVATARS && !varatut.includes(oma)) return oma;
  const vapaat = AVATAR_IDS.filter((x) => !varatut.includes(x));
  const joukko = vapaat.length ? vapaat : AVATAR_IDS;
  return joukko[Math.floor(Math.random() * joukko.length)];
}

export interface PlayerRow {
  name: string;
  avatar: string;
  score: number;
  alive: boolean;
  connected?: boolean;
  joinedAt?: number;
  /** leirin tunnus (leiripelit) */
  team?: string;
  /** lapsi pelaa tällä laitteella: helpotukset */
  lapsi?: boolean;
}

/** Mitä pelaaja saa itse muuttaa ja vetäjä korjata. */
export type OmatTiedot = Partial<Pick<PlayerRow, 'name' | 'avatar' | 'lapsi'>>;
export const NIMI_PITUUS = 24;
/** Vain kelvolliset kentät; tyhjä nimi jää pois. */
export function siistiTiedot(x: Record<string, unknown>): OmatTiedot {
  const name = typeof x.name === 'string' ? x.name.trim().slice(0, NIMI_PITUUS) : '';
  return {
    ...(name ? { name } : {}),
    ...(typeof x.avatar === 'string' && x.avatar in AVATARS ? { avatar: x.avatar } : {}),
    ...(typeof x.lapsi === 'boolean' ? { lapsi: x.lapsi } : {}),
  };
}

/** Huoneen pelaajat pelimoottorille. Kesken pelin helpotukset eivät vaihdu: nyt = pelin nykyiset pelaajat. */
export function pelaajiksi(roster: Record<string, PlayerRow>, nyt: Record<string, Player> = {}): Record<string, Player> {
  return Object.fromEntries(
    Object.entries(roster).map(([uid, r]) => {
      const lapsi = nyt[uid] ? nyt[uid].lapsi : r.lapsi;
      return [uid, { uid, name: r.name, avatar: r.avatar, score: 0, alive: true, connected: r.connected !== false, ...(r.team ? { team: r.team } : {}), ...(lapsi !== undefined ? { lapsi } : {}) }];
    }),
  );
}

export interface Meta {
  hostUid: string;
  status: 'lobby' | 'playing' | 'finished';
  createdAt: number;
  hostConnected?: boolean;
  /** pelaaja, joka ohjaa peliä puhelimestaan */
  vetaja?: string;
  /** ovi kiinni: uudet pelaajat koputtavat ja vetäjä päästää sisään */
  ovi?: 'kiinni';
}

/** rooms/$code/koputus/$uid – oven takana odottava */
export interface KoputusRow {
  name: string;
  at: number;
}
export interface Koputtaja {
  uid: string;
  name: string;
}
export const koputtajat = (x: Record<string, KoputusRow> | null | undefined): Koputtaja[] =>
  Object.entries(x ?? {}).sort((a, b) => (a[1].at ?? 0) - (b[1].at ?? 0)).map(([uid, k]) => ({ uid, name: k.name }));

/** rooms/$code/siirto – toinen ruutu pyytää peliä itselleen. Vetäjä vertaa lukua uuteen ruutuun ja vastaa puhelimestaan. */
export interface SiirtoRow {
  uid: string;
  numero: number;
  at: number;
  vastaus?: 'kylla' | 'ei';
}
/** Pyyntöön voi vastata näin kauan (sama raja on tietokannan säännöissä). */
export const SIIRTO_VOIMASSA_MS = 5 * 60_000;

/** Pelin valinnan välilehti */
export type Valikko = Kategoria | 'kaikki';

/** Aulan tiimit: miten jako on tehty ja mitä siitä voi muuttaa. */
export interface TiimiAsetus {
  /** haluttu tiimien määrä; 0 = peli päättää */
  maara: number;
  /** lapset omana tiiminään (muuten lapset jaetaan tasan kaikkiin tiimeihin) */
  lapsetOmaan: boolean;
  /** edellisen pelin tiimit: 'on' = käytössä nyt, 'tallessa' = ne saa takaisin */
  viimeksi?: 'on' | 'tallessa';
}

/** rooms/$code/aula – hostin aulan asetukset, jotta vetäjä näkee ja muuttaa niitä puhelimesta. */
export interface AulaRow {
  /** PlanItem[] JSON-merkkijonona */
  plan: string;
  /** pelataanko tiimeinä vai jokainen itse, kun pelin voi pelata kummallakin tavalla */
  tapa: Tapa;
  /** välilehti, jolta peli on valittu */
  kategoria: Valikko;
  joulu: boolean;
  /** Oma paketti päällä */
  omaPaketti: boolean;
  /** aikuisten tehtävät sallittu (mukana vain, jos kukaan ei pelaa lapsena) */
  aikuiset?: boolean;
  /** Vakoojan pois jätetyt paikat, tunnukset JSON-merkkijonona */
  paikatPois: string;
  /** Täyden kympin pois jätetyt aiheet ja tasot JSON-merkkijonona (puuttuu vanhasta versiosta) */
  kymppiValinta?: string;
  tiimit: TiimiAsetus;
  puhe: boolean;
  /** koneääni lukee myös pelien ohjeet */
  ohjeet: boolean;
  /** television animaatiot päällä (puuttuu vanhasta versiosta) */
  animaatiot?: boolean;
  /** peli jatkuu itsestään, jos vetäjä ei paina Jatka (puuttuu vanhasta versiosta) */
  automaatti?: boolean;
  /** peli voidaan aloittaa */
  valmis: boolean;
  /** aloitusnapin teksti (kertoo myös, mitä puuttuu) */
  nappi: string;
  /** pelin päätyttyä: ehdotukset seuraavaksi, PlanItem[] JSON-merkkijonona */
  ehdotukset?: string;
  /** peli, jonka esittely on auki televisiossa */
  esittely?: string;
  /** vetäjän poistamat pelaajat, Poistettu[] JSON-merkkijonona: vahingossa poistetun saa takaisin */
  poistetut?: string;
  /** illan ensimmäinen peli on vielä aloittamatta: vetäjä tarkistaa osallistujat ja ovi sulkeutuu */
  ekapeli?: boolean;
  /** montako lasta on lähetetty nukkumaan */
  nukkumassa?: number;
  /** illan aikana loppuun pelatut pelit, sama peli joka kerralta, ModeId[] JSON-merkkijonona */
  pelatut?: string;
  /** kuuluuko ison näytön ääni ja jos ei, miksi */
  aani?: 'ok' | 'estetty' | 'pois' | 'ei-kertojaa';
}

export interface Poistettu {
  uid: string;
  nimi: string;
}
export function luePoistetut(arvo: string | undefined): Poistettu[] {
  try {
    const x = JSON.parse(arvo ?? '[]') as unknown;
    return Array.isArray(x) ? x.filter((p): p is Poistettu => typeof p?.uid === 'string' && typeof p?.nimi === 'string') : [];
  } catch {
    return [];
  }
}

/** Nukkumaan lähetetyn lapsen ilta: puhelin näyttää tästä oman loppukuvan. */
export interface Uni {
  nimi: string;
  avatar: string;
  pelit: number;
  muistot: OmaIltaMuisto[];
}
export type OmaIltaMuisto = Omit<Muisto, 'uids'>;
/** kicked/$uid on true, kun pelaaja on poistettu, ja JSON-merkkijono, kun lapsi on nukkumassa. */
export function lueUni(x: unknown): Uni | null {
  if (typeof x !== 'string') return null;
  try {
    const u = JSON.parse(x) as Uni | null;
    return typeof u?.nimi === 'string' ? u : null;
  } catch {
    return null;
  }
}

/** Vetäjän komennot isolle näytölle. arvo on aina merkkijono. */
export type KomentoTyyppi = 'valinta' | 'joulu' | 'omaPaketti' | 'aikuiset' | 'paikat' | 'kysymykset' | 'tiimit' | 'samat' | 'esittely' | 'esittelyKohta' | 'puhe' | 'leiri' | 'aloita' | 'jatka' | 'tauko' | 'jatkaTauko' | 'lue' | 'lopeta' | 'uusinta' | 'vetaja' | 'joukkue' | 'ohjeet' | 'jaa' | 'tiedot' | 'aanet' | 'animaatiot' | 'automaatti' | 'pelaa' | 'nukkumaan' | 'herata' | 'poista' | 'palauta' | 'hoputa' | 'ovi' | 'paasta' | 'hylkaa' | 'matka';
export interface Komento {
  tyyppi: KomentoTyyppi;
  arvo?: string;
}

/** rooms/$code/state – julkinen vaihe. view ja audience JSON-merkkijonona (RTDB hukkaa tyhjät taulukot). */
export interface StateRow {
  stepKey: string;
  stage: Stage;
  round: number;
  mode: string | null;
  phase: string;
  input: InputKind | null;
  startedAt: number;
  deadline: number;
  durationMs: number;
  paused: boolean;
  remainingMs: number;
  data: string;
  /** kuinka pitkään vaihe näkyy ennen kuin peli jatkuu itsestään; 0 = ei jatku. Vastauksia odotettaessa lähtölaskennan pituus. */
  jatkoMs?: number;
  /** hetki, jolloin peli jatkuu itsestään */
  jatkuu?: number;
  /** peli vaihtoi tähän vaiheeseen itse: Jatka-napin suoja on pidempi */
  itsestaan?: boolean;
  /** hetki, jolloin vetäjä hoputti: puhelin, josta vastaus vielä puuttuu, värähtää */
  hoputus?: number;
}

export interface PublicPhase {
  view: PhaseView;
  audience: Audience;
  /** tiimit, kun peli on käynnissä */
  teams?: Team[];
  /** jokainen pelaa itse: tiiminä on aina yksi pelaaja ja tiimin tunnus on pelaajan tunnus */
  yksin?: boolean;
}

/** Pelin julkinen vaihe merkkijonona: sama oikealla hostilla ja selaindemossa. */
export const julkinenVaihe = (g: GameState): string =>
  JSON.stringify({ view: g.phase!.view, audience: g.phase!.audience, ...(g.teams?.length ? { teams: g.teams } : {}), ...(g.yksin ? { yksin: true } : {}) } satisfies PublicPhase);

/** Vain yhdelle laitteelle näkyvä kortti. JSON-merkkijonona samasta syystä kuin StateRow.data. */
export interface SecretRow {
  stepKey: string;
  data: string;
}
export function parseSecret(s: SecretRow | null | undefined, step: string): Record<string, unknown> | null {
  if (!s || s.stepKey !== step) return null;
  try {
    return JSON.parse(s.data) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function parsePhase(s: StateRow | null): PublicPhase {
  if (!s?.data) return { view: { kind: 'lobby' }, audience: 'all' };
  try {
    return JSON.parse(s.data) as PublicPhase;
  } catch {
    return { view: { kind: 'lobby' }, audience: 'all' };
  }
}

export function lobbyState(): StateRow {
  return {
    stepKey: 'lobby',
    stage: 'lobby',
    round: -1,
    mode: null,
    phase: 'lobby',
    input: null,
    startedAt: 0,
    deadline: 0,
    durationMs: 0,
    paused: false,
    remainingMs: 0,
    data: JSON.stringify({ view: { kind: 'lobby' }, audience: 'all' }),
  };
}

