// Oma paketti: perheen omat tehtävät. Tiedosto packages/content/src/packs/oma.ts ei ole gitissä, koska koodi on julkinen.
//   node tools/paketti.mjs            tekee tiedoston, jos se puuttuu: ympäristömuuttujasta OMA_PAKETTI tai tyhjän pohjan
//   node tools/paketti.mjs --pakkaa   tulostaa paketin yhtenä rivinä: node tools/paketti.mjs --pakkaa | gh secret set OMA_PAKETTI
// Julkaisu lukee paketin salaisuudesta OMA_PAKETTI, joten se pitää tallentaa uudelleen aina, kun paketti muuttuu.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';

const TIEDOSTO = fileURLToPath(new URL('../packages/content/src/packs/oma.ts', import.meta.url));
const RIVIT = ['VISA_RIVIT', 'SUURENNUS_RIVIT', 'PIIRRA_RIVIT', 'SUTKAUS_RIVIT', 'KARTTA_RIVIT', 'LAHIN_RIVIT', 'HUIJARI_RIVIT', 'ENITEN_RIVIT', 'MITTARI_RIVIT', 'ESINEET', 'PALAT', 'POTY_RIVIT', 'SAANNOT_RIVIT', 'KOIRAT'];
const TYHJA = `// Oma paketti (tools/paketti.mjs). Rivimuodot ovat samat kuin tiedostoissa leiri-lisaa.ts ja uudet.ts.
// Kun NIMI on tyhjä, pakettia ei näytetä pelissä.
export const NIMI = '';
${RIVIT.map((x) => `export const ${x} = \`\`;`).join('\n')}
`;

if (process.argv.includes('--pakkaa')) process.stdout.write(gzipSync(readFileSync(TIEDOSTO), { level: 9 }).toString('base64'));
else if (process.env.OMA_PAKETTI) {
  writeFileSync(TIEDOSTO, gunzipSync(Buffer.from(process.env.OMA_PAKETTI, 'base64')));
  console.log('oma paketti: luettu salaisuudesta');
} else if (!existsSync(TIEDOSTO)) {
  writeFileSync(TIEDOSTO, TYHJA);
  console.log('oma paketti: tyhjä pohja');
}
