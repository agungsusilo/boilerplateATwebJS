module.exports = {
  default: {
    paths: ['test/**/*.feature'],
    require: ['support/**/*.js', 'stepDefinition/**/*.js'],
    format: ['progress', 'allure-cucumberjs/reporter'],
    formatOptions: {
      resultsDir: 'reports/allure-results',
    },
    retry: 1, // absorb transient network flakiness against external sites
  },
};
