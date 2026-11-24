import { test, expect } from '@playwright/test';

test('The cart shows two chosen products with the right prices @SD-77', async () => {
  test.fixme(true, 'TODO: needs a logged-in session, which a spec written here never has');
  // 1. Add the Fleece Jacket ($49.99) and the Test T-Shirt (Red) ($15.99), open the cart: both listed in that order, quantity 1, badge 2.
  // 2. Remove the Test T-Shirt (Red): only the Fleece Jacket is left, badge 1.
  // 3. Continue Shopping opens the product list. Last step: Reset App State and reload.
});
