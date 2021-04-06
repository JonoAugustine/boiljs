import axios from "axios"
import { token } from "../dao"

export const get = {
  byNameAndOwner: async (platename, username) => {
    return axios.get("/plates", {
      params: { username, platename },
      headers: token ? { token } : {}
    })
      .then(r => r.data.payload)
  }
}