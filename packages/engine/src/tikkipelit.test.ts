import { describe, expect, it } from 'vitest';
import { advance, arvoSyvat, createGame, createRng, ehdonTila, expectedResponders, isPhaseComplete, matkaOf, matkanMaara, MODES, pakka, rematch, removePlayer, sallitut, SYVAT_TEHTAVAT, tehtavanVaikeus, tehtavienTila, TIKKIMATKAT, TIKKIPOYTA, tikinVoittaja, validateInput, valitseMatka, voiOnnistua, vihjeeksi, type Ehto, type GameState, type Tehtava, type Tikki } from './index.ts';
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
        const e = x.tee(r, ['s', 'p', 'k', 'v'], 3);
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
      const summa = matkanMaara('syvyys', m, n);
      const t = arvoSyvat(createRng({ rngState: seed }), n, summa, m.lajit);
      expect(t.reduce((a, x) => a + tehtavanVaikeus(x.id, n), 0), `${m.nimi} ${n}`).toBe(summa);
      expect(t.length).toBeLessThanOrEqual(6);
      if (m.lajit) expect(t.every((x) => m.lajit!.includes(x.id))).toBe(true);
    }
  });
});

describe('uudet ehdot', () => {
  const t = tikit(['a', 's7', 's5', 's2'], ['b', 's3', 'x1', 'p9'], ['a', 'p6', 'p4', 'p8']);
  const e = (x: Ehto, n = 0, uid = 'a', y = t) => ehto(x, y, n, uid);
  it('tikin sisältö', () => {
    expect(e({ t: 'vieda', n: 5, milla: 7 }, 3)).toBe('tehty');
    expect(e({ t: 'vieda', n: 2, milla: 5 }, 3)).toBe('auki');
    expect(e({ t: 'summa', max: 14 }, 3)).toBe('tehty');
    expect(e({ t: 'summa', max: 13 }, 3)).toBe('auki');
    expect(e({ t: 'summa', min: 18 }, 3)).toBe('tehty');
    expect(e({ t: 'pariton', pariton: false }, 3)).toBe('tehty');
    expect(e({ t: 'pariton', pariton: true }, 0)).toBe('pieleen');
    expect(e({ t: 'isot', raja: 3 }, 3)).toBe('tehty');
    expect(e({ t: 'valtilla', kortti: 'p9' }, 3, 'b')).toBe('tehty');
    expect(e({ t: 'valtilla', kortti: 'p9' }, 3)).toBe('pieleen');
  });
  it('värien ja numeroiden tarkat määrät', () => {
    expect(e({ t: 'tasanmaata', maat: ['s', 'p'], n: 3 })).toBe('tehty');
    expect(e({ t: 'tasanmaata', maat: ['s'], n: 2 }, 3)).toBe('pieleen');
    expect(e({ t: 'samaverran', a: 's', b: 'p' })).toBe('tehty');
    expect(e({ t: 'samaverran', a: 'k', b: 'v' })).toBe('pieleen');
    expect(e({ t: 'kaikkimaata', maa: 'p' }, 3)).toBe('pieleen');
    expect(e({ t: 'einumeroita', ns: [8, 9] }, 3)).toBe('pieleen');
    expect(e({ t: 'vainvaltti', n: 1 }, 0, 'b')).toBe('tehty');
    expect(e({ t: 'vainvaltti', n: 1 }, 3)).toBe('pieleen');
  });
  it('tikkien järjestys', () => {
    expect(e({ t: 'alku', n: 2 }, 3)).toBe('pieleen');
    expect(e({ t: 'tasanputki', n: 2 }, 3)).toBe('pieleen');
    expect(e({ t: 'tasanputki', n: 1 }, 0, 'b')).toBe('tehty');
    expect(e({ t: 'vikassa', kortti: 'p4' })).toBe('tehty');
    expect(e({ t: 'vikassa', kortti: 'p4' }, 1)).toBe('pieleen');
    expect(e({ t: 'vainreunat' })).toBe('tehty');
    expect(e({ t: 'yksivarilla' }, 0, 'b')).toBe('pieleen');
    expect(e({ t: 'eialoita', maat: ['p'] }, 3)).toBe('pieleen');
  });
  it('koko porukan yhteiset', () => {
    expect(e({ t: 'voittokortti', n: 7, kpl: 1 }, 3, '')).toBe('tehty');
    expect(e({ t: 'eivoittoa', n: 9 }, 0, '')).toBe('tehty');
    expect(e({ t: 'eivoittoa', n: 7 }, 3, '')).toBe('pieleen');
    const v = (...x: string[]) => x.map((k) => tikit(['a', k, 's1', 's2'])[0]);
    expect(e({ t: 'valtitvoittavat', jarjestyksessa: true }, 3, '', v('x2', 'x3', 'x4'))).toBe('tehty');
    expect(e({ t: 'valtitvoittavat', jarjestyksessa: true }, 3, '', v('x3'))).toBe('pieleen');
    expect(e({ t: 'valtitvoittavat', jarjestyksessa: false }, 3, '', v('x3', 'x4'))).toBe('auki');
    expect(e({ t: 'valtitvoittavat', jarjestyksessa: false }, 3, '', tikit(['b', 'x2', 'x3', 's1']))).toBe('pieleen');
    expect(e({ t: 'tasaisesti' }, 1, '', v('s9', 'p9'))).toBe('auki');
    expect(e({ t: 'tasaisesti' }, 1, '', v('s9', 'p9', 'k9'))).toBe('pieleen');
  });
  it('samaa korttia ei pyydetä kahdesti eikä viimeistä tikkiä kahdelta', () => {
    for (let seed = 1; seed < 200; seed++) {
      const x = arvoSyvat(createRng({ rngState: seed }), 4, 13).map((y) => y.ehto);
      const k = x.flatMap((y) => (y.t === 'kortit' ? y.kortit : 'kortti' in y ? [y.kortti] : []));
      expect(new Set(k).size).toBe(k.length);
      expect(x.filter((y) => ['vika', 'ekajavika', 'vainvika', 'vikassa'].includes(y.t)).length).toBeLessThan(2);
    }
  });
});

