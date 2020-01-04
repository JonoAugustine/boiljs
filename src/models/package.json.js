const state = require("../GlobalState");

const template = () => ({
  name: "",
  version: "1.0.0",
  description: "",
  main: "index.js",
  scripts: {},
  author: "",
  license: "ISC",
  dependencies: {},
  devDependencies: {}
});

const filledTemplate = () => ({
  ...template(),
  ...state.defaults
});

module.exports = { template, filledTemplate };
