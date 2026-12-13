const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');

Given('I open the Wikipedia page', async function () {
  await this.pages.wikipedia.open();
});

When('I type {string} into the search box', async function (keyword) {
  await this.pages.wikipedia.typeSearch(keyword);
});

When('I submit the search', async function () {
  await this.pages.wikipedia.submitSearch();
});

Then('I should land on the {string} article', async function (expectedTitle) {
  const title = await this.pages.wikipedia.getArticleTitle();
  expect(title).to.equal(expectedTitle);
});
