const { Key } = require('selenium-webdriver');
const BasePage = require('./BasePage');
const locators = require('../locator/wikipediaLocator');

class WikipediaPage extends BasePage {
  async open() {
    await super.open('https://www.wikipedia.org');
  }

  async typeSearch(value) {
    await this.type(locators.searchBox, value);
  }

  async submitSearch() {
    const element = await this.waitForElement(locators.searchBox);
    await element.sendKeys(Key.RETURN);
    await this.pause();
  }

  async getArticleTitle() {
    return this.getText(locators.articleHeading);
  }
}

module.exports = WikipediaPage;
