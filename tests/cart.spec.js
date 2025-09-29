import './test-hooks';
import { test, expect } from '@playwright/test';

// Add to Cart and Checkout: User logs in, adds products to the cart, proceeds to checkout, fills in information, and completes the purchase.
test('Add to Cart and Checkout', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await page.click('.shopping_cart_link');
  await expect(page.locator('.cart_item')).toBeVisible();
  await page.click('[data-test="checkout"]');
  await page.fill('[data-test="firstName"]', 'John');
  await page.fill('[data-test="lastName"]', 'Doe');
  await page.fill('[data-test="postalCode"]', '12345');
  await page.click('[data-test="continue"]');
  await expect(page.locator('.summary_info')).toBeVisible();
  await page.click('[data-test="finish"]');
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  //await page.screenshot({ path: 'checkout-completion.png' });
  await page.screenshot({ path: `screenshots/${test.info().title}.png` });
});

// Remove Item from Cart: User adds products to the cart, removes one or more items, and verifies the cart updates correctly.
test('Remove Item from Cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
  await page.click('.shopping_cart_link');
  await expect(page.locator('.cart_item')).toHaveCount(2);
  await page.click('[data-test="remove-sauce-labs-backpack"]');
  await expect(page.locator('.cart_item')).toHaveCount(1);
});
