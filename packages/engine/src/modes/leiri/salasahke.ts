import { teko } from '../../muistot.ts';
import type { GameMode, Rng, RoundContext, SanaItem, Uid } from '../../types.ts';
import { isInt, luettele } from '../../util.ts';
import { jaaPuolet, paljastaa, puolenLaitteet, type Puoli, type PuoliId } from './sanapelit.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, mukana, muotoile, osallistujat, samaSana, TAYSI, PUOLIKAS, vaihe } from './yhteiset.ts';

/**
 * Salasähke. Kummallakin puolella on neljä numeroitua sanaa, jotka vain se näkee. Lähettäjä saa kolmen numeron koodin ja
 * keksii jokaiselle numerolle vihjeen. Oma puoli yrittää selvittää koodin sanojen avulla ja vastapuoli vanhoista vihjeistä.
 * Kaksi siepattua sähkettä voittaa ja kaksi omaa virhettä häviää.
 */
export const SAHKE_SANOJA = 4;
export const SAHKE_KOODI = 3;
/** Siepattuja sähkeitä voittoon ja omia virheitä tappioon. */
export const SAHKE_RAJA = 2;
export const SAHKE_KIERROKSIA = 6;
export const SAHKE_MAX = 24;
export const SAHKE_SANOO = {
  alku: 'Katsokaa puhelimesta oman puolenne salaiset sanat. Lähettäjät keksivät vihjeet.',
  arvaus: 'Sähkeet ovat perillä! Selvittäkää koodi.',
  sieppaus: 'Sähke siepattiin!',
  virhe: 'Oma puoli ei saanut koodista selvää.',
  perilla: 'Sähkeet pysyivät salassa.',
} as const;

const PUOLET: readonly PuoliId[] = ['a', 'b'];
const toinen = (p: PuoliId): PuoliId => (p === 'a' ? 'b' : 'a');
const KAIKKI: number[][] = [0, 1, 2, 3].flatMap((a) => [0, 1, 2, 3].flatMap((b) => [0, 1, 2, 3].filter((c) => a !== b && a !== c && b !== c).map((c) => [a, b, c])));
export const onSahkekoodi = (x: unknown): x is number[] =>
  Array.isArray(x) && x.length === SAHKE_KOODI && x.every((y) => isInt(y) && y >= 0 && y < SAHKE_SANOJA) && new Set(x).size === SAHKE_KOODI;
const sama = (a: readonly number[] | null, b: readonly number[]) => !!a && a.join() === b.join();

/** Yhden puolen sähke yhdellä kierroksella. `vihjeet` on tyhjä, jos sähkettä ei lähetetty. */
export interface Sahke {
  vihjeet: string[];
  koodi: number[];
  /** oman puolen ja vastapuolen vastaus */
  oma: number[] | null;
  muut: number[] | null;
}
/** Miksi vihje ei kelpaa: se paljastaa oman sanan tai on jo käytetty. */
export const vihjeVirhe = (vihje: string, sanat: readonly string[], vanhat: readonly string[]): 'sana' | 'vanha' | null =>
  sanat.some((x) => paljastaa(vihje, x)) ? 'sana' : vanhat.some((x) => samaSana(vihje, x)) ? 'vanha' : null;

interface SahkeState {
  pool: SanaItem[];
  n: number;
  i: number;
  stage: 'start' | 'vihje' | 'arvaus' | 'tulos' | 'loppu';
  puolet: Record<PuoliId, string[]>;
  sanat: Record<PuoliId, SanaItem[]>;
  kierros: number;
  koodit: Record<PuoliId, number[]>;
  antajat: Record<PuoliId, Uid>;
  annettu: Record<Uid, number>;
  nyt: Record<PuoliId, string[]>;
  historia: Record<PuoliId, Sahke[]>;
  siepatut: Record<PuoliId, number>;
  virheet: Record<PuoliId, number>;
  voittaja: PuoliId | null;
  loppu: boolean;
}
const tyhja = <T>(f: () => T): Record<PuoliId, T> => ({ a: f(), b: f() });

