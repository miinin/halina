import type { Apu, GameMode, HuijariItem, NaytteleItem, PhaseSpec, PiirraItem, RoundContext, SutkausItem, Uid } from '../../types.ts';
import {
  arvo, bottiavain, eiKysymyksia, hylkaa, hyvaksy, laitteet, leiri, muotoile, mukana, osuus, pisteet, poimi, PUOLIKAS, sama, sopii, TAYSI, teksti, tulosrivit,
  vaihe, vuorossa, type LeiriTulos,
} from './yhteiset.ts';
import { bottiPiirros, onPiirros } from './piirros.ts';

const tyhjaApu: Apu = { palat: [], vaaratNimet: [], iskulauseet: [], esineet: [] };

/** Lapsileirin laitteille arvotaan valmiit palat, joten kirjoittaa ei tarvitse. */
function palatLaitteille(ctx: RoundContext, uids: Uid[], lista: string[], n = 6): Record<Uid, { palat: string[] }> {
  const pool = ctx.rng.shuffle(lista);
  return Object.fromEntries(uids.filter((u) => leiri(ctx, u)?.level === 'kids').map((u) => [u, { palat: pool.slice(0, n) }]));
}
const yksiPerLeiri = (ctx: RoundContext, n: number, ohita?: string): Uid[] =>
  mukana(ctx).filter((t) => t.id !== ohita).map((t) => vuorossa(ctx, t.id, n)!);

interface Aanestettava {
  id: string;
  /** leirit, jotka tekivät tämän (eivät voi äänestää sitä) */
  teams: string[];
}
export interface Vaihtoehto extends Aanestettava {
  text: string;
  truth?: boolean;
}
/** Jokaiselle laitteelle tieto oman leirin vaihtoehdoista. */
export const omat = (ctx: RoundContext, o: Aanestettava[]) =>
  Object.fromEntries(Object.values(ctx.players).filter((p) => p.team).map((p) => [p.uid, { omat: o.filter((x) => x.teams.includes(p.team!)).map((x) => x.id) }]));
export const julki = (o: Vaihtoehto[]) => o.map(({ id, text }) => ({ id, text }));
/** Teksti, josta jää muotoilun jälkeenkin jotain näytettävää (pelkkä "..." ei kelpaa). */
export const siisti = (raw: unknown, max?: number) => (typeof raw === 'string' && !muotoile(raw) ? hylkaa('empty') : teksti(raw, max));
export const tunnus = (i: number) => 'ABCDEFG'[i];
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

// ---------- Sutaistu ----------

