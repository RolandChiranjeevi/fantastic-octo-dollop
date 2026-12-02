import { test, expect } from "@playwright/test";

test("The login error is fully readable at mobile size @SD-162", async ({ page }) => {
  test.fail(true, "BUG: at 390x844 the error bar is 60 px high, overlaps the Password field and the Login button, and its text is cut off");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("https://saucedemo.com/inventory.html");
  const alert = page.getByRole("alert");
  await expect(alert).toBeVisible();
  const alertBox = await alert.boundingBox();
  const passwordBox = await page.getByRole("textbox", { name: "Password" }).boundingBox();
  const loginBox = await page.getByRole("button", { name: "Login" }).boundingBox();
  expect(alertBox && passwordBox && loginBox).toBeTruthy();
  expect(alertBox!.y).toBeGreaterThanOrEqual(passwordBox!.y + passwordBox!.height);
  expect(alertBox!.y + alertBox!.height).toBeLessThanOrEqual(loginBox!.y);
});
