import axios from "axios"
import { token } from "../dao"
import { Plate } from './models'

export const get = {
  byNameAndOwner: async (platename, username) => {
    return axios.get("/plates", {
      params: { username, platename },
      headers: token ? { token } : {}
    })
      .then(r => r.data.payload)
  }
}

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