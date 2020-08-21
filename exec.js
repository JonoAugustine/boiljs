#!/usr/bin/env node

require("./bundle.js")
  .beans()
  .catch((e) => console.log(e));
