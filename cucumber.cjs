module.exports = {
  default: {
    require: [
      "stepDefinitions/*.js",
      "hooks/*.js",
      "world/*.js"
    ],
    format:  [

      'progress',

      'html:reports/cucumber-report.html',

      'allure-cucumberjs/reporter'
    ]
  }
};
