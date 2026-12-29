import { useEffect, useState } from 'react';

/**
 * Illan kulku Mansikkaniemessä: maisema hämärtyy, talon ikkunoihin syttyy valo ja talvella puut ovat kuurassa. Kaikki
 * seuraa laitteen kelloa, joten etusivu, aula ja hyvän yön ruutu ovat aina samassa hetkessä.
 */
export interface Ilta {
  /** 0 = ilta-aurinko, 1 = yö */
  hamara: number;
  talvi: boolean;
}

/** Talvella (loka–maaliskuu) hämärtyy viidestä kymmeneen, kesällä seitsemästä puoleenyöhön. Aamuun asti on yö. */
export function hamaryys(d: Date): number {
  const h = d.getHours() + d.getMinutes() / 60;
  if (h < 6) return 1;
  const kesa = d.getMonth() >= 3 && d.getMonth() <= 8;
  return Math.max(0, Math.min(1, (h - (kesa ? 19 : 17)) / 5));
}
/** Joulu–helmikuu */
export const onTalvi = (d: Date): boolean => [11, 0, 1].includes(d.getMonth());

const nyt = (): Ilta => {
  const d = new Date();
  // kymmenen askelta riittää: muutosta ei huomaa, eikä maisemaa piirretä turhaan uudelleen
  return { hamara: Math.round(hamaryys(d) * 10) / 10, talvi: onTalvi(d) };
};
export function useIlta(): Ilta {
  const [ilta, setIlta] = useState(nyt);
  useEffect(() => {
    const id = setInterval(() => setIlta((x) => { const y = nyt(); return x.hamara === y.hamara && x.talvi === y.talvi ? x : y; }), 60_000);
    return () => clearInterval(id);
  }, []);
  return ilta;
}
