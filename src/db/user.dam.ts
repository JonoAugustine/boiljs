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

    if (!writeCreds({ email, username, password }))
      console.log("failed to write credentials.")

    return data
  } catch (e) {
    return e?.response?.data || null
  }
}

/**
 * Logs in user, saves the new credentials on success
 */
async function login(
  email: string,
  password: string,
): Promise<Packet<User.type>> {
  try {
    const { data } = await client.post<Packet<User.type>>(`/users/login`, {
      email,
      password,
    })

    const savedCreds = writeCreds({ email, password })
    if (!savedCreds)
      console.log(
        "failed to save credentials. Try boil creds [email] [password] --save",
      )

    return data
  } catch (e) {
    return e?.response?.data || null
  }
}

async function update(partial: Partial<User.type>): Promise<Packet<User.type>> {
  const user = readUser()
  if (!user) throw new Error("no user")
  try {
    const { data } = await client.patch<Packet<User.type>>(
      `/users/${ user._id }`,
      partial,
      { headers: readCreds() },
    )
    return data
  } catch (error) {
    return error?.response?.data || null
  }
}

export { writeCreds, writeUser, readUser, readCreds, register, login, update }
