import { test, expect } from "@playwright/test";

test("The Dynamic Catalog submenu opens Lazy Load, Spinner and Slider @SD-140", async ({ page }) => {
  await page.goto("/inventory.html");
  await page.locator("#react-burger-menu-btn").click();
  await page.locator('[data-test="dynamic-catalog-sidebar-link"]').click();
  await page.locator('[data-test="dynamic-catalog-lazy-load-link"]').click();
  await expect(page).toHaveURL(/dynamic-catalog-lazy-load\.html/);
  await expect(page.getByText("Dynamic Catalog - Lazy Load", { exact: true })).toBeVisible();
  await page.goto("/inventory.html");
  await page.locator("#react-burger-menu-btn").click();
  await page.locator('[data-test="dynamic-catalog-sidebar-link"]').click();
  await page.locator('[data-test="dynamic-catalog-spinner-link"]').click();
  await expect(page).toHaveURL(/dynamic-catalog-spinner\.html/);
  await expect(page.getByText("Dynamic Catalog - Spinner", { exact: true })).toBeVisible();
  await page.goto("/inventory.html");
  await page.locator("#react-burger-menu-btn").click();
  await page.locator('[data-test="dynamic-catalog-sidebar-link"]').click();
  await page.locator('[data-test="dynamic-catalog-slider-link"]').click();
  await expect(page).toHaveURL(/dynamic-catalog-slider\.html/);
  await expect(page.getByText("Dynamic Catalog - Slider", { exact: true })).toBeVisible();
});
