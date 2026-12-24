const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const data = require('../test-data/users.json');

test.use({ storageState: { cookies: [], origins: [] } });

test('locked-out user sees an error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(data.lockedUser.username, data.lockedUser.password);
  await expect(loginPage.errorMessage).toHaveText(data.lockedUser.expectedError);
});