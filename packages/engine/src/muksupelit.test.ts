import { describe, expect, it } from 'vitest';
import { advance, APINOI_KUVIA, APINOITAVAT, apinoiKuvat, createGame, createRng, esityksia, expectedResponders, HIIRI_ALKU_MS, hiiriKesto, hiiriTaso, removePlayer, teeHiiriKierros, validateInput, type GameState, type LeiriModeId } from './index.ts';
import { asti, laita, loppuun, pack, pelaajat } from './testiapu.ts';

const uusi = (mode: LeiriModeId, l: number[], seed = 3, count = 6) => createGame({ seed, plan: [{ mode, count }], pack, players: pelaajat(l), yksin: true });
const tila = (g: GameState) => g.modeState as any;
const nakyma = (g: GameState) => g.phase!.view as any;
const anna = (g: GameState, x: Record<string, unknown>) => advance(g, Object.fromEntries(Object.entries(x).map(([u, value]) => [u, { value, ms: 0 }])));

describe('Missä hiiri?', () => {
  it('liikkeitä seuraamalla päätyy oikean mukin luo', () => {
    for (let seed = 1; seed < 200; seed++) {
      const taso = seed % 6;
      const k = teeHiiriKierros(createRng({ rngState: seed }), taso, false);
      // mukit paikoillaan: joka paikassa on mukin tunnus, ja hiiri kulkee mukinsa mukana
      const mukit = Array.from({ length: k.mukeja }, (_, i) => i);
      const alla: Record<string, number> = { hiiri: mukit[k.alku.hiiri!], ...(k.alku.pipari !== undefined ? { pipari: mukit[k.alku.pipari] } : {}) };
      for (const { t, a, b } of k.liikkeet) {
        expect(a).not.toBe(b);
        if (t === 'vaihto') [mukit[a], mukit[b]] = [mukit[b], mukit[a]];
        else {
          expect(mukit[a]).toBe(alla.hiiri);
          expect(mukit[b]).not.toBe(alla.pipari);
          alla.hiiri = mukit[b];
        }
      }
      expect(mukit.indexOf(alla.hiiri)).toBe(k.loppu.hiiri);
      if (k.alku.pipari !== undefined) expect(mukit.indexOf(alla.pipari)).toBe(k.loppu.pipari);
      expect(k.loppu.hiiri).not.toBe(k.loppu.pipari);
      expect(k.loppu[k.kysymys]).toBeTypeOf('number');
      expect(k.liikkeet.filter((x) => x.t === 'juoksu')).toHaveLength(taso === 3 || taso === 5 ? 1 : 0);
      expect(hiiriKesto(k)).toBeLessThan(15_000);
    }
  });
  it('aina alkaa helposta ja vaikeutuu; lapsen kanssa liike on rauhallisempi', () => {
    expect(Array.from({ length: 6 }, (_, i) => hiiriTaso(i, 6))).toEqual([0, 1, 2, 3, 4, 5]);
    expect(Array.from({ length: 3 }, (_, i) => hiiriTaso(i, 3))).toEqual([0, 3, 5]);
    for (let i = 0; i < 30; i++) expect(hiiriTaso(i, 30)).toBeLessThan(6);
    expect(teeHiiriKierros(createRng({ rngState: 1 }), 0, true).ms).toBeGreaterThan(teeHiiriKierros(createRng({ rngState: 1 }), 0, false).ms);
  });
  it('liikkeen aikana ei vastata, ja arvausnäkymä ei paljasta paikkaa', () => {
    let g = asti(uusi('hiiri', [1, 1]), 'l-hiiri-sekoitus');
    expect(g.phase!.input).toBeNull();
    expect(g.phase!.durationMs).toBeGreaterThan(HIIRI_ALKU_MS);
    g = advance(g, {});
    expect(nakyma(g).kind).toBe('l-hiiri-arvaus');
    expect(expectedResponders(g)).toHaveLength(2);
    expect(nakyma(g).loppu ?? nakyma(g).liikkeet ?? nakyma(g).alku).toBeUndefined();
    const u = expectedResponders(g)[0];
    expect([0, 2, 3, -1, '0'].map((x) => validateInput(g, u, x).ok)).toEqual([true, true, false, false, false]);
  });
  it('oikeasta 100 pistettä, väärästä ei mitään', () => {
    let g = asti(uusi('hiiri', [1, 1]), 'l-hiiri-arvaus');
    const [a, b] = expectedResponders(g);
    const oikea = tila(g).k.loppu.hiiri;
    g = anna(g, { [a]: oikea, [b]: (oikea + 1) % 3 });
    expect(nakyma(g)).toMatchObject({ kind: 'l-hiiri-tulos', loppu: { hiiri: oikea } });
    expect([g.omat?.[a] ?? 0, g.omat?.[b] ?? 0]).toEqual([100, 0]);
  });
  it('lapselta karsitaan yksi väärä muki, kun mukeja on vähintään neljä', () => {
    let g = uusi('hiiri', [1, 1], 3, 6);
    const lapsi = Object.keys(g.players).find((u) => u.startsWith('lapset'))!;
    for (let i = 0; i < 6; i++) {
      g = asti(g, 'l-hiiri-arvaus');
      const { mukeja, loppu, kysymys } = tila(g).k;
      const pois = (g.phase!.secrets![lapsi] as any).pois;
      if (mukeja < 4) expect(pois).toBeUndefined();
      else {
        expect(pois).not.toBe(loppu[kysymys]);
        expect(validateInput(g, lapsi, pois).ok).toBe(false);
      }
      for (const [u, x] of Object.entries(g.phase!.secrets!)) if (u !== lapsi) expect(x).toEqual({});
      g = laita(g, () => loppu[kysymys]);
    }
  });
});

