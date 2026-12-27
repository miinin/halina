// Poimii ikonit.json-tiedostosta ne kuvat, joiden nimi on sovelluksen omassa koodissa (valikot, roolit, vaiheet):
// ne ovat sivulla heti, ja tehtävien kuvat ladataan taustalla. Aja aina, kun koodiin tulee uusi kuva.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../src', import.meta.url));
export function perusKuvat() {
  const kaikki = JSON.parse(readFileSync(join(src, 'leiri/ikonit.json'), 'utf8'));
  const koodi = readdirSync(src, { recursive: true }).map(String).filter((f) => /\.tsx?$/.test(f) && !f.includes('.test.')).map((f) => readFileSync(join(src, f), 'utf8')).join('\n');
  return Object.fromEntries(Object.entries(kaikki).filter(([n]) => new RegExp(`['"\`]([a-z0-9-]+ )*${n}( [a-z0-9-]+)*['"\`]`).test(koodi)));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const k = perusKuvat();
  writeFileSync(join(src, 'leiri/ikonit-perus.json'), JSON.stringify(k));
  console.log(Object.keys(k).length, 'kuvaa');
}
