const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const testData = require('../test-data/users.json');

test.describe('Amazon-Style E-Commerce E2E Suite', () => {

  test('1. Happy Path: Data-driven multi-item purchase flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(testData.validUser.username, testData.validUser.password);

    for (const product of testData.products) {
      await inventoryPage.addProductToCart(product);
    }
    await expect(inventoryPage.cartBadge).toHaveText(String(testData.products.length));

    await inventoryPage.goToCart();
    await checkoutPage.completeCheckout(
      testData.checkoutDetails.firstName,
      testData.checkoutDetails.lastName,
      testData.checkoutDetails.postalCode
    );

    await expect(checkoutPage.confirmationHeader).toHaveText('Thank you for your order!');
  });

  test('2. Negative Test: Locked-out user sees proper error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(testData.lockedUser.username, testData.lockedUser.password);

    await expect(loginPage.errorMessage).toHaveText(testData.lockedUser.expectedError);
  });

  test('3. Negative Test: Checkout blocks user when Postal Code is missing', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await inventoryPage.addProductToCart(testData.products[0]);
    await inventoryPage.goToCart();

    await checkoutPage.checkoutButton.click();
    await checkoutPage.firstNameInput.fill('Darshan');
    await checkoutPage.lastNameInput.fill('Kumar');
    await checkoutPage.continueButton.click();

    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');
  });

});
