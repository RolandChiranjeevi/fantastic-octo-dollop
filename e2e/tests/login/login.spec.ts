import { test, expect } from '@playwright/test';

test('Login refuses empty and wrong values @SD-107', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Epic sadface: Username is')).toBeVisible();
  await page.getByRole('textbox', { name: 'Username' }).fill('wrong-user');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Epic sadface: Password is')).toBeVisible();
  await page.getByRole('textbox', { name: 'Password' }).fill('wrong-password-123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Username and password do not match any user in this service')).toBeVisible();
});

test('A page behind the login is refused without a session @SD-108', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page.getByText('You can only access')).toBeVisible();
});
