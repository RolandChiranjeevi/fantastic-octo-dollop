import { test, expect } from "@playwright/test";

test("Totals for the Backpack alone @SD-130", async ({ page }) => {
  await page.goto("/inventory.html");
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill("Test");
  await page.locator('[data-test="lastName"]').fill("Person");
  await page.locator('[data-test="postalCode"]').fill("12345");
  await page.locator('[data-test="continue"]').click();
  await expect(page.getByText("Item total: $29.99", { exact: true })).toBeVisible();
  await expect(page.getByText("Tax: $2.40", { exact: true })).toBeVisible();
  await expect(page.getByText("Total: $32.39", { exact: true })).toBeVisible();
  await page.locator('[data-test="cancel"]').click();
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
});
