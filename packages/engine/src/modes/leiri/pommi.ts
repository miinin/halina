import { teko } from '../../muistot.ts';
import type { GameMode, Rng, RoundContext, TimedInput, Uid } from '../../types.ts';
import { arvo, hylkaa, hyvaksy, kaikkiLaitteet, lapsena, vaihe } from './yhteiset.ts';

/**
 * Pommi saunassa: kuusi vaihetta, ja jokaisessa on kaikilla tekemistä yhtä aikaa. Joka toinen vaihe on koko porukan
 * yhteinen tehtävä, jossa jokaisen puhelimessa on oma palansa. Joka toisessa pelaajat ovat pareittain omien
 * laitteidensa kimpussa: toinen näkee laitteen, toisella on ohjeet, ja osat vaihtuvat. Kaikki voittavat tai häviävät
 * yhdessä. Tehtävät ja ohjeet arvotaan joka pommiin, joten niitä ei voi opetella ulkoa.
 */

export const POMMI_VIRHEITA = 3;
export const POMMI_MODUULEJA = 6;
const AIKA_MS = 360_000;
/** lisäaika, kun mukana on lapsi */
const LAPSILLE_LISAA_MS = 60_000;
const VIRHE_MS = 15_000;
/** kaikkien pitää painaa näin lyhyen ajan sisällä, kun painetaan yhtä aikaa */
export const YHTA_AIKAA_MS = 2500;

export const POMMI_VARIT = [
  { nimi: 'punainen', monikko: 'punaisia', alin: 'alin punainen', hex: '#e0392f' },
  { nimi: 'keltainen', monikko: 'keltaisia', alin: 'alin keltainen', hex: '#f2c71f' },
  { nimi: 'sininen', monikko: 'sinisiä', alin: 'alin sininen', hex: '#2f78d0' },
  { nimi: 'vihreä', monikko: 'vihreitä', alin: 'alin vihreä', hex: '#3a9d4c' },
];
export const POMMI_KUVAT = [
  ['frog', 'Sammakko'], ['key', 'Avain'], ['mushroom', 'Sieni'], ['anchor', 'Ankkuri'], ['owl', 'Pöllö'], ['socks', 'Sukat'],
  ['water-drop', 'Pisara'], ['ringing-bell', 'Kello'], ['strawberry', 'Mansikka'], ['crown', 'Kruunu'], ['snail', 'Etana'], ['umbrella', 'Sateenvarjo'],
].map(([e, n]) => ({ e, n }));
const ELAIMET = [['bear-face', 'Karhu'], ['fox', 'Kettu'], ['hedgehog', 'Siili'], ['duck', 'Ankka']].map(([e, n]) => ({ e, n }));

type Kuvake = { e: string; n: string };
/** Purkajan näkemä laite. Värit ovat POMMI_VARIT-taulukon indeksejä. */
export type Moduuli =
  | { laji: 'johdot'; johdot: number[] }
  | { laji: 'kuvat'; kuvat: Kuvake[] }
  | { laji: 'taulukko'; vari: number; elain: Kuvake }
  | { laji: 'koodi'; valot: number[] };
/** Ohjeen sivu, joka näkyy muille */
export type Sivu =
  | { laji: 'johdot'; useita: number; puuttuu: number; alin: number }
  | { laji: 'kuvat'; jarjestys: Kuvake[] }
  | { laji: 'taulukko'; elaimet: Kuvake[]; rivit: number[][] }
  | { laji: 'koodi'; vaihto: number[] };
const LAJIT: Moduuli['laji'][] = ['johdot', 'kuvat', 'taulukko', 'koodi'];
const VARI_IDT = [0, 1, 2, 3];

function teeSivut(rng: Rng): Sivu[] {
  const [useita, puuttuu, alin] = rng.shuffle(VARI_IDT);
  // jokainen väri vaihtuu toiseksi: kierto sekoitetussa järjestyksessä
  const kierto = rng.shuffle(VARI_IDT);
  const vaihto = VARI_IDT.map((c) => kierto[(kierto.indexOf(c) + 1) % 4]);
  return [
    { laji: 'johdot', useita, puuttuu, alin },
    { laji: 'kuvat', jarjestys: rng.shuffle(POMMI_KUVAT) },
    { laji: 'taulukko', elaimet: ELAIMET, rivit: VARI_IDT.map(() => rng.shuffle([1, 2, 3, 4])) },
    { laji: 'koodi', vaihto },
  ];
}

