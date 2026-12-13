const { By } = require('selenium-webdriver');

function toProductSlug(productName) {
  return productName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

module.exports = {
  cartLink: By.css('.shopping_cart_link'),
  addToCartButton: (productName) => By.id(`add-to-cart-${toProductSlug(productName)}`),
};
