import { teko } from '../../muistot.ts';
import type { Apu, GameMode, HuijariItem, RoundContext, SutkausItem, Uid } from '../../types.ts';
import {
  arvo, bottiavain, hylkaa, hyvaksy, laitteet, muotoile, mukana, osallistujat, pisteet, PUOLIKAS, sijainen, teksti, tehtavanTulos,
  vaihe, type LeiriTulos,
} from './yhteiset.ts';

const tyhjaApu: Apu = { palat: [], esineet: [] };

interface Aanestettava {
  id: string;
  /** leirit, jotka tekivät tämän (eivät voi äänestää sitä) */
  teams: string[];
}
export interface Vaihtoehto extends Aanestettava {
  text: string;
  truth?: boolean;
  /** kirjoittaja: vain lopun muistoihin, ei näytetä */
  uid?: Uid;
}
/** Jokaiselle laitteelle tieto oman leirin vaihtoehdoista. */
export const omat = (ctx: RoundContext, o: Aanestettava[]) =>
  Object.fromEntries(Object.values(ctx.players).filter((p) => p.team).map((p) => [p.uid, { omat: o.filter((x) => x.teams.includes(p.team!)).map((x) => x.id) }]));
export const julki = (o: Vaihtoehto[]) => o.map(({ id, text }) => ({ id, text }));
/** Teksti, josta jää muotoilun jälkeenkin jotain näytettävää (pelkkä "..." ei kelpaa). */
export const siisti = (raw: unknown, max?: number) => (typeof raw === 'string' && !muotoile(raw) ? hylkaa('empty') : teksti(raw, max));
export const tunnus = (i: number) => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i] ?? `Z${i}`;
export const aani = (o: Aanestettava[], raw: unknown, ctx: RoundContext, uid: Uid) => {
  const x = o.find((y) => y.id === raw);
  if (!x) return hylkaa('invalid');
  return x.teams.includes(ctx.players[uid]?.team ?? '') ? hylkaa('own-team') : hyvaksy(x.id);
};
export const botinAani = (o: (Aanestettava & { truth?: boolean })[], ctx: RoundContext, uid: Uid) => {
  const sallitut = o.filter((x) => !x.teams.includes(ctx.players[uid]?.team ?? ''));
  const tosi = sallitut.find((x) => x.truth);
  if (tosi && ctx.rng.next() < 0.45) return tosi.id;
  return sallitut.length ? ctx.rng.pick(sallitut).id : null;
};
export function laskeAanet(inputs: Record<Uid, { value: unknown }>): Record<string, Uid[]> {
  const out: Record<string, Uid[]> = {};
  for (const [u, i] of Object.entries(inputs)) (out[i.value as string] ??= []).push(u);
  return out;
}

/** Äänet pisteiksi: osuus niistä äänistä, jotka vaihtoehto olisi voinut saada. Kaikki äänet = täysosuma. */
function aanipisteet(ctx: RoundContext, o: Aanestettava[], aanet: Record<string, Uid[]>) {
  const deltas: Record<string, number> = {};
  let taysosuma: string | null = null;
  const kaikki = Object.values(aanet).flat();
  for (const x of o) {
    const voisivat = kaikki.filter((u) => !x.teams.includes(ctx.players[u]?.team ?? ''));
    const share = voisivat.length ? (aanet[x.id]?.length ?? 0) / voisivat.length : 0;
    const bonus = share === 1 && voisivat.length > 1 ? PUOLIKAS : 0;
    if (bonus) taysosuma = x.id;
    for (const t of x.teams) deltas[t] = (deltas[t] ?? 0) + pisteet(share, 150) + bonus;
  }
  return { deltas, taysosuma };
}

// ---------- Sutkaus ----------

interface SutkausState {
  apu: Apu;
  q: SutkausItem[];
  i: number;
  stage: 'write' | 'vote' | 'reveal';
  options: Vaihtoehto[];
  aanet: Record<string, Uid[]>;
  taysosuma: string | null;
  putki?: Record<string, number>;
  tulos: LeiriTulos[];
}
export const sutkaus: GameMode<SutkausState> = {
  id: 'sutkaus',
  // tiimin omaa vastausta ei voi äänestää: kummassakin tiimissä pitää olla kaksi, jotta jokaisella on valinnanvaraa
  minPlayers: 4,
  leiri: { pool: 'sutkaus', take: (n) => n },
  init: (ctx) => ({ apu: ctx.apu ?? tyhjaApu, q: ((ctx.questions.items ?? []) as SutkausItem[]).slice(0, ctx.count), i: -1, stage: 'reveal', options: [], aanet: {}, taysosuma: null, tulos: [] }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.q.length, prompt: s.q[s.i].prompt });
    if (s.stage === 'write' && s.options.length > 1) {
      s.stage = 'vote';
      // jos kaikki vaihtoehdot ovat oman tiimin, ei ole mitä äänestää eikä kukaan jää odottamaan
      const audience = osallistujat(ctx).filter((u) => s.options.some((o) => !o.teams.includes(ctx.players[u].team!)));
      return vaihe('vote', { kind: 'l-sutkaus-vote', ...base(), options: julki(s.options) }, { input: 'choice', audience, secrets: omat(ctx, s.options) });
    }
    if (s.stage === 'vote') {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-sutkaus-reveal', ...base(), options: s.options.map(({ uid: _, ...o }) => o), aanet: s.aanet, taysosuma: s.taysosuma, tulos: s.tulos });
    }
    if (++s.i >= s.q.length) return 'round-end';
    s.stage = 'write';
    s.options = [];
    return vaihe('write', { kind: 'l-sutkaus-write', ...base(), say: s.q[s.i].prompt }, { input: 'text', audience: osallistujat(ctx) });
  },
  validateInput(s, phase, raw, p, ctx) {
    if (phase.input === 'text') return siisti(raw, 60);
    if (phase.input === 'choice') return aani(s.options, raw, ctx, p.uid);
    return hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'write') {
      const o = Object.entries(inputs).filter(([u]) => ctx.players[u]?.team).map(([u, i]) => ({ text: muotoile(i.value as string), teams: [ctx.players[u].team!], uid: u }));
      s.options = ctx.rng.shuffle(o).map((x, i) => ({ ...x, id: tunnus(i) }));
    }
    if (phase.name === 'vote') {
      s.aanet = laskeAanet(inputs);
      const r = aanipisteet(ctx, s.options, s.aanet);
      s.taysosuma = r.taysosuma;
      for (const x of s.options) if (x.uid) teko(ctx, 'vitsiniekka', x.uid, s.aanet[x.id]?.length ?? 0, x.text);
      s.tulos = tehtavanTulos(ctx, 'sutkaus', s, r.deltas);
      return { deltas: {}, teamDeltas: r.deltas };
    }
    return { deltas: {} };
  },
  answerKey: bottiavain((s, p, u, ctx) => (p.input === 'text' ? (s.apu.palat.length ? ctx.rng.pick(s.apu.palat) : 'Kolme lokkia') : botinAani(s.options, ctx, u))),
};

