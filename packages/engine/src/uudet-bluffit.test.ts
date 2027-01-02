import { describe, expect, it } from 'vitest';
import { advance, createGame, expectedResponders, juoksumatkat, KAAPPIKUVAT, katsottavia, korottaa, KYLA, naapurit, pokkaNoppia, pokkaOletus, pokkaPisteet, removePlayer, takaaAjoja, tarkista, TUNTEJA, validateInput, VILAHTAA, type GameState, type LeiriModeId } from './index.ts';
import { asti, laita, loppuun, pack, pelaajat } from './testiapu.ts';

const uusi = (mode: LeiriModeId, l: number[], seed = 3, count = 1) => createGame({ seed, plan: [{ mode, count }], pack, players: pelaajat(l), yksin: true });
const tila = (g: GameState) => g.modeState as any;
const nakyma = (g: GameState) => g.phase!.view as any;
const muokkaa = (g: GameState, f: (s: any) => void) => { const x = structuredClone(g); f(tila(x)); return x; };
/** Yksilöpelin omat pisteet. */
const pisteet = (g: GameState, u: string) => g.omat?.[u] ?? 0;
const anna = (g: GameState, x: Record<string, unknown>) => advance(g, Object.fromEntries(Object.entries(x).map(([u, value]) => [u, { value, ms: 0 }])));

describe('Pokkanoppa', () => {
  const alku = (l = [1, 1]) => asti(uusi('pokka', l), 'l-pokka-vaite');
  /** Kaksin: vuorossa olevalla ja toisella tunnetut nopat. */
  const tunnetut = (a: number[], b: number[]) => {
    const g = alku();
    const s = tila(g);
    const [x, y] = [s.vuoro, s.jono.find((u: string) => u !== s.vuoro)];
    return { g: muokkaa(g, (t) => { t.nopat = { [x]: a, [y]: b }; }), x, y };
  };
  it('noppia on sitä vähemmän, mitä enemmän pelaajia', () => {
    expect([2, 3, 4, 5, 6, 7, 10].map(pokkaNoppia)).toEqual([5, 4, 4, 3, 3, 2, 2]);
    expect([0, 1, 2, 3].map((i) => pokkaPisteet(i, 4))).toEqual([0, 30, 70, 100]);
  });
  it('korotus: enemmän noppia tai isompi silmäluku', () => {
    expect(korottaa({ n: 1, s: 1 }, null)).toBe(true);
    expect([{ n: 4, s: 1 }, { n: 3, s: 5 }, { n: 3, s: 4 }, { n: 3, s: 3 }, { n: 2, s: 6 }].map((x) => korottaa(x, { n: 3, s: 4 }))).toEqual([true, true, false, false, false]);
  });
  it('muiden nopat ovat salaisia ja ensimmäistä väitettä ei ole, mitä epäillä', () => {
    const g = alku([2, 1]);
    expect(nakyma(g).nopat).toBeUndefined();
    for (const u of tila(g).jono) expect(g.phase!.secrets![u]).toEqual({ nopat: tila(g).nopat[u] });
    expect(validateInput(g, nakyma(g).vuoro, 'epaile').ok).toBe(false);
    expect(validateInput(g, nakyma(g).vuoro, { n: 99, s: 2 }).ok).toBe(false);
    expect(validateInput(g, nakyma(g).vuoro, { n: 2, s: 7 }).ok).toBe(false);
    // ykköset ovat jokereita: niistä ei voi väittää
    expect([1, 2, 6].map((s) => validateInput(g, nakyma(g).vuoro, { n: 2, s }).ok)).toEqual([false, true, true]);
    expect(expectedResponders(g)).toEqual([nakyma(g).vuoro]);
  });
  it('väärä väite: väittäjä menettää nopan ja aloittaa', () => {
    const { g, x, y } = tunnetut([3, 3, 3, 3, 3], [2, 2, 2, 2, 2]);
    let h = anna(g, { [x]: { n: 2, s: 6 } });
    expect(nakyma(h)).toMatchObject({ kind: 'l-pokka-vaite', vuoro: y, vaite: { uid: x, n: 2, s: 6 } });
    h = anna(h, { [y]: 'epaile' });
    expect(nakyma(h)).toMatchObject({ kind: 'l-pokka-tulos', maara: 0, piti: false, havisi: x, putosi: false, maarat: { [x]: 4, [y]: 5 } });
    h = advance(h, {});
    expect(nakyma(h)).toMatchObject({ vuoro: x, vaite: null, yhteensa: 9 });
  });
  it('oikea väite: epäilijä menettää nopan. Tasan oikea määrä riittää.', () => {
    const { g, x, y } = tunnetut([4, 4, 3, 3, 3], [4, 2, 2, 2, 2]);
    const h = anna(anna(g, { [x]: { n: 3, s: 4 } }), { [y]: 'epaile' });
    expect(nakyma(h)).toMatchObject({ maara: 3, piti: true, havisi: y });
  });
  it('ykköset ovat jokereita: ne lasketaan mukaan mihin tahansa silmälukuun', () => {
    const { g, x, y } = tunnetut([1, 1, 4, 4, 5], [1, 2, 2, 4, 6]);
    for (const [s, maara] of [[2, 5], [3, 3], [4, 6], [5, 4], [6, 4]]) {
      expect(nakyma(anna(anna(g, { [x]: { n: maara, s } }), { [y]: 'epaile' }))).toMatchObject({ maara, piti: true, havisi: y });
      expect(nakyma(anna(anna(g, { [x]: { n: maara + 1, s } }), { [y]: 'epaile' }))).toMatchObject({ maara, piti: false, havisi: x });
    }
    expect([[1, 1], [1, 3, 5], [], undefined].map(pokkaOletus)).toEqual([6, 5, 6, 6]);
  });
  it('viimeinen noppa vie pelistä ja pudonnut näkee kaikkien nopat', () => {
    let g = alku([3]);
    const s = tila(g);
    const [a, b, c] = [s.vuoro, ...s.jono.filter((u: string) => u !== s.vuoro)];
    g = muokkaa(g, (t) => { t.jono = [a, b, c]; t.maarat[a] = 1; t.nopat = { [a]: [1], [b]: [2, 2], [c]: [3, 3] }; });
    g = anna(anna(g, { [a]: { n: 2, s: 6 } }), { [b]: 'epaile' });
    expect(nakyma(g)).toMatchObject({ havisi: a, putosi: true, jatkaa: 2 });
    g = advance(g, {});
    expect(nakyma(g).vuoro).toBe(b);
    expect(g.phase!.secrets![a]).toEqual({ kaikki: tila(g).nopat });
    expect(Object.keys(g.phase!.secrets![b] as object)).toEqual(['nopat']);
  });
  it('ohitettu tai poistettu pelaaja ei jumita peliä', () => {
    let g = alku([3]);
    for (let i = 0; i < 400 && g.stage !== 'podium'; i++) g = advance(g, {});
    expect(g.stage).toBe('podium');
    const h = alku([3]);
    expect(nakyma(advance(removePlayer(h, nakyma(h).vuoro), {})).kind).toBe('l-pokka-vaite');
  });
  it('voittaja saa täydet pisteet', () => {
    for (const l of [[1, 1], [2, 2], [4, 4]]) {
      const { g } = loppuun(uusi('pokka', l));
      expect(Math.max(...Object.keys(g.players).map((u) => pisteet(g, u)))).toBe(100);
      expect(Object.keys(g.players).filter((u) => pisteet(g, u) === 100)).toHaveLength(1);
    }
  });
});

