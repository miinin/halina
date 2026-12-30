import { teko } from '../../muistot.ts';
import type { GameMode, RoundContext, Uid } from '../../types.ts';
import { isInt } from '../../util.ts';
import { juoksuaiheet, lapsenAihe, type Juoksuaihe } from './juoksu.ts';
import { ARKKUJA, julkinenKoe, KAAPPEJA, kelpaaKokeeseen, kokeenOhje, kokeenTulokset, MITATTAVAT, PIILOT, riittaako, uusiKoe, type Koe, type Koetilanne } from './kokeet.ts';
import { mittaa, taitotasot } from './taito.ts';
import { kysymys, omaKysymys, puhu, tasot, VARALLA, valmistele, type Kysymysjono } from './tieto.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, lapsena, laitteet, mukana, pisteet, tulosrivit, vaihe, valinta, vastaukset, vuorossa, type LeiriTulos } from './yhteiset.ts';

/**
 * Kummitusmökki. Kummitus haluaa leikkiä, eikä päästäisi vieraita vielä kotiin. Mökissä kuljetaan huoneesta toiseen: joka
 * toisessa on kysymys ja joka toisessa kummituksen leikki (kokeet.ts), jota kaikki leikkivät yhtä aikaa. Sääntö on aina
 * sama: tiimi onnistuu, kun ainakin puolet sen laitteista onnistuu. Onnistuneet valitsevat salaa 1–3 askelta: saman määrän
 * valinneet kuulee kummitus, ja ne jäävät paikalleen. Ainoa onnistunut tiimi etenee rauhassa kolme. Kukaan ei palaa
 * taaksepäin. Viimeisen huoneen jälkeen ulko-ovi aukeaa ja alkaa loppujuoksu: joka kierroksella päätetään kolmesta
 * vaihtoehdosta, sopivatko ne aiheeseen ja jokainen oikea on askel. Kärki näkee vaihtoehdoista vain kaksi, joten perässä
 * tulevat voivat saada sen kiinni. Ensimmäisenä ulos päässyt voittaa.
 */
export const maali = (huoneita: number) => Math.max(8, huoneita + 4);
/** Näin kauas ovesta huoneiden aikana korkeintaan pääsee: ovi on vielä lukossa. */
export const LUKKO = 3;
/** Loppujuoksu päättyy viimeistään tämän jälkeen, jos kukaan ei ole vielä ulkona. */
const JUOKSUJA = 6;
/** Ainoa onnistunut tiimi etenee tämän verran ilman valintaa. */
export const RAUHASSA = 3;
const kysymyksia = (huoneita: number) => Math.ceil(huoneita / 2);
/** Onnistuneet eivät mene lukitun oven ohi. */
const askella = (s: KummitusState, t: string, n: number) => {
  s.pos[t] = Math.min(s.maali - LUKKO, (s.pos[t] ?? 0) + n);
};

export interface KummitusState extends Kysymysjono {
  maali: number;
  huoneita: number;
  /** vuorossa oleva huone, 0 = ensimmäinen */
  huone: number;
  stage: 'start' | 'question' | 'reveal' | 'koe' | 'koe-reveal' | 'askel' | 'askel-reveal' | 'ovi' | 'juoksu' | 'juoksu-reveal' | 'end';
  pos: Record<string, number>;
  /** onnistuneet tiimit: ne valitsevat askeleet */
  oikein: string[];
  /** tiimit, jotka kummitus sai kiinni: ne jäävät paikalleen */
  jaivat: string[];
  /** laitteet, jotka onnistuivat itse */
  tiesivat: Uid[];
  /** ainoa onnistunut tiimi */
  yksin: string | null;
  /** tiimi → laite, jonka valinta ratkaisee tasatilanteen (kiertää tiimin laitteiden kesken) */
  valitsijat: Record<string, Uid>;
  /** tiimi → valittu askelmäärä (1–3) */
  valinnat: Record<string, number>;
  /** tiimi → montako askelta se oikeasti eteni (sama valinta kuin toisella = 0) */
  liikkui: Record<string, number>;
  koe: Koe | null;
  /** jo nähdyt leikit, sanat ja viestit */
  kaytetyt: string[];
  /** laite → sen vastaus viimeisimpään kysymykseen, leikkiin tai aiheeseen, paljastusta varten */
  vastaukset: Record<Uid, unknown>;
  aiheet: { kids: Juoksuaihe; adults: Juoksuaihe }[];
  juoksu: number;
  /** ainoa kärjessä oleva tiimi näkee vain kaksi vaihtoehtoa */
  karki: string | null;
  tulos: LeiriTulos[];
}

