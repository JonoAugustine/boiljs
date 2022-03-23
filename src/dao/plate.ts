import axios from "axios"
import { readHome, writeHome } from "../file"
import { tokenheader } from "./axiosSetup"
import { Plate } from "../models"

const F_PLATES = "plates.boil.json"

let _plates: { [name: string]: Plate.type }

export const savePlate = (plate: Plate.type) => {
  const plates = getAllPlates()
  plates[plate.name] = plate
  return writeHome(F_PLATES, JSON.stringify(plates))
}

export const deletePlate = (name: string) => {
  const plates = getAllPlates()
  delete plates[name]
  return writeHome(F_PLATES, JSON.stringify(plates))
}

/** @returns {Plate} The local Plate with the given name or null if not found */
export const getPlate = (name: string): Plate.type => getAllPlates()[name]

/** @returns An object with all local Plates mapped to their name */
export const getAllPlates = () => {
  // if _plates has not been set
  if (!_plates) {
    // read json from file
    const raw = readHome(F_PLATES)
    // parse into plates map or an empty obj
    _plates = raw ? JSON.parse(raw) : {}
  }

  return _plates
}

export const getForeignPlate = async (platename: string, username: string) =>
  axios
    .get("/plates", {
      params: { username, platename },
      headers: tokenheader(),
    })
    .then((r) => r.data.payload)

/** @returns {Promise<Plate>} Pulls  */
export const pullPlate = async (platename: string): Promise<Plate.type> =>
  axios
    .get(`/plates/${platename}`, { headers: tokenheader() })
    .then((r) => r.data.payload)

/**
 * Send a plate to the API to update an existing plate
 * @param {Plate.type} - the plate to update
 */
export const push = async (plate: Plate.type) => {
  const r = await axios.patch(`/plates/${plate.id || plate.name}`, plate, {
    headers: tokenheader(),
  })
  return r.data.payload
}

/**
 * Send a plate to the API to be saved
 *  @param {Plate.type} plate
 */
export const upload = async (plate: Plate.type) => {
  const r = await axios.post("/plates", plate, { headers: tokenheader() })
  return r.data.payload
}
