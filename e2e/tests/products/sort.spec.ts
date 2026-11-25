import { test, expect } from '@playwright/test';

test('Sorting by name and price orders the six products correctly @SD-92', async ({ page }) => {
  await page.goto('/inventory.html');
  const sort = page.getByRole('combobox', { name: 'Sort products' });
  const names = async () => (await page.getByRole('button', { name: /View details for/ }).allTextContents()).filter((t) => t.trim() !== '');
  const prices = async () => await page.getByText(/^\$\d+\.\d\d$/).allTextContents();
  await sort.selectOption('Name (Z to A)');
  await expect.poll(names).toEqual(['Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Onesie', 'Sauce Labs Fleece Jacket', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Bike Light', 'Sauce Labs Backpack']);
  await sort.selectOption('Price (low to high)');
  await expect.poll(prices).toEqual(['$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99']);
  await sort.selectOption('Price (high to low)');
  await expect.poll(prices).toEqual(['$49.99', '$29.99', '$15.99', '$15.99', '$9.99', '$7.99']);
  await sort.selectOption('Name (A to Z)');
  await expect.poll(names).toEqual(['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Fleece Jacket', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)']);
});
