import * as files from "../file";
import * as config from "../config";
import inq from "inquirer";

export const command = ["a [plate] [folder]", "A"];

export const describe = "Loads a new project from a user plate";

export const builder = {
  folder: { optional: true, default: "." },
};

export const handler = async (args) => {
  if (config.plates.length === 0) {
    // TODO Better info in msg
    return console.log("No plates available. Please create a plate.");
  }

  if (!args.plate) {
    const input = await inq.prompt([
      {
        type: "list",
        name: "plate",
        choices: config.plates.map((p) => p.__boil.plate_name),
      },
    ]);

    args.plate = input.plate;
  }

  const plate = config.plates.filter(
    (p) => p.__boil.plate_name === args.plate
  )[0];

  delete plate.__boil;

  if (args.folder !== ".") {
    await files.createFolderLocal(args.folder);
  }

  await files.writeLocal(
    args.folder + "/package.json",
    JSON.stringify(plate, null, 2)
  );

  console.log(
    "Created new project with plate ''" + args.plate + "' at /" + args.folder
  );
};
