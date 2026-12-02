import { test, expect } from "@playwright/test";

test("The products page lists six products with prices @SD-165", async ({ page }) => {
  await page.goto("/inventory.html");
  await expect(page.getByText("Products", { exact: true })).toBeVisible();
  await expect(page.getByText("Sauce Labs Backpack", { exact: true })).toBeVisible();
  await expect(page.getByText("Sauce Labs Bike Light", { exact: true })).toBeVisible();
  await expect(page.getByText("Sauce Labs Bolt T-Shirt", { exact: true })).toBeVisible();
  await expect(page.getByText("Sauce Labs Fleece Jacket", { exact: true })).toBeVisible();
  await expect(page.getByText("Sauce Labs Onesie", { exact: true })).toBeVisible();
  await expect(page.getByText("Test.allTheThings() T-Shirt (Red)", { exact: true })).toBeVisible();
  await expect(page.getByText("$29.99", { exact: true })).toBeVisible();
  await expect(page.getByText("$9.99", { exact: true })).toBeVisible();
  await expect(page.getByText("$15.99", { exact: true })).toHaveCount(2);
  await expect(page.getByText("$49.99", { exact: true })).toBeVisible();
  await expect(page.getByText("$7.99", { exact: true })).toBeVisible();
});
