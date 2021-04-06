export default class Plate {
  /**
   * 
   * @param {string} name 
   * @param {object} pkg 
   * @param {boolean} isPublic 
   * @param {string[]} tags 
   */
  constructor(name, pkg, isPublic, tags, fileStructure = null) {
    this.name = name
    this.public = isPublic
    this.package = pkg
    this.tags = tags
    this.fileStructure = fileStructure
  }
}