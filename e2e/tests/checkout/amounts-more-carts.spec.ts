import { test, expect } from '@playwright/test';

const buy = async (page, slugs) => {
  await page.goto('/inventory.html');
  for (const slug of slugs) {
    await page.locator('[data-test="add-to-cart-' + slug + '"]').click();
  }
  await page.goto('/checkout-step-one.html');
  await page.locator('[data-test="firstName"]').fill('Test');
  await page.locator('[data-test="lastName"]').fill('Person');
  await page.locator('[data-test="postalCode"]').fill('12345');
  await page.locator('[data-test="continue"]').click();
};

test('Totals for Fleece Jacket and Backpack @SD-124', async ({ page }) => {
  await buy(page, ['sauce-labs-fleece-jacket', 'sauce-labs-backpack']);
  await expect(page.getByText('Item total: $79.98', { exact: true })).toBeVisible();
  await expect(page.getByText('Tax: $6.40', { exact: true })).toBeVisible();
  await expect(page.getByText('Total: $86.38', { exact: true })).toBeVisible();
  await page.locator('[data-test="finish"]').click();
});

test('Totals for the Onesie alone @SD-125', async ({ page }) => {
  await buy(page, ['sauce-labs-onesie']);
  await expect(page.getByText('Item total: $7.99', { exact: true })).toBeVisible();
  await expect(page.getByText('Tax: $0.64', { exact: true })).toBeVisible();
  await expect(page.getByText('Total: $8.63', { exact: true })).toBeVisible();
  await page.locator('[data-test="finish"]').click();
});

test('Totals for Fleece Jacket and Bolt T-Shirt @SD-126', async ({ page }) => {
  await buy(page, ['sauce-labs-fleece-jacket', 'sauce-labs-bolt-t-shirt']);
  await expect(page.getByText('Item total: $65.98', { exact: true })).toBeVisible();
  await expect(page.getByText('Tax: $5.28', { exact: true })).toBeVisible();
  await expect(page.getByText('Total: $71.26', { exact: true })).toBeVisible();
  await page.locator('[data-test="finish"]').click();
});
