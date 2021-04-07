import axios from "axios"
import { API_URI } from "../constants"
import { getToken } from "./user"

axios.defaults.baseURL = API_URI
axios.defaults.headers.common["Content-Type"] = "application/json"

export const tokenheader = async () => getToken() ? { token: getToken() } : {}