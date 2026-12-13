const { By } = require('selenium-webdriver');

module.exports = {
  username: By.id('user-name'),
  password: By.id('password'),
  loginButton: By.id('login-button'),
};
