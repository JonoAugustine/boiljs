import fsold, { promises as fs } from "fs"
import { join } from "path"

/**
 *
 * @param {string} path -  path of file relative to invokation
 * @returns {boolean}
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const existsLocal = (path) => fsold.existsSync(join(process.cwd(), path))

/**
 * Reads a file relative to the invocation directory.
 *
 * @param {string} path - local path to file
 * @returns The file contents or null if the read failed.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const readLocal = async (path) => {
  const fPath = join(process.cwd(), path)
  return existsLocal(fPath) ? await fs.readFile(fPath, "utf8") : null
}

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
    await fs.writeFile(join(process.cwd(), path), content, "utf8")
  } catch (_) {
    return false
  }
  return true
}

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
    return fs.unlink(join(process.cwd(), path))
  } catch (error) {
    return null
  }
}

/**
 * @param {string} path - The relative path of the folder to create
 * @returns {Promise<string>}
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const createFolderLocal = async (path) => {
  return fs.mkdir(path, { recursive: true })
}

/**
 *
 * @param {string} path -  path of file relative to home
 * @returns {boolean}
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const existsHome = (path) => fsold.existsSync(join(__dirname, "..", path))


/**
 * Reads a file relative to the home (install) directory.
 *
 * @param {string} path - home (install) path to file
 * @returns The file contents or null if the read failed.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const readHome = async (path) => {
  const fPath = join(__dirname, "..", path)
  return existsHome(fPath) ? await fs.readFile(fPath, "utf8") : null
}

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
    await fs.writeFile(join(__dirname, "..", path), content, "utf8")
  } catch (_) {
    return null
  }
  return true
}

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
    return fs.unlink(join(__dirname, "..", path))
  } catch (error) {
    return null
  }
}