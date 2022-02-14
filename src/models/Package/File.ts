import { object, string } from "joi"

const schema = object({
  name: string().max(1024).required(),
  body: string().max(20420).optional(),
})

type FileType = {
  name: string
  body?: string
}

export { schema, FileType as type }
