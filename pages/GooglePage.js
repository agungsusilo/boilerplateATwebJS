const BasePage = require('./BasePage');
const locators = require('../locator/googleLocator');

class GooglePage extends BasePage {
  async open() {
    await super.open('https://www.google.com');
  }

  async typeSearch(value) {
    await this.type(locators.searchBox, value);
  }

  async getSearchValue() {
    return this.getAttribute(locators.searchBox, 'value');
  }
}

module.exports = GooglePage;
