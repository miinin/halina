import { describe, expect, it } from 'vitest';
import ikonit from '../../../apps/web/src/leiri/ikonit.json';
import {
  advance, aikuistenKarki, arvoPelit, createGame, createRng, expectedResponders, henkiloRanking, juokse, KATEGORIAN_PELIT, KATEGORIAT, KELLARIKOKEET, KIELTAYTYY, LEIRIPELIT, MODES, onK18, pakojarjestys, syncPlayers, validateInput, VERI,
  type GameState, type Kellarikoe, type Pako, type VeriItem,
} from './index.ts';
import { anomustenTulos, kellarinKello, kellarinKesto, kellarinOhje, kohtalot, kylttiTotta, uusiKellarikoe, type Kellaritilanne } from './modes/leiri/kellari.ts';
import { ASEET, EHTORUUDUT, EPAILLYT, HUONEET, KIRJEET, VERISANAT, ANOMUKSET, SAMAT_AIHEET, ISANNAN_TEHTAVAT, ISANTA, VERIAIHEET } from './modes/leiri/veritekstit.ts';
import type { VerivisaState } from './modes/leiri/verivisa.ts';
import { asti, botit, laita, loppuun, pack, pelaajat, peli } from './testiapu.ts';

const plan = (count = 7) => [{ mode: 'verivisa' as const, count }];
const tila = (g: GameState) => g.modeState as VerivisaState;
const nakyma = (g: GameState) => g.phase!.view as any;
const elossa = (g: GameState) => Object.values(g.players).filter((p) => p.alive).map((p) => p.uid);
/** Kaikki vastaavat oikein, paitsi luetellut. */
const vastaa = (g: GameState, vaarin: string[] = []) => {
  const { correct } = tila(g).q[tila(g).i] as VeriItem;
  return laita(g, (u) => (vaarin.includes(u) ? (correct + 1) % 4 : correct));
};
const koe = (rng = createRng({ rngState: 1 }), laji: string, t: Partial<Kellaritilanne> = {}): Kellarikoe => {
  const tilanne = { uhrit: ['a', 'b', 'c'], muut: ['d'], sormet: {}, taso: 0, ...t };
  // muut lajit on jo nähty: arpa osuu varmasti haluttuun
  return uusiKellarikoe(rng, KELLARIKOKEET.filter((x) => x !== laji).flatMap((x) => [x, x]), tilanne);
};
const tulos = (k: Kellarikoe, v: Record<string, unknown>, t: Partial<Kellaritilanne> = {}) => kohtalot(k, (u) => v[u], { uhrit: Object.keys(v), muut: [], sormet: {}, taso: 0, ...t }, createRng({ rngState: 5 }));

describe('Kuoppajaisvisa: ikäraja', () => {
  it('peliä ei voi pelata lapsen kanssa eikä se tule arvottuun iltaan tai lasten luokkaan', () => {
    const lapsi = createGame({ seed: 1, plan: plan(), pack, players: pelaajat() });
    expect(loppuun(lapsi).g.skipped).toEqual([0]);
    expect(loppuun(peli(plan())).g.skipped).toEqual([]);
    expect(onK18('verivisa')).toBe(true);
    expect(KATEGORIAN_PELIT.lapset).not.toContain('verivisa');
    for (const kategoria of KATEGORIAT) for (let seed = 0; seed < 60; seed++) expect(arvoPelit(8, seed, { kategoria }).map((x) => x.mode)).not.toContain('verivisa');
  });

  it('peli on listojen viimeisenä ja alkaa sisältövaroituksella ennen sääntöjä', () => {
    expect(LEIRIPELIT.at(-1)).toBe('verivisa');
    for (const k of KATEGORIAT) if (KATEGORIAN_PELIT[k].includes('verivisa')) expect(KATEGORIAN_PELIT[k].at(-1)).toBe('verivisa');
    expect(aikuistenKarki(LEIRIPELIT).at(-1)).toBe('verivisa');
    const { nahty } = loppuun(peli([{ mode: 'kartta', count: 1 }, ...plan(1)]));
    const vaiheet = nahty.map((g) => g.phase!.view.kind);
    const i = vaiheet.indexOf('l-veri-varoitus');
    expect(vaiheet[i + 1]).toBe('intro');
    expect(vaiheet.filter((x) => x === 'l-veri-varoitus')).toHaveLength(1);
    expect(nahty[i].stage).toBe('intro');
  });

  it('kesken pelin liittynyt lapsi ei pääse vastaamaan eikä näy pelaajissa', () => {
    let g = asti(peli(plan()), 'l-veri-kysymys');
    g = syncPlayers(g, { ...g.players, uusi: { name: 'Pieni', avatar: 'fox', connected: true, team: 'lapset', lapsi: true } } as never);
    expect(validateInput(g, 'uusi', 0).ok).toBe(false);
    for (let i = 0; i < 60 && g.stage === 'round'; i++) {
      g = advance(g, botit(g));
      if (g.stage !== 'round') break;
      expect(g.phase!.input ? g.phase!.audience : []).not.toBe('all');
      expect(expectedResponders(g)).not.toContain('uusi');
      expect(nakyma(g).vaki.map((x: any) => x.uid)).not.toContain('uusi');
    }
    expect(g.stage).not.toBe('round');
  });
});

