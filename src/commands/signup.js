import { signup } from "../config";

export const command = ["signup <email> <password>"];

export const describe = "Create remote account and set saved login credentials";

export const builder = {
  email: {
    describe: "Email to create an account with",
    optional: false,
    type: "string",
  },
  password: { optional: false, type: "string" },
};

export const handler = async ({ email, password }) => {
  const cred = await signup(email, password);

  if (cred) {
    console.log("Logged in as " + cred.user.email);
  } else {
    console.log(
      "If you already have an account, use the `boil login` command."
    );
  }

  process.exit();
};
