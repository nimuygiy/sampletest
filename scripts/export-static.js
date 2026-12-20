import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildCatalog } from "./catalog.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalog = buildCatalog();

if (catalog.length !== 365) {
  throw new Error(`Expected 365 days, got ${catalog.length}`);
}

for (const folder of ["public", "docs"]) {
  const outDir = join(root, folder, "data");
  mkdirSync(join(root, folder), { recursive: true });
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "days.json"), JSON.stringify(catalog));
  writeFileSync(join(root, folder, ".nojekyll"), "");
}

for (const file of ["index.html", "app.js", "styles.css", "studio-v1c3.jpg"]) {
  copyFileSync(join(root, "public", file), join(root, "docs", file));
}
console.log(`Exported ${catalog.length} days to public/data and docs/data`);
