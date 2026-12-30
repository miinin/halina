import { describe, expect, it } from 'vitest';
import ikonit from '../../../apps/web/src/leiri/ikonit.json';
import { createRng, validateInput, type GameState, type VeriItem, type VeriMuu } from './index.ts';
import { botinTehtava, julkinenTehtava, kelpaaTehtavaan, kokoaTehtavat, osumaKerroin, puuttuvatNumerot, RONTGEN, RONTGENESINEET, rontgenValintoja, TEHTAVAMUODOT, tehtavanOikein, tehtavanSalaisuus, valintoja, type Tehtavamuoto, type Veritehtava } from './modes/leiri/tehtavat.ts';
import type { VerivisaState } from './modes/leiri/verivisa.ts';
import { asti, loppuun, pack, peli } from './testiapu.ts';

const plan = (count = 7) => [{ mode: 'verivisa' as const, count }];
const muut = pack.leiri!.veriMuut as VeriMuu[];
const VAKI = ['a', 'b', 'c', 'd'];
const tehtava = <M extends Tehtavamuoto>(muoto: M, seed = 1, n = 5): Extract<Veritehtava, { muoto: M }> => {
  for (let i = seed; ; i++) {
    const x = kokoaTehtavat(createRng({ rngState: i }), pack.leiri!.veri.slice(0, 4) as VeriItem[], muut, 7, n).find((y) => y.muoto === muoto);
    if (x) return x as Extract<Veritehtava, { muoto: M }>;
  }
};
const oikein = (t: Veritehtava, saatu: Record<string, unknown>, sormet: Record<string, number[]> = {}, elavat = Object.keys(saatu)) => {
  const f = tehtavanOikein(t, saatu, elavat, sormet);
  return Object.keys(saatu).filter(f);
};

