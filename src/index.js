#!/usr/bin/env node

const state = require("./GlobalState");
const file = require("./file");
const models = require("./models");
const inq = require("inquirer");
const api = require("./api");
const builder = require("./build");

const templateFile = ".template.boil.json";
const destFolder = "boiled";

const yargs = require("yargs").scriptName("boil");

const main = async () => {
  await state.loadState();
  yargs
    // Create Template file
    .command(["template", "t", "T"], "Generate a template file", {}, async () => {
      console.log("Generating template file");
      try {
        await file.write(
          templateFile,
          JSON.stringify(models.package.templateWithDefaults())
        );
      } catch (error) {
        console.log(error);
      }
      console.log("Template file created. Edit it to your liking then run `boil read`");
    })
    // Read template file
    .command(["read [path]", "R", "r"], "Ingest template file", {}, async argv => {
      const filePath = argv.path || templateFile;

      const res = await file.read(filePath, JSON.parse);

      if (res) {
        const { plateName, tags, public, deleteTemplate } = await inq.prompt([
          {
            type: "input",
            name: "plateName",
            message: "Plate Name:",
            validate: async input => {
              if (input.length === 0) {
                return "Name must be at least 1 character";
              } else if (!/^[a-z0-9_\-]+$/i.test(input)) {
                return "Name must contain only letters, digits, '-', and '_'";
              } else if (/^[^a-z0-9]/i.test(input)) {
                return "Name must begin with a letter or digit";
              }
              // todo api.nameAvailable(input)
              return true;
            },
            transformer: i => i.toLowerCase()
          },
          {
            type: "input",
            name: "tags",
            message: "Tags (separated by comma ','):",
            transformer: input =>
              input
                .toLowerCase()
                .trim()
                .split(/\s*,\s*/)
          },
          {
            type: "confirm",
            name: "public",
            message: "Make Plate public (default=NO)?",
            default: false
          },
          {
            type: "confirm",
            name: "deleteTemplate",
            message: "Delete template file (default=YES)",
            default: true
          }
        ]);

        let deleteJob;
        if (deleteTemplate) deleteJob = file.delete_(templateFile);

        await state.addPlate({ name: plateName, tags, public, package: res });

        await deleteJob;
      } else {
        console.log("File not found");
      }
    })
    .command(
      ["a [plate_name] [folder_name] [--public]", "A", "load"],
      "Create a new boiled project",
      yargs =>
        yargs.option("public", {
          alias: "p",
          type: "boolean",
          description: "Use a public Plate"
        }),
      async argv => {
        if (argv.public && !argv.plate_name) {
          return console.log(
            "To use a public Plate you must specify the author and name (author:name) or PlateID"
          );
        }

        let finds = [];

        if (argv.public) {
          // TODO
        } else {
          // If a plate name is given, search for it
          if (argv.plate_name) {
            // Attempt to get a local plate by it's ID
            if (state.plates[argv.plate_name]) {
              finds.push(state.plates[argv.plate_name]);
            }
            // Otherwise search for it by name
            else {
              finds.push(
                ...Object.values(state.plates).filter(p => p.name === argv.plate_name)
              );
            }
          }
          // Otherwise add all local Plates to the finds
          else {
            finds.push(...Object.values(state.plates));
          }
        }

        const dest = argv.folder_name || destFolder;

        switch (finds.length) {
          case 0:
            console.log(`No Plates found with the name`);
            break;
          case 1:
            if (argv.plate_name > "") {
              console.log(
                `Building project with "${finds[0].name}" at "${dest}"`,
                finds[0]
              );
              builder(finds[0], dest);
              break;
            }
          default:
            let { choice } = await inq.prompt([
              {
                type: "list",
                name: "choice",
                message: "Choose a Plate to use",
                choices: Object.values(state.plates).map(p => p.name)
              }
            ]);

            choice = Object.values(state.plates).filter(p => p.name === choice)[0];
            builder(choice, dest);
            break;
        }
      }
    )
    .command(["default", "defaults", "d", "D"], "See your defaults", {}, async argv => {
      console.log(state.defaults);
    })
    .command(["default set", "d", "D"], "Update your defaults", {}, async argv => {})
    .help().argv;
};

main();
