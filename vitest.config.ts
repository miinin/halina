import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    setupFiles: ['tools/testitauko.ts'],
    // laskentaa vaativat testit eivät saa kaatua siihen, että kone on samaan aikaan kuormitettu
    testTimeout: 30_000,
    include: ['packages/*/src/**/*.test.ts', 'apps/web/src/**/*.test.ts', 'tools/*.test.mjs'],
  },
});
