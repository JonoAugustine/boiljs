import { object, string } from "joi"
const schema = object({
  url: string().uri(),
  email: string().email(),
})

type BugsType = { url?: string; email?: string }

export { BugsType as type, schema }
