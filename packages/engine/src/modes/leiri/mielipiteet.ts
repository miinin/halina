import { teko } from '../../muistot.ts';
import type { EnitenItem, GameMode, Kuva, MittariItem, RoundContext, RoundInit, Uid } from '../../types.ts';
import { luettele, isInt } from '../../util.ts';
import { laskeAanet, siisti } from './luovat.ts';
import { arvo, bottiavain, hylkaa, hyvaksy, lahipisteet, laitteet, mukana, muotoile, osallistujat, pisteet, PUOLIKAS, sijainen, tehtavanTulos, tulosrivit, vaihe, vuorossa, type LeiriTulos } from './yhteiset.ts';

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
  putki?: Record<string, number>;
  tulos: LeiriTulos[];
}
export const eniten: GameMode<EnitenState> = {
  id: 'eniten',
  minPlayers: 3,
  leiri: { pool: 'eniten', take: (n) => n },
  init: (ctx) => ({ q: ((ctx.questions.items ?? []) as EnitenItem[]).slice(0, ctx.count), i: -1, stage: 'reveal', ketka: [], aanet: {}, valitut: [], tulos: [] }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.q.length, prompt: s.q[s.i].prompt, henkilot: s.ketka });
    if (s.stage === 'vote') {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-eniten-reveal', ...base(), aanet: s.aanet, valitut: s.valitut, tulos: s.tulos });
    }
    if (++s.i >= s.q.length) return 'round-end';
    s.stage = 'vote';
    s.ketka = henkilot(ctx);
    const uids = osallistujat(ctx);
    return vaihe('vote', { kind: 'l-eniten-vote', ...base(), say: `Kuka meistä ${s.q[s.i].prompt}` }, { input: 'bet', audience: uids });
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
      for (const [u, i] of Object.entries(inputs)) if (s.valitut.includes(i.value as string)) teko(ctx, 'porukanaani', u);
      for (const t of mukana(ctx)) {
        const omat = laitteet(ctx, t.id);
        teamDeltas[t.id] = pisteet(omat.filter((u) => s.valitut.includes(arvo(inputs, u) as string)).length / omat.length);
        const oma = s.ketka.filter((h) => h.team === t.id && s.valitut.includes(h.id));
        if (oma.length) {
          teamDeltas[t.id] += PUOLIKAS;
          notes[t.id] = `${luettele(oma.map((h) => h.name))} sai kunnian`;
        }
      }
      s.tulos = tehtavanTulos(ctx, 'eniten', s, teamDeltas, notes);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, _p, _u, ctx) => (ctx.rng.next() < 0.45 ? s.ketka[s.i % s.ketka.length].id : ctx.rng.pick(s.ketka).id)),
};

// ---------- Saunamittari ----------

/** Etäisyys oikeasta kohdasta (asteikko 0–100) → pisteet */
export const mittariPisteet = (ero: number): number => lahipisteet(ero, 40);

const BOTTIVIHJEET: [number, string][] = [[20, 'Jääkaappi'], [40, 'Kevätilta'], [60, 'Lämmin pulla'], [80, 'Juhannuskokko'], [101, 'Laava']];

/**
 * Saunamittarissa on kaksi kierrostyyppiä. Vihjekierroksella yksi näkee salaisen kohdan ja antaa vihjeen, ja muut arvaavat.
 * Kun jokainen leiri on antanut vihjeen, tulee tavarakierros: kaikki sijoittavat saman tavaran asteikolle, ja pisteet saa
 * osumalla lähelle kaikkien keskiarvoa (oikeaa vastausta ei ole). Kummassakin joka aste lähempänä tuo lisää pisteitä.
 */
type MittariKohta = MittariItem & ({ laji: 'vihje'; star: string; uid: Uid; kohta: number } | { laji: 'tavara'; esine: Kuva });
interface MittariState {
  q: MittariKohta[];
  i: number;
  stage: 'start' | 'clue' | 'guess' | 'reveal' | 'place' | 'place-reveal';
  vihje: string;
  /** vihje sanottiin ääneen, ei kirjoitettu */
  aaneen: boolean;
  arvaukset: { uid: Uid; n: number }[];
  /** tavarakierros: kaikkien keskiarvo ja sitä lähimmät */
  keski: number;
  osuma: Uid[];
  putki?: Record<string, number>;
  tulos: LeiriTulos[];
}
const keskiarvo = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);

