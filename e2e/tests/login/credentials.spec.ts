import { test, expect } from '@playwright/test';

test('Login with empty fields says the username is needed @SD-67', async ({ page }) => {
  await page.goto('https://saucedemo.com/');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText(/Epic sadface: Username is req/)).toBeVisible();
});

test('Login with a wrong password is refused @SD-68', async ({ page }) => {
  await page.goto('https://saucedemo.com/');
  await page.getByRole('textbox', { name: 'Username' }).fill('test_person');
  await page.getByRole('textbox', { name: 'Password' }).fill('wrong-password-123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText(/Username and password do not match any user in this service/)).toBeVisible();
});

test('A protected page opened by its address without a login shows the login page @SD-69', async ({ page }) => {
  await page.goto('https://saucedemo.com/checkout-step-one.html');
  await expect(page.getByText(/You can only access/)).toBeVisible();
});
