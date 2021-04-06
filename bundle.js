'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var yargs = require('yargs');
var path = require('path');
var fsold = require('fs');
var axios = require('axios');
var joi = require('@hapi/joi');
var inq = require('inquirer');

function _interopDefaultLegacy (e) { return e && typeof e === 'object' && 'default' in e ? e : { 'default': e }; }

var yargs__default = /*#__PURE__*/_interopDefaultLegacy(yargs);
var fsold__default = /*#__PURE__*/_interopDefaultLegacy(fsold);
var axios__default = /*#__PURE__*/_interopDefaultLegacy(axios);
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

/**
 * Deafult name of the generated template file.
 */
const TEMPLATE_DEFAULT_NAME = ".template.boil.json";

const API_URI = (process.env.NODE_ENV == "development" ? "http://127.0.0.1:7000" : "https://boil.herokuapp.com") + "/api/v2";

axios__default['default'].defaults.baseURL = API_URI;
axios__default['default'].defaults.headers.common["Content-Type"] = "application/json";

/**
 * Register a new user
 * @param {{email: string, username: string, password: string}} param0 
 */
const register = (user) => {
  return axios__default['default'].post(`${API_URI}/users/register`, user)
};

/**
 * Login with email or password
 * @param {string} identity
 * @param {string} password
 */
const login$2 = (identity, password) => {
  const email = joi.string().email().validate(identity).value;

  return axios__default['default'].post(`${API_URI}/users/login`, {
    ...(email ? { email } : { username: identity }),
    password
  })
};

var user$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  register: register,
  login: login$2
});

const get = {
  byNameAndOwner: async (platename, username) => {
    return axios__default['default'].get("/plates", {
      params: { username, platename },
      headers: token ? { token } : {}
    })
      .then(r => r.data.payload)
  }
};

var plate = /*#__PURE__*/Object.freeze({
  __proto__: null,
  get: get
});

var api = { user: user$1, plate };

class Plate {
  /**
   * 
   * @param {string} name 
   * @param {object} pkg 
   * @param {boolean} isPublic 
   * @param {string[]} tags 
   */
  constructor(name, pkg, isPublic, tags, fileStructure = null) {
    this.name = name;
    this.public = isPublic;
    this.package = pkg;
    this.tags = tags;
    this.fileStructure = fileStructure;
  }
}

// TODO Rewrite all firebase stuff with new API
const F_DEFAULTS = "defaults.boil.json";
const F_PLATES = "plates.boil.json";
const F_USER = "user.boil.json";
const F_TOKEN = "token.boil";

let defaults$1 = null;
/** @type {Plate[]} */
let plates = null;
let user = null;
let token = null;

/**
 * Adds a plate to the working plates array and updates storage
 * @param {*} plate
 */
const addPlate = (plate) => {
  if (plates) plates.push(plate);
  else plates = [plate];

  return writeHome(F_PLATES, JSON.stringify(plates))
};

const setDefaults = async (nDefaults) => {
  return writeHome(F_DEFAULTS, JSON.stringify(nDefaults))
    .then((success) => {
      if (success) defaults$1 = nDefaults;
      return success
    })
};

const saveUser = async (nUser) => {
  user = nUser;
  return writeHome(F_USER, JSON.stringify(nUser))
};

/**
 * Logs in user and saves auth token locally
 * @param {string} identity username or email
 * @param {string} password 
 * @returns Logged in user or null
 */
const login$1 = async (identity, password) => {
  try {
    const { data: { payload, meta: { token } } } = await api.user.login(identity, password);
    writeHome(F_TOKEN, token);
    if (!await saveUser(payload)) console.log("Failed to update user save file");
    return user
  } catch (e) {
    console.log("Login failed |", e.response ? e.response.data.meta.error : e.message);
    return null
  }
};

/**
 * Registers new user and saves token locally
 * @param {string} email 
 * @param {string} password 
 * @returns created user or null if failed
 */
const signup$1 = async (email, password) => {
  try {
    const { data: { payload, meta: { token } } } = await api.user.register({ email, password });
    writeHome(F_TOKEN, token);
    if (!await saveUser(payload)) console.log("Failed to update user save file");
    return user
  } catch (e) {
    console.log("Signup failed |", e.response ? e.response.data.meta.error : e.message);
    return null
  }
};

