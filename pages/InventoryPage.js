class InventoryPage {
  constructor(page) {
    this.page = page;
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async addProductToCart(slug) {
    await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click();
  }

  async removeProduct(slug) {
    await this.page.locator(`[data-test="remove-${slug}"]`).click();
  }

  async goToCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };