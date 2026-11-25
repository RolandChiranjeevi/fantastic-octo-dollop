import { test, expect } from '@playwright/test';

test('Sort by name in both directions @SD-116', async ({ page }) => {
  await page.goto('/inventory.html');
  const names = page.getByText(/^(Sauce Labs (Backpack|Bike Light|Bolt T-Shirt|Fleece Jacket|Onesie)|Test\.allTheThings\(\) T-Shirt \(Red\))$/);
  await page.locator(`[data-test='product-sort-container']`).selectOption({ label: 'Name (Z to A)' });
  await expect(names).toHaveText(['Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Onesie', 'Sauce Labs Fleece Jacket', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Bike Light', 'Sauce Labs Backpack']);
  await page.locator(`[data-test='product-sort-container']`).selectOption({ label: 'Name (A to Z)' });
  await expect(names).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Fleece Jacket', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)']);
});
