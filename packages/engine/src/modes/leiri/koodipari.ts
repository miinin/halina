import { teko } from '../../muistot.ts';
import type { GameMode, RoundContext, SanaItem, Uid } from '../../types.ts';
import { isInt } from '../../util.ts';
import { laskeAanet, siisti } from './luovat.ts';
import type { PuoliId } from './sanapelit.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, lapsena, muotoile, osallistujat, samaSana, vaihe } from './yhteiset.ts';

/**
 * Koodipari: Koodinimet yhteispelinä (esikuva Codenames Duet). Pelaajat ovat kahdella puolella samaa pöytää, ja kummallakin
 * puolella on oma karttansa samoista korteista. Puolet antavat vihjeitä vuorotellen, ja arvaus tarkistetaan aina vihjeen
 * antaneen puolen kartasta. Voitto tulee, kun kaikki vihreät on löydetty.
 *
 * Alkuperäisessä on 25 korttia: 9 vihreää ja 3 mustaa kummallekin, 15 löydettävää ja 9 vuoroa. Pöydässämme on 20 korttia,
 * joten luvut on pienennetty samassa suhteessa. Yksi vuoro on lisätty, koska lapset pelaavat mukana.
 */
export type PariLaji = 'oma' | 'ei' | 'musta';
export type PariTulos = 'voitto' | 'musta' | 'virhe';
export interface PariKortti {
  text: string;
  pic: string;
  kuva?: string;
  loydetty: boolean;
  /** puoli on arvannut tätä ja osunut ohi: se ei voi arvata korttia uudelleen, mutta toinen puoli voi */
  ohi: Record<PuoliId, boolean>;
  /** vasta lopussa: löytyikö kortti jommankumman kartalta */
  laji?: PariLaji;
}
export const PARI_KORTTEJA = 20;
export const PARI_VUOROJA = 8;
/** korttien parit: [a-puolen kartta, b-puolen kartta, montako] */
const JAKO: [PariLaji, PariLaji, number][] = [
  ['oma', 'oma', 2], ['oma', 'musta', 1], ['musta', 'oma', 1], ['musta', 'musta', 1], ['oma', 'ei', 4], ['ei', 'oma', 4], ['ei', 'ei', 7],
];
/** löydettäviä yhteensä: kummallakin 7, joista 2 on yhteisiä */
export const PARI_LOYDETTAVIA = 12;

interface PariState {
  /** sanat; samanniminen kenttä kuin muissa peleissä, jotta aikuisten sisältö suodattuu, jos lapsi liittyy kesken */
  pool: SanaItem[];
  kuvat: SanaItem[];
  n: number;
  i: number;
  stage: 'start' | 'valinta' | 'vihje' | 'arvaa' | 'reveal';
  kuvina: boolean;
  lauta: (Omit<PariKortti, 'laji'> & Record<PuoliId, PariLaji>)[];
  puolet: Record<PuoliId, Uid[]>;
  antajat: Record<PuoliId, Uid>;
  annettu: Record<Uid, number>;
  /** puoli, jonka kartasta arvataan: se antaa vihjeen */
  vuoro: PuoliId;
  vuoroja: number;
  /** vuorot loppuivat: vihjeitä ei enää anneta, ja yksikin virhe päättää pelin */
  rutistus: boolean;
  vihje: { s: string; n: number } | null;
  /** tällä kierroksella kirjoitetut vihjeet puolittain: aiempien avulla saa arvata myöhemminkin */
  vihjeet: Record<PuoliId, { s: string; n: number }[]>;
  /** oikeita arvauksia tällä vuorolla */
  osumia: number;
  /** sama vuoro jatkuu */
  jatkuu: boolean;
  viime: { text: string; laji: PariLaji } | null;
  tulos: PariTulos | null;
  /** loppurutistuksen ohje on jo luettu */
  ohjattu: boolean;
  /** loppuun pelatut kierrokset ja niissä yhteensä löydetyt */
  pelattu: number;
  yhteensa: number;
}
const PUOLET = ['a', 'b'] as const;
const toinen = (p: PuoliId): PuoliId => (p === 'a' ? 'b' : 'a');
/** Puolen kartalla vielä löytämättä olevat. */
const jaljella = (s: PariState, p: PuoliId) => s.lauta.filter((k) => k[p] === 'oma' && !k.loydetty).length;
const loydetty = (s: PariState) => s.lauta.filter((k) => k.loydetty).length;
const voiArvata = (s: PariState, i: number, arvaaja: PuoliId) => !!s.lauta[i] && !s.lauta[i].loydetty && !s.lauta[i].ohi[arvaaja];

