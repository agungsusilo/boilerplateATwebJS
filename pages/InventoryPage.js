const BasePage = require('./BasePage');
const locators = require('../locator/inventoryLocator');

class InventoryPage extends BasePage {
  async addProductToCart(productName) {
    await this.click(locators.addToCartButton(productName));
  }

  async openCart() {
    await this.click(locators.cartLink);
  }
}

module.exports = InventoryPage;
