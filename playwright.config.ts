import { defineConfig } from '@playwright/test';

const url = 'http://localhost:5199';

export default defineConfig({
  testDir: 'tests/integration',
  use: {
    baseURL: url,
    channel: 'chrome',
    // Hidden local addresses need network support that build servers often lack.
    launchOptions: { args: ['--disable-features=WebRtcHideLocalIpsWithMdns'] },
  },
  webServer: { command: 'npm run dev', url, reuseExistingServer: true },
});
