import { test, expect } from '@playwright/test';

test('Reset App State empties the cart @SD-103', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator('[data-test=add-to-cart-sauce-labs-bike-light]').click();
  await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByRole('button', { name: 'Reset App State' }).click();
  await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
});
