import axios from "axios"
import { API_URI } from "../constants"
import { readHome, writeHome } from "../file"
import { string } from "joi"

const F_USER = "user.boil.json"
const F_TOKEN = "token.boil"

/** @type {*} */
let _user
/** @type {string} */
let _token

/**
 * Login with email or password
 * @param {string} identity
 * @param {string} password
 */
const _login = (identity, password) => {
  const { value: email, error } = string().email().validate(identity)

  return axios.post(`${API_URI}/users/login`, {
    ...(error ? { username: identity } : { email }),
    password
  })
    .then(r => r.data)
}

/**
 * Register a new user
 * @param {{email: string, username: string, password: string}} param0 
 */
const _register = (user) => axios.post(`${API_URI}/users/register`, user).then(r => r.data)

const saveUser = (user) => {
  _user = user
  return writeHome(F_USER, JSON.stringify(_user))
}

const saveToken = (token) => {
  _token = token
  return writeHome(F_TOKEN, token)
}

/**
 * Logs in user and saves auth token locally
 * @param {string} identity username or email
 * @param {string} password 
 * @returns Logged in user or null
 */
export const login = async (identity, password) => {
  try {
    const { payload, meta: { token } } = await _login(identity, password)
    if (!await saveToken(token)) console.log("Failed to update token save file")
    if (!await saveUser(payload)) console.log("Failed to update user save file")
    return _user
  } catch (e) {
    console.log(e)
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
    const { data: { payload, meta: { token } } } = await _register({ email, password })
    if (!await saveToken(token)) console.log("Failed to update token save file")
    if (!await saveUser(payload)) console.log("Failed to update user save file")
    return _user
  } catch (e) {
    console.log("Signup failed |", e.response ? e.response.data.meta.error : e.message)
    return null
  }
}

export const getUser = async () => {
  if (!_user) {
    const raw = await readHome(F_USER)
    if (raw) _user = JSON.parse(raw)
  }
  return _user
}

export const getToken = async () => {
  if (!_token) _token = await readHome(F_TOKEN)
  return _token
}