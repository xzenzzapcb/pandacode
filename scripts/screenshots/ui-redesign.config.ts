import { defineConfig } from '@playwright/test';

const port = 1438;
const chrome = process.env.PANDACODE_TEST_CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export default defineConfig({
  testDir: '.',
  testMatch: ['ui-redesign-matrix.spec.ts'],
  timeout: 120_000,
  workers: 1,
  reporter: 'list',
  outputDir: '/tmp/pandacode-ui-redesign-matrix/results',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    viewport: { width: 1440, height: 940 },
    deviceScaleFactor: 2,
    launchOptions: { executablePath: chrome },
    reducedMotion: 'reduce',
  },
  webServer: {
    command: `npx vite --host 127.0.0.1 --port ${port} --strictPort`,
    cwd: '../..',
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
