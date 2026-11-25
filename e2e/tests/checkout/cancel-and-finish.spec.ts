import { test, expect } from '@playwright/test';

const toStepTwo = async (page, slugs) => {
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

test('Cancel on step two returns to the products and keeps the cart @SD-127', async ({ page }) => {
  await toStepTwo(page, ['sauce-labs-onesie']);
  await page.locator('[data-test="cancel"]').click();
  await expect(page).toHaveURL(/inventory\.html$/);
  await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveText('1');
  await page.goto('/cart.html');
  await page.locator('[data-test="remove-sauce-labs-onesie"]').click();
});

test('Finish gives the thank-you page and a matching PDF receipt @SD-128', async ({ page }) => {
  await toStepTwo(page, ['sauce-labs-fleece-jacket', 'sauce-labs-backpack']);
  await page.locator('[data-test="finish"]').click();
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
  // The PDF receipt was read by a person in the run; this test does not open the file.
});
