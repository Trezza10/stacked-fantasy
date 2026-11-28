import { expect, test } from '@playwright/test';

test('directory reads persisted identities through the BFF with historical/universe isolation', async ({
  page,
}) => {
  const responses: string[] = [];
  page.on('response', (response) => {
    if (response.url().includes('/api/ui/players') && response.ok()) responses.push(response.url());
  });
  await page.goto('/developer');
  await page.getByRole('link', { name: 'Inspect player directory', exact: true }).click();
  const players = page.getByRole('region', { name: 'Football players' });
  await expect(players.getByText('Alex Mercer', { exact: true })).toBeVisible();
  await expect(page.getByText('Development fixture · Fictional football players')).toBeVisible();
  await page.getByLabel('Team/position on date').fill('2024-09-30');
  await expect(players.locator('article').filter({ hasText: 'Alex Mercer' })).toContainText(
    'NORTH',
  );
  await page.getByLabel('Team/position on date').fill('2024-10-01');
  await expect(players.locator('article').filter({ hasText: 'Alex Mercer' })).toContainText(
    'SOUTH',
  );
  await page
    .getByLabel('Football universe')
    .selectOption({ label: 'Independent development fixture' });
  await expect(players.locator('article')).toHaveCount(1);
  await expect(players).toContainText('WEST · WR');
  await page.getByLabel('Search players or teams').fill('no such player');
  await expect(players).toContainText('No players match this date or search.');
  expect(responses.length).toBeGreaterThanOrEqual(4);
});

test('directory loading failure is honest and retry recovers', async ({ page }) => {
  await page.route('**/api/ui/players*', (route) =>
    route.fulfill({
      status: 503,
      contentType: 'application/problem+json',
      body: '{"title":"Player directory unavailable"}',
    }),
  );
  await page.goto('/players?source=directory');
  await expect(page.getByRole('alert')).toContainText('Players unavailable');
  await expect(page.locator('.directory-player')).toHaveCount(0);
  await page.unroute('**/api/ui/players*');
  await page.getByRole('button', { name: 'Retry', exact: true }).click();
  await expect(page.getByText('Alex Mercer', { exact: true })).toBeVisible();
});
