const file = require("./file");

const buildProject = async plate => {
  await file.mkdir("boilded");
  await file.write("./boiled/package.json", plate.package);
};

module.exports = buildProject;
