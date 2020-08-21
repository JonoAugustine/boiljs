import * as files from "./file";

const F_DEFAULTS = "defaults.boil.json";
const F_PLATES = "plates.boil.json";
const F_USER = "user.boil.json";

export let defaults = null;
export let plates = null;
export let user = null;

export const load = async () => {
  if (!defaults && files.existsHome(F_DEFAULTS)) {
    defaults = JSON.parse(await files.readHome(F_DEFAULTS));
  }

  if (!plates && files.existsHome(F_PLATES)) {
    plates = JSON.parse(await files.readHome(F_PLATES));
  }

  if (!user && files.existsHome(F_USER)) {
    user = JSON.parse(await files.readHome(F_USER));
  }
};

export const addPlate = (plate) => {
  if (plates) {
    plates.push(plate);
  } else {
    plates = [plate];
  }
  return files.writeHome(F_PLATES, JSON.stringify(plates));
};

export const setDefaults = async (defaults) => {
  return files
    .writeHome(F_DEFAULTS, JSON.stringify(defaults))
    .then((success) => {
      if (success) defaults = defaults;
      return success;
    });
};
