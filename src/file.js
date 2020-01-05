const path = require("path");
const fs = require("fs");
const promisify = require("util").promisify;

const writeFile = promisify(fs.writeFile);
const readFile = promisify(fs.readFile);
const makeDir = promisify(fs.mkdir);
const deleteFile = promisify(fs.unlink);

const rootDir = path.resolve(process.argv[1], "../../");

/**
 *
 * @param {string} relaPath Relative file path
 * @param {object|string} data Data to write to file.
 * If an object is passed it will be stringified, strings will not be touched.
 */
const write = async (relPath, data) => {
  let string = typeof data === "object" ? JSON.stringify(data, null, 2) : data;
  return await writeFile(relPath, string, { encoding: "UTF-8" });
};

const mkdir = async relPath => await makeDir(relPath);

const read = async (relPath, transformer) => {
  try {
    let file = await readFile(relPath, { encoding: "UTF-8" });
    if (transformer && file) file = transformer(file);
    return file;
  } catch (error) {
    return null;
  }
};

const delete_ = async relPath => await deleteFile(relPath);

module.exports = { read, write, mkdir, delete_, rootDir };
