/**
 * Montako neliötä rinnakkain, jotta ne ovat mahdollisimman isoja. Viisi rinnakkain on tuttu järjestys:
 * siitä poiketaan vain, jos kuvat kasvavat selvästi.
 */
export function parasRuudukko(w: number, h: number, n: number, vali: number): { cols: number; koko: number } {
  const koko = (cols: number) => {
    const rivit = Math.ceil(n / cols);
    return Math.max(0, Math.floor(Math.min((w - (cols - 1) * vali) / cols, (h - (rivit - 1) * vali) / rivit)));
  };
  let paras = { cols: Math.min(5, n), koko: koko(Math.min(5, n)) };
  for (let cols = 2; cols <= Math.min(n, 10); cols++) if (koko(cols) > paras.koko * 1.05) paras = { cols, koko: koko(cols) };
  return paras;
}
