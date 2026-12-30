import { teko } from '../../muistot.ts';
import type { GameMode, PhaseSpec, PhaseView, RoundContext, TimedInput, Uid, VeriItem, VeriMuu } from '../../types.ts';
import { isInt } from '../../util.ts';
import { aihevarasto, arvoAiheet, type Juoksuaihe } from './juoksu.ts';
import {
  anomustenTulos, julkinenKellarikoe, KAAPIT, KELLARIN_TAIDOT, KELLARIRAHAT, KELLARITEKSTI, kellarinKello, kellarinOhje, kelpaaKellarissa, KIELTAYTYY, kohtalot, myrkyta, MUKEJA, MYRKYTYSOHJE, noppasumma, SORMIA, uusiKellarikoe, VALEJA,
  type Kellarikoe, type Kellaritilanne, type Kohtalo,
} from './kellari.ts';
import { KAAPPEJA } from './kokeet.ts';
import { mittaa, taitotaso } from './taito.ts';
import { botinTehtava, julkinenTehtava, kelpaaTehtavaan, kokoaTehtavat, onTietoa, TEHTAVANIMET, tehtavanOikein, tehtavanRatkaisu, tehtavanSalaisuus, valintoja, type Veritehtava } from './tehtavat.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, lapsena, muotoile, omaAani, osallistujat, pisteet, teksti, vaihe, valinta, vastaukset, type OmaVaihtoehto } from './yhteiset.ts';
import { ISANNAN_TEHTAVAT, ISANTA, VERIAIHEET } from './veritekstit.ts';

/**
 * Kuoppajaisvisa (K-18): jokainen pelaa itse ja vain yksi pääsee motellista ulos. Väärin vastannut joutuu kellariin ja hävinnyt
 * jatkaa aaveena: hän vastaa, kerää rahaa, myrkyttää maljoja ja voi lopussa viedä elävän ruumiin. Menetetty sormi vie
 * yhden vastausvaihtoehdon koko pelin ajaksi. Lapsi ei voi osallistua mihinkään vaiheeseen: siksi vastaajat luetellaan
 * aina erikseen (vaki) eikä yleisö ole koskaan "all", kun vaiheeseen vastataan.
 */
export const VERI = {
  /** euroa oikeasta vastauksesta */
  oikein: 100,
  /** näin pitkällä elävät aloittavat paon */
  etumatka: 2,
  /** rikkaimman lisäaskeleet pakoon */
  rahaetu: 2,
  maali: 13,
  /** Isäntä lähtee takaa ja kiihtyy ensimmäisen kierroksen jälkeen */
  isanta: -4,
  vauhti: [2, 3],
  /** pako päättyy viimeistään tämän jälkeen */
  kierroksia: 7,
} as const;

export interface Pako {
  pos: Record<Uid, number>;
  /** paikat ennen viimeisintä kierrosta */
  ennen: Record<Uid, number>;
  /** ne, joilla on ruumis */
  elavat: Uid[];
  kiinni: Uid[];
  isanta: number;
  kierros: number;
  /** ainoa kärjessä oleva näkee vaihtoehdoista vain kaksi */
  karki: Uid | null;
  aiheet: Juoksuaihe[];
  askeleet: Record<Uid, number>;
  /** ruumiin viimeksi vieneet ja menettäneet */
  vaihdot: { uusi: Uid; vanha: Uid }[];
  voittaja: Uid | null;
}

export interface VerivisaState {
  q: Veritehtava[];
  i: number;
  stage: 'alku' | 'kysymys' | 'vastaus' | 'ansa' | 'koe' | 'aanestys' | 'tulos' | 'ovi' | 'pako' | 'pako-tulos' | 'loppu';
  raha: Record<Uid, number>;
  kuolleet: Uid[];
  /** menetetyt sormet: vaihtoehdot, joita ei voi enää valita */
  sormet: Record<Uid, number[]>;
  kellarissa: Uid[];
  /** miksi kellarissa ollaan */
  syy: 'vaarin' | 'kaikki' | null;
  tiesivat: Uid[];
  koe: Kellarikoe | null;
  /** jo nähdyt kokeet, aiheet, sanat ja kirjeet */
  kaytetyt: string[];
  vastaukset: Record<Uid, unknown>;
  /** armonanomukset äänestysjärjestyksessä */
  anomukset: { id: string; uid: Uid; text: string }[];
  aanet: Record<Uid, Uid[]>;
  kohtalot: Record<Uid, Kohtalo>;
  /** motellissa on aina yksi elävä: viimeisen kuollessa ruumiin saa rikkain aave tai Isäntä säästää rikkaimman uhrin */
  ruumis: { uusi: Uid; vanha: Uid } | null;
  saastetty: Uid | null;
  osuneet: Uid[];
  pako: Pako | null;
}

