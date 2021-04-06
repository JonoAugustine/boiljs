import axios from "axios"
import { API_URI } from "../constants"

axios.defaults.baseURL = API_URI
axios.defaults.headers.common["Content-Type"] = "application/json"