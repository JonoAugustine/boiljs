import { alternatives, object, string } from "joi"

/** * Joi schema for the package.author property. */
const schema = alternatives().try(
  string().max(214).allow(""),
  object({
    name: string().max(63),
    email: string().email(),
    url: string().uri(),
  }),
)

/** Typing for package.author property. */
type AuthorType =
  | string
  | {
      name?: string
      email?: string
      url?: string
    }

export { AuthorType as type, schema }
