import { test, expect } from '@playwright/test';

test('Sort by name puts the six products in the expected order @SD-70', async () => {
  test.fixme(true, 'TODO: needs a logged-in session, which a spec written here never has');
  // 1. On the product list choose Name (Z to A): Test T-Shirt (Red), Onesie, Fleece Jacket, Bolt T-Shirt, Bike Light, Backpack.
  // 2. Choose Name (A to Z): the reverse.
});

test('Sort by price puts the six prices in the expected order @SD-71', async () => {
  test.fixme(true, 'TODO: needs a logged-in session, which a spec written here never has');
  // 1. Choose Price (low to high): 7.99, 9.99, 15.99, 15.99, 29.99, 49.99.
  // 2. Choose Price (high to low): the reverse.
});
