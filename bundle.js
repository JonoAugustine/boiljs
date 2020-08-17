#!/usr/bin/env node

'use strict';

var yargs = require('yargs');
var fs = require('fs');
var path = require('path');

function _interopDefaultLegacy (e) { return e && typeof e === 'object' && 'default' in e ? e : { 'default': e }; }

var yargs__default = /*#__PURE__*/_interopDefaultLegacy(yargs);

/**
 * Writes the given content to a file at the
 * given path relative to the invocation directory.
 *
 * @param {string} path - path to local write destination
 * @param {string} content - The content to write to file
 * @returns {boolean} `true` if the file was written.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
const writeLocal = async (path$1, content) => {
  try {
    return fs.promises.writeFile(path.join(process.cwd(), path$1), content, "utf8");
  } catch (_) {
    return null;
  }
};

/**
 * Deafult name of the generated template file.
 */
const TEMPLATE_DEFAULT_NAME = ".template.boil.json";

/**
 * @returns {object} the user defined plate default values.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
const defaults = () => {
  return  {};
};

const template = {
  version: "1.0.0",
  description: "",
  main: "index.js",
  scripts: {
    foo: "bar",
  },
  author: "",
  license: "ISC",
  dependencies: {},
  devDependencies: {},
};

const generateTemplate = () => {
  return writeLocal(
    TEMPLATE_DEFAULT_NAME,
    JSON.stringify(
      {
        ...template,
        ...defaults(),
      },
      null,
      4
    )
  );
};

/** Template command invocation */
const command = ["template", "t", "T"];

/** Template command description */
const describe =
  "Creates a new file called .template.boil.json to be" +
  " edited and used by boil to make a new plate";

const builder = {};

const handler = () => generateTemplate();

var template$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command,
  describe: describe,
  builder: builder,
  handler: handler
});

var cmd = { template: template$1 };

require("dotenv").config();

const beans = async () => {
  yargs__default['default'].scriptName("boil").command(cmd.template).help().argv;
};

beans();
