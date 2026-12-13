const { By } = require('selenium-webdriver');

module.exports = {
  firstName: By.id('first-name'),
  lastName: By.id('last-name'),
  postalCode: By.id('postal-code'),
  continueButton: By.id('continue'),
  finishButton: By.id('finish'),
  completeHeader: By.css('.complete-header'),
};
