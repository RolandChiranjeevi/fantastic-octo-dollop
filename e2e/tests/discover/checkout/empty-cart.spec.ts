import { test, expect } from "@playwright/test";

test("k46: Kassan stoppas när varukorgen är tom @SD-283", async ({ page }) => {
  test.fail(true, "BUG: with an empty cart, Checkout opened the page 'Checkout: Your Information' with no message");

  await test.step("Open the cart and see that it is empty", async () => {
    await page.goto("/cart.html");
    await expect(page.getByRole("button", { name: "Cart, empty" })).toBeVisible();
  });

  await test.step("Press Checkout", async () => {
    const checkout = page.getByRole("button", { name: "Checkout", exact: true });
    // A disabled button is also a correct way to stop the checkout.
    if (await checkout.isEnabled()) await checkout.click();
    // Give the next page time to open, so that the check below does not look too early.
    await page.waitForTimeout(1000);
  });

  await test.step("The checkout does not open, or the page says that the cart is empty", async () => {
    const opened = await page.getByRole("textbox", { name: "First Name" }).isVisible();
    const saysEmpty = await page.getByText(/cart is empty/i).first().isVisible();
    expect(!opened || saysEmpty).toBe(true);
  });
});
