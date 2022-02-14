import { ArgumentsCamelCase, CommandModule } from "yargs"
import { Plate } from "../models"
import dao from "../dao"

const command: CommandModule = {
  command: "pull <platename>",
  aliases: ["get"],
  describe: "Pull a plate from the Boil API and save it locally",
  builder: {
    platename: {
      describe: "The name of the plate",
      demandOption: true,
      type: "string",
    },
  },
  handler: async ({ platename }: ArgumentsCamelCase<{ platename: string }>) => {
    let plate: Plate.type
    try {
      plate = await dao.pullPlate(platename)
    } catch (error) {
      return console.log(error)
    }

    if (dao.savePlate(plate))
      console.log(`Plate ${platename} downloaded and saved`)
    else console.log(`Failed to save Plate ${platename}`)
  },
}

export default command
