import { test, expect } from '@playwright/test';

test('An unknown item id shows no price and no Add to cart @SD-118', async ({ page }) => {
  test.fail(true, 'BUG: an item id that does not exist still shows an Add to cart button'); // passes while the bug is there; goes red when it is fixed, then remove this line
  await page.goto('/inventory-item.html?id=999');
  await expect(page.getByText('ITEM NOT FOUND', { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add to cart' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
});
