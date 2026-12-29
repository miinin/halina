// Poimii käytetyt kuvat game-icons.net-kirjastosta (CC BY 3.0) tiedostoon src/leiri/ikonit.json.
// Käyttö: npm i --no-save @iconify-json/game-icons && node apps/web/scripts/ikonit.mjs [kansio, jossa node_modules]
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const juuri = fileURLToPath(new URL('../../..', import.meta.url));
const kirjasto = JSON.parse(readFileSync(join(process.argv[2] ?? juuri, 'node_modules/@iconify-json/game-icons/icons.json'), 'utf8'));
const lahteet = ['packages/content/src/packs/aikuiset.ts', 'packages/content/src/packs/porukka.ts', 'packages/content/src/packs/veri.ts', 'packages/engine/src/modes/leiri/juoksu.ts', 'packages/engine/src/modes/leiri/kokeet.ts', 'packages/engine/src/modes/leiri/kellari.ts', 'packages/content/src/packs/leiri.ts', 'packages/content/src/packs/leiri-lisaa.ts', 'packages/content/src/packs/oma.ts', 'packages/content/src/packs/uudet.ts', 'packages/content/src/packs/lahikuvat.ts', 'packages/content/src/paikat.ts', 'packages/engine/src/modes/leiri/pommi.ts', 'packages/engine/src/modes/leiri/veritekstit.ts', 'apps/web/src/leiri/verivisa.tsx', 'apps/web/src/leiri/verivisaStage.tsx', 'apps/web/src/leiri/verivisaPlayer.tsx', 'apps/web/src/i18n/fi.ts', 'apps/web/src/leiri/maisema.tsx', 'apps/web/src/leiri/LeiriStage.tsx', 'apps/web/src/leiri/LeiriPlayer.tsx', 'apps/web/src/leiri/palikat.tsx', 'apps/web/src/leiri/puhelinosat.tsx', 'apps/web/src/leiri/uudet.ts', 'apps/web/src/leiri/uudetStage.tsx', 'apps/web/src/leiri/uudetPlayer.tsx', 'apps/web/src/leiri/kummitus.tsx', 'apps/web/src/leiri/osat.tsx', 'apps/web/src/kokeile/Kokeile.tsx', 'apps/web/src/host/Kokoelma.tsx', 'apps/web/src/host/Tiimit.tsx', 'apps/web/src/host/Paikat.tsx', 'apps/web/src/leiri/saunamittari.tsx', 'apps/web/src/esittely/osat.tsx', 'apps/web/src/esittely/kohtaukset.tsx', 'apps/web/src/esittely/Esittely.tsx'];
const out = {};
for (const f of lahteet) {
  let s = '';
  try {
    s = readFileSync(join(juuri, f), 'utf8');
  } catch {
    continue;
  }
  for (const sana of s.match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) ?? []) {
    const ikoni = kirjasto.icons[sana] ?? kirjasto.icons[kirjasto.aliases?.[sana]?.parent];
    // yksisanaiset nimet osuvat myös koodiin: otetaan vain lainausmerkeissä tai kuvalistassa olevat
    if (ikoni && (sana.includes('-') || new RegExp(`['"\\s|;]${sana}['"\\s|;]`).test(s))) out[sana] = ikoni.body.replace(/ fill="currentColor"/g, '');
  }
}
writeFileSync(join(juuri, 'apps/web/src/leiri/ikonit.json'), JSON.stringify(Object.fromEntries(Object.entries(out).sort())));
console.log(Object.keys(out).length, 'kuvaa');
