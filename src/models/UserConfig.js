const { Plate } = require("./Plate");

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

module.exports = UserConfig;
