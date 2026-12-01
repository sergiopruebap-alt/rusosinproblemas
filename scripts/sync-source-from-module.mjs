// Redistribuye el cuerpo de una fuente según los párrafos ya usados por un
// contexto generado. Solo lo hace si el contenido, ignorando espacios, es idéntico.

import { readFile, writeFile } from "node:fs/promises";
import { createEscuchaLoader } from "./escucha-loader.mjs";

const [modulePath, idsArg] = process.argv.slice(2);
if (!modulePath) throw new Error("uso: node scripts/sync-source-from-module.mjs <modulo> [id,id]");
const only = idsArg ? new Set(idsArg.split(",")) : null;
const loadModule = createEscuchaLoader();
const loaded = loadModule(modulePath);
const contexts = Object.values(loaded).find(
  (value) => Array.isArray(value) && value.every((item) => item && Array.isArray(item.paragraphs))
);
if (!contexts) throw new Error(`${modulePath}: no exporta contextos`);

const normalize = (value) => value.replace(/\s+/g, "");
for (const context of contexts) {
  if (only && !only.has(context.id)) continue;
  const file = `extract/lectura_web/${context.id}.txt`;
  const raw = await readFile(file, "utf8");
  const marker = raw.indexOf("\n\n");
  if (marker === -1) continue;
  const header = raw.slice(0, marker);
  const body = raw.slice(marker + 2).trim();
  if (normalize(body) !== normalize(context.paragraphs.join("\n\n"))) {
    console.error(`${context.id}: contenido distinto, no se reescribe`);
    continue;
  }
  await writeFile(file, `${header}\n\n${context.paragraphs.join("\n\n")}\n`, "utf8");
  console.log(`${context.id}: ${context.paragraphs.length} párrafos sincronizados`);
}