describe('Kassakaappi', () => {
  it('lamput: oikea paikka, väärä paikka ja ei koodissa', () => {
    expect(tarkista([0, 1, 2, 3], [0, 2, 5, 6])).toEqual({ k: [0, 1, 2, 3], merkit: ['o', 'x', 'v', 'x'], oikein: 1, vaarin: 1 });
    expect(tarkista([3, 2, 1, 0], [0, 1, 2, 3])).toMatchObject({ oikein: 0, vaarin: 4 });
    expect(new Set(KAAPPIKUVAT.map((x) => x.pic)).size).toBe(8);
  });
  it('kaksin: kumpikin murtaa toisen keksimän koodin', () => {
    let g = asti(uusi('kaappi', [1, 1]), 'l-kaappi-koodi');
    const [a, b] = expectedResponders(g);
    expect(validateInput(g, a, [0, 0, 1, 2]).ok).toBe(false);
    expect(validateInput(g, a, [0, 1, 2]).ok).toBe(false);
    expect(validateInput(g, a, [0, 1, 2, 8]).ok).toBe(false);
    g = anna(g, { [a]: [0, 1, 2, 3], [b]: [4, 5, 6, 7] });
    expect(JSON.stringify([nakyma(g), g.phase!.secrets])).not.toMatch(/0,1,2,3|4,5,6,7/);
    g = anna(g, { [a]: [4, 5, 6, 7], [b]: [3, 1, 2, 5] });
    expect(nakyma(g)).toMatchObject({ kind: 'l-kaappi-auki', avasi: [a], koodit: { [a]: [4, 5, 6, 7], [b]: [0, 1, 2, 3] } });
    expect([pisteet(g, a), pisteet(g, b)]).toEqual([100, 20]);
  });
  it('molemmat ehtivät samalla kierroksella: molemmat saavat pisteet', () => {
    let g = asti(uusi('kaappi', [1, 1]), 'l-kaappi-koodi');
    const [a, b] = expectedResponders(g);
    g = anna(anna(g, { [a]: [0, 1, 2, 3], [b]: [4, 5, 6, 7] }), { [a]: [4, 5, 6, 7], [b]: [0, 1, 2, 3] });
    expect(nakyma(g).avasi).toEqual([a, b]);
  });
  it('isolla porukalla sama koodi kaikille, ja televisio näyttää vain lamput', () => {
    let g = asti(uusi('kaappi', [1, 2, 1]), 'l-kaappi-arvaus');
    const koodit = Object.values(tila(g).koodit) as number[][];
    expect(new Set(koodit.map(String)).size).toBe(1);
    g = laita(muokkaa(g, (s) => { for (const u of s.uids) s.koodit[u] = [0, 1, 2, 3]; }), () => [0, 2, 1, 5]);
    for (const r of Object.values(nakyma(g).rivit) as object[][]) expect(r).toEqual([{ oikein: 1, vaarin: 2 }]);
  });
  it('vain lapsi näkee, mitkä kuvat olivat oikein', () => {
    let g = asti(uusi('kaappi', [1, 1, 1]), 'l-kaappi-arvaus');
    const [lapsi, aikuinen] = expectedResponders(g);
    g.players[lapsi].lapsi = true;
    g.players[aikuinen].lapsi = false;
    g = laita(muokkaa(g, (s) => { for (const u of s.uids) s.koodit[u] = [0, 1, 2, 3]; }), () => [0, 2, 1, 5]);
    expect((g.phase!.secrets![lapsi] as any).kokeilut[0].merkit).toEqual(['o', 'v', 'v', 'x']);
    expect((g.phase!.secrets![aikuinen] as any).kokeilut[0]).toEqual({ k: [0, 2, 1, 5], oikein: 1, vaarin: 2 });
  });
  it('kahdeksan yrityksen jälkeen kaappi pysyy kiinni ja koodi näytetään', () => {
    let g = muokkaa(asti(uusi('kaappi', [1, 1, 1]), 'l-kaappi-arvaus'), (s) => { for (const u of s.uids) s.koodit[u] = [0, 1, 2, 3]; });
    for (let i = 0; i < 8; i++) { expect(nakyma(g).kierros).toBe(i); g = laita(g, () => [4, 5, 6, 7]); }
    expect(nakyma(g)).toMatchObject({ kind: 'l-kaappi-auki', avasi: [], kierros: 8 });
  });
});

