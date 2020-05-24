const { UserConfig, Auth } = require("./models");
const file = require("./file");

let userconfig = new UserConfig();

//
// Local functions
//

/**
 * Attempts to load local `.config` file.
 *
 * @returns {Promise<UserConfig>} Returns a userconfig loaded from local `.config` or
 * NULL if no local config is found.
 *
 * @since 0.1.0
 * @author Jonathan Augustine
 */
const loadLocalConfig = async () => {
  // Attempt to read the local config
  const result = await file.readRoot(process.env.FILE_CONFIG);

  // If the config was found and read, attempt to parse it
  if (typeof result === "string") {
    try {
      return JSON.parse(result);
    } catch (error) {
      // If the parsing fails, warn and return null
      console.error("Failed to parse local config.");
    }
  }
  // If the config was not found, return null
  else return null;
};

/**
 * Attempts to save the userconfig to the local `.config` file.
 *
 * @returns {Promise<boolean>} `true` if successfull.
 *
 * @since 0.1.0
 * @author Jonathan Augustine
 */
const saveConfigLocally = async () => {
  try {
    await file.saveRoot(process.env.FILE_CONFIG, userconfig);
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};

//
// Remote functions
//

/**
 * Attempts to load remote config data.
 *
 * @returns {Promise<UserConfig>} Returns a userconfig loaded from local `.config` or
 * NULL if no local config is found.
 *
 * @since 0.1.0
 * @author Jonathan Augustine
 */
const loadRemoteConfig = async () => null; // TODO Load Remote Config

module.exports = {
  userconfig,
  loadLocalConfig,
  saveConfigLocally,
  loadRemoteConfig,
};
