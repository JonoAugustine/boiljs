import pkg from "./package.json"
import ts from "@rollup/plugin-typescript"

export default {
  input: "src/index.ts",
  output: {
    file: "./bundle.js",
    format: "cjs",
  },
  plugins: [ts({ outputToFilesystem: false })],
  external: ["path", "fs", ...Object.keys(pkg.dependencies)],
}
