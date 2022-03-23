import { Packet } from "packetier"
import client from "./client"
import { readHome, writeHome } from "./file"
import { User, Credentials } from "../models"
import paths from "./paths"

const _cache: { user: User.type; creds: Credentials.type } = {
  user: null,
  creds: null,
}

function writeCreds(creds: Credentials.type): boolean {
  _cache.creds = creds
  let written = false
  let tries = 0
  do {
    written = writeHome(paths.creds, JSON.stringify(creds))
  } while (!written || tries++ < 5)
  return written
}

function writeUser(user: User.type): boolean {
  _cache.user = user
  let written = false
  let tries = 0
  do {
    written = writeHome(paths.user, JSON.stringify(user))
  } while (!written || tries++ < 5)
  return written
}

function readUser(): User.type {
  if (!_cache.user) {
    const raw = readHome(paths.user)
    if (raw) _cache.user = JSON.parse(raw)
  }
  return _cache.user
}

function readCreds(): Credentials.type {
  if (!_cache.creds) {
    const raw = readHome(paths.creds)
    if (raw) _cache.creds = JSON.parse(raw)
  }
  return _cache.creds
}

/**
 * Registers a new user, saves the new credentials on success
 */
async function register(
  email: string,
  username: string,
  password: string,
): Promise<Packet<User.type>> {
  try {
    const { data } = await client.post<Packet<User.type>>(`/users/register`, {
      email,
      username,
      password,
    })

    const savedCreds = writeCreds({ email, username, password })
    if (!savedCreds)
      console.log(
        "failed to save credentials. Try boil creds [email] [password] --save",
      )

    return data
  } catch (e) {
    return e?.response?.data || null
  }
}

export { writeCreds, writeUser, readUser, readCreds, register }
