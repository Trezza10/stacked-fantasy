import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  expect: { timeout: 15000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: 'http://127.0.0.1:4200', browserName: 'chromium', trace: 'retain-on-failure' },
  projects: [
    {
      name: 'phone-360',
      use: { viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true },
    },
    {
      name: 'phone-430',
      use: { viewport: { width: 430, height: 932 }, isMobile: true, hasTouch: true },
    },
  ],
});
