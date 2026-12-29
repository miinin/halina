import { teko } from '../../muistot.ts';
import type { GameMode, KarttaItem, Kuva, LahinItem, LevelQuestion, Rng, RoundInit, RoundContext, SuurennusItem, Uid, VisaItem } from '../../types.ts';
import { createRng, isInt } from '../../util.ts';
import { mittaa, taitotasot, TASO_ENINTAAN } from './taito.ts';
import {
  arvo, bottiavain, hylkaa, hyvaksy, lahipisteet, lapsena, laitteet, leiri, mukana, osallistujat, osuus, pisteet, PUOLIKAS, sekoita, TAYSI, vuorossa,
  tehtavanTulos, tulosrivit, vaihe, valinta, vastaukset, type LeiriTulos,
} from './yhteiset.ts';

// ---------- Harakka vei! ----------

/**
 * Harakan temput: vie yhden, vie kaksi, vaihtaa yhden tavaran toiseen tai siirtää yhden tyhjään paikkaan.
 * Vaihdossa ja siirrossa muut tavarat pysyvät paikoillaan, muuten pöytä sekoitetaan.
 */
export type HarakkaLaji = 'vie' | 'kaksi' | 'vaihto' | 'siirto';
interface HarakkaPoyta {
  laji: HarakkaLaji;
  /** null = tyhjä paikka pöydällä */
  items: (Kuva | null)[];
  after: (Kuva | null)[];
  options: Kuva[];
  missing: number;
}
const HARAKKA_KYSYMYS: Record<HarakkaLaji, string> = {
  vie: 'Mikä katosi?',
  kaksi: 'Mitkä kaksi katosivat?',
  vaihto: 'Mikä on uusi?',
  siirto: 'Mikä vaihtoi paikkaa?',
};
/** Kaksi tavaraa yhtenä vaihtoehtona: molemmat kuvat vierekkäin. */
const pari = (a: Kuva, b: Kuva): Kuva => ({ e: `${a.e} ${b.e}`, n: `${a.n} ja ${b.n.toLocaleLowerCase('fi')}` });

function teePoyta(laji: HarakkaLaji, items: Kuva[], pool: Kuva[], rng: Rng): HarakkaPoyta {
  const [a, b, ...muut] = rng.shuffle(items);
  const valmis = (alku: (Kuva | null)[], after: (Kuva | null)[], oikea: Kuva, harhat: Kuva[]): HarakkaPoyta => {
    const options = rng.shuffle([oikea, ...harhat]);
    return { laji, items: alku, after, options, missing: options.indexOf(oikea) };
  };
  if (laji === 'kaksi') {
    // harhoissa on toinen oikein ja toinen väärin: kumpikin pitää muistaa
    const [x, y] = pool.splice(0, 2);
    return valmis(items, rng.shuffle(items.filter((k) => k !== a && k !== b)), pari(a, b), [pari(a, x), pari(y, b), pari(x, y)]);
  }
  if (laji === 'vaihto') {
    const uusi = pool.shift()!;
    return valmis(items, items.map((k) => (k === a ? uusi : k)), uusi, [b, muut[0], muut[1]]);
  }
  if (laji === 'siirto') {
    const alku: (Kuva | null)[] = [...items];
    alku.splice(rng.int(items.length + 1), 0, null);
    return valmis(alku, alku.map((k) => (k === a ? null : (k ?? a))), a, [b, muut[0], muut[1]]);
  }
  // harhat eivät olleet pöydällä, joten vastausta ei voi päätellä jäljellä olevista
  return valmis(items, rng.shuffle(items.filter((k) => k !== a)), a, pool.splice(0, 3));
}
interface HarakkaState {
  /** katetut pöydät: seuraava katetaan vasta, kun edellisen tulos tiedetään */
  q: HarakkaPoyta[];
  /** pöytiä kaikkiaan */
  n: number;
  pool: Kuva[];
  temput: HarakkaLaji[];
  i: number;
  stage: 'start' | 'look' | 'ask' | 'reveal';
  vastaukset?: Record<Uid, unknown>;
  putki?: Record<string, number>;
  tulos: LeiriTulos[];
}
/** Katseluaika: 6 tavaraa 10 s, 8 tavaraa 12 s ja sekunti lisää jokaista tavaraa kohti. */
export const harakanAika = (tavaroita: number) => (tavaroita + 4) * 1000;
/** Pöydällä on 6, 8, 10… tavaraa ja lisäksi muutama enemmän tai vähemmän sen mukaan, miten edelliset menivät. */
const poytaKoko = (i: number, taso = 0) => Math.max(5, Math.min(6 + i * 2 + taso, 14));
/** Lapset ja aikuiset katsovat samaa pöytää: taso on paikalla olevien ikäryhmien keskiarvo. */
function poydanTaso(ctx: RoundContext): number {
  const t = taitotasot(ctx, 'muisti');
  const uids = osallistujat(ctx);
  const tasot = [...(uids.some((u) => lapsena(ctx, u)) ? [t.kids] : []), ...(uids.some((u) => !lapsena(ctx, u)) ? [t.adults] : [])];
  return tasot.length ? Math.round(tasot.reduce((a, b) => a + b, 0) / tasot.length) : 0;
}