describe('Apinoi!', () => {
  it('kuvat ovat eri kuvia ja harhoissa on aina samaa lajia', () => {
    expect(new Set(APINOITAVAT.map((x) => x.id)).size).toBe(APINOITAVAT.length);
    expect(new Set(APINOITAVAT.map((x) => x.n)).size).toBe(APINOITAVAT.length);
    for (const x of APINOITAVAT) {
      const k = apinoiKuvat(createRng({ rngState: 5 }), x.id);
      expect(new Set(k).size).toBe(APINOI_KUVIA);
      expect(k).toContain(x.id);
      expect(APINOITAVAT.filter((y) => k.includes(y.id) && y.r === x.r)).toHaveLength(3);
    }
  });
  it('jokainen esittää yhtä monta kertaa, eikä sama kuva toistu', () => {
    expect([2, 3, 4, 5, 9].map(esityksia)).toEqual([6, 6, 8, 5, 9]);
    for (const l of [[1, 1], [1, 1, 1], [2, 2], [3, 3, 3]]) {
      const { g, nahty } = loppuun(uusi('apinoi', l));
      const esitykset = nahty.filter((x) => x.phase?.view.kind === 'l-apinoi-tulos').map(nakyma);
      const n = Object.keys(g.players).map((u) => esitykset.filter((x) => x.uid === u).length);
      expect(new Set(n).size).toBe(1);
      expect(esitykset).toHaveLength(esityksia(n.length));
      expect(new Set(esitykset.map((x) => x.oikea)).size).toBe(esitykset.length);
    }
  });
  it('vain esittäjä näkee valittavat ja oikean kuvan', () => {
    let g = asti(uusi('apinoi', [1, 1, 1]), 'l-apinoi-valinta');
    const e = nakyma(g).uid as string;
    expect(expectedResponders(g)).toEqual([e]);
    expect(Object.keys(g.phase!.secrets!)).toEqual([e]);
    const [x] = (g.phase!.secrets![e] as any).kuvat;
    expect(validateInput(g, e, 'ei-ole').ok).toBe(false);
    g = anna(g, { [e]: x });
    expect(nakyma(g)).toMatchObject({ kind: 'l-apinoi-esitys', uid: e });
    expect(nakyma(g).oikea).toBeUndefined();
    expect(nakyma(g).kuvat).toContain(x);
    expect(Object.keys(g.phase!.secrets!)).toEqual([e]);
    expect(expectedResponders(g)).not.toContain(e);
  });
  it('puolet arvaajista riittää, ja tulos on yhteinen', () => {
    let g = asti(uusi('apinoi', [1, 1, 1]), 'l-apinoi-esitys');
    const [a, b] = expectedResponders(g);
    const { oikea, kuvat } = tila(g);
    const vaara = kuvat.find((x: string) => x !== oikea);
    g = anna(g, { [a]: oikea, [b]: vaara });
    expect(nakyma(g)).toMatchObject({ kind: 'l-apinoi-tulos', oikea, osui: [a], onnistui: true });
    g = laita(asti(advance(g, {}), 'l-apinoi-esitys'), () => 'x');
    expect(nakyma(g).onnistui).toBe(false);
  });
  it('ohitettu esitys ei ole epäonnistuminen, ja esittäjän poistuminen siirtää vuoron', () => {
    let g = asti(uusi('apinoi', [1, 1, 1]), 'l-apinoi-esitys');
    g = advance(g, {});
    expect(tila(g)).toMatchObject({ pelattu: 0, onnistui: 0 });
    g = asti(g, 'l-apinoi-valinta');
    const e = nakyma(g).uid;
    g = advance(removePlayer(g, e), {});
    expect(nakyma(g).kind).toBe('l-apinoi-valinta');
    expect(nakyma(g).uid).not.toBe(e);
  });
});
