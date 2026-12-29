import type { GameMode, InputKind, PhaseSpec, PhaseView, Rng, RoundContext, Team, TimedInput, Uid, Validation } from '../../types.ts';
import { isInt, normalizeText } from '../../util.ts';

/** Oletusleirit. Nimet ja tasot voi vaihtaa peliä luotaessa. */
export const LEIRIT: Team[] = [
  { id: 'lapset', name: 'Lapset', color: '#ffb931', level: 'kids' },
  { id: 'miehet', name: 'Miehet', color: '#58cbe0', level: 'adults' },
  { id: 'naiset', name: 'Naiset', color: '#ff7f95', level: 'adults' },
];

export const TAYSI = 100;
export const PUOLIKAS = 50;

/** Leirin yhdistetyt laitteet vakiojärjestyksessä. */
export function laitteet(ctx: RoundContext, team: string): Uid[] {
  return Object.values(ctx.players)
    .filter((p) => p.team === team && p.connected)
    .map((p) => p.uid)
    .sort();
}

/** Leirit, joilla on ainakin yksi laite. */
export function mukana(ctx: RoundContext): Team[] {
  return ctx.teams.filter((t) => laitteet(ctx, t.id).length > 0);
}

/** Leirin vuorossa oleva laite: vuoro kiertää, kun laitteita on kaksi. */
export function vuorossa(ctx: RoundContext, team: string, n: number): Uid | undefined {
  const d = laitteet(ctx, team);
  return d.length ? d[n % d.length] : undefined;
}

export function leiri(ctx: RoundContext, uid: Uid): Team | undefined {
  return ctx.teams.find((t) => t.id === ctx.players[uid]?.team);
}

/** Pelaako laitteella lapsi: laitteen oma valinta, tai sen puuttuessa leirin taso. */
export const onLapsi = (p: { team?: string; lapsi?: boolean } | undefined, teams: readonly Team[]): boolean =>
  p?.lapsi ?? teams.find((t) => t.id === p?.team)?.level === 'kids';
export const lapsena = (ctx: RoundContext, uid: Uid): boolean => onLapsi(ctx.players[uid], ctx.teams);

/** Osuus leirin laitteista, joille ehto täyttyy. Näin laitteiden määrä ei vaikuta pisteisiin. */
export function osuus(ctx: RoundContext, team: string, ok: (uid: Uid) => boolean): number {
  const d = laitteet(ctx, team);
  return d.length ? d.filter(ok).length / d.length : 0;
}

/** Pisteet pyöristetään kymmeniin. */
export const pisteet = (share: number, full = TAYSI) => Math.round((share * full) / 10) * 10;

/**
 * Pisteet läheisyydestä: täsmälleen oikeasta 100 ja jokainen askel kauemmas vähentää pisteitä. `raja` on ero, jolla ei saa enää mitään.
 * Käyrä on loiva osuman lähellä, joten vähän sivuun osunut saa vielä hyvin.
 */
export const lahipisteet = (ero: number, raja: number): number => Math.round(TAYSI * Math.max(0, 1 - Math.abs(ero) / raja) ** 1.5);

export interface LeiriTulos {
  team: string;
  points: number;
  note?: string;
  /** mistä lisäpisteet tulivat, esim. "yksin paras +50" (sisältyvät pisteisiin) */
  lisa?: string;
}

export function tulosrivit(ctx: RoundContext, deltas: Record<string, number>, notes: Record<string, string> = {}): LeiriTulos[] {
  return mukana(ctx).map((t) => ({ team: t.id, points: deltas[t.id] ?? 0, ...(notes[t.id] ? { note: notes[t.id] } : {}) }));
}

/** Lisäpisteet: tehtävän ainoa paras ja putki eli peräkkäiset kerrat parhaiden joukossa (20, 40, 60, enintään 80). */
export const YKSIN_PARAS = 50;
export const PUTKI = 20;
const PUTKI_KATTO = 80;
/** Pelit, joiden viimeisestä tehtävästä saa tuplapisteet. Huijari ei ole mukana: siinä viimeinen vuoro olisi yhden tiimin onnenpotku. */
export const TUPLAPELIT: readonly string[] = ['harakka', 'tasovisa', 'suurennus', 'kartta', 'lahin', 'sutkaus', 'eniten', 'mittari'];
export const onTupla = (mode: string | undefined, index: unknown, total: unknown): boolean =>
  !!mode && TUPLAPELIT.includes(mode) && isInt(index) && isInt(total) && total > 1 && index === total - 1;

/**
 * Tehtävän lopulliset pisteet: eloa ja eroja tiimien välille ilman, että nopeus ratkaisee.
 * Ainoa paras saa lisää, putki kasvaa ja pelin viimeinen tehtävä on tuplana. Jos kaikki saivat yhtä paljon,
 * kukaan ei erottunut: putket säilyvät, mutta lisiä ei tule. Muuttaa `deltas`-pisteet paikallaan.
 */