function teeModuuli(laji: Moduuli['laji'], rng: Rng): Moduuli {
  switch (laji) {
    case 'johdot':
      return { laji, johdot: Array.from({ length: 4 }, () => rng.int(4)) };
    case 'kuvat':
      return { laji, kuvat: rng.shuffle(POMMI_KUVAT).slice(0, 4) };
    case 'taulukko':
      return { laji, vari: rng.int(4), elain: rng.pick(ELAIMET) };
    case 'koodi':
      return { laji, valot: Array.from({ length: 3 }, () => rng.int(4)) };
  }
}

/** Oikea vastaus ohjeen mukaan: johdon tai napin järjestysnumero, taulukon luku tai värikoodi. */
export function ratkaisu(m: Moduuli, sivut: Sivu[]): string {
  const sivu = sivut.find((x) => x.laji === m.laji)!;
  if (m.laji === 'johdot' && sivu.laji === 'johdot') {
    // ensimmäinen sopiva sääntö pätee
    if (m.johdot.filter((c) => c === sivu.useita).length >= 2) return String(m.johdot.lastIndexOf(sivu.useita));
    if (!m.johdot.includes(sivu.puuttuu)) return '0';
    if (m.johdot[m.johdot.length - 1] === sivu.alin) return '1';
    return String(m.johdot.length - 1);
  }
  if (m.laji === 'kuvat' && sivu.laji === 'kuvat') {
    const sija = m.kuvat.map((k) => sivu.jarjestys.findIndex((x) => x.e === k.e));
    return String(sija.indexOf(Math.min(...sija)));
  }
  if (m.laji === 'taulukko' && sivu.laji === 'taulukko') return String(sivu.rivit[m.vari][sivu.elaimet.findIndex((x) => x.e === m.elain.e)]);
  if (m.laji === 'koodi' && sivu.laji === 'koodi') return m.valot.map((c) => sivu.vaihto[c]).join('');
  throw new Error('sivu puuttuu');
}
const MUOTO: Record<Moduuli['laji'], RegExp> = { johdot: /^[0-3]$/, kuvat: /^[0-3]$/, taulukko: /^[1-4]$/, koodi: /^[0-3]{3}$/ };

/** Koko porukan yhteiset tehtävät. Jokaisella on oma pala, eikä kukaan pärjää ilman muita. */
export type YhteinenLaji = 'jarjestys' | 'vivut' | 'lamput' | 'parit' | 'yhdessa';
/** Yhden puhelimen pala yhteisestä tehtävästä */
export type Pala =
  /** paina, kun on oman kuvan vuoro; vihje kertoo ensimmäisen kuvan tai kahden kuvan järjestyksen */
  | { laji: 'jarjestys'; oma: Kuvake; ennen: Kuvake | null; jalkeen: Kuvake }
  /** kerro toiselle, mihin väriin hänen vipunsa kuuluu */
  | { laji: 'vivut'; uid: Uid; vari: number }
  /** laskekaa yhteen kaikkien puhelimien lamput */
  | { laji: 'lamput'; lamput: number[] }
  /** etsi se, jolla on sama kuva */
  | { laji: 'parit'; oma: Kuvake }
  | { laji: 'yhdessa' };

interface Ryhma {
  jasenet: Uid[];
  purkaja: Uid;
  moduuli: Moduuli;
  ok: boolean;
}
interface PommiState {
  n: number;
  i: number;
  stage: 'start' | 'valmis' | 'purku' | 'reveal';
  sivut: Sivu[];
  /** vaiheet järjestyksessä: yhteinen tehtävä tai laitteet pareittain */
  vaiheet: (YhteinenLaji | 'laite')[];
  laji: YhteinenLaji | 'laite';
  /** pareittain purettavat laitteet */
  ryhmat: Ryhma[];
  /** yhteisen tehtävän palat ja oikeat vastaukset */
  palat: Record<Uid, Pala>;
  oikeat: Record<Uid, string[]>;
  /** järjestystehtävän oikea järjestys */
  jono: Uid[];
  /** lamput: laskettava väri ja vaihtoehdot */
  vari: number;
  luvut: number[];
  k: number;
  /** aikaa jäljellä, ms */
  aika: number;
  virheet: number;
  viime: 'oikein' | 'vaarin' | null;
  loppu: 'purettu' | 'pamahti' | null;
  /** purettuja pommeja koko pelissä */
  purettuja: number;
}

