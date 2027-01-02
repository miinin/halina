import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { BUILTIN_PACKS, leiriPerus } from './index.ts';
import { KYMPPI_AIHEET, KYMPPI_TASOT } from '@halina/engine';
import { NIMI } from './packs/oma.ts';

describe('sisältö', () => {
  it('jokaisessa pelissä on runsaasti tehtäviä, myös omassa paketissa', () => {
    const l = BUILTIN_PACKS[0].leiri;
    for (const k of ['visa', 'suurennus', 'piirra', 'sutkaus', 'kartta', 'lahin', 'huijari', 'eniten', 'mittari', 'poty', 'sanat', 'saannot'] as const) {
      expect(l[k].length, k).toBeGreaterThanOrEqual(40);
      // paketti ei ole julkisessa koodissa (tools/paketti.mjs)
      if (NIMI) expect(l[k].filter((x) => x.teema === 'omaPaketti').length, `${k} omaPaketti`).toBeGreaterThanOrEqual(14);
    }
  });

  it('sanapelien sanat ovat eri sanoja ja eri kuvia ja jokaiselle sanalle ja paikalle on kuva', () => {
    const { sanat, paikat, poty } = leiriPerus;
    expect(new Set(sanat.map((x) => x.text)).size).toBe(sanat.length);
    expect(new Set(sanat.map((x) => x.pic)).size).toBe(sanat.length);
    expect(sanat.length).toBeGreaterThan(300);
    expect(new Set(paikat.map((x) => x.nimi)).size).toBe(paikat.length);
    // kierrokselle arvotaan 20 paikkaa myös ilman paikallisia ja jokaisesta on kuva
    expect(paikat.filter((x) => !x.paikallinen).length).toBeGreaterThanOrEqual(20);
    for (const p of paikat) expect(existsSync(new URL(`../../../apps/web/src/assets/paikat/${p.id.replace('paikka-', '')}.webp`, import.meta.url)), p.nimi).toBe(true);
    const url = new URL('../../../apps/web/src/leiri/ikonit.json', import.meta.url);
    expect(existsSync(url)).toBe(true);
    const ikonit = JSON.parse(readFileSync(url, 'utf8')) as Record<string, string>;
    expect([...sanat, ...paikat].filter((x) => !ikonit[x.pic]).map((x) => x.pic)).toEqual([]);
    // Pötypuhe: vastaus ja pelin omat valheet mahtuvat ruudulle ja ovat kaikki eri asioita
    for (const q of poty) {
      expect(new Set([q.truth, ...q.talon].map((x) => x.toLowerCase())).size, q.prompt).toBe(4);
      for (const x of [q.truth, ...q.talon]) expect(x.length, x).toBeLessThanOrEqual(45);
    }
  });

  it('Täysi kymppi: jokaisessa kysymyksessä on kymmenen eri kohtaa ja jokaiselle on oikea vastaus', () => {
    const { kymppi } = leiriPerus;
    expect(new Set(kymppi.map((x) => x.id)).size).toBe(kymppi.length);
    expect(kymppi.length).toBeGreaterThanOrEqual(110);
    // jokaista aihetta riittää ja joka tasolla on kysymyksiä myös silloin, kun vain yksi aihe on valittu
    for (const aihe of KYMPPI_AIHEET) {
      const omat = kymppi.filter((x) => x.aihe === aihe);
      expect(omat.length, aihe).toBeGreaterThanOrEqual(100);
      for (const taso of KYMPPI_TASOT) expect(omat.filter((x) => x.taso === taso).length, `${aihe} ${taso}`).toBeGreaterThanOrEqual(12);
    }
    for (const t of ['totta', 'valinta', 'jarjestys']) expect(kymppi.filter((x) => x.tyyppi === t).length, t).toBeGreaterThanOrEqual(30);
    for (const q of kymppi) {
      expect(q.kohdat, q.prompt).toHaveLength(10);
      expect(new Set(q.kohdat.map((x) => x.n)).size, q.prompt).toBe(10);
      for (const x of q.kohdat) expect(x.n.length, x.n).toBeLessThanOrEqual(33);
      expect(q.prompt.length, q.prompt).toBeLessThanOrEqual(75);
      const oikeat = new Set(q.kohdat.map((x) => x.v));
      if (q.tyyppi === 'jarjestys') expect([...oikeat].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
      // jokainen vaihtoehto on oikein ainakin kerran, eikä yksi vastaus riitä melkein kaikkeen
      else {
        const n = q.tyyppi === 'totta' ? 2 : q.vaihtoehdot!.length;
        expect([...oikeat].sort(), q.prompt).toEqual(Array.from({ length: n }, (_, i) => i));
        expect(Math.max(...[...oikeat].map((v) => q.kohdat.filter((x) => x.v === v).length)), q.prompt).toBeLessThanOrEqual(6);
      }
    }
  });

  it('Suurennuslasi: jokaisella lähikuvalla on tiedosto ja lähde ja jokainen tiedosto on käytössä', () => {
    const kansio = new URL('../../../apps/web/src/assets/lahikuvat/', import.meta.url);
    const lahteet = readFileSync(new URL('LAHTEET.md', kansio), 'utf8');
    const tunnukset = leiriPerus.suurennus.flatMap((x) => (x.kuva ? [x.kuva] : []));
    expect(tunnukset.length).toBeGreaterThanOrEqual(130);
    expect(readdirSync(kansio).filter((x) => x.endsWith('.webp')).sort()).toEqual(tunnukset.map((x) => `${x}.webp`).sort());
    for (const x of tunnukset) expect(lahteet, x).toMatch(new RegExp(`\\| ${x}\\.webp \\| https://\\S+ \\|.*(CC0|Public domain)`));
  });

  it('Salainen sääntö: säännöt ja kuvat ovat eri, mahtuvat nappiin ja joka lajia riittää', () => {
    const { saannot } = leiriPerus;
    const ikonit = JSON.parse(readFileSync(new URL('../../../apps/web/src/leiri/ikonit.json', import.meta.url), 'utf8')) as Record<string, string>;
    expect(new Set(saannot.map((x) => x.text)).size).toBe(saannot.length);
    for (const x of saannot) {
      expect(ikonit[x.pic], x.pic).toBeTruthy();
      expect(x.text.length, x.text).toBeLessThanOrEqual(48);
      expect(x.esim?.length, x.text).toBeGreaterThan(10);
      expect(x.esim.length, x.esim).toBeLessThanOrEqual(65);
      // sääntö koskee sisältöä: vastaukseen ei liimata eleitä, ääniä eikä pakollisia sanoja
      expect(x.text).not.toMatch(/koske|taputa|vihell|vihellä|laula|kuiskaa|nosta|heiluta|ennen kuin vastaat|kun vastaat|vastauksen (lopuksi|alussa)|sano sana/i);
    }
    // aikuisen kahdeksassa vaihtoehdossa kolme harhaa on samaa lajia, lapsella kaikki ovat helppoja
    for (const laji of ['kenen', 'totuus', 'logiikka', 'maailma']) expect(saannot.filter((x) => x.laji === laji && !x.teema).length, laji).toBeGreaterThanOrEqual(14);
    expect(saannot.filter((x) => x.helppo && !x.teema).length).toBeGreaterThanOrEqual(20);
  });

  it('vain aikuisille: rivejä on tarpeeksi ja lapsille jää silti runsaasti', () => {
    for (const k of ['eniten', 'mittari', 'sutkaus', 'huijari', 'piirra', 'poty', 'saannot'] as const) {
      expect(leiriPerus[k].filter((x) => x.teema === 'aikuiset').length, k).toBeGreaterThanOrEqual(12);
    }
    for (const k of ['eniten', 'mittari', 'sutkaus', 'huijari', 'piirra'] as const) expect(leiriPerus[k].filter((x) => !x.teema).length, k).toBeGreaterThanOrEqual(250);
  });

  it('sisällön sävy: ei kuolemaa, vakavia sairauksia eikä vessahuumoria', () => {
    // Vompatin kuutiot ovat ainoa sallittu poikkeus
    const kielletty = /(?<![a-zäö])(kuoli(?![a-zäö])|kuollu|kuolema|kuollessa|hautaj|syöpä|itsemurh|murha|piere|pieru|kakka|kakal|pissa|paska|räkä|uloste|oksen)/i;
    // Kuoppajaisvisa on K-18 ja kertoo murhista: sillä on omat rajansa alempana
    const rivit = Object.entries(leiriPerus).filter(([k]) => !k.startsWith('veri')).map(([, v]) => v).flatMap((v) => (Array.isArray(v) ? v.map((x) => JSON.stringify(x)) : []));
    expect(rivit.filter((x) => kielletty.test(x) && !/Vompatti|Kuollutmeri/.test(x))).toEqual([]);
  });

  it('Kuoppajaisvisa: kysymyksiä riittää, vaihtoehdot mahtuvat ja rajat pitävät', () => {
    const { veri } = leiriPerus;
    expect(veri.length).toBeGreaterThanOrEqual(140);
    for (const v of [1, 2, 3]) expect(veri.filter((x) => x.vaikeus === v).length).toBeGreaterThanOrEqual(25);
    for (const x of veri) {
      expect(new Set(x.options).size, x.prompt).toBe(4);
      expect(x.prompt.length, x.prompt).toBeLessThanOrEqual(90);
      expect(x.prompt, x.prompt).toMatch(/\?$/);
      for (const o of x.options) expect(o.length, o).toBeLessThanOrEqual(30);
    }
    expect(new Set(veri.map((x) => x.prompt)).size).toBe(veri.length);
    const kielletty = /(hautaj|syöpä|syövä|itsemurh|hirtt|hirsipuu|rutto|tauti|sairau|alkoholist|avioero|seksi|joulupuk|, ja )/i;
    expect([...veri, ...leiriPerus.veriMuut].filter((x) => kielletty.test(JSON.stringify(x)))).toEqual([]);
  });

  it('Kuoppajaisvisan muut tehtävät: jokaista muotoa riittää ja tekstit mahtuvat', () => {
    const { veriMuut } = leiriPerus;
    for (const m of ['jarjestys', 'leikkaus', 'arvio', 'kuka', 'tuomio']) expect(veriMuut.filter((x) => x.muoto === m).length, m).toBeGreaterThanOrEqual(22);
    for (const x of veriMuut) {
      expect(x.prompt, x.prompt).toMatch(/\?$/);
      expect(x.prompt.length, x.prompt).toBeLessThanOrEqual(90);
      if (x.muoto === 'jarjestys') {
        expect(new Set(x.items.map((y) => y.n)).size, x.prompt).toBe(4);
        for (const y of x.items) expect(`${y.n}${y.tieto ?? ''}`.length, y.n).toBeLessThanOrEqual(56);
        for (const y of x.items) expect(y.n.length, y.n).toBeLessThanOrEqual(34);
      }
      if (x.muoto === 'leikkaus') for (const [a, b, r] of x.kohdat) {
        expect(a > 20 && a < 280 && b > 20 && b < 590 && r >= 22, x.prompt).toBe(true);
      }
      if (x.muoto === 'arvio') expect(Number.isInteger(x.vastaus) && x.vastaus > 9, x.prompt).toBe(true);
      if (x.muoto === 'kuka') {
        expect(x.vihjeet).toHaveLength(4);
        for (const y of x.vihjeet) {
          expect(y.length, y).toBeLessThanOrEqual(62);
          for (const n of [x.vastaus, ...x.hyvaksy]) if (n.length > 3) expect(y.toLowerCase(), `${n}: ${y}`).not.toContain(n.toLowerCase());
        }
        for (const n of [x.vastaus, ...x.hyvaksy]) expect(n.length, n).toBeLessThanOrEqual(24);
      }
    }
    expect(new Set(veriMuut.map((x) => (x.muoto === 'kuka' ? x.vastaus : x.prompt))).size).toBe(veriMuut.length);
  });

  it('tunnukset ovat yksilöllisiä jokaisessa sisällössä', () => {
    for (const [k, v] of Object.entries(leiriPerus)) {
      if (!Array.isArray(v) || typeof v[0] !== 'object' || !('id' in v[0])) continue;
      const ids = (v as { id: string }[]).map((x) => x.id);
      expect(new Set(ids).size, k).toBe(ids.length);
    }
  });
});
