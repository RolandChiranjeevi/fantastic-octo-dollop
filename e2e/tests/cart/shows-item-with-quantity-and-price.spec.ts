import { test } from "@playwright/test";

test("The cart shows its item with quantity and price @SD-166", async () => {
  test.fixme(true, "TODO: this run saw the cart only with the Backpack already in it. Adding an item was never done, so a person writes the steps that put one in the cart first.");
  // 1. Open /cart.html with one item in the cart. Expect QTY 1, the item's name, description and price $29.99.
  // 2. Look for the buttons. Expect Remove, Continue Shopping and Checkout.
});
