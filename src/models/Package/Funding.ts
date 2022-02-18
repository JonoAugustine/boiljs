import { object, string } from "joi"

const schema = object({
  type: string().max(214),
  url: string().uri(),
})

type FundingType = { type?: string; url?: string }

export { schema, FundingType as type }
