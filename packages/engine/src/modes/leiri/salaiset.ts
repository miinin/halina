import type { GameMode, PaikkaItem, PhaseSpec, RoundContext, Uid } from '../../types.ts';
import { laskeAanet } from './luovat.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, kaikkiLaitteet, kiertava, laitteet, mukana, osuus, pisteet, TAYSI, tulosrivit, vaihe, type LeiriTulos } from './yhteiset.ts';

// ---------- Vakooja mökissä ----------

/** Montako paikkaa on kerralla isolla ruudulla */
export const PAIKKOJA = 24;

interface VakoojaState {
  pool: PaikkaItem[];
  n: number;
  i: number;
  stage: 'start' | 'read' | 'ask' | 'vote' | 'guess' | 'reveal';
  paikka: PaikkaItem | null;
  ruudukko: { id: string; nimi: string; pic: string }[];
  vakooja: Uid;
  aloittaa: Uid;
  aanet: Record<Uid, Uid[]>;
  kiinni: boolean;
  arvaus: string | null;
  /** äänestyksen pisteet ennen vakoojan arvausta */
  pisteet: Record<string, number>;
  tulos: LeiriTulos[];
}
export const vakooja: GameMode<VakoojaState> = {
  id: 'vakooja',
  minPlayers: 3,
  leiri: { pool: 'paikat', take: () => 999 },
  init: (ctx) => ({
    pool: [...((ctx.questions.items ?? []) as PaikkaItem[])], n: ctx.count, i: -1, stage: 'start', paikka: null, ruudukko: [], vakooja: '', aloittaa: '',
    aanet: {}, kiinni: false, arvaus: null, pisteet: {}, tulos: [],
  }),
  nextPhase(s, ctx) {
    const uids = kaikkiLaitteet(ctx);
    // paikat ovat näkyvissä jokaisessa vaiheessa
    const base = () => ({ index: s.i, total: s.n, paikat: s.ruudukko });
    const kortit = () => Object.fromEntries(uids.map((u) => [u, u === s.vakooja ? { vakooja: true } : { paikka: s.paikka!.id }]));
    if (s.stage === 'read') {
      s.stage = 'ask';
      return vaihe('ask', { kind: 'l-vakooja-ask', ...base(), aloittaa: s.aloittaa }, { input: 'ready', audience: uids, secrets: kortit() });
    }
    if (s.stage === 'ask') {
      s.stage = 'vote';
      return vaihe('vote', { kind: 'l-vakooja-vote', ...base(), say: 'Kuka on vakooja?' }, { input: 'vote', audience: uids, secrets: kortit() });
    }
    if (s.stage === 'vote') {
      s.stage = 'guess';
      return vaihe('guess', { kind: 'l-vakooja-guess', ...base(), vakooja: s.vakooja, kiinni: s.kiinni }, { input: 'choice', audience: [s.vakooja] });
    }
    if (s.stage === 'guess') {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-vakooja-reveal', ...base(), vakooja: s.vakooja, kiinni: s.kiinni, paikka: s.paikka!.id, arvaus: s.arvaus, aanet: s.aanet, tulos: s.tulos });
    }
    if (++s.i >= s.n || uids.length < 3 || !s.pool.length) return 'round-end';
    s.stage = 'read';
    s.paikka = s.pool.shift()!;
    s.pool.push(s.paikka);
    (ctx.stats.kortit ??= []).push(s.paikka.id);
    const muut = ctx.rng.shuffle(s.pool.filter((x) => x.id !== s.paikka!.id)).slice(0, PAIKKOJA - 1);
    // aakkosjärjestys on aina sama: paikan löytää nopeasti, eikä järjestys paljasta mitään
    s.ruudukko = [s.paikka, ...muut].map(({ id, nimi, pic }) => ({ id, nimi, pic })).sort((a, b) => a.nimi.localeCompare(b.nimi, 'fi'));
    // vakoojan vuoro kiertää leiristä toiseen, mutta laite arvotaan
    s.vakooja = ctx.rng.pick(laitteet(ctx, kiertava(ctx, s.i + ctx.rng.int(mukana(ctx).length)).team));
    s.aloittaa = ctx.rng.pick(uids);
    s.aanet = {};
    s.kiinni = false;
    s.arvaus = null;
    return vaihe('read', { kind: 'l-vakooja-read', ...base() }, { input: 'ready', audience: uids, secrets: kortit() });
  },
  validateInput(s, phase, raw, p, ctx) {
    if (phase.input === 'ready') return raw === true ? hyvaksy(true) : hylkaa('invalid');
    if (phase.input === 'vote') return raw === p.uid ? hylkaa('self-vote') : typeof raw === 'string' && ctx.players[raw]?.team ? hyvaksy(raw) : hylkaa('invalid');
    if (phase.input === 'choice') return s.ruudukko.some((x) => x.id === raw) ? hyvaksy(raw) : hylkaa('invalid');
    return hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'vote') {
      // vakoojakin äänestää, ettei puuttuva vastaus paljasta, mutta ääntä ei lasketa
      const etsijat = Object.fromEntries(Object.entries(inputs).filter(([u]) => u !== s.vakooja));
      s.aanet = laskeAanet(etsijat);
      s.kiinni = (s.aanet[s.vakooja]?.length ?? 0) * 2 > Object.keys(etsijat).length;
      s.pisteet = {};
      for (const t of mukana(ctx)) {
        const etsii = laitteet(ctx, t.id).filter((u) => u !== s.vakooja);
        const osui = etsii.filter((u) => arvo(inputs, u) === s.vakooja).length;
        s.pisteet[t.id] = (etsii.length ? pisteet(osui / etsii.length) : 0) + (ctx.players[s.vakooja]?.team === t.id && !s.kiinni ? TAYSI : 0);
      }
    }
    if (phase.name === 'guess') {
      s.arvaus = (arvo(inputs, s.vakooja) as string | undefined) ?? null;
      const oma = ctx.players[s.vakooja]?.team;
      const osui = s.arvaus === s.paikka!.id;
      const d = { ...s.pisteet };
      if (oma && osui) d[oma] = (d[oma] ?? 0) + TAYSI;
      s.tulos = tulosrivit(ctx, d, oma ? { [oma]: osui ? 'vakooja tiesi paikan' : 'vakooja leirissä' } : {});
      return { deltas: {}, teamDeltas: d };
    }
    return { deltas: {} };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.input === 'ready') return true;
    if (p.input === 'choice') return ctx.rng.next() < 0.4 ? s.paikka!.id : ctx.rng.pick(s.ruudukko).id;
    return u !== s.vakooja && ctx.rng.next() < 0.45 ? s.vakooja : ctx.rng.pick(kaikkiLaitteet(ctx).filter((x) => x !== u));
  }),
};

