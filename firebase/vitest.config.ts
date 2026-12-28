import { defineConfig } from 'vitest/config';

export default defineConfig({
  // säikeet: apuprosessin yhteys katkesi joskus lopetuksessa, jolloin tulos jäi tulostumatta
  test: { pool: 'threads', include: ['firebase/**/*.test.ts'], testTimeout: 20_000, fileParallelism: false },
});
