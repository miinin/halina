import { teko } from '../../muistot.ts';
import type { GameMode, RoundContext, SaantoItem, Uid } from '../../types.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, kaikkiLaitteet, lapsena, lomittain, osallistujat, vaihe, valinta } from './yhteiset.ts';

/**
 * Salainen sääntö: yksi arvaa, ja kaikki muut näkevät puhelimestaan saman säännön ("Vastaa kuin vasemmalla puolella istuva").
 * Sääntö koskee vain vastausten sisältöä, joten yksi vastaus kuulostaa vielä tavalliselta, ja arvaajan pitää verrata
 * useita vastauksia. Arvaaja sanoo arvauksensa ääneen, ja vastaajat merkitsevät puhelimestaan, osuiko se. Vaihtoehdot
 * paljastaisivat liikaa, joten ne saa näkyviin vain pyytämällä, jos ei keksi mitään.
 * Yhteispeli: lasketaan, montako sääntöä arvataan yhdessä.
 */
export const SAANTO_VAIHTOEHTOJA = 8;
/** Näin monta kertaa saa arvata ääneen. Väärän arvauksen jälkeen kysytään lisää. */
export const SAANTO_ARVAUKSIA = 3;
/** Lapsi arvaa helpoista säännöistä ja harvemmasta joukosta. */
export const SAANTO_LAPSELLE = 4;

interface SaantoState {
  pool: SaantoItem[];
  n: number;
  i: number;
  stage: 'start' | 'read' | 'ask' | 'vaihtoehdot' | 'guess' | 'reveal';
  /** väärät arvaukset tällä kierroksella */
  vaarin: number;
  /** arvaaja pyysi vaihtoehdot näkyviin */
  apu: boolean;
  /** arvaajien järjestys tässä pelissä */
  alku: number;
  arvaaja: Uid;
  saanto: SaantoItem | null;
  options: { text: string; pic: string }[];
  correct: number;
  arvaus: number | null;
  oikein: boolean;
  /** vastaaja, jonka vastaus paljasti säännön arvaajalle */
  paljasti: Uid | null;
  yhteensa: number;
}

/** Oikea sääntö ja harhat. Aikuiselle kolme harhaa on samaa lajia kuin oikea: pelkkä aavistus lajista ei riitä. */
function kokoa(oikea: SaantoItem, pool: SaantoItem[], lapsi: boolean, rng: RoundContext['rng']): SaantoItem[] {
  // samaa kuvaa ei kahteen vaihtoehtoon
  const kuvat = new Set([oikea.pic]);
  const muut = rng.shuffle(pool.filter((x) => x.id !== oikea.id && (!lapsi || x.helppo))).filter((x) => !kuvat.has(x.pic) && kuvat.add(x.pic));
  const samat = muut.filter((x) => x.laji === oikea.laji);
  const erit = muut.filter((x) => x.laji !== oikea.laji);
  const harhat = lapsi ? [...erit, ...samat].slice(0, SAANTO_LAPSELLE - 1) : [...samat.slice(0, 3), ...erit].slice(0, SAANTO_VAIHTOEHTOJA - 1);
  return rng.shuffle([oikea, ...harhat]);
}

