import { expect, it } from 'vitest';
import { HAHMOJA_ON, HAHMOT } from './hahmot.ts';
import { AVATARS } from './shared.ts';

it('jokaisella tunnusvärillä on oma hahmonsa ja kuvansa', () => {
  expect(Object.keys(HAHMOT).sort()).toEqual(Object.keys(AVATARS).sort());
  for (const k of ['nimi', 'kuva'] as const) expect(new Set(Object.values(HAHMOT).map((h) => h[k])).size).toBe(Object.keys(HAHMOT).length);
  expect(new Set(Object.values(AVATARS)).size).toBe(Object.keys(AVATARS).length);
  // kuvat ovat joko kaikilla tai ne eivät ole vielä käytössä
  const kuvia = Object.keys(import.meta.glob('../assets/hahmot/*.webp')).length;
  expect(HAHMOJA_ON).toBe(kuvia >= Object.keys(HAHMOT).length);
});
