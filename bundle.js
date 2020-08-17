#!/usr/bin/env node

'use strict';

var yargs = require('yargs');
var fs = require('fs');
var path = require('path');
var inq = require('inquirer');

function _interopDefaultLegacy (e) { return e && typeof e === 'object' && 'default' in e ? e : { 'default': e }; }

var yargs__default = /*#__PURE__*/_interopDefaultLegacy(yargs);
var inq__default = /*#__PURE__*/_interopDefaultLegacy(inq);

/**
 * Reads a file relative to the invocation directory.
 *
 * @param {string} path - local path to file
 * @returns {Promise<string|null>} The file contents or null if the read failed.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
const readLocal = (path$1) => {
  try {
    return fs.promises.readFile(path.join(process.cwd(), path$1));
  } catch (_) {
    return null;
  }
};

/**
 * Writes the given content to a file at the
 * given path relative to the invocation directory.
 *
 * @param {string} path - path to local write destination
 * @param {string} content - The content to write to file
 * @returns {Promise<boolean>} `true` if the file was written.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
const writeLocal = async (path$1, content) => {
  try {
    await fs.promises.writeFile(path.join(process.cwd(), path$1), content, "utf8");
  } catch (_) {
    return false;
  }
  return true;
};

/**
 * Deletes a file relative to the invocation directory.
 *
 * @param {string} path - invocation path to file
 * @returns {Promise<boolean>} `true` if the file was deleted
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
const deleteFileLocal = async (path$1) => {
  try {
    return fs.promises.unlink(path.join(process.cwd(), path$1));
  } catch (error) {
    return null;
  }
};

/**
 * Reads a file relative to the home (install) directory.
 *
 * @param {string} path - home (install) path to file
 * @returns {Promise<string|null>} The file contents or null if the read failed.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
const readHome = (path$1) => {
  try {
    return fs.promises.readFile(path.join(__dirname, path$1));
  } catch (_) {
    return null;
  }
};

/**
 * Writes the given content to a file at the
 * given path relative to the home (install) directory.
 *
 * @param {string} path - path to home (install) write destination
 * @param {string} content - The content to write to file
 * @returns {Promise<boolean>} `true` if the file was written.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
const writeHome = async (path$1, content) => {
  try {
    await fs.promises.writeFile(path.join(__dirname, path$1), content, "utf8");
  } catch (_) {
    return null;
  }
  return true;
};

/**
 *
 * @param {string} path -  path of file relative to home
 * @returns {Promise<boolean>}
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
const existsHome = async (path) => {
  return fs.promises
    .access(path, require("fs").constants.F_OK)
    .then(() => true)
    .catch(() => false);
};

/**
 * Deafult name of the generated template file.
 */
const TEMPLATE_DEFAULT_NAME = ".template.boil.json";

const F_DEFAULTS = "defaults.boil.json";
const F_PLATES = "plats.boil.json";
const F_USER = "user.boil.json";

let defaults = {};
let plates = [];
let user = {};

const addPlate = (plate) => {
  plates.push(plate);
  return writeHome(F_PLATES, JSON.stringify(plates));
};

const load = async () => {
  if (await existsHome(F_DEFAULTS)) {
    defaults = JSON.parse(await readHome(F_DEFAULTS));
  }

  if (await existsHome(F_PLATES)) {
    plates = JSON.parse(await readHome(F_PLATES));
  }

  if (await existsHome(F_USER)) {
    user = JSON.parse(await readHome(F_USER));
  }
};

load();

const template = {
  version: "1.0.0",
  description: "",
  main: "index.js",
  scripts: {
    start: "node ./index.js",
  },
  author: "",
  license: "ISC",
  dependencies: {},
  devDependencies: {},
};

const generateTemplate = async () => {
  return writeLocal(
    TEMPLATE_DEFAULT_NAME,
    JSON.stringify(
      {
        ...template,
        ...defaults,
      },
      null,
      2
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

const readTemplate = async (path) => {
  return JSON.parse(await readLocal(path || TEMPLATE_DEFAULT_NAME));
};

const command$1 = ["read", "r", "R"];

const describe$1 =
  "Ingest a template. You can optionally pass in your own file, " +
  "but it will look for .template.boil.json by default.";

const builder$1 = {
  file: {
    default: TEMPLATE_DEFAULT_NAME,
    optional: true,
  },
};

const handler$1 = async (args) => {
  const template = await readTemplate(args.file);

  if (!template) {
    return console.log("Failed to read template");
  }

  const input = await inq__default['default'].prompt([
    {
      type: "input",
      name: "name",
      message: "Plate name",
      validate: (input) =>
        input.match(/^[a-z][0-9a-z\-_]{0,50}$/i)
          ? true
          : `Plate name "${input}" is invalid.\nPlate names must be 1-50 characters and contain only:\nletters, numbers, hypens (-), and underscores (_)`,
    },
    {
      type: "input",
      name: "tags",
      message: "Tags (separate by comma ',')",
      validate: (input) =>
        input.match(/^[0-9_a-z\-,\s]{0,200}$/i)
          ? true
          : "Please use only letters, numbers, hypens (-), and underscores (_) and keep the tag list under 200 characters",
    },
    {
      type: "confirm",
      name: "public",
      message: "Make plate public",
    },
    {
      type: "confirm",
      name: "delete",
      message: "Delete template file",
    },
  ]);

  if (input.delete && (await deleteFileLocal(args.file))) {
    console.log(
      "Failed to delete template. I will still try to complete the command."
    );
  }

  const plate = {
    ...template,
    tags: input.tags.split(/,+/) || [],
    __boil: { plate_name: input.name, public: input.public },
  };

  if (await addPlate(plate)) {
    console.log("New plate added!");
  } else {
    console.log("Failed to save new plate :(");
  }
};

var read = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$1,
  describe: describe$1,
  builder: builder$1,
  handler: handler$1
});

var cmd = { template: template$1, read };

require("dotenv").config();

const beans = async () => {
  yargs__default['default'].scriptName("boil").command(cmd.template).command(cmd.read).help().argv;
};

beans();
