// Comprueba que los párrafos rusos de cada contexto nuevo coinciden
// literalmente con el cuerpo limpio de extract/lectura_web/<id>.txt.

import { readFile } from "node:fs/promises";
import { createEscuchaLoader } from "./escucha-loader.mjs";

const loadModule = createEscuchaLoader();
const { LECTURA_CONTEXTS } = loadModule("src/lib/lectura-contexts/index.ts");

let checked = 0;
let failures = 0;
for (const context of LECTURA_CONTEXTS) {
  const url = `extract/lectura_web/${context.id}.txt`;
  let raw;
  try {
    raw = await readFile(url, "utf8");
  } catch {
    continue;
  }
  const marker = raw.indexOf("\n\n");
  if (marker === -1) continue;
  const body = raw
    .slice(marker + 2)
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const actual = context.paragraphs.map((paragraph) => paragraph.replace(/\s+/g, " ").trim());
  checked += 1;
  if (JSON.stringify(actual) !== JSON.stringify(body)) {
    failures += 1;
    console.error(
      `${context.id}: párrafos ${actual.length} vs fuente ${body.length}; primero actual=${JSON.stringify(actual[0]?.slice(0, 70))}, fuente=${JSON.stringify(body[0]?.slice(0, 70))}`
    );
  }
}
if (failures) {
  console.error(`Sincronización de fuentes: ${failures}/${checked} contextos divergen`);
  process.exit(1);
}
console.log(`Sincronización de fuentes OK: ${checked} contextos coinciden con su fuente`);
