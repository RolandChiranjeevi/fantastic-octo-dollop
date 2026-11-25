import { test, expect } from '@playwright/test';

test('Reset App State shows the start state without a reload @SD-119', async ({ page }) => {
  test.fail(true, 'BUG: Reset App State empties the badge but leaves the Remove buttons and the sort choice until a reload'); // passes while the bug is there; goes red when it is fixed, then remove this line
  await page.goto('/inventory.html');
  await page.locator(`[data-test='add-to-cart-sauce-labs-onesie']`).click();
  await page.locator(`[data-test='add-to-cart-sauce-labs-backpack']`).click();
  await page.locator(`[data-test='product-sort-container']`).selectOption({ label: 'Price (high to low)' });
  await expect(page.getByRole('button', { name: 'Cart, 2 items' })).toBeVisible();
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByRole('button', { name: 'Reset App State' }).click();
  await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  await expect(page.locator(`[data-test='add-to-cart-sauce-labs-onesie']`)).toBeVisible();
  await expect(page.locator(`[data-test='add-to-cart-sauce-labs-backpack']`)).toBeVisible();
  await expect(page.locator(`[data-test='product-sort-container'] option:checked`)).toHaveText('Name (A to Z)');
});
