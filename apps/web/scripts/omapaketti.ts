import { readFileSync } from 'node:fs';

/** Oman paketin nimi sovellukselle ilman, että koko sisältö ladataan. Tyhjä nimi piilottaa paketin (tools/paketti.mjs). */
export const omaPaketti = () => ({
  __OMA_PAKETTI__: JSON.stringify(/NIMI = '([^']*)'/.exec(readFileSync(new URL('../../../packages/content/src/packs/oma.ts', import.meta.url), 'utf8'))?.[1] ?? ''),
});
