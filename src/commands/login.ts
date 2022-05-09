import inq from "inquirer"
import { ArgumentsCamelCase, CommandModule } from "yargs"
import db from "../db"


const command: CommandModule = {
  command: "login [identity] [password]",
  aliases: ["creds"],
  describe: "Set saved login credentials",
  builder: {
    identity: {
      describe: "Account email or username",
      demandOption: false,
      type: "string",
      alias: "u",
    },
    password: {
      describe: "Account password",
      demandOption: false,
      type: "string",
      alias: "p",
    },
  },
  handler: async ({
                    identity,
                    password,
                  }: ArgumentsCamelCase<{ identity: string; password: string }>) => {
    if (!identity) {
      const { id } = await inq.prompt([
        {
          type: "input",
          name: "id",
          message: "Username or Email",
        },
      ])

      identity = id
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

    const response = await db.users.login(identity, password)

    if (!response) return console.error("Failed to login")

    const { payload: user, meta } = response

    if (user) {
      if (db.users.writeUser(user)) {
        console.log(`Logged in as ${ user.username || user.email }`)
      } else console.error("Failed to write user data to file")
    } else {
      console.error(
        meta?.error || "",
        "If you do not have an account, use $ boil signup",
      )
    }
  },
}

export default command
