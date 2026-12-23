import { expect, test } from '@playwright/test';

test('loads Travel Planner shell and switches theme', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'My Trips' })).toBeVisible();
  await expect(page.getByText('Sofia')).toBeVisible();

  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
