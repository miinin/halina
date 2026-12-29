import { describe, expect, it } from 'vitest';
import ikonit from '../../../apps/web/src/leiri/ikonit.json';
import { asti, botit, laita, loppuun, peli } from './testiapu.ts';
import { advance, createRng, expectedResponders, KAAPIT, LASTEN_AIHEET, LASTEN_KOKEET, LUKKO, maali, MUKEJA, POLKU, validateInput, VIESTIT, type GameState, type Koe } from './index.ts';
import { kokeenTulokset, kokeenTulos, SANAT, suolaa, uusiKoe, type Koetilanne } from './modes/leiri/kokeet.ts';
import { juoksuaiheet } from './modes/leiri/juoksu.ts';
import type { KummitusState } from './modes/leiri/kummitus.ts';

const tila = (g: GameState) => g.modeState as KummitusState;
const oikea = (g: GameState) => (u: string) => tila(g).q[tila(g).i][u.startsWith('lapset') ? 'kids' : 'adults'].correct;
const kummitus = (seed: number, count = 4) => peli([{ mode: 'kummitus', count }], seed);
const tilanne = (lapsia: boolean): Koetilanne => ({ tiimit: { a: ['a0', 'a1'], b: ['b0'] }, turvassa: ['c0', 'c1'], lapsi: (u) => lapsia && u[0] === 'a' });
/** Kokeita tietystä lajista eri siemenillä. */
function kokeita<L extends Koe['laji']>(laji: L, lapsia: boolean, n = 40): Extract<Koe, { laji: L }>[] {
  const ulos: Extract<Koe, { laji: L }>[] = [];
  for (let seed = 1; ulos.length < n; seed++) {
    const k = uusiKoe(createRng({ rngState: seed }), [], tilanne(lapsia));
    if (k.laji === laji) ulos.push(k as Extract<Koe, { laji: L }>);
  }
  return ulos;
}

