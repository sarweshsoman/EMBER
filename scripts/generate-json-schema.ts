import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { JSON_SCHEMA_REGISTRY } from "../src/json-schema/registry.js";

const outDir = join(process.cwd(), "generated", "json-schema");

mkdirSync(outDir, { recursive: true });

for (const { name, schema } of JSON_SCHEMA_REGISTRY) {
  const filePath = join(outDir, `${name}.json`);
  writeFileSync(filePath, `${JSON.stringify(schema, null, 2)}\n`, "utf8");
  console.log(`Wrote ${filePath}`);
}

console.log(`Generated ${JSON_SCHEMA_REGISTRY.length} JSON Schema files.`);
