import { readHome, writeHome } from "../file"
import { Plate } from "../models"

const F_DEFAULTS = "defaults.boil.json"

let _defaults: Plate.type[]

export const setDefaults = (defaults: Plate.type[]): boolean => {
  _defaults = defaults
  return writeHome(F_DEFAULTS, JSON.stringify(_defaults))
}

export const getDefaults = (): Plate.type[] => {
  if (!_defaults) {
    const raw = readHome(F_DEFAULTS)
    if (raw) _defaults = JSON.parse(raw)
  }
  return _defaults
}
