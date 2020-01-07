const path = require("path");
const fs = require("fs");
const { promisify } = require("util");

const writeFile = promisify(fs.writeFile);
const readFile = promisify(fs.readFile);
const makeDir = promisify(fs.mkdir);
const deleteFile = promisify(fs.unlink);

const rootPath = path.resolve(process.argv[1], "../../");

/**
 * Attempts to read a file from a given relative path to the module root directory.
 *
 * @param {string} relPath Path relative to module (boil) source directory.
 * @returns {string} The string read from file or NULL if the file is not found.
 */
const readRoot = async relPath => {
  try {
    return await readFile(path.join(rootPath, relPath), { encoding: "UTF-8" });
  } catch (_) {
    return null;
  }
};

/**
 * Attempt to save the given data to the provided path relative to the
 * module root directory.
 *
 * @param {string} relPath Path relative to the module root.
 * @param {string|object} data Data to save.
 */
const saveRoot = async (relPath, data) => {
  await writeFile(
    path.resolve(rootPath, relPath),
    typeof data === "string" ? data : JSON.stringify(data, null, 2)
  );
};

module.exports = {
  rootPath,
  readRoot,
  saveRoot
};
