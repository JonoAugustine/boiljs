const Plate = require("./Plate");
const Defaults = require("./Defaults");

/**
 * Object used for storing user data locally.
 *
 * @since 0.1.0
 * @author Jonathan Augustine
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
    this.defaults = defaults || Defaults();
  }
}

module.exports = UserConfig;
