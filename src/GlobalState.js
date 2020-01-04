const file = require("./file");

class GlobalState {
  userID;
  token;
  /**
   * ```javascript
   * {
   *   author: ,
   *   license: ,
   *   version: ,
   *   homepage: ,
   *   scripts: ,
   *   dependencies:,
   *   devDependencies:,
   *   main:,
   * }
   * ```
   */
  defaults = {};
  plates = {};

  constructor() {}

  loadState = async () => {
    const tfig = await file.read(".config", JSON.parse);
    if (!tfig) console.debug("No config found");
    else {
      this.defaults = tfig.defaults || {};
      this.token = tfig.token;
      this.userID = tfig.userID;
      this.plates = tfig.plates;
    }
  };

  saveState = async () => {
    try {
      await file.write(".config", this);
      console.log("State saved");
    } catch (error) {
      console.log("failed to save state!");
    }
  };

  sync = async () => {
    try {
      // TODO
      console.log("TODO");
    } catch (error) {
      console.log(error);
    }
  };
}

const state = new GlobalState();

module.exports = state;
