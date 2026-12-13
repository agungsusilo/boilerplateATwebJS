const { setWorldConstructor, World } = require('@cucumber/cucumber');
const GooglePage = require('../pages/GooglePage');

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.driver = null;
    this.pages = {};
  }

  initPages() {
    this.pages.google = new GooglePage(this.driver);
  }
}

setWorldConstructor(CustomWorld);

module.exports = { CustomWorld };
