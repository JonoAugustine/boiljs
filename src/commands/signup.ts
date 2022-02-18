import inq from "inquirer"
import { ArgumentsCamelCase, CommandModule } from "yargs"
import dao from "../dao"

const command: CommandModule = {
  command: "signup [email] [password] [username]",
  aliases: ["register"],

  describe: "Create remote account and set saved login credentials",

  builder: {
    email: {
      describe: "Email to create an account with",
      demandOption: false,
      type: "string",
      alias: "e",
    },
    password: {
      demandOption: false,
      type: "string",
      alias: "p",
    },
    username: {
      describe:
        "Username to register with. A username is required to push public Plates",
      demandOption: false,
      type: "string",
      alias: "u",
    },
  },
  handler: async ({
    email,
    password,
    username,
  }: ArgumentsCamelCase<{
    email: string
    password: string
    username: string
  }>) => {
    if (!email) {
      const { e } = await inq.prompt([
        {
          type: "input",
          name: "e",
          message: "Email",
        },
      ])

      email = e
    }

    if (!password) {
      const { pw } = await inq.prompt([
        {
          type: "password",
          name: "pw",
          message: "Password",
        },
      ])
      password = pw
    }

    if (!username) {
      const { u } = await inq.prompt([
        {
          type: "input",
          name: "u",
          message: "Optional Username",
        },
      ])
      username = u || undefined
    }

    const user = await dao.signup(email, password, username)

    if (user) console.log("Logged in as " + (user.username || user.email))
  },
}

export default command
