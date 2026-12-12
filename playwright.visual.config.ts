import { defineConfig, devices } from '@playwright/test';

const PORT = 4174;

/** `npm run test:visual`: every screen in tests/visual/screens.ts against its approved baseline. */
export default defineConfig({
  testDir: './tests/visual',
  outputDir: './test-results/visual',
  workers: 1,
  reporter: 'list',
  // One baseline per screen, not per OS: the approved images were taken on Windows.
  snapshotPathTemplate: '{testDir}/approved/{arg}{ext}',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://localhost:${String(PORT)}`,
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
    trace: 'off',
    // Headless Chromium hides scrollbars; real browsers show them, and they take width.
    launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] },
  },
  webServer: {
    // The dev server also serves the test-only pages in tests/visual/fixtures/ (never built).
    command: `npx vite --port ${String(PORT)} --strictPort`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
});