interface SutaistuState {
  apu: Apu;
  teokset: { team: string; title: string; pic: string; kuva: string }[];
  /** montako teosta on jo annettu piirrettäväksi */
  jaettu: number;
  i: number;
  stage: 'start' | 'draw' | 'fake' | 'vote' | 'reveal';
  options: Vaihtoehto[];
  aanet: Record<string, Uid[]>;
  tulos: LeiriTulos[];
}
export const sutaistu: GameMode<SutaistuState> = {
  id: 'sutaistu',
  minPlayers: 2,
  needs: eiKysymyksia,
  leiri: { pool: 'piirra', take: (n) => n },
  init(ctx) {
    const items = (ctx.questions.items ?? []) as PiirraItem[];
    const teams = mukana(ctx);
    return {
      apu: ctx.apu ?? tyhjaApu,
      teokset: items.slice(0, ctx.count).map((x, i) => ({ team: teams[i % teams.length].id, title: muotoile(x.title), pic: x.pic, kuva: '' })),
      jaettu: 0, i: 0, stage: 'start', options: [], aanet: {}, tulos: [],
    };
  },
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    while (s.i < s.jaettu && !s.teokset[s.i].kuva) s.i++;
    if (s.i >= s.teokset.length) return 'round-end';
    if (s.i >= s.jaettu) {
      // Seuraava erä: jokainen leiri piirtää yhden kuvan yhtä aikaa, ja laitteet vuorottelevat. Tekijätön teos jää pois.
      s.stage = 'draw';
      const alku = s.jaettu;
      const leireja = new Set(s.teokset.map((x) => x.team)).size;
      s.jaettu = Math.min(s.teokset.length, alku + leireja);
      const secrets: NonNullable<PhaseSpec['secrets']> = {};
      for (let n = alku; n < s.jaettu; n++) {
        const x = s.teokset[n];
        const u = vuorossa(ctx, x.team, Math.floor(alku / leireja));
        if (u) secrets[u] = { teos: n, title: x.title, pic: x.pic };
      }
      return vaihe('draw', { kind: 'l-piirra', say: 'Piirtäkää salainen aihe. Kirjaimia ei saa käyttää!' }, { input: 'draw', audience: Object.keys(secrets), secrets });
    }
    const x = s.teokset[s.i];
    const base = { index: s.i, total: s.teokset.length, star: x.team, kuva: x.kuva };
    const nimi = ctx.teams.find((t) => t.id === x.team)!.name;
    if (s.stage === 'draw' || s.stage === 'reveal') {
      s.stage = 'fake';
      const uids = yksiPerLeiri(ctx, s.i, x.team);
      return vaihe('fake', { kind: 'l-vaaranimi', ...base, say: `Tämän piirsivät ${nimi.toLowerCase()}. Keksikää piirrokselle uskottava väärä nimi.` }, { input: 'text', audience: uids, secrets: palatLaitteille(ctx, uids, s.apu.vaaratNimet) });
    }
    if (s.stage === 'fake') {
      s.stage = 'vote';
      const muut = Object.values(ctx.players).filter((p) => p.team && p.team !== x.team).map((p) => p.uid);
      return vaihe('vote', { kind: 'l-nimiaanestys', ...base, options: julki(s.options), say: `Mikä on oikea nimi? ${s.options.map((o) => o.text).join(', ')}.` }, { input: 'choice', audience: muut, secrets: omat(ctx, s.options) });
    }
    s.stage = 'reveal';
    return vaihe('reveal', { kind: 'l-nimi-reveal', ...base, options: s.options, aanet: s.aanet, tulos: s.tulos, say: `Oikea nimi oli: ${x.title}.` });
  },
  validateInput(s, phase, raw, p, ctx) {
    if (phase.input === 'draw') return onPiirros(raw) ? hyvaksy(raw) : hylkaa('invalid');
    if (phase.input === 'text') return typeof raw === 'string' && sama(raw, s.teokset[s.i].title) ? hylkaa('too-close') : siisti(raw);
    if (phase.input === 'choice') return aani(s.options, raw, ctx, p.uid);
    return hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'draw') {
      for (const [u, i] of Object.entries(inputs)) {
        const n = phase.secrets?.[u]?.teos as number | undefined;
        if (n !== undefined) s.teokset[n].kuva = i.value as string;
      }
    }
    if (phase.name === 'fake') {
      const o: Omit<Vaihtoehto, 'id'>[] = [{ text: s.teokset[s.i].title, teams: [], truth: true }];
      for (const [u, i] of Object.entries(inputs)) {
        const team = ctx.players[u]?.team;
        if (!team) continue;
        const vanha = o.find((y) => sama(y.text, i.value as string));
        if (vanha) vanha.teams.push(team);
        else o.push({ text: muotoile(i.value as string), teams: [team] });
      }
      for (const n of ctx.rng.shuffle(s.apu.vaaratNimet)) if (o.length < 4 && !o.some((y) => sama(y.text, n))) o.push({ text: muotoile(n), teams: [] });
      s.options = ctx.rng.shuffle(o).map((y, i) => ({ ...y, id: tunnus(i) }));
    }
    if (phase.name === 'vote') {
      s.aanet = laskeAanet(inputs);
      const x = s.teokset[s.i];
      const tosi = s.options.find((o) => o.truth)!.id;
      const arvaajat = mukana(ctx).filter((t) => t.id !== x.team);
      const osuudet = arvaajat.map((t) => osuus(ctx, t.id, (u) => arvo(inputs, u) === tosi));
      arvaajat.forEach((t, i) => (teamDeltas[t.id] = pisteet(osuudet[i])));
      teamDeltas[x.team] = pisteet(osuudet.reduce((a, b) => a + b, 0) / Math.max(1, arvaajat.length));
      for (const o of s.options) if (!o.truth) for (const t of o.teams) teamDeltas[t] = (teamDeltas[t] ?? 0) + PUOLIKAS * (s.aanet[o.id]?.length ?? 0);
      s.tulos = tulosrivit(ctx, teamDeltas);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.input === 'draw') return bottiPiirros(ctx.rng);
    if (p.input === 'text') return s.apu.vaaratNimet.length ? ctx.rng.pick(s.apu.vaaratNimet) : `Väsynyt sohva ${u}`;
    return botinAani(s.options, ctx, u);
  }),
};

