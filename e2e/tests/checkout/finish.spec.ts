import { test, expect } from '@playwright/test';

test('A finished order shows the thank-you page and empties the cart @SD-98', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator('[data-test=add-to-cart-sauce-labs-backpack]').click();
  await page.locator('[data-test=shopping-cart-link]').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Person');
  await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('12345');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Checkout: Overview')).toBeVisible();
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  await page.getByRole('button', { name: 'Back Home' }).click();
  await expect(page).toHaveURL(/inventory/);
});
