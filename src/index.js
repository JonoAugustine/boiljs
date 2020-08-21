import yargs from "yargs";
import cmd from "./commands";
import { load } from "./config";

const beans = async () => {
  await load();
  yargs
    .scriptName("boil")
    .command(cmd.a)
    .command(cmd.defaults)
    .command(cmd.login)
    .command(cmd.read)
    .command(cmd.signup)
    .command(cmd.template)
    .help().argv;
};

beans().catch((e) => console.log(e));
