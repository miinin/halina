import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import ikonit from '../../../apps/web/src/leiri/ikonit.json';
import { leiriPerus } from '../../content/src/packs/leiri.ts';
import { asti, botit, laita, LEIRI, loppuun, pack, pelaajat, peli } from './testiapu.ts';
import {
  onLapsi,
  advance, answerKey, onTupla, tehtavanTulos, YKSIN_PARAS, DEFAULT_COUNTS, PITUUDET, botAnswer, korjaaOhjelma, createGame, etaisyysKm, expectedResponders, isPhaseComplete, KATEGORIAN_PELIT, KATEGORIAT, LEIRIPELIT, lahinPisteet, kokoelmaOf, ohjelmanTapa, pelaajiaVahintaan, syncPlayers, tapaValittavissa, MODES, onPiirros, mittariPisteet, muotoile, naytetyt, PLAN_TEMPLATES, pura, SUURENNUS_MS, suurennusPisteet, lastenHaarukka, arvoPelit, createRng,
  teamRanking, validateInput, type GameState, type LeiriModeId, type Level, type PlanItem, type Player, type QuestionPack,
} from './index.ts';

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
      // poikkeukset: Suurennuslasin kuva loittonee ajassa, pommi tikittää ja Kierroksilla-pelissä selitetään aikaa vastaan
      const ajassa = ['l-suurennus', 'l-pommi-purku', 'l-kolme-selita'];
      for (const x of nahty) if (x.phase?.input && !ajassa.includes(String(x.phase.view.kind))) expect(x.phase.durationMs).toBe(0);
      expect([...Object.values({ ...g.teamScores, ...g.omat }), ...(g.yhteiset ?? []).map((x) => x.max)].some((n) => n > 0)).toBe(true);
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
          expect(g.skipped, `${mode} ${tasot}`).toEqual(Object.keys(players).length < MODES[mode].minPlayers ? [0] : []);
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
      // paikat ja porukan visan kysymykset ovat kaikille samat: niihin ei ole paketin omaa sisältöä
      if (items?.length && mode !== 'vakooja' && mode !== 'porukka') expect(items.some((x) => x.teema === 'omaPaketti'), mode).toBe(true);
    }
    // visassa ensimmäiset kysymykset vuorottelevat
    const visa = createGame({ seed: 9, plan: [{ mode: 'tasovisa', count: 6 }], pack, players: pelaajat(), omaPaketti: true }).questions[0].items as { teema?: string }[];
    expect(visa.filter((x) => x.teema === 'omaPaketti').length).toBeGreaterThanOrEqual(2);
  });

  it('suurennuslasissa on aina myös oikeita valokuvia', () => {
    for (const seed of [1, 2, 3, 4, 5]) {
      const items = peli([{ mode: 'suurennus', count: 4 }], seed).questions[0].items as { kuva?: string }[];
      expect(items.filter((x) => x.kuva).length, `siemen ${seed}`).toBe(2);
    }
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
    const g = asti(peli([{ mode: 'puhelin', count: 1 }]), 'l-puhelin-piirra');
    for (const s of Object.values(g.phase!.secrets!)) expect(JSON.stringify(g.phase!.view)).not.toContain(s.lause);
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
    expect(laita(g, (u) => (u.startsWith('lapset') ? oikea(g, u) : (oikea(g, u) + 1) % 4)).teamScores).toEqual({ lapset: 150 + YKSIN_PARAS, miehet: 0, naiset: 0 });
  });

  it('harakka: temput vaihtelevat, ja vastaus selviää vertaamalla pöytiä', () => {
    const nahty = new Set<string>();
    for (let seed = 1; seed < 15; seed++) {
      const q = (asti(peli([{ mode: 'harakka', count: 4 }], seed), 'l-harakka-ask').modeState as any).q as any[];
      expect(q[0].laji).toBe('vie');
      for (const t of q) {
        nahty.add(t.laji);
        const nimet = (xs: any[]) => xs.filter(Boolean).map((x) => x.n) as string[];
        const [ennen, jalkeen] = [nimet(t.items), nimet(t.after)];
        const katosi = ennen.filter((n) => !jalkeen.includes(n));
        const oikea = t.options[t.missing].n;
        expect(new Set(t.options.map((o: any) => o.n)).size).toBe(4);
        if (t.laji === 'vie') {
          expect(katosi).toEqual([oikea]);
          expect(t.options.filter((o: any) => ennen.includes(o.n))).toHaveLength(1);
        }
        if (t.laji === 'kaksi') {
          expect(katosi).toHaveLength(2);
          for (const n of katosi) expect(oikea.toLowerCase()).toContain(n.toLowerCase());
        }
        if (t.laji === 'vaihto') {
          expect(jalkeen.filter((n) => !ennen.includes(n))).toEqual([oikea]);
          // muut pysyvät paikoillaan, ja harhat ovat yhä pöydällä
          expect(t.after.filter((x: any, i: number) => x.n !== t.items[i].n)).toHaveLength(1);
          for (const o of t.options) expect(jalkeen).toContain(o.n);
        }
        if (t.laji === 'siirto') {
          expect(katosi).toEqual([]);
          expect(t.after.flatMap((x: any, i: number) => (x && x.n !== t.items[i]?.n ? [x.n] : []))).toEqual([oikea]);
          expect(t.after.filter((x: any) => !x)).toHaveLength(1);
        }
      }
    }
    expect([...nahty].sort()).toEqual(['kaksi', 'siirto', 'vaihto', 'vie']);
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

  it('lähimmäs: pisteitä saa sitä enemmän, mitä lähempänä arvaus on, ja lisäksi oikeasta veikkauksesta', () => {
    let g = asti(peli([{ mode: 'lahin', count: 1 }]), 'l-lahin-guess');
    const a = (g.modeState as any).q[0].answer;
    const q = (g.modeState as any).q[0];
    g = laita(g, (u) => (u.startsWith('lapset') ? a : a + (u.startsWith('miehet') ? 1 : 1e8)));
    expect(g.phase!.view.kind).toBe('l-lahin-bet');
    // ennen veikkausta pisteet eivät saa paljastaa mitään
    expect(g.teamScores).toEqual({ lapset: 0, miehet: 0, naiset: 0 });
    expect(JSON.stringify(g.phase)).not.toContain('pisteet');
    g = laita(g, (u) => (u.startsWith('lapset') || u === 'miehet0' ? 'lapset1' : 'naiset0'));
    expect(g.teamScores).toEqual({ lapset: 150 + YKSIN_PARAS, miehet: lahinPisteet(a + 1, q) + 25, naiset: 0 });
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
    expect(advance(g).teamScores).toEqual({ lapset: 100 + YKSIN_PARAS, miehet: 40, naiset: 0 });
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

  it('arvottu ilta: vain pelejä, joihin pelaajat riittävät, jokaisesta luokasta', () => {
    for (const kategoria of KATEGORIAT) {
      for (const pelaajia of [2, 3, 4, 8]) {
        for (let seed = 1; seed < 12; seed++) {
          const p = arvoPelit(5, seed, { kategoria, pelaajia });
          expect(p.length).toBeGreaterThan(0);
          expect(new Set(p.map((x) => x.mode)).size).toBe(p.length);
          for (const x of p) {
            expect(MODES[x.mode].minPlayers, x.mode).toBeLessThanOrEqual(pelaajia);
            expect(KATEGORIAN_PELIT[kategoria]).toContain(x.mode);
          }
        }
      }
    }
  });

  it('arvottu ilta: pyydetty määrä eri pelejä, Kummitusmökki viimeisenä', () => {
    for (const n of [1, 3, 5, 8, 11]) {
      const p = arvoPelit(n, n * 7);
      expect(p).toHaveLength(n);
      expect(new Set(p.map((x) => x.mode)).size).toBe(n);
      if (n >= 4) expect(p.at(-1)!.mode).toBe('kummitus');
    }
  });

  it('vastausten kirjoitusasu on kaikilla sama', () => {
    expect(muotoile('  KARHU   kampaajalla!! ')).toBe('Karhu kampaajalla');
    expect(muotoile('äiti Ja ÖLJY.')).toBe('Äiti ja öljy');
    for (const [mode, kirjoitus] of [['sutkaus', 'l-sutkaus-write']] as const) {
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

  it('pisteet läheisyydestä: täysosuma 100, ja jokainen askel kauemmas vähentää', () => {
    for (const f of [mittariPisteet, (e: number) => lahinPisteet(200 + e, { answer: 200, max: 500 })]) {
      expect(f(0)).toBe(100);
      for (let e = 1; e <= 30; e++) expect(f(e), String(e)).toBeLessThanOrEqual(f(e - 1));
    }
    for (let e = 1; e <= 30; e++) expect(mittariPisteet(e)).toBeLessThan(mittariPisteet(e - 1));
    // yhtä suuri suhteellinen virhe on yhtä arvokas isoissa ja pienissä luvuissa
    expect(lahinPisteet(110, { answer: 100, max: 200 })).toBe(lahinPisteet(1100, { answer: 1000, max: 2000 }));
    expect(lahinPisteet(1e9, { answer: 5, max: 10 })).toBe(0);
  });

  it('luokat: jokainen peli on jossakin luokassa, ja luokka sopii pelin tapaan', () => {
    expect([...LEIRIPELIT].sort()).toEqual(Object.keys(MODES).sort());
    for (const k of KATEGORIAT) expect(new Set(KATEGORIAN_PELIT[k]).size).toBe(KATEGORIAN_PELIT[k].length);
    for (const m of KATEGORIAN_PELIT.yhteistyo) expect(MODES[m].yhteistulos, m).toBeTruthy();
    for (const m of KATEGORIAN_PELIT.tiimi) expect(ohjelmanTapa([{ mode: m, count: 1 }], 'tiimi'), m).toBe('tiimi');
    for (const k of ['yksin', 'yhteistyo'] as const) for (const m of KATEGORIAN_PELIT[k]) expect(ohjelmanTapa([{ mode: m, count: 1 }], 'yksin'), m).toBe('yksin');
    expect(ohjelmanTapa([{ mode: 'kummitus', count: 1 }], 'yksin')).toBe('tiimi');
    expect(ohjelmanTapa([{ mode: 'pommi', count: 1 }], 'tiimi')).toBe('yksin');
  });

  it('yksin: tiimipelit toimivat jokainen itsekseen, ja tulokset ovat henkilökohtaisia', () => {
    for (const mode of KATEGORIAN_PELIT.yksin) {
      for (const l of [[pelaajiaVahintaan(mode, 'yksin')], [4, 4, 3]]) {
        const players = pelaajat(l);
        const { g, nahty } = loppuun(createGame({ seed: 5, plan: [{ mode, count: 3 }], pack, players, yksin: true }));
        expect(g.skipped, mode).toEqual([]);
        expect(g.phase!.view, mode).not.toHaveProperty('teams');
        expect((g.phase!.view.henkilot as unknown[]).length, mode).toBe(Object.keys(players).length);
        expect(Object.values(g.omat!).some((n) => n > 0), mode).toBe(true);
        if (tapaValittavissa(mode)) for (const x of nahty) if (x.phase!.view.tulos) expect((x.phase!.view.tulos as { team: string }[]).every((r) => r.team in players)).toBe(true);
      }
    }
  });

  it('yksin: kesken pelin tullut saa oman paikkansa eikä kenenkään tiimiä', () => {
    let g = asti(createGame({ seed: 5, plan: [{ mode: 'eniten', count: 2 }], pack, players: pelaajat([3]), yksin: true }), 'l-eniten-vote');
    const vanhat = Object.fromEntries(Object.values(g.players).map((p) => [p.uid, { name: p.name, avatar: 'fox', connected: true, team: 'keltainen' }]));
    g = syncPlayers(g, { ...vanhat, uusi: { name: 'Uusi', avatar: 'cat', connected: true, team: 'pinkki' } });
    expect(Object.values(g.players).every((p) => p.team === p.uid)).toBe(true);
    expect(g.teams.map((t) => t.id).sort()).toEqual(Object.keys(g.players).sort());
    expect(loppuun(g).g.phase!.view.henkilot).toHaveLength(4);
  });

  it('kokoelmat: jokaisessa on eri pelejä, tapa sopii peleihin, ja kokoelman tunnistaa ohjelmasta', () => {
    for (const x of PLAN_TEMPLATES) {
      expect(new Set(x.plan.map((p) => p.mode)).size, x.id).toBe(x.plan.length);
      expect(ohjelmanTapa(x.plan, x.tapa), x.id).toBe(x.tapa);
      expect(kokoelmaOf(x.plan.map((p) => ({ ...p, count: 1 })))?.id).toBe(x.id);
    }
    expect(kokoelmaOf([{ mode: 'pommi', count: 1 }])).toBeUndefined();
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
    expect([0, 5, 10, 20, 40, 60].map(mittariPisteet)).toEqual([100, 82, 65, 35, 0, 0]);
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

  it('saunamittarin tavarakierros: mitä lähempänä keskiarvoa, sitä enemmän, ja kaikki samaa mieltä = kaikille täydet', () => {
    const g = asti(peli([{ mode: 'mittari', count: 1 }]), 'l-keskitie-place');
    expect(expectedResponders(g)).toHaveLength(6);
    const ero = (r: GameState) => Object.fromEntries(LEIRI.map((t) => [t, r.teamScores[t] - g.teamScores[t]]));
    // tavarakierros on viimeinen tehtävä, joten se on tuplana; edellisen kierroksen putki voi jatkua
    expect(ero(laita(g, () => 40))).toEqual({ lapset: 200, miehet: 200, naiset: 200 });
    (g.modeState as any).putki = {};
    const r = laita(g, (u) => (u.startsWith('lapset') ? 50 : u.startsWith('miehet') ? 30 : 70));
    expect(r.phase!.view.keski).toBe(50);
    expect(ero(r)).toEqual({ lapset: 2 * (100 + YKSIN_PARAS), miehet: 2 * mittariPisteet(20), naiset: 2 * mittariPisteet(20) });
  });

  it('vanhasta kokoelmasta yhdistetyt pelit vaihtuvat uusiin ja poistetut jäävät pois', () => {
    const vanha = [{ mode: 'sutaistu', count: 3 }, { mode: 'toherrys', count: 3 }, { mode: 'nayttele', count: 2 }, { mode: 'sanaton', count: 2 }, { mode: 'paita', count: 1 }, { mode: 'vaarataulu', count: 1 }, { mode: 'classic', count: 6 }, { mode: 'lause', count: 1 }, { mode: 'yliali', count: 5 }, { mode: 'keskitie', count: 4 }, { mode: 'totta', count: 2 }] as unknown as PlanItem[];
    expect(korjaaOhjelma(vanha)).toEqual([{ mode: 'lahin', count: 5 }, { mode: 'mittari', count: 4 }]);
    for (const x of PLAN_TEMPLATES) for (const p of x.plan) expect(PITUUDET[p.mode], p.mode).toContain(DEFAULT_COUNTS[p.mode]);
  });

  it('isot leirit: jokainen laite pääsee vuoroon ja tekemään', () => {
    const iso = [4, 4, 4];
    // saunamittari: neljä vihjettä leiriä kohti = jokainen laite kerran
    const { nahty } = loppuun(peli([{ mode: 'mittari', count: 12 }], 1, iso));
    const antajat = nahty.filter((x) => x.phase?.name === 'clue').map((x) => Object.keys(x.phase!.secrets!)[0]);
    expect(new Set(antajat).size).toBe(12);
    // sutkaus: kaikki kirjoittavat, ja vaihtoehtoja on enemmän kuin aakkosia A–G
    const s = asti(peli([{ mode: 'sutkaus', count: 1 }], 1, iso), 'l-sutkaus-write');
    expect(expectedResponders(s)).toHaveLength(12);
    const ids = (laita(s, (u) => `vastaus ${u}`).phase!.view.options as { id: string }[]).map((o) => o.id);
    expect(new Set(ids).size).toBe(12);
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
    expect(laita(g, (u) => (u === syyton ? toinen : syyton)).teamScores[t]).toBe(150 + YKSIN_PARAS);
    expect(laita(g, (u) => (u === h ? syyton : h)).phase!.view.kiinni).toBe(true);
  });

  it('piirroksen muoto', () => {
    const g = asti(peli([{ mode: 'puhelin', count: 1 }]), 'l-puhelin-piirra');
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
    expect(new Set(leiriPerus.esineet.map((x) => x.n)).size).toBe(leiriPerus.esineet.length);
    const kuvat = [
      ...leiriPerus.esineet.map((x) => x.e), ...leiriPerus.suurennus.flatMap((x) => [x.e, ...x.harhat.map((h) => h.e)]), ...leiriPerus.visa.flatMap((x) => [...(x.kids.pics ?? []), ...(x.adults.pics ?? [])]),
      ...[...leiriPerus.piirra, ...leiriPerus.kartta, ...leiriPerus.huijari].map((x) => x.pic),
    ].flatMap((x) => x.split(' '));
    expect([...new Set(kuvat)].filter((x) => !x.startsWith('#') && !(x in ikonit))).toEqual([]);
    for (const x of leiriPerus.piirra) expect(x.title.length, x.title).toBeLessThanOrEqual(48);
    for (const x of leiriPerus.eniten) expect(x.prompt, x.prompt).toMatch(/\?$/);
    for (const x of leiriPerus.lahin) expect(x.max).toBeGreaterThan(x.answer);
    for (const k of Object.values(leiriPerus)) if (typeof k[0] === 'object' && 'id' in k[0]) expect(new Set((k as { id: string }[]).map((x) => x.id)).size).toBe(k.length);
  });
});

describe('lisäpisteet', () => {
  const ctx = { players: pelaajat([1, 1, 1]), teams: ['lapset', 'miehet', 'naiset'].map((id) => ({ id })), round: 0 } as never;
  const s = () => ({ i: 0, q: [1, 2, 3, 4], putki: undefined as Record<string, number> | undefined });
  const p = (tila: ReturnType<typeof s>, d: Record<string, number>, mode = 'tasovisa') => Object.fromEntries(tehtavanTulos(ctx, mode, tila, d).map((r) => [r.team, r.points]));

  it('ainoa paras saa lisää, putki kasvaa, ja viimeinen tehtävä on tuplana', () => {
    const t = s();
    expect(p(t, { lapset: 100, miehet: 50, naiset: 0 })).toEqual({ lapset: 150, miehet: 50, naiset: 0 });
    t.i = 1;
    expect(p(t, { lapset: 100, miehet: 100, naiset: 0 })).toEqual({ lapset: 120, miehet: 100, naiset: 0 });
    t.i = 2;
    // kaikki yhtä hyviä: ei lisiä, mutta putki säilyy
    expect(p(t, { lapset: 100, miehet: 100, naiset: 100 })).toEqual({ lapset: 100, miehet: 100, naiset: 100 });
    t.i = 3;
    expect(p(t, { lapset: 100, miehet: 100, naiset: 0 })).toEqual({ lapset: 280, miehet: 240, naiset: 0 });
  });

  it('kukaan ei onnistu: putket katkeavat eikä kukaan saa mitään', () => {
    const t = s();
    p(t, { lapset: 100, miehet: 0, naiset: 0 });
    expect(p(t, {})).toEqual({ lapset: 0, miehet: 0, naiset: 0 });
    expect(t.putki).toEqual({ lapset: 0, miehet: 0, naiset: 0 });
  });

  it('tupla vain usean tehtävän pelissä, ei huijarissa', () => {
    expect([onTupla('mittari', 3, 4), onTupla('mittari', 2, 4), onTupla('mittari', 0, 1), onTupla('huijari', 3, 4), onTupla(undefined, 3, 4)]).toEqual([true, false, false, false, false]);
  });
});

describe('vain aikuisille', () => {
  const PELIT = ['eniten', 'mittari', 'sutkaus', 'huijari', 'potypuhe', 'puhelin', 'saanto'] as const;
  const aikuiset = () => Object.fromEntries(Object.entries(pelaajat()).map(([u, x]) => [u, { ...x, lapsi: false }]));
  const uusi = (players: Record<string, Player>, valinta = true) => createGame({ seed: 5, plan: PELIT.map((mode) => ({ mode, count: 4 })), pack, players, aikuiset: valinta });
  const rajuja = (x: unknown) => (JSON.stringify(x).match(/"teema":"aikuiset"/g) ?? []).length;

  it('mukana vain, kun kaikki ovat aikuisia ja valinta on päällä', () => {
    const g = uusi(aikuiset());
    for (const [i, m] of PELIT.entries()) expect(rajuja(g.questions[i].items), m).toBeGreaterThan(0);
    expect(rajuja(uusi(aikuiset(), false))).toBe(0);
    expect(rajuja(uusi({ ...aikuiset(), lapset0: { ...pelaajat().lapset0, lapsi: true } }))).toBe(0);
    // aulassa ei ole tehty valintaa: lasten tiimi lasketaan lapsiksi
    expect(rajuja(uusi(pelaajat()))).toBe(0);
  });

  it('lapsen liittyessä kesken pelin rajut tehtävät vaihtuvat muihin', () => {
    for (const mode of PELIT) {
      const players = aikuiset();
      let g = createGame({ seed: 7, plan: [{ mode, count: 4 }, { mode: 'eniten', count: 4 }], pack, players, aikuiset: true });
      while (!(g.modeState as { q?: unknown[] } | null)) g = advance(g);
      g = advance(g);
      const montako = (g.modeState as { q?: unknown[] }).q?.length;
      const i = (g.modeState as { i?: number }).i ?? -1;
      g = syncPlayers(g, { ...players, uusi: { name: 'Uusi', avatar: 'fox', connected: true, lapsi: true } });
      expect(g.aikuiset, mode).toBeUndefined();
      const tila = g.modeState as { q?: unknown[]; pool?: unknown[] };
      if (tila.q) {
        expect(tila.q.length, mode).toBe(montako);
        expect(rajuja(tila.q.slice(i + 1)), mode).toBe(0);
      }
      if (tila.pool) expect(rajuja(tila.pool), mode).toBe(0);
      expect(rajuja(g.questions[1]), mode).toBe(0);
      expect((g.questions[1].items as unknown[]).length).toBe(4);
    }
  });
});

describe('lapsi pelaa -valinta', () => {
  it('helpotukset seuraavat laitetta, eivät leiriä', () => {
    const players = pelaajat([2, 2, 2]);
    players.miehet0.lapsi = true;
    players.lapset0.lapsi = false;
    const g = asti(createGame({ seed: 3, plan: [{ mode: 'tasovisa', count: 1 }], pack, players }), 'l-visa-question');
    const { kids, adults } = (g.modeState as { q: { kids: { correct: number }; adults: { correct: number } }[] }).q[0];
    const v = laita(g, (u) => (u === 'miehet0' ? kids.correct : u.startsWith('lapset') && u !== 'lapset0' ? kids.correct : adults.correct));
    expect((v.phase!.view.tulos as { points: number }[]).every((x) => x.points > 0)).toBe(true);
    expect(onLapsi(players.miehet0, g.teams)).toBe(true);
    expect(onLapsi(players.miehet1, g.teams)).toBe(false);
    expect(onLapsi(players.lapset1, g.teams)).toBe(true);
    expect(onLapsi(players.lapset0, g.teams)).toBe(false);
  });
});