/** Aikuiset pelaajat, myös ne, joiden puhelin nukkuu. */
export const vaki = (ctx: RoundContext): Uid[] => osallistujat(ctx).filter((u) => !lapsena(ctx, u));
const hereilla = (ctx: RoundContext, u: Uid) => !!ctx.players[u]?.connected;
const elossa = (s: VerivisaState, ctx: RoundContext) => vaki(ctx).filter((u) => !s.kuolleet.includes(u));
const rahaa = (s: VerivisaState, u: Uid) => s.raha[u] ?? 0;
const maksa = (s: VerivisaState, u: Uid, n: number) => {
  s.raha[u] = rahaa(s, u) + n;
};
/** Rikkain; tasatilanteessa arvotaan. */
function rikkain(s: VerivisaState, ctx: RoundContext, uids: Uid[]): Uid {
  const max = Math.max(...uids.map((u) => rahaa(s, u)));
  return ctx.rng.pick(uids.filter((u) => rahaa(s, u) === max));
}
const tilanne = (s: VerivisaState, ctx: RoundContext): Kellaritilanne => ({
  uhrit: s.kellarissa.filter((u) => vaki(ctx).includes(u)), muut: vaki(ctx).filter((u) => !s.kellarissa.includes(u)), sormet: s.sormet, taso: taitotaso(ctx, 'kellari', 'adults'),
});
/** Jokaisen näkymän yhteinen osa: rahat, aaveet ja sormet. */
const tilat = (s: VerivisaState, ctx: RoundContext) => ({ vaki: vaki(ctx).map((uid) => ({ uid, raha: rahaa(s, uid), kuollut: s.kuolleet.includes(uid), sormet: s.sormet[uid] ?? [] })) });
const vaihtoehdot = (s: VerivisaState): OmaVaihtoehto[] => s.anomukset.map((x) => ({ id: x.id, uids: [x.uid] }));
const PEITETTY = '***';
const tehtavanakyma = (s: VerivisaState, ctx: RoundContext) => ({ ...tilat(s, ctx), index: s.i, total: s.q.length, ...julkinenTehtava(s.q[s.i]), nimi: TEHTAVANIMET[s.q[s.i].muoto] });
const vastausnakyma = (s: VerivisaState, ctx: RoundContext, say: string): PhaseView => ({
  kind: 'l-veri-vastaus', ...tehtavanakyma(s, ctx), ...tehtavanRatkaisu(s.q[s.i], s.vastaukset), vastaukset: s.vastaukset, tiesivat: s.tiesivat, kellarissa: s.kellarissa, syy: s.syy, say,
});
const PAKOAIHEET = aihevarasto(VERIAIHEET);

function koevaihe(s: VerivisaState, ctx: RoundContext): PhaseSpec {
  s.stage = 'koe';
  const k = s.koe!;
  const { uhrit, muut } = tilanne(s, ctx);
  const o = kellarinOhje(k.laji, uhrit.length);
  // muut veikkaavat, kuka kuolee. Maljoissa ja anomuksessa heillä on oma tehtävänsä ja saman ajatuksen kirjoittavat kaikki.
  const veikkaus = k.laji !== 'maljat' && k.laji !== 'anomus' && k.laji !== 'mieli' && muut.length > 0;
  const salaisuus = (u: Uid): Record<string, unknown> | undefined => (k.laji === 'luukut' ? { vaarat: k.vaarat } : k.laji === 'nopat' ? { nopat: k.nopat[u] } : undefined);
  const kello = kellarinKello(k, o.ohje);
  return vaihe(
    'koe',
    { kind: 'l-veri-koe', ...tilat(s, ctx), ...julkinenKellarikoe(k), nimi: o.nimi, ohje: o.ohje, uhrit, veikkaus, kello, say: o.ohje },
    {
      ms: kello.johdanto + kello.aika,
      input: 'mc',
      audience: veikkaus || k.laji === 'mieli' ? [...uhrit, ...muut] : uhrit,
      ...(uhrit.length && salaisuus(uhrit[0]) ? { secrets: Object.fromEntries(uhrit.map((u) => [u, salaisuus(u)!])) } : {}),
    },
  );
}