export const harakka: GameMode<HarakkaState> = {
  id: 'harakka',
  minPlayers: 2,
  leiri: { pool: 'esineet', take: (n) => Array.from({ length: n }, (_, i) => poytaKoko(i, TASO_ENINTAAN) + 3).reduce((a, b) => a + b, 0) },
  init(ctx) {
    const pool = [...((ctx.questions.items ?? []) as Kuva[])];
    // ensin tuttu temppu, sitten muut vaihtelevassa järjestyksessä
    return { q: [], n: pool.length < 9 ? 0 : ctx.count, pool, temput: ctx.rng.shuffle<HarakkaLaji>(['kaksi', 'vaihto', 'siirto']), i: 0, stage: 'start', tulos: [] };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    // ennen päivitystä aloitetussa pelissä kaikki pöydät on katettu alussa
    s.n ??= s.q.length;
    if (s.i >= s.n) return 'round-end';
    if (s.i >= s.q.length) {
      const items = s.pool.splice(0, Math.min(poytaKoko(s.i, poydanTaso(ctx)), s.pool.length - 3));
      s.q.push(teePoyta(s.i % 4 ? s.temput[(s.i % 4) - 1] : 'vie', items, s.pool, ctx.rng));
      // jos tavarat uhkaavat loppua, vanhimmat palaavat jonon perään
      if (s.pool.length < poytaKoko(s.i + 1, TASO_ENINTAAN) + 3) s.pool.push(...items);
    }
    const t = s.q[s.i];
    const base = { index: s.i, total: s.n, laji: t.laji };
    if (s.stage === 'start' || s.stage === 'reveal') {
      s.stage = 'look';
      return vaihe('look', { kind: 'l-harakka-look', ...base, items: t.items }, { ms: harakanAika(t.items.filter(Boolean).length) });
    }
    if (s.stage === 'look') {
      s.stage = 'ask';
      return vaihe('ask', { kind: 'l-harakka-ask', ...base, items: t.after, options: t.options, kysymys: HARAKKA_KYSYMYS[t.laji], say: HARAKKA_KYSYMYS[t.laji] }, { input: 'mc' });
    }
    s.stage = 'reveal';
    return vaihe('reveal', { kind: 'l-harakka-reveal', ...base, options: t.options, correct: t.missing, vastaukset: s.vastaukset ?? {}, kysymys: HARAKKA_KYSYMYS[t.laji], tulos: s.tulos });
  },
  validateInput: (s, phase, raw) => (phase.input === 'mc' ? valinta(raw, s.q[s.i].options.length) : hylkaa('no-input')),
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'ask') {
      s.vastaukset = vastaukset(inputs);
      for (const t of mukana(ctx)) teamDeltas[t.id] = pisteet(osuus(ctx, t.id, (u) => arvo(inputs, u) === s.q[s.i].missing));
      for (const u of Object.keys(inputs)) if (arvo(inputs, u) === s.q[s.i].missing) teko(ctx, 'haukansilma', u);
      mittaa(ctx, 'muisti', Object.keys(inputs), (u) => arvo(inputs, u) === s.q[s.i].missing);
      s.tulos = tehtavanTulos(ctx, 'harakka', s, teamDeltas);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, _p, _u, ctx) => (ctx.rng.next() < 0.6 ? s.q[s.i].missing : ctx.rng.int(4))),
};

