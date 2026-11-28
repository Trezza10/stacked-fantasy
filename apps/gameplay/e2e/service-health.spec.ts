import { expect, test } from '@playwright/test';

test('Settings shows real health and distinguishes planned services', async ({ page }) => {
  await page.goto('/developer');
  const services = page.getByRole('list', { name: 'Microservice status' });
  await expect(services.getByRole('listitem')).toHaveCount(12);
  for (const id of ['gateway', 'league', 'player-directory']) {
    await expect(services.locator(`[data-service="${id}"]`)).toContainText('Healthy');
  }
  await expect(services.locator('[data-service="competition"]')).toContainText('Not implemented');
  await page.route('**/api/ui/services', async (route) => {
    const response = await route.fetch();
    const body = await response.json();
    body.services.find((service: { id: string }) => service.id === 'player-directory').status =
      'unavailable';
    await route.fulfill({ response, json: body });
  });
  await page.getByRole('button', { name: 'Refresh service status', exact: true }).click();
  await expect(services.locator('[data-service="player-directory"]')).toContainText('Unavailable');
  await expect(services.locator('[data-service="league"]')).toContainText('Healthy');
  await page.unroute('**/api/ui/services');
  await page.getByRole('button', { name: 'Refresh service status', exact: true }).click();
  await expect(services.locator('[data-service="player-directory"]')).toContainText('Healthy');
  await page.goto('/league');
  await expect(page.getByRole('heading', { name: 'Microservices', exact: true })).toHaveCount(0);
});

test('unreachable status endpoint clears old health and can be retried', async ({ page }) => {
  await page.goto('/developer');
  await expect(page.getByRole('list', { name: 'Microservice status' })).toBeVisible();
  await page.route('**/api/ui/services', (route) => route.abort('failed'));
  await page.getByRole('button', { name: 'Refresh service status', exact: true }).click();
  await expect(
    page.getByText('Service status unavailable. Check the gateway connection and retry.'),
  ).toBeVisible();
  await expect(page.getByRole('list', { name: 'Microservice status' })).toHaveCount(0);
  await page.unroute('**/api/ui/services');
  await page.getByRole('button', { name: 'Refresh service status', exact: true }).click();
  await expect(page.getByRole('list', { name: 'Microservice status' })).toBeVisible();
});