// ---------- Mökin ihmissusi ----------

export type Rooli = 'susi' | 'tietaja' | 'tonttu' | 'mokkilainen';
/** Ihmissusien määrä pelaajamäärän mukaan */
export const susia = (n: number) => (n >= 11 ? 3 : n >= 7 ? 2 : 1);
/** Peli loppuu viimeistään tähän yöhön: silloin susi on onnistunut piiloutumaan. */
const YOT = 8;
const VOITTO = 200;
const VAINU = 50;

interface SusiState {
  n: number;
  i: number;
  stage: 'start' | 'roolit' | 'yo' | 'aamu' | 'paiva' | 'tuomio' | 'loppu';
  roolit: Record<Uid, Rooli>;
  /** kaikki pelaajat pelin alussa */
  jono: Uid[];
  elossa: Uid[];
  yo: number;
  uhri: Uid | null;
  pelastui: boolean;
  /** tietäjän viimeisin näky */
  naky: { uid: Uid; susi: boolean } | null;
  aanet: Record<Uid, Uid[]>;
  tuomittu: Uid | null;
  voitto: 'mokki' | 'sudet' | null;
  /** päivä-äänten osumat susiin: [osumat, äänet] */
  vainu: Record<Uid, [number, number]>;
  tulos: LeiriTulos[];
}

const eniten = (aanet: Record<Uid, Uid[]>): Uid[] => {
  const max = Math.max(0, ...Object.values(aanet).map((a) => a.length));
  return max ? Object.keys(aanet).filter((u) => aanet[u].length === max) : [];
};
function tarkistaVoitto(s: SusiState) {
  const sudet = s.elossa.filter((u) => s.roolit[u] === 'susi').length;
  s.voitto = sudet === 0 ? 'mokki' : sudet * 2 >= s.elossa.length ? 'sudet' : null;
}
/** Oma rooli on puhelimessa koko pelin ajan. Sudet tuntevat toisensa. */
function roolikortit(s: SusiState, nakyNyt = false): PhaseSpec['secrets'] {
  return Object.fromEntries(
    s.jono.map((u) => [
      u,
      {
        rooli: s.roolit[u],
        ...(s.roolit[u] === 'susi' ? { kaverit: s.jono.filter((x) => x !== u && s.roolit[x] === 'susi') } : {}),
        ...(nakyNyt && s.roolit[u] === 'tietaja' && s.naky && s.elossa.includes(u) ? { naky: s.naky } : {}),
      },
    ]),
  );
}

