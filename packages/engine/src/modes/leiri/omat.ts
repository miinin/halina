import type { GameMode, LauseItem, Uid } from '../../types.ts';
import { aani, botinAani, julki, laskeAanet, omat, siisti, tunnus, type Vaihtoehto } from './luovat.ts';
import { arvo, bottiavain, eiKysymyksia, hylkaa, hyvaksy, laitteet, mukana, muotoile, osuus, pisteet, PUOLIKAS, sama, TAYSI, tulosrivit, vaihe, vuorossa, type LeiriTulos } from './yhteiset.ts';

/**
 * Pelit, joissa pelaajat tuottavat koko sisällön: peli antaa vain lauseen alun.
 * Kummassakaan ei voi tietää vastausta etukäteen, joten ikä tai yleistieto ei ratkaise.
 */

const BOTTILAUSEET = ['Jäätelö aamupalaksi', 'Nukkuminen', 'Kolme koiraa', 'Vanha traktori', 'Laulaminen suihkussa', 'Mummin pullat', 'Hiljaisuus', 'Saippuakuplat', 'Pitsan reunat', 'Lohikäärme', 'Yövalo', 'Juoksukilpailu', 'Karkkikaapin avain', 'Villasukat', 'Vesiliukumäki'];

// ---------- Lause loppuun ----------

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
    const teams = mukana(ctx);
    const items = ((ctx.questions.items ?? []) as LauseItem[]).slice(0, ctx.count);
    // leirit vuorottelevat, ja leirin sisällä vuoro kiertää laitteelta toiselle
    const q = items.map((x, i) => ({ prompt: x.prompt, star: teams[i % teams.length].id, uid: vuorossa(ctx, teams[i % teams.length].id, Math.floor(i / teams.length) + i)! }));
    return { q, i: 0, stage: 'start', options: [], osuivat: [], aanet: {}, tulos: [] };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    if (s.i >= s.q.length) return 'round-end';
    const q = s.q[s.i];
    const nimi = ctx.players[q.uid]?.name ?? '';
    const base = { index: s.i, total: s.q.length, prompt: q.prompt, star: q.star, uid: q.uid };
    const muut = Object.values(ctx.players).filter((p) => p.team && p.team !== q.star).map((p) => p.uid);
    if (s.stage === 'start' || s.stage === 'reveal') {
      s.stage = 'write';
      s.options = [];
      s.osuivat = [];
      s.aanet = {};
      s.tulos = tulosrivit(ctx, {});
      return vaihe(
        'write',
        { kind: 'l-lause-write', ...base, say: `${puhuttava(q.prompt)} ${nimi} vastaa totuudenmukaisesti. Muut keksivät, mitä ${nimi} voisi vastata.` },
        { input: 'text', audience: [...(ctx.players[q.uid]?.connected ? [q.uid] : []), ...muut] },
      );
    }
    if (s.stage === 'write' && s.options.some((o) => o.truth) && s.options.length > 1) {
      s.stage = 'vote';
      return vaihe(
        'vote',
        { kind: 'l-lause-vote', ...base, options: julki(s.options), say: `Mitä ${nimi} oikeasti vastasi? ${s.options.map((o) => o.text).join(', ')}.` },
        { input: 'choice', audience: muut, secrets: omat(ctx, s.options) },
      );
    }
    s.stage = 'reveal';
    const tosi = s.options.find((o) => o.truth);
    return vaihe('reveal', { kind: 'l-lause-reveal', ...base, options: s.options, aanet: s.aanet, osuivat: s.osuivat, tulos: s.tulos, say: tosi ? `${nimi} vastasi: ${tosi.text}.` : `${nimi} ei ehtinyt vastata.` });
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
        if (vanha?.truth) {
          // täsmälleen sama vastaus kuin oikealla vastaajalla: heti täydet pisteet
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
      arvaajat.forEach((t, i) => (teamDeltas[t.id] = tosi.teams.includes(t.id) ? 0 : pisteet(osuudet[i])));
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

// ---------- Kuka kirjoitti? ----------

interface KukaState {
  prompts: string[];
  i: number;
  /** tämän lauseen arvattavat vastaukset: yksi jokaisesta leiristä */
  vastaukset: { uid: Uid; team: string; text: string }[];
  kirjoittajat: Uid[];
  k: number;
  stage: 'start' | 'write' | 'guess' | 'reveal';
  aanet: Record<Uid, Uid[]>;
  tulos: LeiriTulos[];
}
export const kuka: GameMode<KukaState> = {
  id: 'kuka',
  minPlayers: 3,
  needs: eiKysymyksia,
  leiri: { pool: 'lauseet', take: (n) => n },
  init: (ctx) => ({ prompts: ((ctx.questions.items ?? []) as LauseItem[]).slice(0, ctx.count).map((x) => x.prompt), i: 0, vastaukset: [], kirjoittajat: [], k: 0, stage: 'start', aanet: {}, tulos: [] }),
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.k++;
    if (s.stage !== 'start' && s.k >= s.vastaukset.length) {
      s.i++;
      s.stage = 'start';
    }
    if (s.i >= s.prompts.length) return 'round-end';
    const prompt = s.prompts[s.i];
    const kaikki = Object.values(ctx.players).filter((p) => p.team).map((p) => p.uid);
    if (s.stage === 'start') {
      s.stage = 'write';
      s.k = 0;
      s.vastaukset = [];
      return vaihe('write', { kind: 'l-kuka-write', index: s.i, total: s.prompts.length, prompt, say: `${puhuttava(prompt)} Jokainen täydentää lauseen omalla laitteellaan. Vastatkaa totta!` }, { input: 'text', audience: kaikki });
    }
    const v = s.vastaukset[s.k];
    const base = { index: s.i, total: s.prompts.length, monesko: s.k + 1, kaikkiaan: s.vastaukset.length, prompt, text: v.text };
    if (s.stage === 'write' || s.stage === 'reveal') {
      s.stage = 'guess';
      // kirjoittajakin äänestää, ettei puuttuva vastaus paljasta häntä; hänen ääntään ei lasketa
      return vaihe('guess', { kind: 'l-kuka-guess', ...base, kirjoittajat: s.kirjoittajat, say: `Joku vastasi: ${v.text}. Kuka?` }, { input: 'vote', audience: kaikki, secrets: { [v.uid]: { oma: true } } });
    }
    s.stage = 'reveal';
    return vaihe('reveal', { kind: 'l-kuka-reveal', ...base, uid: v.uid, aanet: s.aanet, tulos: s.tulos, say: `Sen kirjoitti ${ctx.players[v.uid]?.name ?? 'joku'}!` });
  },
  validateInput(s, phase, raw, p) {
    if (phase.input === 'text') return siisti(raw);
    if (phase.input === 'vote') return raw === p.uid ? hylkaa('self-vote') : typeof raw === 'string' && s.kirjoittajat.includes(raw) ? hyvaksy(raw) : hylkaa('invalid');
    return hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'write') {
      const rivit = Object.entries(inputs).filter(([u]) => ctx.players[u]?.team);
      s.kirjoittajat = rivit.map(([u]) => u).sort();
      // yksi vastaus leiriä kohti; laite vaihtuu lauseesta toiseen
      s.vastaukset = rivit.length < 3 ? [] : ctx.rng.shuffle(
        mukana(ctx).flatMap((t) => {
          const omatRivit = rivit.filter(([u]) => ctx.players[u].team === t.id).sort(([a], [b]) => (a < b ? -1 : 1));
          const r = omatRivit[s.i % Math.max(1, omatRivit.length)];
          return r ? [{ uid: r[0], team: t.id, text: muotoile(r[1].value as string) }] : [];
        }),
      );
    }
    if (phase.name === 'guess') {
      const v = s.vastaukset[s.k];
      const arvaajat = Object.fromEntries(Object.entries(inputs).filter(([u]) => u !== v.uid));
      s.aanet = laskeAanet(arvaajat);
      for (const t of mukana(ctx)) {
        const ketka = laitteet(ctx, t.id).filter((u) => u !== v.uid);
        teamDeltas[t.id] = ketka.length ? pisteet(ketka.filter((u) => arvo(inputs, u) === v.uid).length / ketka.length) : 0;
      }
      // tutut vastaukset palkitaan: kirjoittajan leiri saa pisteitä, kun muut leirit tunnistavat hänet
      const vieraat = Object.keys(arvaajat).filter((u) => ctx.players[u]?.team !== v.team);
      const tunnisti = vieraat.filter((u) => arvaajat[u].value === v.uid).length;
      teamDeltas[v.team] = (teamDeltas[v.team] ?? 0) + pisteet(vieraat.length ? tunnisti / vieraat.length : 0);
      s.tulos = tulosrivit(ctx, teamDeltas);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.input === 'text') return ctx.rng.pick(BOTTILAUSEET);
    const muut = s.kirjoittajat.filter((x) => x !== u);
    const oikea = s.vastaukset[s.k].uid;
    return u !== oikea && ctx.rng.next() < 0.4 ? oikea : muut.length ? ctx.rng.pick(muut) : null;
  }),
};
