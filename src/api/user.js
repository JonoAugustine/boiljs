import axios from "axios"
import { string } from "joi"
import { API_URI } from '../constants'

/**
 * Register a new user
 * @param {{email: string, username: string, password: string}} param0 
 */
export const register = (user) => {
  return axios.post(`${API_URI}/users/register`, user)
}

/**
 * Login with email or password
 * @param {string} identity
 * @param {string} password
 */
export const login = (identity, password) => {
  const { value: email, error } = string().email().validate(identity)

  return axios.post(`${API_URI}/users/login`, {
    ...(error ? { username: identity } : { email }),
    password
  })
}