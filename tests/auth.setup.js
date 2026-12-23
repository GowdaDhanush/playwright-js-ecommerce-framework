const { test: setup, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const testData = require('../test-data/users.json');

const authFile = 'playwright/.auth/user.json';

setup('Authenticate once and save session state', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  // Confirm login succeeded before saving cookies/localStorage
  await expect(page.getByText('Products')).toBeVisible();

  // Save the logged-in "ID badge" to disk
  await page.context().storageState({ path: authFile });
});
