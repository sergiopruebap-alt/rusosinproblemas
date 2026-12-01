import type { CaseId, CaseTheory } from "./russian-data";
import { pickCase } from "./i18n-data";
import type { Lang } from "./i18n";

// Etiquetas para el ÍNDICE de Teoría. No sustituyen a los datos de `CASES`:
// separan la etiqueta del caso (`1п` … `6п`), su nombre y cada pregunta como
// una etiqueta independiente, igual que se hizo con los «Урок N» de Gramática.
//
// `abbr` es la abreviatura rusa canónica (И.п., Р.п., …), que se muestra
// dentro de la vista del caso para reforzar el reconocimiento.
const CASE_INDEX_META: Record<CaseId, { number: string; abbr: string }> = {
  nominative: { number: "1п", abbr: "И.п." },
  genitive: { number: "2п", abbr: "Р.п." },
  dative: { number: "3п", abbr: "Д.п." },
  accusative: { number: "4п", abbr: "В.п." },
  instrumental: { number: "5п", abbr: "Т.п." },
  prepositional: { number: "6п", abbr: "П.п." },
};

export function caseIndexMeta(caso: CaseTheory) {
  return CASE_INDEX_META[caso.id];
}

/** Etiqueta fija del índice: `1п`, `2п`, … (del ruso «падеж»). */
export function caseIndexTag(caso: CaseTheory): string {
  return CASE_INDEX_META[caso.id].number;
}

/** Nombre ruso del caso sin «падеж»: «Именительный», «Родительный»… */
export function caseIndexName(caso: CaseTheory): string {
  return caso.nameRu.replace(/\s+падеж$/, "");
}

/** Todas las preguntas del caso, con su traducción, para mostrarlas como chips. */
export function caseIndexQuestions(caso: CaseTheory, lang: Lang) {
  return pickCase(caso, lang).questions;
}

/** Colores estáticos por caso para los chips de preguntas del índice. */
export function caseChipClass(caso: CaseTheory): string {
  const m: Record<CaseId, string> = {
    nominative: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    genitive: "border-rose-500/30 bg-rose-500/10 text-rose-300",
    dative: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    accusative: "border-violet-500/30 bg-violet-500/10 text-violet-300",
    instrumental: "border-sky-500/30 bg-sky-500/10 text-sky-300",
    prepositional: "border-teal-500/30 bg-teal-500/10 text-teal-300",
  };
  return m[caso.id];
}

/** Todas las preguntas con su traducción, para el tooltip general de la entrada. */
export function caseIndexTooltip(caso: CaseTheory, lang: Lang): string {
  return caseIndexQuestions(caso, lang)
    .map((q) => `${q.ru} = ${q.lang}`)
    .join(" · ");
}
