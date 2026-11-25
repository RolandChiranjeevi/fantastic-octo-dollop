import { test, expect } from '@playwright/test';

test('Checkout step one asks for first name, last name and postal code in turn @SD-94', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator('[data-test=add-to-cart-sauce-labs-backpack]').click();
  await page.locator('[data-test=shopping-cart-link]').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Error: First Name')).toBeVisible();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Error: Last Name')).toBeVisible();
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Person');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Error: Postal Code')).toBeVisible();
});

test('A first name of only spaces is refused @SD-95', async () => {
  test.fixme(true, 'TODO: this failed in the run (spaces only was accepted); a person decides whether spaces only counts as empty');
  // 1. Add Sauce Labs Backpack, open the cart and press Checkout
  // 2. Type three spaces in First Name, Person in Last Name and 12345 in Zip/Postal Code
  // 3. Press Continue: expect the First Name error and to stay on checkout step one
});
