import './test-hooks';
import { test, expect } from '@playwright/test';

// Successful Login: User logs in with valid credentials and is redirected to the products page.
test('Successful Login redirects to products page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');
  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});

// Unsuccessful Login: User attempts to log in with invalid credentials and gets an error message.
test('Unsuccessful Login shows error message', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('[data-test="username"]', 'invalid_user');
  await page.fill('[data-test="password"]', 'wrong_password');
  await page.click('[data-test="login-button"]');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
});
 
// Logout : User logs in successfully and then logs out.
test('Logout after successful login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');
  await expect(page.locator('.title')).toHaveText('Products');
  await page.click('.bm-burger-button');
  await page.waitForSelector('[data-test="logout-sidebar-link"]', { state: 'visible' });
  await page.click('[data-test="logout-sidebar-link"]');
});