describe('kummitusmökki', () => {
  it('oikein vastanneet valitsevat askeleet, samat valinnat jäävät paikalleen, väärästä koe', () => {
    for (let seed = 1; seed <= 12; seed++) {
      let g = asti(kummitus(seed), 'l-visa-question');
      g = laita(g, oikea(g));
      expect(g.phase!.view).toMatchObject({ pos: { lapset: 0, miehet: 0, naiset: 0 }, kokeessa: [], oikein: ['lapset', 'miehet', 'naiset'] });
      g = advance(g);
      expect(g.phase!.view.kind).toBe('l-askel');
      expect(expectedResponders(g).sort()).toEqual(['lapset0', 'lapset1', 'miehet0', 'miehet1', 'naiset0', 'naiset1']);
      // lapset ja miehet valitsevat saman: ne jäävät paikalleen
      g = laita(g, (u) => (u.startsWith('naiset') ? 0 : 2));
      expect(g.phase!.view).toMatchObject({ kind: 'l-askel-reveal', valinnat: { lapset: 3, miehet: 3, naiset: 1 }, liikkui: { lapset: 0, miehet: 0, naiset: 1 }, pos: { lapset: 0, miehet: 0, naiset: 1 } });
      g = advance(g);
      expect(g.phase!.view.kind).toBe('l-visa-question');
      const ok = oikea(g);
      g = laita(g, (u) => (u.startsWith('naiset') ? (ok(u) + 1) % 3 : ok(u)));
      expect(g.phase!.view).toMatchObject({ kokeessa: ['naiset'], oikein: ['lapset', 'miehet'] });
      g = advance(g);
      // tasatilanteen ratkaisee vuorossa oleva laite ja vuoro kiertää: nyt lapset1 ja miehet1
      expect(tila(g).valitsijat).toEqual({ lapset: 'lapset1', miehet: 'miehet1' });
      g = laita(g, (u) => ({ lapset0: 0, lapset1: 1, miehet0: 2, miehet1: 2 })[u]);
      expect(g.phase!.view).toMatchObject({ liikkui: { lapset: 2, miehet: 3 }, pos: { lapset: 2, miehet: 3, naiset: 1 } });
      g = advance(g);
      // kaakaokokeessa turvassa olevat suolaavat ensin
      if (g.phase!.view.kind === 'l-koe-ansa') {
        expect(expectedResponders(g).sort()).toEqual(['lapset0', 'lapset1', 'miehet0', 'miehet1']);
        g = laita(g, () => 3);
        expect((tila(g).koe as Extract<Koe, { laji: 'mukit' }>).suolatut).toContain(3);
      }
      expect(g.phase!.view.kind).toBe('l-koe');
      for (const salaisuus of ['correct', 'loppu', 'oikea', 'sana', 'suolatut', 'aaveet']) expect(g.phase!.view).not.toHaveProperty(salaisuus);
      // piilosilla myös turvassa olevat vastaavat: he etsivät
      const etsijat = g.phase!.view.laji === 'piilo' ? ['lapset0', 'lapset1', 'miehet0', 'miehet1'] : [];
      expect(expectedResponders(g).sort()).toEqual([...etsijat, 'naiset0', 'naiset1']);
      expect(laita(g, () => undefined).phase!.view).toMatchObject({ kind: 'l-koe-reveal', selvisi: { naiset: -1 }, pos: { naiset: 0 } });
    }
  });

  it('kahden laitteen tiimi joutuu kokeeseen, vaikka vain toinen vastaa väärin', () => {
    const g = asti(kummitus(3), 'l-visa-question');
    const ok = oikea(g);
    const r = laita(g, (u) => (u === 'miehet1' ? (ok(u) + 1) % 3 : ok(u)));
    expect(r.phase!.view).toMatchObject({ kokeessa: ['miehet'], oikein: ['lapset', 'naiset'] });
    // puhelin kertoo, tiesikö laite itse
    expect(r.phase!.view.tiesivat).toContain('miehet0');
    expect(r.phase!.view.tiesivat).not.toContain('miehet1');
  });

  it('arkut: loppupaikat vastaavat näytettyjä vaihtoja ja iso kummitus liikkuu lapsille harvoin', () => {
    for (const lapsia of [true, false]) for (const k of kokeita('arkku', lapsia)) {
      const arkut = [0, 1, 2, 3, 4].map((x) => k.alku.indexOf(x));
      let ison = 0;
      for (const [a, b] of k.vaihdot) {
        expect(a).not.toBe(b);
        if (arkut[a] === 0 || arkut[b] === 0) ison++;
        [arkut[a], arkut[b]] = [arkut[b], arkut[a]];
      }
      expect([arkut.indexOf(0), arkut.indexOf(1)]).toEqual(k.loppu);
      expect(ison).toBe(lapsia ? 3 : 5);
      expect(kokeenTulos(k, k.loppu[0], true)).toBe(0);
      expect(kokeenTulos(k, [...k.loppu].reverse(), false)).toBe(0);
      expect(kokeenTulos(k, [k.loppu[0], [0, 1, 2, 3, 4].find((x) => !k.loppu.includes(x))], false)).toBe(-1);
    }
  });

  it('reitti: aikuinen muistaa kuusi ikkunaa ja saa yhden virheen, lapsi kolme', () => {
    for (const k of kokeita('polku', true, 10)) {
      expect(new Set(k.jono).size).toBe(POLKU.adults[2]);
      expect(kokeenTulos(k, k.jono.slice(0, 3), true)).toBe(0);
      expect(kokeenTulos(k, [k.jono[1], k.jono[0], k.jono[2]], true)).toBe(-1);
      const muu = [0, 1, 2, 3, 4, 5, 6, 7, 8].find((x) => !k.jono.includes(x))!;
      expect(kokeenTulos(k, [...k.jono.slice(0, 5), muu], false)).toBe(0);
      expect(kokeenTulos(k, [k.jono[1], k.jono[0], ...k.jono.slice(2)], false)).toBe(-1);
      expect(kokeenTulos(k, k.jono.slice(0, 3), false)).toBe(-1);
    }
  });

  it('lepakot: mökissä on aina lepakoita ja vastaus on niiden summa', () => {
    for (const k of kokeita('lepakot', true)) {
      let n = 0;
      for (const x of k.tapahtumat) expect((n += x)).toBeGreaterThan(0);
      expect(k.oikea).toEqual({ kids: k.tapahtumat.filter((x) => x === 0).length, adults: n });
      expect(k.vaihtoehdot.kids).toContain(k.oikea.kids);
      expect(k.vaihtoehdot.adults).toContain(n);
      expect(kokeenTulos(k, n, false)).toBe(0);
      expect(kokeenTulos(k, k.oikea.kids, true)).toBe(0);
    }
  });

  it('mukit: suolaisia ja puhtaita on aina ainakin kaksi', () => {
    for (let seed = 1; seed <= 30; seed++) {
      const rng = createRng({ rngState: seed });
      for (const n of [0, 1, 3, 9]) {
        const valinnat = Array.from({ length: n }, (_, i) => [`u${i}`, n === 9 ? i % MUKEJA : rng.int(MUKEJA)] as [string, number]);
        const { suolatut } = suolaa(rng, valinnat);
        expect(suolatut.length).toBeGreaterThanOrEqual(2);
        expect(suolatut.length).toBeLessThanOrEqual(MUKEJA - 2);
        expect(new Set(suolatut).size).toBe(suolatut.length);
        if (n && n < 9) for (const [, m] of valinnat) expect(suolatut).toContain(m);
        expect(kokeenTulos({ laji: 'mukit', suolatut, suolaajat: {} }, suolatut[0], false)).toBe(-1);
      }
    }
  });

  it('kaapit: kaksi on pakko avata, rohkeudesta saa askelia ja kummituksesta menettää', () => {
    const k: Koe = { laji: 'kaapit', aaveet: [7, 8] };
    expect(kokeenTulos(k, [0], false)).toBe(-1);
    expect([[0, 1], [0, 1, 2], [0, 1, 2, 3]].map((x) => kokeenTulos(k, x, true))).toEqual([0, 1, KAAPIT.enintaan - KAAPIT.pakko]);
    expect(kokeenTulos(k, [0, 1, 7], false)).toBe(-1);
  });

  it('piilosilla: etsitystä paikasta jää kiinni ja kummitus etsii aina', () => {
    const t = tilanne(false);
    const tulos = (v: Record<string, number>) => {
      const k: Extract<Koe, { laji: 'piilo' }> = { laji: 'piilo', kummitus: [8, 7, 6], etsityt: [] };
      return [kokeenTulokset(k, (u) => v[u], t), k.etsityt];
    };
    expect(tulos({ a0: 1, a1: 1, b0: 2, c0: 1, c1: 3 })).toEqual([{ a: -1, b: 0 }, [1, 3, 8]]);
    expect(tulos({ a0: 1, a1: 2, b0: 7 })).toEqual([{ a: 0, b: -1 }, [8, 7, 6]]);
  });

  it('pipari ja veneet: tulos riippuu siitä, mitä muut tekevät', () => {
    const t = tilanne(false);
    const pipari = (v: Record<string, number>) => kokeenTulokset({ laji: 'purkki', ottajat: [] }, (u) => v[u], t);
    expect(pipari({ a0: 0, a1: 1, b0: 0 })).toEqual({ a: 0, b: 0 });
    expect(pipari({ a0: 1, a1: 1, b0: 0 })).toEqual({ a: 1, b: -1 });
    expect(pipari({ a0: 1, a1: 1, b0: 1 })).toEqual({ a: -1, b: -1 });
    const vene = (v: Record<string, number>) => kokeenTulokset({ laji: 'vene', uponneet: [] }, (u) => v[u], t);
    expect(vene({ a0: 1, a1: 1, b0: 1 })).toEqual({ a: 0, b: 0 });
    expect(vene({ a0: 1, a1: 1, b0: 0 })).toEqual({ a: -1, b: 0 });
  });

  it('muki, noppa ja silmäparit: rajat pitävät', () => {
    const muki: Koe = { laji: 'kaato', vauhti: 20, raja: { kids: 70, adults: 88 } };
    expect([87, 88, 100, 101].map((x) => kokeenTulos(muki, x, false))).toEqual([-1, 0, 0, -1]);
    expect(kokeenTulos(muki, 70, true)).toBe(0);
    const noppa: Koe = { laji: 'noppa', tavoite: 16, nopat: { u: [6, 6, 4, 5, 1] } };
    expect([2, 3, 4, 5].map((n) => kokeenTulos(noppa, n, false, 'u'))).toEqual([-1, 0, 1, -1]);
    for (const k of kokeita('silmat', true, 30)) {
      const n = k.kohdat.length;
      expect(new Set(k.vaihtoehdot).size).toBe(3);
      expect(kokeenTulos(k, n, true)).toBe(0);
      expect(kokeenTulos(k, n + 2, false)).toBe(0);
      expect(kokeenTulos(k, Math.round(n * 1.4), false)).toBe(-1);
    }
  });

  it('tarkat säännöt: poikkeus on mukana ja vain täsmälleen oikeat ruudut kelpaavat', () => {
    for (const k of kokeita('saannot', false, 60)) {
      const poikkeus = Number(/Numero (\d)/.exec(k.saannot.at(-1)!)![1]);
      expect(k.oikeat.map((i) => k.ruudut[i].luku)).toContain(poikkeus);
      expect(k.oikeat.length).toBeGreaterThan(1);
      expect(kokeenTulos(k, [...k.oikeat].reverse(), false)).toBe(0);
      expect(kokeenTulos(k, k.oikeat.slice(1), false)).toBe(-1);
      for (const r of k.ruudut) expect(ikonit).toHaveProperty(r.e);
    }
  });

  it('sanat ja viestit: kirjaimet täsmäävät, kirjoitusvirhe kelpaa mutta puuttuva sana ei', () => {
    for (const k of kokeita('sana', false, 60)) {
      expect([...k.kirjaimet].sort()).toEqual([...k.sana].sort());
      expect(k.kirjaimet).not.toBe(k.sana);
      expect(kokeenTulos(k, k.sana, false)).toBe(0);
      expect(kokeenTulos(k, '', false)).toBe(-1);
    }
    for (const [sana, vihje] of SANAT) expect(sana.length >= 7 && sana.length <= 12 && vihje.length < 60, sana).toBe(true);
    for (const viesti of VIESTIT) {
      // tietokannan säännöt hyväksyvät enintään 60 merkkiä
      expect(viesti.length, viesti).toBeLessThanOrEqual(58);
      const k: Koe = { laji: 'viesti', viesti, virheita: 3 };
      expect(kokeenTulos(k, viesti.toLowerCase().replace(/[.,]/g, ''), false)).toBe(0);
      expect(kokeenTulos(k, viesti.replace('i', 'o'), false)).toBe(0);
      expect(kokeenTulos(k, viesti.split(' ').slice(1).join(' '), false), viesti).toBe(-1);
    }
  });

  it('lapsille ei tule luettavia kokeita, eikä sama koe toistu ennen kuin kaikki on nähty', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const rng = createRng({ rngState: seed });
      const kaytetyt: string[] = [];
      const lajit = Array.from({ length: 22 }, () => uusiKoe(rng, kaytetyt, tilanne(true)).laji);
      for (const x of lajit) expect(LASTEN_KOKEET).toContain(x);
      expect(new Set(lajit.slice(0, LASTEN_KOKEET.length)).size).toBe(LASTEN_KOKEET.length);
      lajit.forEach((x, i) => i && expect(x).not.toBe(lajit[i - 1]));
    }
  });

  it('ovi on lukossa kysymysten ajan ja loppujuoksussa jokainen oikea on askel', () => {
    for (let seed = 1; seed <= 25; seed++) {
      const { nahty } = loppuun(kummitus(seed), botit);
      const nakymat = nahty.map((x) => x.phase?.view).filter((v) => v?.pos) as Record<string, any>[];
      const ovi = nakymat.findIndex((v) => v.kind === 'l-ovi');
      expect(ovi).toBeGreaterThan(0);
      for (const v of nakymat.slice(0, ovi + 1)) for (const p of Object.values(v.pos as Record<string, number>)) expect(p).toBeLessThanOrEqual(maali(4) - LUKKO);
      expect(nakymat.slice(ovi).some((v) => v.kind === 'l-juoksu-reveal')).toBe(true);
      expect(nakymat.at(-1)!.kind).toBe('l-pako-loppu');
    }
    let g = asti(kummitus(3), 'l-juoksu');
    const { pos, karki } = g.phase!.view as unknown as { pos: Record<string, number>; karki: string | null };
    const mask = (u: string) => {
      const s = tila(g);
      const n = u.startsWith(karki ?? '-') ? 2 : 3;
      return s.aiheet[s.juoksu][u.startsWith('lapset') ? 'kids' : 'adults'].oikein.slice(0, n).reduce((a, x, i) => a + (x ? 1 << i : 0), 0);
    };
    expect(g.phase!.view.kids).not.toHaveProperty('oikein');
    if (karki) expect(validateInput(g, `${karki}0`, 4).ok).toBe(false);
    g = laita(g, mask);
    for (const t of Object.keys(pos)) expect((g.phase!.view.pos as Record<string, number>)[t]).toBe(Math.min(maali(4), pos[t] + (t === karki ? 2 : 3)));
  });

  it('loppujuoksun aiheissa on kolme vaihtoehtoa, joista ainakin yksi sopii ja kuvat ovat olemassa', () => {
    for (let seed = 1; seed <= 60; seed++) for (const { kids, adults } of juoksuaiheet(createRng({ rngState: seed }), 6)) for (const a of [kids, adults]) {
      expect(new Set(a.items.map((x) => x.n)).size).toBe(3);
      expect(a.oikein).toHaveLength(3);
      expect(a.oikein).toContain(true);
    }
    for (const a of LASTEN_AIHEET) for (const x of a.items) expect(ikonit, x.e).toHaveProperty(x.e);
  });
});
