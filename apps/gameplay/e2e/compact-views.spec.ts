import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('Team is compact and Matchup aligns opposing lineup slots', async ({ page }) => {
  await page.goto('/roster');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(nav.getByRole('link')).toHaveCount(5);
  await expect(nav.getByRole('link', { name: 'Players', exact: true })).toBeVisible();
  await expect(page.locator('.roster-row')).toHaveCount(9);
  const metrics = await page.evaluate(() => {
    const bottom = document.querySelector('nav')!.getBoundingClientRect().top;
    return {
      header: document.querySelector('header')!.getBoundingClientRect().height,
      visible: [...document.querySelectorAll('.roster-row')].filter(
        (row) => row.getBoundingClientRect().bottom <= bottom,
      ).length,
    };
  });
  expect(metrics.header).toBeLessThan(80);
  expect(metrics.visible).toBeGreaterThanOrEqual(6);
  await page.getByRole('link', { name: 'Add players', exact: true }).click();
  await expect(page.getByLabel('Search players or teams')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Directory', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'League preview', exact: true })).toHaveCount(0);
  await nav.getByRole('link', { name: 'Matchup', exact: true }).click();
  await expect(page.locator('.match-pair')).toHaveCount(9);
  await expect(page.locator('.match-pair').nth(0)).toContainText('J. Hurts');
  await expect(page.locator('.match-pair').nth(0)).toContainText('L. Jackson');
  await expect(page.locator('.match-pair').nth(2)).toContainText('J. Cook');
  await expect(page.locator('.match-pair').nth(2)).toContainText('K. Williams');
});

test('Players supports watchlists, distinct add/claim drafts and no domain writes', async ({
  page,
}) => {
  const writes: string[] = [];
  page.on('request', (r) => {
    if (r.url().includes('/api/') && !['GET', 'HEAD', 'OPTIONS'].includes(r.method()))
      writes.push(r.url());
  });
  await page.goto('/players');
  await expect(page.getByLabel('Sort players')).toHaveValue('Projection');
  await page.getByLabel('Sort players').selectOption('Name');
  await expect(page.locator('.pool-player').first()).toContainText('Brock Purdy');
  await page.getByLabel('Sort players').selectOption('Projection');
  await page.getByLabel('Player availability').selectOption('Free agents');
  await expect(page.locator('.pool-player')).toHaveCount(5);
  await page.getByRole('button', { name: 'Watch Brock Purdy', exact: true }).click();
  await page.getByRole('button', { name: 'Watchlist', exact: true }).click();
  await expect(page.locator('.pool-player')).toHaveCount(1);
  await page.reload();
  await expect(page.locator('.pool-player')).toHaveCount(1);
  await page.getByRole('button', { name: 'Add Brock Purdy', exact: true }).click();
  let dialog = page.getByRole('dialog', { name: 'Add Brock Purdy' });
  await dialog.getByLabel('Player to drop (optional)').selectOption('Jordan Love');
  await dialog.getByRole('button', { name: 'Save preview draft', exact: true }).click();
  await page.getByRole('button', { name: 'Available', exact: true }).click();
  await page.getByLabel('Player availability').selectOption('Waivers');
  await page.getByRole('button', { name: 'Claim Zach Charbonnet', exact: true }).click();
  dialog = page.getByRole('dialog', { name: 'Claim Zach Charbonnet' });
  await dialog.getByLabel('Bid', { exact: true }).fill('7');
  const a11y = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(a11y.violations).toEqual([]);
  await dialog.getByRole('button', { name: 'Save preview draft', exact: true }).click();
  await page.getByRole('button', { name: /^Drafts/ }).click();
  await expect(page.getByRole('region', { name: 'Acquisition drafts' })).toContainText('Bid 7');
  await expect(page.getByText('Preview drafts · This session only · Not submitted')).toBeVisible();
  await page.getByRole('button', { name: 'Move Zach Charbonnet draft up' }).click();
  await expect(page.locator('.draft-row').first()).toContainText('Zach Charbonnet');
  await page.getByRole('button', { name: 'Cancel Zach Charbonnet draft' }).click();
  await expect(page.locator('.draft-row')).toHaveCount(1);
  expect(writes).toEqual([]);
  await page.goto('/waivers');
  await expect(page).toHaveURL(/\/players\?tab=Waivers$/);
  await expect(page.locator('.pool-player')).toHaveCount(3);
});

test('Directory remains server-backed and shares player detail without invented ownership', async ({
  page,
}) => {
  await page.goto('/players?source=directory');
  await expect(page.getByText('Alex Mercer', { exact: true })).toBeVisible();
  await expect(page.getByLabel('Football universe')).toHaveCount(0);
  await expect(page.getByText(/Ownership unavailable/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add Alex Mercer' })).toHaveCount(0);
  await page.getByRole('button', { name: 'View Alex Mercer', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Alex Mercer' });
  await expect(dialog).toContainText('Directory record');
  await expect(dialog).toContainText('Card attachments unavailable.');
  await dialog.getByRole('button', { name: 'Cards', exact: true }).click();
  await expect(dialog).toContainText('Card attachments are not connected to Directory records.');
  await dialog.getByRole('button', { name: 'Game log', exact: true }).click();
  await expect(dialog).toContainText('Game-by-game statistics are not connected yet.');
  await dialog.getByRole('button', { name: 'News', exact: true }).click();
  await expect(dialog).toContainText('No news feed is connected yet.');
  await dialog.getByRole('button', { name: 'Close player', exact: true }).click();
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Players', exact: true })
    .click();
  await expect(page.getByLabel('Player availability')).toBeVisible();
  await expect(page.locator('.pool-player')).toHaveCount(8);
  await expect(page.getByText('Alex Mercer', { exact: true })).toHaveCount(0);
});
