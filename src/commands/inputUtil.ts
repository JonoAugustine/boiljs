import inq from "inquirer"
import db from "../db"
import { Plate } from "../models"


/**
 * Prompt the user for a Plate Name from existing **local** plates
 *
 * @returns The plate selected by the user
 */
export const promptPlate = async (): Promise<Plate.type | null> => {
  if (db.plates.getAll() && Object.keys(db.plates.getAll()).length > 0) {
    const { plate: platename } = await inq.prompt([
      {
        type: "list",
        name: "plate",
        choices: Object.keys(db.plates.getAll()),
      },
    ])
    return db.plates.get(platename)
  } else {
    console.log("No plates available. Please create a plate. try $ boil --help")
    return null
  }
}
