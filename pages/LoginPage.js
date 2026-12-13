const BasePage = require('./BasePage');
const locators = require('../locator/loginLocator');

class LoginPage extends BasePage {
  async open() {
    await super.open('https://www.saucedemo.com/');
  }

  async loginAsStandardUser() {
    await this.type(locators.username, 'standard_user');
    await this.type(locators.password, 'secret_sauce');
    await this.click(locators.loginButton);
  }
}

module.exports = LoginPage;
