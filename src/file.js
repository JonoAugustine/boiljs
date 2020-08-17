import { promises as fs } from "fs";
import { join } from "path";

/**
 * Reads a file relative to the invocation directory.
 *
 * @param {string} path - local path to file
 * @returns {string|null} The file contents or null if the read failed.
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
 * @returns {boolean} `true` if the file was written.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const writeLocal = async (path, content) => {
  try {
    return fs.writeFile(join(process.cwd(), path), content, "utf8");
  } catch (_) {
    return null;
  }
};
