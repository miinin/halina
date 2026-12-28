import { describe, expect, it } from 'vitest';
import { jaaPaloihin, puheavain, virkkeet } from './puhepalat.ts';

const onko = (...valmiit: string[]) => (k: string) => valmiit.map(puheavain).includes(k);

describe('kertojan palat', () => {
  it('avain on aina sama samalle tekstille ja eri eri tekstille', () => {
    expect(puheavain('Mikä katosi?')).toBe(puheavain(' Mikä katosi? '));
    expect(puheavain('Mikä katosi?')).not.toBe(puheavain('Mikä katosi'));
    expect(puheavain('Ä')).toMatch(/^[0-9a-z]{11,}$/);
  });
  it('virkkeet eivät katkea järjestyslukuun', () => {
    expect(virkkeet('Huone sulkeutuu. Mikä se on? Kolme!')).toEqual(['Huone sulkeutuu.', 'Mikä se on?', 'Kolme!']);
    expect(virkkeet('Hän oli 3. Suomalainen kuussa.')).toHaveLength(1);
  });
  it('valmis ääni löytyy myös usean virkkeen tekstille', () => {
    const t = 'Yö saapuu. Sulkekaa silmänne.';
    expect(jaaPaloihin(t, onko(t))).toEqual([{ teksti: t, avain: puheavain(t) }]);
  });
  it('pelaajien nimet jäävät laitteen luettaviksi, ja loput soitetaan', () => {
    expect(jaaPaloihin('Kuka on huijari? Aada vai Eero. Oikea vastaus oli Eero. Mikä katosi?', onko('Kuka on huijari?', 'Mikä katosi?'))).toEqual([
      { teksti: 'Kuka on huijari?', avain: puheavain('Kuka on huijari?') },
      { teksti: 'Aada vai Eero. Oikea vastaus oli Eero.' },
      { teksti: 'Mikä katosi?', avain: puheavain('Mikä katosi?') },
    ]);
  });
  it('ilman valmiita ääniä kaikki on yhtenä palana', () => {
    expect(jaaPaloihin('Yksi. Kaksi.', () => false)).toEqual([{ teksti: 'Yksi. Kaksi.' }]);
  });
});
