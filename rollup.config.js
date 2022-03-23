import pkg from "./package.json"
import ts from "@rollup/plugin-typescript"
import watch from "rollup-plugin-watch"

export default {
  input: "src/index.ts",
  output: {
    file: "./bundle.js",
    format: "cjs",
  },
  plugins: [ts({ outputToFilesystem: false }), watch({ dir: "src" })],
  external: ["path", "fs", ...Object.keys(pkg.dependencies)],
}
