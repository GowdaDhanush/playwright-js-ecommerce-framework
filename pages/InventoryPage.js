class InventoryPage {
  constructor(page) {
    this.page = page;
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async addProductToCart(productSlug) {
    // Dynamically clicks ANY product you pass in (e.g. 'sauce-labs-backpack')
    await this.page.locator(`[data-test="add-to-cart-${productSlug}"]`).click();
  }

  async goToCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };
