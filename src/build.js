const path = require("path");
const file = require("./file");
const state = require("./GlobalState");

const buildProject = async (plate, relPath) => {
  await file.mkdir(relPath);
  await file.write(`./${relPath}/package.json`, plate.package);
  console.log("Folder created"); // TODO Replace with spinner
  if (state.defaults.useSrc) {
    await file.mkdir(`./${relPath}/src`);
    await file.write(`./${relPath}/src/index.js`, "console.log('Ahhh, thas Hot')");
  }
};

module.exports = buildProject;
