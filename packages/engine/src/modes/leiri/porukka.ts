import { teko } from '../../muistot.ts';
import type { GameMode, PorukkaItem, Rng, RoundContext, Uid, Validation } from '../../types.ts';
import { isInt } from '../../util.ts';
import { siisti } from './luovat.ts';
import { bottiavain, hylkaa, hyvaksy, lahipisteet, lapsena, muotoile, osallistujat, pisteet, PUOLIKAS, vaihe, valinta } from './yhteiset.ts';

/**
 * Meidän porukan visa. Ensin jokainen vastaa puhelimestaan muutamaan kysymykseen itsestään, ja vastauksista tehdään visa:
 * mitä hän vastasi, kuka vastasi näin ja kuinka moni on tehnyt saman. Jokainen on kohteena yhtä monta kertaa ja saa
 * itsekin pisteitä, kun muut tuntevat hänet.
 */

export const PORUKKA_TEKSTI = 45;
/** Kyllä vai ei -kysymykset ovat kaikille samat. */
const YHTEISIA = 3;

export type Visakohta = { prompt: string; teema?: string } & (
  | { laji: 'mita'; uid: Uid; options: string[]; oikea: number }
  | { laji: 'kuka'; uid: Uid; vastaus: string }
  | { laji: 'moni'; oikea: number; kaikki: number }
);
interface PorukkaState {
  /** käyttämättömät kysymykset */
  pool: PorukkaItem[];
  /** jokaisen omat kysymykset samassa järjestyksessä kuin vastaukset */
  kyselyt: Record<Uid, PorukkaItem[]>;
  q: Visakohta[];
  i: number;
  maara: number;
  stage: 'start' | 'kysely' | 'arvaa' | 'reveal';
  arvaukset: Record<Uid, unknown>;
  pisteet: Record<Uid, number>;
  /** täytteeksi boteille */
  palat: string[];
}

/** Montako kertaa jokainen on kohteena: visan pituus ei saa jättää ketään ilman. */
export const kierroksia = (maara: number, pelaajia: number): number => Math.min(3, Math.max(1, Math.round((maara - YHTEISIA) / Math.max(1, pelaajia))));

/** Jokaiselle eri kysymykset. Lapsi saa vain valmiita vaihtoehtoja, ja aikuisilla vuorottelevat valinta ja oma teksti. */
function jaaKysymykset(s: PorukkaState, ctx: RoundContext, uids: Uid[]): Record<Uid, PorukkaItem[]> {
  const ota = (laji: PorukkaItem['laji'], lapsi: boolean): PorukkaItem | undefined => {
    // lapselle sopivat säästetään lapsille niin kauan kuin muita riittää
    const i = s.pool.findIndex((x) => x.laji === laji && (lapsi ? x.lapsi : !x.lapsi || !uids.some((u) => lapsena(ctx, u))));
    const k = i >= 0 ? i : s.pool.findIndex((x) => x.laji === laji && (!lapsi || x.lapsi));
    return k < 0 ? undefined : s.pool.splice(k, 1)[0];
  };
  const lapsia = uids.some((u) => lapsena(ctx, u));
  const yhteiset = Array.from({ length: YHTEISIA }, () => ota('moni', lapsia)).filter((x) => !!x);
  // yksi varalla, jos omin sanoin vastaaminen jää väliin
  const omia = kierroksia(s.maara, uids.length) + 1;
  return Object.fromEntries(uids.map((u, k) => {
    const lapsi = lapsena(ctx, u);
    const omat = Array.from({ length: omia }, (_, j) => ota(!lapsi && (j + k) % 2 === 0 ? 'teksti' : 'valinta', lapsi) ?? ota('valinta', lapsi)).filter((x) => !!x);
    return [u, [...omat, ...yhteiset]];
  }));
}

