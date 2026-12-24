const { test, expect } = require('@playwright/test');

test.describe('API and network interception', () => {

  test('product API returns the expected fields', async ({ request }) => {
    const response = await request.get('https://dummyjson.com/products/1');
    expect(response.status()).toBe(200);

    const product = await response.json();
    expect(product).toHaveProperty('id', 1);
    expect(product).toHaveProperty('title');
    expect(product.price).toBeGreaterThan(0);
  });

  test('unknown product returns 404', async ({ request }) => {
    const res = await request.get('https://dummyjson.com/products/999999');
    expect(res.status()).toBe(404);
  });

  test('inventory page works with images blocked', async ({ page }) => {
    let blocked = 0;
    await page.route('**/*.{png,jpg,jpeg}', route => {
      blocked++;
      return route.abort();
    });

    await page.goto('/inventory.html'); // already logged in

    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect.poll(() => blocked).toBeGreaterThan(0);
  });

  test('serves a mocked product', async ({ page }) => {
    await page.route('https://dummyjson.com/products/1', route =>
      route.fulfill({ json: { id: 1, title: 'Mock item' } }));

    await page.goto('https://dummyjson.com/products/1');
    await expect(page.locator('body')).toContainText('Mock item');
  });

});