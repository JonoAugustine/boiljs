let _user = null;

export const loadConfig = () => {
  // TODO Load config
};

/**
 * @returns {object} the user defined plate default values.
 *
 * @since 0.2.0
 * @author JonoAugustine
 */
export const defaults = () => {
  return _user ? _user.defaults || {} : {};
};
