const { Plate } = require("./models");

/**
 * Authentication object containing username and metadata and API auth token.
 *
 * @version 0.1.0
 * @author Jonathan Augsutine
 */
class Auth {
  /**
   * Constructs a new Auth object.
   *
   * @param {string} username
   * @param {string} createdAt Date user was created (registered at online boil).
   * @param {string} updatedAt Date user was last updated.
   * @param {string} token Auth token for API requests.
   */
  constructor(username, createdAt, updatedAt, token) {
    this.username = username;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.token = token;
  }
}

/**
 * Object used for storing user data locally.
 */
class UserConfig {
  /**
   * Creates a new UserConfig, all parameters are optional.
   *
   * @param {Auth} auth
   * @param {Array<Plate>} plates
   * @param {*} defaults
   */
  constructor(auth, plates, defaults) {
    this.auth = auth;
    this.plates = plates || [];
    this.defaults = defaults || {};
  }
}