const load = async () => {
  if (!defaults$1 && existsHome(F_DEFAULTS)) {
    defaults$1 = JSON.parse(await readHome(F_DEFAULTS));
  }

  if (!plates && existsHome(F_PLATES)) {
    plates = JSON.parse(await readHome(F_PLATES));
  }

  if (!user && existsHome(F_USER)) {
    user = JSON.parse(await readHome(F_USER));
  }

  if (!token && existsHome(F_TOKEN)) {
    token = await readHome(F_TOKEN);
  }
};

const command$5 = ["a [plate] [folder]", "A"];

const describe$5 =
  "Loads a new project from a user plate. " +
  "Will build the project in a folder named after the plate unless specified.";

const builder$5 = {
  folder: {
    default: null,
    describe: "Folder path to build the new project.",
    optional: true,
    type: "string",
  },
  plate: {
    default: null,
    describe: "The plate to boil. To use foreign (online) plates, use for format [platename]@[username]",
    optional: true,
    type: "string",
  },
};

const handler$5 = async (args) => {
  let plate;

  // If no platename given, search local plates
  if (!args.plate) {
    const { platename } = await inq__default['default'].prompt([
      {
        type: "list",
        name: "plate",
        choices: plates.map((p) => p.name),
      },
    ]);

    if (!plates || plates.length === 0) return console.log("No plates available. Please create a plate. try $ boil --help")
    else plate = plates.filter((p) => p.name === platename)[0];
  }
  // If foreign platename given, check API
  else if (/.+@.+/i.test(args.plate)) {
    const [platename, username] = args.plate.split('@');
    try {
      plate = await api.plate.get.byNameAndOwner(platename, username);
    } catch (e) {
      console.log(e.response ? e.response.data.meta.error : e);
      return console.log(`Failed to get ${platename}@${username}`)
    }
  }

  // Create folder
  args.folder = args.folder || plate.name;
  await createFolderLocal(args.folder);

  // Create package.json
  await writeLocal(
    args.folder + "/package.json",
    JSON.stringify(plate, null, 2)
  );

  // TODO Construct fileStructure tree when it gets implemented on client side
  // Create entry file
  if (typeof plate.package.main === "string") {
    const paths = plate.package.main.split("/");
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
    "Created new project with plate '" + args.plate + "' at /" + args.folder
  );
};

var a = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$5,
  describe: describe$5,
  builder: builder$5,
  handler: handler$5
});

const command$4 = ["defaults [set]", "d", "D"];

const describe$4 = "View or load new template defaults.";

const builder$4 = {
  set: {
    default: false,
    describe:
      "If set to true, boil will read a template file and set it's contents as the new defaults.",
    optional: true,
    type: "boolean",
  },
};

const handler$4 = async (args) => {
  if (args.set) {
    const template = await readLocal(TEMPLATE_DEFAULT_NAME);
    if (await setDefaults(JSON.parse(template))) {
      console.log("Defaults saved.");
    } else {
      return console.log("Failed to save defaults")
    }

    if (await deleteFileLocal(TEMPLATE_DEFAULT_NAME)) {
      console.log("template file deleted");
    }
  } else {
    console.log(defaults$1);
  }
};

var defaults = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$4,
  describe: describe$4,
  builder: builder$4,
  handler: handler$4
});

const command$3 = ["login <identity> <password>", "auth", "cred"];

const describe$3 = "Set saved login credentials";

const builder$3 = {
  identity: {
    describe: "Account email or username",
    optional: false,
    type: "string",
  },
  password: {
    describe: "Account password",
    optional: false,
    type: "string",
  },
};

const handler$3 = async ({ identity, password }) => {
  const user = await login$1(identity, password);

  if (user) console.log("Logged in as " + (user.username || user.email));
  else console.log("If you do not have an account, use $ boil signup");
};

var login = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$3,
  describe: describe$3,
  builder: builder$3,
  handler: handler$3
});

