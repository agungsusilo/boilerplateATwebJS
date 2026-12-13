const { setWorldConstructor, World } = require('@cucumber/cucumber');
const GooglePage = require('../pages/GooglePage');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.driver = null;
    this.pages = {};
  }

  initPages() {
    this.pages.google = new GooglePage(this.driver);
    this.pages.login = new LoginPage(this.driver);
    this.pages.inventory = new InventoryPage(this.driver);
    this.pages.cart = new CartPage(this.driver);
    this.pages.checkout = new CheckoutPage(this.driver);
  }
}

setWorldConstructor(CustomWorld);

module.exports = { CustomWorld };
