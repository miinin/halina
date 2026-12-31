/** Neliön sivu, kun rinnakkain on `cols` neliötä. */
export function nelionKoko(w: number, h: number, n: number, vali: number, cols: number): number {
  const rivit = Math.ceil(n / cols);
  return Math.max(0, Math.floor(Math.min((w - (cols - 1) * vali) / cols, (h - (rivit - 1) * vali) / rivit)));
}

/**
 * Pöydän asettelu on sama televisiossa ja kaikissa puhelimissa, jotta kortti löytyy joka ruudulta samasta paikasta.
 * Siksi määrä riippuu vain pelistä eikä koskaan ruudun koosta.
 */
/** Kuvaoperaatio ja Parioperaatio: 20 kuvaa, viisi rinnakkain ja neljä riviä. */
export const KUVIA_RINNAKKAIN = 5;
/** Hups, sammakko!: 12 herkkua on 4 × 3, 18 on 6 × 3 ja 24 on 6 × 4. */
export const herkkujaRinnakkain = (n: number): number => (n <= 12 ? 4 : 6);