/** Vihjekierrosten järjestys: tavarakierros aina, kun jokainen leiri on antanut vihjeen. */
export function mittarinKohdat(ctx: RoundInit): MittariKohta[] {
  const teams = mukana(ctx);
  const kaikki = (ctx.questions.items ?? []) as MittariItem[];
  const esineet = ctx.rng.shuffle(ctx.apu?.esineet?.length ? ctx.apu.esineet : [{ e: 'umbrella', n: 'Sateenvarjo' }]);
  const vihjeet = kaikki.slice(0, ctx.count);
  // tavarakierrokselle vain tavaroille sopivat asteikot, jos niitä on jäljellä
  const loput = kaikki.slice(ctx.count);
  const tavarat = [...loput.filter((x) => x.tavaroille !== false), ...loput.filter((x) => x.tavaroille === false), ...vihjeet];
  const out: MittariKohta[] = [];
  vihjeet.forEach((x, i) => {
    const t = teams[i % teams.length];
    // leirin k:s vihje menee sen k:nnelle laitteelle, joten isossakin leirissä jokainen pääsee antamaan vihjeen
    out.push({ ...x, laji: 'vihje', star: t.id, uid: vuorossa(ctx, t.id, Math.floor(i / teams.length) + ctx.round)!, kohta: 5 + ctx.rng.int(91) });
    if ((i + 1) % teams.length === 0 || i === vihjeet.length - 1) {
      const m = tavarat.shift();
      if (m) out.push({ ...m, laji: 'tavara', esine: esineet[out.length % esineet.length] });
    }
  });
  return out;
}

