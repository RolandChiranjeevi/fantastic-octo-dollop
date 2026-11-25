import { test } from '@playwright/test';

test('A checkout with an empty cart is refused @SD-99', async () => {
  test.fixme(true, 'TODO: this failed in the run (the empty order completed); a person decides that an order with no items must be refused');
  // 1. With an empty cart, open /cart.html and press Checkout
  // 2. Expect checkout to be refused, or the button to be disabled, and step one not to open
});
