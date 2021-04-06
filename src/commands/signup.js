import { signup } from "../dao"

export const command = ["signup <email> <password>", "register"]

export const describe = "Create remote account and set saved login credentials"

export const builder = {
  email: {
    describe: "Email to create an account with",
    optional: false,
    type: "string",
  },
  password: { optional: false, type: "string" },
}

export const handler = async ({ email, password }) => {
  const user = await signup(email, password)

  if (user) console.log("Logged in as " + (user.username || user.email))
}
