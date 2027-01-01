import { teko } from '../../muistot.ts';
import type { GameMode, RoundContext, SanaItem, Uid } from '../../types.ts';
import { laskeAanet } from './luovat.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, kaikkiLaitteet, kierto, lapsena, osallistujat, TAYSI, vaihe, valinta } from './yhteiset.ts';

/**
 * Hukkasana. Kylänvanhin tietää salaisen sanan ja vastaa kysymyksiin puhelimestaan. Myös hukat ja tietäjä näkevät sanan:
 * tietäjä auttaa kylää paljastamatta itseään ja hukat johtavat harhaan. Kylänvanhimmallakin on salainen rooli.
 * Jos sana löytyy ajoissa, hukat voivat vielä voittaa löytämällä tietäjän. Jos ei löydy, kylä voi vielä löytää hukan.
 */
export type Hukkarooli = 'hukka' | 'tietaja' | 'kylalainen';

/** Aikaa kysyä. Jos mukana on lapsi, minuutti enemmän. */
export const HUKKA_MS = { adults: 240_000, kids: 300_000 };
/** Näistä kylänvanhin valitsee sanan. */
export const HUKKA_SANOJA = 3;
export const hukkia = (pelaajia: number): number => (pelaajia >= 12 ? 3 : pelaajia >= 7 ? 2 : 1);

/** Kylänvanhimman vastaukset: yksi kirjain vastausta kohti, jotta viimeisimmän voi perua. */
export const HUKKA_VASTAUKSET = { k: 'Kyllä', e: 'Ei', h: 'Ehkä', l: 'Lähellä!', c: 'Kaukana' } as const;
export type HukkaVastaus = keyof typeof HUKKA_VASTAUKSET;
export interface HukkaKysely {
  /** vastaukset järjestyksessä */
  s: string;
  /** joku sanoi oikean sanan */
  o?: boolean;
}
export const lueKysely = (raw: unknown): HukkaKysely => {
  const x = raw as HukkaKysely | null | undefined;
  return x && typeof x === 'object' && typeof x.s === 'string' && /^[kehlc]{0,300}$/.test(x.s) ? { s: x.s, o: x.o === true } : { s: '', o: false };
};

export const HUKKA_SANOO = {
  valinta: 'Kylänvanhin valitsee nyt salaisen sanan.',
  rooli: 'Katsokaa roolinne puhelimesta. Älkää näyttäkö sitä muille!',
  kysely: 'Kysykää kylänvanhimmalta kysymyksiä, joihin voi vastata kyllä tai ei.',
  hukat: 'Sana löytyi! Nyt hukka etsii tietäjää.',
  aanestys: 'Aika loppui! Kuka on hukka?',
  kyla: 'Kylä voitti!',
  hukka: 'Hukka voitti!',
  useaHukka: 'Hukat voittivat!',
} as const;

interface HukkaState {
  pool: SanaItem[];
  n: number;
  i: number;
  stage: 'start' | 'valinta' | 'rooli' | 'kysely' | 'hukat' | 'aanestys' | 'reveal';
  vanhin: Uid;
  sanat: SanaItem[];
  sana: SanaItem | null;
  roolit: Record<Uid, Hukkarooli>;
  kysymyksia: number;
  loytyi: boolean;
  aanet: Record<Uid, Uid[]>;
  voitto: 'kyla' | 'hukat';
}

const hukat = (s: HukkaState, ctx: RoundContext) => Object.keys(s.roolit).filter((u) => s.roolit[u] === 'hukka' && ctx.players[u]);

