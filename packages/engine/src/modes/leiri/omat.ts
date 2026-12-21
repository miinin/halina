import type { GameMode, LauseItem, RoundContext, Uid } from '../../types.ts';
import { aani, botinAani, julki, laskeAanet, omat, siisti, tunnus, type Vaihtoehto } from './luovat.ts';
import { arvo, bottiavain, eiKysymyksia, hylkaa, mukana, muotoile, osuus, pisteet, PUOLIKAS, sama, TAYSI, tulosrivit, vaihe, vuorossa, type LeiriTulos } from './yhteiset.ts';

/**
 * Peli, jossa pelaajat tuottavat koko sisällön: peli antaa vain lauseen alun.
 * Vastausta ei voi tietää etukäteen, joten ikä tai yleistieto ei ratkaise.
 */

const BOTTILAUSEET = ['Jäätelö aamupalaksi', 'Nukkuminen', 'Kolme koiraa', 'Vanha traktori', 'Laulaminen suihkussa', 'Mummin pullat', 'Hiljaisuus', 'Saippuakuplat', 'Pitsan reunat', 'Lohikäärme', 'Yövalo', 'Juoksukilpailu', 'Karkkikaapin avain', 'Villasukat', 'Vesiliukumäki'];

// ---------- Lause loppuun ----------

/**
 * Lapsileiri vain arvaa: se ei ole vuorossa eikä kirjoita harhavastauksia, ja sen oikea arvaus on tuplasti arvokkaampi.
 * Jos aikuisleirejä ei ole, kaikki kirjoittavat tavalliseen tapaan.
 */
export const LAPSEN_ARVAUS = 2 * TAYSI;
const kirjoittavat = (ctx: RoundContext) => {
  const aikuiset = mukana(ctx).filter((t) => t.level !== 'kids');
  return aikuiset.length ? aikuiset : mukana(ctx);
};

