// Verifica contextos de un único fichero TS recién generado.
// Uso: node scripts/check-context-file.mjs src/lib/lectura-contexts/b1-extra-2.ts

import { readFile } from "node:fs/promises";
import { createEscuchaLoader } from "./escucha-loader.mjs";

const modulePath = process.argv[2];
if (!modulePath) throw new Error("falta la ruta del módulo");
const loadModule = createEscuchaLoader();
const loaded = loadModule(modulePath);
const contexts = Object.values(loaded).find(
  (value) => Array.isArray(value) && value.every((item) => item && Array.isArray(item.paragraphs))
);
if (!contexts) throw new Error(`${modulePath}: no exporta un array de contextos`);

let failures = 0;
for (const context of contexts) {
  let raw;
  try {
    raw = await readFile(`extract/lectura_web/${context.id}.txt`, "utf8");
  } catch {
    continue;
  }
  const marker = raw.indexOf("\n\n");
  const body = raw
    .slice(marker + 2)
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const actual = context.paragraphs.map((paragraph) => paragraph.replace(/\s+/g, " ").trim());
  const same = JSON.stringify(actual) === JSON.stringify(body);
  const wordCounts = context.items
    .filter((item) => item.number <= 6)
    .map((item) => item.metrics.words);
  const mean = Math.round(wordCounts.reduce((sum, n) => sum + n, 0) / wordCounts.length);
  console.log(
    `${same ? "OK" : "FAIL"} ${context.id} · párrafos ${actual.length}/${body.length} · media directas ${mean} · ítems ${context.items.length}`
  );
  if (!same) {
    failures += 1;
    const limit = Math.max(actual.length, body.length);
    for (let i = 0; i < limit; i += 1) {
      if (actual[i] !== body[i]) {
        console.error(`  párrafo ${i + 1} TS: ${JSON.stringify(actual[i]?.slice(0, 220))}`);
        console.error(`  párrafo ${i + 1} fuente: ${JSON.stringify(body[i]?.slice(0, 220))}`);
        break;
      }
    }
  }
}
if (failures) process.exit(1);
