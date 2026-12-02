import { test, expect } from "@playwright/test";

test("Checkout information shows three fields and takes typed text @SD-167", async ({ page }) => {
  await page.goto("/inventory.html");
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await page.goto("/checkout-step-one.html");
  await expect(page.getByRole("textbox", { name: "First Name" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Last Name" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Zip/Postal Code" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Cancel" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Continue" })).toBeVisible();
  await page.getByRole("textbox", { name: "First Name" }).fill("Made Up");
  await expect(page.getByRole("textbox", { name: "First Name" })).toHaveValue("Made Up");
});
