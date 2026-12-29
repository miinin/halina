import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';

const src = fileURLToPath(new URL('../src', import.meta.url));
const sisalto = readFileSync(join(src, 'leiri/ikonit.json'), 'utf8');
const kuvat = JSON.parse(sisalto) as Record<string, string>;
/** Osoitteessa on sisällön tunniste, joten selain saa pitää tiedostot tallessa. */
const polku = `/assets/ikonit-${createHash('sha256').update(sisalto).digest('hex').slice(0, 10)}/`;

/** Näiden kansioiden kuvia puhelin voi tarvita (src/lib/esilataus.ts). */
const PUHELIMEN_KUVAT = ['assets/koodikuvat', 'assets/paikat', 'assets/paikat/pieni', 'assets/hahmot', 'assets/hahmot/pieni', 'leiri/kuvat', 'leiri/logot', 'leiri/paidat'];
function megatavuja(): number {
  let tavuja = sisalto.length * 0.4;
  for (const k of PUHELIMEN_KUVAT) {
    try {
      for (const f of readdirSync(join(src, k))) if (f.endsWith('.webp')) tavuja += statSync(join(src, k, f)).size;
    } catch {
      // kansiota ei vielä ole
    }
  }
  return Math.round(tavuja / 1_000_000);
}

/**
 * Tehtävien siluettikuvat yksittäisinä tiedostoina: puhelin hakee vain ne, joita se näyttää (src/leiri/kuvavarasto.ts).
 * Televisio lataa ne edelleen yhtenä tiedostona, koska se tarvitsee illan aikana lähes kaikki.
 */
export const ikonipalat = (): Plugin => ({
  name: 'ikonipalat',
  config: () => ({ define: { __IKONIT__: JSON.stringify(polku), __KUVIA_MT__: megatavuja() } }),
  generateBundle() {
    for (const [nimi, source] of Object.entries(kuvat)) this.emitFile({ type: 'asset', fileName: `${polku.slice(1)}${nimi}.txt`, source });
  },
  configureServer(server) {
    server.middlewares.use(polku, (req, res, next) => {
      const nimi = req.url?.replace(/^\/|\.txt.*$/g, '') ?? '';
      if (!(nimi in kuvat)) return next();
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end(kuvat[nimi]);
    });
  },
});
