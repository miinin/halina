import { teko } from '../../muistot.ts';
import type { GameMode, RoundContext, Uid } from '../../types.ts';
import { isInt } from '../../util.ts';
import { juoksuaiheet, lapsenAihe, type Juoksuaihe } from './juoksu.ts';
import { ARKKUJA, julkinenKoe, KAAPIT, KAAPPEJA, kelpaaKokeeseen, kokeenOhje, kokeenTulokset, kokeenTulos, MITATTAVAT, MUKEJA, noppasumma, PIILOT, suolaa, uusiKoe, type Koe, type Koetilanne } from './kokeet.ts';
import { mittaa, taitotasot } from './taito.ts';
import { kysymys, omaKysymys, puhu, tasot, VARALLA, valmistele, type Kysymysjono } from './tieto.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, lapsena, laitteet, mukana, osuus, pisteet, tulosrivit, vaihe, valinta, vastaukset, vuorossa, type LeiriTulos } from './yhteiset.ts';

/**
 * Pako kummitusmökistä. Tiimi vastaa oikein, kun yli puolet sen laitteista tietää. Oikein vastanneet tiimit valitsevat salaa 1–3 askelta: saman määrän valinneet kuulee kummitus,
 * ja ne jäävät paikalleen. Väärästä kummitus nappaa kiinni ja tiimi joutuu kokeeseen (kokeet.ts): epäonnistunut palaa
 * askeleen. Ulko-ovi aukeaa vasta kysymysten jälkeen ja silloin alkaa loppujuoksu: joka kierroksella päätetään
 * kolmesta vaihtoehdosta, sopivatko ne aiheeseen ja jokainen oikea on askel. Kärki näkee vaihtoehdoista vain kaksi,
 * joten perässä tulevat voivat saada sen kiinni. Ensimmäisenä ulos päässyt voittaa.
 */
export const maali = (kysymyksia: number) => Math.max(7, Math.round(kysymyksia * 0.8) + 4);
/** Näin kauas ovesta kysymysten aikana korkeintaan pääsee: ovi on vielä lukossa. */
export const LUKKO = 3;
/** Loppujuoksu päättyy viimeistään tämän jälkeen, jos kukaan ei ole vielä ulkona. */
const JUOKSUJA = 6;
/** Oikein vastanneet ja läpäisseet eivät mene lukitun oven ohi. */
const askella = (s: KummitusState, t: string, n: number) => {
  s.pos[t] = Math.max(0, Math.min(s.maali - LUKKO, (s.pos[t] ?? 0) + n));
};

