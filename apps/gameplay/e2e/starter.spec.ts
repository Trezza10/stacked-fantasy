import { test, expect } from '@playwright/test';

test('gameplay keeps diagnostics and appearance controls in Settings', async ({ page }) => {
  await page.goto('/league');
  await expect(page.getByRole('heading', { name: 'Connection check' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Toggle night theme' })).toHaveCount(0);
  await page.getByRole('link', { name: 'Settings', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Developer settings' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Toggle night theme' })).toBeVisible();
});

test('real same-origin gateway reaches the independent league service', async ({ request }) => {
  const response = await request.get('/api/ui/status');
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).toMatchObject({
    gateway: 'healthy',
    league: { service: 'Stacked.League', contractVersion: 1 },
  });
});

test('portrait navigation, both themes, and persisted preference', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/developer');
  await expect(page.getByRole('status')).toContainText(
    'Web app, gateway and league service are talking.',
  );
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    .toBeTruthy();
  await page.screenshot({ path: testInfo.outputPath('stadium-day.png'), fullPage: true });
  await page.getByRole('button', { name: 'Toggle night theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.screenshot({ path: testInfo.outputPath('stadium-night.png'), fullPage: true });
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  for (const [tab, heading] of [
    ['Roster', 'Your roster'],
    ['Matchup', 'Game day'],
    ['Cards', 'Your cards'],
  ]) {
    await nav.getByRole('link', { name: tab, exact: true }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    await expect(nav.getByRole('link', { name: tab, exact: true })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      .toBeTruthy();
  }
  expect(errors).toEqual([]);
});

test('unavailable API shows an honest error and can be retried', async ({ page }) => {
  await page.route('**/api/ui/status', (route) =>
    route.fulfill({
      status: 503,
      contentType: 'application/problem+json',
      body: JSON.stringify({ title: 'League service unavailable' }),
    }),
  );
  await page.goto('/developer');
  await expect(page.getByRole('status')).toContainText('Backend unavailable');
  await page.unroute('**/api/ui/status');
  await page.getByRole('button', { name: 'Check connection', exact: true }).click();
  await expect(page.getByRole('status')).toContainText(
    'Web app, gateway and league service are talking.',
  );
});

test('home-screen manifest and icons are served', async ({ request }) => {
  const manifest = await (await request.get('/manifest.webmanifest')).json();
  expect(manifest.display).toBe('standalone');
  for (const icon of manifest.icons) {
    const response = await request.get(icon.src);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()['content-type']).toMatch(/image\//);
  }
});
