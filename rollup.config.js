import resolve from "@rollup/plugin-node-resolve";

export default {
  input: "src/index.js",
  output: {
    file: "./bundle.js",
    format: "cjs",
  },
  plugins: [resolve({ dedupe: ["commands"] })],
  external: ["@hapi/joi", "inquirer", "yargs", "fs", "path", "axios"],
};