export function tehtavanTulos(
  ctx: RoundContext,
  mode: string,
  s: { i: number; q: readonly unknown[]; putki?: Record<string, number> },
  deltas: Record<string, number>,
  notes: Record<string, string> = {},
): LeiriTulos[] {
  const teams = mukana(ctx).map((t) => t.id);
  const saatu = teams.map((t) => deltas[t] ?? 0);
  const paras = Math.max(0, ...saatu);
  const karki = teams.filter((t) => (deltas[t] ?? 0) === paras);
  const putki = (s.putki ??= {});
  const tupla = onTupla(mode, s.i, s.q.length);
  const eroja = paras > 0 && karki.length < teams.length;
  const lisat: Record<string, string[]> = {};
  if (paras === 0) for (const t of teams) putki[t] = 0;
  for (const t of teams) {
    const l: string[] = (lisat[t] = []);
    if (eroja) {
      putki[t] = karki.includes(t) ? (putki[t] ?? 0) + 1 : 0;
      if (karki.length === 1 && karki[0] === t) {
        deltas[t] += YKSIN_PARAS;
        l.push(`yksin paras +${YKSIN_PARAS}`);
      }
      if (putki[t] > 1) {
        const n = Math.min(PUTKI_KATTO, PUTKI * (putki[t] - 1));
        deltas[t] += n;
        l.push(`${putki[t]}. putkeen +${n}`);
      }
    }
    if (tupla && deltas[t]) {
      deltas[t] *= 2;
      l.push('tuplana');
    }
  }
  return tulosrivit(ctx, deltas, notes).map((r) => (lisat[r.team]?.length ? { ...r, lisa: lisat[r.team].join(', ') } : r));
}

/**
 * Leiripelien vaihe. Aikarajaa ei ole (durationMs 0), ellei `ms` ole annettu:
 * vastausvaihe päättyy, kun kaikki ovat vastanneet, muut vaiheet isännän Jatka-napista.
 * `say` on teksti, jonka iso näyttö lukee ääneen. Vain kysymys, ei tuloksia eikä tilannetietoja.
 */
export function vaihe(
  name: string,
  view: PhaseView,
  opts: { input?: InputKind; audience?: PhaseSpec['audience']; ms?: number; secrets?: PhaseSpec['secrets'] } = {},
): PhaseSpec {
  return {
    name,
    durationMs: opts.ms ?? 0,
    input: opts.input ?? null,
    audience: opts.audience ?? 'all',
    view,
    ...(opts.secrets ? { secrets: opts.secrets } : {}),
  };
}

export const hyvaksy = <T>(value: T): Validation<T> => ({ ok: true, value });
export const hylkaa = (reason: 'invalid' | 'no-input' | 'empty' | 'too-long' | 'too-close' | 'own-team' | 'own-lie' | 'self-vote' | 'used'): Validation<never> => ({ ok: false, reason });

export const valinta = (raw: unknown, n: number): Validation => (isInt(raw) && raw >= 0 && raw < n ? hyvaksy(raw) : hylkaa('invalid'));

export function teksti(raw: unknown, max = 40): Validation<string> {
  if (typeof raw !== 'string' || !raw.trim()) return hylkaa('empty');
  return raw.trim().length > max ? hylkaa('too-long') : hyvaksy(raw.trim());
}

/** Sama kirjoitusasu kaikille: ensimmäinen kirjain isolla, muut pienellä, ei loppupistettä. Näin tyyli ei paljasta kirjoittajaa. */
export function muotoile(s: string): string {
  const x = s.replace(/\s+/g, ' ').trim().replace(/[\s.!,…]+$/u, '').toLocaleLowerCase('fi');
  return x.charAt(0).toLocaleUpperCase('fi') + x.slice(1);
}

const PAATTEET = /^(t|n|a|ä|ta|tä|ja|jä|it)$/;
/** Yksi kirjoitusvirhe: yksi merkki liikaa, puuttuu tai on väärin. */
function yksiVirhe(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}
/** Sama sana, vaikka toinen olisi taivutettu tai siinä olisi yksi kirjoitusvirhe: koira = koirat = Koira! */
export function samaSana(a: string, b: string): boolean {
  const x = normalizeText(a).replace(/ /g, '');
  const y = normalizeText(b).replace(/ /g, '');
  if (!x || !y) return false;
  if (x === y) return true;
  const [lyhyt, pitka] = x.length <= y.length ? [x, y] : [y, x];
  if (lyhyt.length >= 4 && pitka.startsWith(lyhyt) && PAATTEET.test(pitka.slice(lyhyt.length))) return true;
  return lyhyt.length >= 6 && yksiVirhe(x, y);
}

/** Leireihin kuuluvat yhdistetyt laitteet. */
export const kaikkiLaitteet = (ctx: RoundContext): Uid[] => mukana(ctx).flatMap((t) => laitteet(ctx, t.id));