describe('Kuoppajaisvisa: pelin kulku', () => {
  it('motellissa on aina joku elossa, vain yksi pääsee ulos ja kaikki saavat pisteitä', () => {
    for (let seed = 1; seed <= 120; seed++) {
      const n = [[1, 1], [1, 1, 1], [2, 2, 1], [3, 3, 3]][seed % 4];
      const { g, nahty } = loppuun(peli(plan(5), seed, n));
      const kierros = nahty.filter((x) => String(x.phase?.view.kind).startsWith('l-veri') && x.stage === 'round');
      expect(kierros[0].phase!.view.kind).toBe('l-veri-alku');
      for (const x of kierros) {
        expect(elossa(x).length, `siemen ${seed} ${x.phase!.view.kind}`).toBeGreaterThan(0);
        expect(Object.values(tila(x).raha).every((r) => r >= 0)).toBe(true);
      }
      const loppu = nakyma(kierros.at(-1)!);
      expect(loppu.kind).toBe('l-veri-loppu');
      const rivit = henkiloRanking(g);
      expect(rivit[0]).toMatchObject({ uid: loppu.voittaja, score: 300, rank: 1 });
      expect(rivit.filter((r) => r.rank === 1)).toHaveLength(1);
      expect(rivit.every((r) => r.score <= 300 && r.score >= 0)).toBe(true);
    }
  });

  it('näkymä ei kerro ratkaisua ennen vastauksia', () => {
    const lajit = new Set<string>();
    for (let seed = 1; seed <= 60; seed++) {
      for (const x of loppuun(peli(plan(6), seed, [2, 2, 1])).nahty) {
        const v = x.phase?.view as any;
        if (v?.kind === 'l-veri-kysymys') for (const k of ['correct', 'oikea', 'oikeat', 'tiedot', 'vastaus', 'kohdat', 'vihjeet', 'valitut', 'naytto', 'hyvaksy']) expect(v, `${v.muoto} ${k}`).not.toHaveProperty(k);
        if (v?.kind === 'l-veri-pako') expect(v).not.toHaveProperty('oikein');
        if (v?.kind !== 'l-veri-koe') continue;
        lajit.add(v.laji);
        for (const k of ['oikea', 'oikeat', 'vaarat', 'nopat', 'myrkytetyt', 'kolikko', 'sana', 'virheita']) expect(v, `${v.laji} ${k}`).not.toHaveProperty(k);
        expect(JSON.stringify(v.kysymykset ?? '')).not.toContain('"oikea"');
        expect(v.say).toBe(v.ohje);
      }
    }
    expect([...lajit].sort()).toEqual([...KELLARIKOKEET].sort());
  });

  it('kaikki tiesivät: rikkain joutuu silti kellariin, mutta viimeinen elävä selviää oikealla vastauksella', () => {
    let g = asti(peli(plan(), 3, [2, 2]), 'l-veri-kysymys');
    tila(g).raha = { lapset0: 500 };
    g = vastaa(g);
    expect(nakyma(g)).toMatchObject({ syy: 'kaikki', kellarissa: ['lapset0'] });
    let y = asti(peli(plan(), 3, [2, 2]), 'l-veri-kysymys');
    tila(y).kuolleet = ['lapset0', 'lapset1', 'miehet0'];
    y = advance(vastaa(y));
    expect(y.phase!.view.kind).toBe('l-veri-kysymys');
    expect(tila(y).i).toBe(1);
  });

  it('aave vastaa ja ansaitsee, mutta ei joudu kellariin', () => {
    let g = asti(peli(plan(), 4, [2, 2]), 'l-veri-kysymys');
    tila(g).kuolleet = ['lapset0'];
    g = vastaa(g, ['lapset0', 'miehet1']);
    expect(nakyma(g).kellarissa).toEqual(['miehet1']);
    expect(tila(g).raha).toEqual({ lapset1: 100, miehet0: 100 });
  });

  it('menetetty sormi vie vaihtoehdon, vaikka se olisi oikea', () => {
    const g = asti(peli(plan(), 5, [2, 2]), 'l-veri-kysymys');
    tila(g).sormet = { lapset0: [2] };
    expect(validateInput(g, 'lapset0', 2)).toEqual({ ok: false, reason: 'used' });
    expect(validateInput(g, 'lapset0', 1).ok).toBe(true);
    expect(validateInput(g, 'lapset1', 2).ok).toBe(true);
  });

  it('viimeisen kuollessa ruumiin saa rikkain aave, ja jos aaveita ei ole, Isäntä säästää rikkaimman', () => {
    const kuole = (kuolleet: string[]) => {
      let g = asti(peli(plan(), 6, [1, 1, 1]), 'l-veri-kysymys');
      tila(g).kuolleet = kuolleet;
      tila(g).raha = { lapset0: 300, miehet0: 200, naiset0: 50 };
      tila(g).kaytetyt = KELLARIKOKEET.filter((x) => x !== 'ovet').flatMap((x) => [x, x]);
      g = advance(vastaa(g, ['lapset0', 'miehet0', 'naiset0']));
      expect(nakyma(g).laji).toBe('ovet');
      return laita(g, (u) => (tila(g).kellarissa.includes(u) ? ((tila(g).koe as any).oikea + 1) % 3 : 'ei'));
    };
    const a = kuole(['lapset0', 'miehet0']);
    expect(nakyma(a).ruumis).toEqual({ uusi: 'lapset0', vanha: 'naiset0' });
    expect(elossa(a)).toEqual(['lapset0']);
    const b = kuole([]);
    expect(nakyma(b).saastetty).toBe('lapset0');
    expect(elossa(b)).toEqual(['lapset0']);
  });

  it('nukahtanut puhelin ei tapa omistajaansa', () => {
    let g = asti(peli(plan(), 6, [1, 1, 1]), 'l-veri-kysymys');
    tila(g).kaytetyt = KELLARIKOKEET.filter((x) => x !== 'ovet').flatMap((x) => [x, x]);
    g = advance(vastaa(g, ['lapset0', 'miehet0']));
    g.players.lapset0.connected = false;
    g = advance(g, { miehet0: { value: ((tila(g).koe as any).oikea + 1) % 3, ms: 0 } });
    expect(elossa(g)).toEqual(['lapset0', 'naiset0']);
  });

  it('kysymykset vaikeutuvat loppua kohti', () => {
    const q = tila(asti(peli(plan(9), 8), 'l-veri-kysymys')).q.flatMap((x) => (x.muoto === 'valinta' ? [x.vaikeus] : []));
    expect(q.length).toBe(4);
    expect(q).toEqual([...q].sort());
  });
});