// ---------- Näyttele! ----------

interface NaytteleState {
  pool: NaytteleItem[];
  n: number;
  i: number;
  stage: 'start' | 'act' | 'reveal';
  kortti: NaytteleItem | null;
  star: string;
  vaihto: boolean;
  arvasi: string | null;
  tulos: LeiriTulos[];
}
export const nayttele: GameMode<NaytteleState> = {
  id: 'nayttele',
  minPlayers: 2,
  needs: eiKysymyksia,
  leiri: { pool: 'nayttele', take: () => 999 },
  init: (ctx) => ({ pool: [...((ctx.questions.items ?? []) as NaytteleItem[])], n: ctx.count, i: -1, stage: 'start', kortti: null, star: '', vaihto: false, arvasi: null, tulos: [] }),
  nextPhase(s, ctx) {
    if (s.stage === 'act' && !s.vaihto) {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-nayttele-reveal', index: s.i, total: s.n, star: s.star, text: s.kortti!.text, pic: s.kortti!.pic, arvasi: s.arvasi, tulos: s.tulos, say: `Kortissa luki: ${s.kortti!.text}.` });
    }
    const teams = mukana(ctx);
    if (!s.vaihto) {
      if (++s.i >= s.n || !s.pool.length || teams.length < 2) return 'round-end';
      s.star = teams[s.i % teams.length].id;
    }
    s.vaihto = false;
    s.stage = 'act';
    const t = ctx.teams.find((x) => x.id === s.star)!;
    s.kortti = poimi(s.pool, (x) => sopii(x.for, t)) ?? s.kortti;
    if (s.kortti) (ctx.stats.kortit ??= []).push(s.kortti.id);
    const u = vuorossa(ctx, s.star, s.i);
    return vaihe(
      'act',
      { kind: 'l-nayttele', index: s.i, total: s.n, star: s.star, say: `${t.name} näyttelevät. Muut arvaavat ääneen!` },
      { input: 'card', audience: u ? [u] : [], secrets: u ? { [u]: { text: s.kortti!.text, pic: s.kortti!.pic, istuen: !!s.kortti!.istuen, vaihda: s.pool.length > 0 } } : {} },
    );
  },
  validateInput(s, phase, raw, _p, ctx) {
    if (phase.input !== 'card') return hylkaa('no-input');
    return raw === 'ohi' || (raw === 'vaihda' && s.pool.length > 0) || mukana(ctx).some((t) => t.id === raw && t.id !== s.star) ? hyvaksy(raw) : hylkaa('invalid');
  },
  resolve(s, phase, inputs, ctx) {
    const teamDeltas: Record<string, number> = {};
    if (phase.name === 'act') {
      const v = (Object.values(inputs)[0]?.value as string | undefined) ?? 'ohi';
      s.vaihto = v === 'vaihda';
      s.arvasi = v === 'ohi' || v === 'vaihda' ? null : v;
      if (s.arvasi) teamDeltas[s.arvasi] = teamDeltas[s.star] = TAYSI;
      if (!s.vaihto) s.tulos = tulosrivit(ctx, teamDeltas);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, _p, _u, ctx) => (ctx.rng.next() < 0.8 ? ctx.rng.pick(mukana(ctx).filter((t) => t.id !== s.star)).id : 'ohi')),
};

// ---------- Sutkaus ----------

