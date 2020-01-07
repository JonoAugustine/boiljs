const path = require("path");
const fs = require("fs");
const { promisify } = require("util");

const writeFile = promisify(fs.writeFile);
const readFile = promisify(fs.readFile);
const makeDir = promisify(fs.mkdir);
const deleteFile = promisify(fs.unlink);

const rootPath = path.resolve(process.argv[1], "../../");

//
// Base functions
//

/**
 * Attempts to read the given file from the invoking directory.
 *
 * @param {string} relPath The path to file relative to the invoking directory.
 * @returns {Promise<string>} The string read from file or null if not found.
 *
 * @since 0.1.0
 * @author Jonathan Augustine
 */
const read = async relPath => {
  try {
    return await readFile(relPath, { encoding: "UTF-8" });
  } catch (_) {
    return null;
  }
};

/**
 * Attempt to save the given data to the provided path relative to the
 * invoking directory. If the data passed is an object, it will be stringified.
 *
 * @param {string} relPath Path relative to invoking directory.
 * @param {string|object} data Data to save.
 *
 * @since 0.1.0
 * @author Jonathan Augustine
 */
const save = async (relPath, data) => {
  await writeFile(
    relPath,
    typeof data === "string" ? data : JSON.stringify(data, null, 2)
  );
};

//
// ROOT functions
//

/**
 * Attempts to read a file from a given relative path to the module root directory.
 *
 * @param {string} relPath Path relative to module (boil) source directory.
 * @returns {Promise<string>} The string read from file or NULL if the file is not found.
 *
 * @since 0.1.0
 * @author Jonathan Augustine
 */
const readRoot = async relPath => read(path.join(rootPath, relPath));

/**
 * Attempt to save the given data to the provided path relative to the
 * module root directory. If the data passed is an object, it will be
 * stringified.
 *
 * @param {string} relPath Path relative to the module root.
 * @param {(string|object)} data Data to save.
 *
 * @since 0.1.0
 * @author Jonathan Augustine
 */
const saveRoot = async (relPath, data) => save(path.resolve(rootPath, relPath), data);

module.exports = {
  rootPath,
  readRoot,
  saveRoot,
  save,
  read
};
