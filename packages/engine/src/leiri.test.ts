import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import ikonit from '../../../apps/web/src/leiri/ikonit.json';
import { leiriPerus } from '../../content/src/packs/leiri.ts';
import {
  advance, answerKey, arvioMinuutit, arvoIlta, DEFAULT_COUNTS, PITUUDET, botAnswer, korjaaOhjelma, createGame, etaisyysKm, expectedResponders, isPhaseComplete, LEIRIPELIT, onPiirros, mittariPisteet, muotoile, naytetyt, PLAN_TEMPLATES, pura, SUURENNUS_MS, suurennusPisteet, lastenHaarukka, arvoPelit, createRng,
  teamRanking, validateInput, type GameState, type LeiriModeId, type Level, type PlanItem, type Player, type QuestionPack,
} from './index.ts';

const pack: QuestionPack = { id: 't', name: 't', language: 'fi', classic: [], estimate: [], bluff: [], leiri: leiriPerus };
const LEIRI = ['lapset', 'miehet', 'naiset'];

function pelaajat(laitteita = [2, 2, 2]): Record<string, Player> {
  const out: Record<string, Player> = {};
  laitteita.forEach((n, t) => {
    for (let i = 0; i < n; i++) out[`${LEIRI[t]}${i}`] = { uid: `${LEIRI[t]}${i}`, name: `${LEIRI[t]} ${i}`, avatar: 'fox', score: 0, alive: true, connected: true, team: LEIRI[t] };
  });
  return out;
}
const peli = (plan: PlanItem[], seed = 1, laitteita?: number[], joulu = false) => createGame({ seed, plan, pack, players: pelaajat(laitteita), joulu });
const botit = (g: GameState) => {
  const key = answerKey(g);
  return Object.fromEntries(expectedResponders(g).map((u) => [u, { value: botAnswer(g.phase!.input!, g.phase!.view, u, 0, key, 1), ms: 0 }]));
};
/** Pelaa loppuun; palauttaa nähdyt vaiheet. */
function loppuun(g: GameState, vastaa: (g: GameState) => ReturnType<typeof botit> = botit) {
  const nahty: GameState[] = [];
  for (let i = 0; i < 600 && g.stage !== 'podium'; i++) {
    g = advance(g, g.phase?.input ? vastaa(g) : {});
    nahty.push(g);
  }
  return { g, nahty };
}
/** Etenee annettuun vaiheeseen. */
function asti(g: GameState, kind: string): GameState {
  for (let i = 0; i < 60; i++) {
    if (g.phase?.view.kind === kind) return g;
    g = advance(g, g.phase?.input ? botit(g) : {});
  }
  throw new Error(`ei löytynyt: ${kind}`);
}
const laita = (g: GameState, f: (uid: string) => unknown) => advance(g, Object.fromEntries(expectedResponders(g).map((u) => [u, { value: f(u), ms: 0 }])));