interface SutkausState {
  apu: Apu;
  q: SutkausItem[];
  i: number;
  stage: 'write' | 'vote' | 'reveal';
  options: Vaihtoehto[];
  aanet: Record<string, Uid[]>;
  taysosuma: string | null;
  tulos: LeiriTulos[];
}
export const sutkaus: GameMode<SutkausState> = {
  id: 'sutkaus',
  minPlayers: 2,
  needs: eiKysymyksia,
  leiri: { pool: 'sutkaus', take: (n) => n },
  init: (ctx) => ({ apu: ctx.apu ?? tyhjaApu, q: ((ctx.questions.items ?? []) as SutkausItem[]).slice(0, ctx.count), i: -1, stage: 'reveal', options: [], aanet: {}, taysosuma: null, tulos: [] }),
  nextPhase(s, ctx) {
    const base = () => ({ index: s.i, total: s.q.length, prompt: s.q[s.i].prompt });
    if (s.stage === 'write' && s.options.length > 1) {
      s.stage = 'vote';
      return vaihe('vote', { kind: 'l-sutkaus-vote', ...base(), options: julki(s.options), say: `${s.q[s.i].prompt} ${s.options.map((o) => o.text).join('. ')}. Äänestäkää hauskinta!` }, { input: 'choice', secrets: omat(ctx, s.options) });
    }
    if (s.stage === 'vote') {
      s.stage = 'reveal';
      return vaihe('reveal', { kind: 'l-sutkaus-reveal', ...base(), options: s.options, aanet: s.aanet, taysosuma: s.taysosuma, tulos: s.tulos, say: s.taysosuma ? 'Täysosuma! Kaikki äänestivät samaa.' : 'Tässä äänet.' });
    }
    if (++s.i >= s.q.length) return 'round-end';
    s.stage = 'write';
    s.options = [];
    const uids = yksiPerLeiri(ctx, s.i);
    return vaihe('write', { kind: 'l-sutkaus-write', ...base(), say: s.q[s.i].prompt }, { input: 'text', audience: uids });
  },
  validateInput(s, phase, raw, p, ctx) {
    if (phase.input === 'text') return siisti(raw, 60);
    if (phase.input === 'choice') return aani(s.options, raw, ctx, p.uid);
    return hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    if (phase.name === 'write') {
      const o = Object.entries(inputs).filter(([u]) => ctx.players[u]?.team).map(([u, i]) => ({ text: muotoile(i.value as string), teams: [ctx.players[u].team!] }));
      s.options = ctx.rng.shuffle(o).map((x, i) => ({ ...x, id: tunnus(i) }));
    }
    if (phase.name === 'vote') {
      s.aanet = laskeAanet(inputs);
      const r = aanipisteet(ctx, s.options, s.aanet);
      s.taysosuma = r.taysosuma;
      s.tulos = tulosrivit(ctx, r.deltas);
      return { deltas: {}, teamDeltas: r.deltas };
    }
    return { deltas: {} };
  },
  answerKey: bottiavain((s, p, u, ctx) => (p.input === 'text' ? (s.apu.palat.length ? ctx.rng.pick(s.apu.palat) : 'Kolme lokkia') : botinAani(s.options, ctx, u))),
};

// ---------- Paitapaja ----------