describe('matkat', () => {
  const matka = (mode: 'kuutamo' | 'syvyys', nimi: string, l = [2, 1, 1]) => {
    const taso = TIKKIMATKAT[mode].findIndex((x) => x.nimi === nimi) + 1;
    expect(taso).toBeGreaterThan(0);
    return createGame({ seed: 8, plan: [{ mode, count: 1 }], pack, players: pelaajat(l), yksin: true, tasot: { [mode]: taso } });
  };
  it('kummassakin on 50 erinimistä matkaa', () => {
    for (const x of Object.values(TIKKIMATKAT)) {
      expect(x).toHaveLength(50);
      expect(new Set(x.map((m) => m.nimi)).size).toBe(50);
      expect(new Set(x.map((m) => m.tarina)).size).toBe(50);
      for (const m of x) expect(m.tarina).not.toMatch(/, ja |\d/);
    }
    expect(matkaOf('kuutamo', 60)).toBe(TIKKIMATKAT.kuutamo[49]);
  });
  it('kapteeni jakaa tehtävät yksitellen ja erikoistehtävät eri pelaajille', () => {
    let g = asti(matka('kuutamo', 'Viimeinen silmukka'), 'l-tikki-valinta');
    const { kapteeni, istuvat } = tila(g);
    expect(expectedResponders(g)).toEqual([kapteeni]);
    const [a, b] = istuvat;
    expect(validateInput(g, kapteeni, tila(g).tehtavat[0].id).ok).toBe(false);
    g = anna(g, { [kapteeni]: `>${a}` });
    expect(tila(g).tehtavat.map((x: Tehtava) => x.uid)).toEqual([a, undefined]);
    expect(expectedResponders(g)).toEqual([kapteeni]);
    expect(validateInput(g, kapteeni, `>${a}`).ok).toBe(false);
    g = anna(g, { [kapteeni]: `>${b}` });
    expect(nakyma(g).kind).toBe('l-tikki-valmis');
    const h = asti(matka('kuutamo', 'Jäätyneet sormet'), 'l-tikki-valinta');
    const u: string = tila(h).istuvat[2];
    expect(new Set(tila(anna(h, { [tila(h).kapteeni]: `>${u}` })).tehtavat.map((x: Tehtava) => x.uid))).toEqual(new Set([u]));
  });
  it('yhteistä tehtävää ei valita', () => {
    const g = advance(asti(matka('kuutamo', 'Eväät tasan'), 'l-tikki-matka'));
    expect(nakyma(g).kind).toBe('l-tikki-valmis');
    expect(nakyma(g).tehtavat[0]).toMatchObject({ yhteinen: true });
  });
  it('kortit vaihtuvat kerran ja niiden määrä säilyy', () => {
    const g = asti(matka('kuutamo', 'Kuperkeikka'), 'l-tikki-vaihto');
    const s = tila(g);
    expect(Object.values(s.kadet).map((x: any) => x.length)).toEqual([9, 9, 9, 9]);
    expect(new Set(Object.values(s.kadet).flat()).size).toBe(36);
    for (const u of s.istuvat) {
      expect(s.kadet[u]).toContain(g.phase!.secrets![u].sai);
      expect(s.kadet[u]).not.toContain(g.phase!.secrets![u].antoi);
    }
    expect(JSON.stringify(g.phase!.view)).not.toContain('antoi');
    expect(nakyma(advance(g)).kind).toBe('l-tikki-peli');
  });
  it('yksi pelaaja jää ilman vihjeitä', () => {
    const g = asti(matka('kuutamo', 'Rikkinäinen mikrofoni'), 'l-tikki-valmis');
    const { mykka } = nakyma(g);
    expect(mykka).not.toBe(tila(g).kapteeni);
    expect(g.phase!.secrets![mykka].vihjeeksi).toEqual([]);
  });
  it('kello kuluu vain korttia odottaessa ja matka päättyy, kun aika loppuu', () => {
    let g = asti(matka('kuutamo', 'Kuukivien keruu'), 'l-tikki-peli');
    const koko = nakyma(g).kokoAika;
    expect(g.phase!.durationMs).toBe(koko);
    const u = tila(g).vuoro;
    const k = (g.phase!.secrets![u] as any).sallitut[0] as string;
    const h = advance(g, { [u]: { value: k, ms: 10_000 } });
    expect(Math.round(nakyma(h).aika)).toBe(koko - 10_000);
    g = advance(h, {});
    expect(nakyma(g)).toMatchObject({ kind: 'l-tikki-tulos', lapi: false, myohassa: true });
    expect(nakyma(advance(g))).toMatchObject({ kind: 'l-tikki-matka', uusinta: true });
  });
  it('ilman aikarajaa kello ei käy', () => expect(asti(uusi(), 'l-tikki-peli').phase!.durationMs).toBe(0));
  it.each([3, 4, 5, 6, 7])('%i pelaajaa: jokainen matka pelataan loppuun', (n) => {
    for (const mode of ['kuutamo', 'syvyys'] as const) for (const m of TIKKIMATKAT[mode]) {
      const { g, nahty } = loppuun(matka(mode, m.nimi, [n]));
      expect(g.stage, m.nimi).toBe('podium');
      const tulos = nahty.find((x) => x.phase?.view.kind === 'l-tikki-tulos')!;
      const teht = nakyma(tulos).tehtavat as Tehtava[];
      expect(teht.length, m.nimi).toBeGreaterThan(0);
      expect(teht.every((x) => x.uid || x.yhteinen), m.nimi).toBe(true);
      expect(nakyma(tulos).lapi || nakyma(tulos).myohassa || teht.some((x) => x.tila === 'pieleen'), m.nimi).toBe(true);
    }
  });
});

