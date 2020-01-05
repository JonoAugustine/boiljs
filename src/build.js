const file = require("./file");

const buildProject = async (plate, path) => {
  await file.mkdir(path);
  await file.write(`./${path}/package.json`, plate.package);
};

module.exports = buildProject;
