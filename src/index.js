require("dotenv").config();

import yargs from "yargs";
import cmd from "./commands";
import { load } from "./config";

const beans = async () => {
  await load();
  yargs
    .scriptName("boil")
    .command(cmd.template)
    .command(cmd.read)
    .command(cmd.a)
    .help().argv;
};

beans().catch((e) => console.log(e));
