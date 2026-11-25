import { test, expect } from '@playwright/test';

test('Add the Backpack, see it in the cart, remove it @SD-117', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator(`[data-test='add-to-cart-sauce-labs-backpack']`).click();
  await expect(page.locator(`[data-test='remove-sauce-labs-backpack']`)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
  await page.locator(`[data-test='shopping-cart-link']`).click();
  await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
  await expect(page.getByText('$29.99', { exact: true })).toBeVisible();
  await page.locator(`[data-test='remove-sauce-labs-backpack']`).click();
  await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
});
