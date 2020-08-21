import * as files from "../file";
import { TEMPLATE_DEFAULT_NAME } from "../constants";
import * as config from "../config";

export const command = ["defaults [set]", "d", "D"];

export const describe = "View or load new template defaults.";

export const builder = {
  set: {
    default: false,
    describe:
      "If set to true, boil will read a template file and set it's contents as the new defaults.",
    optional: true,
    type: "boolean",
  },
};

export const handler = async (args) => {
  if (args.set) {
    const template = await files.readLocal(TEMPLATE_DEFAULT_NAME);
    if (await config.setDefaults(JSON.parse(template))) {
      console.log("Defaults saved.");
    } else {
      return console.log("Failed to save defaults");
    }

    if (await files.deleteFileLocal(TEMPLATE_DEFAULT_NAME)) {
      console.log("template file deleted");
    }
  } else {
    console.log(config.defaults);
  }
};
