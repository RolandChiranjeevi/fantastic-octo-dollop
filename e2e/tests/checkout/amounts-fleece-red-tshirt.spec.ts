import { test, expect } from "@playwright/test";

test("Totals for the Fleece Jacket and the red T-shirt @SD-129", async ({ page }) => {
  await page.goto("/inventory.html");
  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
  await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill("Test");
  await page.locator('[data-test="lastName"]').fill("Person");
  await page.locator('[data-test="postalCode"]').fill("12345");
  await page.locator('[data-test="continue"]').click();
  await expect(page.getByText("Item total: $65.98", { exact: true })).toBeVisible();
  await expect(page.getByText("Tax: $5.28", { exact: true })).toBeVisible();
  await expect(page.getByText("Total: $71.26", { exact: true })).toBeVisible();
  await page.locator('[data-test="cancel"]').click();
  await page.locator('[data-test="remove-sauce-labs-fleece-jacket"]').click();
  await page.locator('[data-test="remove-test.allthethings()-t-shirt-(red)"]').click();
});
