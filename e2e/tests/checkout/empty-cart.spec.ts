import { test } from '@playwright/test';

test('An empty cart cannot be ordered @SD-114', async () => {
  test.fixme(true, 'TODO: a person decides what an empty cart should do at checkout. The site let an order of $0 be finished. Steps: open /cart.html, press Checkout, enter Test, Person and 12345, press Continue, press Finish. Expected: no order confirmation is shown.');
  // 1. Open /cart.html with an empty cart and press Checkout
  // 2. Enter Test, Person and 12345 and press Continue
  // 3. Press Finish: the text 'Thank you for your order!' must not be shown
});
