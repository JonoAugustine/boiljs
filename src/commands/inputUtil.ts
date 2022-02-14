import inq from "inquirer"
import dao from "../dao"
import { Plate } from "../models"

/**
 * Prompt the user for a Plate Name from existing local plates
 *
 * @returns The plate selected by the user
 */
export const promtPlate = async (): Promise<Plate.type | null> => {
  if (dao.getAllPlates() && Object.keys(dao.getAllPlates()).length > 0) {
    const { plate: platename } = await inq.prompt([
      {
        type: "list",
        name: "plate",
        choices: Object.keys(await dao.getAllPlates()),
      },
    ])
    return dao.getPlate(platename)
  } else {
    console.log("No plates available. Please create a plate. try $ boil --help")
    return null
  }
}
