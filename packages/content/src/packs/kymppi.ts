import { KYMPPI_TASOT, type KymppiAihe, type KymppiItem } from '@halina/engine';
import { CTHULHU } from './kymppi/cthulhu';
import { ELOKUVAT } from './kymppi/elokuvat';
import { JALKAPALLO } from './kymppi/jalkapallo';
import { LAUTAPELIT } from './kymppi/lautapelit';
import { MUSIIKKI } from './kymppi/musiikki';
import { SARJAT } from './kymppi/sarjat';
import { YLEIS } from './kymppi/yleis';

/**
 * Täyden kympin kysymykset aiheittain. Jokaisessa on tasan kymmenen kohtaa ja peli sekoittaa niiden järjestyksen.
 * Kaikki ovat pysyviä faktoja: ennätykset ja tilastot, jotka vaihtuvat, sidotaan vuosilukuun.
 * Rivi alkaa vaikeustasolla (1 lapset, 2 helppo, 3 keskivaikea, 4 haastava) ja lajilla:
 * - 2T|kysymys|kyllä-kohdat|ei-kohdat
 * - 2V|kysymys|vaihtoehdot|kohta=vaihtoehdon numero
 * - 2J|kysymys|kohdat oikeassa järjestyksessä
 */
const AIHEET: Record<KymppiAihe, string> = {
  yleis: YLEIS, jalkapallo: JALKAPALLO, musiikki: MUSIIKKI, elokuvat: ELOKUVAT, sarjat: SARJAT, cthulhu: CTHULHU, lautapelit: LAUTAPELIT,
};

/** Tunnus tulee kysymyksestä, joten se pysyy samana, vaikka rivejä lisätään väliin. */
const tunnus = (s: string) => {
  let h = 5381;
  for (const c of s) h = (h * 33 + c.codePointAt(0)!) % 2 ** 32;
  return `ky${h.toString(36)}`;
};
const osiin = (s: string) => s.split(';').map((x) => x.trim());

function kysymys(rivi: string, aihe: KymppiAihe): KymppiItem {
  const [alku, prompt, a, b] = rivi.split('|').map((x) => x.trim());
  const perus = { id: tunnus(aihe === 'yleis' ? prompt : `${aihe}|${prompt}`), aihe, taso: KYMPPI_TASOT[Number(alku[0]) - 1], prompt };
  if (alku[1] === 'T') return { ...perus, tyyppi: 'totta', kohdat: [a, b].flatMap((x, v) => osiin(x).map((n) => ({ n, v }))) };
  if (alku[1] === 'J') return { ...perus, tyyppi: 'jarjestys', kohdat: osiin(a).map((n, v) => ({ n, v })) };
  return {
    ...perus, tyyppi: 'valinta', vaihtoehdot: osiin(a),
    kohdat: osiin(b).map((r) => { const i = r.lastIndexOf('='); return { n: r.slice(0, i), v: Number(r.slice(i + 1)) - 1 }; }),
  };
}

export const KYMPIT: KymppiItem[] = (Object.keys(AIHEET) as KymppiAihe[]).flatMap((aihe) => AIHEET[aihe].trim().split('\n').map((r) => kysymys(r, aihe)));