// ---------- yhteinen: kysymys kahdella tasolla ----------

export interface Tasokysymys {
  id: string;
  topic: string;
  vaikeus?: VisaItem['vaikeus'];
  kids: LevelQuestion;
  adults: LevelQuestion;
}
const julkinen = (q: LevelQuestion) => ({ star: q.star, prompt: q.prompt, options: q.options, ...(q.pics ? { pics: q.pics } : {}) });
export const tasot = (q: Tasokysymys) => ({ topic: q.topic, kids: julkinen(q.kids), adults: julkinen(q.adults) });
export const omaKysymys = (ctx: RoundContext, q: Tasokysymys, uid: Uid) => q[lapsena(ctx, uid) ? 'kids' : 'adults'];
/**
 * Lapsen vaihtoehdot ovat aina samassa, kysymyksestä lasketussa järjestyksessä: kysymys ja vaihtoehdot luetaan ääneen
 * valmiiksi tehdyllä kertojan äänellä, joten järjestyksen pitää olla tiedossa etukäteen.
 */
export const lapsenJarjestys = (q: LevelQuestion): LevelQuestion => sekoita(q, createRng({ rngState: [...q.prompt].reduce((a, x) => (Math.imul(a, 31) + x.codePointAt(0)!) >>> 0, 7) }));
/** Kysymys ja vaihtoehdot niin kuin ne luetaan lapselle */
export const lapsenKysymys = (q: Pick<LevelQuestion, 'prompt' | 'options'>): string => `${q.prompt} ${q.options.slice(0, -1).join(', ')} vai ${q.options.at(-1)}?`;
/** Kysymys luetaan vain niille, jotka ovat mukana. */
export const puhu = (ctx: RoundContext, q: Tasokysymys) => {
  const uids = Object.keys(ctx.players);
  const lapsille = uids.some((u) => lapsena(ctx, u)) ? `Lapset: ${lapsenKysymys(q.kids)}` : '';
  const aikuisille = uids.some((u) => !lapsena(ctx, u)) ? `Aikuiset: ${q.adults.prompt}` : '';
  return [lapsille, aikuisille].filter(Boolean).join(' ');
};
/** Näin monta kysymystä kulkee mukana varalla: niistä valitaan sopivan vaikea, kun edellisten tulos tiedetään. */
export const VARALLA = 24;
export interface Kysymysjono {
  q: Tasokysymys[];
  vara: Tasokysymys[];
  i: number;
}
export function valmistele(ctx: RoundInit): Kysymysjono {
  const kaikki = ((ctx.questions.items ?? []) as VisaItem[]).map((v): Tasokysymys => ({
    id: v.id ?? '', topic: v.topic, ...(v.vaikeus ? { vaikeus: v.vaikeus } : {}), kids: lapsenJarjestys(v.kids), adults: sekoita(v.adults, ctx.rng),
  }));
  return { q: kaikki.slice(0, ctx.count), vara: kaikki.slice(ctx.count), i: -1 };
}
/**
 * Vuorossa oleva kysymys. Tavallisella tasolla kysytään jonon seuraava; muuten varalla olevista valitaan helpompi tai
 * vaikeampi. Aikuisten loistovuoro (vanhemmat tai isovanhemmat) ei vaihdu ja sama aihe ei mielellään toistu.
 */
