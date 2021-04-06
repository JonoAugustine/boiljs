import api from "../api"
import { addPlate, plates } from "../dao"

export const command = ["upload <platename>", "remote-save"]

export const describe = "Save a Plate to the Boil API." +
  " Must be logged in ($ boil login)" +
  " To update an existing plate use $ boil push <platename>"

export const builder = {
  plate: {
    describe: "The name of the plate to upload",
    optional: false,
    type: "string",
  },
}

export const handler = async ({ platename }) => {
  if (!plates) return console.log("No Plates available. Try $ boil --help")

  let plate = plates[platename]

  if (!plate) return console.log(`No Plate with name "${platename}" was found.`)

  try {
    plate = await api.plate.upload(plate)
  } catch (e) {
    return console.log(e.response ? e.response.data.meta.error : e.message)
  }

  if (addPlate(plate)) console.log(`Plate "${platename}" uploaded`)
  else console.log(`Failed to upload Plate "${platename}"`)

}