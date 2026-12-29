import { describe, expect, it } from 'vitest';
import { asti, laita, loppuun, pack, pelaajat, peli } from './testiapu.ts';
import { createGame, createRng, KAATO, naytetyt, POLKU, rematch, TASO_ENINTAAN, VARALLA, type GameState, type Koe, type Taidot, type VisaItem } from './index.ts';
import { kelpaaKokeeseen, kokeenOhje, kokeenTulos, KOKEIDEN_OHJEET, uusiKoe, type Koetilanne } from './modes/leiri/kokeet.ts';

const visa = pack.leiri!.visa;
const vaikeus = (id: string) => visa.find((x) => x.id === id)!.vaikeus!;
const lapsi = (u: string) => u.startsWith('lapset');
/** Pelaa visan niin, että lapset ja aikuiset vastaavat aina oikein tai aina väärin. Palauttaa kysytyt. */
function visailta(seed: number, lapsetTietavat: boolean, aikuisetTietavat: boolean, count = 10) {
  const kysytyt: string[] = [];
  const { g } = loppuun(peli([{ mode: 'tasovisa', count }], seed), (g) => {
    const s = g.modeState as { q: { id: string; kids: { correct: number }; adults: { correct: number } }[]; i: number };
    const q = s.q[s.i];
    kysytyt.push(q.id);
    return Object.fromEntries(Object.keys(g.players).map((u) => [u, { value: ((lapsi(u) ? lapsetTietavat : aikuisetTietavat) ? 0 : 1) + q[lapsi(u) ? 'kids' : 'adults'].correct - ((lapsi(u) ? lapsetTietavat : aikuisetTietavat) || !q[lapsi(u) ? 'kids' : 'adults'].correct ? 0 : 2), ms: 0 }]));
  });
  return { g, kysytyt };
}
const ka = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

