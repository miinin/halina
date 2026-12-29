import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { networkInterfaces } from 'node:os';
import { ikonipalat } from './scripts/ikonipalat.ts';
import { omaPaketti } from './scripts/omapaketti.ts';

/** dev:lan – hostin QR-koodi osoittaa koneen LAN-IP:hen */
function lanAddress(): string {
  for (const list of Object.values(networkInterfaces())) {
    for (const i of list ?? []) if (i.family === 'IPv4' && !i.internal) return i.address;
  }
  return 'localhost';
}

/** Julkaisun tunnus: sivu vertaa omaansa palvelimen versio.json-tiedostoon (src/lib/versio.ts). */
const VERSIO = process.env.GITHUB_SHA ?? String(Date.now());
const versio = (): Plugin => ({
  name: 'versio',
  apply: 'build',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'versio.json', source: JSON.stringify({ versio: VERSIO }) });
  },
});

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss(), versio(), ikonipalat()],
  // valmiit tiedostot eivät ole lähdekoodia: niiden muutos lataisi avoimet sivut uudelleen kesken testien
  server: { port: 5173, strictPort: true, watch: { ignored: ['**/dist/**', '**/dist-demo/**'] } },
  // dist-demo/ sisältää valmiin HTML-tiedoston, jota riippuvuushaku ei saa lukea
  optimizeDeps: { entries: ['index.html'] },
  define: {
    ...omaPaketti(),
    __VERSIO__: JSON.stringify(VERSIO),
    __LAN_ORIGIN__: JSON.stringify(
      command === 'serve' && process.argv.includes('--host') ? `http://${lanAddress()}:5173` : '',
    ),
  },
  build: { target: 'es2022', sourcemap: false, chunkSizeWarningLimit: 800 },
}));
