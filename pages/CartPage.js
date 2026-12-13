const BasePage = require('./BasePage');
const locators = require('../locator/cartLocator');

class CartPage extends BasePage {
  async proceedToCheckout() {
    await this.click(locators.checkoutButton);
  }
}

module.exports = CartPage;
