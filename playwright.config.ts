import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

const localChromium = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

export default defineConfig({
  testDir: 'e2e',
  timeout: 540_000,
  // testejä ajetaan monta rinnakkain: kuormitetulla koneella sivun lataus voi viedä yli oletuksen (5 s)
  expect: { timeout: 10_000 },
  use: {
    baseURL: 'http://localhost:5173',
    // PW_CHANNEL=msedge käyttää koneen omaa selainta ilman Playwrightin latausta
    channel: process.env.PW_CHANNEL,
    launchOptions: { args: ['--mute-audio', '--disable-gpu'], ...(existsSync(localChromium) ? { executablePath: localChromium } : {}) },
  },
  webServer: {
    command: 'npm run web',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
