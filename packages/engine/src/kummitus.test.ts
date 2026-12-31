import { describe, expect, it } from 'vitest';
import ikonit from '../../../apps/web/src/leiri/ikonit.json';
import { asti, botit, laita, loppuun, peli } from './testiapu.ts';
import { advance, ASUT, AVAIN, createRng, expectedResponders, juhlakysymys, KOKEET, LASTEN_AIHEET, LASTEN_KOKEET, LUKKO, maali, PIILOT, POLKU, RAUHASSA, sopiiEhtoon, validateInput, VARJOKUVAT, VIESTIT, type GameState, type Koe, type KoeLaji } from './index.ts';
import { kokeenTulokset, onnistui, SANAT, seuraaLankaa, uusiKoe, type Koetilanne } from './modes/leiri/kokeet.ts';
import { juoksuaiheet, juoksuaskeleet } from './modes/leiri/juoksu.ts';
import type { KummitusState } from './modes/leiri/kummitus.ts';

const tila = (g: GameState) => g.modeState as KummitusState;
const oikea = (g: GameState) => (u: string) => tila(g).q[tila(g).i][u.startsWith('lapset') ? 'kids' : 'adults'].correct;
const kummitus = (seed: number, count = 4) => peli([{ mode: 'kummitus', count }], seed);
const tilanne = (lapsia: boolean): Koetilanne => ({ tiimit: { a: ['a0', 'a1'], b: ['b0'] }, lapsi: (u) => lapsia && u[0] === 'a' });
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
  it('oikein vastanneet valitsevat askeleet, samat valinnat jäävät paikalleen ja sitten leikitään', () => {
    for (let seed = 1; seed <= 12; seed++) {
      let g = asti(kummitus(seed), 'l-visa-question');
      g = laita(g, oikea(g));
      expect(g.phase!.view).toMatchObject({ pos: { lapset: 0, miehet: 0, naiset: 0 }, jaivat: [], yksin: null, oikein: ['lapset', 'miehet', 'naiset'], index: 0, total: 4 });
      g = advance(g);
      expect(g.phase!.view.kind).toBe('l-askel');
      expect(expectedResponders(g).sort()).toEqual(['lapset0', 'lapset1', 'miehet0', 'miehet1', 'naiset0', 'naiset1']);
      // lapset ja miehet valitsevat saman: ne jäävät paikalleen
      g = laita(g, (u) => (u.startsWith('naiset') ? 0 : 2));
      expect(g.phase!.view).toMatchObject({ kind: 'l-askel-reveal', valinnat: { lapset: 3, miehet: 3, naiset: 1 }, liikkui: { lapset: 0, miehet: 0, naiset: 1 }, jaivat: ['lapset', 'miehet'], pos: { lapset: 0, miehet: 0, naiset: 1 } });
      g = advance(g);
      // joka toisessa huoneessa on leikki, ja siihen osallistuvat aina kaikki
      expect(g.phase!.view).toMatchObject({ kind: 'l-koe', index: 1, total: 4 });
      for (const salaisuus of ['correct', 'loppu', 'oikea', 'oikeat', 'sana', 'virhe']) expect(g.phase!.view).not.toHaveProperty(salaisuus);
      expect(expectedResponders(g).sort()).toEqual(['lapset0', 'lapset1', 'miehet0', 'miehet1', 'naiset0', 'naiset1']);
      // epäonnistuneet eivät palaa taaksepäin
      const laji = g.phase!.view.laji as KoeLaji;
      g = laita(g, () => undefined);
      expect(g.phase!.view).toMatchObject({ kind: 'l-koe-reveal', pos: { lapset: 0, miehet: 0, naiset: 1 }, ...(laji === 'purkki' ? {} : { jaivat: ['lapset', 'miehet', 'naiset'] }) });
      if (laji !== 'purkki') expect(advance(g).phase!.view).toMatchObject({ kind: 'l-visa-question', index: 2 });
    }
  });

  it('puolet riittää: kahden laitteen tiimissä yksikin oikea vie eteenpäin', () => {
    const g = asti(kummitus(3), 'l-visa-question');
    const ok = oikea(g);
    const vaarin = (u: string) => (ok(u) + 1) % 3;
    const r = laita(g, (u) => (u === 'miehet1' || u.startsWith('naiset') ? vaarin(u) : ok(u)));
    expect(r.phase!.view).toMatchObject({ jaivat: ['naiset'], oikein: ['lapset', 'miehet'] });
    // puhelin kertoo, tiesikö laite itse
    expect(r.phase!.view.tiesivat).toContain('miehet0');
    expect(r.phase!.view.tiesivat).not.toContain('miehet1');
  });

  it('ainoa onnistunut tiimi etenee rauhassa ilman askelten valintaa, mutta ei lukitun oven ohi', () => {
    let g = asti(kummitus(5), 'l-visa-question');
    const ok = oikea(g);
    g = laita(g, (u) => (u.startsWith('lapset') ? ok(u) : (ok(u) + 1) % 3));
    expect(g.phase!.view).toMatchObject({ kind: 'l-visa-reveal', yksin: 'lapset', liikkui: { lapset: RAUHASSA }, pos: { lapset: RAUHASSA, miehet: 0, naiset: 0 }, jaivat: ['miehet', 'naiset'] });
    expect(advance(g).phase!.view.kind).toBe('l-koe');
    tila(g).pos.lapset = maali(4) - LUKKO - 1;
    g = asti(advance(g), 'l-visa-question');
    const ok2 = oikea(g);
    tila(g).pos.lapset = maali(4) - LUKKO - 1;
    g = laita(g, (u) => (u.startsWith('lapset') ? ok2(u) : (ok2(u) + 1) % 3));
    expect(g.phase!.view).toMatchObject({ liikkui: { lapset: 1 }, pos: { lapset: maali(4) - LUKKO } });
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
      expect(onnistui(k, k.loppu[0], true)).toBe(true);
      expect(onnistui(k, [...k.loppu].reverse(), false)).toBe(true);
      expect(onnistui(k, [k.loppu[0], [0, 1, 2, 3, 4].find((x) => !k.loppu.includes(x))], false)).toBe(false);
    }
  });

  it('reitti: aikuinen muistaa kuusi ikkunaa ja saa yhden virheen, lapsi kolme', () => {
    for (const k of kokeita('polku', true, 10)) {
      expect(new Set(k.jono).size).toBe(POLKU.adults[2]);
      expect(onnistui(k, k.jono.slice(0, 3), true)).toBe(true);
      expect(onnistui(k, [k.jono[1], k.jono[0], k.jono[2]], true)).toBe(false);
      const muu = [0, 1, 2, 3, 4, 5, 6, 7, 8].find((x) => !k.jono.includes(x))!;
      expect(onnistui(k, [...k.jono.slice(0, 5), muu], false)).toBe(true);
      expect(onnistui(k, [k.jono[1], k.jono[0], ...k.jono.slice(2)], false)).toBe(false);
      expect(onnistui(k, k.jono.slice(0, 3), false)).toBe(false);
    }
  });

  it('lepakot: mökissä on aina lepakoita ja vastaus on niiden summa', () => {
    for (const k of kokeita('lepakot', true)) {
      let n = 0;
      for (const x of k.tapahtumat) expect((n += x)).toBeGreaterThan(0);
      expect(k.oikea).toEqual({ kids: k.tapahtumat.filter((x) => x === 0).length, adults: n });
      expect(k.vaihtoehdot.kids).toContain(k.oikea.kids);
      expect(k.vaihtoehdot.adults).toContain(n);
      expect(onnistui(k, n, false)).toBe(true);
      expect(onnistui(k, k.oikea.kids, true)).toBe(true);
    }
  });

  it('kaapit: jokaisen tavaran paikka on se, joka näytettiin', () => {
    for (const k of kokeita('kaapit', true)) {
      expect([...k.avaukset].sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
      expect(k.sisalto.filter((x) => x === 'ghost')).toHaveLength(1);
      expect(k.sisalto[k.oikea.kids]).toBe('ghost');
      expect(k.oikea.adults.map((i) => k.sisalto[i])).toEqual(k.haettavat.map((x) => x.e));
      expect(onnistui(k, k.oikea.kids, true)).toBe(true);
      expect(onnistui(k, k.oikea.adults, false)).toBe(true);
      expect(onnistui(k, [...k.oikea.adults].reverse(), false)).toBe(false);
    }
  });

  it('piilosilla: kummitus löytää kaksi täysintä piiloa ja yksin piiloutunut on aina turvassa', () => {
    const t = tilanne(false);
    const tulos = (v: Record<string, number>, laitteet = t.tiimit) => {
      const k: Extract<Koe, { laji: 'piilo' }> = { laji: 'piilo', loydetyt: [] };
      return [kokeenTulokset(k, (u) => v[u], { ...t, tiimit: laitteet }).tiimit, k.loydetyt];
    };
    expect(tulos({ a0: 1, a1: 3, b0: 2 })).toEqual([['a', 'b'], []]);
    // puolet tiimistä riittää
    expect(tulos({ a0: 1, a1: 3, b0: 1 })).toEqual([['a'], [1]]);
    expect(tulos({ a: 0, b: 0, c: 0, d: 1, e: 1, f: 2, g: 2, h: 2 }, { x: ['a', 'b', 'c'], y: ['d', 'e'], z: ['f', 'g', 'h'] })).toEqual([['y'], [0, 2]]);
    expect(Math.max(...[0, 1, 2].map((x) => x))).toBeLessThan(PIILOT.length);
  });

  it('pipari ja veneet: tulos riippuu siitä, mitä muut tekevät', () => {
    const t = tilanne(false);
    const pipari = (v: Record<string, number>) => kokeenTulokset({ laji: 'purkki', ottajat: [] }, (u) => v[u], t).tiimit;
    expect(pipari({ a0: 0, a1: 1, b0: 0 })).toEqual(['a', 'b']);
    expect(pipari({ a0: 1, a1: 1, b0: 0 })).toEqual(['a']);
    expect(pipari({ a0: 1, a1: 1, b0: 1 })).toEqual([]);
    const vene = (v: Record<string, number>) => kokeenTulokset({ laji: 'vene', uponneet: [] }, (u) => v[u], t).tiimit;
    expect(vene({ a0: 1, a1: 1, b0: 1 })).toEqual(['a', 'b']);
    expect(vene({ a0: 1, a1: 1, b0: 0 })).toEqual(['b']);
  });

  it('varjo: jokainen kuva on vaihtoehdoissa ja lapsen vaihtoehdoista vain yksi on varjossa', () => {
    for (const k of kokeita('varjo', true, 60)) {
      const varjossa = k.osat.map((x) => x.e);
      expect(new Set(k.vaihtoehdot.adults.map((x) => x.e)).size).toBe(9);
      expect(k.oikea.adults.map((i) => k.vaihtoehdot.adults[i].e).sort()).toEqual([...varjossa].sort());
      expect(k.vaihtoehdot.kids.map((x, i) => (varjossa.includes(x.e) ? i : -1)).filter((i) => i >= 0)).toEqual([k.oikea.kids]);
      expect(onnistui(k, [...k.oikea.adults].reverse(), false)).toBe(true);
      expect(onnistui(k, k.oikea.kids, true)).toBe(true);
    }
    for (const x of VARJOKUVAT) expect(ikonit, x.e).toHaveProperty(x.e);
  });

  it('juhlat: laskettu määrä vastaa ehtoa ja kysymys on luettavaa suomea', () => {
    for (const k of kokeita('juhlat', true, 60)) {
      expect(k.oikea.kids).toBe(k.vieraat.filter((x) => x.includes(k.ehto.kids)).length);
      expect(k.oikea.adults).toBe(k.vieraat.filter((x) => sopiiEhtoon(x, k.ehto.adults)).length);
      expect(k.vaihtoehdot.kids).toContain(k.oikea.kids);
      expect(k.vaihtoehdot.adults).toContain(k.oikea.adults);
      expect(k.vieraat.length).toBeGreaterThanOrEqual(9);
    }
    expect(juhlakysymys({ on: ['hattu', 'lasit'], ei: ['huivi'] })).toBe('Monellako on hattu ja silmälasit, mutta ei huivia?');
    expect(juhlakysymys({ on: ['lyhty'], ei: ['huivi', 'hattu'] })).toBe('Monellako on lyhty, mutta ei huivia eikä hattua?');
    expect(juhlakysymys({ joko: ['hattu', 'lyhty'] })).toBe('Monellako on joko hattu tai lyhty, mutta ei molempia?');
    expect(ASUT).toHaveLength(4);
  });

  it('avain: vain yksi avain täyttää lukon kolot', () => {
    for (const k of kokeita('avain', true, 60)) for (const ika of ['kids', 'adults'] as const) {
      const sopivat = k.vaihtoehdot[ika].map((x, i) => (x.every((h, j) => h + k.lukko[j] === AVAIN.korkeus) ? i : -1)).filter((i) => i >= 0);
      expect(sopivat).toEqual([k.oikea[ika]]);
      expect(new Set(k.vaihtoehdot[ika].map(String)).size).toBe(ika === 'kids' ? 4 : 6);
    }
  });

  it('langat: loppupää löytyy lankaa seuraamalla ja lapsen lanka risteää harvemmin', () => {
    for (const k of kokeita('langat', true, 60)) {
      for (const taso of k.vaihdot) taso.forEach((x, i) => expect(x + 1).toBeLessThan(i + 1 < taso.length ? taso[i + 1] : k.maara));
      const [iso, pieni] = k.alku.map((x) => seuraaLankaa(k.vaihdot, x));
      expect([iso.loppu, pieni.loppu]).toEqual(k.loppu);
      expect(iso.risteyksia).toBeLessThan(pieni.risteyksia);
      expect(new Set(k.paat.map((x) => x.e)).size).toBe(k.maara);
    }
  });

  it('muki ja silmäparit: rajat pitävät', () => {
    const muki: Koe = { laji: 'kaato', vauhti: 20, raja: { kids: 70, adults: 88 } };
    expect([87, 88, 100, 101].map((x) => onnistui(muki, x, false))).toEqual([false, true, true, false]);
    expect(onnistui(muki, 70, true)).toBe(true);
    for (const k of kokeita('silmat', true, 30)) {
      const n = k.kohdat.length;
      expect(new Set(k.vaihtoehdot).size).toBe(3);
      expect(onnistui(k, n, true)).toBe(true);
      expect(onnistui(k, n + 2, false)).toBe(true);
      expect(onnistui(k, Math.round(n * 1.4), false)).toBe(false);
    }
  });

  it('tarkat säännöt: poikkeus on mukana ja vain täsmälleen oikeat ruudut kelpaavat', () => {
    for (const k of kokeita('saannot', false, 60)) {
      const poikkeus = Number(/Numero (\d)/.exec(k.saannot.at(-1)!)![1]);
      expect(k.oikeat.map((i) => k.ruudut[i].luku)).toContain(poikkeus);
      expect(k.oikeat.length).toBeGreaterThan(1);
      expect(onnistui(k, [...k.oikeat].reverse(), false)).toBe(true);
      expect(onnistui(k, k.oikeat.slice(1), false)).toBe(false);
      for (const r of k.ruudut) expect(ikonit).toHaveProperty(r.e);
    }
  });

  it('sanat ja viestit: kirjaimet täsmäävät, kirjoitusvirhe kelpaa mutta puuttuva sana ei', () => {
    for (const k of kokeita('sana', false, 60)) {
      expect([...k.kirjaimet].sort()).toEqual([...k.sana].sort());
      expect(k.kirjaimet).not.toBe(k.sana);
      expect(onnistui(k, k.sana, false)).toBe(true);
      expect(onnistui(k, '', false)).toBe(false);
    }
    for (const [sana, vihje] of SANAT) expect(sana.length >= 7 && sana.length <= 12 && vihje.length < 60, sana).toBe(true);
    for (const viesti of VIESTIT) {
      // tietokannan säännöt hyväksyvät enintään 60 merkkiä
      expect(viesti.length, viesti).toBeLessThanOrEqual(58);
      const k: Koe = { laji: 'viesti', viesti, virheita: 3 };
      expect(onnistui(k, viesti.toLowerCase().replace(/[.,]/g, ''), false)).toBe(true);
      expect(onnistui(k, viesti.replace('i', 'o'), false)).toBe(true);
      expect(onnistui(k, viesti.split(' ').slice(1).join(' '), false), viesti).toBe(false);
    }
  });

  it('lapsille ei tule luettavia leikkejä, eikä sama leikki toistu ennen kuin kaikki on nähty', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const rng = createRng({ rngState: seed });
      const kaytetyt: string[] = [];
      const lajit = Array.from({ length: 26 }, () => uusiKoe(rng, kaytetyt, tilanne(true)).laji);
      for (const x of lajit) expect(LASTEN_KOKEET).toContain(x);
      expect(new Set(lajit.slice(0, LASTEN_KOKEET.length)).size).toBe(LASTEN_KOKEET.length);
      lajit.forEach((x, i) => i && expect(x).not.toBe(lajit[i - 1]));
    }
    expect(LASTEN_KOKEET).toHaveLength(12);
    expect(KOKEET).toHaveLength(16);
  });

  it('ovi on lukossa huoneiden ajan ja loppujuoksussa oikea valinta on askel eteenpäin', () => {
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
    const sopivia = (t: string) => {
      const s = tila(g);
      return s.aiheet[s.juoksu][t === 'lapset' ? 'kids' : 'adults'].oikein.slice(0, t === karki ? 2 : 3).filter(Boolean).length;
    };
    expect(g.phase!.view.kids).not.toHaveProperty('oikein');
    if (karki) expect(validateInput(g, `${karki}0`, 4).ok).toBe(false);
    g = laita(g, mask);
    for (const t of Object.keys(pos)) expect((g.phase!.view.pos as Record<string, number>)[t]).toBe(Math.min(maali(4), pos[t] + sopivia(t)));

    // väärät valinnat vievät taaksepäin, mutta eivät lähtöruudun ohi
    g = asti(kummitus(3), 'l-juoksu');
    const ennen = g.phase!.view.pos as Record<string, number>;
    g = laita(g, (u) => mask(u) ^ (u.startsWith(karki ?? '-') ? 3 : 7));
    for (const t of Object.keys(ennen)) expect((g.phase!.view.pos as Record<string, number>)[t]).toBe(Math.max(0, ennen[t] - ((t === karki ? 2 : 3) - sopivia(t))));
  });

  it('loppujuoksussa väärä valinta maksaa askeleen, joten kaiken valitseminen ei kannata', () => {
    const a = { oikein: [true, false, false] };
    expect([0, 1, 2, 3, 6, 7].map((x) => juoksuaskeleet(a, x, 3))).toEqual([0, 1, -1, 0, -2, -1]);
    expect(juoksuaskeleet(a, undefined, 3)).toBe(0);
    let aikuiset = 0;
    let lapset = 0;
    const N = 400;
    for (let seed = 1; seed <= N; seed++) for (const { kids, adults } of juoksuaiheet(createRng({ rngState: seed }), 1)) {
      aikuiset += juoksuaskeleet(adults, 7, 3);
      lapset += juoksuaskeleet(kids, 7, 3);
    }
    expect(aikuiset / N).toBeLessThan(0.4);
    expect(lapset / N).toBeLessThan(0.45);
  });

  it('loppujuoksu kestää monta kierrosta eikä kärki voita aina', () => {
    let kierroksia = 0;
    let ulkona = 0;
    let karkiVoitti = 0;
    const N = 120;
    for (let seed = 1; seed <= N; seed++) {
      const nakymat = loppuun(kummitus(seed), botit).nahty.map((x) => x.phase?.view).filter((v) => v?.pos) as Record<string, any>[];
      const eka = nakymat.find((v) => v.kind === 'l-juoksu')!;
      const loppu = nakymat.at(-1)!;
      kierroksia += Math.max(...nakymat.map((v) => v.kierros ?? 0));
      if (loppu.ulkona) ulkona++;
      if (loppu.voittajat.includes(Object.keys(eka.pos).sort((a, b) => eka.pos[b] - eka.pos[a])[0])) karkiVoitti++;
    }
    console.log('loppujuoksu: kierroksia', kierroksia / N, 'ulos', ulkona / N, 'kärki voitti', karkiVoitti / N);
    expect(kierroksia / N).toBeGreaterThan(3.5);
    expect(kierroksia / N).toBeLessThan(7);
    expect(ulkona / N).toBeGreaterThan(0.75);
    expect(karkiVoitti / N).toBeLessThan(0.85);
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