describe('leiripelit', () => {
  it.each(LEIRIPELIT)('%s: botit pelaavat läpi, kaikki syötteet kelpaavat eikä aikaraja lopeta vastaamista', (mode) => {
    for (let seed = 1; seed <= 25; seed++) {
      const { g, nahty } = loppuun(peli([{ mode, count: 3 }], seed), (x) => {
        const inp = botit(x);
        for (const [u, i] of Object.entries(inp)) expect(validateInput(x, u, i.value), `${mode} ${x.phase!.name} ${u} ${JSON.stringify(i.value)}`).toMatchObject({ ok: true });
        expect(isPhaseComplete(x, Object.fromEntries(Object.entries(inp).map(([u, i]) => [u, i.value])))).toBe(true);
        return inp;
      });
      expect(g.stage).toBe('podium');
      expect(g.skipped).toEqual([]);
      // ainoa poikkeus: Suurennuslasin kuva loittonee ajassa
      for (const x of nahty) if (x.phase?.input && x.phase.view.kind !== 'l-suurennus') expect(x.phase.durationMs).toBe(0);
      expect(Object.values(g.teamScores).some((n) => n > 0)).toBe(true);
    }
  });

  it('omat leirit: viisi leiriä tai pelkät aikuiset, kaikki pelit menevät läpi', () => {
    const kokoonpanot: Level[][] = [['kids', 'adults', 'adults', 'kids', 'adults'], ['adults', 'adults'], ['kids', 'kids', 'adults']];
    for (const tasot of kokoonpanot) {
      const teams = tasot.map((level, i) => ({ id: `l${i}`, name: `Leiri ${i}`, color: '#fff', level }));
      const players: Record<string, Player> = {};
      teams.forEach((tm, i) => { for (let k = 0; k < 2; k++) players[`${tm.id}-${k}`] = { uid: `${tm.id}-${k}`, name: `P${i}${k}`, avatar: 'fox', score: 0, alive: true, connected: true, team: tm.id }; });
      for (const mode of LEIRIPELIT) {
        for (let seed = 1; seed <= 4; seed++) {
          const { g } = loppuun(createGame({ seed, plan: [{ mode, count: 3 }], pack, players, teams }));
          expect(g.stage, `${mode} ${tasot}`).toBe('podium');
          expect(g.skipped, `${mode} ${tasot}`).toEqual([]);
          expect(Object.keys(g.teamScores).sort()).toEqual(teams.map((x) => x.id));
        }
      }
    }
  });

  it('ohittaminen ilman vastauksia ei kaada mitään peliä', () => {
    for (const mode of LEIRIPELIT) for (let seed = 1; seed <= 8; seed++) expect(loppuun(peli([{ mode, count: 3 }], seed), () => ({})).g.stage, mode).toBe('podium');
  });

  it('toimii yhdellä laitteella leiriä kohti, vajailla leireillä ja jouluteemalla', () => {
    fc.assert(
      fc.property(fc.integer(), fc.constantFrom(...LEIRIPELIT), fc.constantFrom<number[]>([1, 1, 1], [2, 1, 1], [1, 0, 1], [3, 2, 1]), fc.boolean(), (seed, mode, l, joulu) => {
        const { g } = loppuun(peli([{ mode, count: 2 }], seed, l, joulu));
        expect(g.stage).toBe('podium');
        expect(Object.values(g.teamScores).every((n) => n >= 0)).toBe(true);
      }),
      { numRuns: 200 },
    );
  });

  it('valmiit illat pelataan kokonaan', () => {
    for (const t of PLAN_TEMPLATES.filter((x) => x.id.startsWith('leirit'))) {
      const { g } = loppuun(peli(t.plan));
      expect(g.skipped).toEqual([]);
      expect(teamRanking(g)).toHaveLength(3);
      expect(teamRanking(g)[0].rank).toBe(1);
    }
  });

  it('jouluteema on mukana vain pyydettäessä', () => {
    const kysymykset = (joulu: boolean) => JSON.stringify(peli([{ mode: 'tasovisa', count: 999 }, { mode: 'sutkaus', count: 999 }], 3, undefined, joulu).questions);
    expect(kysymykset(false)).not.toContain('"teema"');
    expect(kysymykset(true)).toContain('"teema"');
  });

  it('oma paketti on mukana vain päällä ollessaan, ja silloin joka toinen tehtävä tulee siitä', () => {
    const pelit = LEIRIPELIT.map((mode) => ({ mode, count: 2 }));
    const teemat = (omaPaketti: boolean) =>
      createGame({ seed: 5, plan: pelit, pack, players: pelaajat(), omaPaketti }).questions.flatMap((q) => (q.items ?? []) as { teema?: string }[]).map((x) => x.teema);
    expect(teemat(false)).not.toContain('omaPaketti');
    const paalla = teemat(true);
    expect(paalla).toContain('omaPaketti');
    expect(paalla).not.toContain('joulu');
    // jokaisessa leiripelissä on paketin sisältöä
    for (const mode of LEIRIPELIT) {
      const items = createGame({ seed: 7, plan: [{ mode, count: 2 }], pack, players: pelaajat(), omaPaketti: true }).questions[0].items as { teema?: string }[] | undefined;
      if (items?.length) expect(items.some((x) => x.teema === 'omaPaketti'), mode).toBe(true);
    }
    // visassa ensimmäiset kysymykset vuorottelevat
    const visa = createGame({ seed: 9, plan: [{ mode: 'tasovisa', count: 6 }], pack, players: pelaajat(), omaPaketti: true }).questions[0].items as { teema?: string }[];
    expect(visa.filter((x) => x.teema === 'omaPaketti').length).toBeGreaterThanOrEqual(2);
    // vanhat visapelit
    const visapakki: QuestionPack = { ...pack, classic: [
      { id: 'a', category: 'x', prompt: 'a', options: ['1', '2'], correct: 0 },
      { id: 'b', category: 'x', prompt: 'b', options: ['1', '2'], correct: 0 },
      { id: 'm', category: 'x', prompt: 'm', options: ['1', '2'], correct: 0, teema: 'omaPaketti' },
    ] };
    const classic = (omaPaketti: boolean) => createGame({ seed: 1, plan: [{ mode: 'classic', count: 3 }], pack: visapakki, players: pelaajat(), omaPaketti }).questions[0].classic.map((x) => x.id);
    expect(classic(false)).not.toContain('m');
    expect(classic(true)[0]).toBe('m');
  });

  it('Paitapajassa jokainen piirtäjä saa omat aiheet', () => {
    const g = asti(peli([{ mode: 'paita', count: 2 }]), 'l-paita-draw');
    const s = g.phase!.secrets as Record<string, { aiheet: { aihe: string; pic: string }[] }>;
    const uids = expectedResponders(g);
    expect(Object.keys(s).sort()).toEqual([...uids].sort());
    for (const u of uids) {
      expect(s[u].aiheet).toHaveLength(3);
      for (const a of s[u].aiheet) expect(ikonit).toHaveProperty(a.pic);
    }
    expect(new Set(uids.flatMap((u) => s[u].aiheet.map((a) => a.aihe))).size).toBe(uids.length * 3);
  });

  it('visassa loistovuoro kiertää tasaisesti kaikilla ikäryhmillä', () => {
    for (const seed of [1, 2, 3, 4]) {
      const q = peli([{ mode: 'tasovisa', count: 8 }], seed).questions[0].items as { kids: { star: string }; adults: { star: string } }[];
      const laske = (xs: string[]) => Object.values(xs.reduce<Record<string, number>>((m, x) => ({ ...m, [x]: (m[x] ?? 0) + 1 }), {}));
      expect(laske(q.map((x) => x.adults.star))).toEqual([4, 4]);
      expect(laske(q.map((x) => x.kids.star))).toEqual([4, 4]);
    }
  });

  it('salaisuudet eivät vuoda julkiseen näkymään', () => {
    const g = asti(peli([{ mode: 'toherrys', count: 3 }]), 'l-piirra');
    for (const s of Object.values(g.phase!.secrets!)) expect(JSON.stringify(g.phase!.view)).not.toContain(s.title);
    const n = asti(peli([{ mode: 'nayttele', count: 1 }]), 'l-nayttele');
    expect(JSON.stringify(n.phase!.view)).not.toContain(Object.values(n.phase!.secrets!)[0].text);
    const h = asti(peli([{ mode: 'huijari', count: 1 }]), 'l-huijari-read');
    expect(Object.values(h.phase!.secrets!).filter((s) => s.huijari)).toHaveLength(1);
    expect(JSON.stringify(h.phase!.view)).not.toContain(Object.values(h.phase!.secrets!).find((s) => s.task)!.task);
    const a = asti(peli([{ mode: 'sutkaus', count: 1 }]), 'l-sutkaus-vote');
    expect(JSON.stringify(a.phase!.view)).not.toMatch(/truth|teams/);
  });
});