/** Parit (parittomalla määrällä yksi kolmikko). Lapsi saa parikseen aikuisen, jos aikuisia riittää. */
export function pommiRyhmat(ctx: RoundContext): Uid[][] {
  const uids = ctx.rng.shuffle(kaikkiLaitteet(ctx));
  const jono = [...uids.filter((u) => lapsena(ctx, u)), ...uids.filter((u) => !lapsena(ctx, u))];
  const g = Math.max(1, Math.floor(jono.length / 2));
  return Array.from({ length: g }, (_, i) => jono.filter((_, j) => j % g === i));
}

const YHTEISET: YhteinenLaji[] = ['jarjestys', 'vivut', 'lamput', 'parit', 'yhdessa'];
/** Tehtävät, jotka toimivat tällä pelaajamäärällä. */
const sopivat = (n: number) => YHTEISET.filter((x) => (x === 'parit' ? n >= 4 && n <= POMMI_KUVAT.length * 2 : x === 'jarjestys' ? n <= POMMI_KUVAT.length : true));

/** Arpoo vaiheen k tehtävän. */
function teeVaihe(s: PommiState, ctx: RoundContext) {
  const uids = ctx.rng.shuffle(kaikkiLaitteet(ctx));
  const kuvat = ctx.rng.shuffle(POMMI_KUVAT);
  s.laji = s.vaiheet[s.k];
  s.palat = {};
  s.oikeat = {};
  s.jono = [];
  if (s.laji === 'laite') {
    const kerta = s.vaiheet.slice(0, s.k).filter((x) => x === 'laite').length;
    const lajit = ctx.rng.shuffle(LAJIT);
    // kesken tullut tai herätetty puhelin pienimpään ryhmään
    const koko = (r: Ryhma) => r.jasenet.filter((u) => uids.includes(u)).length;
    for (const u of uids) if (s.ryhmat.length && !s.ryhmat.some((r) => r.jasenet.includes(u))) s.ryhmat.reduce((a, b) => (koko(b) < koko(a) ? b : a)).jasenet.push(u);
    // ryhmät pysyvät samoina, mutta purkaja vaihtuu
    s.ryhmat = s.ryhmat.map((r, i) => {
      const jasenet = r.jasenet.filter((u) => uids.includes(u));
      return { jasenet, purkaja: jasenet[kerta % Math.max(1, jasenet.length)] ?? '', moduuli: teeModuuli(lajit[i % lajit.length], ctx.rng), ok: jasenet.length < 2 };
    });
    return;
  }
  uids.forEach((u, i) => {
    const seuraava = uids[(i + 1) % uids.length];
    switch (s.laji) {
      case 'jarjestys':
        // vihje ei koske omaa kuvaa, kun pelaajia on vähintään kolme: järjestys selviää vain puhumalla
        s.palat[seuraava] = { laji: 'jarjestys', oma: kuvat[(i + 1) % uids.length], ennen: i ? kuvat[i - 1] : null, jalkeen: kuvat[i] };
        s.oikeat[u] = ['1'];
        s.jono.push(u);
        break;
      case 'vivut': {
        const vari = ctx.rng.int(POMMI_VARIT.length);
        s.palat[u] = { laji: 'vivut', uid: seuraava, vari };
        s.oikeat[seuraava] = [String(vari)];
        break;
      }
      case 'lamput':
        s.palat[u] = { laji: 'lamput', lamput: Array.from({ length: 3 }, () => ctx.rng.int(POMMI_VARIT.length)) };
        break;
      case 'parit': {
        const g = Math.floor(uids.length / 2);
        s.palat[u] = { laji: 'parit', oma: kuvat[i % g] };
        s.oikeat[u] = uids.filter((x, j) => x !== u && j % g === i % g);
        break;
      }
      case 'yhdessa':
        s.palat[u] = { laji: 'yhdessa' };
        s.oikeat[u] = ['1'];
    }
  });
  if (s.laji === 'lamput') {
    const kaikki = Object.values(s.palat).flatMap((p) => (p.laji === 'lamput' ? p.lamput : []));
    s.vari = ctx.rng.pick(kaikki);
    const n = kaikki.filter((x) => x === s.vari).length;
    const alku = Math.max(0, n - ctx.rng.int(6));
    s.luvut = Array.from({ length: 6 }, (_, i) => alku + i);
    for (const u of uids) s.oikeat[u] = [String(n)];
  }
}