/** Laitteet kahteen puoleen: aikuiset ja lapset jakautuvat tasan, ja kummallakin puolella on aikuinen, jos aikuisia on kaksi. */
function jaaPari(ctx: RoundContext): Record<PuoliId, Uid[]> {
  const kaikki = osallistujat(ctx);
  // nukkuvat puhelimet viimeisiksi: kummallakin puolella on silloin joku hereillä
  const jono = [false, true].flatMap((nukkuu) => [false, true].flatMap((lapsi) => ctx.rng.shuffle(kaikki.filter((u) => !ctx.players[u].connected === nukkuu && lapsena(ctx, u) === lapsi))));
  return { a: jono.filter((_, i) => i % 2 === 0), b: jono.filter((_, i) => i % 2 === 1) };
}

export const koodipari: GameMode<PariState> = {
  id: 'koodipari',
  minPlayers: 2,
  leiri: { pool: 'sanat', take: (n) => n * PARI_KORTTEJA, lisa: 'koodikuvat' },
  init: (ctx) => ({
    pool: [...((ctx.questions.items ?? []) as SanaItem[])], kuvat: ((ctx.questions.lisa ?? []) as SanaItem[]).filter((x) => x.kuva), n: ctx.count, i: -1, stage: 'start', kuvina: false, lauta: [],
    puolet: { a: [], b: [] }, antajat: { a: '', b: '' }, annettu: {}, vuoro: 'a', vuoroja: 0, rutistus: false, vihje: null, vihjeet: { a: [], b: [] }, osumia: 0, jatkuu: false, viime: null, tulos: null, ohjattu: false, pelattu: 0, yhteensa: 0,
  }),
  nextPhase(s, ctx) {
    /** Lähteneet pois ja kesken tulleet pienemmälle puolelle. Palauttaa false, jos peliä ei voi jatkaa. */
    const paivitaPuolet = () => {
      const kaikki = osallistujat(ctx);
      for (const p of PUOLET) s.puolet[p] = s.puolet[p].filter((u) => kaikki.includes(u));
      const pienempi = (): PuoliId => (s.puolet.b.length < s.puolet.a.length ? 'b' : 'a');
      for (const u of kaikki) if (!s.puolet.a.includes(u) && !s.puolet.b.includes(u)) s.puolet[pienempi()].push(u);
      const p = pienempi();
      if (!s.puolet[p].length && s.puolet[toinen(p)].length > 1) s.puolet[p].push(s.puolet[toinen(p)].pop()!);
      for (const q of PUOLET) {
        // sama vihjeen antaja koko kierroksen ajan; nukahtanutta puhelinta odotetaan
        if (s.puolet[q].includes(s.antajat[q])) continue;
        const omat = [...s.puolet[q].filter((u) => !lapsena(ctx, u)), ...s.puolet[q].filter((u) => lapsena(ctx, u))];
        const vahiten = Math.min(...omat.map((u) => s.annettu[u] ?? 0));
        const uusi = omat.find((u) => (s.annettu[u] ?? 0) === vahiten) ?? '';
        if (uusi) s.annettu[uusi] = vahiten + 1;
        s.antajat[q] = uusi;
      }
      return !!s.puolet.a.length && !!s.puolet.b.length;
    };
    const base = (loppu = false) => ({
      ...(s.kuvina ? { kuvina: true } : {}), index: s.i, total: s.n, puolet: s.puolet, antajat: s.antajat, vuoro: s.vuoro, vuoroja: s.vuoroja, kaikkiVuorot: PARI_VUOROJA, rutistus: s.rutistus, viime: s.viime, vihjeet: s.vihjeet,
      loydetty: loydetty(s), kaikki: PARI_LOYDETTAVIA,
      // toisen puolen tilanteesta kerrotaan vain, onko se valmis: jäljellä oleva määrä olisi vihje
      valmis: { a: !jaljella(s, 'a'), b: !jaljella(s, 'b') },
      lauta: s.lauta.map((k): PariKortti => ({
        text: k.text, pic: k.pic, ...(k.kuva ? { kuva: k.kuva } : {}), loydetty: k.loydetty, ohi: k.ohi,
        ...(loppu ? { laji: k.a === 'oma' || k.b === 'oma' ? 'oma' : k.a === 'musta' || k.b === 'musta' ? 'musta' : 'ei' } : {}),
      })),
    });
    const kartat = () => Object.fromEntries(PUOLET.flatMap((p) => s.puolet[p].map((u) => [u, { kartta: s.lauta.map((k) => k[p]) }])));
    const arvausvaihe = (eka: boolean) => {
      s.stage = 'arvaa';
      s.jatkuu = false;
      const say = !eka ? '' : s.rutistus ? 'Vuorot loppuivat. Nyt arvataan ilman vihjeitä, ja yksikin virhe päättää pelin.' : s.vihje?.s ? 'Lukekaa vihje ääneen!' : 'Kuunnelkaa vihje!';
      return vaihe('arvaa', { kind: 'l-pari-arvaa', ...base(), vihje: s.rutistus ? null : s.vihje, osumia: s.osumia, say }, { input: 'choice', audience: s.puolet[toinen(s.vuoro)], secrets: kartat() });
    };

    if (s.stage === 'start' && s.kuvat.length >= PARI_KORTTEJA && s.pool.length >= PARI_KORTTEJA) {
      s.stage = 'valinta';
      return vaihe('valinta', { kind: 'l-pari-valinta', say: 'Pelataanko sanoilla vai kuvilla? Äänestäkää puhelimella.' }, { input: 'choice' });
    }
    if (s.tulos && s.stage !== 'reveal') {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-pari-reveal', ...base(true), loppu: s.tulos });
    }
    if (s.stage === 'vihje' || s.stage === 'arvaa') {
      if (!paivitaPuolet()) return 'round-end';
      if (s.jatkuu) return arvausvaihe(s.stage === 'vihje');
    } else {
      const varasto = s.kuvina ? s.kuvat : s.pool;
      if (++s.i >= s.n || varasto.length < PARI_KORTTEJA) return 'round-end';
      s.puolet = jaaPari(ctx);
      s.antajat = { a: '', b: '' };
      if (!paivitaPuolet()) return 'round-end';
      const kortit = varasto.splice(0, PARI_KORTTEJA);
      // kuvia on rajallisesti: samat tulevat uudelleen vasta, kun uudet loppuvat
      if (s.kuvina) varasto.push(...kortit);
      (ctx.stats.kortit ??= []).push(...kortit.map((x) => x.id));
      const lajit = ctx.rng.shuffle(JAKO.flatMap(([a, b, n]) => Array.from({ length: n }, () => ({ a, b }))));
      s.lauta = ctx.rng.shuffle(kortit).map((x, j) => ({ text: x.text, pic: x.pic, ...(x.kuva ? { kuva: x.kuva } : {}), ...lajit[j], loydetty: false, ohi: { a: false, b: false } }));
      Object.assign(s, { vihjeet: { a: [], b: [] }, vuoro: s.i % 2 ? 'b' : 'a', vuoroja: PARI_VUOROJA, rutistus: false, ohjattu: false, viime: null, tulos: null, jatkuu: false } satisfies Partial<PariState>);
    }
    s.vihje = null;
    s.osumia = 0;
    if (s.rutistus) {
      const eka = !s.ohjattu;
      s.ohjattu = true;
      return arvausvaihe(eka);
    }
    s.stage = 'vihje';
    return vaihe('vihje', { kind: 'l-pari-vihje', ...base() }, { input: 'combo', audience: [s.antajat[s.vuoro]], secrets: kartat() });
  },
  validateInput(s, phase, raw) {
    if (phase.name === 'valinta') return raw === 'sanat' || raw === 'kuvat' ? hyvaksy(raw) : hylkaa('invalid');
    if (phase.input === 'combo') {
      const v = raw as { s?: unknown; n?: unknown } | null;
      if (!v || typeof v !== 'object' || !isInt(v.n) || v.n < 1 || v.n > 9 || typeof v.s !== 'string') return hylkaa('invalid');
      // tyhjä sana = vihje sanotaan ääneen
      if (!v.s.trim()) return hyvaksy({ s: '', n: v.n });
      const t = siisti(v.s, 30);
      if (!t.ok) return t;
      const vihje = muotoile(t.value as string);
      return !s.kuvina && s.lauta.some((k) => !k.loydetty && samaSana(k.text, vihje)) ? hylkaa('used') : hyvaksy({ s: vihje, n: v.n });
    }
    if (phase.input !== 'choice') return hylkaa('no-input');
    // vuoron saa lopettaa vasta yhden oikean arvauksen jälkeen, kuten alkuperäisessä
    if (raw === 'ohi') return s.osumia > 0 && !s.rutistus ? hyvaksy(raw) : hylkaa('invalid');
    return typeof raw === 'string' && /^\d{1,2}$/.test(raw) && voiArvata(s, Number(raw), toinen(s.vuoro)) ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    const aanet = () => {
      const a = laskeAanet(inputs);
      const max = Math.max(0, ...Object.values(a).map((x) => x.length));
      return Object.keys(a).filter((x) => a[x].length === max);
    };
    if (phase.name === 'valinta') s.kuvina = !(aanet().length === 1 && aanet()[0] === 'sanat');
    if (phase.name === 'vihje') {
      s.vihje = (arvo(inputs, s.antajat[s.vuoro]) as PariState['vihje'] | undefined) ?? null;
      s.jatkuu = !!s.vihje;
      if (s.vihje?.s) s.vihjeet[s.vuoro] = [...s.vihjeet[s.vuoro], s.vihje];
      s.viime = null;
    }
    const arvaaja = toinen(s.vuoro);
    const paataVuoro = () => {
      s.jatkuu = false;
      s.vuoroja--;
      // puoli, jonka kaikki kortit on löydetty, ei enää anna vihjeitä
      if (jaljella(s, arvaaja)) s.vuoro = arvaaja;
      if (s.vuoroja <= 0) s.rutistus = true;
    };
    // vetäjä ohitti vihjeen: vuoro kuluu. Jos antaja lähti pelistä, sama vuoro jatkuu uudella antajalla.
    if (phase.name === 'vihje' && !s.vihje && ctx.players[s.antajat[s.vuoro]]) paataVuoro();
    if (phase.name !== 'arvaa') return { deltas: {} };

    const karki = aanet();
    const valinta = karki.length ? ctx.rng.pick(karki) : 'ohi';
    let vuoroLoppui = valinta === 'ohi';
    if (valinta === 'ohi') {
      s.viime = null;
      // rutistus ohitettiin ilman arvausta, vaikka arvaajia on: peli päättyy tähän
      if (s.rutistus && s.puolet[arvaaja].some((u) => ctx.players[u])) s.tulos = 'virhe';
    } else {
      const k = s.lauta[Number(valinta)];
      const laji = k[s.vuoro];
      s.viime = { text: k.text, laji };
      if (laji === 'oma') {
        k.loydetty = true;
        s.osumia++;
        if (!s.rutistus) teko(ctx, 'vihjemestari', s.antajat[s.vuoro]);
        if (loydetty(s) === PARI_LOYDETTAVIA) s.tulos = 'voitto';
        else if (s.rutistus) { if (jaljella(s, arvaaja)) s.vuoro = arvaaja; }
        else vuoroLoppui = !jaljella(s, s.vuoro);
      } else if (laji === 'musta') s.tulos = 'musta';
      else {
        k.ohi = { ...k.ohi, [arvaaja]: true };
        if (s.rutistus) s.tulos = 'virhe';
        vuoroLoppui = true;
      }
    }
    if (s.tulos) {
      s.yhteensa += loydetty(s);
      s.pelattu++;
      return { deltas: {} };
    }
    s.jatkuu = !s.rutistus && !vuoroLoppui;
    if (!s.rutistus && vuoroLoppui) paataVuoro();
    return { deltas: {} };
  },
  yhteistulos: (s) => ({ n: s.yhteensa, max: Math.max(1, s.pelattu) * PARI_LOYDETTAVIA }),
  answerKey: bottiavain((s, p, _u, ctx) => {
    if (p.name === 'valinta') return ctx.rng.pick(['sanat', 'kuvat']);
    if (p.input === 'combo') return { s: ctx.rng.pick(['Kesäloma', 'Mummola', 'Kiireinen', 'Pehmeä', 'Hankala'].filter((x) => !s.lauta.some((k) => samaSana(k.text, x)))), n: 1 + ctx.rng.int(3) };
    const sallitut = s.lauta.map((k, i) => ({ k, i })).filter(({ i }) => voiArvata(s, i, toinen(s.vuoro)));
    const omat = sallitut.filter(({ k }) => k[s.vuoro] === 'oma');
    if (s.osumia > 1 && !s.rutistus && ctx.rng.next() < 0.4) return 'ohi';
    return String((ctx.rng.next() < 0.75 && omat.length ? omat[0] : ctx.rng.pick(sallitut)).i);
  }),
};