export function kysymys(s: Kysymysjono, ctx: RoundContext): Tasokysymys {
  const uids = osallistujat(ctx);
  const t = taitotasot(ctx, 'tieto');
  const kids = uids.some((u) => lapsena(ctx, u)) ? t.kids : 0;
  const adults = uids.some((u) => !lapsena(ctx, u)) ? t.adults : 0;
  const nyt = s.q[s.i];
  if ((kids || adults) && s.vara?.length) {
    const aiheet = new Set(s.q.slice(0, s.i).map((x) => x.topic));
    const sopii = (x: Tasokysymys) =>
      kids * (x.vaikeus?.kids ?? 2) + adults * (x.vaikeus?.adults ?? 2) + (x.kids.star === nyt.kids.star ? 0.5 : 0) - (aiheet.has(x.topic) ? 1 : 0);
    const paras = s.vara.filter((x) => x.adults.star === nyt.adults.star).reduce((a, b) => (sopii(b) > sopii(a) ? b : a), nyt);
    if (paras !== nyt) {
      s.vara[s.vara.indexOf(paras)] = nyt;
      s.q[s.i] = paras;
    }
  }
  // varalle jääneitä ei ole nähty, joten kysytyt kirjataan itse
  (ctx.stats.kortit ??= []).push(s.q[s.i].id);
  return s.q[s.i];
}

// ---------- Sukupolvien visa ----------

interface VisaState extends Kysymysjono {
  stage: 'question' | 'reveal';
  vastaukset?: Record<Uid, unknown>;
  putki?: Record<string, number>;
  tulos: LeiriTulos[];
}
export const tasovisa: GameMode<VisaState> = {
  id: 'tasovisa',
  minPlayers: 2,
  leiri: { pool: 'visa', take: (n) => n + VARALLA },
  init: (ctx) => ({ ...valmistele(ctx), stage: 'reveal', tulos: [] }),
  nextPhase(s, ctx) {
    if (s.stage === 'question') {
      s.stage = 'reveal';
      const q = s.q[s.i];
      return vaihe('reveal', {
        kind: 'l-visa-reveal', index: s.i, total: s.q.length, ...tasot(q), correct: { kids: q.kids.correct, adults: q.adults.correct }, vastaukset: s.vastaukset ?? {}, tulos: s.tulos,
      });
    }
    if (++s.i >= s.q.length) return 'round-end';
    s.stage = 'question';
    const q = kysymys(s, ctx);
    return vaihe('question', { kind: 'l-visa-question', index: s.i, total: s.q.length, ...tasot(q), say: puhu(ctx, q) }, { input: 'mc' });
  },
  validateInput: (s, phase, raw, p, ctx) => (phase.input === 'mc' ? valinta(raw, omaKysymys(ctx, s.q[s.i], p.uid).options.length) : hylkaa('no-input')),
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'question') {
      s.vastaukset = vastaukset(inputs);
      const q = s.q[s.i];
      const oikein = (u: Uid) => arvo(inputs, u) === omaKysymys(ctx, q, u).correct;
      const notes: Record<string, string> = {};
      for (const u of Object.keys(inputs)) if (oikein(u)) teko(ctx, 'tietopankki', u);
      mittaa(ctx, 'tieto', Object.keys(inputs), oikein);
      for (const t of mukana(ctx)) teamDeltas[t.id] = pisteet(osuus(ctx, t.id, oikein));
      const aikuiset = mukana(ctx).filter((t) => t.level === 'adults');
      if (aikuiset.length && aikuiset.every((t) => !teamDeltas[t.id])) {
        for (const t of mukana(ctx)) {
          if (t.level === 'kids' && teamDeltas[t.id]) {
            teamDeltas[t.id] += PUOLIKAS;
            notes[t.id] = 'Aikuiset eivät tienneet: lisäpisteet!';
          }
        }
      }
      s.tulos = tehtavanTulos(ctx, 'tasovisa', s, teamDeltas, notes);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, _p, u, ctx) => {
    const q = omaKysymys(ctx, s.q[s.i], u);
    return ctx.rng.next() < 0.65 ? q.correct : ctx.rng.int(q.options.length);
  }),
};