/**
 * Menikö yhteinen tehtävä oikein. Lähtenyttä pelaajaa ei odoteta, eikä kukaan häviä siksi,
 * että tarvittava tieto oli sammuneessa puhelimessa: silloin mikä tahansa vastaus kelpaa.
 */
function onnistui(s: PommiState, inputs: Record<Uid, TimedInput>, uids: Uid[]): boolean {
  const palat = Object.entries(s.palat);
  const poissa = (u: Uid) => !uids.includes(u);
  const eiTietoa = (u: Uid): boolean => {
    if (s.laji === 'lamput') return palat.some(([x]) => poissa(x));
    if (s.laji === 'vivut') return palat.some(([x, p]) => p.laji === 'vivut' && p.uid === u && poissa(x));
    return s.laji === 'parit' && s.oikeat[u].every(poissa);
  };
  if (!uids.every((u) => eiTietoa(u) || s.oikeat[u].includes(String(arvo(inputs, u))))) return false;
  const ajat = uids.map((u) => inputs[u].ms);
  if (s.laji === 'yhdessa') return Math.max(...ajat) - Math.min(...ajat) <= YHTA_AIKAA_MS;
  if (s.laji !== 'jarjestys') return true;
  const jono = s.jono.filter((u) => uids.includes(u)).map((u) => inputs[u].ms);
  return jono.every((ms, i) => !i || jono[i - 1] <= ms);
}

