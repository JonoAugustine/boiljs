import resolve from "@rollup/plugin-node-resolve"
import json from "@rollup/plugin-json"
import pkg from "./package.json"

export default {
  input: "src/index.js",
  output: {
    file: "./bundle.js",
    format: "cjs",
  },
  plugins: [
    resolve({ dedupe: ["commands"], mainFields: ["main", "module"] }),
    json()
  ],
  external: [
    "path",
    "fs",
    ...Object.keys(pkg.dependencies),
  ]
}
