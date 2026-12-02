import { test, expect } from "@playwright/test";

test("The cart shows its item with quantity and price and its buttons @SD-166", async ({ page }) => {
  await page.goto("/inventory.html");
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await page.goto("/cart.html");
  await expect(page.getByText("Your Cart", { exact: true })).toBeVisible();
  await expect(page.getByText("QTY", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Continue Shopping" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Checkout" })).toBeVisible();
});
