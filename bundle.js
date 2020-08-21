#!/usr/bin/env node

'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var yargs = require('yargs');
var path = require('path');
var fsold = require('fs');
var firebase = require('firebase/app');
require('firebase/firestore');
require('firebase/auth');
var inq = require('inquirer');

function _interopDefaultLegacy (e) { return e && typeof e === 'object' && 'default' in e ? e : { 'default': e }; }

var yargs__default = /*#__PURE__*/_interopDefaultLegacy(yargs);
var fsold__default = /*#__PURE__*/_interopDefaultLegacy(fsold);
var firebase__default = /*#__PURE__*/_interopDefaultLegacy(firebase);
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
    return fsold.promises.readFile(path.join(process.cwd(), path$1));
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
    await fsold.promises.writeFile(path.join(process.cwd(), path$1), content, "utf8");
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
    return fsold.promises.unlink(path.join(process.cwd(), path$1));
  } catch (error) {
    return null;
  }
};

/**
 * @param {string} path - The relative path of the folder to create
 * @returns {Promise<string>}
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
const createFolderLocal = async (path) => {
  return fsold.promises.mkdir(path, { recursive: true });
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
    return fsold.promises.readFile(path.join(__dirname, "..", path$1));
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
    await fsold.promises.writeFile(path.join(__dirname, "..", path$1), content, "utf8");
  } catch (_) {
    return null;
  }
  return true;
};

/**
 *
 * @param {string} path -  path of file relative to home
 * @returns {boolean}
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
const existsHome = (path$1) => {
  return fsold__default['default'].existsSync(path.join(__dirname, "..", path$1));
};

const API_KEY = "AIzaSyAf_B7uXoKnjlZd5VxUjkOiDvsOa-rKKO8";

firebase__default['default'].initializeApp({
  apiKey: API_KEY,
  authDomain: "boilnpm.firebaseapp.com",
  databaseURL: "https://boilnpm.firebaseio.com",
  projectId: "boilnpm",
  storageBucket: "boilnpm.appspot.com",
  messagingSenderId: "633433191704",
  appId: "1:633433191704:web:70af5e54be4fc755475a6d",
  measurementId: "G-QDTPYXEPVJ",
});

const db = firebase__default['default'].firestore();
const auth = firebase__default['default'].auth();

const F_DEFAULTS = "defaults.boil.json";
const F_PLATES = "plates.boil.json";
const F_USER = "user.boil.json";
const F_CRED = "cred.boil.json";

let defaults = null;
let plates = null;
let user = null;
let cred = null;

const addPlate = (plate) => {
  if (plates) {
    plates.push(plate);
  } else {
    plates = [plate];
  }
  return writeHome(F_PLATES, JSON.stringify(plates));
};

const setDefaults = async (nDefaults) => {
  return writeHome(F_DEFAULTS, JSON.stringify(nDefaults))
    .then((success) => {
      if (success) defaults = nDefaults;
      return success;
    });
};

const login = async (email, password) => {
  try {
    const cred = await auth.signInWithEmailAndPassword(email, password);
    writeHome(F_CRED, JSON.stringify({ email, password }));
    return cred;
  } catch (e) {
    console.log("Login failed |", e.message);
    return null;
  }
};

const signup = async (email, password) => {
  try {
    const cred = await auth.createUserWithEmailAndPassword(email, password);
    writeHome(F_CRED, JSON.stringify({ email, password }));
    return cred;
  } catch (e) {
    console.log("Login failed |", e.message);
    return null;
  }
};

const load = async () => {
  if (!defaults && existsHome(F_DEFAULTS)) {
    defaults = JSON.parse(await readHome(F_DEFAULTS));
  }

  if (!plates && existsHome(F_PLATES)) {
    plates = JSON.parse(await readHome(F_PLATES));
  }

  if (!user && existsHome(F_USER)) {
    user = JSON.parse(await readHome(F_USER));
  }

  if (!cred && existsHome(F_CRED)) {
    cred = JSON.parse(await readHome(F_CRED));
    await login(cred.email, cred.password);
  }
};

const command = ["a [plate] [folder]", "A"];

const describe =
  "Loads a new project from a user plate. " +
  "Will build the project in a folder named after the plate unless specified.";

const builder = {
  folder: {
    default: null,
    describe: "Folder path to build the new project.",
    optional: true,
    type: "string",
  },
  plate: {
    default: null,
    describe: "The plate to boil",
    optional: true,
    type: "string",
  },
};

const handler = async (args) => {
  if (!plates || plates.length === 0) {
    // TODO Better info in msg
    return console.log("No plates available. Please create a plate.");
  }

  if (!args.plate) {
    const input = await inq__default['default'].prompt([
      {
        type: "list",
        name: "plate",
        choices: plates.map((p) => p.__boil.plate_name),
      },
    ]);

    args.plate = input.plate;
  }

  const plate = plates.filter((p) => p.name === args.plate)[0];

  // Create folder
  args.folder = args.folder || plate.name;
  await createFolderLocal(args.folder);

  // Create package.json
  await writeLocal(
    args.folder + "/package.json",
    JSON.stringify(plate, null, 2)
  );

  // Create entry file
  if (typeof plate.plate.main === "string") {
    const paths = plate.plate.main.split("/");
    // check if subfolder specified
    let folder = ".";
    if (paths.length > 1) {
      folder = paths.slice(0, paths.length - 1).join("/");
      await createFolderLocal(folder);
    }
    const file = paths[paths.length - 1];

    console.log(path.join(folder, file));

    await writeLocal(
      path.join(args.folder, folder, file),
      "// Autogenerated boil file\n\nconst main = async () => {};\n\nmain();"
    );
  }

  console.log(
    "Created new project with plate ''" + args.plate + "' at /" + args.folder
  );
};

var a = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command,
  describe: describe,
  builder: builder,
  handler: handler
});

/**
 * Deafult name of the generated template file.
 */
