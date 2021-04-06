import yargs from "yargs"
import cmd from "./commands"
import { load } from "./dao"
import pkg from "../package.json"

export const beans = async () => {
  await load()
  yargs
    .scriptName("boil")
    .command("*", "default command", {}, (args) => {
      if (args._.length === 0) console.log(pkg.name, pkg.version, "\ntry $boil --help")
      else console.log(`No command by the name of "${args._[0]}"\ntry $boil --help`)
    })
    .command(cmd.a)
    .command(cmd.defaults)
    .command(cmd.login)
    .command(cmd.read)
    .command(cmd.signup)
    .command(cmd.template)
    .command(cmd.pull)
    .command(cmd.push)
    .command(cmd.upload)
    .help().argv
}
