module.exports = {
  default: {
    paths: ['test/**/*.feature'],
    require: ['support/**/*.js', 'stepDefinition/**/*.js'],
    format: ['progress', 'allure-cucumberjs/reporter'],
    formatOptions: {
      resultsDir: 'reports/allure-results',
    },
  },
};
