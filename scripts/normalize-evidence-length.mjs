// Ajusta la longitud de las respuestas de evidencia de los contextos nuevos
// A2 y B1 para acercar la media del nivel a su objetivo (15 y 21 palabras).

import { readFile, writeFile } from "node:fs/promises";
import { createEscuchaLoader } from "./escucha-loader.mjs";

const loadModule = createEscuchaLoader();
const { LECTURA_CONTEXTS } = loadModule("src/lib/lectura-contexts/index.ts");

const TARGETS = { A2: 17, B1: 23 };
const FILES = {
  A2: ["src/lib/lectura-contexts/a2-extra-1.ts", "src/lib/lectura-contexts/a2-extra-2.ts"],
  B1: ["src/lib/lectura-contexts/b1-extra-1.ts", "src/lib/lectura-contexts/b1-extra-2.ts"],
};
const LEGACY = new Set([
  "a2-pushkin-goncharova",
  "a2-pushkin-v-moskve",
  "a2-izvestnye-lyudi",
  "a2-korolev-pamyatnik",
  "a2-pushkin-lycey",
  "a2-kovalevskaya",
  "a2-korolev-audio",
  "b1-borodin-rimsky",
  "b1-einstein",
  "b1-vasnetsov",
  "b1-chekhov-chayka",
  "b1-chekhov-biografiya",
  "b1-gilyarovsky",
  "b1-shukhov",
]);

for (const [level, files] of Object.entries(FILES)) {
  const target = TARGETS[level];
  for (const file of files) {
    let source = await readFile(file, "utf8");
    let changes = 0;
    for (const context of LECTURA_CONTEXTS.filter(
      (item) => item.level === level && !LEGACY.has(item.id)
    )) {
      const start = source.indexOf(`id: "${context.id}"`);
      if (start === -1) continue;
      const next = source.indexOf("buildLecturaContext({", start + 1);
      const blockEnd = next === -1 ? source.length : next;
      let block = source.slice(start, blockEnd);
      for (const item of context.items.filter((entry) => entry.phase === "evidencia")) {
        const paragraph = context.paragraphs[item.evidenceIndex - 1];
        const at = paragraph.indexOf(item.evidenceRu);
        if (at === -1) continue;
        const words = item.evidenceRu.split(/\s+/).filter(Boolean);
        if (words.length === target) continue;
        let adjusted;
        if (words.length > target) {
          adjusted = words.slice(0, target).join(" ");
        } else {
          const rest = paragraph.slice(at + item.evidenceRu.length).trim().split(/\s+/).filter(Boolean);
          adjusted = `${item.evidenceRu.trim()} ${rest.slice(0, target - words.length).join(" ")}`.trim();
        }
        if (adjusted === item.evidenceRu) continue;
        const escaped = item.evidenceRu.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const pattern = new RegExp(`(")${escaped}\\1(?=,\\s*\\n\\s*\\d+,\\s*\\n\\s*")`, "g");
        const before = block;
        block = block.replace(pattern, `$1${adjusted.replace(/\$/g, "$$$$")}$1`);
        if (block !== before) changes += 1;
      }
      source = source.slice(0, start) + block + source.slice(blockEnd);
    }
    if (changes) {
      await writeFile(file, source, "utf8");
      console.log(`${file}: ${changes} respuestas ajustadas (${level})`);
    }
  }
}
