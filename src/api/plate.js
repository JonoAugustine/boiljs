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

/** @param {Plate} plate */
export const push = (plate) => {
  return axios.patch(`/plates/${plate.id || plate.name}`,
    plate,
    { headers: token ? { token } : {} }
  )
    .then(r => r.data.payload)
}