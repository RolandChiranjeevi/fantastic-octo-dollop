import { test, expect } from '@playwright/test';

test('Six adds give a badge of 6 and six Remove buttons @SD-72', async () => {
  test.fixme(true, 'TODO: needs a logged-in session, which a spec written here never has');
  // 1. Press Add to cart on all six products: the badge says 6 and every button says Remove.
  // 2. Press Remove on the Onesie: the badge says 5.
  // 3. Last step: Reset App State and reload, so that the cart is empty.
});

test('Adding from an item page counts in the badge @SD-73', async () => {
  test.fixme(true, 'TODO: needs a logged-in session, which a spec written here never has');
  // 1. Open the item page with id 4: Sauce Labs Backpack, $29.99.
  // 2. Press Add to cart: the badge says 1. Press Remove: the badge is empty.
});

test('Reset App State returns every item button to Add to cart without a reload @SD-74', async () => {
  test.fixme(true, 'TODO: needs a logged-in session, which a spec written here never has');
  // 1. Add all six products, open the menu and press Reset App State.
  // 2. The badge is empty and all six buttons say Add to cart, with no reload.
});