const readTemplate = async (path) => {
  return JSON.parse(await readLocal(path))
};

const command$2 = ["read [file]", "r", "R"];

const describe$2 =
  "Ingest a template. You can optionally pass in your own file, " +
  "but it will look for .template.boil.json by default.";

const builder$2 = {
  file: {
    default: TEMPLATE_DEFAULT_NAME,
    describe: "File path of the template to read",
    optional: true,
    type: "string",
  },
};

const handler$2 = async ({ file }) => {
  const template = await readTemplate(file);

  if (!template) {
    return console.log("Failed to read template")
  }

  const result = await inq__default['default'].prompt([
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

  if (result.delete && (await deleteFileLocal(file))) {
    console.log(
      "Failed to delete template. I will still try to complete the command."
    );
  }

  const plate = new Plate(
    result.name,
    template,
    result.public,
    result.tags.split(/,+/).map(t => t.trim()).filter((t) => t.length > 0) || []
  );

  if (await addPlate(plate)) console.log("New plate added!");
  else console.log("Failed to save new plate :(");
};

var read = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$2,
  describe: describe$2,
  builder: builder$2,
  handler: handler$2
});

const command$1 = ["signup <email> <password>", "register"];

const describe$1 = "Create remote account and set saved login credentials";

const builder$1 = {
  email: {
    describe: "Email to create an account with",
    optional: false,
    type: "string",
  },
  password: { optional: false, type: "string" },
};

const handler$1 = async ({ email, password }) => {
  const user = await signup$1(email, password);

  if (user) console.log("Logged in as " + (user.username || user.email));
};

var signup = /*#__PURE__*/Object.freeze({
  __proto__: null,
  command: command$1,
  describe: describe$1,
  builder: builder$1,
  handler: handler$1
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
        ...defaults$1,
      },
      null,
      2
    )
  );

  console.log(`Template file created at ${TEMPLATE_DEFAULT_NAME}`);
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

var cmd = { a, defaults, login, read, signup, template: template$1 };

var name = "@jonoaugustine/boil";
var version = "0.2.10";
var description = "Configurable boilerplate npm project generator";
var main = "./src/index.js";
var scripts = {
	test: "mocha ./spec --exit --coverage",
	start: "node ./src/index.js",
	build: "rollup --config",
	watch: "rollup --config --watch",
	prepublishOnly: "node bumper.js && npm run build"
};
var repository = {
	type: "git",
	url: "git+ssh://git@gitlab.com/boiljs/boil-cli.git"
};
var keywords = [
	"configuration",
	"cli",
	"command-line",
	"project"
];
var author = "Jonathan Augustine";
var license = "GPL-3.0";
var bugs = {
	url: "https://gitlab.com/boiljs/boil-cli/issues"
};
var homepage = "https://boil.herokuapp.com/";
var bin = {
	boil: "exec.js"
};
var devDependencies = {
	"@rollup/plugin-json": "^4.1.0",
	"@rollup/plugin-node-resolve": "^9.0.0",
	mocha: "^8.1.1",
	rollup: "^2.26.4"
};
var dependencies = {
	"@hapi/joi": "^17.0.0",
	axios: "^0.21.1",
	dotenv: "^8.2.0",
	inquirer: "^7.0.3",
	yargs: "^15.1.0"
};
var pkg = {
	name: name,
	version: version,
	description: description,
	main: main,
	scripts: scripts,
	repository: repository,
	keywords: keywords,
	author: author,
	license: license,
	bugs: bugs,
	homepage: homepage,
	bin: bin,
	devDependencies: devDependencies,
	dependencies: dependencies
};

const beans = async () => {
  await load();
  yargs__default['default']
    .scriptName("boil")
    .command("*", "default command", {}, (args) => {
      if (args._.length === 0) console.log(pkg.name, pkg.version, "\ntry $boil --help");
      else console.log(`No command by the name of "${args._[0]}"\ntry $boil --help`);
    })
    .command(cmd.a)
    .command(cmd.defaults)
    .command(cmd.login)
    .command(cmd.read)
    .command(cmd.signup)
    .command(cmd.template)
    .help().argv;
};

exports.beans = beans;
