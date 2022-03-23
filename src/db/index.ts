import axios from "axios"
import { API_URI } from "../constants"
import * as users from "./user.dam"
import * as plates from "./plate.dam"

axios.defaults.baseURL = API_URI
axios.defaults.headers.common["Content-Type"] = "application/json"

export default {
  users,
  plates,
}
