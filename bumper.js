const pack = require("./package.json");
const fs = require("fs");

const v = pack.version;
const [maj, min, patch] = v.split(".");
const patchNum = parseInt(patch);
pack.version = `${maj}.${min}.${patchNum + 1}`;

fs.writeFileSync("./package.json", JSON.stringify(pack, null, 2), "utf-8");
