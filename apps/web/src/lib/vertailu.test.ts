import { describe, expect, it } from 'vitest';
import { vertaa } from './vertailu.ts';

const nimi = (u: string) => ({ a: 'Anni', b: 'Ben', c: 'Cilla' })[u] ?? '';
const v = (view: Record<string, unknown>, uid = 'a', lapsi = false) => vertaa(view, uid, lapsi, nimi)!;

describe('oikea vastaus puhelimessa', () => {
  it('visassa lapsi näkee lasten kysymyksen ja aikuinen omansa', () => {
    const view = { kind: 'l-visa-reveal', kids: { prompt: 'L?', options: ['x', 'y'], pics: ['1', '2'] }, adults: { prompt: 'A?', options: ['p', 'q'] }, correct: { kids: 1, adults: 0 }, vastaukset: { a: 0, b: 1 } };
    expect(v(view)).toMatchObject({ kysymys: 'A?', oikea: { teksti: 'p' }, oma: { teksti: 'p' }, osui: true });
    expect(v(view, 'b', true)).toMatchObject({ kysymys: 'L?', oikea: { teksti: 'y', kuva: '2' }, oma: { teksti: 'y' }, osui: true });
    expect(v(view, 'c')).toMatchObject({ oma: null, osui: false });
  });
  it('tyhjä vastausluettelo puuttuu tietokannasta kokonaan', () => expect(v({ kind: 'l-harakka-reveal', options: [{ e: 'k', n: 'Kissa' }], correct: 0 })).toMatchObject({ oikea: { teksti: 'Kissa' }, oma: null, osui: false }));
  it('Lähimmäs kertoo eron ja lähimmän', () => {
    const view = { kind: 'l-lahin-reveal', prompt: '?', answer: 40, unit: 'kg', arvaukset: [{ uid: 'a', n: 38 }, { uid: 'b', n: 90 }], lahimmat: ['a'] };
    expect(v(view)).toMatchObject({ oikea: { teksti: '40 kg' }, oma: { teksti: '38 kg', lisa: 'Lähimpänä!' }, osui: true });
    expect(v(view, 'b')).toMatchObject({ oma: { lisa: 'Ero 50' }, osui: false });
  });
  it('äänestyksissä näkyy oma ääni', () => {
    expect(v({ kind: 'l-eniten-reveal', prompt: 'x?', henkilot: [{ id: 'a:0', name: 'Anni' }, { id: 'b:0', name: 'Ben' }], aanet: { 'b:0': ['a', 'c'], 'a:0': ['b'] }, valitut: ['b:0'] })).toMatchObject({ oikea: { teksti: 'Ben' }, oma: { teksti: 'Ben' }, osui: true });
    const sutkaus = { kind: 'l-sutkaus-reveal', prompt: 'x', options: [{ id: 'A', text: 'Eka' }, { id: 'B', text: 'Toka' }], aanet: { B: ['a', 'c'], A: ['b'] } };
    expect(v(sutkaus, 'b')).toMatchObject({ oikea: { teksti: 'Toka', lisa: '2 ääntä' }, oma: { teksti: 'Eka' } });
    expect(vertaa({ ...sutkaus, aanet: undefined }, 'a', false, nimi)).toBeNull();
  });
  it('huijari näkee, montako epäili häntä', () => {
    const view = { kind: 'l-huijari-reveal', task: 'Näytä kieltä', huijari: 'a', kiinni: false, aanet: { a: ['b'], b: ['c'] } };
    expect(v(view)).toMatchObject({ oikea: { teksti: 'Sinä' }, oma: { teksti: '1 / 2', lisa: 'Pääsi pakoon' }, osui: true });
    expect(v(view, 'c')).toMatchObject({ oikea: { teksti: 'Anni' }, oma: { teksti: 'Ben' }, osui: false });
  });
  it('Pötypuheessa kerrotaan valheen keksijä ja oman valheen uskojat', () => {
    const view = { kind: 'l-valhe-reveal', prompt: '?', options: [{ id: 'A', text: 'Totta', truth: true }, { id: 'B', text: 'Puppua', uids: ['b'] }], aanet: { B: ['a', 'c'], A: ['b'] } };
    expect(v(view)).toMatchObject({ oikea: { teksti: 'Totta' }, oma: { teksti: 'Puppua', lisa: 'Keksijä: Ben' }, osui: false });
    expect(v(view, 'b')).toMatchObject({ osui: true, huomio: 'Valheeseesi uskoi 2 pelaajaa!' });
  });
  it('porukan visan kohde näkee, moniko tunsi hänet', () => {
    const view = { kind: 'l-porukka-reveal', laji: 'mita', prompt: '?', uid: 'a', options: ['x', 'y'], oikea: 1, arvaukset: { b: 1, c: 0 } };
    expect(v(view)).toMatchObject({ oikea: { teksti: 'y' }, oma: { teksti: '1 / 2' } });
    expect(v(view, 'b')).toMatchObject({ oikea: { teksti: 'y' }, oma: { teksti: 'y' }, osui: true });
  });
  it('muut näkymät jäävät ennalleen', () => expect(vertaa({ kind: 'l-pako-loppu' }, 'a', false, nimi)).toBeNull());
});