export interface KummitusState extends Kysymysjono {
  maali: number;
  stage: 'start' | 'question' | 'reveal' | 'askel' | 'askel-reveal' | 'ansa' | 'koe' | 'koe-reveal' | 'ovi' | 'juoksu' | 'juoksu-reveal' | 'end';
  pos: Record<string, number>;
  kokeessa: string[];
  /** oikein vastanneet leirit: ne valitsevat askeleet */
  oikein: string[];
  /** laitteet, jotka vastasivat itse oikein */
  tiesivat: Uid[];
  /** leiri → laite, jonka valinta ratkaisee tasatilanteen (kiertää leirin laitteiden kesken) */
  valitsijat: Record<string, Uid>;
  /** leiri → valittu askelmäärä (1–3) */
  valinnat: Record<string, number>;
  /** leiri → montako askelta se oikeasti eteni (sama valinta kuin toisella = 0) */
  liikkui: Record<string, number>;
  koe: Koe | null;
  /** jo nähdyt kokeet, sanat ja viestit */
  kaytetyt: string[];
  /** kokeessa olleet → askeleet (−1 = epäonnistui) */
  selvisi: Record<string, number>;
  /** laite → sen vastaus viimeisimpään kysymykseen, kokeeseen tai aiheeseen, paljastusta varten */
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

/** Ketkä ovat kokeessa ja ketkä turvassa. `yhteydessa`: vain ne, joiden puhelin on hereillä. */
const tilanne = (s: KummitusState, ctx: RoundContext, yhteydessa = false): Koetilanne => ({
  tiimit: Object.fromEntries(s.kokeessa.map((t) => [t, yhteydessa ? laitteet(ctx, t) : laitteita(ctx, [t])])),
  turvassa: laitteita(ctx, s.oikein),
  lapsi: (u) => lapsena(ctx, u),
  taso: taitotasot(ctx, 'muisti'),
});
const salaisuus = (k: Koe, u: Uid): Record<string, unknown> | undefined => (k.laji === 'kaapit' ? { aaveet: k.aaveet } : k.laji === 'noppa' ? { nopat: k.nopat[u] } : undefined);

function koevaihe(s: KummitusState, ctx: RoundContext) {
  s.stage = 'koe';
  const k = s.koe!;
  const uids = laitteita(ctx, s.kokeessa);
  const lapsia = uids.some((u) => lapsena(ctx, u));
  const aikuisia = uids.some((u) => !lapsena(ctx, u));
  const o = kokeenOhje(k);
  const say = o.yhdessa ?? [lapsia ? `Lapset: ${o.kids}` : '', aikuisia ? `Aikuiset: ${o.adults}` : ''].filter(Boolean).join(' ');
  return vaihe(
    'koe',
    { kind: 'l-koe', ...julkinenKoe(k), pos: { ...s.pos }, maali: s.maali, kokeessa: s.kokeessa, lapsia, aikuisia, say },
    {
      input: 'mc',
      // piilosilla turvassa olevat etsivät samaan aikaan
      audience: k.laji === 'piilo' ? [...uids, ...laitteita(ctx, s.oikein)] : uids,
      ...(salaisuus(k, uids[0]) ? { secrets: Object.fromEntries(uids.map((u) => [u, salaisuus(k, u)!])) } : {}),
    },
  );
}

export const kummitus: GameMode<KummitusState> = {
  id: 'kummitus',
  minPlayers: 2,
  leiri: { pool: 'visa', take: (n) => n + VARALLA },
  init(ctx) {
    const jono = valmistele(ctx);
    return {
      ...jono, maali: maali(jono.q.length), stage: 'start', pos: Object.fromEntries(mukana(ctx).map((t) => [t.id, 0])),
      kokeessa: [], oikein: [], tiesivat: [], valitsijat: {}, valinnat: {}, liikkui: {}, koe: null, kaytetyt: [], selvisi: {}, vastaukset: {},
      aiheet: juoksuaiheet(ctx.rng, JUOKSUJA), juoksu: -1, karki: null, tulos: [],
    };
  },
  nextPhase(s, ctx) {
    const base = { pos: { ...s.pos }, maali: s.maali };
    if (s.stage === 'question') {
      s.stage = 'reveal';
      const q = s.q[s.i];
      return vaihe('reveal', {
        kind: 'l-visa-reveal', kummitus: true, index: s.i, total: s.q.length, ...tasot(q), correct: { kids: q.kids.correct, adults: q.adults.correct }, ...base,
        kokeessa: s.kokeessa, oikein: s.oikein, tiesivat: s.tiesivat, vastaukset: s.vastaukset,
      });
    }
    if (s.stage === 'askel') {
      s.stage = 'askel-reveal';
      return vaihe('askel-reveal', { kind: 'l-askel-reveal', ...base, valinnat: s.valinnat, liikkui: s.liikkui, kokeessa: s.kokeessa });
    }
    if (s.stage === 'reveal' && s.oikein.length) {
      // oikein vastanneiden leirien kaikki laitteet valitsevat salaa 1–3 askelta; enemmistö päättää
      s.stage = 'askel';
      s.valitsijat = {};
      s.valinnat = {};
      s.liikkui = {};
      for (const t of s.oikein) {
        const u = vuorossa(ctx, t, s.i);
        if (u) s.valitsijat[t] = u;
      }
      return vaihe(
        'askel',
        { kind: 'l-askel', ...base, oikein: s.oikein, valitsijat: s.valitsijat, options: ['1', '2', '3'], say: 'Montako askelta otatte? Yksi, kaksi vai kolme?' },
        { input: 'mc', audience: laitteita(ctx, s.oikein) },
      );
    }
    if ((s.stage === 'reveal' || s.stage === 'askel-reveal') && s.kokeessa.length) {
      const k = (s.koe = uusiKoe(ctx.rng, s.kaytetyt, tilanne(s, ctx)));
      const turvassa = laitteita(ctx, s.oikein);
      if (k.laji === 'mukit') {
        if (turvassa.length) {
          s.stage = 'ansa';
          return vaihe('ansa', { kind: 'l-koe-ansa', ...base, kokeessa: s.kokeessa, oikein: s.oikein, say: 'Suolatkaa salaa yksi muki!' }, { input: 'mc', audience: turvassa });
        }
        Object.assign(k, suolaa(ctx.rng, []));
      }
      return koevaihe(s, ctx);
    }
    if (s.stage === 'ansa') return koevaihe(s, ctx);
    if (s.stage === 'koe') {
      s.stage = 'koe-reveal';
      return vaihe('koe-reveal', { kind: 'l-koe-reveal', koe: s.koe, vastaukset: s.vastaukset, ...base, kokeessa: s.kokeessa, selvisi: s.selvisi });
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
    s.i++;
    if (s.i >= s.q.length) {
      s.stage = 'ovi';
      return vaihe('ovi', { kind: 'l-ovi', ...base, say: 'Ulko-ovi aukesi! Juoskaa!' });
    }
    s.stage = 'question';
    const q = kysymys(s, ctx);
    return vaihe('question', { kind: 'l-visa-question', kummitus: true, index: s.i, total: s.q.length, ...tasot(q), ...base, say: puhu(ctx, q) }, { input: 'mc' });
  },
  validateInput(s, phase, raw, p, ctx) {
    if (!phase.input) return hylkaa('no-input');
    if (phase.name === 'question') return valinta(raw, omaKysymys(ctx, s.q[s.i], p.uid).options.length);
    if (phase.name === 'askel') return valinta(raw, 3);
    if (phase.name === 'ansa') return valinta(raw, MUKEJA);
    if (phase.name === 'juoksu') return valinta(raw, 1 << montako(s, ctx, p.uid));
    return kelpaaKokeeseen(s.koe!, raw, lapsena(ctx, p.uid)) ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'question' || phase.name === 'koe' || phase.name === 'juoksu') s.vastaukset = vastaukset(inputs);
    if (phase.name === 'question') {
      const q = s.q[s.i];
      for (const u of Object.keys(inputs)) if (arvo(inputs, u) === omaKysymys(ctx, q, u).correct) teko(ctx, 'tietopankki', u);
      s.tiesivat = Object.keys(inputs).filter((u) => arvo(inputs, u) === omaKysymys(ctx, q, u).correct);
      mittaa(ctx, 'tieto', Object.keys(inputs), (u) => s.tiesivat.includes(u));
      s.kokeessa = [];
      s.oikein = [];
      for (const t of mukana(ctx)) {
        // puolet ei riitä: kahden laitteen tiimissä yksikin väärä vastaus vie kokeeseen
        const share = osuus(ctx, t.id, (u) => arvo(inputs, u) === omaKysymys(ctx, q, u).correct);
        if (share > 0.5) s.oikein.push(t.id);
        else s.kokeessa.push(t.id);
      }
    }
    if (phase.name === 'askel') {
      // leirin enemmistö päättää; tasatilanteessa vuorossa olevan laitteen valinta, muuten pienin. Ilman vastauksia yksi askel.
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
      // saman määrän valinneet leirit kuulee kummitus: ne jäävät paikalleen
      for (const t of s.oikein) {
        const sama = s.oikein.some((x) => x !== t && s.valinnat[x] === s.valinnat[t]);
        s.liikkui[t] = sama ? 0 : s.valinnat[t];
        askella(s, t, s.liikkui[t]);
      }
    }
    if (phase.name === 'ansa') Object.assign(s.koe!, suolaa(ctx.rng, Object.keys(inputs).map((u) => [u, arvo(inputs, u) as number])));
    if (phase.name === 'koe') {
      s.selvisi = kokeenTulokset(s.koe!, (u) => arvo(inputs, u), tilanne(s, ctx, true));
      for (const [id, n] of Object.entries(s.selvisi)) askella(s, id, n);
      if (MITATTAVAT.includes(s.koe!.laji)) mittaa(ctx, 'muisti', Object.keys(inputs), (u) => kokeenTulos(s.koe!, arvo(inputs, u), lapsena(ctx, u), u) >= 0);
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
    if (p.name === 'askel') return rng.int(3);
    if (p.name === 'ansa') return rng.int(MUKEJA);
    if (p.name === 'juoksu') {
      const n = montako(s, ctx, u);
      return s.aiheet[s.juoksu][lapsi ? 'kids' : 'adults'].oikein.slice(0, n).reduce((a, x, i) => a + ((rng.next() < 0.75 ? x : !x) ? 1 << i : 0), 0);
    }
    if (p.name === 'koe') {
      const k = s.koe!;
      const osaa = rng.next() < 0.55;
      switch (k.laji) {
        case 'arkku': return lapsi ? (osaa ? k.loppu[0] : rng.int(ARKKUJA)) : osaa ? [...k.loppu] : rng.shuffle([0, 1, 2, 3, 4]).slice(0, 2);
        case 'polku': return (osaa ? k.jono : rng.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8])).slice(0, k.pituus[lapsi ? 'kids' : 'adults']);
        case 'lepakot': return osaa ? k.oikea[lapsi ? 'kids' : 'adults'] : rng.pick(k.vaihtoehdot[lapsi ? 'kids' : 'adults']);
        case 'mukit': return rng.int(MUKEJA);
        case 'kaapit': {
          const x = rng.shuffle(Array.from({ length: KAAPPEJA }, (_, i) => i)).slice(0, KAAPIT.pakko + rng.int(3));
          const ansa = x.findIndex((i) => k.aaveet.includes(i));
          return ansa < 0 ? x : x.slice(0, ansa + 1);
        }
        case 'piilo': return rng.int(PIILOT.length);
        case 'kaato': return k.raja[lapsi ? 'kids' : 'adults'] + (osaa ? rng.int(7) : -1 - rng.int(12));
        case 'noppa': {
          // heittää, kunnes päihittää kummituksen
          let n = 1;
          while (noppasumma(k.nopat[u], n) < k.tavoite) n++;
          return n;
        }
        case 'silmat': return lapsi ? (osaa ? k.kohdat.length : rng.pick(k.vaihtoehdot)) : Math.round(k.kohdat.length * (0.75 + rng.next() * 0.5));
        case 'purkki': return rng.next() < 0.35 ? 1 : 0;
        case 'vene': return rng.next() < 0.75 ? 0 : 1;
        case 'saannot': return osaa ? [...k.oikeat] : k.oikeat.slice(1);
        case 'sana': return osaa ? k.sana : k.kirjaimet;
        case 'viesti': return osaa ? k.viesti : k.viesti.split(' ').slice(0, 3).join(' ');
      }
    }
    const q = omaKysymys(ctx, s.q[s.i], u);
    return rng.next() < 0.6 ? q.correct : rng.int(q.options.length);
  }),
};
