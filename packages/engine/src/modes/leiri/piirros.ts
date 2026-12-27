import type { Rng } from '../../types.ts';

/**
 * Piirros merkkijonona: veto = väri ja pisteparit, vedot erotetaan ";". Värin merkki kertoo myös työkalun:
 * 0–7 on ohut kynä, a–h paksu kynä ja A–H yhdestä pisteestä alkava täyttö.
 * Koordinaatit 0–255 kahtena heksamerkkinä, joten koko piirros mahtuu pieneen viestiin.
 */
export interface Veto {
  c: number;
  p: [number, number][];
  /** puuttuessa ohut kynä */
  t?: 'paksu' | 'taytto';
}
export const PIIRROS_MAX = 12_000;
const VETO = '(?:[0-7a-h](?:[0-9a-f]{4})+|[A-H][0-9a-f]{4})';
const RE = new RegExp(`^${VETO}(?:;${VETO})*$`);
const merkki = (v: Veto) => (v.t ? String.fromCharCode((v.t === 'paksu' ? 97 : 65) + v.c) : String(v.c));

const hex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');

export function pakkaa(vedot: Veto[]): string {
  return vedot
    .filter((v) => v.p.length)
    .map((v) => merkki(v) + (v.t === 'taytto' ? v.p.slice(0, 1) : v.p).map(([x, y]) => hex(x) + hex(y)).join(''))
    .join(';');
}

export function pura(s: string): Veto[] {
  return s.split(';').filter(Boolean).map((v) => {
    const p: [number, number][] = [];
    for (let i = 1; i + 3 < v.length; i += 4) p.push([parseInt(v.slice(i, i + 2), 16), parseInt(v.slice(i + 2, i + 4), 16)]);
    const k = v.charCodeAt(0);
    return k >= 97 ? { c: k - 97, p, t: 'paksu' as const } : k >= 65 ? { c: k - 65, p, t: 'taytto' as const } : { c: k - 48, p };
  });
}

export const onPiirros = (raw: unknown): raw is string => typeof raw === 'string' && raw.length <= PIIRROS_MAX && RE.test(raw);

const kaari = (c: number, x: number, y: number, rx: number, ry = rx, from = 0, to = 2 * Math.PI): Veto => ({
  c,
  p: Array.from({ length: 19 }, (_, i) => {
    const a = from + ((to - from) * i) / 18;
    return [x + Math.cos(a) * rx, y + Math.sin(a) * ry] as [number, number];
  }),
});
const viiva = (c: number, ...p: [number, number][]): Veto => ({ c, p });

/** Botin piirros: hassu otus, joka vaihtelee satunnaisesti. */
export function bottiPiirros(rng: Rng): string {
  const c = 1 + rng.int(6);
  const jalat = 2 + rng.int(3);
  const v: Veto[] = [
    kaari(c, 120, 150, 62, 42),
    kaari(c, 190, 95, 30),
    kaari(0, 182, 90, 3),
    kaari(0, 200, 90, 3),
    kaari(0, 191, 98, 13, 10, 0.3, Math.PI - 0.3),
    viiva(c, [60, 140], [35, 115], [28, 130]),
  ];
  for (let i = 0; i < jalat; i++) v.push(viiva(c, [85 + (i * 70) / (jalat - 1), 185], [82 + (i * 70) / (jalat - 1), 228]));
  if (rng.next() < 0.5) v.push(viiva(c, [172, 70], [160, 40], [184, 66]), viiva(c, [198, 66], [214, 38], [210, 74]));
  else v.push(viiva(7, [165, 70], [216, 68]), viiva(7, [175, 68], [178, 40], [205, 40], [207, 68]));
  return pakkaa(v);
}
