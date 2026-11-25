import { test, expect } from "@playwright/test";

test("Cancel on the information form returns to the cart @SD-133", async ({ page }) => {
  await page.goto("/checkout-step-one.html");
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.getByText("Your Cart")).toBeVisible();
});
