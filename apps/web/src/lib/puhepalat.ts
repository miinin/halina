/**
 * Kertojan valmiit äänet: jokaisella etukäteen tiedetyllä tekstillä on oma äänitiedostonsa, jonka nimi on tekstin tiiviste.
 * Sama tiiviste lasketaan ääniä tehtäessä (scripts/puhe-tekstit.ts) ja pelissä.
 */
export function puheavain(teksti: string): string {
  // cyrb53: 53 bittiä riittää, kun tekstejä on tuhansia
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (const m of teksti.trim().normalize('NFC')) {
    const c = m.codePointAt(0)!;
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36).padStart(11, '0');
}

/** Teksti virkkeinä. Välimerkki jää virkkeen loppuun, eikä desimaalipilkku tai järjestysluku katkaise. */
export const virkkeet = (teksti: string): string[] => teksti.trim().split(/(?<=[.!?…]["”]?)(?<!\b\d+\.)\s+(?=["”]?[A-ZÅÄÖ0-9])/).filter(Boolean);

export interface Pala {
  teksti: string;
  /** valmiin äänen tunnus; ilman sitä palan lukee laitteen oma ääni */
  avain?: string;
}
/**
 * Jakaa tekstin paloihin niin, että mahdollisimman pitkät osat luetaan kertojan valmiilla äänellä. Loput (pelaajien nimet
 * ja vastaukset) yhdistetään peräkkäin, jotta laitteen ääni ei katkeile.
 */
export function jaaPaloihin(teksti: string, onko: (avain: string) => boolean): Pala[] {
  const v = virkkeet(teksti);
  const ulos: Pala[] = [];
  for (let i = 0; i < v.length; ) {
    let j = v.length;
    let avain = '';
    for (; j > i; j--) if (onko((avain = puheavain(v.slice(i, j).join(' '))))) break;
    if (j > i) {
      ulos.push({ teksti: v.slice(i, j).join(' '), avain });
      i = j;
    } else {
      const ed = ulos.at(-1);
      if (ed && !ed.avain) ed.teksti += ` ${v[i]}`;
      else ulos.push({ teksti: v[i] });
      i++;
    }
  }
  return ulos;
}