function arvoKoodi(s: SahkeState, p: PuoliId, rng: Rng): number[] {
  const vapaat = KAIKKI.filter((k) => !s.historia[p].some((x) => sama(x.koodi, k)));
  return rng.pick(vapaat.length ? vapaat : KAIKKI);
}
/** Vihjeen antajan jälkeen puolen ensimmäinen: hän ratkaisee, jos oman sähkeen vastaukset menevät tasan. */
const ratkaisija = (s: SahkeState, ctx: RoundContext, p: PuoliId): Uid => {
  const muut = puolenLaitteet(ctx, s.puolet[p]).filter((u) => u !== s.antajat[p]);
  return muut[s.kierros % Math.max(1, muut.length)] ?? s.antajat[p];
};
const puoliOf = (s: SahkeState, ctx: RoundContext, u: Uid): PuoliId | null => PUOLET.find((p) => s.puolet[p].includes(ctx.players[u]?.team ?? '')) ?? null;
/** Saako pelaaja vastata omaan sähkeeseen: lähettäjä vain, jos puolella ei ole muita. */
const arvaaOman = (s: SahkeState, ctx: RoundContext, u: Uid, p: PuoliId) => !!s.nyt[p].length && (u !== s.antajat[p] || ratkaisija(s, ctx, p) === u);
const arvaaMuut = (s: SahkeState, p: PuoliId) => s.kierros > 0 && !!s.nyt[toinen(p)].length;

/** Enemmistö ratkaisee, tasatilanteessa `paattaja`. */
function yhteinen(vastaukset: [Uid, number[]][], paattaja: Uid): number[] | null {
  const n: Record<string, number> = {};
  for (const [, k] of vastaukset) n[k.join()] = (n[k.join()] ?? 0) + 1;
  const max = Math.max(0, ...Object.values(n));
  const karki = vastaukset.filter(([, k]) => n[k.join()] === max);
  return (karki.find(([u]) => u === paattaja) ?? karki[0])?.[1] ?? null;
}

