const fs = require('fs');
const path = require('path');
const { setWorldConstructor, World } = require('@cucumber/cucumber');

const PAGES_DIR = path.join(__dirname, '../pages');

function toPageKey(className) {
  const withoutSuffix = className.replace(/Page$/, '');
  return withoutSuffix.charAt(0).toLowerCase() + withoutSuffix.slice(1);
}

// Auto-discover every page object in pages/ (except the BasePage) so this file
// never needs manual edits when a new *Page.js is added, in this branch or another.
const pageClasses = fs
  .readdirSync(PAGES_DIR)
  .filter((file) => file.endsWith('.js') && file !== 'BasePage.js')
  .map((file) => ({
    key: toPageKey(path.basename(file, '.js')),
    PageClass: require(path.join(PAGES_DIR, file)),
  }));

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.driver = null;
    this.pages = {};
  }

  initPages() {
    for (const { key, PageClass } of pageClasses) {
      this.pages[key] = new PageClass(this.driver);
    }
  }
}

setWorldConstructor(CustomWorld);

module.exports = { CustomWorld };
