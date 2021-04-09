import dao from "../dao"
import { promtPlate } from "./inputUtil"

export const command = ["push [platename]", "upload"]

export const describe = "Push an plate update to Boil API." +
  " Must be logged in ($ boil login)" +
  " To upload a plate to the API use $ boil upload <platename>"

export const builder = {
  plate: {
    describe: "The name of the plate to push",
    optional: true,
    type: "string",
  },
}

export const handler = async ({ platename }) => {
  let plate = platename ? dao.getPlate(platename) : await promtPlate()

  if (!plate) return console.log(`No Plate with name "${platename}" was found.`)

  try {
    plate = await dao.push(plate)
  } catch (e) {
    return console.log(e.response ? e.response.data.meta.error : e.message)
  }

  if (dao.savePlate(plate)) console.log(`Plate "${platename}" pushed`)
  else console.log(`Failed to update Plate locally "${platename}"`)

}