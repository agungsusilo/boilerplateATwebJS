const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');

Given('I log in as a standard user', async function () {
  await this.pages.login.open();
  await this.pages.login.loginAsStandardUser();
});

When('I add {string} to the cart', async function (productName) {
  await this.pages.inventory.addProductToCart(productName);
});

When('I open the cart', async function () {
  await this.pages.inventory.openCart();
});

When('I proceed to checkout', async function () {
  await this.pages.cart.proceedToCheckout();
});

When('I fill in the checkout information with {string}, {string} and {string}', async function (firstName, lastName, postalCode) {
  await this.pages.checkout.fillInformation(firstName, lastName, postalCode);
});

When('I finish the checkout', async function () {
  await this.pages.checkout.finish();
});

Then('the order should be confirmed', async function () {
  const confirmation = await this.pages.checkout.getConfirmationText();
  expect(confirmation).to.equal('Thank you for your order!');
});
