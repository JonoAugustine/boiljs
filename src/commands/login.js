import { login } from "../config";

export const command = ["login <email> <password>", "auth", "cred"];

export const describe = "Set saved login credentials";

export const builder = {
  email: {
    describe: "Account email",
    optional: false,
    type: "string",
  },
  password: {
    describe: "Account password",
    optional: false,
    type: "string",
  },
};

export const handler = async ({ email, password }) => {
  const cred = await login(email, password);

  if (cred) {
    console.log("Logged in as " + cred.user.email);
  } else {
    console.log(
      "If you do not have an account, use the `boil signup` command."
    );
  }

  process.exit();
};
