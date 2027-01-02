import { describe, expect, it } from 'vitest';
import {
  advance, createGame, expectedResponders, kymppiVaihtoehdot, LONKERO_SELVISI, lonkeroPakka, lonkeroSallitut, LONKERO_KORTIT, ohjelmanTapa, removePlayer, SAHKE_KIERROKSIA, validateInput, vihjeVirhe, type GameState, type KymppiValinta, type LeiriModeId,
} from './index.ts';
import { asti, botit, laita, loppuun, pack, pelaajat } from './testiapu.ts';

const uusi = (mode: LeiriModeId, l: number[], seed = 3, count = 6, yksin = true) => createGame({ seed, plan: [{ mode, count }], pack, players: pelaajat(l), yksin });
const tila = (g: GameState) => g.modeState as any;
const nakyma = (g: GameState) => g.phase!.view as any;
const anna = (g: GameState, x: Record<string, unknown>) => advance(g, Object.fromEntries(Object.entries(x).map(([u, value]) => [u, { value, ms: 0 }])));
const kelpaa = (g: GameState, uid: string, x: unknown) => validateInput(g, uid, x).ok;

describe('Täysi kymppi', () => {
  const oikea = (g: GameState, k: number) => tila(g).q.kohdat[k].v as number;
  const vaara = (g: GameState, k: number) => (oikea(g, k) + 1) % kymppiVaihtoehdot(tila(g).q).length;
  const vapaa = (g: GameState) => nakyma(g).kohdat.findIndex((x: any) => x.v === undefined);
  const aikuiset = [0, 2, 1];

  it('näkymä ei paljasta avaamattomia kohtia eikä niiden järjestys kerro mitään', () => {
    const g = asti(uusi('kymppi', aikuiset), 'l-kymppi-vuoro');
    expect(nakyma(g).kohdat).toHaveLength(10);
    expect(nakyma(g).kohdat.every((x: any) => x.v === undefined)).toBe(true);
    const ensimmaiset = new Set(Array.from({ length: 30 }, (_, i) => oikea(asti(uusi('kymppi', aikuiset, i + 1), 'l-kymppi-vuoro'), 0)));
    expect(ensimmaiset.size).toBeGreaterThan(1);
  });
  it('väärä vastaus vie kierroksen kohdat, lopettanut pitää omansa', () => {
    let g = asti(uusi('kymppi', aikuiset), 'l-kymppi-vuoro');
    const [a, b, c] = [0, 1, 2].map(() => { const u = nakyma(g).vuoro; const k = vapaa(g); g = anna(g, { [u]: { k, v: oikea(g, k) } }); return u as string; });
    expect(new Set([a, b, c]).size).toBe(3);
    expect(nakyma(g).saalis).toEqual({ [a]: 1, [b]: 1, [c]: 1 });
    const k = vapaa(g);
    g = anna(g, { [a]: { k, v: vaara(g, k) } });
    expect(nakyma(g)).toMatchObject({ vuoro: b, viime: { uid: a, oikein: false, menetti: 1 } });
    expect(nakyma(g).kohdat[k].v).toBe(oikea(g, k));
    expect(kelpaa(g, b, { k, v: 0 })).toBe(false);
    g = anna(g, { [b]: 'seis' });
    expect(nakyma(g).vuoro).toBe(c);
    const k2 = vapaa(g);
    g = anna(g, { [c]: { k: k2, v: oikea(g, k2) } });
    expect(nakyma(g).vuoro).toBe(c);
    g = anna(g, { [c]: 'seis' });
    expect(nakyma(g).kind).toBe('l-kymppi-tulos');
    expect(nakyma(g).kohdat.every((x: any) => x.v !== undefined)).toBe(true);
    expect(g.omat).toEqual({ [b]: 10, [c]: 20 });
    // seuraavan aloittaa seuraava pelaaja
    expect(nakyma(asti(anna(g, {}), 'l-kymppi-vuoro')).vuoro).toBe(b);
  });
  it('lapsen ensimmäinen virhe ei vie mitään, toinen vie', () => {
    const lapset = Object.fromEntries(Object.entries(pelaajat([2])).map(([u, p]) => [u, { ...p, lapsi: true }]));
    let g = asti(createGame({ seed: 3, plan: [{ mode: 'kymppi', count: 6 }], pack, players: lapset, yksin: true }), 'l-kymppi-vuoro');
    expect(tila(g).q.taso).toBe('t1');
    const [a, b] = [nakyma(g).vuoro, nakyma(g).jono.find((u: string) => u !== nakyma(g).vuoro)];
    const pelaa = (u: string, hyvin: boolean) => { const k = vapaa(g); g = anna(g, { [u]: { k, v: hyvin ? oikea(g, k) : vaara(g, k) } }); };
    pelaa(a, true); pelaa(b, true); pelaa(a, false);
    expect(nakyma(g)).toMatchObject({ viime: { armo: true }, saalis: { [a]: 1 }, tilat: { [a]: 'mukana' } });
    pelaa(b, true);
    // järjestyskysymyksessä vaara() voi osua jo avattuun sijaan
    if (tila(g).q.tyyppi !== 'jarjestys') { pelaa(a, false); expect(nakyma(g)).toMatchObject({ saalis: { [a]: 0 }, tilat: { [a]: 'putosi' } }); }
  });
  it('aiheiden osuudet ja vaikeustasot ohjaavat kysymyksiä ja peli kantaa vain tarvitsemansa', () => {
    const painot = (x: Partial<KymppiValinta['painot']>): KymppiValinta['painot'] => ({ yleis: 0, jalkapallo: 0, musiikki: 0, elokuvat: 0, sarjat: 0, cthulhu: 0, lautapelit: 0, ...x });
    const peli = (kymppiValinta?: KymppiValinta, count = 6, seed = 5) => createGame({ seed, plan: [{ mode: 'kymppi', count }], pack, players: pelaajat(aikuiset), yksin: true, kymppiValinta });
    const kysytyt = (g: GameState) => [...new Map(loppuun(g).nahty.filter((x) => x.phase?.view.kind === 'l-kymppi-vuoro').map((x) => [nakyma(x).prompt, nakyma(x)])).values()] as { aihe: string; taso: string }[];
    const vainCthulhu = kysytyt(peli({ painot: painot({ cthulhu: 1 }), tasot: ['t4'] }));
    expect(vainCthulhu).toHaveLength(6);
    expect(vainCthulhu.every((x) => x.aihe === 'cthulhu' && x.taso === 't4')).toBe(true);
    // 3:1 tarkoittaa noin kolmea neljästä, ja kumpaakin tulee jokaisessa pelissä
    for (let seed = 1; seed <= 20; seed++) {
      const x = kysytyt(peli({ painot: painot({ yleis: 9, musiikki: 3 }), tasot: ['t1', 't2', 't3'] }, 8, seed));
      expect(x).toHaveLength(8);
      const musiikkia = x.filter((y) => y.aihe === 'musiikki').length;
      expect(musiikkia).toBeGreaterThanOrEqual(1);
      expect(musiikkia).toBeLessThanOrEqual(3);
      expect(x.every((y) => ['yleis', 'musiikki'].includes(y.aihe) && ['t2', 't3'].includes(y.taso))).toBe(true);
    }
    // tyhjä valinta ei kaada peliä
    expect(kysytyt(peli({ painot: painot({}), tasot: [] }))).toHaveLength(6);
    expect(kysytyt(peli())).toHaveLength(6);
    expect(JSON.stringify(peli()).length).toBeLessThan(40_000);
  });
  it('järjestyksessä käytettyä sijaa ei voi antaa uudelleen', () => {
    for (let seed = 1; seed < 40; seed++) {
      let g = asti(uusi('kymppi', aikuiset, seed), 'l-kymppi-vuoro');
      if (nakyma(g).tyyppi !== 'jarjestys') continue;
      const v = oikea(g, 0);
      g = anna(g, { [nakyma(g).vuoro]: { k: 0, v } });
      expect(kelpaa(g, nakyma(g).vuoro, { k: 1, v })).toBe(false);
      expect(kelpaa(g, nakyma(g).vuoro, { k: 1, v: (v + 1) % 10 })).toBe(true);
      return;
    }
    throw new Error('ei järjestyskysymystä');
  });
  it('botit pelaavat loppuun eikä sama kysymys toistu, vaikka joku lähtee', () => {
    for (const l of [[1, 1], [2, 2, 2], [0, 5, 5]]) {
      const { g } = loppuun(uusi('kymppi', l, 5, 8));
      expect(g.stage).toBe('podium');
      expect(new Set(g.stats.kortit).size).toBe(8);
    }
    let g = asti(uusi('kymppi', aikuiset), 'l-kymppi-vuoro');
    g = removePlayer(g, nakyma(g).vuoro);
    expect(loppuun(g).g.stage).toBe('podium');
  });
});

