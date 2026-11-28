import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('card shelf filters and target sheet remain local previews', async ({ page }) => {
  const writes: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/api/') && !['GET', 'HEAD', 'OPTIONS'].includes(request.method()))
      writes.push(request.url());
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/cards');
  await expect(page.getByText('Design preview', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Boosts', exact: true }).click();
  await expect(page.locator('.shelf-card')).toHaveCount(2);
  await page.getByRole('button', { name: 'Next card', exact: true }).click();
  await expect(page.locator('.card-description h2')).toHaveText('Target Boost');
  await page.getByRole('button', { name: 'Play Card', exact: true }).click();
  const sheet = page.getByRole('dialog', { name: 'Choose a sample player' });
  await expect(sheet).toBeVisible();
  await sheet.getByRole('button', { name: /Saquon Barkley/ }).click();
  const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(accessibility.violations).toEqual([]);
  await sheet.getByRole('button', { name: 'Preview on player', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('No inventory or score was changed');
  expect(writes).toEqual([]);
  await page.getByRole('button', { name: 'Wildcards', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'No wildcards here yet' })).toBeVisible();
});

test('roster bench and player stack can be inspected', async ({ page }) => {
  await page.goto('/roster');
  await page.getByRole('button', { name: 'Bench', exact: true }).click();
  await expect(page.getByRole('button', { name: 'View Jordan Love', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'View Jalen Hurts', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Starters', exact: true }).click();
  await page
    .locator('.roster-row')
    .filter({ hasText: 'Saquon Barkley' })
    .getByRole('button', { name: 'View Saquon Barkley card stack' })
    .click();
  const dialog = page.getByRole('dialog', { name: 'Saquon Barkley' });
  await expect(dialog.getByRole('heading', { name: 'Player stack' })).toBeVisible();
  await expect(dialog.locator('.stack-effect').filter({ hasText: 'Workhorse' })).toBeVisible();
  const accessibility = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(accessibility.violations).toEqual([]);
  await dialog.getByRole('button', { name: 'Close player' }).click();
  await expect(dialog).toHaveCount(0);
});

test('secondary league views are linked and preview preferences work', async ({ page }) => {
  await page.goto('/league');
  await page.getByRole('link', { name: /Full standings/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Standings');
  await page.goto('/waivers');
  await page.getByLabel('Search players or teams').fill('Charbonnet');
  await expect(page.locator('.pool-player')).toHaveCount(1);
  await page.goto('/profile');
  await page.getByRole('button', { name: 'Stadium Night', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const toggle = page.getByRole('switch', { name: 'Injury Alerts', exact: true });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-checked', 'false');
  await page.getByRole('button', { name: 'Stadium Day', exact: true }).click();
});
