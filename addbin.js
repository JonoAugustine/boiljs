const { promises: fs } = require("fs");

fs.readFile("bundle.js", "utf8")
  .then((f) => {
    fs.writeFile("bundle.js", "#!/usr/bin/env node\n\n" + f);
  })
  .catch((e) => console.log(e));
