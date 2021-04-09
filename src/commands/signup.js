import dao from "../dao"

export const command = ["signup [email] [password] [username]", "register"]

export const describe = "Create remote account and set saved login credentials"

export const builder = {
  email: {
    describe: "Email to create an account with",
    optional: true,
    type: "string",
    alias: "e"
  },
  password: {
    optional: true,
    type: "string",
    alias: "p"
  },
  username: {
    describe: "Username to register with. A username is required to push public Plates",
    optional: true,
    type: "string",
    alias: "u"
  }
}

export const handler = async ({ email, password, username }) => {

  if (!email) {
    const { e } = await inq.prompt([{
      type: "input",
      name: "e",
      message: "Email"
    }])

    email = e
  }

  if (!password) {
    const { pw } = await inq.prompt([{
      type: "password",
      name: "pw",
      message: "Password"
    }])
    password = pw
  }

  if (!username) {
    const { u } = await inq.prompt([{
      type: "input",
      name: "u",
      message: "Optional Username",
    }])
    username = u || undefined
  }


  const user = await dao.signup(email, password, username)

  if (user) console.log("Logged in as " + (user.username || user.email))
}