describe('Salasähke', () => {
  const alku = (l = [1, 2, 2], seed = 2) => asti(uusi('sahke', l, seed, 1, false), 'l-sahke-vihje');
  it('pelataan aina tiimeinä', () => expect(ohjelmanTapa([{ mode: 'sahke', count: 1 }], 'yksin')).toBe('tiimi'));
  it('kukin näkee vain oman puolensa sanat ja vain lähettäjä koodin', () => {
    const g = alku();
    const { antajat, puolet } = nakyma(g);
    expect([...expectedResponders(g)].sort()).toEqual([antajat.a, antajat.b].sort());
    for (const [u, x] of Object.entries(g.phase!.secrets as Record<string, any>)) {
      expect(puolet[x.puoli].teams).toContain(g.players[u].team);
      expect(x.sanat).toHaveLength(4);
      expect(!!x.koodi).toBe(u === antajat[x.puoli]);
    }
    expect(JSON.stringify(nakyma(g))).not.toContain(tila(g).sanat.a[0].text);
  });
  it('vihje ei saa olla oma sana eikä toistua', () => {
    expect(vihjeVirhe('Koirat', ['Koira'], [])).toBe('sana');
    expect(vihjeVirhe('Talvella', ['Koira'], ['Talvellä'])).toBe('vanha');
    expect(vihjeVirhe('Lemmikki', ['Koira'], [])).toBe(null);
    const g = alku();
    const a = nakyma(g).antajat.a;
    expect(kelpaa(g, a, ['Xyz', 'Qwerty', tila(g).sanat.a[0].text])).toBe(false);
    expect(kelpaa(g, a, ['Xyz', 'Qwerty', 'Xyz'])).toBe(false);
    expect(kelpaa(g, a, ['Xyz', 'Qwerty', ''])).toBe(false);
    expect(kelpaa(g, a, ['Xyz', 'Qwerty', 'Plaah'])).toBe(true);
  });
  const kierros = (g: GameState, f: (u: string, p: 'a' | 'b', s: any) => { oma: number[]; muut: number[] }) => {
    g = advance(g, botit(g));
    const s = tila(g);
    const puoli = (u: string): 'a' | 'b' => (s.puolet.a.includes(g.players[u].team) ? 'a' : 'b');
    return laita(g, (u) => f(u, puoli(u), s));
  };
  const muu = (k: number[]) => [k[1], k[0], k[2]];
  it('ensimmäisellä kierroksella ei siepata; kaksi sieppausta voittaa', () => {
    let g = alku();
    const sieppaa = (u: string, p: 'a' | 'b', s: any) => ({ oma: s.koodit[p], muut: p === 'a' ? s.koodit.b : muu(s.koodit.a) });
    g = kierros(g, sieppaa);
    expect(nakyma(g)).toMatchObject({ kind: 'l-sahke-tulos', siepatut: { a: 0, b: 0 }, virheet: { a: 0, b: 0 } });
    for (const n of [1, 2]) { g = kierros(asti(g, 'l-sahke-vihje'), sieppaa); expect(nakyma(g).siepatut).toEqual({ a: n, b: 0 }); }
    const voittajat = tila(g).puolet.a;
    for (const [u, p] of Object.entries(g.omat!)) expect(p).toBe(voittajat.includes(g.players[u].team) ? 100 : 0);
    expect(nakyma(advance(g, {}))).toMatchObject({ kind: 'l-sahke-loppu', voittaja: 'a' });
  });
  it('kaksi omaa virhettä häviää ja tasapelissä pisteet puoliksi', () => {
    let g = alku();
    for (let i = 0; i < 2; i++) g = kierros(asti(g, 'l-sahke-vihje'), (_u, p, s) => ({ oma: p === 'a' ? muu(s.koodit.a) : s.koodit.b, muut: muu(s.koodit[p === 'a' ? 'b' : 'a']) }));
    expect(tila(g)).toMatchObject({ voittaja: 'b', loppu: true });
    g = alku();
    for (let i = 0; i < SAHKE_KIERROKSIA; i++) g = kierros(asti(g, 'l-sahke-vihje'), (_u, p, s) => ({ oma: s.koodit[p], muut: muu(s.koodit[p === 'a' ? 'b' : 'a']) }));
    expect(tila(g)).toMatchObject({ voittaja: null, loppu: true });
    expect(new Set(Object.values(g.omat!))).toEqual(new Set([50]));
  });
  it('lähettämättä jäänyt sähke ei ole virhe ja botit pelaavat loppuun', () => {
    let g = alku();
    g = advance(g, {});
    expect(nakyma(g).kind).toBe('l-sahke-vihje');
    for (let seed = 1; seed < 12; seed++) for (const l of [[1, 1, 2], [2, 2], [3, 4, 3]]) expect(loppuun(uusi('sahke', l, seed, 1, false)).g.stage).toBe('podium');
  });
});

