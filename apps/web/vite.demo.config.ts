import { readdirSync } from 'node:fs';
import { basename } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { omaPaketti } from './scripts/omapaketti.ts';

/** Tiedosto ei saa paisua: Suurennuslasin valokuvista mukaan tulee joka kahdeksas, ja muiden tilalla on siluetti. */
const lahikuvat = readdirSync(new URL('./src/assets/lahikuvat/', import.meta.url)).filter((x) => x.endsWith('.webp')).sort();
const osaLahikuvista: Plugin = {
  name: 'osa-lahikuvista',
  enforce: 'pre',
  // Kuvaoperaation kuvat eivät mahdu demoon: tyhjä lista piilottaa pelin sen valikosta
  load: (id) => /[\\/]engine[\\/]src[\\/]koodikuvat\.ts/.test(id) ? 'export const KOODIKUVAT = []' : /[\\/]leiri[\\/]((taustat|kuvat|paidat|verivisa)[\\/](pieni[\\/])?|logot[\\/](kokoelma|luokka)-)[^\\/]+\.webp|[\\/]assets[\\/](koodikuvat([\\/]isot)?|hahmot([\\/]pieni)?|paikat[\\/]pieni)[\\/][^\\/]+\.webp/.test(id) ? "export default ''" : (/[\\/]lahikuvat[\\/][^\\/]+\.webp/.test(id) && lahikuvat.indexOf(basename(id.split('?')[0])) % 8 ? "export default ''" : null),
};

/** Selaindemo: yksi itsenäinen HTML-tiedosto ilman Firebasea (scripts/build-demo.mjs inlinettaa). */
export default defineConfig({
  plugins: [osaLahikuvista, react(), tailwindcss()],
  define: { ...omaPaketti(), __IKONIT__: '""', __LAN_ORIGIN__: '""' },
  build: {
    outDir: 'dist-demo',
    emptyOutDir: true,
    target: 'es2022',
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    modulePreload: false,
    rollupOptions: { input: 'demo.html', output: { inlineDynamicImports: true } },
  },
});
