import { array, link, object, string } from "joi"
import * as File from "./File"

const schema = object({
  name: string().max(1024).required(),
  files: array().items(File.schema).optional(),
  folders: array().items(link("#folder")).optional(),
}).id("folder")

export type FolderType = {
  name: string
  files?: Array<File.type>
  folders?: Array<FolderType>
}

export { schema, FolderType as type }
