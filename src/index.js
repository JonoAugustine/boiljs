#!/usr/bin/env node

const state = require("./GlobalState");
const file = require("./file");
const models = require("./models");
const inq = require("inquirer");
const api = require("./api");

const templateFile = ".template.boil.json";

const yargs = require("yargs")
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
          }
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

      console.log(res);
      await state.addPlate({ name: plateName, tags, public, package: res });

      await deleteJob;
    } else {
      console.log("File not found");
    }
  })
  .help().argv;

const main = async () => {};

main();
