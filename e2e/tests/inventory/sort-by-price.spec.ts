import { test, expect } from '@playwright/test';

test('Sort by price in both directions @SD-115', async ({ page }) => {
  await page.goto('/inventory.html');
  const prices = page.getByText(/^\$\d+\.\d\d$/);
  await page.locator(`[data-test='product-sort-container']`).selectOption({ label: 'Price (low to high)' });
  await expect(prices).toHaveText(['$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99']);
  await page.locator(`[data-test='product-sort-container']`).selectOption({ label: 'Price (high to low)' });
  await expect(prices).toHaveText(['$49.99', '$29.99', '$15.99', '$15.99', '$9.99', '$7.99']);
  await page.locator(`[data-test='product-sort-container']`).selectOption({ label: 'Name (A to Z)' });
  await expect(page.locator(`[data-test='product-sort-container'] option:checked`)).toHaveText('Name (A to Z)');
});