export const pommi: GameMode<PommiState> = {
  id: 'pommi',
  // kahdestaan peli olisi vain ohjeen lukemista toiselle: kolmella ohje jakautuu useaan puhelimeen
  minPlayers: 3,
  init: (ctx) => ({
    n: ctx.count, i: -1, stage: 'start', sivut: [], vaiheet: [], laji: 'laite', ryhmat: [], palat: {}, oikeat: {}, jono: [], vari: 0, luvut: [], k: 0, aika: 0, virheet: 0, viime: null,
    loppu: null, purettuja: 0,
  }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.n, k: s.k, maara: POMMI_MODUULEJA, virheet: s.virheet, virheita: POMMI_VIRHEITA });
    if ((s.stage === 'valmis' || s.stage === 'purku') && !s.loppu) {
      s.stage = 'purku';
      const ms = Math.max(1000, Math.round(s.aika));
      if (s.laji !== 'laite') {
        const julki = s.laji === 'lamput' ? { vari: s.vari, luvut: s.luvut } : {};
        return vaihe('purku', { kind: 'l-pommi-purku', ...base(), viime: s.viime, laji: s.laji, ...julki }, { input: 'choice', audience: Object.keys(s.palat), ms, secrets: Object.fromEntries(Object.entries(s.palat).map(([u, pala]) => [u, { pala }])) });
      }
      const secrets: Record<Uid, Record<string, unknown>> = {};
      for (const r of s.ryhmat) {
        if (r.ok) continue;
        const muut = r.jasenet.filter((u) => u !== r.purkaja);
        secrets[r.purkaja] = { moduuli: r.moduuli };
        muut.forEach((u, i) => (secrets[u] = { purkaja: r.purkaja, sivut: s.sivut.filter((_, j) => j % muut.length === i) }));
      }
      const ryhmat = s.ryhmat.filter((r) => r.jasenet.length > 1).map(({ jasenet, purkaja, ok }) => ({ jasenet, purkaja, ok }));
      return vaihe('purku', { kind: 'l-pommi-purku', ...base(), viime: s.viime, laji: s.laji, ryhmat }, { input: 'choice', audience: s.ryhmat.filter((r) => !r.ok).map((r) => r.purkaja), ms, secrets });
    }
    if (s.stage === 'purku') {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-pommi-reveal', ...base(), purettu: s.loppu === 'purettu', aika: Math.round(s.aika / 1000), purettuja: s.purettuja });
    }
    const uids = kaikkiLaitteet(ctx);
    if (++s.i >= s.n || uids.length < 2) return 'round-end';
    s.stage = 'valmis';
    s.sivut = teeSivut(ctx.rng);
    const yhteiset = ctx.rng.shuffle(sopivat(uids.length));
    s.vaiheet = Array.from({ length: POMMI_MODUULEJA }, (_, i) => (i % 2 ? 'laite' : yhteiset[(i / 2) % yhteiset.length]));
    s.ryhmat = pommiRyhmat(ctx).map((jasenet) => ({ jasenet, purkaja: jasenet[0], moduuli: { laji: 'johdot', johdot: [] }, ok: false }));
    s.k = 0;
    s.virheet = 0;
    s.viime = null;
    s.loppu = null;
    s.aika = AIKA_MS + (uids.some((u) => lapsena(ctx, u)) ? LAPSILLE_LISAA_MS : 0);
    teeVaihe(s, ctx);
    return vaihe('valmis', { kind: 'l-pommi-valmis', ...base(), aika: s.aika / 1000 }, { input: 'ready', audience: uids });
  },
  validateInput(s, phase, raw, p, ctx) {
    if (phase.input === 'ready') return raw === true ? hyvaksy(true) : hylkaa('invalid');
    if (phase.input !== 'choice' || typeof raw !== 'string') return hylkaa('invalid');
    const r = s.ryhmat.find((x) => x.purkaja === p.uid);
    const ok = {
      laite: () => !!r && MUOTO[r.moduuli.laji].test(raw),
      vivut: () => /^[0-3]$/.test(raw),
      lamput: () => s.luvut.includes(Number(raw)),
      parit: () => raw !== p.uid && !!ctx.players[raw],
      jarjestys: () => raw === '1',
      yhdessa: () => raw === '1',
    }[s.laji]();
    return ok ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name !== 'purku') return { deltas: {} };
    const uids = (phase.audience as Uid[]).filter((u) => ctx.players[u]?.connected);
    if (uids.some((u) => !inputs[u])) {
      s.aika = 0;
      s.loppu = 'pamahti';
      return { deltas: {} };
    }
    // vaiheen kesto voi olla nopeutettu testejä varten
    s.aika = Math.max(0, s.aika * (1 - Math.max(0, ...uids.map((u) => inputs[u].ms)) / Math.max(1, phase.durationMs)));
    let ok = true;
    if (s.laji === 'laite') {
      for (const r of s.ryhmat) {
        if (r.ok) continue;
        // purkaja tai kaikki neuvojat lähtivät kesken: muut jatkavat ilman tätä laitetta
        const kesken = !uids.includes(r.purkaja) || !r.jasenet.some((u) => u !== r.purkaja && ctx.players[u]?.connected);
        r.ok = kesken || arvo(inputs, r.purkaja) === ratkaisu(r.moduuli, s.sivut);
        if (r.ok && !kesken) teko(ctx, 'purkumestari', r.purkaja);
        // väärin mennyt laite arvotaan uudelleen, valmiit pysyvät valmiina
        else r.moduuli = teeModuuli(r.moduuli.laji, ctx.rng);
        ok &&= r.ok;
      }
    } else ok = onnistui(s, inputs, uids);
    s.viime = ok ? 'oikein' : 'vaarin';
    if (ok) {
      if (++s.k >= POMMI_MODUULEJA) s.loppu = 'purettu';
      else teeVaihe(s, ctx);
    } else {
      // virheestä menee aikaa, ja sama tehtävä arvotaan uudelleen
      s.aika = Math.max(0, s.aika - VIRHE_MS);
      if (++s.virheet >= POMMI_VIRHEITA || s.aika <= 0) s.loppu = 'pamahti';
      else if (s.laji !== 'laite') teeVaihe(s, ctx);
    }
    if (s.loppu === 'purettu') s.purettuja++;
    return { deltas: {} };
  },
  yhteistulos: (s) => ({ n: s.purettuja, max: s.n }),
  /** Botit: `jono` = vastausten järjestys, `yhdessa` = botti painaa vasta, kun joku ihminen on painanut. */
  answerKey(s, p, ctx) {
    if (!p.input) return null;
    const uids = p.audience === 'all' || p.audience === 'alive' ? Object.keys(ctx.players) : p.audience;
    const vastaa = (u: Uid): unknown => {
      if (p.input === 'ready') return true;
      if (s.laji !== 'laite') return s.oikeat[u]?.[0];
      const r = s.ryhmat.find((x) => x.purkaja === u);
      if (!r) return null;
      const m = r.moduuli;
      return ctx.rng.next() < 0.92 ? ratkaisu(m, s.sivut) : m.laji === 'koodi' ? '000' : m.laji === 'taulukko' ? '1' : '0';
    };
    return {
      bots: Object.fromEntries(uids.map((u) => [u, vastaa(u)])),
      ...(p.name === 'purku' && s.laji === 'jarjestys' ? { jono: s.jono } : {}),
      ...(p.name === 'purku' && s.laji === 'yhdessa' ? { yhdessa: true } : {}),
    };
  },
};
