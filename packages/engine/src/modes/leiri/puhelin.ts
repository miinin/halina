import { teko } from '../../muistot.ts';
import type { GameMode, PiirraItem, RoundContext, Uid } from '../../types.ts';
import { laskeAanet, siisti } from './luovat.ts';
import { bottiPiirros, onPiirros } from './piirros.ts';
import { botinOmaAani, bottiavain, hylkaa, hyvaksy, kaikkiLaitteet, muotoile, omaAani, omatKohdat, pisteet, vaihe } from './yhteiset.ts';

/**
 * Rikkinäinen puhelin: jokainen aloittaa ketjun lauseella, seuraava piirtää sen, seuraava kuvailee piirroksen
 * ja niin edelleen. Lopuksi ketjut avataan telkkarissa kohta kerrallaan, ja jokaisesta äänestetään paras kohta.
 */

/** ketjun pisin pituus */
export const PUHELIN_MAX = 5;
/** parhaan kohdan täydet pisteet yhdestä ketjusta (ketjuja on yhtä monta kuin laitteita) */
const KETJU_PISTEET = 100;

export interface Linkki {
  laji: 'lause' | 'kuva';
  uid: Uid;
  arvo: string;
}
interface PuhelinState {
  pool: PiirraItem[];
  i: number;
  n: number;
  stage: 'start' | 'ketju' | 'avaus' | 'esitys' | 'reveal';
  /** laitteet kiertojärjestyksessä: ketjun c vaiheen k tekee jono[(c + k) % n] */
  jono: Uid[];
  ketjut: Linkki[][];
  askel: number;
  pituus: number;
  /** näytettävä ketju */
  e: number;
  /** näytettävästä ketjusta avatut kohdat: vetäjä avaa seuraavan, kun edelliselle on naurettu */
  auki: number;
  aanet: Record<string, Uid[]>;
}

/** Äänestettävät kohdat: kaikki paitsi ketjun aloittanut lause. */
const kohdat = (ketju: Linkki[]) => ketju.map((l, i) => ({ id: String(i), uids: [l.uid] })).slice(1);