describe('mukautuva vaikeus', () => {
  it('jokaisella visan rivillä on arvio kummankin ikäryhmän vaikeudesta', () => {
    for (const v of visa) for (const n of [v.vaikeus?.kids, v.vaikeus?.adults]) expect([1, 2, 3], v.topic).toContain(n);
  });

  it('visa: osaaville tulee vaikeampia ja väärin vastaaville helpompia, kummallekin ikäryhmälle erikseen', () => {
    const loput = (o: { kysytyt: string[] }[], ika: 'kids' | 'adults') => ka(o.flatMap((x) => x.kysytyt.slice(4).map((id) => vaikeus(id)[ika])));
    const siemenet = [1, 2, 3, 4, 5, 6, 7, 8];
    const lapsetHyvia = siemenet.map((s) => visailta(s, true, false));
    const aikuisetHyvia = siemenet.map((s) => visailta(s, false, true));
    expect(loput(lapsetHyvia, 'kids')).toBeGreaterThan(loput(aikuisetHyvia, 'kids') + 0.6);
    expect(loput(aikuisetHyvia, 'adults')).toBeGreaterThan(loput(lapsetHyvia, 'adults') + 0.3);
    expect(lapsetHyvia[0].g.stats.taidot).toMatchObject({ 'tieto-kids': { taso: TASO_ENINTAAN }, 'tieto-adults': { taso: -TASO_ENINTAAN } });
    // loistovuoro kiertää silti tasan
    for (const { kysytyt } of [...lapsetHyvia, ...aikuisetHyvia]) {
      expect(kysytyt.filter((id) => visa.find((x) => x.id === id)!.adults.star === 'vanhemmat')).toHaveLength(5);
      expect(new Set(kysytyt).size).toBe(10);
    }
  });

  it('visa: vain kysytyt kirjataan nähdyiksi, eivät varalla olleet', () => {
    const { g, kysytyt } = visailta(3, true, true, 5);
    expect(naytetyt(g).sort()).toEqual([...kysytyt].sort());
    expect((g.questions[0].items as VisaItem[]).length).toBe(5 + VARALLA);
  });

  it('taso siirtyy seuraavaan peliin, mutta vuorotellen oikein ja väärin ei muuta mitään', () => {
    const { g } = visailta(4, true, true, 4);
    const taidot = g.stats.taidot!;
    expect(taidot['tieto-adults']!.taso).toBe(2);
    expect(rematch(g, pack).stats.taidot).toEqual(taidot);
    expect(createGame({ seed: 1, plan: [{ mode: 'tasovisa', count: 1 }], pack, players: pelaajat() }).stats.taidot).toBeUndefined();
    let h: GameState = asti(peli([{ mode: 'tasovisa', count: 8 }], 5), 'l-visa-question');
    for (let k = 0; k < 8; k++) {
      const s = h.modeState as { q: Record<'kids' | 'adults', { correct: number }>[]; i: number };
      h = laita(h, (u) => { const c = s.q[s.i][lapsi(u) ? 'kids' : 'adults'].correct; return u.endsWith('0') ? c : c ? 0 : 1; });
      if (k < 7) h = asti(h, 'l-visa-question');
    }
    expect(Object.values(h.stats.taidot!).map((x) => x!.taso)).toEqual([0, 0]);
  });

  it('harakka: pöytä kasvaa, kun kaikki huomaavat tempun ja kutistuu, kun kukaan ei huomaa', () => {
    const tavaroita = (oikein: boolean) => {
      const koot: number[] = [];
      loppuun(peli([{ mode: 'harakka', count: 5 }], 2), (g) => {
        const s = g.modeState as { q: { items: unknown[]; missing: number }[]; i: number };
        koot.push(s.q[s.i].items.filter(Boolean).length);
        return Object.fromEntries(Object.keys(g.players).map((u) => [u, { value: oikein ? s.q[s.i].missing : (s.q[s.i].missing + 1) % 4, ms: 0 }]));
      });
      return koot;
    };
    expect(tavaroita(true)).toEqual([6, 8, 11, 13, 14]);
    expect(tavaroita(false)).toEqual([6, 8, 9, 11, 12]);
  });

  const lajit = <L extends Koe['laji']>(laji: L, taso: number, lapsia = true): Extract<Koe, { laji: L }>[] => {
    const t: Koetilanne = { tiimit: { a: ['k'], b: ['a'] }, turvassa: [], lapsi: (u) => lapsia && u === 'k', taso: { kids: taso, adults: taso } };
    const ulos: Koe[] = [];
    for (let seed = 1; ulos.length < 25; seed++) {
      const k = uusiKoe(createRng({ rngState: seed }), [], t);
      if (k.laji === laji) ulos.push(k);
    }
    return ulos as Extract<Koe, { laji: L }>[];
  };

  it('kokeet: jokaisella tasolla on ratkaisu ja vaikein on vaikeampi kuin helpoin', () => {
    for (let taso = -TASO_ENINTAAN; taso <= TASO_ENINTAAN; taso++) {
      for (const k of lajit('polku', taso)) {
        expect(k.pituus).toEqual({ kids: POLKU.kids[taso + 2], adults: POLKU.adults[taso + 2] });
        expect(k.jono).toHaveLength(k.pituus.adults);
        expect([kokeenTulos(k, k.jono.slice(0, k.pituus.kids), true), kokeenTulos(k, k.jono, false)]).toEqual([0, 0]);
        expect(KOKEIDEN_OHJEET.map((x) => x.kids)).toContain(kokeenOhje(k).kids);
        expect(KOKEIDEN_OHJEET.map((x) => x.adults)).toContain(kokeenOhje(k).adults);
      }
      for (const k of lajit('lepakot', taso)) {
        let n = 0;
        for (const x of k.tapahtumat) expect((n += x)).toBeGreaterThan(0);
        expect(k.tapahtumat.filter(Boolean)).toHaveLength(7 + taso);
        expect([kelpaaKokeeseen(k, k.oikea.kids, true), kelpaaKokeeseen(k, k.oikea.adults, false)]).toEqual([true, true]);
        expect(k.oikea.kids).toBeGreaterThan(0);
      }
      for (const k of lajit('silmat', taso)) {
        expect(k.vaihtoehdot).toContain(k.kohdat.length);
        expect(Math.min(...k.vaihtoehdot)).toBeGreaterThan(0);
        expect(kokeenTulos(k, k.kohdat.length, false)).toBe(0);
      }
      for (const k of lajit('kaato', taso)) expect(k.raja).toEqual({ kids: KAATO.kids[taso + 2], adults: KAATO.adults[taso + 2] });
      for (const k of lajit('arkku', taso)) expect(k.vaihdot.length).toBe(10 + taso);
      for (const k of lajit('saannot', taso, false)) expect(k.saannot).toHaveLength(taso < 0 ? 3 : 4);
      for (const k of lajit('sana', taso, false)) if (taso) expect(taso < 0 ? k.sana.length : -k.sana.length).toBeLessThan(taso < 0 ? 9 : -9);
    }
    const virhe = (taso: number) => lajit('viesti', taso, false)[0].virheita;
    expect(virhe(-2)).toBeGreaterThan(virhe(2));
  });

  it('kokeen tulos siirtää tasoa vain mitattavissa kokeissa', () => {
    for (let seed = 1; seed <= 30; seed++) {
      const { nahty } = loppuun(peli([{ mode: 'kummitus', count: 8 }], seed));
      let ennen: Taidot | undefined;
      for (const g of nahty) {
        const v = g.phase?.view;
        if (v?.kind === 'l-koe-reveal' && ['mukit', 'kaapit', 'piilo', 'noppa', 'purkki', 'vene'].includes((v.koe as Koe).laji)) {
          for (const k of ['muisti-kids', 'muisti-adults'] as const) expect(g.stats.taidot?.[k]).toEqual(ennen?.[k]);
        }
        ennen = g.stats.taidot;
      }
      for (const x of Object.values(ennen ?? {})) expect(Math.abs(x!.taso)).toBeLessThanOrEqual(TASO_ENINTAAN);
    }
  });
});