interface PaitaState {
  apu: Apu;
  n: number;
  i: number;
  stage: 'start' | 'draw' | 'slogan' | 'combine' | 'vote' | 'reveal';
  kuvat: { id: string; team: string; kuva: string }[];
  tekstit: { id: string; team: string; text: string }[];
  jako: Record<Uid, { kuvat: PaitaState['kuvat']; tekstit: PaitaState['tekstit'] }>;
  paidat: (Aanestettava & { kuva: string; text: string })[];
  aanet: Record<string, Uid[]>;
  tulos: LeiriTulos[];
}
export const paita: GameMode<PaitaState> = {
  id: 'paita',
  minPlayers: 2,
  needs: eiKysymyksia,
  init: (ctx) => ({ apu: ctx.apu ?? tyhjaApu, n: ctx.count, i: 0, stage: 'start', kuvat: [], tekstit: [], jako: {}, paidat: [], aanet: {}, tulos: [] }),
  nextPhase(s, ctx) {
    if (s.stage === 'reveal') s.i++;
    if (s.i >= s.n) return 'round-end';
    const base = { index: s.i, total: s.n };
    if (s.stage === 'start' || s.stage === 'reveal') {
      s.stage = 'draw';
      s.kuvat = [];
      s.tekstit = [];
      s.paidat = [];
      s.aanet = {};
      s.tulos = tulosrivit(ctx, {});
      return vaihe('draw', { kind: 'l-paita-draw', ...base, say: 'Piirtäkää paitaan kuva. Aiheen saatte keksiä itse.' }, { input: 'draw', audience: yksiPerLeiri(ctx, s.i) });
    }
    if (s.stage === 'draw' && s.kuvat.length) {
      s.stage = 'slogan';
      const uids = yksiPerLeiri(ctx, s.i + 1);
      return vaihe('slogan', { kind: 'l-paita-slogan', ...base, say: 'Nyt paitaan tarvitaan teksti. Keksikää lyhyt ja hassu iskulause.' }, { input: 'text', audience: uids, secrets: palatLaitteille(ctx, uids, s.apu.iskulauseet) });
    }
    if (s.stage === 'slogan') {
      s.stage = 'combine';
      const uids = yksiPerLeiri(ctx, s.i);
      const talon = ctx.rng.shuffle(s.apu.iskulauseet);
      s.jako = {};
      uids.forEach((u, k) => {
        const team = ctx.players[u].team;
        const muut = s.kuvat.filter((x) => x.team !== team);
        const lisat = talon.slice(k * 2, k * 2 + 2).map((text, j) => ({ id: `talo${k}${j}`, team: '', text }));
        s.jako[u] = { kuvat: muut.length ? muut : s.kuvat, tekstit: ctx.rng.shuffle([...s.tekstit.filter((x) => x.team !== team), ...lisat]) };
      });
      const secrets = Object.fromEntries(
        Object.entries(s.jako).map(([u, j]) => [u, { kuvat: j.kuvat.map(({ id, kuva }) => ({ id, kuva })), tekstit: j.tekstit.map(({ id, text }) => ({ id, text })) }]),
      );
      return vaihe('combine', { kind: 'l-paita-combine', ...base, say: 'Yhdistäkää muiden kuvista ja teksteistä paras paita.' }, { input: 'combo', audience: uids, secrets });
    }
    if (s.stage === 'combine' && s.paidat.length > 1) {
      s.stage = 'vote';
      return vaihe(
        'vote',
        { kind: 'l-paita-vote', ...base, paidat: s.paidat.map(({ id, kuva, text }) => ({ id, kuva, text })), say: `Muotinäytös! ${s.paidat.map((p) => p.text).join('. ')}. Minkä paidan ottaisitte?` },
        { input: 'choice', secrets: omat(ctx, s.paidat) },
      );
    }
    s.stage = 'reveal';
    return vaihe('reveal', { kind: 'l-paita-reveal', ...base, paidat: s.paidat, aanet: s.aanet, tulos: s.tulos, say: s.paidat.length ? 'Voittajapaita on tässä!' : 'Paitoja ei syntynyt.' });
  },
  validateInput(s, phase, raw, p, ctx) {
    if (phase.input === 'draw') return onPiirros(raw) ? hyvaksy(raw) : hylkaa('invalid');
    if (phase.input === 'text') return teksti(raw);
    if (phase.input === 'choice') return aani(s.paidat, raw, ctx, p.uid);
    if (phase.input === 'combo') {
      const v = raw as { d?: unknown; s?: unknown } | null;
      const j = s.jako[p.uid];
      return j && v && j.kuvat.some((k) => k.id === v.d) && j.tekstit.some((t) => t.id === v.s) ? hyvaksy({ d: v.d, s: v.s }) : hylkaa('invalid');
    }
    return hylkaa('no-input');
  },
  resolve(s, phase, inputs, ctx) {
    const rivit = Object.entries(inputs).filter(([u]) => ctx.players[u]?.team);
    if (phase.name === 'draw') s.kuvat = rivit.map(([u, i], k) => ({ id: `k${k}`, team: ctx.players[u].team!, kuva: i.value as string }));
    if (phase.name === 'slogan') s.tekstit = rivit.map(([u, i], k) => ({ id: `t${k}`, team: ctx.players[u].team!, text: i.value as string }));
    if (phase.name === 'combine') {
      s.paidat = ctx.rng
        .shuffle(
          rivit.map(([u, i]) => {
            const v = i.value as { d: string; s: string };
            return { teams: [ctx.players[u].team!], kuva: s.jako[u].kuvat.find((k) => k.id === v.d)!.kuva, text: s.jako[u].tekstit.find((t) => t.id === v.s)!.text };
          }),
        )
        .map((x, i) => ({ ...x, id: tunnus(i) }));
    }
    if (phase.name === 'vote') {
      s.aanet = laskeAanet(inputs);
      const { deltas } = aanipisteet(ctx, s.paidat, s.aanet);
      s.tulos = tulosrivit(ctx, deltas);
      return { deltas: {}, teamDeltas: deltas };
    }
    return { deltas: {} };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.input === 'draw') return bottiPiirros(ctx.rng);
    if (p.input === 'text') return s.apu.iskulauseet.length ? ctx.rng.pick(s.apu.iskulauseet) : 'En jaa';
    if (p.input === 'combo') return s.jako[u] ? { d: ctx.rng.pick(s.jako[u].kuvat).id, s: ctx.rng.pick(s.jako[u].tekstit).id } : null;
    return botinAani(s.paidat, ctx, u);
  }),
};

