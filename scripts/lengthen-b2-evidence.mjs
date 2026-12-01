// Amplía las respuestas de evidencia de los contextos B2 nuevos al fragmento
// completo de la frase que las contiene, conservando el texto literal.

import { readFile, writeFile } from "node:fs/promises";
import { createEscuchaLoader } from "./escucha-loader.mjs";

const loadModule = createEscuchaLoader();
const { LECTURA_CONTEXTS } = loadModule("src/lib/lectura-contexts/index.ts");
const files = [
  "src/lib/lectura-contexts/b2-extra-1.ts",
  "src/lib/lectura-contexts/b2-extra-2.ts",
];
const legacy = new Set([
  "b2-bazhov",
  "b2-neizvestny",
  "b2-muldashev",
  "b2-olya-zhuranova",
]);

function extendToSentence(paragraph, fragment) {
  const start = paragraph.indexOf(fragment);
  if (start === -1) return fragment;
  const end = start + fragment.length;
  const before = paragraph.slice(0, start);
  const after = paragraph.slice(end);
  let from = start;
  const boundaries = [...before.matchAll(/[.!?…]+["»)]?(?:\s|$)/g)];
  if (boundaries.length) from = boundaries[boundaries.length - 1].index + boundaries[boundaries.length - 1][0].length;
  let to = end;
  const next = after.match(/[.!?…]+["»)]?(?=\s|$)/);
  if (next) to = end + next.index + next[0].length;
  return paragraph.slice(from, to).trim();
}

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
      const paragraph = context.paragraphs[item.evidenceIndex - 1];
      const extended = extendToSentence(paragraph, item.evidenceRu);
      if (extended === item.evidenceRu) continue;
      const escaped = item.evidenceRu.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp(`(")${escaped}\\1(?=,\\s*\\n\\s*\\d+,\\s*\\n\\s*")`, "g");
      const before = block;
      block = block.replace(pattern, `$1${extended.replace(/\$/g, "$$$$")}$1`);
      if (block !== before) changes += 1;
    }
    source = source.slice(0, start) + block + source.slice(blockEnd);
  }
  if (changes) {
    await writeFile(file, source, "utf8");
    console.log(`${file}: ${changes} respuestas ampliadas`);
  }
}
