import { readFile, writeFile } from "node:fs/promises";
for (const file of process.argv.slice(2)) {
  const text = await readFile(file, "utf8");
  const next = text.replace(/\u00AD/g, "");
  if (next !== text) {
    await writeFile(file, next, "utf8");
    console.log(`${file}: ${[...text].filter((ch) => ch === "\u00AD").length} guiones blandos eliminados`);
  }
}