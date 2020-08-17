require("dotenv").config();

import yargs from "yargs";
import cmd from "./commands";

const beans = async () => {
  yargs.scriptName("boil").command(cmd.template).command(cmd.read).help().argv;
};

beans();