export const ihmissusi: GameMode<SusiState> = {
  id: 'ihmissusi',
  minPlayers: 6,
  init: (ctx) => ({
    n: ctx.count, i: -1, stage: 'start', roolit: {}, jono: [], elossa: [], yo: 0, uhri: null, pelastui: false, naky: null, aanet: {}, tuomittu: null, voitto: null, vainu: {}, tulos: [],
  }),
  nextPhase(s, ctx) {
    const nimi = (u: Uid | null) => (u ? (ctx.players[u]?.name ?? '') : '');
    const base = () => ({ elossa: s.elossa, poissa: s.jono.filter((u) => !s.elossa.includes(u)), yo: s.yo });
    const yohon = () => {
      s.stage = 'yo';
      s.yo++;
      s.uhri = null;
      s.pelastui = false;
      s.naky = null;
      const say = s.yo === 1 ? 'Yö laskeutuu mökkiin. Kaikki katsovat nyt omaa puhelintaan, eikä kukaan puhu.' : 'Tulee taas yö. Katsokaa puhelimianne aivan hiljaa.';
      return vaihe('yo', { kind: 'l-susi-yo', ...base(), say }, { input: 'vote', audience: s.elossa, secrets: roolikortit(s) });
    };
    if (s.stage === 'roolit') return yohon();
    if (s.stage === 'yo') {
      s.stage = 'aamu';
      const say = s.uhri
        ? `Aamu valkenee. Ihmissusi kävi yöllä, ja ${nimi(s.uhri)} pakeni saunaan.`
        : s.pelastui ? 'Aamu valkenee. Ihmissusi yritti sisään, mutta saunatonttu oli vahdissa.' : 'Aamu valkenee. Kaikki ovat tallella, mutta joukossa on ihmissusi.';
      return vaihe('aamu', { kind: 'l-susi-aamu', ...base(), uhri: s.uhri, rooli: s.uhri ? s.roolit[s.uhri] : null, pelastui: s.pelastui, say }, { secrets: roolikortit(s, true) });
    }
    if (s.stage === 'aamu' && !s.voitto) {
      s.stage = 'paiva';
      s.aanet = {};
      s.tuomittu = null;
      // saunaan lähteneetkin veikkaavat: ääni ei vaikuta tulokseen, mutta osuma tuo pisteitä
      return vaihe('paiva', { kind: 'l-susi-paiva', ...base(), say: 'Kuka on ihmissusi? Keskustelkaa ja äänestäkää.' }, { input: 'vote', audience: s.jono, secrets: roolikortit(s) });
    }
    if (s.stage === 'paiva') {
      s.stage = 'tuomio';
      const say = s.tuomittu ? `Mökki päätti: ${nimi(s.tuomittu)} lähtee saunaan.` : 'Mökki ei päässyt yksimielisyyteen. Kukaan ei lähde saunaan.';
      return vaihe('tuomio', { kind: 'l-susi-tuomio', ...base(), tuomittu: s.tuomittu, rooli: s.tuomittu ? s.roolit[s.tuomittu] : null, aanet: s.aanet, say }, { secrets: roolikortit(s) });
    }
    if (s.stage === 'tuomio' && !s.voitto) return yohon();
    if (s.stage === 'aamu' || s.stage === 'tuomio') {
      s.stage = 'loppu';
      return vaihe('loppu', { kind: 'l-susi-loppu', ...base(), voitto: s.voitto, roolit: s.roolit, tulos: s.tulos, say: s.voitto === 'mokki' ? 'Mökki on turvassa! Kaikki ihmissudet löytyivät.' : 'Ihmissudet voittivat!' });
    }
    const uids = kaikkiLaitteet(ctx);
    if (++s.i >= s.n || uids.length < 4) return 'round-end';
    s.stage = 'roolit';
    s.jono = uids;
    s.elossa = [...uids];
    s.yo = 0;
    s.voitto = null;
    s.vainu = {};
    const jako = ctx.rng.shuffle(uids);
    const k = susia(uids.length);
    s.roolit = Object.fromEntries(jako.map((u, i): [Uid, Rooli] => [u, i < k ? 'susi' : i === k ? 'tietaja' : i === k + 1 ? 'tonttu' : 'mokkilainen']));
    return vaihe('roolit', { kind: 'l-susi-roolit', ...base(), susia: k }, { input: 'ready', audience: uids, secrets: roolikortit(s) });
  },
  validateInput(s, phase, raw, p) {
    if (phase.input === 'ready') return raw === true ? hyvaksy(true) : hylkaa('invalid');
    if (phase.input !== 'vote' || typeof raw !== 'string') return hylkaa('invalid');
    if (phase.name === 'paiva' && raw === 'ohi') return hyvaksy(raw);
    if (!s.elossa.includes(raw)) return hylkaa('invalid');
    // saunatonttu saa suojella itseäänkin
    if (raw === p.uid && !(phase.name === 'yo' && s.roolit[p.uid] === 'tonttu')) return hylkaa('self-vote');
    return phase.name === 'yo' && s.roolit[p.uid] === 'susi' && s.roolit[raw] === 'susi' ? hylkaa('invalid') : hyvaksy(raw);
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'yo') {
      const tekija = (r: Rooli) => s.elossa.filter((u) => s.roolit[u] === r && inputs[u]);
      const [tietaja] = tekija('tietaja');
      if (tietaja) {
        const uid = arvo(inputs, tietaja) as Uid;
        s.naky = { uid, susi: s.roolit[uid] === 'susi' };
      }
      // ensimmäisenä yönä kukaan ei katoa, joten kaikki pääsevät keskustelemaan
      const kohteet = eniten(laskeAanet(Object.fromEntries(tekija('susi').map((u) => [u, inputs[u]]))));
      if (s.yo > 1 && kohteet.length) {
        const kohde = ctx.rng.pick(kohteet);
        s.pelastui = tekija('tonttu').some((u) => arvo(inputs, u) === kohde);
        if (!s.pelastui) {
          s.uhri = kohde;
          s.elossa = s.elossa.filter((u) => u !== kohde);
        }
      }
      tarkistaVoitto(s);
    }
    if (phase.name === 'paiva') {
      for (const [u, i] of Object.entries(inputs)) {
        if (s.roolit[u] === 'susi') continue;
        const [osumat, n] = s.vainu[u] ?? [0, 0];
        s.vainu[u] = [osumat + (s.roolit[i.value as Uid] === 'susi' ? 1 : 0), n + 1];
      }
      s.aanet = laskeAanet(Object.fromEntries(Object.entries(inputs).filter(([u, i]) => s.elossa.includes(u) && i.value !== 'ohi')));
      const karki = eniten(s.aanet);
      // tasatilanteessa kukaan ei lähde
      s.tuomittu = karki.length === 1 ? karki[0] : null;
      if (s.tuomittu) s.elossa = s.elossa.filter((u) => u !== s.tuomittu);
      tarkistaVoitto(s);
      if (!s.voitto && s.yo >= YOT) s.voitto = 'sudet';
    }
    // pisteet vasta, kun aamu tai tuomio on nähty: muuten puhelimen pistemäärä paljastaisi lopun
    if ((phase.name === 'aamu' || phase.name === 'tuomio') && s.voitto) {
      const teamDeltas: Record<string, number> = {};
      const notes: Record<string, string> = {};
      for (const t of mukana(ctx)) {
        const voittaja = (u: Uid) => !!s.roolit[u] && (s.roolit[u] === 'susi') === (s.voitto === 'sudet');
        const osumat = laitteet(ctx, t.id).map((u) => (s.vainu[u] ? s.vainu[u][0] / s.vainu[u][1] : 0));
        const susi = laitteet(ctx, t.id).some((u) => s.roolit[u] === 'susi');
        teamDeltas[t.id] = pisteet(osuus(ctx, t.id, voittaja), VOITTO) + pisteet(osumat.reduce((a, b) => a + b, 0) / osumat.length, VAINU) + (susi && s.voitto === 'sudet' ? TAYSI : 0);
        if (susi) notes[t.id] = 'ihmissusi leirissä';
      }
      s.tulos = tulosrivit(ctx, teamDeltas, notes);
      return { deltas: {}, teamDeltas };
    }
    return { deltas: {} };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.input === 'ready') return true;
    const muut = s.elossa.filter((x) => x !== u && !(p.name === 'yo' && s.roolit[u] === 'susi' && s.roolit[x] === 'susi'));
    const susi = muut.find((x) => s.roolit[x] === 'susi');
    if (p.name === 'paiva' && s.roolit[u] !== 'susi' && susi && ctx.rng.next() < 0.4) return susi;
    return muut.length ? ctx.rng.pick(muut) : 'ohi';
  }),
};