const laitteita = (ctx: RoundContext, tiimit: string[]): Uid[] => Object.values(ctx.players).filter((p) => p.team && tiimit.includes(p.team)).map((p) => p.uid);
const montako = (s: KummitusState, ctx: RoundContext, u: Uid) => (ctx.players[u]?.team === s.karki ? 2 : 3);
/** Vastaus on bittikartta: 1 = ensimmäinen sopii, 2 = toinen, 4 = kolmas. */
const osumia = (a: Juoksuaihe, raw: unknown, n: number): number => (isInt(raw) ? a.oikein.slice(0, n).filter((x, i) => x === !!(raw & (1 << i))).length : 0);
const aiheesta = ({ prompt, items }: Juoksuaihe) => ({ prompt, items });

/** Kaikki leikkivät. `yhteydessa`: vain ne, joiden puhelin on hereillä. */
const tilanne = (ctx: RoundContext, yhteydessa = false): Koetilanne => ({
  tiimit: Object.fromEntries(mukana(ctx).map((t) => [t.id, yhteydessa ? laitteet(ctx, t.id) : laitteita(ctx, [t.id])])),
  lapsi: (u) => lapsena(ctx, u),
  taso: taitotasot(ctx, 'muisti'),
});

/** Huoneen tulos: ketkä onnistuivat. Jos onnistuneita on yksi, se etenee saman tien. */
function ratkaise(s: KummitusState, onnistuneet: string[], tiimit: string[]) {
  s.oikein = onnistuneet;
  s.jaivat = tiimit.filter((t) => !onnistuneet.includes(t));
  s.valinnat = {};
  s.liikkui = {};
  s.yksin = onnistuneet.length === 1 ? onnistuneet[0] : null;
  if (!s.yksin) return;
  const ennen = s.pos[s.yksin] ?? 0;
  askella(s, s.yksin, RAUHASSA);
  s.liikkui[s.yksin] = s.pos[s.yksin] - ennen;
}

