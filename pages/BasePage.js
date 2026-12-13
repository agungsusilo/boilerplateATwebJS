const { until } = require('selenium-webdriver');
const config = require('../config/config');
const logger = require('../utils/logger');

class BasePage {
  constructor(driver) {
    this.driver = driver;
  }

  async pause() {
    if (config.slowMoMs > 0) {
      await this.driver.sleep(config.slowMoMs);
    }
  }

  async open(path = '/') {
    const url = /^https?:\/\//i.test(path) ? path : `${config.baseUrl}${path}`;
    logger.log(`Opening page: ${url}`);
    await this.driver.get(url);
    await this.pause();
  }

  async waitForElement(locator, timeout = config.explicitWaitMs) {
    return this.driver.wait(until.elementLocated(locator), timeout);
  }

  async click(locator) {
    const element = await this.waitForElement(locator);
    await this.driver.wait(until.elementIsVisible(element), config.explicitWaitMs);
    logger.log(`Clicking element: ${locator}`);
    await element.click();
    await this.pause();
  }

  async type(locator, text) {
    const element = await this.waitForElement(locator);
    await element.clear();
    logger.log(`Filling element ${locator} with: "${text}"`);
    await element.sendKeys(text);
    await this.pause();
  }

  async getText(locator) {
    const element = await this.waitForElement(locator);
    return element.getText();
  }

  async getAttribute(locator, name) {
    const element = await this.waitForElement(locator);
    return element.getAttribute(name);
  }

  async isDisplayed(locator, timeout = 2000) {
    try {
      const element = await this.waitForElement(locator, timeout);
      return await element.isDisplayed();
    } catch {
      return false;
    }
  }

  async getTitle() {
    return this.driver.getTitle();
  }
}

module.exports = BasePage;