const anomusnakyma = (s: VerivisaState, ctx: RoundContext): PhaseView => ({
  kind: 'l-veri-aanestys', ...tilat(s, ctx), aihe: (s.koe as { aihe: string }).aihe, uhrit: s.kellarissa, options: s.anomukset.map(({ id, text }) => ({ id, text })), say: 'Kenet säästetään? Äänestäkää.',
});

function tulosnakyma(s: VerivisaState, ctx: RoundContext, say = ''): PhaseView {
  const k = s.koe!;
  return {
    kind: 'l-veri-tulos', ...tilat(s, ctx), koe: k, nimi: kellarinOhje(k.laji, 1).nimi, uhrit: s.kellarissa, vastaukset: s.vastaukset, kohtalot: s.kohtalot, ruumis: s.ruumis, saastetty: s.saastetty, osuneet: s.osuneet,
    ...(k.laji === 'anomus' ? { anomukset: s.anomukset, aanet: s.aanet } : {}), ...(say ? { say } : {}),
  };
}

/** Kokeen seuraukset: kuolleet, sormet, rahat, veikkaukset ja viimeisen ruumiin kohtalo. */
function ratkaise(s: VerivisaState, ctx: RoundContext, tulos: Record<Uid, Kohtalo>, veikkaukset: Record<Uid, unknown> = {}) {
  s.kohtalot = {};
  for (const [u, k] of Object.entries(tulos)) {
    // kesken kokeen nukahtanut puhelin ei tapa omistajaansa
    const x = k.elossa || hereilla(ctx, u) || u in s.vastaukset ? k : { elossa: true };
    s.kohtalot[u] = x;
    if (x.raha) maksa(s, u, x.raha);
    if (x.sormi !== undefined) s.sormet[u] = [...(s.sormet[u] ?? []), x.sormi].sort((a, b) => a - b);
    if (x.elossa) teko(ctx, 'selviytyja', u);
  }
  const kuolivat = Object.keys(s.kohtalot).filter((u) => !s.kohtalot[u].elossa);
  s.osuneet = Object.keys(veikkaukset).filter((u) => (veikkaukset[u] === 'ei' ? !kuolivat.length : kuolivat.includes(veikkaukset[u] as Uid)));
  for (const u of s.osuneet) maksa(s, u, KELLARIRAHAT.veto);
  s.ruumis = null;
  s.saastetty = null;
  const jaa = elossa(s, ctx).filter((u) => !kuolivat.includes(u) && hereilla(ctx, u));
  if (kuolivat.length && !jaa.length) {
    const aaveet = vaki(ctx).filter((u) => s.kuolleet.includes(u) && hereilla(ctx, u));
    if (aaveet.length) {
      const uusi = rikkain(s, ctx, aaveet);
      s.ruumis = { uusi, vanha: rikkain(s, ctx, kuolivat) };
      s.kuolleet = s.kuolleet.filter((u) => u !== uusi);
    } else {
      s.saastetty = rikkain(s, ctx, kuolivat);
      s.kohtalot[s.saastetty] = { elossa: true };
    }
  }
  for (const u of kuolivat) if (u !== s.saastetty && !s.kuolleet.includes(u)) s.kuolleet.push(u);
}
/** Armonanomusten äänet ja niiden seuraukset. */
function laskeAanet(s: VerivisaState, ctx: RoundContext, inputs: Record<Uid, TimedInput>) {
  s.aanet = Object.fromEntries(s.anomukset.map((x) => [x.uid, Object.keys(inputs).filter((u) => arvo(inputs, u) === x.id)]));
  ratkaise(s, ctx, anomustenTulos(tilanne(s, ctx).uhrit, Object.fromEntries(Object.entries(s.aanet).map(([u, x]) => [u, x.length])), (u) => s.anomukset.some((x) => x.uid === u)));
}
const isannanSanat = (s: VerivisaState, ctx: RoundContext): string => {
  const x = Object.values(s.kohtalot);
  return ctx.rng.pick(s.ruumis ? ISANTA.ruumis : x.some((k) => !k.elossa) ? ISANTA.kuolema : x.some((k) => k.sormi !== undefined) ? ISANTA.sormi : ISANTA.selvisi);
};

