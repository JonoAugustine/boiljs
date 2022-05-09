/**
 * Deafult name of the generated template file.
 */
export const TEMPLATE_DEFAULT_NAME = ".template.boil.json"

export const API_URI =
  (process.env.NODE_ENV == "development"
    ? "http://127.0.0.1:6901"
    : "https://boil-v2.herokuapp.com") + "/api/v2"
