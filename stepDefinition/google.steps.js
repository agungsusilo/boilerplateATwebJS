const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');

Given('I open the Google page', async function () {
  await this.pages.google.open();
});

When('I type {string} into the search box', async function (keyword) {
  await this.pages.google.typeSearch(keyword);
});

Then('the search box should contain {string}', async function (expectedValue) {
  const value = await this.pages.google.getSearchValue();
  expect(value).to.equal(expectedValue);
});
