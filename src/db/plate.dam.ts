import { Packet } from "packetier"
import client from "./client"
import { readHome, writeHome } from "./file"
import { Plate } from "../models"
import { readCreds } from "./user.dam"
import paths from "./paths"


type PlateMap = Record<string, Plate.type>

const _cache: { plates: PlateMap } = { plates: null }

/**
 * Add a sinlge plate to local store
 * @param plate
 */
function write(plate: Plate.type): boolean {
  const plates = getAll()
  plates[plate.name] = plate
  _cache.plates[plate.name] = plate

  let written = false
  let tries = 0
  do {
    written = writeHome(paths.plates, JSON.stringify(plates))
  } while (!written || tries++ < 5)
  return written
}

function deletePlate(name: string) {
  const plates = getAll()
  delete plates[name]
  delete _cache.plates[name]
  return writeHome(paths.plates, JSON.stringify(plates))
}

function get(name: string): Plate.type {
  return getAll()[name]
}

function getAll(): PlateMap {
  if (!_cache.plates) {
    const raw = readHome(paths.plates)
    _cache.plates = raw ? JSON.parse(raw) : {}
  }
  return _cache.plates
}

async function searchPlate(
  name?: string,
  username?: string,
  tags?: string[],
  isPublic?: boolean,
): Promise<Packet<Plate.type[]>> {
  try {
    const { data } = await client.get<Packet<Plate.type[]>>("/plates", {
      headers: { ...readCreds() },
      params: { name, username, tags, public: isPublic },
    })
    return data
  } catch (e) {
    return e?.response?.data || null
  }
}

/**
 * Send a plate to the API to update an existing plate
 * @param plate
 */
export async function update(plate: Plate.type): Promise<Packet<Plate.type>> {
  try {
    const { data } = await client.patch(`/plates/${ plate._id }`, plate, { headers: readCreds() })
    return data
  } catch (e) {
    return e?.response?.data || null
  }
}

/**
 * Send a plate to the API to be saved
 *  @param {Plate.type} plate
 */
export async function upload(plate: Plate.type): Promise<Packet<Plate.type>> {
  try {
    const { data } = await client.post("/plates", plate, { headers: readCreds() })
    return data
  } catch (e) {
    return e?.response?.data || null
  }
}

export { getAll, searchPlate, get, deletePlate, write }
