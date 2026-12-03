import { readFileSync, writeFileSync } from "node:fs";

const file = new URL("../dist/index.d.ts", import.meta.url);

const content = readFileSync(file, "utf8").replace(/^import "\.\/styles\/mtnz\.css";\n/m, "");

writeFileSync(file, content);