// ---------- Huijari joukossa ----------

interface HuijariState {
  q: (HuijariItem & { huijari: Uid })[];
  i: number;
  stage: 'start' | 'read' | 'act' | 'vote' | 'reveal';
  aanet: Record<Uid, Uid[]>;
  kiinni: boolean;
  putki?: Record<string, number>;
  tulos: LeiriTulos[];
}
export const huijari: GameMode<HuijariState> = {
  id: 'huijari',
  minPlayers: 4,
  leiri: { pool: 'huijari', take: (n) => n },
  init(ctx) {
    // Huijarin vuoro kiertää leiristä toiseen, jotta jokainen leiri pääsee huijaamaan.
    const teams = ctx.rng.shuffle(mukana(ctx));
    const q = ((ctx.questions.items ?? []) as HuijariItem[]).slice(0, ctx.count).map((x, i) => ({ ...x, huijari: ctx.rng.pick(laitteet(ctx, teams[i % teams.length].id)) }));
    return { q, i: 0, stage: 'start', aanet: {}, kiinni: false, tulos: [] };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    if (s.i >= s.q.length) return 'round-end';
    const q = s.q[s.i];
    const base = { index: s.i, total: s.q.length, tapa: q.tapa };
    const uids = osallistujat(ctx);
    if (s.stage === 'start' || s.stage === 'reveal') {
      s.stage = 'read';
      // huijarin puhelin sammui ennen vuoroa: joku muu huijaa, ettei kierros jää ilman huijaria
      q.huijari = sijainen(ctx, q.huijari);
      const secrets = Object.fromEntries(uids.map((u) => [u, u === q.huijari ? { huijari: true } : { task: q.task, pic: q.pic }]));
      return vaihe('read', { kind: 'l-huijari-read', ...base }, { input: 'ready', audience: uids, secrets });
    }
    if (s.stage === 'read') {
      s.stage = 'act';
      return vaihe('act', { kind: 'l-huijari-act', ...base, say: 'Kolme, kaksi, yksi, nyt!' });
    }
    if (s.stage === 'act') {
      s.stage = 'vote';
      return vaihe('vote', { kind: 'l-huijari-vote', ...base, say: 'Kuka on huijari?' }, { input: 'vote', audience: uids });
    }
    s.stage = 'reveal';
    return vaihe('reveal', {
      kind: 'l-huijari-reveal', ...base, task: q.task, pic: q.pic, huijari: q.huijari, aanet: s.aanet, kiinni: s.kiinni, tulos: s.tulos,
    });
  },
  validateInput(_s, phase, raw, p, ctx) {
    if (phase.input === 'ready') return raw === true ? hyvaksy(true) : hylkaa('invalid');
    if (phase.input === 'vote') return raw === p.uid ? hylkaa('self-vote') : typeof raw === 'string' && ctx.players[raw]?.team ? hyvaksy(raw) : hylkaa('invalid');
    return hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'vote') {
      const h = s.q[s.i].huijari;
      // huijarikin äänestää, ettei puuttuva vastaus paljasta häntä, mutta ääntä ei lasketa
      const etsijat = Object.fromEntries(Object.entries(inputs).filter(([u]) => u !== h));
      s.aanet = laskeAanet(etsijat);
      s.kiinni = (s.aanet[h]?.length ?? 0) * 2 > Object.keys(etsijat).length;
      const oma = ctx.players[h]?.team;
      if (!s.kiinni) teko(ctx, 'pokerinaama', h);
      for (const u of s.aanet[h] ?? []) teko(ctx, 'huijausvainu', u);
      for (const t of mukana(ctx)) {
        const etsii = laitteet(ctx, t.id).filter((u) => u !== h);
        const osui = etsii.filter((u) => arvo(inputs, u) === h).length;
        teamDeltas[t.id] = (etsii.length ? pisteet(osui / etsii.length) : 0) + (t.id === oma && !s.kiinni ? 150 : 0);
      }
      s.tulos = tehtavanTulos(ctx, 'huijari', s, teamDeltas);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.input === 'ready') return true;
    const h = s.q[s.i].huijari;
    return u !== h && ctx.rng.next() < 0.45 ? h : ctx.rng.pick(Object.values(ctx.players).filter((x) => x.team && x.uid !== u)).uid;
  }),
};
