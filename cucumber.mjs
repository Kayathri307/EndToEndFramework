export default {
  default: {
    require: [
      "stepDefinitions/*.js",
      "hooks/*.js",
      "world/*.js"
    ],
    format: [
      "progress"
    ]
  }
};