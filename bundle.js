'use strict';

var yargs = require('yargs');
var fs = require('fs');
var path = require('path');
var inq = require('inquirer');
var axios = require('axios');

function _interopDefaultLegacy (e) { return e && typeof e === 'object' && 'default' in e ? e : { 'default': e }; }

var yargs__default = /*#__PURE__*/_interopDefaultLegacy(yargs);
var inq__default = /*#__PURE__*/_interopDefaultLegacy(inq);
var axios__default = /*#__PURE__*/_interopDefaultLegacy(axios);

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
 * @param {string} path - The relative path of the folder to create
 * @returns {Promise<string>}
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
const createFolderLocal = async (path) => {
  return fs.promises.mkdir(path, { recursive: true });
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

const F_DEFAULTS = "defaults.boil.json";
const F_PLATES = "plates.boil.json";
const F_USER = "user.boil.json";

let defaults = null;
let plates = null;

/**
 * @type {{
    username: string,
    email: string,
    password: string,
  }}
 */
let user = null;

const load = async () => {
  if (!defaults && (await existsHome(F_DEFAULTS))) {
    defaults = JSON.parse(await readHome(F_DEFAULTS));
  }

  if (!plates && (await existsHome(F_PLATES))) {
    plates = JSON.parse(await readHome(F_PLATES));
  }

  if (!user && (await existsHome(F_USER))) {
    user = JSON.parse(await readHome(F_USER));

    if (user.email && user.password) {
      await auth.signInWithEmailAndPassword(user.email, user.password);
    }
  }
};

const addPlate = (plate) => {
  plates.push(plate);
  return writeHome(F_PLATES, JSON.stringify(plates));
};

const setDefaults = async (defaults) => {
  return writeHome(F_DEFAULTS, JSON.stringify(defaults))
    .then((success) => {
      if (success) defaults = defaults;
      return success;
    });
};

const command = ["a [plate] [folder]", "A"];

const describe = "Loads a new project from a user plate";

const builder = {
  folder: { optional: true, default: "." },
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

  const plate = plates.filter(
    (p) => p.__boil.plate_name === args.plate
  )[0];

  delete plate.__boil;

  // Create folder
  if (args.folder !== ".") {
    await createFolderLocal(args.folder);
  }

  // Create package.json
  await writeLocal(
    args.folder + "/package.json",
    JSON.stringify(plate, null, 2)
  );

  // Create entry file
  if (typeof plate.main === "string") {
    const paths = plate.main.split("/");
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
    optional: true,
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

const API_KEY = "AIzaSyAf_B7uXoKnjlZd5VxUjkOiDvsOa-rKKO8";

/**
 * @type {{idToken: string, email: string, refreshToken: string, expiresin: string, localId: string, regestered: boolean}}
 */
let token = null;

/**
 *
 * @param {string} username
 * @param {string} password
 */
const signIn = async (email, password) => {
  return axios__default['default']
    .post(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
      { email, password, returnSecureToken: true },
      { headers: { "Content-Type": "application/json" } }
    )
    .then((r) => {
      token = r.data;
      return token;
    });
};

/**
 *
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{idToken: string, email: string, refreshToken: string, expiresin: string, localId: string, regestered: boolean}>}
 */
const signUp = async (email, password) => {
  return axios__default['default']
    .post(
      `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`,
      { email, password, returnSecureToken: true },
      { headers: { "Content-Type": "application/json" } }
    )
    .then((r) => {
      token = r.data;
      return token;
    });
};

// TODO profile settings API functions

const command$2 = ["login <email> <password>", "auth"];

const describe$2 = "Set login credentials";

const builder$2 = {
  email: { optional: false },
  password: { optional: false },
};

const handler$2 = async (args) => {
  const token = await signIn(args.email, args.password)
    .catch(() => signUp(args.email, args.password))
    .catch((e) => console.log("Login failed\n", e.response.data.error.message));

  if (token.email) {
    console.log("Logged in as " + token.email);
  } else {
    console.log("Login failed");
  }
};

var login = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$2,
  describe: describe$2,
  builder: builder$2,
  handler: handler$2
});

const readTemplate = async (path) => {
  return JSON.parse(await readLocal(path || TEMPLATE_DEFAULT_NAME));
};

const command$3 = ["read [file]", "r", "R"];

const describe$3 =
  "Ingest a template. You can optionally pass in your own file, " +
  "but it will look for .template.boil.json by default.";

const builder$3 = {};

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
  command: command$3,
  describe: describe$3,
  builder: builder$3,
  handler: handler$3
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
const command$4 = ["template", "t", "T"];

/** Template command description */
const describe$4 =
  "Creates a new file called .template.boil.json to be" +
  " edited and used by boil to make a new plate";

const builder$4 = {};

const handler$4 = () => generateTemplate();

var template$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$4,
  describe: describe$4,
  builder: builder$4,
  handler: handler$4
});

var cmd = { a, defaults: defaults$1, login, read, template: template$1 };

const beans = async () => {
  await load();
  yargs__default['default']
    .scriptName("boil")
    .command(cmd.template)
    .command(cmd.read)
    .command(cmd.a)
    .command(cmd.defaults)
    .command(cmd.login)
    .help().argv;
};

beans().catch((e) => console.log(e));
