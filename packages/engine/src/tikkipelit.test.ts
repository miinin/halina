import { describe, expect, it } from 'vitest';
import { advance, arvoSyvat, createGame, createRng, ehdonTila, expectedResponders, isPhaseComplete, MODES, pakka, rematch, removePlayer, sallitut, SYVAT_TEHTAVAT, tehtavanVaikeus, tehtavienTila, TIKKIMATKAT, TIKKIPOYTA, tikinVoittaja, validateInput, vihjeeksi, type Ehto, type GameState, type Tehtava, type Tikki } from './index.ts';
import { asti, botit, loppuun, pack, pelaajat } from './testiapu.ts';

const uusi = (mode: 'kuutamo' | 'syvyys' = 'kuutamo', l = [2, 1, 1], lisa: object = {}) => createGame({ seed: 5, plan: [{ mode, count: 2 }], pack, players: pelaajat(l), yksin: true, ...lisa });
const tila = (g: GameState) => g.modeState as any;
const nakyma = (g: GameState) => g.phase!.view as any;
const anna = (g: GameState, x: Record<string, unknown>) => advance(g, Object.fromEntries(Object.entries(x).map(([u, value]) => [u, { value, ms: 0 }])));
/** Tikit muodossa [voittaja, kortit...]: kortit lyövät a, b ja c järjestyksessä. */
const tikit = (...x: [string, ...string[]][]): Tikki[] => x.map(([voittaja, ...k]) => ({ voittaja, kortit: k.map((kortti, i) => ({ uid: 'abc'[i], kortti })) }));
const ehto = (e: Ehto, t: Tikki[], jaljella: number, uid = 'a') => ehdonTila(e, uid, { tikit: t, jaljella, kapteeni: 'b', uids: ['a', 'b', 'c'] });

describe('tikkipelien kortit', () => {
  it('pakka, väripakko ja tikin voittaja', () => {
    expect(pakka(4)).toHaveLength(40);
    expect(pakka(7)).toHaveLength(50);
    expect(new Set(pakka(6)).size).toBe(50);
    const p = [{ uid: 'a', kortti: 'p4' }, { uid: 'b', kortti: 's9' }];
    expect(sallitut(['s1', 'p2', 'x3'], p)).toEqual(['p2']);
    expect(sallitut(['s1', 'x3'], p)).toEqual(['s1', 'x3']);
    expect(tikinVoittaja(p)).toBe('a');
    expect(tikinVoittaja([...p, { uid: 'c', kortti: 'x1' }])).toBe('c');
  });

  it('vihjeeksi kelpaa vain värinsä suurin, pienin tai ainoa, ei koskaan valtti', () => {
    expect(vihjeeksi(['s1', 's4', 's7', 'p5', 'x4'])).toEqual([{ kortti: 's1', merkki: 'pienin' }, { kortti: 's7', merkki: 'suurin' }, { kortti: 'p5', merkki: 'ainoa' }]);
  });
});

