import { string } from "joi"

const schema = string()
  .min(3)
  .max(33)
  .pattern(/^[a-z][a-z0-9_\-]+$/i)
  .optional()

export { schema }
