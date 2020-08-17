import * as files from "./file";

const F_DEFAULTS = "defaults.boil.json";
const F_PLATES = "plates.boil.json";
const F_USER = "user.boil.json";

export let defaults = {};
export let plates = [];
export let user = {};

export const addPlate = (plate) => {
  plates.push(plate);
  return files.writeHome(F_PLATES, JSON.stringify(plates));
};

const load = async () => {
  if (await files.existsHome(F_DEFAULTS)) {
    defaults = JSON.parse(await files.readHome(F_DEFAULTS));
  }

  if (await files.existsHome(F_PLATES)) {
    plates = JSON.parse(await files.readHome(F_PLATES));
  }

  if (await files.existsHome(F_USER)) {
    user = JSON.parse(await files.readHome(F_USER));
  }
};

load();