describe('Syvissä vesissä: ehdot', () => {
  const yksi = tikit(['a', 's9', 's1', 's2']);
  it('kortin voittaminen ratkeaa heti kumpaankin suuntaan', () => {
    expect(ehto({ t: 'kortit', kortit: ['s1'] }, yksi, 5)).toBe('tehty');
    expect(ehto({ t: 'kortit', kortit: ['s1'] }, yksi, 5, 'b')).toBe('pieleen');
    expect(ehto({ t: 'kortit', kortit: ['s1', 'p3'] }, yksi, 5)).toBe('auki');
  });
  it('kiellot onnistuvat vasta lopussa', () => {
    expect(ehto({ t: 'eimaata', maat: ['s'] }, yksi, 5)).toBe('pieleen');
    expect(ehto({ t: 'eimaata', maat: ['p'] }, yksi, 5)).toBe('auki');
    expect(ehto({ t: 'eimaata', maat: ['p'] }, yksi, 0)).toBe('tehty');
    expect(ehto({ t: 'einumeroa', n: 9 }, yksi, 3)).toBe('pieleen');
    expect(ehto({ t: 'eiputkea' }, [...yksi, ...yksi], 3)).toBe('pieleen');
  });
  it('tikkien määrä huomaa mahdottoman ajoissa', () => {
    expect(ehto({ t: 'tasan', n: 0 }, yksi, 5)).toBe('pieleen');
    expect(ehto({ t: 'tasan', n: 3 }, yksi, 1)).toBe('pieleen');
    expect(ehto({ t: 'tasan', n: 1 }, yksi, 0)).toBe('tehty');
    expect(ehto({ t: 'eniten' }, yksi, 1)).toBe('auki');
    expect(ehto({ t: 'eniten' }, [...yksi, ...yksi], 1)).toBe('tehty');
    expect(ehto({ t: 'kapteeni', suhde: 'enemman' }, [...yksi, ...yksi], 1)).toBe('tehty');
    expect(ehto({ t: 'kapteeni', suhde: 'sama' }, [...yksi, ...yksi], 1)).toBe('pieleen');
    expect(ehto({ t: 'vahiten' }, [], 1)).toBe('pieleen');
  });
  it('ensimmäinen, viimeinen ja putki', () => {
    expect(ehto({ t: 'eka' }, yksi, 5)).toBe('tehty');
    expect(ehto({ t: 'eka' }, yksi, 5, 'c')).toBe('pieleen');
    expect(ehto({ t: 'vika' }, yksi, 1)).toBe('auki');
    expect(ehto({ t: 'vainvika' }, yksi, 1)).toBe('pieleen');
    expect(ehto({ t: 'vainvika' }, yksi, 0)).toBe('tehty');
    expect(ehto({ t: 'putki', n: 3 }, yksi, 1)).toBe('pieleen');
    expect(ehto({ t: 'putki', n: 2 }, [...yksi, ...yksi], 1)).toBe('tehty');
    expect(ehto({ t: 'eialkua', n: 2 }, yksi, 5, 'b')).toBe('auki');
  });
  it('numerolla voittaminen vaatii oman kortin ja valtti ei kelpaa', () => {
    expect(ehto({ t: 'numerolla', n: 9 }, yksi, 2)).toBe('tehty');
    expect(ehto({ t: 'numerolla', n: 2 }, yksi, 2)).toBe('auki');
    expect(ehto({ t: 'numerolla', n: 2 }, tikit(['a', 'x2', 's1', 's2']), 0)).toBe('pieleen');
  });
  it('lopussa jokainen ehto on ratkennut', () => {
    const r = createRng({ rngState: 4 });
    for (let k = 0; k < 40; k++)
      for (const x of Object.values(SYVAT_TEHTAVAT)) {
        const p = r.shuffle(pakka(3));
        const t = Array.from({ length: 13 }, (_, i) => tikit([r.pick(['a', 'b', 'c']), ...p.slice(i * 3, i * 3 + 3)] as [string, ...string[]])[0]);
        const e = x.tee(r, ['s', 'p', 'k', 'v']);
        const loppu = ehto(e, t, 0);
        expect(loppu).not.toBe('auki');
        // kerran ratkennut ei enää muutu
        let ed = 'auki';
        for (let i = 0; i <= 13; i++) {
          const nyt = ehto(e, t.slice(0, i), 13 - i);
          if (ed !== 'auki') expect(nyt, JSON.stringify(e)).toBe(ed);
          ed = nyt;
        }
        expect(ed).toBe(loppu);
      }
  });
  it('tehtävien vaikeudet ovat yhteensä täsmälleen matkan verran', () => {
    for (const n of [3, 4, 5, 6, 7]) for (const m of TIKKIMATKAT.syvyys) for (let seed = 1; seed < 20; seed++) {
      const t = arvoSyvat(createRng({ rngState: seed }), n, m.n);
      expect(t.reduce((a, x) => a + tehtavanVaikeus(x.id, n), 0)).toBe(m.n);
    }
  });
});

