// Utilidad compartida para los bancos de vocabulario de Dictado.
// Formato de cada fila: ruso|español|inglés|categoría. Las líneas `#` son comentarios.

import { w, type DictadoVocabCategory, type DictadoVocabTuple } from "./dictado-corpus-types";

const VALID_CATEGORIES = new Set<string>([
  "sustantivos",
  "verbos",
  "adjetivos",
  "preposiciones",
  "conectores",
  "pronombres",
  "tiempo",
  "gramatica",
  "ortografia",
  "funciones",
]);

export function parseVocabRows(raw: string): DictadoVocabTuple[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"))
    .map((line) => {
      const [word, es, en, category] = line.split("|");
      if (!word || !es || !en || !VALID_CATEGORIES.has(category)) {
        throw new Error(`Fila de vocabulario de Dictado no válida: ${line}`);
      }
      return w(word, es, en, category as DictadoVocabCategory);
    });
}
