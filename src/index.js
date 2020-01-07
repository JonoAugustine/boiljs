require("dotenv").config();
const cmds = require("./commands");
const config = require("./config");

const beans = async () => {
  const success = await config.saveConfigLocally();
  if (success) {
    console.log(await config.loadLocalConfig());
  }

  /*
  const yargs = require("yargs")
    .command(cmds.template)
    .command(cmds.read)
    .command(cmds.load)
    .command(cmds.defaults.view)
    .command(cmds.defaults.set)
    .help();
  */
};

beans();
