require('allure-cucumberjs');
const { Before, After, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const allure = require('allure-js-commons');
const { createDriver } = require('../drivers/driverFactory');
const logger = require('../utils/logger');

setDefaultTimeout(120 * 1000);

Before(async function () {
  logger.clear();
  this.driver = await createDriver();
  this.initPages();
});

After(async function ({ result }) {
  if (!this.driver) {
    return;
  }

  if (result?.status === Status.FAILED) {
    const screenshotBase64 = await this.driver.takeScreenshot();
    await allure.attachment('Screenshot - Failure', Buffer.from(screenshotBase64, 'base64'), allure.ContentType.PNG);
  }

  const executionLog = logger.getLogs().join('\n');
  if (executionLog) {
    await allure.attachment('Execution Log', executionLog, allure.ContentType.TEXT);
  }

  await this.driver.quit();
  this.driver = null;
});
