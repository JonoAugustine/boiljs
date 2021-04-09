import { login } from "../dao/user"
import inq from "inquirer"

export const command = ["login [identity] [password]", "auth", "cred"]

export const describe = "Set saved login credentials"

export const builder = {
  identity: {
    describe: "Account email or username",
    optional: true,
    type: "string",
    alias: "u"
  },
  password: {
    describe: "Account password",
    optional: true,
    type: "string",
    alias: "p"
  },
}

export const handler = async ({ identity, password }) => {

  if (!identity) {
    const { id } = await inq.prompt([{
      type: "input",
      name: "id",
      message: "Username or Email"
    }])

    identity = id
  }

  if (!password) {
    const { pw } = await inq.prompt([{
      type: "password",
      name: "pw",
      message: "Password"
    }])
    password = pw
  }

  const user = login(identity, password)

  if (user) console.log("Logged in as " + (user.username || user.email))
  else console.log("If you do not have an account, use $ boil signup")
}
