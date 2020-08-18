import * as files from "./file";
import firebase from "firebase";
import "firebase/auth";
import "firebase/firestore";

const F_DEFAULTS = "defaults.boil.json";
const F_PLATES = "plates.boil.json";
const F_USER = "user.boil.json";

export let defaults = null;
export let plates = null;

/**
 * @type {{
    username: string,
    email: string,
    password: string,
  }}
 */
export let user = null;

export const load = async () => {
  if (!defaults && (await files.existsHome(F_DEFAULTS))) {
    defaults = JSON.parse(await files.readHome(F_DEFAULTS));
  }

  if (!plates && (await files.existsHome(F_PLATES))) {
    plates = JSON.parse(await files.readHome(F_PLATES));
  }

  if (!user && (await files.existsHome(F_USER))) {
    user = JSON.parse(await files.readHome(F_USER));

    if (user.email && user.password) {
      await auth.signInWithEmailAndPassword(user.email, user.password);
    }
  }
};

export const addPlate = (plate) => {
  plates.push(plate);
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

export const login = async (email, password) => {

};
