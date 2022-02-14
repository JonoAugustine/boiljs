import { ArgumentsCamelCase, CommandModule } from "yargs"
import { TEMPLATE_DEFAULT_NAME } from "../constants"
import { getDefaults, setDefaults } from "../dao/defaults"
import { deleteFileLocal, readLocal } from "../file"

const command: CommandModule = {
  command: "defaults [set]",
  aliases: ["d", "D"],
  describe: "View or load new template defaults.",
  builder: {
    set: {
      default: false,
      describe:
        "If set to true, boil will read a template file and set it's contents as the new defaults.",
      demandOption: false,
      type: "boolean",
    },
  },
  handler: async (args: ArgumentsCamelCase<{ set: string }>) => {
    if (args.set) {
      const template = readLocal(TEMPLATE_DEFAULT_NAME)

      if (setDefaults(JSON.parse(template))) {
        console.log("Defaults saved.")
      } else {
        return console.log("Failed to save defaults")
      }

      if (deleteFileLocal(TEMPLATE_DEFAULT_NAME)) {
        console.log("template file deleted")
      }
    } else {
      console.log(getDefaults())
    }
  },
}

export default command
