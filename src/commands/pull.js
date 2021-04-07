import dao from "../dao"

export const command = ["pull <platename>", "get"]

export const describe = "Pull a plate from the Boil API and save it locally"

export const builder = {
  platename: {
    describe: "The name of the plate",
    optional: false,
    type: "string",
  },
}

export const handler = async ({ platename }) => {
  let plate
  try {
    plate = await dao.pullPlate(platename)
  } catch (error) {
    return console.log(error)
  }

  if (dao.savePlate(plate)) console.log(`Plate ${platename} downloaded and saved`)
  else console.log(`Failed to save Plate ${platename}`)
}