describe('Lonkeroiden yö', () => {
  const alku = (l: number[], seed = 3) => asti(uusi('lonkero', l, seed, 2), 'l-lonkero-vuoro');
  /** Asettaa kädet: vuorossa olevalla kaksi korttia, muilla yksi. */
  const kadet = (g: GameState, oma: [number, number], muut: number[]) => {
    const s = tila(g);
    const jono = [s.vuoro, ...s.jono.filter((u: string) => u !== s.vuoro)] as string[];
    jono.forEach((u, i) => { s.kadet[u] = i ? [muut[i - 1]] : [...oma]; });
    return jono;
  };
  it('pakassa on kaikki kortit ja jokaisella yksi kortti enemmän vuorollaan', () => {
    expect(lonkeroPakka(4).reduce((a, b) => a + b)).toBe(16);
    for (const n of [2, 4, 6, 8, 10, 12]) expect(lonkeroPakka(n).reduce((a, b) => a + b)).toBeGreaterThan(n * 2 + 3);
    expect(LONKERO_KORTIT.map((x) => x.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    const g = alku([0, 2, 2]);
    const s = tila(g);
    expect(s.pakka.length + 1 + 5).toBe(16);
    expect(Object.values(s.kadet).map((x: any) => x.length).sort()).toEqual([1, 1, 1, 2]);
    // muiden kortteja ei kerrota kenellekään
    expect(nakyma(g).kadet).toBeUndefined();
    expect(Object.values(g.phase!.secrets as any).every((x: any) => !x.kaikki && x.tieto.length === 0)).toBe(true);
    expect(tila(alku([0, 2])).nakyvat).toHaveLength(3);
  });
  it('Kultisti osuu, Tutkija vertaa ja Cthulhu sekoittaa', () => {
    let g = alku([0, 2, 1]);
    let [a, b] = kadet(g, [1, 5], [4, 2]);
    expect(kelpaa(g, a, { k: 1, kohde: b, arvaus: 1 })).toBe(false);
    expect(kelpaa(g, a, { k: 1, kohde: a, arvaus: 4 })).toBe(false);
    g = anna(g, { [a]: { k: 1, kohde: b, arvaus: 4 } });
    expect(nakyma(g)).toMatchObject({ ulkona: [b], viime: { tulos: 'osui', putosi: b, kortti: 4 } });
    expect((g.phase!.secrets as any)[b].kaikki).toBeTruthy();
    g = alku([0, 2, 1]);
    [a, b] = kadet(g, [3, 5], [6, 2]);
    g = anna(g, { [a]: { k: 3, kohde: b } });
    expect(nakyma(g).viime).toMatchObject({ tulos: 'havisi', putosi: a, kortti: 5 });
    g = alku([0, 2, 1]);
    [a, b] = kadet(g, [5, 2], [8, 2]);
    g = anna(g, { [a]: { k: 5, kohde: b } });
    expect(nakyma(g).viime).toMatchObject({ tulos: 'nosti', putosi: b, kortti: 8 });
    g = alku([0, 2, 1]);
    [a] = kadet(g, [8, 2], [3, 3]);
    g = anna(g, { [a]: { k: 8 } });
    expect(nakyma(g).viime).toMatchObject({ tulos: 'sekosi', putosi: a });
  });
  it('Necronomicon on pakko pelata, kun toinen on 5 tai 6', () => {
    expect(lonkeroSallitut([7, 5])).toEqual([7]);
    expect(lonkeroSallitut([6, 7])).toEqual([7]);
    expect(lonkeroSallitut([7, 8])).toEqual([7, 8]);
    expect(lonkeroSallitut([1, 1])).toEqual([1]);
  });
  it('Meedio tietää kortin, kunnes se vaihtuu, ja Muukalainen vie tiedon mukanaan', () => {
    let g = alku([0, 2, 1]);
    const [a, b, c] = kadet(g, [2, 5], [3, 1]);
    g = anna(g, { [a]: { k: 2, kohde: b } });
    const tieto = (u: string) => (g.phase!.secrets as any)[u].tieto;
    expect(tieto(a)).toEqual([{ uid: b, k: 3 }]);
    expect(tieto(c)).toEqual([]);
    const s = tila(g);
    s.vuoro = b;
    s.kadet[b] = [3, 6];
    s.kadet[c] = [1];
    g = anna(g, { [b]: { k: 6, kohde: c } });
    expect(tieto(a)).toEqual([{ uid: c, k: 3 }]);
    expect(tieto(b)).toEqual([{ uid: c, k: 3 }]);
    expect(tieto(c)).toEqual([{ uid: b, k: 1 }]);
  });
  it('suojattua ei voi valita, ja jos kaikki ovat suojassa, kortti menee ilman kohdetta', () => {
    let g = alku([0, 2]);
    const [a, b] = kadet(g, [4, 5], [2]);
    g = anna(g, { [a]: { k: 4 } });
    expect(nakyma(g)).toMatchObject({ vuoro: b, suojassa: [a] });
    tila(g).kadet[b] = [1, 5];
    expect(kelpaa(g, b, { k: 1, kohde: a, arvaus: 5 })).toBe(true); // ylimääräinen kohde jää pois
    expect(kelpaa(g, b, { k: 5, kohde: a })).toBe(false);
    expect(kelpaa(g, b, { k: 5, kohde: b })).toBe(true);
    g = anna(g, { [b]: { k: 1 } });
    expect(nakyma(g)).toMatchObject({ vuoro: a, suojassa: [], viime: { tulos: 'eikohdetta' } });
  });
  it('korttien loputtua suurin voittaa ja muut selvinneet saavat vähän', () => {
    let g = alku([0, 2, 1]);
    const [a, b, c] = kadet(g, [4, 2], [6, 6]);
    tila(g).pakka = [];
    g = anna(g, { [a]: { k: 4 } });
    expect(nakyma(g)).toMatchObject({ kind: 'l-lonkero-tulos', syy: 'korkein' });
    expect([...nakyma(g).voittajat].sort()).toEqual([b, c].sort());
    expect(g.omat).toEqual({ [a]: LONKERO_SELVISI, [b]: 100, [c]: 100 });
  });
  it('botit pelaavat loppuun kaikilla pelaajamäärillä, myös kun joku lähtee', () => {
    for (let seed = 1; seed < 15; seed++) for (const l of [[1, 1], [1, 1, 1], [2, 2, 2], [0, 5, 5], [4, 4, 4]]) {
      const { g, nahty } = loppuun(uusi('lonkero', l, seed, 2));
      expect(g.stage).toBe('podium');
      for (const x of nahty) if (x.phase?.view.kind === 'l-lonkero-vuoro') {
        const s = tila(x);
        const kortteja = s.pakka.length + Object.values(s.kadet).flat().length + s.poydassa.length + s.nakyvat.length + (s.syrjassa ? 1 : 0);
        expect(kortteja).toBe(lonkeroPakka(s.jono.length).reduce((a: number, b: number) => a + b));
      }
    }
    for (let seed = 1; seed < 10; seed++) {
      let g = alku([1, 1, 1], seed);
      g = removePlayer(g, nakyma(g).vuoro);
      expect(loppuun(g).g.stage).toBe('podium');
    }
  });
});