/** Vastauksista visa. Jokaisen kierroksen kohteet ovat eri järjestyksessä, ja yhteiset kysymykset tulevat väleihin. */
export function teeVisa(kyselyt: Record<Uid, PorukkaItem[]>, vastaukset: Record<Uid, unknown[]>, maara: number, rng: Rng, lapsiaMukana = false): Visakohta[] {
  const uids = Object.keys(vastaukset).filter((u) => kyselyt[u]);
  const teema = (x: PorukkaItem) => (x.teema ? { teema: x.teema } : {});
  const sopii = (x: PorukkaItem) => !lapsiaMukana || x.teema !== 'aikuiset';
  const omat = new Map(uids.map((u) => [u, kyselyt[u].flatMap((x, i): Visakohta[] => {
    const v = vastaukset[u][i];
    if (!sopii(x)) return [];
    if (x.laji === 'valinta' && isInt(v)) return [{ laji: 'mita', uid: u, prompt: x.prompt, options: x.options!, oikea: v, ...teema(x) }];
    if (x.laji === 'teksti' && typeof v === 'string' && v) return [{ laji: 'kuka', uid: u, prompt: x.prompt, vastaus: muotoile(v), ...teema(x) }];
    return [];
  })]));
  const kohteet: Visakohta[] = [];
  for (let k = 0; k < kierroksia(maara, uids.length); k++) {
    const kierros = rng.shuffle(uids).flatMap((u) => omat.get(u)![k] ?? []);
    const ed = kohteet.at(-1) as { uid?: Uid } | undefined;
    // sama henkilö ei ole kohteena kahdesti peräkkäin
    if (kierros.length > 1 && (kierros[0] as { uid?: Uid }).uid === ed?.uid) kierros.push(kierros.shift()!);
    kohteet.push(...kierros);
  }
  const moni = new Map<string, { x: PorukkaItem; n: number; kaikki: number }>();
  for (const u of uids) kyselyt[u].forEach((x, i) => {
    const v = vastaukset[u][i];
    if (x.laji !== 'moni' || typeof v !== 'boolean' || !sopii(x)) return;
    const m = moni.get(x.id) ?? { x, n: 0, kaikki: 0 };
    moni.set(x.id, { x, n: m.n + (v ? 1 : 0), kaikki: m.kaikki + 1 });
  });
  // kahden vastauksesta näkisi heti, kuka vastasi mitäkin
  const yhteiset = [...moni.values()].filter((m) => m.kaikki >= 3).map(({ x, n, kaikki }): Visakohta => ({ laji: 'moni', prompt: `Kuinka moni teistä on ${x.muista ?? x.prompt}?`, oikea: n, kaikki, ...teema(x) }));
  const vali = Math.max(2, Math.ceil(kohteet.length / (yhteiset.length + 1)));
  const out: Visakohta[] = [];
  kohteet.forEach((x, i) => {
    out.push(x);
    if ((i + 1) % vali === 0 && yhteiset.length) out.push(yhteiset.shift()!);
  });
  return [...out, ...yhteiset];
}

const oikein = (k: Visakohta, v: unknown) => (k.laji === 'kuka' ? v === k.uid : v === k.oikea);

/** Arvaajille pisteet osumasta, kohteelle siitä, miten moni tunsi hänet. Kysymyksiä on paljon, joten yhdestä saa puolet tavallisesta. */
export function porukanPisteet(k: Visakohta, arvaukset: Record<Uid, unknown>): Record<Uid, number> {
  if (k.laji === 'moni') return Object.fromEntries(Object.entries(arvaukset).map(([u, v]) => [u, Math.round(lahipisteet((v as number) - k.oikea, Math.max(2, Math.ceil(k.kaikki / 3))) / 2)]));
  const muut = Object.entries(arvaukset).filter(([u]) => u !== k.uid);
  const osui = muut.filter(([, v]) => oikein(k, v)).length;
  return { ...Object.fromEntries(muut.map(([u, v]) => [u, oikein(k, v) ? PUOLIKAS : 0])), [k.uid]: muut.length ? pisteet(osui / muut.length, PUOLIKAS) : 0 };
}

