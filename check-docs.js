// Every exported function must be described in the README.
import { readFileSync } from "node:fs";

import * as price from "./price.js";

const readme = readFileSync("README.md", "utf8");
const missing = Object.keys(price).filter((name) => !readme.includes(name));
if (missing.length > 0) {
  console.error(`Not described in README.md: ${missing.join(", ")}`);
  process.exit(1);
}
