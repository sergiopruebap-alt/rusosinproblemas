// Recorta las respuestas de evidencia B2 largas a un fragmento literal de
// como máximo 25 palabras, para acercar la media del nivel a ~27.

import { readFile, writeFile } from "node:fs/promises";
import { createEscuchaLoader } from "./escucha-loader.mjs";

const loadModule = createEscuchaLoader();
const { LECTURA_CONTEXTS } = loadModule("src/lib/lectura-contexts/index.ts");
const files = [
  "src/lib/lectura-contexts/b2-extra-1.ts",
  "src/lib/lectura-contexts/b2-extra-2.ts",
];
const legacy = new Set(["b2-bazhov", "b2-neizvestny", "b2-muldashev", "b2-olya-zhuranova"]);
const MAX_WORDS = 25;

for (const file of files) {
  let source = await readFile(file, "utf8");
  let changes = 0;
  for (const context of LECTURA_CONTEXTS.filter(
    (item) => item.level === "B2" && !legacy.has(item.id)
  )) {
    const start = source.indexOf(`id: "${context.id}"`);
    if (start === -1) continue;
    const next = source.indexOf("buildLecturaContext({", start + 1);
    const blockEnd = next === -1 ? source.length : next;
    let block = source.slice(start, blockEnd);
    for (const item of context.items.filter((entry) => entry.phase === "evidencia")) {
      const words = item.evidenceRu.split(/\s+/).filter(Boolean);
      if (words.length <= MAX_WORDS) continue;
      const shortened = words.slice(0, MAX_WORDS).join(" ").trim();
      const escaped = item.evidenceRu.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp(`(")${escaped}\\1(?=,\\s*\\n\\s*\\d+,\\s*\\n\\s*")`, "g");
      const before = block;
      block = block.replace(pattern, `$1${shortened.replace(/\$/g, "$$$$")}$1`);
      if (block !== before) changes += 1;
    }
    source = source.slice(0, start) + block + source.slice(blockEnd);
  }
  if (changes) {
    await writeFile(file, source, "utf8");
    console.log(`${file}: ${changes} respuestas recortadas`);
  }
}
