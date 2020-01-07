// Load .env variables
require("dotenv").config();
// Import config module
const config = require("./config");
// Import yargs commands
const cmds = require("./commands");
// Import and configure yargs
const yargs = require("yargs").scriptName("boil");

const beans = async () => {
  yargs
    .command(cmds.template)
    /*
    .command(cmds.read)
    .command(cmds.load)
    .command(cmds.defaults.view)
    .command(cmds.defaults.set)
    */
    .help().argv;
};

beans();
