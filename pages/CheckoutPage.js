const BasePage = require('./BasePage');
const locators = require('../locator/checkoutLocator');

class CheckoutPage extends BasePage {
  async fillInformation(firstName, lastName, postalCode) {
    await this.type(locators.firstName, firstName);
    await this.type(locators.lastName, lastName);
    await this.type(locators.postalCode, postalCode);
    await this.click(locators.continueButton);
  }

  async finish() {
    await this.click(locators.finishButton);
  }

  async getConfirmationText() {
    return this.getText(locators.completeHeader);
  }
}

module.exports = CheckoutPage;
