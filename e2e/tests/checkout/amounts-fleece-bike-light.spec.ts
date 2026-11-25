import { test, expect } from '@playwright/test';

test('Totals for Fleece Jacket and Bike Light @SD-110', async ({ page }) => {
  test.fail(true, 'BUG: the item total shows floating-point noise ($59.980000000000004) instead of $59.98'); // passes while the bug is there; goes red when it is fixed, then remove this line
  await page.goto('/inventory.html');
  await page.locator(`[data-test='add-to-cart-sauce-labs-fleece-jacket']`).click();
  await page.locator(`[data-test='add-to-cart-sauce-labs-bike-light']`).click();
  await expect(page.getByRole('button', { name: 'Cart, 2 items' })).toBeVisible();
  await page.locator(`[data-test='shopping-cart-link']`).click();
  await page.locator(`[data-test='checkout']`).click();
  await page.locator(`[data-test='firstName']`).fill('Test');
  await page.locator(`[data-test='lastName']`).fill('Person');
  await page.locator(`[data-test='postalCode']`).fill('12345');
  await page.locator(`[data-test='continue']`).click();
  await expect(page.getByText('Item total: $59.98', { exact: true })).toBeVisible();
  await expect(page.getByText('Tax: $4.80', { exact: true })).toBeVisible();
  await expect(page.getByText('Total: $64.78', { exact: true })).toBeVisible();
  await page.locator(`[data-test='finish']`).click();
  await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
});
