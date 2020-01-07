/**
 * Returns a new Defaults object with the obj spread in.
 * @param {object} obj
 * @returns {object} A new Defaults object with the obj spread in.
 * 
 * @since 0.1.0
 * @author Jonathan Augustine
 */
const Defaults = obj => ({
  author: "",
  license: "",
  version: "",
  homepage: "",
  main: "",
  boil_meta: {
    useSrc: true
  },
  ...(obj || {})
});

module.exports = Defaults;
