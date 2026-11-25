import { test, expect } from "@playwright/test";

test("Item pages for ids 1 to 5 show the same name and price as the list @SD-137", async ({ page }) => {
  await page.goto("/inventory-item.html?id=1");
  await expect(page.getByText("Sauce Labs Bolt T-Shirt", { exact: true })).toBeVisible();
  await expect(page.getByText("$15.99", { exact: true })).toBeVisible();
  await page.goto("/inventory-item.html?id=2");
  await expect(page.getByText("Sauce Labs Onesie", { exact: true })).toBeVisible();
  await expect(page.getByText("$7.99", { exact: true })).toBeVisible();
  await page.goto("/inventory-item.html?id=3");
  await expect(page.getByText("Test.allTheThings() T-Shirt (Red)", { exact: true })).toBeVisible();
  await expect(page.getByText("$15.99", { exact: true })).toBeVisible();
  await page.goto("/inventory-item.html?id=4");
  await expect(page.getByText("Sauce Labs Backpack", { exact: true })).toBeVisible();
  await expect(page.getByText("$29.99", { exact: true })).toBeVisible();
  await page.goto("/inventory-item.html?id=5");
  await expect(page.getByText("Sauce Labs Fleece Jacket", { exact: true })).toBeVisible();
  await expect(page.getByText("$49.99", { exact: true })).toBeVisible();
});
