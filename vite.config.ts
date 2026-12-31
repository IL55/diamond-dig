import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative paths, so the build also works under a GitHub Pages project path.
  base: './',
  // A fixed port, so the integration tests can reuse a dev server that is already running.
  server: { port: 5199, strictPort: true },
  test: { include: ['tests/unit/**/*.test.ts'] },
});
