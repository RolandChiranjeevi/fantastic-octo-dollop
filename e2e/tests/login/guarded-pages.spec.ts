import { test, expect } from "@playwright/test";

test("Inventory, cart and checkout send a logged-out visitor to the login @SD-161", async ({ page }) => {
  await page.goto("https://saucedemo.com/inventory.html");
  await expect(page.getByText("Epic sadface: You can only access '/inventory.html' when you are logged in.")).toBeVisible();
  await page.goto("https://saucedemo.com/cart.html");
  await expect(page.getByText("Epic sadface: You can only access '/cart.html' when you are logged in.")).toBeVisible();
  await page.goto("https://saucedemo.com/checkout-step-one.html");
  await expect(page.getByText("Epic sadface: You can only access '/checkout-step-one.html' when you are logged in.")).toBeVisible();
});
