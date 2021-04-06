import * as files from "./file"
import api from "./api"
import { Plate } from "./api/models"

// TODO Rewrite all firebase stuff with new API
const F_DEFAULTS = "defaults.boil.json"
const F_PLATES = "plates.boil.json"
const F_USER = "user.boil.json"
const F_TOKEN = "token.boil"

export let defaults = null
export let plates = null
export let foreignPlates = null
export let user = null
export let token = null

/**
 * Adds a plate to the working plates array and updates storage
 * @param {Plate} plate
 */
export const addPlate = (plate) => {
  if (plates) plates[plate.name] = plate
  else {
    plates = {}
    plates[plate.name] = plate
  }

  return files.writeHome(F_PLATES, JSON.stringify(plates))
}

export const setDefaults = async (nDefaults) => {
  return files
    .writeHome(F_DEFAULTS, JSON.stringify(nDefaults))
    .then((success) => {
      if (success) defaults = nDefaults
      return success
    })
}

const saveUser = async (nUser) => {
  user = nUser
  return files.writeHome(F_USER, JSON.stringify(nUser))
}

/**
 * Logs in user and saves auth token locally
 * @param {string} identity username or email
 * @param {string} password 
 * @returns Logged in user or null
 */
export const login = async (identity, password) => {
  try {
    const { data: { payload, meta: { token } } } = await api.user.login(identity, password)
    files.writeHome(F_TOKEN, token)
    if (!await saveUser(payload)) console.log("Failed to update user save file")
    return user
  } catch (e) {
    console.log("Login failed |", e.response ? e.response.data.meta.error : e.message)
    return null
  }
}

/**
 * Registers new user and saves token locally
 * @param {string} email 
 * @param {string} password 
 * @returns created user or null if failed
 */
export const signup = async (email, password) => {
  try {
    const { data: { payload, meta: { token } } } = await api.user.register({ email, password })
    files.writeHome(F_TOKEN, token)
    if (!await saveUser(payload)) console.log("Failed to update user save file")
    return user
  } catch (e) {
    console.log("Signup failed |", e.response ? e.response.data.meta.error : e.message)
    return null
  }
}

export const load = async () => {
  if (!defaults && files.existsHome(F_DEFAULTS)) {
    defaults = JSON.parse(await files.readHome(F_DEFAULTS))
  }

  if (!plates && files.existsHome(F_PLATES)) {
    plates = JSON.parse(await files.readHome(F_PLATES))
  }

  if (!user && files.existsHome(F_USER)) {
    user = JSON.parse(await files.readHome(F_USER))
  }

  if (!token && files.existsHome(F_TOKEN)) {
    token = await files.readHome(F_TOKEN)
  }
}

/**
 * Naming is fun
 */
export const sync = async () => {
  // TODO syncronizing
}