// ---------- Suurennuslasi ----------

/** Kuva loittonee tasaisesti tämän ajan. Mitä aiemmin oikea vastaus lukitaan, sitä enemmän pisteitä. */
export const SUURENNUS_MS = 24_000;
export const SUURENNUS_PISTEET = { alku: 100, loppu: 20 };
/** Lukitun oikean vastauksen pisteet: alussa 100, lopussa 20, kymmenen pisteen portain. */
export function suurennusPisteet(ms: number, kesto: number): number {
  const osuus = kesto > 0 ? Math.min(1, Math.max(0, ms / kesto)) : 0;
  const { alku, loppu } = SUURENNUS_PISTEET;
  return Math.max(loppu, Math.round((alku - (alku - loppu) * osuus) / 10) * 10);
}
interface SuurennusState {
  q: { e: string; kuva?: string; options: Kuva[]; correct: number; kohta: [number, number] }[];
  i: number;
  stage: 'start' | 'look' | 'reveal';
  lukittu: Record<Uid, { n: number; pisteet: number }>;
  putki?: Record<string, number>;
  tulos: LeiriTulos[];
}
export const suurennus: GameMode<SuurennusState> = {
  id: 'suurennus',
  minPlayers: 2,
  leiri: { pool: 'suurennus', take: (n) => n },
  init: (ctx) => ({
    q: ((ctx.questions.items ?? []) as SuurennusItem[]).slice(0, ctx.count).map((x) => {
      const oikea = { e: x.e, n: x.n };
      const options = ctx.rng.shuffle([oikea, ...x.harhat]);
      return { e: x.e, ...(x.kuva ? { kuva: x.kuva } : {}), options, correct: options.indexOf(oikea), kohta: [38 + ctx.rng.int(25), 38 + ctx.rng.int(25)] as [number, number] };
    }),
    i: 0, stage: 'start', lukittu: {}, tulos: [],
  }),
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    if (s.i >= s.q.length) return 'round-end';
    const q = s.q[s.i];
    const base = { index: s.i, total: s.q.length, e: q.e, ...(q.kuva ? { kuva: q.kuva } : {}), kohta: q.kohta, options: q.options };
    if (s.stage !== 'look') {
      s.lukittu = {};
      s.stage = 'look';
      const katsojat = osallistujat(ctx);
      return vaihe('look', { kind: 'l-suurennus', ...base, say: 'Mikä kuvassa on?' }, { input: 'mc', audience: katsojat, ms: SUURENNUS_MS });
    }
    s.stage = 'reveal';
    const deltas: Record<string, number> = {};
    for (const t of mukana(ctx)) {
      const omat = laitteet(ctx, t.id);
      const summa = omat.reduce((a, u) => a + (s.lukittu[u]?.n === q.correct ? s.lukittu[u].pisteet : 0), 0);
      deltas[t.id] = pisteet(summa / omat.length / TAYSI);
    }
    s.tulos = tehtavanTulos(ctx, 'suurennus', s, deltas);
    return vaihe('reveal', { kind: 'l-suurennus-reveal', ...base, correct: q.correct, lukitukset: s.lukittu, tulos: s.tulos });
  },
  validateInput: (s, phase, raw) => (phase.input === 'mc' ? valinta(raw, s.q[s.i].options.length) : hylkaa('no-input')),
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'look') {
      for (const [u, i] of Object.entries(inputs)) {
        s.lukittu[u] = { n: i.value as number, pisteet: suurennusPisteet(i.ms, phase.durationMs) };
        if (i.value === s.q[s.i].correct) teko(ctx, 'salamasilma', u);
      }
    }
    // pisteet annetaan paljastuksen päätteeksi, jolloin ne on jo näytetty
    return { deltas: {}, teamDeltas: phase.name === 'reveal' ? Object.fromEntries(s.tulos.map((r) => [r.team, r.points])) : {} };
  },
  answerKey: bottiavain((s, _p, _u, ctx) => (ctx.rng.next() < 0.6 ? s.q[s.i].correct : ctx.rng.int(s.q[s.i].options.length))),
};