describe('Kuoppajaisvisan tehtävät', () => {
  it('kolme seitsemästä on neljän vaihtoehdon kysymyksiä eikä mikään muu muoto toistu', () => {
    expect(valintoja(7)).toBe(3);
    const nahdyt = new Set<string>();
    for (let seed = 1; seed <= 60; seed++) {
      const q = (asti(peli(plan(), seed, [2, 2]), 'l-veri-kysymys').modeState as VerivisaState).q;
      expect(q.map((x) => (x.muoto === 'valinta' ? 'x' : '-')).join('')).toBe('x--x-x-');
      const erikoiset = q.filter((x) => x.muoto !== 'valinta').map((x) => x.muoto);
      expect(new Set(erikoiset).size).toBe(4);
      for (const m of erikoiset) nahdyt.add(m);
    }
    expect([...nahdyt].sort()).toEqual([...TEHTAVAMUODOT].sort());
  });

  it('kahden pelissä ei äänestetä', () => {
    for (let seed = 1; seed <= 40; seed++) expect(kokoaTehtavat(createRng({ rngState: seed }), pack.leiri!.veri.slice(0, 3) as VeriItem[], muut, 7, 2).map((x) => x.muoto)).not.toContain('tuomio');
  });

  it('näytetyt tehtävät kirjataan, jotta seuraava peli ei toista niitä', () => {
    const { g, nahty } = loppuun(peli(plan(), 3, [2, 2]));
    const pelatut = nahty.flatMap((x) => (x.phase?.view.kind === 'l-veri-kysymys' ? [(x.modeState as VerivisaState).q[(x.modeState as VerivisaState).i]] : [])).filter((x) => x.muoto !== 'valinta' && x.id).map((x) => x.id);
    expect(pelatut.length).toBeGreaterThanOrEqual(3);
    expect(g.stats.kortit).toEqual(expect.arrayContaining(pelatut));
  });

  it('botti vastaa aina kelvollisesti, myös sormet menettäneenä', () => {
    for (const m of TEHTAVAMUODOT) for (let seed = 1; seed <= 40; seed++) {
      const t = tehtava(m, seed);
      for (const sormet of [[], [1], [0, 3]]) expect(kelpaaTehtavaan(t, botinTehtava(t, sormet, VAKI, createRng({ rngState: seed })), sormet, VAKI).ok, `${m} ${seed} ${sormet}`).toBe(true);
    }
  });

  it('järjestys: yksi vierekkäinen vaihto sallitaan, mutta ei sormensa menettäneelle', () => {
    const t = tehtava('jarjestys');
    const [a, b, c, d] = t.items.map((_, i) => t.naytto.indexOf(i));
    expect(oikein(t, { a: [a, b, c, d], b: [b, a, c, d], c: [b, a, d, c], d: [c, b, a, d] })).toEqual(['a', 'b']);
    expect(oikein(t, { a: [a, b, c, d], b: [b, a, c, d] }, { a: [2], b: [2] })).toEqual(['a']);
    expect(kelpaaTehtavaan(t, [0, 1, 1, 2], [], VAKI).ok).toBe(false);
  });

  it('järjestystehtävä ei ole ruudulla valmiiksi oikein', () => {
    for (let seed = 1; seed <= 80; seed++) {
      const t = tehtava('jarjestys', seed);
      expect(oikein(t, { a: [0, 1, 2, 3] })).toEqual([]);
    }
  });

  it('leikkaus: osuma lasketaan lähimmästä kohdasta ja menetetty sormi pienentää osuma-alaa', () => {
    const t: Veritehtava = { id: 'x', topic: '', prompt: '', muoto: 'leikkaus', vastaus: 'Solisluu', kohdat: [[115, 152, 24], [185, 152, 24]] };
    expect(oikein(t, { a: [115, 175], b: [185, 130], c: [150, 152] })).toEqual(['a', 'b']);
    expect(oikein(t, { a: [115, 175], b: [185, 140] }, { a: [0], b: [0] })).toEqual(['b']);
    expect(osumaKerroin([0, 1])).toBeLessThan(osumaKerroin([0]));
    expect(kelpaaTehtavaan(t, [301, 5], [], VAKI).ok).toBe(false);
  });

  it('arvio: huonompi puolisko häviää, lähellä oleva on aina turvassa', () => {
    const t: Veritehtava = { id: 'x', topic: '', prompt: '', muoto: 'arvio', vastaus: 1000, yksikko: '' };
    expect(oikein(t, { a: 900, b: 700, c: 400, d: 5000 })).toEqual(['a', 'b']);
    expect(oikein(t, { a: 1000, b: 1050, c: 1090, d: 920 })).toEqual(['a', 'b', 'c', 'd']);
    // aave saa rahaa, jos hän arvaa yhtä hyvin kuin eloon jäävät
    expect(oikein(t, { a: 900, b: 400, x: 880, y: 910 }, {}, ['a', 'b'])).toEqual(['a', 'y']);
    // yksin: neljänneksen virhe riittää
    expect(oikein(t, { a: 1250 })).toEqual(['a']);
    expect(oikein(t, { a: 1251 })).toEqual([]);
    // kukaan ei vastannut
    expect(tehtavanOikein(t, {}, ['a', 'b'], {})('a')).toBe(false);
  });

  it('arvio: menetetty sormi vie kaksi numeroa', () => {
    const t = tehtava('arvio');
    expect(puuttuvatNumerot([0, 3])).toEqual([1, 2, 7, 8]);
    expect(kelpaaTehtavaan(t, 345, [0], VAKI).ok).toBe(true);
    expect(kelpaaTehtavaan(t, 1345, [0], VAKI).ok).toBe(false);
    expect(kelpaaTehtavaan(t, 90, [0, 3], VAKI).ok).toBe(true);
  });

  it('kuka: kirjoitusvirhe ja toinen nimi kelpaavat ja menetetty sormi pimentää vihjeen', () => {
    const t: Veritehtava = { id: 'x', topic: '', prompt: '', muoto: 'kuka', vastaus: 'Viiltäjä-Jack', hyvaksy: ['Jack the Ripper'], vihjeet: ['1', '2', '3', '4'] };
    expect(oikein(t, { a: 'viiltäjä jack', b: 'Jack the riper', c: 'Dracula' })).toEqual(['a', 'b']);
    expect(tehtavanSalaisuus(t, [1])).toEqual({ vihjeet: ['1', '', '3', '4'] });
    expect(julkinenTehtava(t)).not.toHaveProperty('vihjeet');
  });

  it('röntgen: neljästä yksi saa mennä väärin ja kolmesta ei yksikään', () => {
    const t = tehtava('rontgen');
    const vaarat = t.vaihtoehdot.map((_, i) => i).filter((i) => !t.oikeat.includes(i));
    expect(t.vaihtoehdot).toHaveLength(RONTGEN.vaihtoehtoja);
    expect(new Set(t.oikeat).size).toBe(4);
    expect(oikein(t, { a: t.oikeat, b: [...t.oikeat.slice(1), vaarat[0]], c: [...t.oikeat.slice(2), vaarat[0], vaarat[1]] })).toEqual(['a', 'b']);
    expect(oikein(t, { a: t.oikeat.slice(1), b: [...t.oikeat.slice(2), vaarat[0]] }, { a: [0], b: [1] })).toEqual(['a']);
    expect(rontgenValintoja([0, 1])).toBe(3);
    for (const x of RONTGENESINEET) expect(ikonit, x.e).toHaveProperty(x.e);
  });

  it('tuomio: vähemmistö häviää ja tasatilanteessa kärjessä olevat säästyvät', () => {
    const t = tehtava('tuomio');
    expect(oikein(t, { a: 'b', b: 'b', c: 'a', d: 'b' })).toEqual(['a', 'b', 'd']);
    expect(oikein(t, { a: 'b', b: 'b', c: 'a', d: 'a' })).toEqual(['a', 'b', 'c', 'd']);
    expect(kelpaaTehtavaan(t, 'z', [], VAKI).ok).toBe(false);
  });

  it('pelissä: väärin osoittanut joutuu kellariin ja vihjeet näkyvät vain omassa puhelimessa', () => {
    const haku = (muoto: Tehtavamuoto): GameState => {
      for (let seed = 1; ; seed++) for (const g of loppuun(peli(plan(), seed, [2, 2])).nahty) if (g.phase?.view.kind === 'l-veri-kysymys' && (g.phase.view as any).muoto === muoto) return g;
    };
    const k = haku('kuka');
    expect(Object.keys(k.phase!.secrets ?? {})).toHaveLength(4);
    expect(JSON.stringify(k.phase!.view)).not.toContain((k.phase!.secrets!.lapset0 as { vihjeet: string[] }).vihjeet.find((x) => x)!);
    expect((k.phase!.view as any).say).toBeTruthy();
    const l = haku('leikkaus');
    expect(validateInput(l, 'lapset0', [10, 10]).ok).toBe(true);
    expect(validateInput(l, 'lapset0', 2).ok).toBe(false);
  });
});
