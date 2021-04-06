#!/usr/bin/env node

require("dotenv").config()
require("./bundle.js")
  .beans()
  .catch((e) => console.log(e))
