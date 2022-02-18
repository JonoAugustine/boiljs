import { object, string } from "joi"
import * as Name from "../Package/Name"
import * as Package from "../Package/Package"

const schema = object({
  username: Name.schema.optional(),
  email: string()
    .email()
    .required()
    .alter({ update: (s) => s.optional() }),
  defaultPackage: Package.schema.optional(),
})

const UserUpdatePartial = schema.tailor("update")

type UserType = {
  id?: string
  email: string
  username?: string
  defaultPackage?: Package.type
  role?: "GENERIC" | "CONTENT_MANAGER" | "ADMIN"
}

export { schema, UserUpdatePartial as updatePartial, UserType as type }
