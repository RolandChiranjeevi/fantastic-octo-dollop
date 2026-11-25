import { test, expect } from '@playwright/test';

test('Adding and removing products updates the cart badge and buttons @SD-93', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  await page.locator('[data-test=add-to-cart-sauce-labs-backpack]').click();
  await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
  await expect(page.locator('[data-test=remove-sauce-labs-backpack]')).toBeVisible();
  await page.locator('[data-test=add-to-cart-sauce-labs-bike-light]').click();
  await page.locator('[data-test=add-to-cart-sauce-labs-bolt-t-shirt]').click();
  await page.locator('[data-test=add-to-cart-sauce-labs-fleece-jacket]').click();
  await page.locator('[data-test=add-to-cart-sauce-labs-onesie]').click();
  await page.locator('[data-test^=add-to-cart-test]').click();
  await expect(page.getByRole('button', { name: 'Cart, 6 items' })).toBeVisible();
  await page.locator('[data-test=remove-sauce-labs-backpack]').click();
  await expect(page.getByRole('button', { name: 'Cart, 5 items' })).toBeVisible();
  await expect(page.locator('[data-test=add-to-cart-sauce-labs-backpack]')).toBeVisible();
});
