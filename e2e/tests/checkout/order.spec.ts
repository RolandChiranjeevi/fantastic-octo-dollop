import { test, expect } from '@playwright/test';

test('Checkout with an empty cart is refused @SD-86', async () => {
  test.fixme(true, 'TODO: needs a logged-in session, which a spec written here never has');
  // 1. With an empty cart press Checkout: it should not open, or a message should say the cart is empty.
  // 2. If the form opens, Finish must not confirm an order.
});

test('A finished order shows the thank-you page and an empty cart @SD-87', async () => {
  test.fixme(true, 'TODO: needs a logged-in session, which a spec written here never has');
  // 1. Check out the Fleece Jacket and the Onesie with Test, Person, 12345 and press Finish: Checkout: Complete!, Thank you for your order!
  // 2. Back Home opens the product list with an empty badge.
});
