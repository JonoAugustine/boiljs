const inq = require("inquirer");
const state = require("./GlobalState");
const models = require("./models");

/**
 * An inquirer question to open an editor with the given object
 * (stringified) or an empty file.
 * @param {string} name question name
 * @param {*} object
 */
const editor = (name, object, transform) => ({
  type: "editor",
  name: name,
  default: object ? JSON.stringify(object, null, 2) : "",
  transform
});

const menus = {
  mapShortcut: {},
  /**
   * @param {string} shortcut
   */
  home: async function(shortcut) {
    if (shortcut) {
      const f = this.mapShortcut[shortcut.toLowerCase()];
      if (f) return this[f]();
    }

    // Static choices
    let choices = ["load plate", "new plate", "defaults", "shortcuts", "exit"];

    // Account contextual options
    choices.push(state.token ? "sync" : "login");

    const { action } = await inq.prompt([
      {
        type: "list",
        name: "action",
        message: "What would you like to do?",
        choices
      }
    ]);

    if (action === "exit") process.exit(0);
    else this[action]();
  },
  "load plate": async function() {},
  "new plate": async function() {
    const { name, tags, public, template } = await inq.prompt([
      {
        type: "input",
        name: "name",
        message: "Plate name"
      },
      {
        type: "input",
        name: "tags",
        message: "Tags (separate by comma ',')",
        transformer: input => input.split(",").map(s => s.trim())
      },
      {
        type: "confirm",
        name: "public",
        message: "Make package public? (any can see and download it)",
        default: false
      },
      editor("template", models.package.filledTemplate(), JSON.parse)
    ]);

    console.log(name, tags, public, template);
  },
  shortcuts: function() {
    console.log(this.mapShortcut);
  }
};

for (const k in menus) {
  if (k === "mapShortcut") continue;
  menus.mapShortcut[`-${k.charAt(0).toLowerCase()}`] = k;
  menus.mapShortcut[`-${k.charAt(0).toUpperCase()}`] = k;
  menus.mapShortcut[`--${k.toLowerCase().split(/\s+/)[0]}`] = k;
}

module.exports = async shortcut => {
  menus.home(shortcut);
};
