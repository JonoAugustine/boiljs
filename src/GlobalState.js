const file = require("./file");
const path = require("path");
const { rootDir } = require("./file");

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
  defaults = { useSrc: true };
  plates = {};

  constructor() {}

  addPlate = async plate => {
    let id = plate.name;
    this.plates[id] = plate;
    // TODO save to remote
    await this.saveState();
    return id;
  };

  loadState = async () => {
    const tfig = await file.read(path.resolve(rootDir, ".config"), JSON.parse);
    if (!tfig) console.debug("No config found");
    else {
      this.defaults = tfig.defaults || { useSrc: true };
      this.token = tfig.token;
      this.userID = tfig.userID;
      this.plates = tfig.plates;
    }
  };

  saveState = async () => {
    try {
      console.log(path.join(rootDir, ".config"));
      await file.write(path.join(rootDir, ".config"), this);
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