const TEMPLATE_DEFAULT_NAME = ".template.boil.json";

const command$1 = ["defaults [set]", "d", "D"];

const describe$1 = "View or load new template defaults.";

const builder$1 = {
  set: {
    default: false,
    describe:
      "If set to true, boil will read a template file and set it's contents as the new defaults.",
    optional: true,
    type: "boolean",
  },
};

const handler$1 = async (args) => {
  if (args.set) {
    const template = await readLocal(TEMPLATE_DEFAULT_NAME);
    if (await setDefaults(JSON.parse(template))) {
      console.log("Defaults saved.");
    } else {
      return console.log("Failed to save defaults");
    }

    if (await deleteFileLocal(TEMPLATE_DEFAULT_NAME)) {
      console.log("template file deleted");
    }
  } else {
    console.log(defaults);
  }
};

var defaults$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$1,
  describe: describe$1,
  builder: builder$1,
  handler: handler$1
});

const command$2 = ["login <email> <password>", "auth", "cred"];

const describe$2 = "Set saved login credentials";

const builder$2 = {
  email: {
    describe: "Account email",
    optional: false,
    type: "string",
  },
  password: {
    describe: "Account password",
    optional: false,
    type: "string",
  },
};

const handler$2 = async ({ email, password }) => {
  const cred = await login(email, password);

  if (cred) {
    console.log("Logged in as " + cred.user.email);
  } else {
    console.log(
      "If you do not have an account, use the `boil signup` command."
    );
  }

  process.exit();
};

var login$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$2,
  describe: describe$2,
  builder: builder$2,
  handler: handler$2
});

const readTemplate = async (path) => {
  return JSON.parse(await readLocal(path));
};

const command$3 = ["read [file]", "r", "R"];

const describe$3 =
  "Ingest a template. You can optionally pass in your own file, " +
  "but it will look for .template.boil.json by default.";

const builder$3 = {
  file: {
    default: TEMPLATE_DEFAULT_NAME,
    describe: "File path of the template to read",
    optional: true,
    type: "string",
  },
};

const handler$3 = async (args) => {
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
    plate: {
      ...template,
    },
    name: input.name,
    public: input.public,
    tags: input.tags.split(/,+/).filter((t) => t.length > 0) || [],
  };

  if (await addPlate(plate)) {
    console.log("New plate added!");
  } else {
    console.log("Failed to save new plate :(");
  }
};

var read = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$3,
  describe: describe$3,
  builder: builder$3,
  handler: handler$3
});

const command$4 = ["signup <email> <password>"];

const describe$4 = "Create remote account and set saved login credentials";

const builder$4 = {
  email: {
    describe: "Email to create an account with",
    optional: false,
    type: "string",
  },
  password: { optional: false, type: "string" },
};

const handler$4 = async ({ email, password }) => {
  const cred = await signup(email, password);

  if (cred) {
    console.log("Logged in as " + cred.user.email);
  } else {
    console.log(
      "If you already have an account, use the `boil login` command."
    );
  }

  process.exit();
};

var signup$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$4,
  describe: describe$4,
  builder: builder$4,
  handler: handler$4
});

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
  await writeLocal(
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

  console.log(`Template file created at ${TEMPLATE_DEFAULT_NAME}`);
};

/** Template command invocation */
const command$5 = ["template", "t", "T"];

/** Template command description */
const describe$5 =
  "Creates a new file called .template.boil.json to be" +
  " edited and used by boil to make a new plate";

const builder$5 = {};

const handler$5 = () => generateTemplate();

var template$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$5,
  describe: describe$5,
  builder: builder$5,
  handler: handler$5
});

var cmd = { a, defaults: defaults$1, login: login$1, read, signup: signup$1, template: template$1 };

const beans = async () => {
  await load();
  yargs__default['default']
    .scriptName("boil")
    .command(cmd.a)
    .command(cmd.defaults)
    .command(cmd.login)
    .command(cmd.read)
    .command(cmd.signup)
    .command(cmd.template)
    .help().argv;
};

exports.beans = beans;