/** Vastaus on bittikartta: 1 = ensimmäinen sopii, 2 = toinen, 4 = kolmas. */
const osumia = (a: Juoksuaihe, raw: unknown, n: number): number => (isInt(raw) ? a.oikein.slice(0, n).filter((x, i) => x === !!(raw & (1 << i))).length : 0);
const nahdaan = (p: Pako, u: Uid) => (p.karki === u ? 2 : 3);

/** Järjestys paossa: pisimmällä oleva ensin. Tasatilanteessa ruumis pysyy sillä, jolla se on ja sitten ratkaisee raha. */
export const pakojarjestys = (p: Pick<Pako, 'pos' | 'elavat' | 'kiinni'>, raha: Record<Uid, number>): Uid[] =>
  Object.keys(p.pos).filter((u) => !p.kiinni.includes(u))
    .sort((a, b) => p.pos[b] - p.pos[a] || Number(p.elavat.includes(b)) - Number(p.elavat.includes(a)) || (raha[b] ?? 0) - (raha[a] ?? 0) || a.localeCompare(b));

function aloitaPako(s: VerivisaState, ctx: RoundContext): Pako {
  const uids = vaki(ctx);
  let elavat = elossa(s, ctx);
  if (!elavat.length && uids.length) elavat = [rikkain(s, ctx, uids)];
  s.kuolleet = uids.filter((u) => !elavat.includes(u));
  const max = Math.max(1, ...uids.map((u) => rahaa(s, u)));
  const pos = Object.fromEntries(uids.map((u) => [u, (elavat.includes(u) ? VERI.etumatka : 0) + Math.round((VERI.rahaetu * rahaa(s, u)) / max)]));
  return { pos, ennen: { ...pos }, elavat, kiinni: [], isanta: VERI.isanta, kierros: 0, karki: null, aiheet: arvoAiheet(ctx.rng, PAKOAIHEET, VERI.kierroksia), askeleet: {}, vaihdot: [], voittaja: null };
}

/** Yksi paon kierros: askeleet, ruumiiden vaihdot ja Isännän saaliit. Kärjessä olevaa Isäntä ei saa koskaan kiinni. */
export function juokse(p: Pako, askeleet: Record<Uid, number>, raha: Record<Uid, number>) {
  p.ennen = { ...p.pos };
  p.askeleet = askeleet;
  for (const [u, n] of Object.entries(askeleet)) p.pos[u] += n;
  // ruumiita on yhtä monta kuin eläviä: ne ovat aina niillä, jotka ovat pisimmällä
  const vanhat = p.elavat;
  const uudet = pakojarjestys(p, raha).slice(0, vanhat.length);
  const menettaneet = vanhat.filter((u) => !uudet.includes(u));
  p.vaihdot = uudet.filter((u) => !vanhat.includes(u)).map((uusi, i) => ({ uusi, vanha: menettaneet[i] }));
  p.elavat = uudet;
  p.isanta += VERI.vauhti[p.kierros > 1 ? 1 : 0];
  const [karki, ...muut] = pakojarjestys(p, raha);
  p.kiinni = [...p.kiinni, ...muut.filter((u) => p.pos[u] <= p.isanta)];
  p.elavat = p.elavat.filter((u) => !p.kiinni.includes(u));
  const jaljella = Object.keys(p.pos).length - p.kiinni.length;
  if (karki && (p.pos[karki] >= VERI.maali || jaljella === 1 || p.kierros >= VERI.kierroksia)) p.voittaja = karki;
}
const pakonakyma = (p: Pako) => ({
  pako: { maali: VERI.maali, isanta: p.isanta, kierros: p.kierros, karki: p.karki, juoksijat: Object.keys(p.pos).map((uid) => ({ uid, pos: p.pos[uid], ennen: p.ennen[uid], elava: p.elavat.includes(uid), kiinni: p.kiinni.includes(uid) })) },
});

