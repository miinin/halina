import { expect, it } from 'vitest';
import perus from './ikonit-perus.json';
// @ts-expect-error skripti ilman tyyppejä
import { perusKuvat } from '../../scripts/ikonit-perus.mjs';

it('valikoiden kuvat ovat mukana heti: aja apps/web/scripts/ikonit-perus.mjs, kun koodiin tulee uusi kuva', () => {
  expect(Object.keys(perusKuvat()).filter((x) => !(x in perus))).toEqual([]);
});
