import { test, expect } from '@playwright/test';

test('Each missing checkout field gives its own error @SD-112', async ({ page }) => {
  await page.goto('/checkout-step-one.html');
  await page.locator(`[data-test='continue']`).click();
  await expect(page.getByText('Error: First Name is required')).toBeVisible();
  await page.locator(`[data-test='firstName']`).fill('Test');
  await page.locator(`[data-test='continue']`).click();
  await expect(page.getByText('Error: Last Name is required')).toBeVisible();
  await page.locator(`[data-test='lastName']`).fill('Person');
  await page.locator(`[data-test='continue']`).click();
  await expect(page.getByText('Error: Postal Code is required')).toBeVisible();
  await page.locator(`[data-test='cancel']`).click();
  await expect(page).toHaveURL(/cart/);
});
