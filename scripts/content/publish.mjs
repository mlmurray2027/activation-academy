import { readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "../../objection-eliminator/data/source/families");
const files = readdirSync(join(here, "families")).filter((name) => name.endsWith(".mjs"));

for (const file of files) {
  const mod = await import(pathToFileURL(join(here, "families", file)).href);
  if (!mod.code || !mod.data) throw new Error(`${file} must export code and data`);
  const target = join(outDir, `${mod.code}.json`);
  writeFileSync(target, `${JSON.stringify(mod.data, null, 2)}\n`);
  console.log(`wrote ${mod.code} (${mod.data.objections.length})`);
}
