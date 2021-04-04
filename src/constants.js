/**
 * Deafult name of the generated template file.
 */
export const TEMPLATE_DEFAULT_NAME = ".template.boil.json"

export const API_URI = (process.env.NODE_ENV == "development" ? "localhost:7000" : "https://boil.herokuapp.com") + "/api/v2"