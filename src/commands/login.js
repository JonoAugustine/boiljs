import * as config from "../config";
import * as firebase from "../firebase";

export const command = ["login <email> <password>", "auth"];

export const describe = "Set login credentials";

export const builder = {
  email: { optional: false },
  password: { optional: false },
};

export const handler = async (args) => {
  const token = await firebase
    .signIn(args.email, args.password)
    .catch(() => firebase.signUp(args.email, args.password))
    .catch((e) => console.log("Login failed\n", e.response.data.error.message));

  if (token.email) {
    console.log("Logged in as " + token.email);
  } else {
    console.log("Login failed");
  }
};
