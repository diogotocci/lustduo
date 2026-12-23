import { defineConfig } from 'vitest/config';

// passWithNoTests holds only while the project has no source yet; drop it with the first test file.
export default defineConfig({
  test: { include: ['src/**/*.test.ts'], passWithNoTests: true },
});
