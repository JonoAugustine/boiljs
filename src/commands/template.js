// Template file generation Command

const ora = require("ora");
const file = require("../file");
const { userconfig } = require("../config");
const { PackageJson, Defaults } = require("../models");

/** Template command name */
const command = "template";
/** Template command aliases */
const aliases = ["t", "T"];

/** Template command description */
const describe = `generates a new template file called "${process.env.FILE_TEMPLATE}"`;

/** no addition options */
const builder = {};

/**
 * @returns {*} Blank package.json object with user defaults filled in.
 *
 * @since 0.1.0
 * @author Jonathan Augustine
 */
const getFilledTemplate = () => {
  let out = { ...PackageJson(), ...(userconfig.defaults || {}) };

  delete out.boil_meta;

  return out;
};

const handler = async () => {
  const spinner = ora(
    `Generating template file at "${process.env.FILE_TEMPLATE}"`
  ).start();

  try {
    await file.save(process.env.FILE_TEMPLATE, getFilledTemplate());
  } catch (error) {
    spinner.stopAndPersist({ text: "Err while creating Template file" });
    return console.error(error);
  }

  return spinner.stopAndPersist({ text: "Template file created" });
};

module.exports = { command, aliases, describe, builder, handler };
