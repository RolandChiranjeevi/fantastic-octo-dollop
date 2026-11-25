import { test, expect } from '@playwright/test';

test('Enter in the postal code field opens checkout step two @SD-113', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator(`[data-test='add-to-cart-sauce-labs-backpack']`).click();
  await page.locator(`[data-test='shopping-cart-link']`).click();
  await page.locator(`[data-test='checkout']`).click();
  await page.locator(`[data-test='firstName']`).fill('Test');
  await page.locator(`[data-test='lastName']`).fill('Person');
  await page.locator(`[data-test='postalCode']`).fill('12345');
  await page.locator(`[data-test='postalCode']`).press('Enter');
  await expect(page).toHaveURL(/checkout-step-two/);
  await page.goto('/inventory.html');
  await page.locator(`[data-test='remove-sauce-labs-backpack']`).click();
});
