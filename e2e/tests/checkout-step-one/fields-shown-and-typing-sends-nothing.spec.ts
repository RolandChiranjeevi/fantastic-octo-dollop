import { test } from "@playwright/test";

test("Checkout information shows three fields and typing sends nothing @SD-167", async () => {
  test.fixme(true, "TODO: this run saw the form only with one item in the cart. Whether it opens with an empty cart was not seen, so a person decides the starting state.");
  // 1. Open /checkout-step-one.html with one item in the cart. Expect First Name, Last Name and Zip/Postal Code, with Cancel and Continue.
  // 2. Type a made-up value in each field. Expect the values to stay and nothing but a GET to go out.
});