export const mittari: GameMode<MittariState> = {
  id: 'mittari',
  minPlayers: 2,
  // vihjekierrokset ja varalle asteikkoja tavarakierroksiin
  leiri: { pool: 'mittari', take: (n) => n * 2 },
  init: (ctx) => ({ q: mittarinKohdat(ctx), i: 0, stage: 'start', vihje: '', aaneen: false, arvaukset: [], keski: 50, osuma: [], tulos: [] }),
  nextPhase(s, ctx) {
    if (s.stage === 'reveal' || s.stage === 'place-reveal') s.i++;
    if (s.i >= s.q.length) return 'round-end';
    const q = s.q[s.i];
    const kaikki = osallistujat(ctx);
    if (q.laji === 'tavara') {
      const base = { index: s.i, total: s.q.length, ala: q.ala, yla: q.yla, esine: q.esine };
      if (s.stage === 'place') {
        s.stage = 'place-reveal';
        return vaihe('reveal', { kind: 'l-keskitie-reveal', ...base, merkit: s.arvaukset, keski: s.keski, osuma: s.osuma, tulos: s.tulos });
      }
      s.stage = 'place';
      s.arvaukset = [];
      s.osuma = [];
      s.tulos = tulosrivit(ctx, {});
      return vaihe('place', { kind: 'l-keskitie-place', ...base, say: `${q.esine.n}. ${q.ala}, vai ${q.yla.toLowerCase()}?` }, { input: 'number', audience: kaikki });
    }
    const base = () => ({ index: s.i, total: s.q.length, ala: q.ala, yla: q.yla, star: q.star, uid: q.uid });
    if (s.stage !== 'clue' && s.stage !== 'guess') {
      s.stage = 'clue';
      // vihjeen antajan puhelin nukkuu: vihjeen antaa toinen samasta tiimistä
      q.uid = sijainen(ctx, q.uid, q.star);
      q.star = ctx.players[q.uid]?.team ?? q.star;
      s.vihje = '';
      s.aaneen = false;
      s.arvaukset = [];
      s.tulos = tulosrivit(ctx, {});
      return vaihe(
        'clue',
        { kind: 'l-mittari-clue', ...base(), say: `${q.ala}, vai ${q.yla.toLowerCase()}?` },
        { input: 'text', audience: [q.uid], secrets: { [q.uid]: { kohta: q.kohta } } },
      );
    }
    if (s.stage === 'clue' && (s.vihje || s.aaneen)) {
      s.stage = 'guess';
      return vaihe('guess', { kind: 'l-mittari-guess', ...base(), vihje: s.vihje, aaneen: s.aaneen, say: s.aaneen ? '' : 'Lukekaa vihje ääneen!' }, { input: 'number', audience: kaikki.filter((u) => u !== q.uid) });
    }
    s.stage = 'reveal';
    return vaihe('reveal', { kind: 'l-mittari-reveal', ...base(), vihje: s.vihje, aaneen: s.aaneen, kohta: q.kohta, arvaukset: s.arvaukset, tulos: s.tulos });
  },
  validateInput(_s, phase, raw) {
    // true = vihje sanotaan ääneen
    if (phase.input === 'text') return raw === true ? hyvaksy(true) : siisti(raw);
    if (phase.input === 'number') return isInt(raw) && raw >= 0 && raw <= 100 ? hyvaksy(raw) : hylkaa('invalid');
    return hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    const q = s.q[s.i];
    if (q.laji === 'tavara') {
      if (phase.name === 'place') {
        s.arvaukset = Object.entries(inputs).map(([uid, i]) => ({ uid, n: i.value as number }));
        s.keski = s.arvaukset.length ? Math.round(keskiarvo(s.arvaukset.map((m) => m.n))) : 50;
        const ero = new Map(s.arvaukset.map((m) => [m.uid, Math.abs(m.n - s.keski)]));
        const pienin = Math.min(...ero.values());
        // yksin ei voi olla samaa mieltä kenenkään kanssa
        s.osuma = s.arvaukset.length > 1 ? s.arvaukset.filter((m) => ero.get(m.uid) === pienin).map((m) => m.uid) : [];
        const notes: Record<string, string> = {};
        for (const u of s.osuma) teko(ctx, 'saunavaisto', u);
        for (const t of mukana(ctx)) {
          teamDeltas[t.id] = s.osuma.length ? Math.round(keskiarvo(laitteet(ctx, t.id).map((u) => (ero.has(u) ? mittariPisteet(ero.get(u)!) : 0)))) : 0;
          if (s.osuma.some((u) => ctx.players[u]?.team === t.id)) notes[t.id] = 'lähin merkki';
        }
        s.tulos = tehtavanTulos(ctx, 'mittari', s, teamDeltas, notes);
      }
      return { deltas: {}, teamDeltas };
    }
    if (phase.name === 'clue') {
      const v = arvo(inputs, q.uid);
      s.aaneen = v === true;
      s.vihje = typeof v === 'string' ? muotoile(v) : '';
    }
    if (phase.name === 'guess') {
      s.arvaukset = Object.entries(inputs).map(([uid, i]) => ({ uid, n: i.value as number }));
      const p = new Map(s.arvaukset.map((a) => [a.uid, mittariPisteet(Math.abs(a.n - q.kohta))]));
      // kymmenen asteen sisällä on jo hyvä osuma
      for (const a of s.arvaukset) if (Math.abs(a.n - q.kohta) <= 10) teko(ctx, 'saunavaisto', a.uid);
      // vihjeen antaja saa saman verran kuin arvaajat keskimäärin: hyvä vihje palkitaan
      const ka = p.size ? [...p.values()].reduce((a, b) => a + b, 0) / p.size : 0;
      for (const t of mukana(ctx)) {
        const omat = laitteet(ctx, t.id);
        teamDeltas[t.id] = Math.round(keskiarvo(omat.map((u) => (u === q.uid ? ka : (p.get(u) ?? 0)))));
      }
      s.tulos = tehtavanTulos(ctx, 'mittari', s, teamDeltas, { [q.star]: 'antoi vihjeen' });
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, _u, ctx) => {
    const q = s.q[s.i];
    if (q.laji === 'tavara') {
      // botit ovat suunnilleen samaa mieltä: kohta lasketaan tavaran nimestä
      const k = 20 + ([...q.esine.n + q.ala].reduce((a, c) => a + c.codePointAt(0)!, 0) % 60);
      return Math.max(0, Math.min(100, Math.round(k + (ctx.rng.next() - 0.5) * 50)));
    }
    if (p.input === 'text') return BOTTIVIHJEET.find(([raja]) => q.kohta < raja)![1];
    return Math.max(0, Math.min(100, Math.round(q.kohta + (ctx.rng.next() - 0.5) * 46)));
  }),
};
