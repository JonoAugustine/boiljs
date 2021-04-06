import "./axiosSetup"
import * as user from "./user"
import * as plate from "./plate"
import * as defaults from "./defaults"

export default {
  ...user,
  ...plate,
  ...defaults
}