interface LauseState {
  q: { prompt: string; star: string; uid: Uid }[];
  i: number;
  stage: 'start' | 'write' | 'vote' | 'reveal';
  options: Vaihtoehto[];
  /** leirit, jotka arvasivat sanasta sanaan saman kuin vastaaja */
  osuivat: string[];
  aanet: Record<string, Uid[]>;
  tulos: LeiriTulos[];
}
export const lause: GameMode<LauseState> = {
  id: 'lause',
  minPlayers: 2,
  needs: eiKysymyksia,
  leiri: { pool: 'lauseet', take: (n) => n },
  init(ctx) {
    const teams = kirjoittavat(ctx);
    const items = ((ctx.questions.items ?? []) as LauseItem[]).slice(0, ctx.count);
    // aikuisleirit vuorottelevat, ja leirin sisällä vuoro kiertää laitteelta toiselle
    // leirin k:s vuoro menee sen k:nnelle laitteelle (alku vaihtelee pelistä toiseen), joten isossakin leirissä jokainen pääsee vuoroon
    const q = items.map((x, i) => ({ prompt: x.prompt, star: teams[i % teams.length].id, uid: vuorossa(ctx, teams[i % teams.length].id, Math.floor(i / teams.length) + ctx.round)! }));
    return { q, i: 0, stage: 'start', options: [], osuivat: [], aanet: {}, tulos: [] };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    if (s.i >= s.q.length) return 'round-end';
    const q = s.q[s.i];
    const nimi = ctx.players[q.uid]?.name ?? '';
    const base = { index: s.i, total: s.q.length, prompt: q.prompt, star: q.star, uid: q.uid };
    const harhaajat = new Set(kirjoittavat(ctx).map((t) => t.id));
    // kaikki muut äänestävät, myös vastaajan leirikaverit (heidän arvauksistaan ei tule pisteitä)
    const muut = Object.values(ctx.players).filter((p) => p.team && p.uid !== q.uid).map((p) => p.uid);
    if (s.stage === 'start' || s.stage === 'reveal') {
      s.stage = 'write';
      s.options = [];
      s.osuivat = [];
      s.aanet = {};
      s.tulos = tulosrivit(ctx, {});
      return vaihe(
        'write',
        { kind: 'l-lause-write', ...base, say: `${nimi}: ${puhuttava(q.prompt)}` },
        { input: 'text', audience: [...(ctx.players[q.uid]?.connected ? [q.uid] : []), ...muut.filter((u) => harhaajat.has(ctx.players[u].team!))] },
      );
    }
    if (s.stage === 'write' && s.options.some((o) => o.truth) && s.options.length > 1) {
      s.stage = 'vote';
      return vaihe(
        'vote',
        { kind: 'l-lause-vote', ...base, options: julki(s.options), say: `Mitä ${nimi} oikeasti vastasi?` },
        // laite, jonka leiri teki kaikki vaihtoehdot, ei voi äänestää mitään
        { input: 'choice', audience: muut.filter((u) => s.options.some((o) => !o.teams.includes(ctx.players[u].team!))), secrets: omat(ctx, s.options) },
      );
    }
    s.stage = 'reveal';
    return vaihe('reveal', { kind: 'l-lause-reveal', ...base, options: s.options, aanet: s.aanet, osuivat: s.osuivat, tulos: s.tulos });
  },
  validateInput(s, phase, raw, p, ctx) {
    if (phase.input === 'text') return siisti(raw);
    if (phase.input === 'choice') return aani(s.options, raw, ctx, p.uid);
    return hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    const q = s.q[s.i];
    if (phase.name === 'write') {
      const oikea = arvo(inputs, q.uid) as string | undefined;
      const o: Omit<Vaihtoehto, 'id'>[] = oikea ? [{ text: muotoile(oikea), teams: [], truth: true }] : [];
      for (const [u, i] of Object.entries(inputs)) {
        const team = ctx.players[u]?.team;
        if (u === q.uid || !team) continue;
        const vanha = o.find((y) => sama(y.text, i.value as string));
        if (vanha?.truth && team !== q.star) {
          // täsmälleen sama vastaus kuin oikealla vastaajalla: heti täydet pisteet (leirikaveri ei saa, hän tuntee vastaajan liian hyvin)
          if (!s.osuivat.includes(team)) {
            s.osuivat.push(team);
            teamDeltas[team] = TAYSI;
          }
        }
        if (vanha) vanha.teams = [...new Set([...vanha.teams, team])];
        else o.push({ text: muotoile(i.value as string), teams: [team] });
      }
      s.options = ctx.rng.shuffle(o).map((y, i) => ({ ...y, id: tunnus(i) }));
      s.tulos = tulosrivit(ctx, teamDeltas);
    }
    if (phase.name === 'vote') {
      s.aanet = laskeAanet(inputs);
      const tosi = s.options.find((o) => o.truth)!;
      const arvaajat = mukana(ctx).filter((t) => t.id !== q.star);
      const osuudet = arvaajat.map((t) => (tosi.teams.includes(t.id) ? 1 : osuus(ctx, t.id, (u) => arvo(inputs, u) === tosi.id)));
      arvaajat.forEach((t, i) => (teamDeltas[t.id] = tosi.teams.includes(t.id) ? 0 : pisteet(osuudet[i], t.level === 'kids' ? LAPSEN_ARVAUS : TAYSI)));
      teamDeltas[q.star] = pisteet(osuudet.reduce((a, b) => a + b, 0) / Math.max(1, arvaajat.length));
      for (const o of s.options) if (!o.truth) for (const t of o.teams) teamDeltas[t] = (teamDeltas[t] ?? 0) + PUOLIKAS * (s.aanet[o.id]?.length ?? 0);
      const nayta = { ...teamDeltas };
      for (const t of s.osuivat) nayta[t] = (nayta[t] ?? 0) + TAYSI;
      s.tulos = tulosrivit(ctx, nayta, Object.fromEntries(s.osuivat.map((t) => [t, 'Arvasi sanasta sanaan!'])));
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, u, ctx) => (p.input === 'text' ? ctx.rng.pick(BOTTILAUSEET) : botinAani(s.options, ctx, u))),
};

/** Lauseen aukko luetaan ääneen sanana. */
const puhuttava = (prompt: string) => prompt.replace('____', 'piip') + (/[.?!]$/.test(prompt) ? '' : '.');
