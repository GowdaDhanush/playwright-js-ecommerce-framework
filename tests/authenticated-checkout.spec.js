const { test, expect } = require('@playwright/test');
const { InventoryPage } = require('../pages/InventoryPage');

test('Instant Checkout: Skips login UI using saved storageState session', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);

  // Jump straight to the internal inventory page—already logged in via storageState!
  const baseUrl = 'https://saucedemo.com';
  await page.goto(`${baseUrl}/inventory.html`);

  // Verify we were NOT kicked back to the login screen
  await expect(page.getByText('Products')).toBeVisible();

  // Add item to cart immediately
  await inventoryPage.addProductToCart('sauce-labs-fleece-jacket');
  await expect(inventoryPage.cartBadge).toHaveText('1');
});
