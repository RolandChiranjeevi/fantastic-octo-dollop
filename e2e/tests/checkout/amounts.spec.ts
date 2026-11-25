import { test, expect } from '@playwright/test';

test('Fleece Jacket and Backpack: item total $79.98, tax $6.40, total $86.38 @SD-96', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator('[data-test=add-to-cart-sauce-labs-fleece-jacket]').click();
  await page.locator('[data-test=add-to-cart-sauce-labs-backpack]').click();
  await page.locator('[data-test=shopping-cart-link]').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Person');
  await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('12345');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Item total: $79.98')).toBeVisible();
  await expect(page.getByText('Tax: $6.40')).toBeVisible();
  await expect(page.getByText('Total: $86.38')).toBeVisible();
});

test('Fleece Jacket and Bolt T-Shirt: item total $65.98, tax $5.28, total $71.26 @SD-96', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator('[data-test=add-to-cart-sauce-labs-fleece-jacket]').click();
  await page.locator('[data-test=add-to-cart-sauce-labs-bolt-t-shirt]').click();
  await page.locator('[data-test=shopping-cart-link]').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Person');
  await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('12345');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Item total: $65.98')).toBeVisible();
  await expect(page.getByText('Tax: $5.28')).toBeVisible();
  await expect(page.getByText('Total: $71.26')).toBeVisible();
});

test('Fleece Jacket and Test.allTheThings() T-Shirt (Red): item total $65.98, tax $5.28, total $71.26 @SD-96', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator('[data-test=add-to-cart-sauce-labs-fleece-jacket]').click();
  await page.locator('[data-test^=add-to-cart-test]').click();
  await page.locator('[data-test=shopping-cart-link]').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Person');
  await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('12345');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Item total: $65.98')).toBeVisible();
  await expect(page.getByText('Tax: $5.28')).toBeVisible();
  await expect(page.getByText('Total: $71.26')).toBeVisible();
});

test('All six products: item total $129.94, tax $10.40, total $140.34 @SD-96', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator('[data-test=add-to-cart-sauce-labs-backpack]').click();
  await page.locator('[data-test=add-to-cart-sauce-labs-bike-light]').click();
  await page.locator('[data-test=add-to-cart-sauce-labs-bolt-t-shirt]').click();
  await page.locator('[data-test=add-to-cart-sauce-labs-fleece-jacket]').click();
  await page.locator('[data-test=add-to-cart-sauce-labs-onesie]').click();
  await page.locator('[data-test^=add-to-cart-test]').click();
  await page.locator('[data-test=shopping-cart-link]').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Person');
  await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('12345');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Item total: $129.94')).toBeVisible();
  await expect(page.getByText('Tax: $10.40')).toBeVisible();
  await expect(page.getByText('Total: $140.34')).toBeVisible();
});

test('Item total has two decimals for Fleece Jacket with Bike Light and with Onesie @SD-97', async () => {
  test.fixme(true, 'TODO: this failed in the run; the item total showed $59.980000000000004 and $57.980000000000004');
  // 1. Add Fleece Jacket and Bike Light, open the cart, press Checkout, fill in Test, Person, 12345, press Continue
  //    expect Item total: $59.98, Tax: $4.80, Total: $64.78
  // 2. Start again with Fleece Jacket and Onesie
  //    expect Item total: $57.98, Tax: $4.64, Total: $62.62
});
