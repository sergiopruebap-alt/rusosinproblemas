// Genera un mapa auxiliar con las traducciones ya existentes en la app.
// Uso: node scripts/build-flashcard-draft-vocab-map.mjs

import { readFile, writeFile } from "node:fs/promises";
import { createEscuchaLoader } from "./escucha-loader.mjs";

const loadModule = createEscuchaLoader();
const { VOCAB, ASPECT_PAIRS } = loadModule("src/lib/russian-data.ts");
const inventory = JSON.parse(
  await readFile("extract/flashcard_draft/inventory-cap001-003.json", "utf8")
);
const wanted = new Set(inventory.included.map((entry) => entry.ru.toLowerCase().replace("ё", "е")));
const map = {};

for (const word of VOCAB) {
  const forms = Object.values(word.cases).concat([word.nominative]);
  for (const form of forms) {
    const key = form.toLowerCase().replace("ё", "е");
    if (wanted.has(key) && !map[key]) {
      map[key] = {
        ru: form,
        translation: word.translation,
        gender: word.gender,
        category: word.category,
        lemma: word.nominative,
      };
    }
  }
}
for (const verb of ASPECT_PAIRS) {
  for (const form of [verb.nsv, verb.sv]) {
    const key = form.toLowerCase().replace("ё", "е");
    if (wanted.has(key) && !map[key]) {
      map[key] = { ru: form, translation: verb.translation, lemma: verb.nsv, category: "Verbo" };
    }
  }
}
await writeFile(
  "extract/flashcard_draft/existing-vocab-map.json",
  JSON.stringify(map, null, 2) + "\n",
  "utf8"
);
console.log(`Mapa auxiliar: ${Object.keys(map).length} formas con traducción existente`);
