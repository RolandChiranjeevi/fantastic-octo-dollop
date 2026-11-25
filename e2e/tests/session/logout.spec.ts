import { test, expect } from '@playwright/test';

test('Logout, then a protected page leads to the login @SD-120', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByRole('button', { name: 'Logout' }).click();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await page.goto('/cart.html');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});