/**
 * Kaikki pelissä olevat, myös ne, joiden puhelin nukkuu juuri nyt. Vastaajat ja salaiset kortit annetaan aina näille:
 * peli ei odota nukkuvaa puhelinta, mutta herätettynä sillä pääsee heti mukaan.
 */
export const osallistujat = (ctx: RoundContext): Uid[] => Object.values(ctx.players).filter((p) => p.team).map((p) => p.uid);

/** Vuorossa oleva, tai sijainen, jos hänen puhelimensa ei ole yhteydessä: ensin omasta leiristä, sitten kuka tahansa. */
export function sijainen(ctx: RoundContext, uid: Uid, team = ctx.players[uid]?.team): Uid {
  if (ctx.players[uid]?.connected) return uid;
  const omat = team ? laitteet(ctx, team) : [];
  const ketka = omat.length ? omat : kaikkiLaitteet(ctx);
  return ketka.length ? ctx.rng.pick(ketka) : uid;
}

/** Laitteet leirit lomittain: peräkkäiset vuorot osuvat eri porukoille. */
export function lomittain(ctx: RoundContext): Uid[] {
  const jonot = mukana(ctx).map((t) => laitteet(ctx, t.id));
  const out: Uid[] = [];
  for (let k = 0; jonot.some((j) => j.length > k); k++) for (const j of jonot) if (j[k]) out.push(j[k]);
  return out;
}
/** Leirittömien pelien vuoro: jokainen laite vuorollaan, leirin koosta riippumatta. */
export const kierto = (ctx: RoundContext, n: number): Uid => {
  const uids = lomittain(ctx);
  return uids[(n + ctx.round) % uids.length];
};

/** Leirittömien pelien äänestys: vaihtoehdon tekijät eivät voi valita sitä itse. */
export interface OmaVaihtoehto {
  id: string;
  uids: Uid[];
  truth?: boolean;
}
export const omatKohdat = (ctx: RoundContext, o: OmaVaihtoehto[]) =>
  Object.fromEntries(osallistujat(ctx).map((u) => [u, { omat: o.filter((x) => x.uids.includes(u)).map((x) => x.id) }]));
export const omaAani = (o: OmaVaihtoehto[], raw: unknown, uid: Uid): Validation => {
  const x = o.find((y) => y.id === raw);
  return !x ? hylkaa('invalid') : x.uids.includes(uid) ? hylkaa('own-lie') : hyvaksy(x.id);
};
export const botinOmaAani = (o: OmaVaihtoehto[], ctx: RoundContext, uid: Uid) => {
  const sallitut = o.filter((x) => !x.uids.includes(uid));
  const tosi = sallitut.find((x) => x.truth);
  if (tosi && ctx.rng.next() < 0.45) return tosi.id;
  return sallitut.length ? ctx.rng.pick(sallitut).id : null;
};

/** Vuoro kiertää leiristä toiseen ja leirin sisällä laitteesta toiseen. */
export function kiertava(ctx: RoundContext, n: number): { team: string; uid: Uid } {
  const teams = mukana(ctx);
  const t = teams[n % teams.length];
  return { team: t.id, uid: vuorossa(ctx, t.id, Math.floor(n / teams.length) + ctx.round)! };
}

export const sama = (a: string, b: string) => normalizeText(a) === normalizeText(b);

/** Sekoittaa vaihtoehdot ja pitää kuvat ja oikean vastauksen mukana. */
export function sekoita<T extends { options: string[]; pics?: string[]; correct: number }>(q: T, rng: Rng): T {
  const order = rng.shuffle(q.options.map((_, i) => i));
  return {
    ...q,
    options: order.map((i) => q.options[i]),
    ...(q.pics ? { pics: order.map((i) => q.pics![i]) } : {}),
    correct: order.indexOf(q.correct),
  };
}

export const arvo = (inputs: Record<Uid, TimedInput>, uid: Uid): unknown => inputs[uid]?.value;
/** Laite → sen vastaus. Paljastus vie nämä puhelimiin, joissa oma vastaus näkyy oikean vieressä. */
export const vastaukset = (inputs: Record<Uid, TimedInput>): Record<Uid, unknown> => Object.fromEntries(Object.entries(inputs).map(([u, i]) => [u, i.value]));

/**
 * Bottien vastaukset kulkevat answerKeyn kautta ({ bots: { uid: vastaus } }), joten sama
 * ratkaisu toimii selaindemossa ja emulaattoribottien kanssa.
 */
export function bottiavain<S>(bot: (s: S, phase: PhaseSpec, uid: Uid, ctx: RoundContext) => unknown): NonNullable<GameMode<S>['answerKey']> {
  return (s, phase, ctx) => {
    if (!phase.input) return null;
    const a = phase.audience;
    const uids = Object.keys(ctx.players).filter((u) => a === 'all' || a === 'alive' || a.includes(u));
    return { bots: Object.fromEntries(uids.map((u) => [u, bot(s, phase, u, ctx)])) };
  };
}