// ---------- Kartalla ----------

/** Kartan mittakaava: tällä etäisyydellä (km) pisteet putoavat noin kolmasosaan. */
export const KARTTA_KM: Record<string, number> = { suomi: 150, maailma: 2000 };
export function etaisyysKm(a: [number, number], b: [number, number]): number {
  const r = Math.PI / 180;
  const dLat = (b[1] - a[1]) * r;
  const dLon = (b[0] - a[0]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
}
interface KarttaState {
  q: (KarttaItem & { alueet: [number, number][] })[];
  i: number;
  stage: 'question' | 'reveal';
  merkit: { uid: Uid; team: string; at: [number, number]; km: number }[];
  putki?: Record<string, number>;
  tulos: LeiriTulos[];
}
export const kartta: GameMode<KarttaState> = {
  id: 'kartta',
  minPlayers: 2,
  leiri: { pool: 'kartta', take: () => 999 },
  init(ctx) {
    const pool = (ctx.questions.items ?? []) as KarttaItem[];
    const q = pool.slice(0, ctx.count).map((x) => {
      // Lasten apu: kolme aluetta, joista yksi on oikea. Harhat ovat saman kartan kaukaisia paikkoja.
      const raja = (KARTTA_KM[x.map] ?? 1000) * 1.4;
      const alueet: [number, number][] = [[x.lon, x.lat]];
      for (const y of ctx.rng.shuffle(pool)) {
        if (alueet.length === 3) break;
        if (y.map === x.map && alueet.every((a) => etaisyysKm(a, [y.lon, y.lat]) > raja)) alueet.push([y.lon, y.lat]);
      }
      return { ...x, alueet: ctx.rng.shuffle(alueet) };
    });
    return { q, i: -1, stage: 'reveal', merkit: [], tulos: [] };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'question') {
      s.stage = 'reveal';
      const q = s.q[s.i];
      return vaihe('reveal', {
        kind: 'l-kartta-reveal', index: s.i, total: s.q.length, map: q.map, name: q.name, pic: q.pic, at: [q.lon, q.lat],
        merkit: s.merkit, tulos: s.tulos,
      });
    }
    if (++s.i >= s.q.length) return 'round-end';
    s.stage = 'question';
    const q = s.q[s.i];
    const lapset = Object.keys(ctx.players).filter((u) => lapsena(ctx, u));
    return vaihe(
      'question',
      { kind: 'l-kartta-question', index: s.i, total: s.q.length, map: q.map, name: q.name, pic: q.pic, say: `Missä on ${q.name}?` },
      { input: 'point', secrets: Object.fromEntries(lapset.map((u) => [u, { alueet: q.alueet }])) },
    );
  },
  validateInput: (_s, phase, raw) =>
    phase.input === 'point' && Array.isArray(raw) && raw.length === 2 && raw.every((n) => typeof n === 'number' && Number.isFinite(n)) && Math.abs(raw[0]) <= 180 && Math.abs(raw[1]) <= 90
      ? hyvaksy(raw)
      : hylkaa('invalid'),
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'question') {
      const q = s.q[s.i];
      s.merkit = Object.entries(inputs)
        .filter(([u]) => ctx.players[u]?.team)
        .map(([uid, i]) => ({ uid, team: ctx.players[uid].team!, at: i.value as [number, number], km: Math.round(etaisyysKm(i.value as [number, number], [q.lon, q.lat])) }));
      const notes: Record<string, string> = {};
      // kierroksen lähin merkki
      const lahinKm = Math.min(...s.merkit.map((m) => m.km));
      for (const m of s.merkit) if (m.km === lahinKm) teko(ctx, 'karttamestari', m.uid);
      for (const t of mukana(ctx)) {
        const omat = s.merkit.filter((m) => m.team === t.id);
        const summa = omat.reduce((a, m) => a + Math.exp(-m.km / (KARTTA_KM[q.map] ?? 1000)), 0);
        teamDeltas[t.id] = Math.round((TAYSI * summa) / Math.max(omat.length, laitteet(ctx, t.id).length));
        if (omat.length) notes[t.id] = `lähin ${Math.min(...omat.map((m) => m.km)).toLocaleString('fi-FI')} km`;
      }
      s.tulos = tehtavanTulos(ctx, 'kartta', s, teamDeltas, notes);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, _p, u, ctx) => {
    const q = s.q[s.i];
    if (lapsena(ctx, u)) return ctx.rng.next() < 0.65 ? [q.lon, q.lat] : ctx.rng.pick(q.alueet);
    const d = (KARTTA_KM[q.map] ?? 1000) / 70;
    return [Math.max(-179, Math.min(179, q.lon + (ctx.rng.next() - 0.5) * d * 1.6)), Math.max(-85, Math.min(85, q.lat + (ctx.rng.next() - 0.5) * d))];
  }),
};

