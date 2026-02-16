import { test, expect } from '@playwright/test';

test('SauceDemo: add Backpack and checkout', async ({ page }) => {
  // Go to site
  await page.goto('https://www.saucedemo.com/');

  // Use standard credentials
  const username = 'standard_user';
  const password = 'secret_sauce';

  // Login
  await page.fill('#user-name', username);
  await page.fill('#password', password);
  await page.click('#login-button');

  // Wait for products page to load
  await page.waitForSelector('.inventory_list');

  // Add Sauce Labs Backpack to cart
  await page.click('#add-to-cart-sauce-labs-backpack');

  // Go to cart
  await page.click('.shopping_cart_link');

  // Checkout
  await page.click('#checkout');

  // Fill checkout information
  await page.fill('#first-name', 'Farhan');
  await page.fill('#last-name', 'Ahmed');
  await page.fill('#postal-code', 'LU118NN');
  await page.click('#continue');

  // Finish checkout
  await page.click('#finish');

  // Verify completion
  await expect(page.locator('.complete-header')).toContainText('Thank you for your order');
});
