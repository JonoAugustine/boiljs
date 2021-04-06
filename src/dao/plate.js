import { readHome, writeHome } from "../file"
import { getToken } from "./user"
import { Plate } from "../models"

const F_PLATES = "plates.boil.json"

let _plates

export const savePlate = async (plate) => {
  const plates = await getAllPlates()
  plates[plate.name] = plate
  return writeHome(F_PLATES, JSON.stringify(plates))
}

export const deletePlate = async (name) => {
  const plates = await getAllPlates()
  delete plates[name]
  return writeHome(F_PLATES, JSON.parse(plates))
}

/** @returns {Promise<Plate>} The local Plate with the given name or null if not found */
export const getPlate = async (name) => getAllPlates()[name]

/** @returns {Promise<{}>} An object with all local Plates mapped to their name */
export const getAllPlates = async () => {
  if (!_plates) {
    const raw = await readHome(F_PLATES)
    if (raw) _plates = JSON.parse(raw)
  }

  return _plates
}

export const getForeignPlate = async (platename, username) =>
  axios.get("/plates", {
    params: { username, platename },
    headers: { token: await getToken() || undefined }
  })
    .then(r => r.data.payload)

/** @returns {Promise<Plate>} Pulls  */
export const pullPlate = async (platename) =>
  axios.get(`/plates${platename}`, { headers: { token: await getToken() || undefined } })
    .then(r => r.data.payload)


/**
 * Send a plate to the API to update an existing plate
 * @param {Plate} plate
 */
export const push = async (plate) => {
  const r = await axios.patch(`/plates/${plate.id || plate.name}`,
    plate,
    { headers: token ? { token } : {} }
  )
  return r.data.payload
}

/**
 * Send a plate to the API to be saved
 *  @param {Plate} plate
 */
export const upload = async (plate) => {
  const r = await axios.post("/plates",
    plate,
    { headers: token ? { token } : {} }
  )
  return r.data.payload
}