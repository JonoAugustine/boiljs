import { auth } from "../firebase";

export const command = ["login <email> <password>", "auth"];

export const describe = "Set login credentials";

export const builder = {
  email: { optional: false },
  password: { optional: false },
};

export const handler = async ({ email, password }) => {
  const cred = await auth
    .signInWithEmailAndPassword(email, password)
    .catch((e) => {
      console.log("Login failed", e.message);
    });

  console.log("Logged in as " + cred.user.email);
  process.exit();
};
