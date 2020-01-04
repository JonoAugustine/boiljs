const path = require("path");
const fs = require("fs");
const promisify = require("util").promisify;

const writeFile = promisify(fs.writeFile);
const readFile = promisify(fs.readFile);

const rootDir = path.resolve(process.argv[1], "../../");

/**
 *
 * @param {string} relaPath Relative file path
 * @param {object|string} data Data to write to file.
 * If an object is passed it will be stringified, strings will not be touched.
 */
const write = async (relPath, data) => {
  let string = typeof data === "object" ? JSON.stringify(data) : data;
  return writeFile(relPath, string, { encoding: "UTF-8" });
};

const read = async (relPath, transformer) => {
  let file = readFile(relPath, { encoding: "UTF-8" });
  if (transformer && file) file = transformer(file);
  return file;
};

module.exports = { read, write, rootDir };
