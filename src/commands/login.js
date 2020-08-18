import * as config from "../config";

export const command = ["login <email> <password>", "auth"];

export const describe = "Set login credentials";

export const builder = {
  email: { optional: false },
  password: { optional: false },
};

export const handler = async (args) => {
  const user = await config.login(args.email, args.password);

  if (user) {
    console.log("Logged in as " + user.email);
  }
};
