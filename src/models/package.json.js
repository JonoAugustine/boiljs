const state = require("../GlobalState");

/**
 * Empty standard package.json object
 */
const PackageJson = () => ({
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

/**
 * Template package.json used for making initial template file.
 */
const template = () => ({
  version: "1.0.0",
  author: "",
  license: "",
  homepage: "",
  main: "",
  scripts: {},
  dependencies: {},
  devDependencies: {}
});

const templateWithDefaults = () => ({ ...template(), ...state.defaults });

module.exports = { PackageJson, template, templateWithDefaults };