// ---------- Huijari joukossa ----------

interface HuijariState {
  q: (HuijariItem & { huijari: Uid })[];
  i: number;
  stage: 'start' | 'read' | 'act' | 'vote' | 'reveal';
  aanet: Record<Uid, Uid[]>;
  kiinni: boolean;
  tulos: LeiriTulos[];
}
export const huijari: GameMode<HuijariState> = {
  id: 'huijari',
  minPlayers: 4,
  needs: eiKysymyksia,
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
    const uids = Object.values(ctx.players).filter((p) => p.team).map((p) => p.uid);
    if (s.stage === 'start' || s.stage === 'reveal') {
      s.stage = 'read';
      const secrets = Object.fromEntries(uids.map((u) => [u, u === q.huijari ? { huijari: true } : { task: q.task, pic: q.pic }]));
      return vaihe('read', { kind: 'l-huijari-read', ...base, say: 'Katsokaa tehtävä salaa omalta laitteelta. Yksi teistä on huijari eikä tiedä tehtävää.' }, { input: 'ready', audience: uids, secrets });
    }
    if (s.stage === 'read') {
      s.stage = 'act';
      return vaihe('act', { kind: 'l-huijari-act', ...base, say: 'Kolme, kaksi, yksi, nyt!' });
    }
    if (s.stage === 'act') {
      s.stage = 'vote';
      return vaihe('vote', { kind: 'l-huijari-vote', ...base, say: 'Kuka näytti huijarilta? Äänestäkää. Tehtävä paljastuu vasta äänestyksen jälkeen.' }, { input: 'vote', audience: uids });
    }
    s.stage = 'reveal';
    return vaihe('reveal', {
      kind: 'l-huijari-reveal', ...base, task: q.task, pic: q.pic, huijari: q.huijari, aanet: s.aanet, kiinni: s.kiinni, tulos: s.tulos,
      say: `Tehtävä oli: ${q.task}. Huijari oli ${ctx.players[q.huijari]?.name ?? 'poissa'}. ${s.kiinni ? 'Kiinni jäi!' : 'Ja pääsi pakoon!'}`,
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
      for (const t of mukana(ctx)) {
        const etsii = laitteet(ctx, t.id).filter((u) => u !== h);
        const osui = etsii.filter((u) => arvo(inputs, u) === h).length;
        teamDeltas[t.id] = (etsii.length ? pisteet(osui / etsii.length) : 0) + (t.id === oma && !s.kiinni ? 150 : 0);
      }
      s.tulos = tulosrivit(ctx, teamDeltas);
    }
    return { deltas: {}, teamDeltas };
  },
  answerKey: bottiavain((s, p, u, ctx) => {
    if (p.input === 'ready') return true;
    const h = s.q[s.i].huijari;
    return u !== h && ctx.rng.next() < 0.45 ? h : ctx.rng.pick(Object.values(ctx.players).filter((x) => x.team && x.uid !== u)).uid;
  }),
};