describe('Kuutamokeikka: järjestys', () => {
  const t = (kortti: string, jarjestys?: number): Tehtava => ({ id: kortti, ehto: { t: 'kortit', kortit: [kortti] }, uid: 'a', tila: 'auki', ...(jarjestys !== undefined ? { jarjestys } : {}) });
  const katso = (teht: Tehtava[], x: Tikki[]) => tehtavienTila(teht, { tikit: x, jaljella: 9, kapteeni: 'a', uids: ['a', 'b', 'c'] });
  const s = tikit(['a', 's9', 's1', 's2']);
  const p = tikit(['a', 'p9', 'p1', 'p2']);
  it('numeroitu tehtävä täytetään vuorollaan', () => {
    expect(katso([t('s1', 1), t('p1', 2)], s)).toEqual(['tehty', 'auki']);
    expect(katso([t('s1', 1), t('p1', 2)], p)).toEqual(['pieleen', 'pieleen']);
    expect(katso([t('s1', 1), t('p1', 2)], [...s, ...p])).toEqual(['tehty', 'tehty']);
    expect(katso([t('s1', 1), t('s2', 2)], s)).toEqual(['tehty', 'tehty']);
  });
  it('viimeiseksi merkitty ei saa täyttyä aiemmin', () => {
    expect(katso([t('s1', 0), t('p1')], s)).toEqual(['pieleen', 'auki']);
    expect(katso([t('s1', 0), t('p1')], p)).toEqual(['auki', 'tehty']);
    expect(katso([t('s1', 0), t('p1')], [...p, ...s])).toEqual(['tehty', 'tehty']);
  });
});

