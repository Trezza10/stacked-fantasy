import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('all shell routes are accessible in both Stadium themes', async ({ page }, testInfo) => {
  test.setTimeout(120000);
  for (const theme of ['light', 'dark']) {
    await page.addInitScript((value) => localStorage.setItem('stacked-theme', value), theme);
    for (const route of [
      'league',
      'roster',
      'matchup',
      'cards',
      'developer',
      'standings',
      'waivers',
      'trades',
      'activity',
      'profile',
      'players',
      'developer/players',
    ]) {
      await page.goto('/' + route);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      if (route !== 'developer') {
        // Page names stay accessible without a visible title block above the content.
        await expect(page.locator('.preview-page h1')).toHaveCSS('clip-path', 'inset(50%)');
        await expect(page.locator('.preview-page h1')).toHaveCSS('height', '1px');
      }
      await page.evaluate(() => document.fonts.ready);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      expect(results.violations).toEqual([]);
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
        .toBeTruthy();
      await page.screenshot({ path: testInfo.outputPath(`${route}-${theme}.png`), fullPage: true });
    }
  }
});

test('keyboard navigation and independent theme preferences', async ({ browser }) => {
  const first = await browser.newContext();
  const second = await browser.newContext();
  try {
    const a = await first.newPage();
    const b = await second.newPage();
    await a.emulateMedia({ colorScheme: 'light' });
    await b.emulateMedia({ colorScheme: 'light' });
    await a.goto('http://127.0.0.1:4200/developer');
    await b.goto('http://127.0.0.1:4200/league');
    await a.getByRole('button', { name: 'Toggle night theme' }).click();
    await expect(a.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(b.locator('html')).toHaveAttribute('data-theme', 'light');
    const settings = b.getByRole('link', { name: 'Settings', exact: true });
    await settings.focus();
    await b.keyboard.press('Enter');
    await expect(b.getByRole('heading', { name: 'Developer settings' })).toBeVisible();
  } finally {
    await first.close();
    await second.close();
  }
});

test('SignalR WebSocket passes through the Angular proxy', async ({ page }) => {
  await page.goto('/developer');
  const result = await page.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const url = new URL('/hubs/diagnostics', location.href);
        url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
        const socket = new WebSocket(url);
        const timer = setTimeout(() => {
          socket.close();
          reject(new Error('WebSocket timed out'));
        }, 10000);
        let ready = false;
        socket.onopen = () =>
          socket.send(JSON.stringify({ protocol: 'json', version: 1 }) + '\x1e');
        socket.onerror = () => {
          clearTimeout(timer);
          reject(new Error('WebSocket failed'));
        };
        socket.onmessage = (event) => {
          for (const part of String(event.data).split('\x1e').filter(Boolean)) {
            const message = JSON.parse(part);
            if (!ready && !message.type) {
              ready = true;
              socket.send(
                JSON.stringify({ type: 1, invocationId: '1', target: 'Ping', arguments: [] }) +
                  '\x1e',
              );
            } else if (message.type === 3) {
              clearTimeout(timer);
              socket.close();
              resolve(message.result);
            }
          }
        };
      }),
  );
  expect(result).toBe('pong');
});
