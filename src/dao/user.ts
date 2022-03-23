import axios from "axios"
import { string } from "joi"
import { Packet } from "packetier"
import { API_URI } from "../constants"
import { readHome, writeHome } from "../file"
import { User } from "../models"

const F_USER = "user.boil.json"
const F_TOKEN = "token.boil"

let _user: User.type

let _token: string

/**
 * Login with email or password
 * @param {string} identity
 * @param {string} password
 */
const _login = (
  identity: string,
  password: string,
): Promise<Packet<User.type>> => {
  const { value: email, error } = string().email().validate(identity)

  return axios
    .post(`${API_URI}/users/login`, {
      ...(error ? { username: identity } : { email }),
      password,
    })
    .then((r) => r.data)
}

/**
 * Register a new user
 * @param {{email: string, username: string, password: string}} param0
 */
const _register = (
  email: string,
  password: string,
  username: string,
): Promise<Packet<User.type>> =>
  axios
    .post(`${API_URI}/users/register`, { email, username, password })
    .then((r) => r.data)

const saveUser = (user: User.type) => {
  _user = user
  return writeHome(F_USER, JSON.stringify(_user))
}

const saveToken = (token: string) => {
  _token = token
  return writeHome(F_TOKEN, token)
}

/**
 * Logs in user and saves auth token locally
 * @param {string} identity username or email
 * @param {string} password
 * @returns Logged in user or null
 */
export const login = async (
  identity: string,
  password: string,
): Promise<User.type | null> => {
  try {
    const {
      payload,
      meta: { token },
    } = await _login(identity, password)
    if (!saveToken(token)) console.log("Failed to update token save file")
    if (!saveUser(payload)) console.log("Failed to update user save file")
    return _user
  } catch (e) {
    console.log(e)
    console.log(
      "Login failed |",
      e.response ? e.response.data.meta.error : e.message,
    )
    return null
  }
}

/**
 * Registers new user and saves token locally
 * @param {string} email
 * @param {string} password
 * @returns created user or null if failed
 */
export const signup = async (
  email: string,
  password: string,
  username: string,
): Promise<User.type | null> => {
  try {
    const {
      payload,
      meta: { token },
    } = await _register(email, password, username)
    if (!saveToken(token)) console.log("Failed to update token save file")
    if (!saveUser(payload)) console.log("Failed to update user save file")
    return _user
  } catch (e) {
    console.log(
      "Signup failed |",
      e.response ? e.response.data.meta.error : e.message,
    )
    return null
  }
}

export const getUser = () => {
  if (!_user) {
    const raw = readHome(F_USER)
    if (raw) _user = JSON.parse(raw)
  }
  return _user
}

export const getToken = () => {
  if (!_token) _token = readHome(F_TOKEN)
  return _token
}
