import { ArgumentsCamelCase, CommandModule } from "yargs"
import db from "../db"
import { promptPlate } from "./inputUtil"


const command: CommandModule = {
  command: "push [platename]",
  aliases: ["upload"],
  describe:
    "Push a plate update to Boil API." +
    " Must be logged in ($ boil login)" +
    " to upload a plate to the API use $ boil upload <platename>",
  builder: {
    plate: {
      describe: "The name of the plate to push",
      demandOption: false,
      type: "string",
    },
  },
  handler: async ({ platename }: ArgumentsCamelCase<{ platename: string }>) => {
    const plate = platename ? db.plates.get(platename) : await promptPlate()

    if (!plate)
      return console.log(`No Plate with name "${ platename }" was found.`)

    const response = await db.plates[plate._id ? "update" : "upload"](plate)

    if (!response) return console.error("Failed to push plate")

    const { payload, meta } = response

    if (payload) {
      if (meta) console.log("Plate updated")
      else console.log("Plate uploaded")
      if (!db.plates.write(payload)) {
        console.error("Failed to write plate to file")
      }
    } else {
      console.error("Failed to push plate\n", meta?.error || ",")
    }
  },
}

export default command
