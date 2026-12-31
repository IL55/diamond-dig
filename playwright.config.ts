import { defineConfig } from '@playwright/test';

const url = 'http://localhost:5199';

export default defineConfig({
  testDir: 'tests/integration',
  use: { baseURL: url, channel: 'chrome' },
  webServer: { command: 'npm run dev -- --port 5199 --strictPort', url },
});