export const sahke: GameMode<SahkeState> = {
  id: 'sahke',
  minPlayers: 4,
  leiri: { pool: 'sanat', take: (n) => n * SAHKE_SANOJA * 2 },
  init: (ctx) => ({
    pool: [...((ctx.questions.items ?? []) as SanaItem[])], n: ctx.count, i: -1, stage: 'start', puolet: tyhja(() => []), sanat: tyhja(() => []), kierros: 0, koodit: tyhja(() => []),
    antajat: tyhja(() => ''), annettu: {}, nyt: tyhja(() => []), historia: tyhja(() => []), siepatut: tyhja(() => 0), virheet: tyhja(() => 0), voittaja: null, loppu: false,
  }),
  nextPhase(s, ctx) {
    const puoli = (p: PuoliId): Puoli => {
      const teams = ctx.teams.filter((t) => s.puolet[p].includes(t.id));
      return { nimi: luettele(teams.map((t) => t.name)), color: teams[0]?.color ?? '#fff', teams: teams.map((t) => t.id) };
    };
    const base = () => ({
      index: s.i, total: s.n, kierros: s.kierros, kierroksia: SAHKE_KIERROKSIA, raja: SAHKE_RAJA, puolet: { a: puoli('a'), b: puoli('b') }, antajat: s.antajat,
      historia: s.historia, siepatut: s.siepatut, virheet: s.virheet,
    });
    /** Jokainen näkee oman puolensa sanat, lähettäjä myös koodin. */
    const kortit = (koodi: boolean) => Object.fromEntries(osallistujat(ctx).flatMap((u) => {
      const p = puoliOf(s, ctx, u);
      return p ? [[u, { puoli: p, sanat: s.sanat[p].map(({ text, pic }) => ({ text, pic })), ...(koodi && u === s.antajat[p] ? { koodi: s.koodit[p] } : {}) }]] : [];
    }));
    const vihjevaihe = (say?: string) => {
      s.stage = 'vihje';
      s.nyt = tyhja(() => []);
      for (const p of PUOLET) {
        s.koodit[p] = arvoKoodi(s, p, ctx.rng);
        const omat = puolenLaitteet(ctx, s.puolet[p]);
        const vahiten = Math.min(...omat.map((u) => s.annettu[u] ?? 0));
        s.antajat[p] = omat.find((u) => (s.annettu[u] ?? 0) === vahiten) ?? '';
        if (s.antajat[p]) s.annettu[s.antajat[p]] = vahiten + 1;
      }
      return vaihe('vihje', { kind: 'l-sahke-vihje', ...base(), ...(say ? { say } : {}) }, { input: 'combo', audience: PUOLET.map((p) => s.antajat[p]).filter(Boolean), secrets: kortit(true) });
    };
    if (s.stage === 'vihje') {
      s.stage = 'arvaus';
      const audience = osallistujat(ctx).filter((u) => { const p = puoliOf(s, ctx, u); return !!p && (arvaaOman(s, ctx, u, p) || arvaaMuut(s, p)); });
      if (audience.length)
        return vaihe('arvaus', { kind: 'l-sahke-arvaus', ...base(), nyt: s.nyt, ratkaisijat: { a: ratkaisija(s, ctx, 'a'), b: ratkaisija(s, ctx, 'b') }, sieppaus: s.kierros > 0, say: SAHKE_SANOO.arvaus }, { input: 'choice', audience, secrets: kortit(false) });
      // kumpikaan ei lähettänyt mitään: kierros jää väliin
      if (++s.kierros < SAHKE_KIERROKSIA) return vihjevaihe();
      s.stage = 'tulos';
      s.loppu = true;
    }
    if (s.stage === 'arvaus') {
      s.stage = 'tulos';
      const viimeiset = PUOLET.map((p) => s.historia[p].at(-1)!);
      const siepattu = viimeiset.some((x) => sama(x.muut, x.koodi));
      const virhe = viimeiset.some((x) => x.vihjeet.length && !sama(x.oma, x.koodi));
      return vaihe('tulos', { kind: 'l-sahke-tulos', ...base(), loppu: s.loppu, say: siepattu ? SAHKE_SANOO.sieppaus : virhe ? SAHKE_SANOO.virhe : SAHKE_SANOO.perilla });
    }
    if (s.stage === 'tulos' && !s.loppu) {
      s.kierros++;
      return vihjevaihe();
    }
    if (s.stage === 'tulos') {
      s.stage = 'loppu';
      return vaihe('loppu', { kind: 'l-sahke-loppu', ...base(), voittaja: s.voittaja, sanat: { a: s.sanat.a.map(({ text, pic }) => ({ text, pic })), b: s.sanat.b.map(({ text, pic }) => ({ text, pic })) } });
    }
    if (++s.i >= s.n || mukana(ctx).length < 2 || s.pool.length < SAHKE_SANOJA * 2) return 'round-end';
    s.puolet = jaaPuolet(ctx, s.i);
    s.sanat = { a: s.pool.splice(0, SAHKE_SANOJA), b: s.pool.splice(0, SAHKE_SANOJA) };
    Object.assign(s, { kierros: 0, historia: tyhja(() => []), siepatut: tyhja(() => 0), virheet: tyhja(() => 0), voittaja: null, loppu: false });
    return vihjevaihe(SAHKE_SANOO.alku);
  },
  validateInput(s, phase, raw, pelaaja, ctx) {
    const p = puoliOf(s, ctx, pelaaja.uid);
    if (!p) return hylkaa('no-input');
    if (phase.name === 'vihje') {
      if (!Array.isArray(raw) || raw.length !== SAHKE_KOODI || raw.some((x) => typeof x !== 'string')) return hylkaa('invalid');
      const out = (raw as string[]).map(muotoile);
      if (out.some((x) => !x)) return hylkaa('empty');
      if (out.some((x) => x.length > SAHKE_MAX)) return hylkaa('too-long');
      const vanhat = s.historia[p].flatMap((x) => x.vihjeet);
      const sanat = s.sanat[p].map((x) => x.text);
      return out.some((x, i) => vihjeVirhe(x, sanat, [...vanhat, ...out.slice(0, i)])) ? hylkaa('used') : hyvaksy(out);
    }
    if (phase.name !== 'arvaus') return hylkaa('no-input');
    const x = raw as { oma?: unknown; muut?: unknown } | null;
    if (!x || typeof x !== 'object') return hylkaa('invalid');
    const oma = arvaaOman(s, ctx, pelaaja.uid, p);
    const muut = arvaaMuut(s, p);
    if ((oma && !onSahkekoodi(x.oma)) || (muut && !onSahkekoodi(x.muut)) || (!oma && !muut)) return hylkaa('invalid');
    return hyvaksy({ ...(oma ? { oma: x.oma } : {}), ...(muut ? { muut: x.muut } : {}) });
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'vihje') for (const p of PUOLET) s.nyt[p] = (arvo(inputs, s.antajat[p]) as string[] | undefined) ?? [];
    if (phase.name !== 'arvaus') return { deltas: {} };
    const vastaukset = (p: PuoliId, laji: 'oma' | 'muut') =>
      Object.entries(inputs).flatMap(([u, i]): [Uid, number[]][] => { const k = (i.value as Partial<Record<'oma' | 'muut', number[]>> | null)?.[laji]; return k && puoliOf(s, ctx, u) === p ? [[u, k]] : []; });
    for (const p of PUOLET) {
      const q = toinen(p);
      const koodi = s.koodit[p];
      const oma = s.nyt[p].length ? yhteinen(vastaukset(p, 'oma'), ratkaisija(s, ctx, p)) : null;
      const muut = s.nyt[p].length ? yhteinen(vastaukset(q, 'muut'), s.antajat[q]) : null;
      s.historia[p].push({ vihjeet: s.nyt[p], koodi, oma, muut });
      if (!s.nyt[p].length) continue;
      if (sama(oma, koodi)) teko(ctx, 'vihjemestari', s.antajat[p]);
      else s.virheet[p]++;
      if (sama(muut, koodi)) {
        s.siepatut[q]++;
        for (const [u, k] of vastaukset(q, 'muut')) if (sama(k, koodi)) teko(ctx, 'salakuuntelija', u);
      }
    }
    const voitti = (p: PuoliId) => s.siepatut[p] >= SAHKE_RAJA || s.virheet[toinen(p)] >= SAHKE_RAJA;
    s.loppu = voitti('a') || voitti('b') || s.kierros + 1 >= SAHKE_KIERROKSIA;
    if (!s.loppu) return { deltas: {} };
    // jos molemmat tai kumpikaan ei voittanut suoraan, sieppaukset ja virheet lasketaan yhteen
    const ero = s.siepatut.a - s.virheet.a - (s.siepatut.b - s.virheet.b);
    s.voittaja = voitti('a') !== voitti('b') ? (voitti('a') ? 'a' : 'b') : ero ? (ero > 0 ? 'a' : 'b') : null;
    return { deltas: Object.fromEntries(osallistujat(ctx).map((u) => [u, !s.voittaja ? PUOLIKAS : puoliOf(s, ctx, u) === s.voittaja ? TAYSI : 0])) };
  },
  answerKey: bottiavain((s, phase, u, ctx) => {
    const p = puoliOf(s, ctx, u);
    if (!p) return null;
    if (phase.name === 'vihje') {
      const sanat = s.sanat[p].map((x) => x.text);
      const vanhat = s.historia[p].flatMap((x) => x.vihjeet);
      const sopivat = ctx.rng.shuffle(BOTIN_VIHJEET).filter((x) => !vihjeVirhe(x, sanat, vanhat));
      return sopivat.slice(0, SAHKE_KOODI);
    }
    const veikkaa = (koodi: number[], osuu: number) => (ctx.rng.next() < osuu ? koodi : ctx.rng.pick(KAIKKI));
    return { oma: veikkaa(s.koodit[p], 0.85), muut: veikkaa(s.koodit[toinen(p)], 0.2) };
  }),
};
const BOTIN_VIHJEET = [
  'Kesäloma', 'Mummola', 'Kiireinen', 'Pehmeä', 'Hankala', 'Aamupala', 'Pimeä', 'Viikonloppu', 'Kallis', 'Äänekäs', 'Pyöreä', 'Naapuri', 'Syksy', 'Retki', 'Vanha', 'Nopea', 'Kotona', 'Sininen',
  'Juhlat', 'Painava', 'Terävä', 'Koulu', 'Ulkona', 'Lämmin', 'Kylmä', 'Hidas', 'Korkea', 'Iltaisin', 'Makea', 'Satu',
];