export const hukkasana: GameMode<HukkaState> = {
  id: 'hukkasana',
  minPlayers: 4,
  leiri: { pool: 'sanat', take: (n) => n * HUKKA_SANOJA },
  init: (ctx) => ({
    pool: [...((ctx.questions.items ?? []) as SanaItem[])], n: ctx.count, i: -1, stage: 'start', vanhin: '', sanat: [], sana: null, roolit: {}, kysymyksia: 0, loytyi: false, aanet: {}, voitto: 'kyla',
  }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.n, vanhin: s.vanhin, hukkia: Object.values(s.roolit).filter((r) => r === 'hukka').length });
    const sana = () => ({ text: s.sana!.text, pic: s.sana!.pic });
    // sanan näkevät kylänvanhin, hukat ja tietäjä
    const kortit = () =>
      Object.fromEntries(
        Object.entries(s.roolit).map(([u, rooli]) => [u, { rooli, ...(rooli !== 'kylalainen' || u === s.vanhin ? { sana: sana() } : {}), ...(rooli === 'hukka' ? { kaverit: hukat(s, ctx).filter((x) => x !== u) } : {}) }]),
      );
    if (s.stage === 'valinta') {
      s.stage = 'rooli';
      return vaihe('rooli', { kind: 'l-hukka-rooli', ...base(), say: HUKKA_SANOO.rooli }, { input: 'ready', audience: osallistujat(ctx), secrets: kortit() });
    }
    if (s.stage === 'rooli') {
      s.stage = 'kysely';
      const ms = osallistujat(ctx).some((u) => lapsena(ctx, u)) ? HUKKA_MS.kids : HUKKA_MS.adults;
      return vaihe('kysely', { kind: 'l-hukka-kysely', ...base(), say: HUKKA_SANOO.kysely }, { input: 'choice', audience: [s.vanhin], ms, secrets: kortit() });
    }
    if (s.stage === 'kysely') {
      const julkinen = { ...base(), sana: sana(), kysymyksia: s.kysymyksia };
      if (s.loytyi) {
        s.stage = 'hukat';
        return vaihe('hukat', { kind: 'l-hukka-hukat', ...julkinen, hukat: hukat(s, ctx), say: HUKKA_SANOO.hukat }, { input: 'vote', audience: hukat(s, ctx), secrets: kortit() });
      }
      s.stage = 'aanestys';
      return vaihe('aanestys', { kind: 'l-hukka-aanestys', ...julkinen, say: HUKKA_SANOO.aanestys }, { input: 'vote', audience: osallistujat(ctx), secrets: kortit() });
    }
    if (s.stage === 'hukat' || s.stage === 'aanestys') {
      s.stage = 'reveal';
      const roolit = Object.fromEntries(Object.entries(s.roolit).filter(([u]) => ctx.players[u]));
      return vaihe('reveal', { kind: 'l-hukka-reveal', ...base(), sana: sana(), loytyi: s.loytyi, voitto: s.voitto, roolit, aanet: s.aanet, say: s.voitto === 'kyla' ? HUKKA_SANOO.kyla : base().hukkia > 1 ? HUKKA_SANOO.useaHukka : HUKKA_SANOO.hukka });
    }
    const uids = kaikkiLaitteet(ctx);
    if (++s.i >= s.n || uids.length < 4 || !s.pool.length) return 'round-end';
    s.stage = 'valinta';
    s.vanhin = kierto(ctx, s.i);
    s.sanat = s.pool.splice(0, HUKKA_SANOJA);
    s.sana = s.sanat[0];
    // puhdas arvonta kaikille, myös kylänvanhimmalle: kukaan ei ole varmasti syytön
    const jono = ctx.rng.shuffle(osallistujat(ctx).filter((u) => ctx.players[u].connected));
    const n = hukkia(jono.length);
    s.roolit = Object.fromEntries(osallistujat(ctx).map((u) => [u, 'kylalainen' as Hukkarooli]));
    jono.forEach((u, k) => { s.roolit[u] = k < n ? 'hukka' : k === n ? 'tietaja' : 'kylalainen'; });
    s.kysymyksia = 0;
    s.loytyi = false;
    s.aanet = {};
    return vaihe('valinta', { kind: 'l-hukka-valinta', ...base(), say: HUKKA_SANOO.valinta }, { input: 'mc', audience: [s.vanhin], secrets: { [s.vanhin]: { sanat: s.sanat.map(({ text, pic }) => ({ text, pic })) } } });
  },
  validateInput(s, phase, raw, p, ctx) {
    if (phase.input === 'mc') return valinta(raw, s.sanat.length);
    if (phase.input === 'ready') return raw === true ? hyvaksy(true) : hylkaa('invalid');
    if (phase.input === 'choice') {
      const x = raw as HukkaKysely | null;
      return x && typeof x === 'object' && typeof x.s === 'string' && /^[kehlc]{0,300}$/.test(x.s) ? hyvaksy(lueKysely(raw)) : hylkaa('invalid');
    }
    if (phase.input === 'vote') {
      if (raw === p.uid) return hylkaa('self-vote');
      if (typeof raw !== 'string' || !ctx.players[raw]?.team || !s.roolit[raw]) return hylkaa('invalid');
      // hukat etsivät tietäjää, joten toinen hukka ei käy
      return phase.name === 'hukat' && s.roolit[raw] === 'hukka' ? hylkaa('invalid') : hyvaksy(raw);
    }
    return hylkaa('no-input');
  },
  kesken: (_s, phase, value) => phase.name === 'kysely' && !lueKysely(value).o,
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'valinta') {
      const v = arvo(inputs, s.vanhin);
      s.sana = typeof v === 'number' ? s.sanat[v] : ctx.rng.pick(s.sanat);
    }
    if (phase.name === 'kysely') {
      const k = lueKysely(arvo(inputs, s.vanhin));
      s.loytyi = !!k.o;
      s.kysymyksia = k.s.length;
    }
    if (phase.name !== 'hukat' && phase.name !== 'aanestys') return { deltas: {} };
    s.aanet = laskeAanet(inputs);
    const aania = (u: Uid) => s.aanet[u]?.length ?? 0;
    const joukko = hukat(s, ctx);
    if (phase.name === 'hukat') {
      // hukkien pitää olla samaa mieltä: muuten kaksi hukkaa saisi kaksi arvausta
      const osui = Object.keys(s.aanet).some((u) => s.roolit[u] === 'tietaja' && aania(u) * 2 > Object.keys(inputs).length);
      s.voitto = osui ? 'hukat' : 'kyla';
    } else {
      const eniten = Math.max(0, ...Object.keys(s.aanet).map(aania));
      s.voitto = eniten > 0 && joukko.some((u) => aania(u) === eniten) ? 'kyla' : 'hukat';
      for (const u of joukko) for (const x of s.aanet[u] ?? []) if (s.roolit[x] !== 'hukka') teko(ctx, 'salapoliisi', x);
      if (s.voitto === 'hukat') for (const u of joukko) teko(ctx, 'pokerinaama', u);
    }
    const voittajat = kaikkiLaitteet(ctx).filter((u) => s.roolit[u] && (s.roolit[u] === 'hukka') === (s.voitto === 'hukat'));
    return { deltas: Object.fromEntries(voittajat.map((u) => [u, TAYSI])) };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.input === 'ready') return true;
    if (p.input === 'mc') return ctx.rng.int(s.sanat.length);
    if (p.input === 'choice') return { s: 'keekhel', o: true };
    const muut = osallistujat(ctx).filter((x) => x !== u && s.roolit[x] && !(p.name === 'hukat' && s.roolit[x] === 'hukka'));
    const tosi = muut.find((x) => s.roolit[x] === (p.name === 'hukat' ? 'tietaja' : 'hukka'));
    if (tosi && ctx.rng.next() < 0.35) return tosi;
    return muut.length ? ctx.rng.pick(muut) : null;
  }),
};
