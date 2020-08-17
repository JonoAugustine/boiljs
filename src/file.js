import { promises as fs } from "fs";
import { join } from "path";

/**
 * Reads a file relative to the invocation directory.
 *
 * @param {string} path - local path to file
 * @returns {Promise<string|null>} The file contents or null if the read failed.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const readLocal = (path) => {
  try {
    return fs.readFile(join(process.cwd(), path));
  } catch (_) {
    return null;
  }
};

/**
 * Writes the given content to a file at the
 * given path relative to the invocation directory.
 *
 * @param {string} path - path to local write destination
 * @param {string} content - The content to write to file
 * @returns {Promise<boolean>} `true` if the file was written.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const writeLocal = async (path, content) => {
  try {
    await fs.writeFile(join(process.cwd(), path), content, "utf8");
  } catch (_) {
    return false;
  }
  return true;
};

/**
 * Deletes a file relative to the invocation directory.
 *
 * @param {string} path - invocation path to file
 * @returns {Promise<boolean>} `true` if the file was deleted
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const deleteFileLocal = async (path) => {
  try {
    return fs.unlink(join(process.cwd(), path));
  } catch (error) {
    return null;
  }
};

/**
 * @param {string} path - The relative path of the folder to create
 * @returns {Promise<string>}
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const createFolderLocal = async (path) => {
  return fs.mkdir(path, { recursive: true });
};

/**
 * Reads a file relative to the home (install) directory.
 *
 * @param {string} path - home (install) path to file
 * @returns {Promise<string|null>} The file contents or null if the read failed.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const readHome = (path) => {
  try {
    return fs.readFile(join(__dirname, path));
  } catch (_) {
    return null;
  }
};

/**
 * Writes the given content to a file at the
 * given path relative to the home (install) directory.
 *
 * @param {string} path - path to home (install) write destination
 * @param {string} content - The content to write to file
 * @returns {Promise<boolean>} `true` if the file was written.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const writeHome = async (path, content) => {
  try {
    await fs.writeFile(join(__dirname, path), content, "utf8");
  } catch (_) {
    return null;
  }
  return true;
};

/**
 * Deletes a file relative to the home (install) directory.
 *
 * @param {string} path - home (install) path to file
 * @returns {Promise<boolean>} `true` if the file was deleted
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const deleteFileHome = async (path) => {
  try {
    return fs.unlink(join(__dirname, path));
  } catch (error) {
    return null;
  }
};

/**
 *
 * @param {string} path -  path of file relative to home
 * @returns {Promise<boolean>}
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const existsHome = async (path) => {
  return fs
    .access(path, require("fs").constants.F_OK)
    .then(() => true)
    .catch(() => false);
};