export const porukka: GameMode<PorukkaState> = {
  id: 'porukka',
  minPlayers: 3,
  leiri: { pool: 'porukka', take: () => 999 },
  init: (ctx) => ({ pool: [...((ctx.questions.items ?? []) as PorukkaItem[])], kyselyt: {}, q: [], i: 0, maara: ctx.count, stage: 'start', arvaukset: {}, pisteet: {}, palat: ctx.apu?.palat ?? [] }),
  nextPhase(s, ctx) {
    if (s.stage === 'start') {
      s.stage = 'kysely';
      const uids = osallistujat(ctx);
      s.kyselyt = jaaKysymykset(s, ctx, uids);
      s.pool = [];
      (ctx.stats.kortit ??= []).push(...new Set(Object.values(s.kyselyt).flat().map((x) => x.id)));
      const secrets = Object.fromEntries(uids.map((u) => [u, { kysymykset: s.kyselyt[u].map((x) => ({ laji: x.laji, prompt: x.laji === 'moni' ? `Oletko ${x.prompt}?` : x.prompt, ...(x.options ? { options: x.options } : {}) })) }]));
      return vaihe('kysely', { kind: 'l-porukka-kysely', maara: Math.max(...uids.map((u) => s.kyselyt[u].length)), say: 'Vastatkaa puhelimesta kysymyksiin itsestänne.' }, { input: 'choice', audience: uids, secrets });
    }
    if (s.stage === 'arvaa') {
      s.stage = 'reveal';
      const k = s.q[s.i];
      return vaihe('reveal', { kind: 'l-porukka-reveal', index: s.i, total: s.q.length, ...k, arvaukset: s.arvaukset, pisteet: s.pisteet });
    }
    if (s.stage === 'reveal') s.i++;
    // poistuneesta pelaajasta ei kysytä
    while (s.q[s.i] && 'uid' in s.q[s.i] && !ctx.players[(s.q[s.i] as { uid: Uid }).uid]) s.i++;
    const k = s.q[s.i];
    if (!k) return 'round-end';
    s.stage = 'arvaa';
    s.arvaukset = {};
    const base = { index: s.i, total: s.q.length, laji: k.laji, prompt: k.prompt };
    const kaikki = osallistujat(ctx);
    if (k.laji === 'mita') return vaihe('arvaa', { kind: 'l-porukka-arvaa', ...base, uid: k.uid, options: k.options, say: `Mitä ruudulla näkyvä pelaaja vastasi? ${k.prompt}` }, { input: 'mc', audience: kaikki.filter((u) => u !== k.uid) });
    if (k.laji === 'moni') return vaihe('arvaa', { kind: 'l-porukka-arvaa', ...base, kaikki: k.kaikki, say: k.prompt }, { input: 'number', audience: kaikki });
    // kirjoittaja on mukana arvaajissa: muuten puuttuva nimi paljastaisi hänet
    return vaihe(
      'arvaa',
      { kind: 'l-porukka-arvaa', ...base, vastaus: k.vastaus, ehdokkaat: Object.keys(s.kyselyt).filter((u) => ctx.players[u]), say: `${k.prompt} Yksi vastaus näkyy ruudulla. Kuka vastasi näin?` },
      { input: 'vote', audience: kaikki, secrets: { [k.uid]: { oma: true } } },
    );
  },
  validateInput(s, phase, raw, p): Validation {
    if (phase.name === 'kysely') {
      const kysymykset = s.kyselyt[p.uid];
      const v = Array.isArray(raw) ? raw : null;
      if (!kysymykset || v?.length !== kysymykset.length) return hylkaa('invalid');
      const out: unknown[] = [];
      for (const [i, x] of kysymykset.entries()) {
        if (x.laji === 'valinta' && !valinta(v[i], x.options!.length).ok) return hylkaa('invalid');
        if (x.laji === 'moni' && typeof v[i] !== 'boolean') return hylkaa('invalid');
        if (x.laji === 'teksti') {
          // tyhjä = ei keksinyt mitään
          const t = v[i] === '' ? null : siisti(v[i], PORUKKA_TEKSTI);
          if (t && !t.ok) return t;
          out.push(t?.ok ? t.value : '');
        } else out.push(v[i]);
      }
      return hyvaksy(out);
    }
    const k = s.q[s.i];
    if (!k || phase.name !== 'arvaa') return hylkaa('no-input');
    if (k.laji === 'mita') return valinta(raw, k.options.length);
    if (k.laji === 'moni') return valinta(raw, k.kaikki + 1);
    return typeof raw === 'string' && s.kyselyt[raw] ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    const arvot = Object.fromEntries(Object.entries(inputs).map(([u, i]) => [u, i.value]));
    if (phase.name === 'kysely') s.q = teeVisa(s.kyselyt, arvot as Record<Uid, unknown[]>, s.maara, ctx.rng, osallistujat(ctx).some((u) => lapsena(ctx, u)));
    const k = s.q[s.i];
    if (phase.name !== 'arvaa' || !k) return { deltas: {} };
    s.arvaukset = arvot;
    s.pisteet = porukanPisteet(k, arvot);
    for (const [u, v] of Object.entries(arvot)) if (oikein(k, v) && !('uid' in k && k.uid === u)) teko(ctx, 'porukantuntija', u);
    return { deltas: { ...s.pisteet } };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.name === 'kysely') return (s.kyselyt[u] ?? []).map((x) => (x.laji === 'valinta' ? ctx.rng.int(x.options!.length) : x.laji === 'moni' ? ctx.rng.next() < 0.5 : (s.palat.length ? ctx.rng.pick(s.palat) : 'Kolme lokkia').slice(0, PORUKKA_TEKSTI)));
    const k = s.q[s.i];
    if (!k) return null;
    if (k.laji === 'mita') return ctx.rng.next() < 0.4 ? k.oikea : ctx.rng.int(k.options.length);
    if (k.laji === 'moni') return Math.max(0, Math.min(k.kaikki, k.oikea + ctx.rng.int(5) - 2));
    return ctx.rng.next() < 0.4 ? k.uid : ctx.rng.pick(Object.keys(s.kyselyt));
  }),
};