export const puhelin: GameMode<PuhelinState> = {
  id: 'puhelin',
  minPlayers: 3,
  // piirrosaiheet aloituslauseiden ehdotuksiksi
  leiri: { pool: 'piirra', take: () => 999 },
  init(ctx) {
    const kaytetty = new Set(ctx.stats.kortit ?? []);
    return {
      pool: ((ctx.questions.items ?? []) as PiirraItem[]).filter((x) => !kaytetty.has(x.id)),
      i: -1, n: ctx.count, stage: 'start', jono: [], ketjut: [], askel: 0, pituus: 0, e: 0, auki: 0, aanet: {},
    };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'esitys') {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-puhelin-reveal', index: s.e, total: s.ketjut.length, ketju: s.ketjut[s.e], aanet: s.aanet });
    }
    if (s.stage === 'ketju' && ++s.askel < s.pituus) {
      const piirra = s.askel % 2 === 1;
      const secrets: Record<Uid, Record<string, unknown>> = {};
      s.ketjut.forEach((ketju, c) => {
        const viime = ketju[ketju.length - 1];
        const lause = [...ketju].reverse().find((l) => l.laji === 'lause');
        // jos edellinen kuva jäi tulematta, kuvailija saa keksiä lauseen itse
        secrets[s.jono[(c + s.askel) % s.jono.length]] = piirra ? { lause: lause?.arvo } : { kuva: viime?.laji === 'kuva' ? viime.arvo : null };
      });
      return vaihe(piirra ? 'draw' : 'write', { kind: piirra ? 'l-puhelin-piirra' : 'l-puhelin-kuvaile', askel: s.askel, pituus: s.pituus }, { input: piirra ? 'draw' : 'text', audience: s.jono, secrets });
    }
    if (s.stage === 'ketju') s.e = -1;
    if (s.stage === 'ketju' || s.stage === 'reveal' || s.stage === 'avaus') {
      if (s.stage !== 'avaus') {
        s.e++;
        s.auki = 0;
      }
      if (s.e < s.ketjut.length) {
        const ketju = s.ketjut[s.e];
        // auki avattu lause luetaan ääneen, jotta lukutaidotonkin pysyy mukana
        const viimeinen = ketju[s.auki++];
        const say = viimeinen?.laji === 'lause' ? `${viimeinen.arvo}.` : '';
        if (s.auki < ketju.length) {
          s.stage = 'avaus';
          return vaihe('avaus', { kind: 'l-puhelin-avaus', index: s.e, total: s.ketjut.length, ketju: ketju.slice(0, s.auki).map(({ laji, arvo }) => ({ laji, arvo })), pituus: ketju.length, say });
        }
        s.stage = 'esitys';
        s.aanet = {};
        const o = kohdat(ketju);
        // tekijät paljastuvat vasta äänestyksen jälkeen
        const audience = s.jono.filter((u) => ctx.players[u] && o.some((x) => !x.uids.includes(u)));
        return vaihe('vote', { kind: 'l-puhelin-esitys', index: s.e, total: s.ketjut.length, ketju: ketju.map(({ laji, arvo }) => ({ laji, arvo })), pituus: ketju.length, say }, { input: 'choice', audience, secrets: omatKohdat(ctx, o) });
      }
    }
    s.jono = ctx.rng.shuffle(kaikkiLaitteet(ctx));
    if (++s.i >= s.n || s.jono.length < 3) return 'round-end';
    s.stage = 'ketju';
    s.askel = 0;
    s.pituus = Math.min(PUHELIN_MAX, s.jono.length);
    s.ketjut = s.jono.map(() => []);
    const secrets = Object.fromEntries(
      s.jono.map((u) => {
        const x = s.pool.splice(0, 4);
        s.pool.push(...x);
        return [u, { palat: x.map((y) => y.title) }];
      }),
    );
    return vaihe('write', { kind: 'l-puhelin-lause', askel: 0, pituus: s.pituus }, { input: 'text', audience: s.jono, secrets });
  },
  validateInput(s, phase, raw, p) {
    if (phase.input === 'draw') return onPiirros(raw) ? hyvaksy(raw) : hylkaa('invalid');
    if (phase.input === 'text') return siisti(raw, 60);
    return phase.input === 'choice' ? omaAani(kohdat(s.ketjut[s.e]), raw, p.uid) : hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'vote') {
      s.aanet = laskeAanet(inputs);
      const kaikki = Object.values(s.aanet).flat();
      const deltas: Record<Uid, number> = {};
      for (const { id, uids: [u] } of kohdat(s.ketjut[s.e])) {
        const voisivat = kaikki.filter((x) => x !== u).length;
        const n = s.aanet[id]?.length ?? 0;
        deltas[u] = voisivat ? pisteet(n / voisivat, KETJU_PISTEET) : 0;
        const kohta = s.ketjut[s.e][Number(id)];
        if (kohta.laji === 'kuva') teko(ctx, 'taiteilija', u, n);
        else teko(ctx, 'sanaseppo', u, n, kohta.arvo);
      }
      return { deltas };
    }
    if (phase.name === 'write' || phase.name === 'draw') {
      s.ketjut.forEach((ketju, c) => {
        const uid = s.jono[(c + s.askel) % s.jono.length];
        const v = inputs[uid]?.value as string | undefined;
        if (v) ketju.push(phase.name === 'draw' ? { laji: 'kuva', uid, arvo: v } : { laji: 'lause', uid, arvo: muotoile(v) });
        // ketju ei jää ilman alkua, vaikka aloittaja ei ehtisi kirjoittaa
        else if (!ketju.length) ketju.push({ laji: 'lause', uid, arvo: muotoile((phase.secrets?.[uid]?.palat as string[] | undefined)?.[0] ?? 'Norsu saunassa') });
      });
      if (s.askel === 0) {
        // vain ehdotuksista valitut aiheet kirjataan pelatuiksi
        const alut = new Set(s.ketjut.map((k) => k[0].arvo));
        (ctx.stats.kortit ??= []).push(...s.pool.filter((x) => alut.has(muotoile(x.title))).map((x) => x.id));
      }
    }
    return { deltas: {} };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.input === 'draw') return bottiPiirros(ctx.rng);
    if (p.input === 'text') return ctx.rng.pick((p.secrets?.[u]?.palat as string[] | undefined) ?? ['Iloinen otus kävelyllä', 'Lehmä juhlapuvussa', 'Hassu koira', 'Sarvipää lomalla']);
    return botinOmaAani(kohdat(s.ketjut[s.e]), ctx, u);
  }),
};
