import { test, expect } from '@playwright/test';

test('Item pages 0 to 5 show their name and price @SD-75', async () => {
  test.fixme(true, 'TODO: needs a logged-in session, which a spec written here never has');
  // id 0 Sauce Labs Bike Light $9.99, id 1 Sauce Labs Bolt T-Shirt $15.99, id 2 Sauce Labs Onesie $7.99,
  // id 3 Test.allTheThings() T-Shirt (Red) $15.99, id 4 Sauce Labs Backpack $29.99, id 5 Sauce Labs Fleece Jacket $49.99.
});

test('An id that is not a product cannot be added to the cart @SD-76', async () => {
  test.fixme(true, 'TODO: needs a logged-in session, which a spec written here never has');
  // 1. Open the item page with id 99: it should say ITEM NOT FOUND with no price and no Add to cart button.
  // 2. Last step: Reset App State and log out.
});
