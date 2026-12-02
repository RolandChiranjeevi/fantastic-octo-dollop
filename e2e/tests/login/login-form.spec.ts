import { test, expect } from "@playwright/test";

test("Login page shows Username, Password and Login and takes typed text @SD-160", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("textbox", { name: "Username" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Password" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  await page.getByRole("textbox", { name: "Username" }).fill("made-up-user");
  await expect(page.getByRole("textbox", { name: "Username" })).toHaveValue("made-up-user");
});
