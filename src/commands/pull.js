import api from "../api"
import { addPlate } from "../dao"

export const command = ["pull <plate>", "get"]

export const describe = "Pull a plate from the Boil API and save it locally"

export const builder = {
  plate: {
    describe: "Use for format [platename]@[username]",
    optional: false,
    type: "string",
  },
}

export const handler = async (args) => {
  const [platename, username] = args.plate.split('@')
  let plate
  try {
    plate = await api.plate.get.byNameAndOwner(platename, username)
  } catch (error) {
    return console.log(error)
  }

  if (await addPlate(plate)) {
    console.log(`Plate ${platename} by ${username} downloaded and saved.`)
  }
}