describe('pisteet ja säännöt', () => {
  const visa = () => asti(peli([{ mode: 'tasovisa', count: 1 }]), 'l-visa-question');
  const oikea = (g: GameState, u: string) => {
    const q = (g.modeState as any).q[0];
    return q[u.startsWith('lapset') ? 'kids' : 'adults'].correct;
  };

  it('visa: puolet laitteista oikein = puolet pisteistä', () => {
    const g = visa();
    const r = laita(g, (u) => (u.endsWith('0') ? oikea(g, u) : (oikea(g, u) + 1) % 2));
    expect(r.teamScores).toEqual({ lapset: 50, miehet: 50, naiset: 50 });
  });

  it('visa: lapset saavat lisäpisteet, kun kumpikaan aikuisleiri ei tiedä', () => {
    const g = visa();
    expect(laita(g, (u) => (u.startsWith('lapset') ? oikea(g, u) : (oikea(g, u) + 1) % 4)).teamScores).toEqual({ lapset: 150, miehet: 0, naiset: 0 });
  });

  it('harakka: harhat eivät ole olleet pöydällä', () => {
    const g = asti(peli([{ mode: 'harakka', count: 2 }]), 'l-harakka-ask');
    const t = (g.modeState as any).q[0];
    const nimet = t.items.map((x: any) => x.n);
    expect(t.options.filter((o: any) => nimet.includes(o.n))).toHaveLength(1);
    expect(t.after).toHaveLength(t.items.length - 1);
  });

  it('kartta: oikea paikka antaa täydet, ja lasten kolmesta alueesta yksi on oikea', () => {
    for (let seed = 1; seed < 30; seed++) {
      const g = asti(peli([{ mode: 'kartta', count: 1 }], seed), 'l-kartta-question');
      const q = (g.modeState as any).q[0];
      const s = g.phase!.secrets!;
      expect(Object.keys(s).sort()).toEqual(['lapset0', 'lapset1']);
      expect(s.lapset0.alueet).toHaveLength(3);
      expect(s.lapset0.alueet).toContainEqual([q.lon, q.lat]);
      expect(laita(g, () => [q.lon, q.lat]).teamScores).toEqual({ lapset: 100, miehet: 100, naiset: 100 });
    }
    expect(Math.round(etaisyysKm([24.94, 60.17], [25.47, 65.01]))).toBeGreaterThan(530);
    expect(Math.round(etaisyysKm([24.94, 60.17], [25.47, 65.01]))).toBeLessThan(545);
  });

  it('lähimmäs: pisteitä saa lähimmästä arvauksesta ja oikeasta veikkauksesta', () => {
    let g = asti(peli([{ mode: 'lahin', count: 1 }]), 'l-lahin-guess');
    const a = (g.modeState as any).q[0].answer;
    g = laita(g, (u) => (u === 'lapset1' ? a : a + 40 + u.length));
    expect(g.phase!.view.kind).toBe('l-lahin-bet');
    g = laita(g, (u) => (u.startsWith('lapset') || u === 'miehet0' ? 'lapset1' : 'naiset0'));
    expect(g.teamScores).toEqual({ lapset: 200, miehet: 50, naiset: 0 });
  });

  it('omaa leiriä ei voi äänestää', () => {
    const g = asti(peli([{ mode: 'sutkaus', count: 1 }]), 'l-sutkaus-vote');
    const omat = (g.modeState as any).options.filter((o: any) => o.teams.includes('miehet')).map((o: any) => o.id);
    const oma = omat[0];
    expect(validateInput(g, 'miehet0', oma)).toEqual({ ok: false, reason: 'own-team' });
    // jokainen laite kirjoitti oman vastauksensa
    expect(g.phase!.secrets!.miehet0.omat).toEqual(omat);
    expect(omat).toHaveLength(2);
    expect(validateInput(g, 'lapset0', oma).ok).toBe(true);
  });

  it('kummitusmökki: oikein vastanneet valitsevat askeleet, samat valinnat jäävät paikalleen, väärästä koe', () => {
    for (let seed = 1; seed <= 12; seed++) {
      let g = asti(peli([{ mode: 'kummitus', count: 4 }], seed), 'l-visa-question');
      const ok = (u: string) => (g.modeState as any).q[(g.modeState as any).i][u.startsWith('lapset') ? 'kids' : 'adults'].correct as number;
      g = laita(g, ok);
      expect(g.phase!.view).toMatchObject({ pos: { lapset: 0, miehet: 0, naiset: 0 }, kokeessa: [], oikein: ['lapset', 'miehet', 'naiset'] });
      g = advance(g);
      expect(g.phase!.view.kind).toBe('l-askel');
      // koko leiri valitsee
      expect(expectedResponders(g).sort()).toEqual(['lapset0', 'lapset1', 'miehet0', 'miehet1', 'naiset0', 'naiset1']);
      // lapset ja miehet valitsevat saman: ne jäävät paikalleen
      g = laita(g, (u) => (u.startsWith('naiset') ? 0 : 2));
      expect(g.phase!.view).toMatchObject({ kind: 'l-askel-reveal', valinnat: { lapset: 3, miehet: 3, naiset: 1 }, liikkui: { lapset: 0, miehet: 0, naiset: 1 }, pos: { lapset: 0, miehet: 0, naiset: 1 } });
      g = advance(g);
      expect(g.phase!.view.kind).toBe('l-visa-question');
      g = laita(g, (u) => (u.startsWith('lapset') ? ok(u) : u === 'miehet0' ? ok(u) : (ok(u) + 1) % 3));
      expect(g.phase!.view).toMatchObject({ kokeessa: ['naiset'], oikein: ['lapset', 'miehet'] });
      g = advance(g);
      expect(expectedResponders(g).sort()).toEqual(['lapset0', 'lapset1', 'miehet0', 'miehet1']);
      // tasatilanteen ratkaisee vuorossa oleva laite, ja vuoro kiertää: nyt lapset1 ja miehet1
      expect((g.modeState as any).valitsijat).toEqual({ lapset: 'lapset1', miehet: 'miehet1' });
      g = laita(g, (u) => ({ lapset0: 0, lapset1: 1, miehet0: 2, miehet1: 2 })[u]);
      expect(g.phase!.view).toMatchObject({ liikkui: { lapset: 2, miehet: 3 }, pos: { lapset: 2, miehet: 3, naiset: 1 } });
      g = advance(g);
      expect(g.phase!.view.kind).toBe('l-koe');
      expect(g.phase!.view).not.toHaveProperty('correct');
      expect(expectedResponders(g)).toEqual(['naiset0', 'naiset1']);
      const c = (g.modeState as any).koe.correct;
      expect(laita(g, () => c).phase!.view).toMatchObject({ selvisi: { naiset: true }, pos: { naiset: 1 } });
      expect(laita(g, () => (c + 1) % 4).phase!.view).toMatchObject({ selvisi: { naiset: false }, pos: { naiset: 0 } });
    }
  });

  it('kummitusmökki: kokeen oikea vastaus vastaa sitä, mitä näytöllä näkyy', () => {
    for (let seed = 1; seed <= 40; seed++) {
      let g = asti(peli([{ mode: 'kummitus', count: 4 }], seed), 'l-visa-question');
      g = advance(laita(g, () => 99));
      const v = g.phase!.view as any;
      const c = (g.modeState as any).koe.correct;
      if (v.laji === 'arkku') {
        const arkut = [0, 1, 2, 3].map((x) => x === v.alku);
        for (const [a, b] of v.vaihdot) [arkut[a], arkut[b]] = [arkut[b], arkut[a]];
        expect(arkut.indexOf(true)).toBe(c);
      } else {
        expect(v.jono).not.toContain(c);
        expect(new Set(v.jono).size).toBe(3);
      }
    }
  });

  it('suurennuslasi: kuva loittonee ajassa, ja aikaisin lukittu oikea vastaus antaa eniten', () => {
    let g = asti(peli([{ mode: 'suurennus', count: 1 }]), 'l-suurennus');
    expect(g.phase!.durationMs).toBe(SUURENNUS_MS);
    expect(expectedResponders(g)).toHaveLength(6);
    const c = (g.modeState as any).q[0].correct;
    const ms: Record<string, number> = { lapset0: 0, lapset1: 0, miehet0: SUURENNUS_MS / 2, miehet1: SUURENNUS_MS, naiset0: 0, naiset1: 0 };
    g = advance(g, Object.fromEntries(Object.keys(ms).map((u) => [u, { value: u.startsWith('naiset') ? (c + 1) % 6 : c, ms: ms[u] }])));
    expect(g.phase!.view.kind).toBe('l-suurennus-reveal');
    expect(advance(g).teamScores).toEqual({ lapset: 100, miehet: 40, naiset: 0 });
    expect([0, 3000, 12_000, 24_000, 99_000].map((x) => suurennusPisteet(x, SUURENNUS_MS))).toEqual([100, 90, 60, 20, 20]);
  });

  it('lähimmäs: lasten haarukka on kapeampi ja sisältää oikean vastauksen', () => {
    for (let seed = 1; seed <= 30; seed++) {
      const g = asti(peli([{ mode: 'lahin', count: 3 }], seed), 'l-lahin-guess');
      const q = (g.modeState as any).q[(g.modeState as any).i];
      const h = g.phase!.secrets!.lapset0.haarukka as [number, number];
      expect(g.phase!.secrets!.miehet0).toBeUndefined();
      expect(h[0]).toBeLessThanOrEqual(q.answer);
      expect(h[1]).toBeGreaterThanOrEqual(q.answer);
      expect(h[1] - h[0]).toBeLessThan(q.max / 2);
    }
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 1e7 }), fc.integer({ min: 1, max: 1e7 }), fc.integer(), (a, m, seed) => {
        const max = Math.max(a, m);
        const [ala, yla] = lastenHaarukka(a, max, createRng({ rngState: seed }));
        expect(ala).toBeGreaterThanOrEqual(0);
        expect(ala).toBeLessThanOrEqual(a);
        expect(yla).toBeGreaterThanOrEqual(a);
        expect(yla).toBeGreaterThan(ala);
      }),
    );
  });

  it('arvottu ilta: pyydetty määrä eri pelejä, Kummitusmökki viimeisenä', () => {
    for (const n of [1, 3, 5, 8, 12, 15]) {
      const p = arvoPelit(n, n * 7);
      expect(p).toHaveLength(n);
      expect(new Set(p.map((x) => x.mode)).size).toBe(n);
      if (n >= 4) expect(p.at(-1)!.mode).toBe('kummitus');
    }
  });

  it('vastausten kirjoitusasu on kaikilla sama', () => {
    expect(muotoile('  KARHU   kampaajalla!! ')).toBe('Karhu kampaajalla');
    expect(muotoile('äiti Ja ÖLJY.')).toBe('Äiti ja öljy');
    for (const [mode, kirjoitus] of [['lause', 'l-lause-write'], ['sutkaus', 'l-sutkaus-write']] as const) {
      const g = laita(asti(peli([{ mode, count: 1 }]), kirjoitus), (u) => `oma VASTAUS ${u}.`);
      for (const o of g.phase!.view.options as { text: string }[]) expect(o.text).toBe(muotoile(o.text));
    }
    const g = asti(peli([{ mode: 'sutkaus', count: 1 }]), 'l-sutkaus-write');
    expect(validateInput(g, expectedResponders(g)[0], '...').ok).toBe(false);
    expect(g.phase!.secrets).toBeUndefined();
  });

  it('lähimmäs: luvut eivät näy veikattaessa', () => {
    let g = asti(peli([{ mode: 'lahin', count: 1 }]), 'l-lahin-guess');
    g = laita(g, (u) => 70_000 + u.length + (u.endsWith('1') ? 500 : 0));
    expect(g.phase!.view.kind).toBe('l-lahin-bet');
    expect(JSON.stringify(g.phase)).not.toMatch(/70[05]\d\d/);
    expect(g.phase!.view.arvaajat).toEqual(Object.keys(g.players).sort());
  });

  it('lause loppuun: lapset vain arvaavat ja saavat oikeasta tuplat, aikuiset vastaavat ja harhauttavat', () => {
    let g = asti(peli([{ mode: 'lause', count: 4 }]), 'l-lause-write');
    expect((g.modeState as any).q.map((x: any) => x.star)).toEqual(['miehet', 'naiset', 'miehet', 'naiset']);
    const { uid } = (g.modeState as any).q[0];
    expect(uid).toBe('miehet0');
    // vastaaja, hänen leirikaverinsa ja toisen aikuisleirin laitteet kirjoittavat; lapset eivät
    expect(expectedResponders(g).sort()).toEqual(['miehet0', 'miehet1', 'naiset0', 'naiset1']);
    g = laita(g, (u) => (u === uid ? 'VILLASUKAT!' : `keksitty ${u}`));
    const o = g.phase!.view.options as { id: string; text: string }[];
    expect(o).toHaveLength(4);
    expect(JSON.stringify(g.phase!.view)).not.toMatch(/truth|teams/);
    // kaikki paitsi vastaaja äänestävät
    expect(expectedResponders(g).sort()).toEqual(['lapset0', 'lapset1', 'miehet1', 'naiset0', 'naiset1']);
    const tosi = o.find((x) => x.text === 'Villasukat')!.id;
    const harha = o.find((x) => x.text === 'Keksitty naiset0')!.id;
    g = laita(g, (u) => (u === 'lapset1' ? harha : tosi));
    // lapset puolet oikein (100 / 200), naiset oikein + yksi huijattu, vastaajan leiri löytäjien keskiarvon; leirikaverin arvaus ei tuo pisteitä
    expect(g.teamScores).toEqual({ lapset: 100, miehet: 80, naiset: 150 });
  });

  it('lause loppuun: sanasta sanaan osunut saa täydet (leirikaveri ei), eikä laite odota äänestystä, jos kaikki vaihtoehdot ovat omia', () => {
    let g = asti(peli([{ mode: 'lause', count: 1 }]), 'l-lause-write');
    g = laita(g, (u) => (['miehet0', 'miehet1', 'naiset0'].includes(u) ? 'jäätelö' : `muu ${u}`));
    expect(g.teamScores).toEqual({ lapset: 0, miehet: 0, naiset: 100 });
    // naisten molemmat vaihtoehdot ovat omia: he eivät äänestä
    expect(expectedResponders(g).sort()).toEqual(['lapset0', 'lapset1', 'miehet1']);
    const o = g.phase!.view.options as any[];
    const tosi = o.find((x) => x.text === 'Jäätelö').id;
    expect(validateInput(g, 'naiset1', tosi).ok).toBe(false);
    g = laita(g, (u) => (u === 'miehet1' ? o.find((x) => x.text === 'Muu naiset1').id : tosi));
    expect(g.teamScores).toEqual({ lapset: 200, miehet: 100, naiset: 150 });
  });

  it('leiri-ilta sisältää kaikki leiripelit täsmälleen kerran', () => {
    expect(PLAN_TEMPLATES.find((t) => t.id === 'leirit')!.plan.map((p) => p.mode).sort()).toEqual([...LEIRIPELIT].sort());
  });

  it('kuka meistä: saman laitteen henkilöt ovat erikseen, enemmistön kanssa äänestäneet saavat pisteet', () => {
    const p = pelaajat();
    p.lapset0.name = 'Anni+Eetu';
    p.naiset1.name = 'Sanna ja Ritva';
    const g = asti(createGame({ seed: 3, plan: [{ mode: 'eniten', count: 1 }], pack, players: p }), 'l-eniten-vote');
    const h = g.phase!.view.henkilot as { id: string; name: string; team: string }[];
    expect(h.map((x) => x.name)).toEqual(expect.arrayContaining(['Anni', 'Eetu', 'Sanna', 'Ritva']));
    expect(h).toHaveLength(8);
    const eetu = h.find((x) => x.name === 'Eetu')!.id;
    const r = laita(g, (u) => (u.startsWith('miehet') || u === 'lapset0' ? eetu : h.find((x) => x.id.startsWith(u))!.id));
    expect(r.teamScores).toEqual({ lapset: 100, miehet: 100, naiset: 0 });
    const eri = laita(g, (u) => h.find((x) => x.id.startsWith(u))!.id);
    expect(eri.teamScores).toEqual({ lapset: 0, miehet: 0, naiset: 0 });
    expect(eri.phase!.view.valitut).toEqual([]);
  });

  it('saunamittari: kohta näkyy vain vihjeen antajalle, ja hyvä vihje palkitsee antajankin', () => {
    let g = asti(peli([{ mode: 'mittari', count: 1 }]), 'l-mittari-clue');
    const q = (g.modeState as any).q[0];
    expect(g.phase!.secrets).toEqual({ [q.uid]: { kohta: q.kohta } });
    expect(g.phase!.view).not.toHaveProperty('kohta');
    g = laita(g, () => 'KUUMA kivi.');
    expect(g.phase!.view).toMatchObject({ kind: 'l-mittari-guess', vihje: 'Kuuma kivi' });
    expect(g.phase!.view).not.toHaveProperty('kohta');
    expect(expectedResponders(g)).not.toContain(q.uid);
    expect(laita(g, () => q.kohta).teamScores).toEqual({ lapset: 100, miehet: 100, naiset: 100 });
    // vihjeen voi myös sanoa ääneen
    const a = laita(asti(peli([{ mode: 'mittari', count: 1 }]), 'l-mittari-clue'), () => true);
    expect(a.phase!.view).toMatchObject({ kind: 'l-mittari-guess', aaneen: true, vihje: '' });
    expect(laita(a, () => q.kohta).teamScores).toEqual({ lapset: 100, miehet: 100, naiset: 100 });
    expect([0, 7, 15, 25, 60].map(mittariPisteet)).toEqual([100, 80, 50, 20, 0]);
  });

  it('saunamittari: tavarakierros aina, kun jokainen leiri on antanut vihjeen', () => {
    const { nahty } = loppuun(peli([{ mode: 'mittari', count: 6 }]));
    const kierrokset = nahty.filter((x) => x.phase?.input && ['clue', 'place'].includes(x.phase.name)).map((x) => x.phase!.name);
    expect(kierrokset).toEqual(['clue', 'clue', 'clue', 'place', 'clue', 'clue', 'clue', 'place']);
    const vihjeet = nahty.filter((x) => x.phase?.name === 'clue').map((x) => x.players[Object.keys(x.phase!.secrets!)[0]].team);
    expect(new Set(vihjeet.slice(0, 3)).size).toBe(3);
    // tavarakierrokselle tavaroille sopiva asteikko
    expect(nahty.filter((x) => x.phase?.name === 'place').every((x) => (x.modeState as any).q[(x.modeState as any).i].tavaroille !== false)).toBe(true);
  });

  it('saunamittarin tavarakierros: lähinnä keskiarvoa saa lisäpisteet, ja kaikki samaa mieltä = kaikille täydet', () => {
    const g = asti(peli([{ mode: 'mittari', count: 1 }]), 'l-keskitie-place');
    expect(expectedResponders(g)).toHaveLength(6);
    const ero = (r: GameState) => Object.fromEntries(LEIRI.map((t) => [t, r.teamScores[t] - g.teamScores[t]]));
    expect(ero(laita(g, () => 40))).toEqual({ lapset: 150, miehet: 150, naiset: 150 });
    const r = laita(g, (u) => (u.startsWith('lapset') ? 50 : u.startsWith('miehet') ? 30 : 70));
    expect(r.phase!.view.keski).toBe(50);
    expect(ero(r).lapset).toBe(150);
    expect(ero(r).miehet).toBe(ero(r).naiset);
  });

  it('peräkkäiset illat eivät toista tehtäviä ennen kuin ne loppuvat', () => {
    const plan = PLAN_TEMPLATES.find((t) => t.id === 'leirit')!.plan;
    let nahdyt: string[] = [];
    for (let ilta = 1; ilta <= 20; ilta++) {
      const { g } = loppuun(createGame({ seed: ilta, plan, pack, players: pelaajat(), nahdyt }));
      const nyt = naytetyt(g);
      expect(nyt.length).toBeGreaterThan(35);
      expect(nyt.filter((x) => nahdyt.includes(x)), `ilta ${ilta}`).toEqual([]);
      nahdyt = [...nahdyt, ...nyt];
    }
    // 20 kokonaista iltaa: raskas, joten aikaraja on väljempi kuin oletus
  }, 30_000);


  it('pokerinaama: vain vuorossa oleva näkee oikean vastauksen, ja huijattujen osuus menee hänen leirilleen', () => {
    let g = asti(peli([{ mode: 'totta', count: 1 }]), 'l-totta-claim');
    const q = (g.modeState as any).q[0];
    expect(Object.keys(g.phase!.secrets!)).toEqual([q.uid]);
    expect(JSON.stringify(g.phase!.view)).not.toContain(q.options[q.correct]);
    g = laita(g, () => (q.correct + 1) % q.options.length);
    expect(g.phase!.view.kind).toBe('l-totta-vote');
    // väittäjä ei äänestä, mutta hänen leirikaverinsa äänestää (ilman pisteitä)
    expect(expectedResponders(g)).not.toContain(q.uid);
    expect(expectedResponders(g).some((u) => g.players[u].team === q.star)).toBe(true);
    // tarua: totta-äänet (0) olivat huijattuja
    const muut = LEIRI.filter((t) => t !== q.star);
    // ensimmäinen arvioiva leiri kokonaan huijattuna, toinen puoliksi
    const r = laita(g, (u) => (g.players[u].team === muut[0] || u.endsWith('0') ? 0 : 1));
    expect(r.teamScores).toEqual({ [muut[0]]: 0, [muut[1]]: 50, [q.star]: 80 });
  });

  it('töherrys: kuusi eri vaihtoehtoa, oikea vastaa korttia, ja jokainen leiri piirtää vuorollaan', () => {
    const g0 = peli([{ mode: 'toherrys', count: 6 }], 4, [1, 1, 1]);
    const q = (asti(g0, 'l-piirra').modeState as any).q as { star: string; text: string; options: string[]; pics: string[]; correct: number }[];
    expect(q).toHaveLength(6);
    for (const x of q) {
      expect(new Set(x.options).size).toBe(6);
      expect(new Set(x.pics).size).toBe(6);
      expect(x.options[x.correct]).toBe(x.text);
    }
    const { g, nahty } = loppuun(g0);
    expect(nahty.filter((x) => x.phase?.view.kind === 'l-toherrys-guess')).toHaveLength(6);
    expect(nahty.filter((x) => x.phase?.name === 'guess').every((x) => !JSON.stringify(x.phase!.view).includes('"correct"'))).toBe(true);
    expect(g.stats.kortit).toHaveLength(6);
    // kortit ja piirrosaiheet vuorotellen, ja harhat samasta lähteestä
    const aiheet = new Set(leiriPerus.piirra.map((x) => x.title));
    expect(q.map((x) => aiheet.has(x.text))).toEqual([false, true, false, true, false, true]);
    for (const x of q) expect(x.options.every((o) => aiheet.has(o) === aiheet.has(x.text)), x.text).toBe(true);
  });

  it('vanhan kokoelman yhdistetyt pelit vaihtuvat uusiin', () => {
    const vanha = [{ mode: 'sutaistu', count: 3 }, { mode: 'toherrys', count: 3 }, { mode: 'kuka', count: 1 }, { mode: 'yliali', count: 5 }, { mode: 'keskitie', count: 4 }, { mode: 'tuntematon', count: 2 }] as unknown as PlanItem[];
    expect(korjaaOhjelma(vanha)).toEqual([{ mode: 'toherrys', count: 6 }, { mode: 'lause', count: 1 }, { mode: 'lahin', count: 5 }, { mode: 'mittari', count: 4 }]);
  });

  it('arvottu ilta mahtuu aikaan, ja kummitusmökki on lopussa', () => {
    for (const min of [30, 45, 60, 90, 120, 150]) {
      for (let seed = 1; seed <= 20; seed++) {
        const p = arvoIlta(min, seed);
        expect(arvioMinuutit(p), `${min} ${seed}`).toBeLessThanOrEqual(min + 5);
        expect(arvioMinuutit(p), `${min} ${seed}`).toBeGreaterThanOrEqual(min * 0.6);
        expect(new Set(p.map((x) => x.mode)).size).toBe(p.length);
        if (min >= 40) expect(p.at(-1)!.mode).toBe('kummitus');
        if (seed <= 3) expect(loppuun(createGame({ seed, plan: p, pack, players: pelaajat([1, 1, 1]) })).g.stage).toBe('podium');
      }
    }
    for (const x of PLAN_TEMPLATES) for (const p of x.plan) expect(PITUUDET[p.mode], p.mode).toContain(DEFAULT_COUNTS[p.mode]);
  });

  it('isot leirit: jokainen laite pääsee vuoroon ja tekemään', () => {
    const iso = [4, 4, 4];
    // saunamittari: neljä vihjettä leiriä kohti = jokainen laite kerran
    const { nahty } = loppuun(peli([{ mode: 'mittari', count: 12 }], 1, iso));
    const antajat = nahty.filter((x) => x.phase?.name === 'clue').map((x) => Object.keys(x.phase!.secrets!)[0]);
    expect(new Set(antajat).size).toBe(12);
    // lause loppuun: kahdeksan vuoroa kahdelle aikuisleirille = jokainen aikuisten laite kerran
    const lause = loppuun(peli([{ mode: 'lause', count: 8 }], 1, iso)).nahty.filter((x) => x.phase?.name === 'write').map((x) => (x.modeState as any).q[(x.modeState as any).i].uid);
    expect(new Set(lause).size).toBe(8);
    // sutkaus: kaikki kirjoittavat, ja vaihtoehtoja on enemmän kuin aakkosia A–G
    const s = asti(peli([{ mode: 'sutkaus', count: 1 }], 1, iso), 'l-sutkaus-write');
    expect(expectedResponders(s)).toHaveLength(12);
    const ids = (laita(s, (u) => `vastaus ${u}`).phase!.view.options as { id: string }[]).map((o) => o.id);
    expect(new Set(ids).size).toBe(12);
    // paitapaja: kaikki piirtävät ja kirjoittavat
    const p = asti(peli([{ mode: 'paita', count: 1 }], 1, iso), 'l-paita-draw');
    expect(expectedResponders(p)).toHaveLength(12);
    expect(expectedResponders(asti(p, 'l-paita-slogan'))).toHaveLength(12);
  });

  it('huijari: tehtävä paljastuu vasta äänestyksen jälkeen', () => {
    const g = asti(peli([{ mode: 'huijari', count: 1 }]), 'l-huijari-vote');
    const tehtava = (g.modeState as any).q[0].task;
    expect(JSON.stringify(g.phase)).not.toContain(tehtava);
    expect(JSON.stringify(advance(g).phase)).toContain(tehtava);
  });

  it('huijari: pakoon päässyt saa pisteet, kiinni jäänyt ei', () => {
    const g = asti(peli([{ mode: 'huijari', count: 1 }]), 'l-huijari-vote');
    const h = (g.modeState as any).q[0].huijari as string;
    const t = h.slice(0, -1);
    const syyton = Object.keys(g.players).find((u) => !u.startsWith(t))!;
    const toinen = Object.keys(g.players).find((u) => u !== syyton && u !== h)!;
    expect(laita(g, (u) => (u === syyton ? toinen : syyton)).teamScores[t]).toBe(150);
    expect(laita(g, (u) => (u === h ? syyton : h)).phase!.view.kiinni).toBe(true);
  });

  it('piirroksen muoto', () => {
    const g = asti(peli([{ mode: 'toherrys', count: 1 }]), 'l-piirra');
    const kuva = Object.values(botit(g))[0].value as string;
    expect(onPiirros(kuva)).toBe(true);
    expect(pura(kuva).length).toBeGreaterThan(4);
    for (const x of ['', 'abc', '9ffff', '0fff', '0ffff;', '<svg>', 5, null]) expect(onPiirros(x)).toBe(false);
  });

  it('leiritön laite menee pienimpään leiriin', () => {
    const p = pelaajat([2, 1, 2]);
    p.uusi = { uid: 'uusi', name: 'Uusi', avatar: 'cat', score: 0, alive: true, connected: true };
    expect(createGame({ seed: 1, plan: [{ mode: 'tasovisa' as LeiriModeId, count: 1 }], pack, players: p }).players.uusi.team).toBe('miehet');
  });
});

