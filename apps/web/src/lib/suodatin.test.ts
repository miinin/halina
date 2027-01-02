import { KATEGORIAN_PELIT, KOODIPELIT, LEIRIPELIT, LUKEMATTA, onK18, onValikossa, PIENIMMILLE, pelaajiaVahintaan, pelinTyyppi, KATEGORIAT } from '@halina/engine';
import { describe, expect, it } from 'vitest';
import { avatunYmparilla, pelinTapa, perheittain, rajauksia, riveille, suodata, TYHJA, TYYLIT } from './suodatin.ts';

// Kuvaoperaatio tulee valikkoon vasta, kun kuvia on tarpeeksi
const VALIKOSSA = LEIRIPELIT.filter(onValikossa);
const hae = (haku: string) => suodata('kaikki', { ...TYHJA, haku });

describe('pelien haku ja rajaukset', () => {
  it('Muksuille-nauha on vain lastenpeleissä, joissa ei tarvitse lukea', () => {
    for (const m of PIENIMMILLE) expect([KATEGORIAN_PELIT.lapset.includes(m), LUKEMATTA.includes(m), KOODIPELIT.includes(m)], m).toEqual([true, true, false]);
  });
  it('ilman rajauksia Kaikki näyttää jokaisen pelin', () => expect(suodata('kaikki', TYHJA)).toEqual(VALIKOSSA));
  it('samanväriset pelit ovat peräkkäin', () => {
    const jarjestys = LEIRIPELIT.filter((m) => !onK18(m)).map((m) => KATEGORIAT.indexOf(pelinTyyppi(m)));
    expect(jarjestys).toEqual([...jarjestys].sort());
    expect(new Set(jarjestys).size).toBe(KATEGORIAT.length);
  });
  it('Kokeile-sivulla näkyvät myös keskeneräiset pelit', () => expect(suodata('kaikki', TYHJA, true)).toEqual(LEIRIPELIT));
  it('haku ei välitä ääkkösistä ja löytää myös vanhat nimet', () => {
    expect(hae('pöty')).toEqual(['potypuhe']);
    expect(hae('POTY')).toEqual(['potypuhe']);
    expect(hae('vakooja')).toContain('vakooja');
    expect(hae('agentit')).toEqual((['peitesanat', 'koodikuvat', 'koodipari'] as const).filter(onValikossa));
    expect(suodata('kaikki', { ...TYHJA, haku: 'koodikuvat' }, true)).toEqual(['koodikuvat', 'koodipari']);
    expect(hae('kissa ja koira')).toEqual([]);
  });
  it('koodipelit ovat aina peräkkäin ja samassa ryhmässä', () => {
    const i = LEIRIPELIT.indexOf('peitesanat');
    expect(LEIRIPELIT.slice(i, i + 3)).toEqual(['peitesanat', 'koodikuvat', 'koodipari']);
    const r = perheittain(['mittari', 'peitesanat', 'lahin', 'koodipari', 'pommi']);
    expect(r).toEqual([['mittari'], ['peitesanat', 'koodipari'], ['lahin'], ['pommi']]);
    expect(perheittain(['kuutamo', 'pommi', 'syvyys'])).toEqual([['kuutamo', 'syvyys'], ['pommi']]);
    expect(perheittain(['koodipari', 'saanto'])).toEqual([['koodipari'], ['saanto']]);
  });
  it('pelaajamäärä: kahdelle ei tarjota Sanasotaa, kolmelle tarjotaan', () => {
    expect(suodata('kaikki', { ...TYHJA, pelaajia: [2] })).not.toContain('sutkaus');
    expect(suodata('kaikki', { ...TYHJA, pelaajia: [3] })).toContain('sutkaus');
    expect(suodata('kaikki', { ...TYHJA, pelaajia: [6] })).toHaveLength(VALIKOSSA.length);
  });
  it('kestoluokat jakavat pelit ilman päällekkäisyyttä ja jokaisessa on pelejä', () => {
    const k = (['lyhyt', 'keski', 'pitka'] as const).map((kesto) => suodata('kaikki', { ...TYHJA, kesto: [kesto] }));
    expect(k.flat().sort()).toEqual([...VALIKOSSA].sort());
    for (const x of k) expect(x.length).toBeGreaterThan(2);
  });
  it('usealle pelaajamäärälle näytetään vain pelit, jotka sopivat niille kaikille', () => {
    expect(suodata('kaikki', { ...TYHJA, pelaajia: [6, 4] })).toEqual(suodata('kaikki', { ...TYHJA, pelaajia: [4] }));
    expect(suodata('kaikki', { ...TYHJA, pelaajia: [2, 5] })).not.toContain('sutkaus');
  });
  it('kestoissa ja tyyleissä riittää, että jokin valituista sopii', () => {
    const yksi = (o: Partial<typeof TYHJA>) => suodata('kaikki', { ...TYHJA, ...o });
    expect(yksi({ kesto: ['lyhyt', 'pitka'] }).sort()).toEqual([...yksi({ kesto: ['lyhyt'] }), ...yksi({ kesto: ['pitka'] })].sort());
    expect(yksi({ tyyli: ['sanat', 'hiljaa'] }).sort()).toEqual([...new Set([...TYYLIT.sanat, ...TYYLIT.hiljaa])].sort());
    expect(rajauksia({ ...TYHJA, pelaajia: [4, 5], tyyli: ['sanat'], lukematta: true })).toBe(4);
  });
  it('jokaisella pelillä on luokka ja väri, ja jokaisen värin pelit löytyvät myös sen luokasta', () => {
    for (const m of LEIRIPELIT) expect(KATEGORIAN_PELIT[pelinTyyppi(m)], m).toContain(m);
    for (const k of KATEGORIAT) expect(LEIRIPELIT.filter((m) => pelinTyyppi(m) === k).length, k).toBeGreaterThan(3);
  });
  it('kolmella pelaajalla Sanasota pelataan jokainen itse, neljällä valitulla tavalla', () => {
    expect(pelinTapa('sutkaus', 'tiimi', 3)).toBe('yksin');
    expect(pelinTapa('sutkaus', 'tiimi', 4)).toBe('tiimi');
    expect(pelinTapa('sutkaus', 'yksin', 4)).toBe('yksin');
    expect(pelaajiaVahintaan('sutkaus', 'tiimi')).toBe(4);
  });
});

