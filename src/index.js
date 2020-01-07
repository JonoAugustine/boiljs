const cmds = require("./commands");
const config = require("./config");

const beans = async () => {
  await config.init();

  const yargs = require("yargs")
    .command(cmds.template)
    .command(cmds.read)
    .command(cmds.load)
    .command(cmds.defaults.view)
    .command(cmds.defaults.set)
    .help();
};

beans();
