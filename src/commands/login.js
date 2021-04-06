import { login } from "../dao/user"

export const command = ["login <identity> <password>", "auth", "cred"]

export const describe = "Set saved login credentials"

export const builder = {
  identity: {
    describe: "Account email or username",
    optional: false,
    type: "string",
  },
  password: {
    describe: "Account password",
    optional: false,
    type: "string",
  },
}

export const handler = async ({ identity, password }) => {
  const user = await login(identity, password)

  if (user) console.log("Logged in as " + (user.username || user.email))
  else console.log("If you do not have an account, use $ boil signup")
}
