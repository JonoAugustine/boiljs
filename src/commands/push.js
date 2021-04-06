import api from "../api"
import { addPlate, plates } from "../dao"

export const command = ["push <platename>", "upload"]

export const describe = "Push an plate update to Boil API." +
  " Must be logged in ($ boil login)" +
  " To upload a plate to the API use $ boil upload <platename>"

export const builder = {
  plate: {
    describe: "The name of the plate to push",
    optional: false,
    type: "string",
  },
}

export const handler = async ({ platename }) => {
  if (!plates) return console.log("No Plates available. Try $ boil --help")

  let plate = plates[platename]

  if (!plate) return console.log(`No Plate with name "${platename}" was found.`)

  try {
    plate = await api.plate.push(plate)
  } catch (e) {
    return console.log(e.response ? e.response.data.meta.error : e.message)
  }

  if (addPlate(plate)) console.log(`Plate "${platename}" pushed`)
  else console.log(`Failed to update Plate "${platename}"`)

}