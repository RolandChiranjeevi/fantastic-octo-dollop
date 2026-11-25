import { test, expect } from "@playwright/test";

test("The cart is kept after a reload @SD-135", async ({ page }) => {
  await page.goto("/inventory.html");
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.goto("/inventory.html");
  await expect(page.getByRole("button", { name: "Cart, 1 items" })).toBeVisible();
  await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();
  await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
  await expect(page.getByRole("button", { name: "Cart, empty" })).toBeVisible();
});
