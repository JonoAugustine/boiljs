import { ArgumentsCamelCase, CommandModule } from "yargs"
import dao from "../dao"
import { promtPlate } from "./inputUtil"

const command: CommandModule = {
  command: "push [platename]",
  aliases: ["upload"],

  describe:
    "Push an plate update to Boil API." +
    " Must be logged in ($ boil login)" +
    " to upload a plate to the API use $ boil upload <platename>",
  builder: {
    plate: {
      describe: "The name of the plate to push",
      demandOption: false,
      type: "string",
    },
    new: {
      describe:
        "Flags the Plate as a new upload and not an update to an existing Plate",
      demandOption: false,
      default: false,
      type: "boolean",
      alias: "n",
    },
  },
  handler: async ({
    platename,
    new: nnew,
  }: ArgumentsCamelCase<{ platename: string; new: string }>) => {
    let plate = platename ? dao.getPlate(platename) : await promtPlate()

    if (!plate)
      return console.log(`No Plate with name "${platename}" was found.`)

    try {
      plate = await (nnew ? dao.upload(plate) : dao.push(plate))
    } catch (e) {
      return console.log(e.response ? e.response.data.meta.error : e.message)
    }

    if (dao.savePlate(plate)) console.log(`Plate "${platename}" pushed`)
    else console.log(`Failed to update Plate locally "${platename}"`)
  },
}

export default command
