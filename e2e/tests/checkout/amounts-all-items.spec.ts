import { test, expect } from '@playwright/test';

test('Totals and confirmation for a cart with every item @SD-111', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator(`[data-test='add-to-cart-sauce-labs-backpack']`).click();
  await page.locator(`[data-test='add-to-cart-sauce-labs-bike-light']`).click();
  await page.locator(`[data-test='add-to-cart-sauce-labs-bolt-t-shirt']`).click();
  await page.locator(`[data-test='add-to-cart-sauce-labs-fleece-jacket']`).click();
  await page.locator(`[data-test='add-to-cart-sauce-labs-onesie']`).click();
  await page.locator(`[data-test='add-to-cart-test.allthethings()-t-shirt-(red)']`).click();
  await expect(page.getByRole('button', { name: 'Cart, 6 items' })).toBeVisible();
  await page.locator(`[data-test='shopping-cart-link']`).click();
  await page.locator(`[data-test='checkout']`).click();
  await page.locator(`[data-test='firstName']`).fill('Test');
  await page.locator(`[data-test='lastName']`).fill('Person');
  await page.locator(`[data-test='postalCode']`).fill('12345');
  await page.locator(`[data-test='continue']`).click();
  await expect(page.getByText('Item total: $129.94', { exact: true })).toBeVisible();
  await expect(page.getByText('Tax: $10.40', { exact: true })).toBeVisible();
  await expect(page.getByText('Total: $140.34', { exact: true })).toBeVisible();
  await page.locator(`[data-test='finish']`).click();
  await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
});
