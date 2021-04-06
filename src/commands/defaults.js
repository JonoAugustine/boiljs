import { TEMPLATE_DEFAULT_NAME } from "../constants"
import { getDefaults, setDefaults } from "../dao/defaults"
import { readLocal } from "../file"

export const command = ["defaults [set]", "d", "D"]

export const describe = "View or load new template defaults."

export const builder = {
  set: {
    default: false,
    describe:
      "If set to true, boil will read a template file and set it's contents as the new defaults.",
    optional: true,
    type: "boolean",
  },
}

export const handler = async (args) => {
  if (args.set) {
    const template = await readLocal(TEMPLATE_DEFAULT_NAME)

    if (await setDefaults(JSON.parse(template))) {
      console.log("Defaults saved.")
    } else {
      return console.log("Failed to save defaults")
    }

    if (await files.deleteFileLocal(TEMPLATE_DEFAULT_NAME)) {
      console.log("template file deleted")
    }
  } else {
    console.log(await getDefaults())
  }
}