describe('Kuoppajaisvisa: kellarin kokeet', () => {
  it('sormikoe: yksi kieltäytyjä selviää ehjänä, kaksi kuolee ja muut luopuvat sormesta', () => {
    const k: Kellarikoe = { laji: 'sormi', kolikko: true };
    expect(tulos(k, { a: KIELTAYTYY, b: 1, c: 3 })).toEqual({ a: { elossa: true }, b: { elossa: true, sormi: 1 }, c: { elossa: true, sormi: 3 } });
    expect(tulos(k, { a: KIELTAYTYY, b: KIELTAYTYY, c: 0 })).toEqual({ a: { elossa: false }, b: { elossa: false }, c: { elossa: true, sormi: 0 } });
    expect(tulos(k, { a: KIELTAYTYY })).toEqual({ a: { elossa: true } });
    expect(tulos({ laji: 'sormi', kolikko: false }, { a: KIELTAYTYY })).toEqual({ a: { elossa: false } });
    // vastaamatta jättäneeltä Isäntä valitsee itse ehjän sormen
    const oma = tulos(k, { a: undefined }, { sormet: { a: [0, 1, 2] } });
    expect(oma).toEqual({ a: { elossa: true, sormi: 3 } });
  });

  it('puukko: täydellisestä palkitaan, yksi virhe vie sormen ja kaksi hengen', () => {
    const k: Kellarikoe = { laji: 'puukko', jono: [0, 2, 4, 1] };
    expect(tulos(k, { a: [0, 2, 4, 1], b: [0, 3, 4, 1], c: [1, 3, 4, 1] })).toEqual({ a: { elossa: true, raha: 100 }, b: { elossa: true, sormi: 3 }, c: { elossa: false } });
    expect(tulos(k, { b: [0, 3, 4, 1] }, { sormet: { b: [3] } })).toEqual({ b: { elossa: true } });
    for (let i = 0; i < 40; i++) {
      const { jono } = koe(createRng({ rngState: i }), 'puukko', { taso: (i % 5) - 2 }) as Extract<Kellarikoe, { laji: 'puukko' }>;
      expect(jono).toHaveLength(4 + (i % 5));
      expect(jono.every((x, n) => x !== jono[n - 1])).toBe(true);
    }
  });

  it('ovet: ratkaisuja on aina tasan yksi', () => {
    for (let i = 0; i < 400; i++) {
      const k = koe(createRng({ rngState: i }), 'ovet', { taso: (i % 5) - 2 }) as Extract<Kellarikoe, { laji: 'ovet' }>;
      const haluttu = k.tosia === 'yksi-totta' ? 1 : k.kyltit.length - 1;
      const sopii = k.kyltit.map((_, ulos) => k.kyltit.filter((__, j) => kylttiTotta(k.kyltit, j, ulos)).length === haluttu);
      expect(sopii.filter(Boolean)).toHaveLength(1);
      expect(sopii[k.oikea]).toBe(true);
    }
  });

  it('epäillyt: kysymyksiin on vastaus listassa ja kysymykset ovat eri henkilöistä', () => {
    for (let i = 0; i < 200; i++) {
      const k = koe(createRng({ rngState: i }), 'epaillyt', { taso: (i % 5) - 2 }) as Extract<Kellarikoe, { laji: 'epaillyt' }>;
      const rivi = k.kysymykset.map((q) => {
        const vastaus = q.options[q.oikea].n;
        return k.rivit.findIndex((r) => [r.kuka.n, r.ase.n, r.huone.n].includes(vastaus));
      });
      expect(rivi.every((x) => x >= 0)).toBe(true);
      expect(rivi[0]).not.toBe(rivi[1]);
      for (const [n, q] of k.kysymykset.entries()) {
        // kysytty asia on samalla rivillä kuin vastaus
        const r = k.rivit[rivi[n]];
        const muodot = [...EPAILLYT, ...HUONEET].filter((x) => [r.kuka.n, r.huone.n].includes(x.n)).map((x) => x.muoto);
        expect([...muodot, r.ase.n.toLocaleLowerCase('fi')].some((x) => q.teksti.includes(x)), q.teksti).toBe(true);
      }
    }
  });

  it('salkku, hissit ja sama ajatus: muiden valinnat ratkaisevat', () => {
    const salkku = (v: Record<string, number>) => Object.fromEntries(Object.entries(tulos({ laji: 'salkku', ottajat: [] }, v)).map(([u, x]) => [u, x.elossa]));
    expect(salkku({ a: 0, b: 0 })).toEqual({ a: true, b: true });
    expect(salkku({ a: 1, b: 0 })).toEqual({ a: true, b: false });
    expect(salkku({ a: 1, b: 1 })).toEqual({ a: false, b: false });
    const hissit = (v: Record<string, number>) => Object.values(tulos({ laji: 'hissit', pudonneet: [] }, v)).map((x) => x.elossa);
    expect(hissit({ a: 0, b: 0, c: 0 })).toEqual([true, true, true]);
    expect(hissit({ a: 0, b: 0, c: 1 })).toEqual([false, false, true]);
    expect(hissit({ a: 0, b: 1, c: 1, d: 0 })).toEqual([false, false, false, false]);
    const mieli = kohtalot({ laji: 'mieli', aihe: '' }, (u) => ({ a: 'Kellari', b: 'kellari', c: 'Metsä' })[u], { uhrit: ['a', 'c'], muut: ['b'], sormet: {}, taso: 0 }, createRng({ rngState: 1 }));
    expect(mieli).toEqual({ a: { elossa: true }, c: { elossa: false } });
  });

  it('armonanomus: vähiten ääniä saanut kuolee, tasatilanteessa kaikki säästyvät ja tyhjä paperi häviää', () => {
    const f = (aanet: Record<string, number>, tyhjat: string[] = []) => Object.values(anomustenTulos(Object.keys(aanet), aanet, (u) => !tyhjat.includes(u))).map((x) => x.elossa);
    expect(f({ a: 2, b: 1, c: 1 })).toEqual([true, false, false]);
    expect(f({ a: 1, b: 1 })).toEqual([true, true]);
    expect(f({ a: 0, b: 0 }, ['b'])).toEqual([true, false]);
    expect(f({ a: 0, b: 0 }, ['a', 'b'])).toEqual([false, false]);
  });

  it('armonanomus: yhdestä anomuksesta ei äänestetä, vaan kirjoittaja säästyy', () => {
    for (const kirjoittajia of [0, 1, 2]) {
      let g = asti(peli(plan(), 6, [1, 1, 1]), 'l-veri-kysymys');
      tila(g).kaytetyt = KELLARIKOKEET.filter((x) => x !== 'anomus').flatMap((x) => [x, x]);
      g = advance(vastaa(g, ['lapset0', 'miehet0']));
      expect(nakyma(g).laji).toBe('anomus');
      g = advance(g, Object.fromEntries(['lapset0', 'miehet0'].slice(0, kirjoittajia).map((u) => [u, { value: 'Osaan keittää kahvia', ms: 0 }])));
      if (kirjoittajia < 2) {
        expect(nakyma(g).kind).toBe('l-veri-tulos');
        expect(nakyma(g).kohtalot.lapset0.elossa).toBe(kirjoittajia === 1);
        expect(nakyma(g).kohtalot.miehet0.elossa).toBe(false);
      } else expect(nakyma(g).kind).toBe('l-veri-aanestys');
    }
  });

  it('kokeet eivät toistu ennen kuin kaikki on nähty, ja sormikoe tulee toisena', () => {
    for (let i = 0; i < 40; i++) {
      const rng = createRng({ rngState: i });
      const kaytetyt: string[] = [];
      const lajit = Array.from({ length: KELLARIKOKEET.length }, () => uusiKellarikoe(rng, kaytetyt, { uhrit: ['a', 'b', 'c'], muut: ['d'], sormet: {}, taso: 0 }).laji);
      expect(new Set(lajit).size).toBe(KELLARIKOKEET.length);
      expect(lajit.indexOf('sormi')).toBeLessThan(2);
    }
  });

  it('uhri yksin: kokeet, jotka vaativat muita, jäävät pois', () => {
    const lajit = new Set<string>();
    for (let i = 0; i < 300; i++) lajit.add(uusiKellarikoe(createRng({ rngState: i }), [], { uhrit: ['a'], muut: ['b'], sormet: { a: [0, 1] }, taso: 0 }).laji);
    for (const x of ['salkku', 'hissit', 'anomus', 'mieli', 'sormi']) expect([...lajit]).not.toContain(x);
  });

  it('kuvat löytyvät ja tekstit mahtuvat', () => {
    for (const x of [...EPAILLYT, ...ASEET, ...HUONEET, ...EHTORUUDUT]) expect(ikonit, x.e).toHaveProperty(x.e);
    for (const x of KIRJEET) expect(x.length, x).toBeLessThanOrEqual(60);
    for (const [x, vihje] of VERISANAT) {
      expect(x.length, x).toBeLessThanOrEqual(14);
      expect(vihje.length, vihje).toBeLessThanOrEqual(60);
    }
    const kaikki = [...ANOMUKSET, ...SAMAT_AIHEET, ...KIRJEET, ...VERISANAT.flat(), ...Object.values(ISANTA).flat(), ...Object.values(ISANNAN_TEHTAVAT).flatMap((x) => [x.alku, ...x.vaarin]), ...VERIAIHEET, ...KELLARIKOKEET.map((x) => kellarinOhje(x, 3).ohje)];
    expect(kaikki.filter((x) => /, ja |itsemurh|syöpä|hautaj|hirtt/i.test(x))).toEqual([]);
    for (const r of VERIAIHEET) {
      const [, a, b] = r.split('|');
      expect(new Set([...a.split(';'), ...b.split(';')]).size, r).toBe(6);
      for (const x of [...a.split(';'), ...b.split(';')]) expect(x.length, x).toBeLessThanOrEqual(26);
    }
  });
});