describe('Kuutamokeikka: järjestys', () => {
  it('nuolet täytetään järjestyksessä, mutta muita saa tehdä välissä', () => {
    const n = (kortti: string, ketju?: number): Tehtava => ({ id: kortti, ehto: { t: 'kortit', kortit: [kortti] }, uid: 'a', tila: 'auki', ...(ketju ? { ketju } : {}) });
    const tt = [n('s1', 1), n('p1', 2), n('k1')];
    const x = (...m: string[]) => tehtavienTila(tt, { tikit: m.flatMap((y) => tikit(['a', `${y}9`, `${y}1`, `${y}2`])), jaljella: 9, kapteeni: 'a', uids: ['a', 'b', 'c'] });
    expect(x('k', 's', 'p')).toEqual(['tehty', 'tehty', 'tehty']);
    expect(x('s', 'k')).toEqual(['tehty', 'auki', 'tehty']);
    expect(x('p')).toEqual(['auki', 'pieleen', 'auki']);
    expect(x('p', 's')[1]).toBe('pieleen');
  });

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

  it('vihje näkyy heti ennen tikkiä, sen voi antaa kerran ja se katoaa, kun kortti pelataan', () => {
    let g = asti(uusi(), 'l-tikki-valmis');
    const u = tila(g).istuvat.find((x: string) => x !== tila(g).kapteeni && vihjeeksi(tila(g).kadet[x]).length > 1);
    const [v, toinen] = vihjeeksi(tila(g).kadet[u]);
    g = anna(g, { [u]: `?${v.kortti}` });
    expect(nakyma(g).vihjeet[u]).toEqual([v]);
    expect(nakyma(g).vihjeita[u]).toBe(0);
    expect(validateInput(g, u, `?${toinen.kortti}`).ok).toBe(false);
    for (let i = 0; i < 80 && tila(g).kadet[u]?.includes(v.kortti) && nakyma(g).kind !== 'l-tikki-tulos'; i++) g = advance(g, g.phase!.input ? botit(g) : {});
    if (!tila(g).kadet[u].includes(v.kortti)) expect(nakyma(g).vihjeet[u]).toEqual([]);
  });

  it('kesken tikin annettu vihje odottaa tikin loppua eikä keskeytä vuoroa', () => {
    let g = asti(uusi(), 'l-tikki-peli');
    g = anna(g, botitArvot(g));
    expect(nakyma(g).poyta).toHaveLength(1);
    const vuoro = tila(g).vuoro;
    const u = tila(g).istuvat.find((x: string) => x !== vuoro && !tila(g).poyta.some((y: any) => y.uid === x) && vihjeeksi(tila(g).kadet[x]).length > 1);
    const [a, b] = vihjeeksi(tila(g).kadet[u]).slice(-2);
    expect(expectedResponders(g)).toContain(u);
    expect(isPhaseComplete(g, { [u]: `?${a.kortti}` })).toBe(false);
    const k = (g.phase!.secrets![vuoro] as any).sallitut[0];
    let h = anna(g, { [u]: `?${a.kortti}`, [vuoro]: k });
    expect(nakyma(h).poyta).toHaveLength(2);
    expect(nakyma(h).vihjeet[u]).toEqual([]);
    expect(h.phase!.secrets![u].odottaa).toBe(a.kortti);
    expect(JSON.stringify(h.phase!.view)).not.toContain('odottaa');
    // vihjeen voi vaihtaa ja perua: omalla vuorolla se ratkeaa heti
    while (tila(h).vuoro !== u) h = advance(h, botit(h));
    expect(isPhaseComplete(h, { [u]: '?' })).toBe(true);
    const peruttu = anna(h, { [u]: '?' });
    expect(nakyma(peruttu)).toMatchObject({ kind: 'l-tikki-peli', vuoro: u });
    expect(peruttu.phase!.secrets![u].odottaa).toBeUndefined();
    expect(validateInput(peruttu, u, '?').ok).toBe(false);
    h = anna(h, { [u]: `?${b.kortti}` });
    expect(h.phase!.secrets![u].odottaa).toBe(b.kortti);
    expect(nakyma(h).vihjeita[u]).toBe(1);
    // oma pelattu kortti vie vihjeen mukanaan, muuten se näkyy ennen seuraavaa tikkiä
    const sallitut = (h.phase!.secrets![u] as any).sallitut as string[];
    const muu = sallitut.find((x) => x !== b.kortti);
    h = anna(h, { [u]: muu ?? b.kortti });
    h = asti(h, 'l-tikki-ohi');
    expect(nakyma(h).vihjeet[u]).toEqual([]);
    h = advance(h);
    if (muu && nakyma(h).kind === 'l-tikki-peli') expect(nakyma(h).vihjeet[u].map((x: any) => x.kortti)).toEqual([b.kortti]);
    if (!muu) expect(h.phase!.secrets![u].odottaa).toBeUndefined();
  });
  it('odottava vihje ei pysäytä kelloa eikä nukkuvan puolesta lyömistä', () => {
    const g = asti(createGame({ seed: 8, plan: [{ mode: 'kuutamo', count: 1 }], pack, players: pelaajat([2, 1, 1]), yksin: true, tasot: { kuutamo: TIKKIMATKAT.kuutamo.findIndex((x) => x.aika) + 1 } }), 'l-tikki-peli');
    const h = anna(g, botitArvot(g));
    const u = tila(h).istuvat.find((x: string) => x !== tila(h).vuoro && vihjeeksi(tila(h).kadet[x]).length);
    const v = `?${vihjeeksi(tila(h).kadet[u])[0].kortti}`;
    expect(nakyma(anna(h, { [u]: v }))).toMatchObject({ kind: 'l-tikki-tulos', myohassa: true });
    const ilman = asti(uusi(), 'l-tikki-peli');
    const i = anna(ilman, botitArvot(ilman));
    const w = tila(i).istuvat.find((x: string) => x !== tila(i).vuoro && vihjeeksi(tila(i).kadet[x]).length);
    expect(nakyma(anna(i, { [w]: `?${vihjeeksi(tila(i).kadet[w])[0].kortti}` })).poyta).toHaveLength(2);
  });
  it('kun radio on kiinni, vihje odottaa radiota', () => {
    const taso = TIKKIMATKAT.kuutamo.findIndex((x) => x.radio === 2) + 1;
    let g = asti(createGame({ seed: 8, plan: [{ mode: 'kuutamo', count: 1 }], pack, players: pelaajat([2, 1, 1]), yksin: true, tasot: { kuutamo: taso } }), 'l-tikki-valmis');
    const u = tila(g).istuvat.find((x: string) => vihjeeksi(tila(g).kadet[x]).length);
    g = anna(g, { [u]: `?${vihjeeksi(tila(g).kadet[u])[0].kortti}` });
    expect(nakyma(g)).toMatchObject({ kind: 'l-tikki-peli', radioAuki: false });
    expect(nakyma(g).vihjeet[u]).toEqual([]);
    expect(g.phase!.secrets![u].odottaa).toBeTruthy();
  });

  it('rätisevä radio ei kerro vihjeen merkitystä ja hiljainen radio ei päästä vihjeitä', () => {
    const matka = (taso: number) => createGame({ seed: 8, plan: [{ mode: 'kuutamo', count: 1 }], pack, players: pelaajat([2, 1, 1]), yksin: true, tasot: { kuutamo: taso } });
    const g = asti(matka(6), 'l-tikki-valmis');
    const u = tila(g).istuvat.find((x: string) => vihjeeksi(tila(g).kadet[x]).length);
    const [v] = vihjeeksi(tila(g).kadet[u]);
    const h = anna(g, { [u]: `?${v.kortti}` });
    expect(nakyma(h).vihjeet[u]).toEqual([{ kortti: v.kortti, merkki: null }]);
    const hiljaa = asti(matka(50), 'l-tikki-valmis');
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
    expect(nakyma(advance(uusinta)).taso).toBe(2);
  });

  it('kuka tahansa valitsee alussa minkä tahansa matkan ja sen jälkeen tulee seuraava', () => {
    const g = asti(uusi(), 'l-tikki-jatko');
    const [a, b] = expectedResponders(g);
    for (const x of [0, 51, 1.5, '17', true]) expect(validateInput(g, a, x).ok).toBe(false);
    expect(isPhaseComplete(g, { [b]: 17 })).toBe(true);
    const h = anna(g, { [b]: 17 });
    expect(nakyma(h)).toMatchObject({ kind: 'l-tikki-matka', taso: 17, i: 0 });
    const t = structuredClone(asti(h, 'l-tikki-peli'));
    tila(t).stage = 'tikki';
    tila(t).tehtavat.forEach((x: any) => (x.tila = 'tehty'));
    t.phase = { ...t.phase!, name: 'tikki', input: null };
    expect(nakyma(advance(advance(t)))).toMatchObject({ kind: 'l-tikki-matka', taso: 18, i: 1 });
  });
  it.each(['l-tikki-jatko', 'l-tikki-matka', 'l-tikki-valinta', 'l-tikki-valmis', 'l-tikki-peli', 'l-tikki-ohi', 'l-tikki-tulos', 'l-tikki-loppu'])('matkan voi vaihtaa milloin vain: %s', (kind) => {
    const g = asti(uusi(), kind);
    const h = valitseMatka(g, 33);
    expect(h.step).toBe(g.step + 1);
    expect(nakyma(h)).toMatchObject({ kind: 'l-tikki-matka', taso: 33, uusinta: false, poyta: [] });
    expect(nakyma(h).i).toBe(tila(g).i);
    expect(valitseMatka(g, 51)).toBe(g);
    expect(loppuun(h).g.stage).toBe('podium');
  });

  it('matkoja pelataan niin kauan kuin halutaan: tuloksissa jatketaan, valitaan toinen tai vaihdetaan peliä', () => {
    let g = uusi();
    for (let n = 1; n <= 8; n++) {
      g = asti(g, 'l-tikki-tulos');
      expect(nakyma(g)).toMatchObject({ rajaton: true, maara: n });
      const [u] = expectedResponders(g);
      for (const x of [0, 51, 'x', true]) expect(validateInput(g, u, x).ok).toBe(false);
      expect(isPhaseComplete(g, { [u]: nakyma(g).seuraava.taso })).toBe(true);
      g = n === 4 ? anna(g, { [u]: 30 }) : anna(g, { [u]: nakyma(g).seuraava.taso });
      expect(nakyma(g).kind).toBe('l-tikki-matka');
      if (n === 4) expect(nakyma(g).taso).toBe(30);
    }
    g = asti(g, 'l-tikki-tulos');
    const puhelimesta = anna(g, { [expectedResponders(g)[0]]: 'lopeta' });
    for (const x of [puhelimesta, valitseMatka(g, 0)]) expect(nakyma(x)).toMatchObject({ kind: 'l-tikki-loppu', maara: 9 });
    expect(loppuun(puhelimesta).g.stage).toBe('podium');
    expect(valitseMatka(asti(uusi(), 'l-tikki-peli'), 0).phase!.name).toBe('peli');
  });
  it('kenellekään ei tule tehtävää, joka on hänen korteillaan mahdoton', () => {
    expect(voiOnnistua(['s1', 'p9'], { t: 'valtteja', n: 1 })).toBe(false);
    expect(voiOnnistua(['s1', 'x1'], { t: 'valtteja', n: 1 })).toBe(true);
    expect(voiOnnistua(['x1'], { t: 'valtteja', n: 2 })).toBe(false);
    expect(voiOnnistua(['x3'], { t: 'vainvaltti', n: 2 })).toBe(false);
    expect(voiOnnistua(['s5'], { t: 'vieda', n: 5, milla: 7 })).toBe(false);
    for (const koot of [[1, 1, 1], [2, 2, 1], [3, 3, 1]]) for (let taso = 1; taso <= 50; taso++) {
      let g = valitseMatka(asti(uusi('syvyys', koot), 'l-tikki-matka'), taso);
      for (let i = 0; i < 40 && nakyma(g).kind !== 'l-tikki-peli'; i++) g = advance(g);
      for (const x of tila(g).tehtavat) if (!x.yhteinen) expect(voiOnnistua(tila(g).kadet[x.uid], x.ehto), `${koot} ${taso} ${x.id}`).toBe(true);
    }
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
    for (const mode of ['kuutamo', 'syvyys'] as const) for (const taso of [1, 50]) {
      const { g, nahty } = loppuun(createGame({ seed: n + taso, plan: [{ mode, count: 2 }], pack, players: pelaajat([n]), yksin: true, tasot: { [mode]: taso } }));
      expect(g.stage).toBe('podium');
      expect(g.yhteiset).toMatchObject([{ mode, max: 2 }]);
      for (const x of nahty) if (x.phase?.view.kind === 'l-tikki-peli') expect(JSON.stringify(x.phase.view)).not.toContain('"kadet"');
    }
  });
  it('kahdestaan ei voi pelata', () => expect(MODES.kuutamo.minPlayers).toBe(3));
});
const botitArvot = (g: GameState) => Object.fromEntries(Object.entries(botit(g)).filter(([, x]) => x.value !== null).map(([u, x]) => [u, x.value]));
