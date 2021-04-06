import * as files from "../file"
import * as dao from "../dao"
import inq from "inquirer"
import { TEMPLATE_DEFAULT_NAME } from "../constants"
import { Plate } from "../api/models"

const readTemplate = async (path) => {
  return JSON.parse(await files.readLocal(path))
}

export const command = ["read [file]", "r", "R"]

export const describe =
  "Ingest a template. You can pass in your own file, " +
  "but it will look for .template.boil.json by default."

export const builder = {
  file: {
    default: TEMPLATE_DEFAULT_NAME,
    describe: "File path of the template to read",
    optional: true,
    type: "string",
  },
}

export const handler = async ({ file }) => {
  const template = await readTemplate(file)

  if (!template) {
    return console.log("Failed to read template")
  }

  const result = await inq.prompt([
    {
      type: "input",
      name: "name",
      message: "Plate name",
      validate: (input) => {
        if (!/^[a-z][0-9a-z\-_]{0,50}$/i.test(input)) {
          return `Plate name "${input}" is invalid.\nPlate names must be 1-50 characters and contain only:\nletters, numbers, hypens (-), and underscores (_)`
        } else if (dao.plates[input]) {
          return `Plate name ${input} already in use`
        } else return true
      }
    },
    {
      type: "input",
      name: "tags",
      message: "Tags (separate by comma ',')",
      validate: (input) =>
        input.match(/^[0-9_a-z\-,\s]{0,200}$/i)
          ? true
          : "Please use only letters, numbers, hypens (-), and underscores (_) and keep the tag list under 200 characters",
    },
    {
      type: "confirm",
      name: "public",
      message: "Make plate public",
    },
    {
      type: "confirm",
      name: "delete",
      message: "Delete template file",
    },
  ])

  if (result.delete && (await files.deleteFileLocal(file))) {
    console.log(
      "Failed to delete template. I will still try to complete the command."
    )
  }

  const plate = new Plate(
    result.name,
    template,
    result.public,
    result.tags.split(/,+/).map(t => t.trim()).filter((t) => t.length > 0) || []
  )

  if (await dao.addPlate(plate)) console.log("New plate added!")
  else console.log("Failed to save new plate :(")
}