describe('sisältö', () => {
  it('kysymykset ovat ehjiä ja jokainen ikä loistaa', () => {
    const tahdet = new Map<string, number>();
    for (const v of leiriPerus.visa) {
      for (const x of [v.kids, v.adults]) {
        expect(new Set(x.options).size, v.id).toBe(x.options.length);
        if (x.pics) expect(x.pics.length, v.id).toBe(x.options.length);
        tahdet.set(x.star, (tahdet.get(x.star) ?? 0) + 1);
      }
    }
    expect([...tahdet.keys()].sort()).toEqual(['5–6-vuotiaat', '7–9-vuotiaat', 'isovanhemmat', 'vanhemmat']);
    for (const n of tahdet.values()) expect(n).toBeGreaterThanOrEqual(7);
    for (const x of leiriPerus.suurennus) expect(new Set([x.n, ...x.harhat.map((h) => h.n)]).size, x.id).toBe(6);
    // näyteltävän pitää olla arvattavissa: enintään kolme sanaa
    for (const x of leiriPerus.nayttele) expect(x.text.split(' ').length, x.text).toBeLessThanOrEqual(3);
    expect(new Set(leiriPerus.esineet.map((x) => x.n)).size).toBe(leiriPerus.esineet.length);
    const kuvat = [
      ...leiriPerus.esineet.map((x) => x.e), ...leiriPerus.suurennus.flatMap((x) => [x.e, ...x.harhat.map((h) => h.e)]), ...leiriPerus.visa.flatMap((x) => [...(x.kids.pics ?? []), ...(x.adults.pics ?? [])]),
      ...[...leiriPerus.piirra, ...leiriPerus.nayttele, ...leiriPerus.kartta, ...leiriPerus.huijari].map((x) => x.pic),
    ].flatMap((x) => x.split(' '));
    expect([...new Set(kuvat)].filter((x) => !x.startsWith('#') && !(x in ikonit))).toEqual([]);
    for (const lista of [leiriPerus.iskulauseet]) {
      expect(new Set(lista).size).toBe(lista.length);
      for (const x of lista) expect(x.length, x).toBeLessThanOrEqual(40);
    }
    for (const x of leiriPerus.piirra) expect(x.title.length, x.title).toBeLessThanOrEqual(40);
    for (const x of leiriPerus.eniten) expect(x.prompt, x.prompt).toMatch(/\?$/);
    for (const x of leiriPerus.lauseet) expect(x.prompt.split('____').length, x.prompt).toBe(2);
    for (const x of leiriPerus.lahin) expect(x.max).toBeGreaterThan(x.answer);
    for (const k of Object.values(leiriPerus)) if (typeof k[0] === 'object' && 'id' in k[0]) expect(new Set((k as { id: string }[]).map((x) => x.id)).size).toBe(k.length);
  });
});
