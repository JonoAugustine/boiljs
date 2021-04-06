import { readHome, writeHome } from "../file"

const F_DEFAULTS = "defaults.boil.json"

let _defaults

export const setDefaults = async (defaults) => {
  _defaults = defaults
  return writeHome(F_DEFAULTS, JSON.stringify(_defaults))
}

export const getDefaults = async () => {
  if (!_defaults) {
    const raw = await readHome(F_DEFAULTS)
    if (raw) _defaults = JSON.parse(raw)
  }
  return _defaults
}