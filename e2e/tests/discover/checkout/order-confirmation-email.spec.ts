import { test, expect } from "@playwright/test";

test("k46: Orderbekräftelsen kommer med e-post @SD-284", async () => {
  test.fixme(true, "TODO: needs access to the customer's inbox, which the agent did not have");
  // 1. Add an item to the cart and complete the purchase.
  //    Expected: the page thanks you for the order. Seen: "Thank you for your order!".
  // 2. Open the customer's inbox.
  //    Expected: an e-mail with the order number has arrived. Not checked.
  // A person decides: the confirmation page showed no order number, and the checkout asked for no e-mail address.
});
