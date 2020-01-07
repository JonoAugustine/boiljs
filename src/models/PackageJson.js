/**
 * Generates an empty standard package.json object.
 *
 * @returns {*} Empty standard package.json object.
 *
 * @version 0.1.0
 * @author Jonathan Augustine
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

module.exports = PackageJson;