export const kummitus: GameMode<KummitusState> = {
  id: 'kummitus',
  minPlayers: 2,
  leiri: { pool: 'visa', take: (n) => kysymyksia(n) + VARALLA },
  init(ctx) {
    const jono = valmistele({ ...ctx, count: kysymyksia(ctx.count) });
    const huoneita = jono.q.length ? ctx.count : 0;
    return {
      ...jono, maali: maali(huoneita), huoneita, huone: -1, stage: 'start', pos: Object.fromEntries(mukana(ctx).map((t) => [t.id, 0])),
      oikein: [], jaivat: [], tiesivat: [], yksin: null, valitsijat: {}, valinnat: {}, liikkui: {}, koe: null, kaytetyt: [], vastaukset: {},
      aiheet: juoksuaiheet(ctx.rng, JUOKSUJA), juoksu: -1, karki: null, tulos: [],
    };
  },
  nextPhase(s, ctx) {
    // `index` ja `total` kertovat huoneen: ne näkyvät ruudun ylälaidassa
    const base = { pos: { ...s.pos }, maali: s.maali };
    const huone = () => ({ ...base, index: s.huone, total: s.huoneita });
    const tulos = { oikein: s.oikein, jaivat: s.jaivat, tiesivat: s.tiesivat, yksin: s.yksin, liikkui: s.liikkui, vastaukset: s.vastaukset };
    if (s.stage === 'question') {
      s.stage = 'reveal';
      const q = s.q[s.i];
      return vaihe('reveal', { kind: 'l-visa-reveal', kummitus: true, ...tasot(q), correct: { kids: q.kids.correct, adults: q.adults.correct }, ...huone(), ...tulos });
    }
    if (s.stage === 'koe') {
      s.stage = 'koe-reveal';
      return vaihe('koe-reveal', { kind: 'l-koe-reveal', koe: s.koe, ...huone(), ...tulos });
    }
    if (s.stage === 'askel') {
      s.stage = 'askel-reveal';
      return vaihe('askel-reveal', { kind: 'l-askel-reveal', ...huone(), valinnat: s.valinnat, liikkui: s.liikkui, jaivat: s.oikein.filter((t) => !s.liikkui[t]) });
    }
    if ((s.stage === 'reveal' || s.stage === 'koe-reveal') && s.oikein.length > 1) {
      // onnistuneiden tiimien kaikki laitteet valitsevat salaa 1–3 askelta; enemmistö päättää
      s.stage = 'askel';
      s.valitsijat = {};
      for (const t of s.oikein) {
        const u = vuorossa(ctx, t, s.huone);
        if (u) s.valitsijat[t] = u;
      }
      return vaihe(
        'askel',
        { kind: 'l-askel', ...huone(), oikein: s.oikein, valitsijat: s.valitsijat, options: ['1', '2', '3'], say: 'Montako askelta otatte? Yksi, kaksi vai kolme?' },
        { input: 'mc', audience: laitteita(ctx, s.oikein) },
      );
    }
    if (s.stage === 'end') return 'round-end';
    const juoksussa = s.stage === 'ovi' || s.stage === 'juoksu-reveal';
    if (s.stage === 'juoksu') {
      s.stage = 'juoksu-reveal';
      const a = s.aiheet[s.juoksu];
      return vaihe('juoksu-reveal', { kind: 'l-juoksu-reveal', ...base, kierros: s.juoksu + 1, karki: s.karki, kids: a.kids, adults: a.adults, liikkui: s.liikkui, vastaukset: s.vastaukset });
    }
    if (juoksussa && (Object.values(s.pos).some((p) => p >= s.maali) || s.juoksu + 1 >= s.aiheet.length)) {
      s.stage = 'end';
      const paras = Math.max(...Object.values(s.pos));
      const voittajat = Object.keys(s.pos).filter((t) => s.pos[t] === paras);
      const ulkona = paras >= s.maali;
      s.tulos = tulosrivit(ctx, Object.fromEntries(Object.entries(s.pos).map(([t, p]) => [t, voittajat.includes(t) ? 300 : pisteet(p / s.maali, 200)])));
      return vaihe('end', { kind: 'l-pako-loppu', ...base, voittajat, ulkona, tulos: s.tulos });
    }
    if (juoksussa) {
      s.stage = 'juoksu';
      s.juoksu++;
      const paras = Math.max(...Object.values(s.pos));
      const karjessa = Object.keys(s.pos).filter((t) => s.pos[t] === paras);
      s.karki = karjessa.length === 1 && Object.keys(s.pos).length > 1 ? karjessa[0] : null;
      const a = s.aiheet[s.juoksu];
      const uids = laitteita(ctx, Object.keys(s.pos));
      const say = [uids.some((u) => lapsena(ctx, u)) ? `Lapset: ${lapsenAihe(a.kids)}` : '', uids.some((u) => !lapsena(ctx, u)) ? `Aikuiset: ${a.adults.prompt}` : ''].filter(Boolean).join(' ');
      return vaihe('juoksu', { kind: 'l-juoksu', ...base, kierros: s.juoksu + 1, karki: s.karki, kids: aiheesta(a.kids), adults: aiheesta(a.adults), say }, { input: 'mc' });
    }
    // seuraava huone
    s.huone++;
    if (s.huone >= s.huoneita) {
      s.stage = 'ovi';
      return vaihe('ovi', { kind: 'l-ovi', ...base, say: 'Ulko-ovi aukesi! Juoskaa!' });
    }
    if (s.huone % 2 === 0 && s.i + 1 < s.q.length) {
      s.stage = 'question';
      s.i++;
      const q = kysymys(s, ctx);
      return vaihe('question', { kind: 'l-visa-question', kummitus: true, ...tasot(q), ...huone(), say: puhu(ctx, q) }, { input: 'mc' });
    }
    s.stage = 'koe';
    const k = (s.koe = uusiKoe(ctx.rng, s.kaytetyt, tilanne(ctx)));
    const uids = laitteita(ctx, Object.keys(s.pos));
    const lapsia = uids.some((u) => lapsena(ctx, u));
    const aikuisia = uids.some((u) => !lapsena(ctx, u));
    const o = kokeenOhje(k);
    const say = o.yhdessa ?? [lapsia ? `Lapset: ${o.kids}` : '', aikuisia ? `Aikuiset: ${o.adults}` : ''].filter(Boolean).join(' ');
    return vaihe('koe', { kind: 'l-koe', ...julkinenKoe(k), ...huone(), lapsia, aikuisia, say }, { input: 'mc', audience: uids });
  },
  validateInput(s, phase, raw, p, ctx) {
    if (!phase.input) return hylkaa('no-input');
    if (phase.name === 'question') return valinta(raw, omaKysymys(ctx, s.q[s.i], p.uid).options.length);
    if (phase.name === 'askel') return valinta(raw, 3);
    if (phase.name === 'juoksu') return valinta(raw, 1 << montako(s, ctx, p.uid));
    return kelpaaKokeeseen(s.koe!, raw, lapsena(ctx, p.uid)) ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'question' || phase.name === 'koe' || phase.name === 'juoksu') s.vastaukset = vastaukset(inputs);
    const tiimit = mukana(ctx).map((t) => t.id);
    if (phase.name === 'question') {
      const q = s.q[s.i];
      s.tiesivat = Object.keys(inputs).filter((u) => arvo(inputs, u) === omaKysymys(ctx, q, u).correct);
      for (const u of s.tiesivat) teko(ctx, 'tietopankki', u);
      mittaa(ctx, 'tieto', Object.keys(inputs), (u) => s.tiesivat.includes(u));
      ratkaise(s, tiimit.filter((t) => riittaako(laitteet(ctx, t).filter((u) => s.tiesivat.includes(u)).length, laitteet(ctx, t).length)), tiimit);
    }
    if (phase.name === 'koe') {
      const x = kokeenTulokset(s.koe!, (u) => arvo(inputs, u), tilanne(ctx, true));
      s.tiesivat = x.laitteet;
      ratkaise(s, x.tiimit, tiimit);
      if (MITATTAVAT.includes(s.koe!.laji)) mittaa(ctx, 'muisti', Object.keys(inputs), (u) => s.tiesivat.includes(u));
    }
    if (phase.name === 'askel') {
      // tiimin enemmistö päättää; tasatilanteessa vuorossa olevan laitteen valinta, muuten pienin. Ilman vastauksia yksi askel.
      for (const t of s.oikein) {
        const aanet = [0, 0, 0];
        for (const u of laitteet(ctx, t)) {
          const v = arvo(inputs, u);
          if (typeof v === 'number' && v >= 0 && v < 3) aanet[v]++;
        }
        const max = Math.max(...aanet);
        const parhaat = [0, 1, 2].filter((k) => aanet[k] === max);
        const ratkaisija = arvo(inputs, s.valitsijat[t] ?? '');
        const k = max === 0 ? 0 : typeof ratkaisija === 'number' && parhaat.includes(ratkaisija) ? ratkaisija : parhaat[0];
        s.valinnat[t] = k + 1;
      }
      // saman määrän valinneet tiimit kuulee kummitus: ne jäävät paikalleen
      for (const t of s.oikein) {
        const sama = s.oikein.some((x) => x !== t && s.valinnat[x] === s.valinnat[t]);
        s.liikkui[t] = sama ? 0 : s.valinnat[t];
        askella(s, t, s.liikkui[t]);
      }
    }
    if (phase.name === 'juoksu') {
      s.liikkui = {};
      const a = s.aiheet[s.juoksu];
      for (const t of mukana(ctx)) {
        const d = laitteet(ctx, t.id);
        const summa = d.reduce((n, u) => n + osumia(a[lapsena(ctx, u) ? 'kids' : 'adults'], arvo(inputs, u), montako(s, ctx, u)), 0);
        s.liikkui[t.id] = Math.round(summa / d.length);
        s.pos[t.id] = Math.min(s.maali, (s.pos[t.id] ?? 0) + s.liikkui[t.id]);
      }
    }
    return { deltas: {}, teamDeltas: phase.name === 'end' ? Object.fromEntries(s.tulos.map((r) => [r.team, r.points])) : {} };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    const { rng } = ctx;
    const lapsi = lapsena(ctx, u);
    const ika = lapsi ? 'kids' : 'adults';
    if (p.name === 'askel') return rng.int(3);
    if (p.name === 'juoksu') {
      const n = montako(s, ctx, u);
      return s.aiheet[s.juoksu][ika].oikein.slice(0, n).reduce((a, x, i) => a + ((rng.next() < 0.75 ? x : !x) ? 1 << i : 0), 0);
    }
    if (p.name === 'koe') {
      const k = s.koe!;
      const osaa = rng.next() < 0.6;
      const arvotut = (n: number, maara: number) => rng.shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, maara);
      switch (k.laji) {
        case 'arkku': return lapsi ? (osaa ? k.loppu[0] : rng.int(ARKKUJA)) : osaa ? [...k.loppu] : arvotut(ARKKUJA, 2);
        case 'polku': return (osaa ? k.jono : arvotut(9, 9)).slice(0, k.pituus[ika]);
        case 'lepakot': case 'juhlat': return osaa ? k.oikea[ika] : rng.pick(k.vaihtoehdot[ika]);
        case 'kaapit': return lapsi ? (osaa ? k.oikea.kids : rng.int(KAAPPEJA)) : osaa ? [...k.oikea.adults] : arvotut(KAAPPEJA, k.haettavat.length);
        case 'piilo': return rng.int(PIILOT.length);
        case 'kaato': return k.raja[ika] + (osaa ? rng.int(7) : -1 - rng.int(12));
        case 'silmat': return lapsi ? (osaa ? k.kohdat.length : rng.pick(k.vaihtoehdot)) : Math.round(k.kohdat.length * (0.75 + rng.next() * 0.5));
        case 'purkki': return rng.next() < 0.35 ? 1 : 0;
        case 'vene': return rng.next() < 0.75 ? 0 : 1;
        case 'varjo': return lapsi ? (osaa ? k.oikea.kids : rng.int(k.vaihtoehdot.kids.length)) : osaa ? [...k.oikea.adults] : arvotut(k.vaihtoehdot.adults.length, k.osat.length);
        case 'avain': return osaa ? k.oikea[ika] : rng.int(k.vaihtoehdot[ika].length);
        case 'langat': return lapsi ? (osaa ? k.loppu[0] : rng.int(k.maara)) : osaa ? [...k.loppu] : arvotut(k.maara, 2);
        case 'saannot': return osaa ? [...k.oikeat] : k.oikeat.slice(1);
        case 'sana': return osaa ? k.sana : k.kirjaimet;
        case 'viesti': return osaa ? k.viesti : k.viesti.split(' ').slice(0, 3).join(' ');
      }
    }
    const q = omaKysymys(ctx, s.q[s.i], u);
    return rng.next() < 0.6 ? q.correct : rng.int(q.options.length);
  }),
};