describe('koodipelit-perhe ruudukossa', () => {
  const perhe = (x: string) => (/^[km]\d/.test(x) ? x[0] : undefined);
  const kortit = ['a', 'b', 'c', 'k1', 'k2', 'k3', 'd', 'e', 'f'];
  it('siirretään kokonaisena seuraavalle riville', () => expect(riveille(kortit, perhe, 4)).toEqual(['a', 'b', 'c', 'd', 'k1', 'k2', 'k3', 'e', 'f']));
  it('kaksi perhettä pysyy kumpikin omalla rivillään', () => {
    expect(riveille(['a', 'k1', 'k2', 'k3', 'b', 'c', 'm1', 'm2', 'd', 'e'], perhe, 4)).toEqual(['a', 'k1', 'k2', 'k3', 'b', 'c', 'm1', 'm2', 'd', 'e']);
    expect(riveille(['a', 'b', 'k1', 'k2', 'k3', 'm1', 'm2', 'c', 'd', 'e'], perhe, 3)).toEqual(['a', 'b', 'c', 'k1', 'k2', 'k3', 'm1', 'm2', 'd', 'e']);
    expect(riveille(['a', 'b', 'm1', 'm2'], perhe, 3)).toEqual(['a', 'b', 'm1', 'm2']);
  });
  it('avattu kortti alkaa omalta riviltään ja rivin muut kortit tulevat sen jälkeen', () => {
    expect(avatunYmparilla(kortit, (x) => x === 'f', perhe, 4)).toEqual({ ennen: ['a', 'b', 'c', 'd', 'k1', 'k2', 'k3', 'e'], jalkeen: [] });
    expect(avatunYmparilla(kortit, (x) => x === 'k2', perhe, 4)).toEqual({ ennen: ['a', 'b', 'c', 'd'], jalkeen: ['k1', 'k3', 'e', 'f'] });
  });
});