describe('Karkuri', () => {
  const alku = (l = [1, 1], seed = 3) => asti(uusi('karkuri', l, seed), 'l-karkuri-piilo');
  const osat = (g: GameState) => { const k = nakyma(g).karkuri as string; return { k, e: Object.keys(g.players).filter((u) => u !== k) }; };
  /** Paikat, joissa karkuri ei varmasti ole. */
  const ohi = (n: number, ...ei: number[]) => KYLA.map((_, i) => i).filter((i) => !ei.includes(i)).slice(0, n);
  it('kartta: polut kulkevat molempiin suuntiin ja joka paikasta pääsee ainakin kahteen', () => {
    KYLA.forEach((_, i) => {
      expect(naapurit(i).length, KYLA[i].n).toBeGreaterThanOrEqual(2);
      for (const x of naapurit(i)) expect(naapurit(x)).toContain(i);
      for (const x of juoksumatkat(i)) expect([...naapurit(i), i]).not.toContain(x);
      expect(juoksumatkat(i).length).toBeGreaterThan(0);
    });
  });
  it('jokainen on karkurina yhtä monta kertaa', () => {
    expect([2, 3, 4, 6, 9].map(takaaAjoja)).toEqual([4, 3, 4, 6, 6]);
    expect([1, 2, 3, 6].map(katsottavia)).toEqual([2, 1, 1, 1]);
    for (const l of [[1, 1], [1, 1, 1], [2, 2]]) {
      const vuorot = loppuun(uusi('karkuri', l)).nahty.filter((x) => x.phase?.view.kind === 'l-karkuri-piilo').map((x) => nakyma(x).karkuri);
      const n = Object.fromEntries([...new Set(vuorot)].map((u) => [u, vuorot.filter((x) => x === u).length]));
      expect(Object.keys(n)).toHaveLength(l.reduce((a, b) => a + b));
      expect(new Set(Object.values(n)).size).toBe(1);
    }
  });
  it('koirankopissa asuu joka takaa-ajossa eri koira, ilman nimiä kylttiä ei ole', () => {
    const koirat = (nimet: string[], seed = 3) => {
      const g = createGame({ seed, plan: [{ mode: 'karkuri', count: 1 }], pack: { ...pack, leiri: { ...pack.leiri!, koirat: nimet.map((nimi) => ({ id: nimi, nimi })) } }, players: pelaajat([1, 1]), yksin: true });
      return loppuun(g).nahty.filter((x) => x.phase?.view.kind === 'l-karkuri-piilo').map((x) => nakyma(x).koira);
    };
    const nimet = ['Eka', 'Toka', 'Kolmas', 'Neljäs', 'Viides', 'Kuudes', 'Seitsemäs'];
    const k = koirat(nimet);
    expect(new Set(k).size).toBe(k.length);
    expect(new Set([1, 2, 3, 4, 5, 6, 7, 8].map((s) => koirat(nimet, s)[0])).size).toBeGreaterThan(1);
    expect(koirat([]).every((x) => x === undefined)).toBe(true);
  });
  it('vain karkuri tietää paikkansa, ja hän liikkuu polkuja pitkin', () => {
    let g = alku();
    const { k, e } = osat(g);
    g = anna(g, { [k]: 6 });
    expect(Object.keys(g.phase!.secrets!)).toEqual([k]);
    expect(nakyma(g)).toMatchObject({ jaljet: [], vilahti: null, tunti: 0 });
    expect(nakyma(g).reitti).toBeUndefined();
    expect(validateInput(g, k, 6).ok).toBe(false);
    expect(validateInput(g, k, 17).ok).toBe(false);
    expect(validateInput(g, k, 7).ok).toBe(true);
    expect(validateInput(g, k, 3).ok).toBe(true);
    expect(validateInput(muokkaa(g, (s) => { s.juoksuja = 0; }), k, 3).ok).toBe(false);
    expect(validateInput(g, e[0], [1]).ok).toBe(false);
    expect(validateInput(g, e[0], [1, 1]).ok).toBe(false);
    expect(validateInput(g, e[0], [1, 2]).ok).toBe(true);
  });
  it('jälki kertoo, milloin karkuri oli paikassa', () => {
    let g = alku();
    const { k, e } = osat(g);
    g = anna(anna(g, { [k]: 6 }), { [k]: 10, [e[0]]: [6, 0] });
    expect(nakyma(g)).toMatchObject({ kind: 'l-karkuri-etsinta', tunti: 1, jaljet: [{ p: 6, t: 0 }] });
    g = anna(g, { [k]: 11, [e[0]]: [0, 1] });
    expect(nakyma(g)).toMatchObject({ tunti: 2, jaljet: [{ p: 6, t: 0 }] });
    expect(JSON.stringify(nakyma(g))).not.toContain('reitti');
  });
  it('löytö päättää takaa-ajon ja palkitsee etsijät', () => {
    let g = alku([1, 1, 1]);
    const { k, e } = osat(g);
    g = anna(anna(g, { [k]: 6 }), { [k]: 10, [e[0]]: [0], [e[1]]: [1] });
    g = anna(g, { [k]: 11, [e[0]]: [0], [e[1]]: [11] });
    expect(nakyma(g)).toMatchObject({ kind: 'l-karkuri-tulos', loytaja: e[1], reitti: [6, 10, 11] });
    expect([k, ...e].map((u) => pisteet(g, u))).toEqual([10, 70, 90]);
  });
  it('kahdeksan vapaata tuntia on täysi pistemäärä; karkuri vilahtaa kerran', () => {
    let g = alku();
    const { k, e } = osat(g);
    g = anna(g, { [k]: 6 });
    for (let t = 1; t <= TUNTEJA; t++) {
      const seuraava = t % 2 ? 7 : 6;
      g = anna(g, { [k]: seuraava, [e[0]]: ohi(2, 6, 7) });
      if (t < TUNTEJA) expect(nakyma(g).vilahti).toBe(t === VILAHTAA ? seuraava : null);
    }
    expect(nakyma(g)).toMatchObject({ kind: 'l-karkuri-tulos', loytaja: null });
    expect([pisteet(g, k), pisteet(g, e[0])]).toEqual([100, 0]);
  });
  it('karkurin poistuminen päättää takaa-ajon ja seuraava alkaa', () => {
    let g = alku([1, 1, 1]);
    const { k } = osat(g);
    g = advance(removePlayer(anna(g, { [k]: 6 }), k), {});
    expect(nakyma(g).kind).toBe('l-karkuri-piilo');
    expect(nakyma(g).karkuri).not.toBe(k);
  });
});
