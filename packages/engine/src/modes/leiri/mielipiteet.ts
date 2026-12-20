import type { EnitenItem, GameMode, MittariItem, RoundContext, Uid } from '../../types.ts';
import { isInt } from '../../util.ts';
import { laskeAanet, siisti } from './luovat.ts';
import { arvo, bottiavain, eiKysymyksia, hylkaa, hyvaksy, laitteet, mukana, muotoile, pisteet, PUOLIKAS, TAYSI, tulosrivit, vaihe, vuorossa, type LeiriTulos } from './yhteiset.ts';

// ---------- Kuka meistä? ----------

export interface Henkilo {
  id: string;
  name: string;
  team: string;
}
/** Samalla laitteella voi pelata useampi: "Anni+Eetu" on kaksi henkilöä. */
export function henkilot(ctx: RoundContext): Henkilo[] {
  return mukana(ctx).flatMap((t) =>
    laitteet(ctx, t.id).flatMap((uid) => {
      const nimet = ctx.players[uid].name.split(/\s*[+&,]\s*|\s+ja\s+/).map((n) => n.trim()).filter(Boolean);
      return (nimet.length ? nimet : [ctx.players[uid].name]).map((name, i) => ({ id: `${uid}:${i}`, name, team: t.id }));
    }),
  );
}

interface EnitenState {
  q: EnitenItem[];
  i: number;
  stage: 'vote' | 'reveal';
  ketka: Henkilo[];
  aanet: Record<string, Uid[]>;
  valitut: string[];
  tulos: LeiriTulos[];
}
export const eniten: GameMode<EnitenState> = {
  id: 'eniten',
  minPlayers: 3,
  needs: eiKysymyksia,
  leiri: { pool: 'eniten', take: (n) => n },
  init: (ctx) => ({ q: ((ctx.questions.items ?? []) as EnitenItem[]).slice(0, ctx.count), i: -1, stage: 'reveal', ketka: [], aanet: {}, valitut: [], tulos: [] }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.q.length, prompt: s.q[s.i].prompt, henkilot: s.ketka });
    if (s.stage === 'vote') {
      s.stage = 'reveal';
      const nimet = s.valitut.map((v) => s.ketka.find((h) => h.id === v)!.name).join(' ja ');
      return vaihe('reveal', { kind: 'l-eniten-reveal', ...base(), aanet: s.aanet, valitut: s.valitut, tulos: s.tulos, say: nimet ? `Yhteinen valinta: ${nimet}!` : 'Kaikki olivat eri mieltä.' });
    }
    if (++s.i >= s.q.length) return 'round-end';
    s.stage = 'vote';
    s.ketka = henkilot(ctx);
    const uids = Object.values(ctx.players).filter((p) => p.team).map((p) => p.uid);
    return vaihe('vote', { kind: 'l-eniten-vote', ...base(), say: `Kuka meistä ${s.q[s.i].prompt} Äänestäkää sitä, jonka uskotte saavan eniten ääniä.` }, { input: 'bet', audience: uids });
  },
  validateInput: (s, phase, raw) => (phase.input === 'bet' ? (s.ketka.some((h) => h.id === raw) ? hyvaksy(raw) : hylkaa('invalid')) : hylkaa('no-input')),
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'vote') {
      s.aanet = laskeAanet(inputs);
      const max = Math.max(0, ...Object.values(s.aanet).map((a) => a.length));
      // yksittäiset äänet eivät ole vielä yhteinen mielipide
      s.valitut = max > 1 ? s.ketka.filter((h) => s.aanet[h.id]?.length === max).map((h) => h.id) : [];
      const notes: Record<string, string> = {};
      for (const t of mukana(ctx)) {
        const omat = laitteet(ctx, t.id);
        teamDeltas[t.id] = pisteet(omat.filter((u) => s.valitut.includes(arvo(inputs, u) as string)).length / omat.length);
        const oma = s.ketka.filter((h) => h.team === t.id && s.valitut.includes(h.id));
        if (oma.length) {
          teamDeltas[t.id] += PUOLIKAS;
          notes[t.id] = `${oma.map((h) => h.name).join(' ja ')} sai kunnian`;
        }
      }
      s.tulos = tulosrivit(ctx, teamDeltas, notes);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, _p, _u, ctx) => (ctx.rng.next() < 0.45 ? s.ketka[s.i % s.ketka.length].id : ctx.rng.pick(s.ketka).id)),
};

// ---------- Saunamittari ----------

/** Etäisyys oikeasta kohdasta (asteikko 0–100) → pisteet */
export const mittariPisteet = (ero: number): number => (ero <= 4 ? TAYSI : ero <= 10 ? 80 : ero <= 18 ? 50 : ero <= 28 ? 20 : 0);

