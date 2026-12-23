const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const testData = require('../test-data/users.json');

test.describe('Full-Stack SDET: API & Network Interception Suite', () => {

    test('1. Pure REST API Test: Verify E-Commerce Product Catalog API', async ({ request }) => {
    const baseUrl = 'https://dummyjson.com';
    const response = await request.get(`${baseUrl}/products/1`);

    // Verify HTTP 200 OK status
    expect(response.status()).toBe(200);

    // Parse JSON and verify product contract fields
    const product = await response.json();
    expect(product).toHaveProperty('id', 1);
    expect(product).toHaveProperty('title');
    expect(product).toHaveProperty('price');
    expect(product.price).toBeGreaterThan(0);
  });


  test('2. Network Interception: Block heavy images to speed up page load', async ({ page }) => {
    // Intercept all image requests (.png, .jpg) and abort them before they download
    await page.route('**/*.{png,jpg,jpeg}', (route) => route.abort());

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testData.validUser.username, testData.validUser.password);

    // Store still loads and works even when images are blocked!
    await expect(page.getByText('Products')).toBeVisible();
  });

});