export const verivisa: GameMode<VerivisaState> = {
  id: 'verivisa',
  minPlayers: 2,
  leiri: { pool: 'veri', take: valintoja, lisa: 'veriMuut' },
  init(ctx) {
    // kysymykset helpoimmasta vaikeimpaan: loppua kohti tietämättömiä on enemmän
    const kysymykset = [...((ctx.questions.items ?? []) as VeriItem[])].sort((a, b) => a.vaikeus - b.vaikeus);
    const q = kokoaTehtavat(ctx.rng, kysymykset, (ctx.questions.lisa ?? []) as VeriMuu[], ctx.count, vaki(ctx).length);
    return {
      q, i: -1, stage: 'alku', raha: {}, kuolleet: [], sormet: {}, kellarissa: [], syy: null, tiesivat: [], koe: null, kaytetyt: [], vastaukset: {}, anomukset: [], aanet: {}, kohtalot: {},
      ruumis: null, saastetty: null, osuneet: [], pako: null,
    };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'loppu') return 'round-end';
    if (s.stage === 'alku' && s.i < 0 && s.q.length) {
      s.i = 0;
      return vaihe('alku', { kind: 'l-veri-alku', ...tilat(s, ctx), total: s.q.length, say: ctx.rng.pick(ISANTA.alku) });
    }
    if (s.stage === 'kysymys') {
      s.stage = 'vastaus';
      const { muoto } = s.q[s.i];
      return vaihe('vastaus', vastausnakyma(s, ctx, ctx.rng.pick(s.syy === 'kaikki' ? (muoto === 'tuomio' ? ISANTA.tasan : ISANTA.kaikki) : s.syy !== 'vaarin' ? ISANTA.yksin : muoto === 'valinta' ? ISANTA.vaarin : ISANNAN_TEHTAVAT[muoto].vaarin)));
    }
    if (s.stage === 'vastaus' && s.kellarissa.length) {
      const t = tilanne(s, ctx);
      const k = (s.koe = uusiKellarikoe(ctx.rng, s.kaytetyt, t));
      if (k.laji === 'maljat' && t.muut.some((u) => hereilla(ctx, u))) {
        s.stage = 'ansa';
        return vaihe('ansa', { kind: 'l-veri-ansa', ...tilat(s, ctx), nimi: kellarinOhje(k.laji, 1).nimi, ohje: MYRKYTYSOHJE, uhrit: t.uhrit, say: MYRKYTYSOHJE }, { input: 'mc', audience: t.muut });
      }
      return koevaihe(s, ctx);
    }
    if (s.stage === 'ansa') return koevaihe(s, ctx);
    // yhdestä anomuksesta ei äänestetä: kirjoittaja säästyy ja muut eivät
    if (s.stage === 'koe' && s.koe!.laji === 'anomus' && s.anomukset.length > 1) {
      s.stage = 'aanestys';
      return vaihe('aanestys', anomusnakyma(s, ctx), {
        input: 'choice', audience: vaki(ctx), secrets: Object.fromEntries(vaki(ctx).map((u) => [u, { omat: s.anomukset.filter((x) => x.uid === u).map((x) => x.id) }])),
      });
    }
    if (s.stage === 'koe' || s.stage === 'aanestys') {
      s.stage = 'tulos';
      return vaihe('tulos', tulosnakyma(s, ctx, isannanSanat(s, ctx)));
    }
    if (s.stage === 'pako') {
      s.stage = 'pako-tulos';
      const p = s.pako!;
      const a = p.aiheet[p.kierros - 1];
      return vaihe('pako-tulos', { kind: 'l-veri-pako-tulos', ...tilat(s, ctx), ...pakonakyma(p), prompt: a.prompt, items: a.items.map((x) => x.n), oikein: a.oikein, vastaukset: s.vastaukset, askeleet: p.askeleet, vaihdot: p.vaihdot, ...(p.vaihdot.length ? { say: ctx.rng.pick(ISANTA.ruumis) } : {}) });
    }
    if (s.stage === 'pako-tulos' && s.pako!.voittaja) {
      s.stage = 'loppu';
      const p = s.pako!;
      return vaihe('loppu', { kind: 'l-veri-loppu', ...tilat(s, ctx), ...pakonakyma(p), voittaja: p.voittaja, say: ctx.rng.pick(ISANTA.voitto) });
    }
    if (s.stage === 'ovi' || s.stage === 'pako-tulos') {
      s.stage = 'pako';
      const p = s.pako!;
      const [eka, toka] = pakojarjestys(p, s.raha);
      p.karki = toka && p.pos[eka] > p.pos[toka] ? eka : null;
      const a = p.aiheet[p.kierros++];
      return vaihe('pako', { kind: 'l-veri-pako', ...tilat(s, ctx), ...pakonakyma(p), prompt: a.prompt, items: a.items.map((x) => x.n) }, { input: 'mc', audience: vaki(ctx).filter((u) => u in p.pos && !p.kiinni.includes(u)) });
    }
    if (s.stage !== 'alku') s.i++;
    if (!vaki(ctx).length) return 'round-end';
    if (s.i >= s.q.length) {
      s.stage = 'ovi';
      s.pako = aloitaPako(s, ctx);
      return vaihe('ovi', { kind: 'l-veri-ovi', ...tilat(s, ctx), ...pakonakyma(s.pako), say: ctx.rng.pick(ISANTA.ovi) });
    }
    s.stage = 'kysymys';
    const q = s.q[s.i];
    if (q.muoto !== 'valinta' && q.id) (ctx.stats.kortit ??= []).push(q.id);
    const salaisuudet = vaki(ctx).map((u) => [u, tehtavanSalaisuus(q, s.sormet[u] ?? [])] as const).filter((x): x is [Uid, Record<string, unknown>] => !!x[1]);
    // kysymystä ei lueta, mutta uuden tehtävän Isäntä esittelee
    return vaihe('kysymys', { kind: 'l-veri-kysymys', ...tehtavanakyma(s, ctx), ...(q.muoto === 'valinta' ? {} : { say: ISANNAN_TEHTAVAT[q.muoto].alku }) }, { input: 'mc', audience: vaki(ctx), ...(salaisuudet.length ? { secrets: Object.fromEntries(salaisuudet) } : {}) });
  },
  validateInput(s, phase, raw, p, ctx) {
    if (!phase.input || lapsena(ctx, p.uid)) return hylkaa('no-input');
    if (phase.name === 'kysymys') return kelpaaTehtavaan(s.q[s.i], raw, s.sormet[p.uid] ?? [], vaki(ctx));
    if (phase.name === 'ansa') return valinta(raw, MUKEJA);
    if (phase.name === 'aanestys') return omaAani(vaihtoehdot(s), raw, p.uid);
    if (phase.name === 'pako') return valinta(raw, 1 << nahdaan(s.pako!, p.uid));
    const k = s.koe!;
    if (s.kellarissa.includes(p.uid) || k.laji === 'mieli') {
      if (k.laji === 'mieli' || k.laji === 'anomus') {
        const t = teksti(raw, KELLARITEKSTI[k.laji]);
        return t.ok && kelpaaKellarissa(k, t.value) ? t : t.ok ? hylkaa('empty') : t;
      }
      return kelpaaKellarissa(k, raw, s.sormet[p.uid]) ? hyvaksy(raw) : hylkaa('invalid');
    }
    return raw === 'ei' || s.kellarissa.includes(raw as Uid) ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    const saatu = vastaukset(inputs);
    if (phase.name === 'kysymys') {
      s.vastaukset = saatu;
      const q = s.q[s.i];
      const elavat = elossa(s, ctx).filter((u) => hereilla(ctx, u));
      const oikein = tehtavanOikein(q, saatu, elavat, s.sormet);
      s.tiesivat = Object.keys(inputs).filter(oikein);
      for (const u of s.tiesivat) {
        maksa(s, u, VERI.oikein);
        if (onTietoa(q)) teko(ctx, 'tietopankki', u);
      }
      if (onTietoa(q)) mittaa(ctx, 'tieto', Object.keys(inputs), oikein);
      s.kellarissa = elavat.filter((u) => !oikein(u));
      s.syy = s.kellarissa.length ? 'vaarin' : null;
      if (!s.kellarissa.length && elavat.length > 1) {
        s.kellarissa = [rikkain(s, ctx, elavat)];
        s.syy = 'kaikki';
      }
      s.koe = null;
      s.kohtalot = {};
      s.anomukset = [];
      s.aanet = {};
      s.osuneet = [];
    }
    if (phase.name === 'ansa') Object.assign(s.koe!, myrkyta(ctx.rng, Object.keys(inputs).map((u) => [u, arvo(inputs, u) as number])));
    if (phase.name === 'koe') {
      const k = s.koe!;
      const t = tilanne(s, ctx);
      s.vastaukset = saatu;
      if (k.laji === 'anomus') {
        s.anomukset = ctx.rng.shuffle(t.uhrit.filter((u) => u in saatu)).map((uid, i) => ({ id: `a${i}`, uid, text: muotoile(saatu[uid] as string) }));
        if (s.anomukset.length < 2) laskeAanet(s, ctx, {});
      } else {
        const veikkaukset = k.laji === 'mieli' ? {} : Object.fromEntries(Object.entries(saatu).filter(([u]) => !s.kellarissa.includes(u)));
        ratkaise(s, ctx, kohtalot(k, (u) => saatu[u], t, ctx.rng), veikkaukset);
        if (k.laji === 'maljat') {
          for (const u of Object.keys(s.kohtalot)) {
            if (s.kohtalot[u].elossa) continue;
            for (const m of k.myrkyttajat[saatu[u] as number] ?? []) {
              maksa(s, m, KELLARIRAHAT.myrkky);
              teko(ctx, 'myrkyttaja', m);
            }
          }
        }
        if (k.laji === 'mieli') {
          // pelastaja palkitaan: saman sanan kirjoittanut
          const pelastivat = t.muut.filter((u) => typeof saatu[u] === 'string' && t.uhrit.some((x) => kohtalot(k, (y) => (y === x || y === u ? saatu[y] : undefined), { ...t, uhrit: [x], muut: [u] }, ctx.rng)[x].elossa));
          for (const u of pelastivat) maksa(s, u, KELLARIRAHAT.mieli);
          s.osuneet = pelastivat;
        }
        if (KELLARIN_TAIDOT.includes(k.laji)) mittaa(ctx, 'kellari', t.uhrit.filter((u) => u in saatu), (u) => !!s.kohtalot[u]?.elossa && s.kohtalot[u].sormi === undefined);
      }
    }
    if (phase.name === 'aanestys') {
      laskeAanet(s, ctx, inputs);
    }
    if (phase.name === 'pako') {
      s.vastaukset = saatu;
      const p = s.pako!;
      const a = p.aiheet[p.kierros - 1];
      juokse(p, Object.fromEntries(Object.keys(p.pos).filter((u) => !p.kiinni.includes(u)).map((u) => [u, osumia(a, arvo(inputs, u), nahdaan(p, u))])), s.raha);
      s.kuolleet = Object.keys(p.pos).filter((u) => !p.elavat.includes(u));
      for (const x of p.vaihdot) teko(ctx, 'ruumiinryosto', x.uusi);
    }
    const deltas: Record<Uid, number> = {};
    if (phase.name === 'loppu') {
      const p = s.pako!;
      for (const [u, n] of Object.entries(p.pos)) deltas[u] = u === p.voittaja ? 300 : pisteet(Math.min(1, n / VERI.maali), 200);
    }
    const muuttuneet = vaki(ctx).filter((u) => ctx.players[u].alive === s.kuolleet.includes(u));
    return { deltas, ...(muuttuneet.length ? { patches: Object.fromEntries(muuttuneet.map((u) => [u, { alive: !s.kuolleet.includes(u) }])) } : {}) };
  },
  /** Vetäjä voi peittää asiattoman tekstin armonanomuksista ja sanoista. */
  moderate(s, phase, uid, ctx) {
    if (typeof s.vastaukset[uid] !== 'string') return null;
    if (phase.name === 'vastaus') {
      // vain kirjoitettu nimi peitetään: äänestyksessä vastaus on pelaajan tunnus
      if (s.q[s.i].muoto !== 'kuka') return null;
      s.vastaukset[uid] = PEITETTY;
      return vastausnakyma(s, ctx, phase.view.say as string);
    }
    s.vastaukset[uid] = PEITETTY;
    for (const x of s.anomukset) if (x.uid === uid) x.text = PEITETTY;
    if (phase.name === 'aanestys') return anomusnakyma(s, ctx);
    return phase.name === 'tulos' ? tulosnakyma(s, ctx, phase.view.say as string) : null;
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    const { rng } = ctx;
    if (p.name === 'ansa') return rng.int(MUKEJA);
    if (p.name === 'aanestys') {
      const muut = s.anomukset.filter((x) => x.uid !== u);
      return muut.length ? rng.pick(muut).id : null;
    }
    if (p.name === 'pako') return s.pako!.aiheet[s.pako!.kierros - 1].oikein.slice(0, nahdaan(s.pako!, u)).reduce((a, x, i) => a + ((rng.next() < 0.75 ? x : !x) ? 1 << i : 0), 0);
    if (p.name === 'kysymys') return botinTehtava(s.q[s.i], s.sormet[u] ?? [], vaki(ctx), rng);
    const k = s.koe!;
    if (k.laji === 'mieli') return rng.pick(['Kellari', 'Kirves', 'Metsä', 'Veitsi']);
    if (!s.kellarissa.includes(u)) return rng.next() < 0.4 ? 'ei' : rng.pick(s.kellarissa);
    const osaa = rng.next() < 0.6;
    switch (k.laji) {
      case 'sormi': return rng.pick([...[0, 1, 2, 3].filter((x) => !s.sormet[u]?.includes(x)), KIELTAYTYY]);
      case 'puukko': return osaa ? k.jono : k.jono.map((x) => (rng.next() < 0.25 ? rng.int(VALEJA) : x));
      case 'ovet': return osaa ? k.oikea : rng.int(k.kyltit.length);
      case 'anomus': return rng.pick(['Osaan keittää hyvää kahvia', 'Olen teille velkaa', 'Kukaan muu ei löydä ulos täältä', 'Tiedän, missä avain on']);
      case 'epaillyt': return k.kysymykset.map((x) => (osaa ? x.oikea : rng.int(x.options.length)));
      case 'salkku': return rng.next() < 0.35 ? 1 : 0;
      case 'hissit': return rng.next() < 0.75 ? 0 : 1;
      case 'maljat': return rng.int(MUKEJA);
      case 'luukut': {
        const x = rng.shuffle(Array.from({ length: KAAPPEJA }, (_, i) => i)).slice(0, KAAPIT.pakko + rng.int(3));
        const ansa = x.findIndex((i) => k.vaarat.includes(i));
        return ansa < 0 ? x : x.slice(0, ansa + 1);
      }
      case 'vieraat': return osaa ? k.oikea : rng.pick(k.vaihtoehdot);
      case 'lunnas': return osaa ? k.viesti : k.viesti.split(' ').slice(0, 3).join(' ');
      case 'verisana': return osaa ? k.sana : k.kirjaimet;
      case 'ehdot': return osaa ? [...k.oikeat] : k.oikeat.slice(1);
      case 'verta': return k.raja + (osaa ? rng.int(6) : -1 - rng.int(12));
      case 'nopat': {
        let n = 1;
        while (noppasumma(k.nopat[u] ?? [], n) < k.tavoite) n++;
        return n;
      }
    }
  }),
};
