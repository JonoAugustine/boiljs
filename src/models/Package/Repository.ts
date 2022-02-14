import { object, string } from "joi"

const schema = object({
  name: string().optional(),
  url: string().uri().optional(),
})

type RepositoryType = { name?: string; url?: string }

export { schema, RepositoryType as type }
