require('allure-cucumberjs');
const { Before, After, AfterAll, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const allure = require('allure-js-commons');
const { createDriver } = require('../drivers/driverFactory');
const logger = require('../utils/logger');

setDefaultTimeout(120 * 1000);

let totalScenarios = 0;
let passedScenarios = 0;

Before(async function () {
  logger.clear();
  this.driver = await createDriver();
  this.initPages();
});

// willBeRetried tells us a failed attempt isn't final (cucumber.js will rerun it per
// the `retry` setting in cucumber.js), so we only count/screenshot the final attempt.
After(async function ({ result, willBeRetried }) {
  if (!willBeRetried) {
    totalScenarios += 1;
    if (result?.status === Status.PASSED) {
      passedScenarios += 1;
    }
  }

  if (!this.driver) {
    return;
  }

  if (result?.status === Status.FAILED && !willBeRetried) {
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

AfterAll(function () {
  console.log(`\n${passedScenarios}/${totalScenarios} test pass\n`);
});
