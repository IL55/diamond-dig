import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative paths, so the build also works under a GitHub Pages project path.
  base: './',
  test: { include: ['tests/unit/**/*.test.ts'] },
});