// ---------- Lähimmäs ----------

interface LahinState {
  q: LahinItem[];
  i: number;
  stage: 'guess' | 'bet' | 'reveal';
  arvaukset: { uid: Uid; n: number }[];
  vedot: Record<Uid, Uid>;
  /** tiimeittäin pisteet arvauksista; annetaan vasta veikkauksen jälkeen, etteivät ne paljasta lukua */
  pisteet: Record<string, number>;
  putki?: Record<string, number>;
  tulos: LeiriTulos[];
}

/**
 * Lasten haarukka: neljäsosa aikuisten asteikosta, pyöreät rajat ja oikea vastaus jossain sen sisällä
 * (ei aina keskellä). Näin lapset arvaavat paljon pienemmältä väliltä.
 */
export function lastenHaarukka(answer: number, max: number, rng: Rng): [number, number] {
  const leveys = Math.max(4, Math.max(max, answer) / 4);
  const askel = 10 ** Math.max(0, Math.floor(Math.log10(leveys / 4)));
  const w = Math.ceil(leveys / askel) * askel;
  let ala = Math.floor((answer - w * (0.2 + rng.next() * 0.6)) / askel) * askel;
  ala = Math.max(0, Math.min(ala, Math.floor(answer / askel) * askel));
  let yla = ala + w;
  if (yla < answer) {
    yla = Math.ceil(answer / askel) * askel;
    ala = Math.max(0, yla - w);
  }
  return [ala, yla];
}
/** Lukuarvauksen pisteet: ero suhteessa oikeaan lukuun, joten isot ja pienet luvut ovat yhtä vaikeita. Pienille luvuille on oma alaraja. */
export const lahinPisteet = (n: number, q: Pick<LahinItem, 'answer' | 'max'>): number => lahipisteet(n - q.answer, Math.max(q.answer, q.max / 4, 1));
/** Oikea veikkaus lähimmästä arvaajasta */
export const VEIKKAUS = 50;
function lahimmat(s: LahinState): Uid[] {
  const a = s.q[s.i].answer;
  const min = Math.min(...s.arvaukset.map((x) => Math.abs(x.n - a)));
  return s.arvaukset.filter((x) => Math.abs(x.n - a) === min).map((x) => x.uid);
}
export const lahin: GameMode<LahinState> = {
  id: 'lahin',
  minPlayers: 2,
  leiri: { pool: 'lahin', take: (n) => n },
  init: (ctx) => ({ q: ((ctx.questions.items ?? []) as LahinItem[]).slice(0, ctx.count), i: -1, stage: 'reveal', arvaukset: [], vedot: {}, pisteet: {}, tulos: [] }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.q.length, prompt: s.q[s.i].prompt, unit: s.q[s.i].unit });
    if (s.stage === 'guess' && s.arvaukset.length > 1) {
      s.stage = 'bet';
      // luvut pysyvät piilossa: järjestyskään ei saa paljastaa niitä
      const arvaajat = s.arvaukset.map((x) => x.uid).sort();
      return vaihe('bet', { kind: 'l-lahin-bet', ...base(), arvaajat, say: 'Kuka arvasi lähimmäksi?' }, { input: 'bet' });
    }
    if (s.stage === 'bet' || s.stage === 'guess') {
      s.stage = 'reveal';
      const a = s.q[s.i].answer;
      const lahella = Object.fromEntries(s.arvaukset.map((x) => [x.uid, lahinPisteet(x.n, s.q[s.i])]));
      return vaihe('reveal', { kind: 'l-lahin-reveal', ...base(), arvaukset: s.arvaukset, lahella, answer: a, lahimmat: lahimmat(s), vedot: s.vedot, tulos: s.tulos });
    }
    if (++s.i >= s.q.length) return 'round-end';
    s.stage = 'guess';
    s.arvaukset = [];
    s.vedot = {};
    s.pisteet = {};
    const q = s.q[s.i];
    const lapset = Object.keys(ctx.players).filter((u) => lapsena(ctx, u));
    const haarukka = lapset.length ? lastenHaarukka(q.answer, q.max, ctx.rng) : null;
    return vaihe(
      'guess',
      { kind: 'l-lahin-guess', ...base(), max: q.max, lapsilla: !!haarukka, say: q.prompt },
      { input: 'number', ...(haarukka ? { secrets: Object.fromEntries(lapset.map((u) => [u, { haarukka }])) } : {}) },
    );
  },
  validateInput(s, phase, raw) {
    if (phase.input === 'number') return isInt(raw) && raw >= 0 && raw <= 1e9 ? hyvaksy(raw) : hylkaa('invalid');
    if (phase.input === 'bet') return s.arvaukset.some((a) => a.uid === raw) ? hyvaksy(raw) : hylkaa('invalid');
    return hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'guess') {
      s.arvaukset = Object.entries(inputs).map(([uid, i]) => ({ uid, n: i.value as number })).sort((a, b) => a.n - b.n || (a.uid < b.uid ? -1 : 1));
      const q = s.q[s.i];
      const notes: Record<string, string> = {};
      for (const t of mukana(ctx)) {
        const omat = laitteet(ctx, t.id);
        const summa = omat.reduce((a, u) => a + (inputs[u] ? lahinPisteet(inputs[u].value as number, q) : 0), 0);
        s.pisteet[t.id] = Math.round(summa / omat.length);
        notes[t.id] = 'arvauksesta';
      }
      if (s.arvaukset.length > 1) for (const u of lahimmat(s)) teko(ctx, 'nappituntuma', u);
      // jos veikkausvaihetta ei tule, pisteet tulevat jo tästä
      if (s.arvaukset.length < 2) {
        Object.assign(teamDeltas, s.pisteet);
        s.tulos = tehtavanTulos(ctx, 'lahin', s, teamDeltas, notes);
      }
    }
    if (phase.name === 'bet') {
      s.vedot = Object.fromEntries(Object.entries(inputs).map(([u, i]) => [u, i.value as Uid]));
      const voittajat = lahimmat(s);
      const notes: Record<string, string> = {};
      for (const t of mukana(ctx)) {
        const veto = Math.round(VEIKKAUS * osuus(ctx, t.id, (u) => voittajat.includes(s.vedot[u])));
        teamDeltas[t.id] = (s.pisteet[t.id] ?? 0) + veto;
        notes[t.id] = veto ? `arvaus ${s.pisteet[t.id] ?? 0} + veikkaus ${veto}` : `arvaus ${s.pisteet[t.id] ?? 0}`;
      }
      s.tulos = tehtavanTulos(ctx, 'lahin', s, teamDeltas, notes);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.name === 'bet') return ctx.rng.next() < 0.4 ? lahimmat(s)[0] : ctx.rng.pick(s.arvaukset).uid;
    const h = p.secrets?.[u]?.haarukka as [number, number] | undefined;
    if (h) return Math.round(h[0] + (h[1] - h[0]) * ctx.rng.next());
    return Math.max(0, Math.round(s.q[s.i].answer * (0.5 + ctx.rng.next())));
  }),
};