export const saanto: GameMode<SaantoState> = {
  id: 'saanto',
  minPlayers: 3,
  leiri: { pool: 'saannot', take: () => 999 },
  init: (ctx) => ({
    pool: [...((ctx.questions.items ?? []) as SaantoItem[])], n: ctx.count, i: -1, stage: 'start', alku: ctx.rng.int(1000), arvaaja: '', saanto: null, vaarin: 0, apu: false,
    options: [], correct: -1, arvaus: null, oikein: false, paljasti: null, yhteensa: 0,
  }),
  nextPhase(s, ctx) {
    const uids = kaikkiLaitteet(ctx);
    const vastaajat = () => osallistujat(ctx).filter((u) => u !== s.arvaaja);
    const base = () => ({ index: s.i, total: s.n, arvaaja: s.arvaaja, yhteensa: s.yhteensa });
    // sääntö pysyy vastaajien puhelimissa, kunnes arvaus on tehty
    const kortit = () => Object.fromEntries(vastaajat().map((u) => [u, { text: s.saanto!.text, pic: s.saanto!.pic, esim: s.saanto!.esim }]));
    if (s.stage === 'read') {
      s.stage = 'ask';
      return vaihe('ask', { kind: 'l-saanto-ask', ...base(), vaarin: s.vaarin, arvauksia: SAANTO_ARVAUKSIA }, { input: 'ready', audience: [s.arvaaja], secrets: kortit() });
    }
    if (s.stage === 'ask') return vaihe('arvaus', { kind: 'l-saanto-arvaus', ...base(), vaarin: s.vaarin, arvauksia: SAANTO_ARVAUKSIA }, { input: 'choice', audience: osallistujat(ctx), secrets: kortit() });
    if (s.stage === 'vaihtoehdot') {
      s.stage = 'guess';
      return vaihe('guess', { kind: 'l-saanto-guess', ...base(), options: s.options }, { input: 'mc', audience: [s.arvaaja], secrets: kortit() });
    }
    if (s.stage === 'guess') {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-saanto-reveal', ...base(), text: s.saanto!.text, pic: s.saanto!.pic, esim: s.saanto!.esim, arvaus: s.arvaus === null ? '' : s.options[s.arvaus].text, oikein: s.oikein, paljasti: s.paljasti, vaarin: s.vaarin, apu: s.apu });
    }
    if (++s.i >= s.n || uids.length < 2 || !s.pool.length) return 'round-end';
    s.stage = 'read';
    const jono = lomittain(ctx);
    s.arvaaja = jono[(s.alku + s.i) % jono.length];
    const lapsi = lapsena(ctx, s.arvaaja);
    s.saanto = (lapsi && s.pool.find((x) => x.helppo)) || s.pool[0];
    // käytetty siirtyy jonon perään
    s.pool = [...s.pool.filter((x) => x.id !== s.saanto!.id), s.saanto];
    (ctx.stats.kortit ??= []).push(s.saanto.id);
    const o = kokoa(s.saanto, s.pool, lapsi, ctx.rng);
    s.options = o.map(({ text, pic }) => ({ text, pic }));
    s.correct = o.findIndex((x) => x.id === s.saanto!.id);
    s.arvaus = null;
    s.oikein = false;
    s.vaarin = 0;
    s.apu = false;
    s.paljasti = null;
    return vaihe('read', { kind: 'l-saanto-read', ...base() }, { input: 'ready', audience: vastaajat(), secrets: kortit() });
  },
  /** Enemmistö vastaajista riittää, ettei yksi unohtunut puhelin pysäytä peliä. */
  riittaa(s, phase, vastaukset, odotetut) {
    if (phase.name !== 'arvaus') return false;
    if (['lisaa', 'vaihtoehdot'].includes(vastaukset[s.arvaaja] as string)) return true;
    const n = odotetut.filter((u) => u !== s.arvaaja).length;
    return n > 0 && ['oikein', 'vaarin'].some((x) => Object.values(vastaukset).filter((v) => v === x).length * 2 > n);
  },
  /** Arvaus on vaihtoehdon numero tai { n, uid }, jossa uid kertoo, kenen vastaus paljasti säännön. */
  validateInput(s, phase, raw, p, ctx) {
    if (phase.input === 'ready') return raw === true ? hyvaksy(true) : hylkaa('invalid');
    // vastaajat arvostelevat ääneen sanotun arvauksen, ja arvaaja voi palata kysymään tai pyytää vaihtoehdot
    if (phase.input === 'choice') return (p.uid === s.arvaaja ? ['lisaa', 'vaihtoehdot', 'odotan'] : ['oikein', 'vaarin']).includes(raw as string) ? hyvaksy(raw) : hylkaa('invalid');
    if (phase.input !== 'mc') return hylkaa('no-input');
    if (!raw || typeof raw !== 'object') return valinta(raw, s.options.length);
    const { n, uid } = raw as { n?: unknown; uid?: unknown };
    if (typeof uid !== 'string' || uid === p.uid || !ctx.players[uid]?.team) return hylkaa('invalid');
    return valinta(n, s.options.length).ok ? hyvaksy({ n, uid }) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    const onnistui = () => {
      s.yhteensa++;
      teko(ctx, 'salapoliisi', s.arvaaja);
    };
    if (phase.name === 'arvaus') {
      const aania = (x: string) => Object.keys(inputs).filter((u) => arvo(inputs, u) === x).length;
      const pyynto = arvo(inputs, s.arvaaja);
      if (!aania('oikein') && !aania('vaarin') && (pyynto === 'lisaa' || pyynto === 'vaihtoehdot')) {
        s.apu ||= pyynto === 'vaihtoehdot';
        s.stage = pyynto === 'vaihtoehdot' ? 'vaihtoehdot' : 'read';
        return { deltas: {} };
      }
      s.oikein = aania('oikein') > aania('vaarin');
      if (s.oikein) onnistui();
      else s.vaarin++;
      s.stage = s.oikein || s.vaarin >= SAANTO_ARVAUKSIA ? 'guess' : 'read';
    }
    if (phase.name === 'guess') {
      const v = arvo(inputs, s.arvaaja) as number | { n: number; uid: Uid } | undefined;
      s.arvaus = (typeof v === 'object' ? v.n : v) ?? null;
      s.oikein = s.arvaus === s.correct;
      s.paljasti = s.oikein && typeof v === 'object' ? v.uid : null;
      if (s.oikein) onnistui();
    }
    return { deltas: {} };
  },
  yhteistulos: (s) => ({ n: s.yhteensa, max: s.n }),
  answerKey: bottiavain((s, p, u, ctx) => (p.input === 'ready' ? true : p.input === 'choice' ? (u === s.arvaaja ? 'odotan' : (s.i + s.vaarin) % 2 ? 'oikein' : 'vaarin') : ctx.rng.next() < 0.6 ? { n: s.correct, uid: ctx.rng.pick(osallistujat(ctx).filter((x) => x !== u)) } : ctx.rng.int(s.options.length))),
};