describe('Kuoppajaisvisa: pako', () => {
  const alku = (x: Partial<Pako>): Pako => ({ pos: { a: 4, b: 3, c: 1 }, ennen: {}, elavat: ['a'], kiinni: [], isanta: VERI.isanta, kierros: 1, karki: null, aiheet: [], askeleet: {}, vaihdot: [], voittaja: null, ...x });
  it('elävän ohittanut aave vie ruumiin, mutta rinnalle pääsy ei riitä', () => {
    const p = alku({});
    juokse(p, { a: 1, b: 2, c: 0 }, {});
    expect(p.elavat).toEqual(['a']);
    juokse(p, { a: 1, b: 2, c: 0 }, {});
    expect(p.vaihdot).toEqual([{ uusi: 'b', vanha: 'a' }]);
    expect(p.elavat).toEqual(['b']);
  });
  it('Isäntä nappaa jääneet, mutta ei koskaan ensimmäistä', () => {
    const p = alku({ pos: { a: 0, b: 0, c: 0 }, elavat: ['a', 'b', 'c'] });
    for (p.kierros = 1; !p.voittaja; p.kierros++) juokse(p, Object.fromEntries(Object.keys(p.pos).map((u) => [u, 0])), { c: 100 });
    expect(p.kierros).toBeLessThan(VERI.kierroksia);
    expect(p.voittaja).toBe('c');
    expect(p.kiinni.sort()).toEqual(['a', 'b']);
    expect(pakojarjestys(p, {})).toEqual(['c']);
  });
  it('etumatka auttaa, mutta aaveillakin on mahdollisuus eikä pako veny', () => {
    let elavaVoitti = 0;
    let kierroksia = 0;
    const N = 160;
    for (let seed = 1; seed <= N; seed++) {
      let g = asti(peli(plan(1), seed, [2, 2, 1]), 'l-veri-kysymys');
      const s = tila(g);
      const elavat = seed % 2 ? ['lapset0'] : ['lapset0', 'miehet0'];
      s.kuolleet = Object.keys(g.players).filter((u) => !elavat.includes(u));
      s.i = s.q.length;
      s.stage = 'vastaus';
      s.kellarissa = [];
      s.raha = { lapset0: 300, miehet0: 200, naiset0: 400 };
      g = loppuun({ ...g, phase: { ...g.phase!, name: 'vastaus', input: null } }).nahty.filter((x) => x.phase?.view.kind === 'l-veri-loppu')[0];
      if (elavat.includes(nakyma(g).voittaja)) elavaVoitti++;
      kierroksia += nakyma(g).pako.kierros;
    }
    expect(elavaVoitti / N).toBeGreaterThan(0.35);
    expect(elavaVoitti / N).toBeLessThan(0.8);
    expect(kierroksia / N).toBeGreaterThan(3);
    expect(kierroksia / N).toBeLessThan(7);
    console.log('elävä voittaa', elavaVoitti / N, 'kierroksia', kierroksia / N);
  });
});

