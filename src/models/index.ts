import * as Name from "./Package/Name"
import * as User from "./User/User"
import * as Plate from "./Package/Plate"

type Packet<T = any> = {
  success: boolean
  payload?: T
  meta?: { [k: string]: any }
}

export { Name, User, Plate, Packet }
