import axios from "axios";

const API_KEY = "AIzaSyAf_B7uXoKnjlZd5VxUjkOiDvsOa-rKKO8";

/**
 * @type {{idToken: string, email: string, refreshToken: string, expiresin: string, localId: string, regestered: boolean}}
 */
let token = null;

/**
 *
 * @param {string} username
 * @param {string} password
 */
export const signIn = async (email, password) => {
  return axios
    .post(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
      { email, password, returnSecureToken: true },
      { headers: { "Content-Type": "application/json" } }
    )
    .then((r) => {
      token = r.data;
      return token;
    });
};

/**
 *
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{idToken: string, email: string, refreshToken: string, expiresin: string, localId: string, regestered: boolean}>}
 */
export const signUp = async (email, password) => {
  return axios
    .post(
      `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`,
      { email, password, returnSecureToken: true },
      { headers: { "Content-Type": "application/json" } }
    )
    .then((r) => {
      token = r.data;
      return token;
    });
};

// TODO profile settings API functions