const BOTTIVIHJEET: [number, string][] = [[20, 'Jääkaappi'], [40, 'Kevätilta'], [60, 'Lämmin pulla'], [80, 'Juhannuskokko'], [101, 'Laava']];

interface MittariState {
  q: (MittariItem & { star: string; uid: Uid; kohta: number })[];
  i: number;
  stage: 'start' | 'clue' | 'guess' | 'reveal';
  vihje: string;
  arvaukset: { uid: Uid; n: number }[];
  tulos: LeiriTulos[];
}
export const mittari: GameMode<MittariState> = {
  id: 'mittari',
  minPlayers: 2,
  needs: eiKysymyksia,
  leiri: { pool: 'mittari', take: (n) => n },
  init(ctx) {
    const teams = mukana(ctx);
    const q = ((ctx.questions.items ?? []) as MittariItem[]).slice(0, ctx.count).map((x, i) => {
      const t = teams[i % teams.length];
      return { ...x, star: t.id, uid: vuorossa(ctx, t.id, Math.floor(i / teams.length) + i)!, kohta: 5 + ctx.rng.int(91) };
    });
    return { q, i: 0, stage: 'start', vihje: '', arvaukset: [], tulos: [] };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    if (s.i >= s.q.length) return 'round-end';
    const q = s.q[s.i];
    const nimi = ctx.players[q.uid]?.name ?? '';
    const base = { index: s.i, total: s.q.length, ala: q.ala, yla: q.yla, star: q.star, uid: q.uid };
    if (s.stage === 'start' || s.stage === 'reveal') {
      s.stage = 'clue';
      s.vihje = '';
      s.arvaukset = [];
      s.tulos = tulosrivit(ctx, {});
      return vaihe(
        'clue',
        { kind: 'l-mittari-clue', ...base, say: `${nimi} näkee salaisen kohdan mittarissa. Toinen pää on ${q.ala.toLowerCase()}, toinen ${q.yla.toLowerCase()}. Mikä vihje sopii siihen kohtaan?` },
        { input: 'text', audience: ctx.players[q.uid]?.connected ? [q.uid] : [], secrets: { [q.uid]: { kohta: q.kohta } } },
      );
    }
    if (s.stage === 'clue' && s.vihje) {
      s.stage = 'guess';
      const muut = Object.values(ctx.players).filter((p) => p.team && p.uid !== q.uid).map((p) => p.uid);
      return vaihe('guess', { kind: 'l-mittari-guess', ...base, vihje: s.vihje, say: `Vihje on: ${s.vihje}. Mihin kohtaan se kuuluu?` }, { input: 'number', audience: muut });
    }
    s.stage = 'reveal';
    return vaihe('reveal', { kind: 'l-mittari-reveal', ...base, vihje: s.vihje, kohta: q.kohta, arvaukset: s.arvaukset, tulos: s.tulos, say: s.vihje ? 'Tässä oli oikea kohta!' : 'Vihje jäi antamatta.' });
  },
  validateInput(_s, phase, raw) {
    if (phase.input === 'text') return siisti(raw);
    if (phase.input === 'number') return isInt(raw) && raw >= 0 && raw <= 100 ? hyvaksy(raw) : hylkaa('invalid');
    return hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    const q = s.q[s.i];
    if (phase.name === 'clue') {
      const v = arvo(inputs, q.uid);
      s.vihje = typeof v === 'string' ? muotoile(v) : '';
    }
    if (phase.name === 'guess') {
      s.arvaukset = Object.entries(inputs).map(([uid, i]) => ({ uid, n: i.value as number }));
      const p = new Map(s.arvaukset.map((a) => [a.uid, mittariPisteet(Math.abs(a.n - q.kohta))]));
      // vihjeen antaja saa saman verran kuin arvaajat keskimäärin: hyvä vihje palkitaan
      const ka = p.size ? [...p.values()].reduce((a, b) => a + b, 0) / p.size : 0;
      for (const t of mukana(ctx)) {
        const omat = laitteet(ctx, t.id);
        teamDeltas[t.id] = pisteet(omat.reduce((a, u) => a + (u === q.uid ? ka : (p.get(u) ?? 0)), 0) / omat.length / TAYSI);
      }
      s.tulos = tulosrivit(ctx, teamDeltas, { [q.star]: 'antoi vihjeen' });
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, _u, ctx) => {
    const k = s.q[s.i].kohta;
    if (p.input === 'text') return BOTTIVIHJEET.find(([raja]) => k < raja)![1];
    return Math.max(0, Math.min(100, Math.round(k + (ctx.rng.next() - 0.5) * 46)));
  }),
};
