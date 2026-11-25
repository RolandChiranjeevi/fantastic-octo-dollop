import { test, expect } from '@playwright/test';

test('Spinner page shows all six products @SD-104', async ({ page }) => {
  await page.goto('/dynamic-catalog-spinner.html');
  await expect(page.getByText('Sauce Labs Bike Light', { exact: true })).toBeVisible({ timeout: 15000 });
  await expect(page.getByText('Sauce Labs Bolt T-Shirt', { exact: true })).toBeVisible({ timeout: 15000 });
  await expect(page.getByText('Sauce Labs Onesie', { exact: true })).toBeVisible({ timeout: 15000 });
  await expect(page.getByText('Test.allTheThings() T-Shirt (Red)', { exact: true })).toBeVisible({ timeout: 15000 });
  await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible({ timeout: 15000 });
  await expect(page.getByText('Sauce Labs Fleece Jacket', { exact: true })).toBeVisible({ timeout: 15000 });
});