describe('tikkipelien kulku', () => {
  it('kortit jaetaan tasan, kapteenilla on suurin valtti ja kädet ovat salaisia', () => {
    const g = asti(uusi(), 'l-tikki-matka');
    const s = tila(g);
    expect(Object.values(s.kadet).map((x: any) => x.length)).toEqual([10, 10, 10, 10]);
    expect(s.kadet[s.kapteeni]).toContain('x4');
    expect(nakyma(g).kadet).toBeUndefined();
    for (const u of s.istuvat) expect(g.phase!.secrets![u].kortit).toEqual(s.kadet[u]);
  });

  it('kapteeni valitsee ensin ja vain vuorossa oleva saa lyödä', () => {
    let g = asti(uusi(), 'l-tikki-valinta');
    const kapteeni = tila(g).kapteeni;
    expect(expectedResponders(g)).toEqual([kapteeni]);
    expect(validateInput(g, kapteeni, 'ohi').ok).toBe(false);
    g = asti(anna(g, { [kapteeni]: tila(g).tehtavat[0].id }), 'l-tikki-peli');
    const s = tila(g);
    expect(s.vuoro).toBe(kapteeni);
    const muu = s.istuvat.find((u: string) => u !== kapteeni);
    expect(validateInput(g, muu, s.kadet[muu][0]).ok).toBe(false);
    expect(validateInput(g, kapteeni, s.kadet[kapteeni][0]).ok).toBe(true);
    expect(isPhaseComplete(g, { [kapteeni]: s.kadet[kapteeni][0] })).toBe(true);
  });

  it('vihjeen voi antaa vain tikkien välissä, kerran matkassa, ja se katoaa, kun kortti pelataan', () => {
    let g = asti(uusi(), 'l-tikki-valmis');
    const u = tila(g).istuvat.find((x: string) => x !== tila(g).kapteeni && vihjeeksi(tila(g).kadet[x]).length > 1);
    const [v, toinen] = vihjeeksi(tila(g).kadet[u]);
    g = anna(g, { [u]: `?${v.kortti}` });
    expect(nakyma(g).vihjeet[u]).toEqual([v]);
    expect(nakyma(g).vihjeita[u]).toBe(0);
    expect(validateInput(g, u, `?${toinen.kortti}`).ok).toBe(false);
    // tikki on alkanut: kukaan ei saa enää vihjata
    g = anna(g, botitArvot(g));
    for (const x of tila(g).istuvat) expect(g.phase!.secrets![x].vihjeeksi).toEqual([]);
    for (let i = 0; i < 80 && tila(g).kadet[u]?.includes(v.kortti) && nakyma(g).kind !== 'l-tikki-tulos'; i++) g = advance(g, g.phase!.input ? botit(g) : {});
    if (!tila(g).kadet[u].includes(v.kortti)) expect(nakyma(g).vihjeet[u]).toEqual([]);
  });

  it('rätisevä radio ei kerro vihjeen merkitystä ja hiljainen radio ei päästä vihjeitä', () => {
    const matka = (taso: number) => createGame({ seed: 8, plan: [{ mode: 'kuutamo', count: 1 }], pack, players: pelaajat([2, 1, 1]), yksin: true, tasot: { kuutamo: taso } });
    const g = asti(matka(5), 'l-tikki-valmis');
    const u = tila(g).istuvat.find((x: string) => vihjeeksi(tila(g).kadet[x]).length);
    const [v] = vihjeeksi(tila(g).kadet[u]);
    const h = anna(g, { [u]: `?${v.kortti}` });
    expect(nakyma(h).vihjeet[u]).toEqual([{ kortti: v.kortti, merkki: null }]);
    const hiljaa = asti(matka(15), 'l-tikki-valmis');
    for (const x of tila(hiljaa).istuvat) expect(hiljaa.phase!.secrets![x].vihjeeksi).toEqual([]);
  });

  it('epäonnistuneen matkan uusinnassa on lisävihje ja onnistunut vie seuraavalle', () => {
    let g = asti(uusi(), 'l-tikki-peli');
    const pakota = (x: GameState, t: string) => {
      const y = structuredClone(x);
      tila(y).stage = 'tikki';
      tila(y).tehtavat.forEach((z: any) => (z.tila = t));
      y.phase = { ...y.phase!, name: 'tikki', input: null };
      return advance(y);
    };
    const huti = pakota(g, 'pieleen');
    expect(nakyma(huti)).toMatchObject({ kind: 'l-tikki-tulos', lapi: false, onnistui: 0 });
    expect(nakyma(advance(huti))).toMatchObject({ kind: 'l-tikki-matka', taso: 1, uusinta: true });
    expect(new Set(Object.values(nakyma(advance(huti)).vihjeita))).toEqual(new Set([2]));
    g = pakota(g, 'tehty');
    expect(nakyma(g)).toMatchObject({ lapi: true, onnistui: 1, taso: 1 });
    expect(nakyma(advance(g))).toMatchObject({ taso: 2, uusinta: false });
    expect(g.stats.tasot).toEqual({ kuutamo: 2 });
    // seuraava peli kysyy, jatketaanko
    const uusinta = asti(rematch(g, pack), 'l-tikki-jatko');
    expect(nakyma(uusinta).taso).toBe(2);
    const kaikki = (x: boolean) => anna(uusinta, Object.fromEntries(expectedResponders(uusinta).map((u) => [u, x])));
    expect(nakyma(kaikki(true)).taso).toBe(2);
    expect(nakyma(kaikki(false)).taso).toBe(1);
  });

  it('isossa porukassa pöydässä on seitsemän ja vuorot kiertävät', () => {
    let g = asti(uusi('kuutamo', [3, 3, 4]), 'l-tikki-tulos');
    const eka: string[] = nakyma(g).istuvat;
    expect(eka).toHaveLength(TIKKIPOYTA);
    g = asti(advance(g), 'l-tikki-matka');
    for (const u of Object.keys(g.players).filter((x) => !eka.includes(x))) expect(nakyma(g).istuvat).toContain(u);
  });

  it('lähtijän takia matka jaetaan uudestaan eikä yritystä lasketa', () => {
    const g = asti(uusi('syvyys', [2, 2, 1]), 'l-tikki-peli');
    const pois = tila(g).istuvat.find((u: string) => u !== tila(g).vuoro);
    const h = advance(removePlayer(g, pois), {});
    expect(nakyma(h)).toMatchObject({ kind: 'l-tikki-matka', i: 0 });
    expect(nakyma(h).istuvat).not.toContain(pois);
  });

  it.each([3, 4, 5, 6, 7, 9])('%i pelaajaa: kumpikin peli loppuun asti', (n) => {
    for (const mode of ['kuutamo', 'syvyys'] as const) for (const taso of [1, 15]) {
      const { g, nahty } = loppuun(createGame({ seed: n + taso, plan: [{ mode, count: 2 }], pack, players: pelaajat([n]), yksin: true, tasot: { [mode]: taso } }));
      expect(g.stage).toBe('podium');
      expect(g.yhteiset).toMatchObject([{ mode, max: 2 }]);
      for (const x of nahty) if (x.phase?.view.kind === 'l-tikki-peli') expect(JSON.stringify(x.phase.view)).not.toContain('"kadet"');
    }
  });
  it('kahdestaan ei voi pelata', () => expect(MODES.kuutamo.minPlayers).toBe(3));
});
const botitArvot = (g: GameState) => Object.fromEntries(Object.entries(botit(g)).filter(([, x]) => x.value !== null).map(([u, x]) => [u, x.value]));
