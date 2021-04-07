import { TEMPLATE_DEFAULT_NAME } from "../constants"
import dao from "../dao"
import { writeLocal } from "../file"

const template = {
  version: "1.0.0",
  description: "",
  main: "index.js",
  scripts: {
    start: "node ./index.js",
  },
  author: "",
  license: "ISC",
  dependencies: {},
  devDependencies: {},
}

const generateTemplate = async () => {
  await writeLocal(
    TEMPLATE_DEFAULT_NAME,
    JSON.stringify(
      {
        ...template,
        ...(await dao.getDefaults()),
      },
      null,
      2
    )
  )

  console.log(`Template file created at ${TEMPLATE_DEFAULT_NAME}`)
}

/** Template command invocation */
export const command = ["template", "t", "T"]

/** Template command description */
export const describe =
  "Creates a new file called .template.boil.json to be" +
  " edited and used by boil to make a new plate"

export const builder = {}

export const handler = () => generateTemplate()