it('Kuoppajaisvisa on rekisteröity oikein', () => {
  expect(MODES.verivisa.minPlayers).toBe(2);
});

describe('kellarin kello', () => {
  it('jokaisessa kokeessa on aikaraja, joka alkaa vasta ohjeen ja esityksen jälkeen', () => {
    for (const laji of KELLARIKOKEET) {
      const k = koe(createRng({ rngState: 3 }), laji);
      expect(k.laji).toBe(laji);
      const { ohje } = kellarinOhje(k.laji, 3);
      const { aika, johdanto } = kellarinKello(k, ohje);
      expect(aika).toBeGreaterThanOrEqual(25_000);
      expect(aika).toBeLessThanOrEqual(60_000);
      expect(johdanto).toBeGreaterThanOrEqual(kellarinKesto(k));
      expect(johdanto).toBeGreaterThan(ohje.length * 70);
    }
  });
  it('aikarajan ylittänyt uhri kuolee, mutta nukahtanut puhelin ei tapa omistajaansa', () => {
    const g = vastaa(asti(peli(plan(), 4), 'l-veri-kysymys'), ['miehet0', 'naiset0']);
    tila(g).kaytetyt = KELLARIKOKEET.filter((x) => x !== 'ovet');
    const koetta = advance(g);
    expect(nakyma(koetta)).toMatchObject({ kind: 'l-veri-koe', laji: 'ovet' });
    const { kello } = nakyma(koetta);
    expect(koetta.phase!.durationMs).toBe(kello.aika + kello.johdanto);
    koetta.players.naiset0.connected = false;
    const loppu = advance(koetta, {});
    expect(nakyma(loppu).kohtalot).toMatchObject({ miehet0: { elossa: false }, naiset0: { elossa: true } });
  });
});
