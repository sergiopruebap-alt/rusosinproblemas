import type { Localized } from "./doroga1-grammar";
import type { Lang } from "./i18n";

// Etiquetas para el ÍNDICE de Gramática. No sustituyen a `urokTitleEs/Ru`
// (la frase verbatim de «Речевые образцы» del PDF): separan el nombre del tema
// de sus puntos concretos (chips), igual que se hizo con los casos de Teoría.
//
// La clave es el `id` estable del módulo (l1…l15, b2-l1…b2-l7, b3-l1…b3-l9).
// Si un módulo nuevo no aparece aquí, se cae al título original del libro.
// Los chips son anclas rusas, válidas tanto en ES como en EN; el tooltip
// muestra la etiqueta completa.
export interface DorogaIndexEntry {
  name: Localized;
  chips: string[];
}

export const DOROGA_INDEX_ENTRIES: Record<string, DorogaIndexEntry> = {
  // ── Дорога в Россию 1 ──────────────────────────────────────────────
  l1: { name: { es: "Это y alfabeto", en: "Это and alphabet" }, chips: ["Это", "он / она"] },
  l2: { name: { es: "Género y «кто?»", en: "Gender and «кто?»" }, chips: ["кто?", "что?"] },
  l3: { name: { es: "Posesivos y familia", en: "Possessives and family" }, chips: ["мой", "его"] },
  l4: { name: { es: "Negación y lugares", en: "Negation and places" }, chips: ["не", "нет", "где"] },
  l5: { name: { es: "Plural y presente", en: "Plural and present" }, chips: ["чей?", "знаю"] },
  l6: { name: { es: "Repaso 1–5", en: "Review 1–5" }, chips: ["1–5", "A1"] },
  l7: {
    name: { es: "Adjetivos y demostrativos", en: "Adjectives and demonstratives" },
    chips: ["этот", "мне нравится"],
  },
  l8: {
    name: { es: "Verbos en -ся y acusativo", en: "-ся verbs and accusative" },
    chips: ["-ся", "читаю / люблю"],
  },
  l9: {
    name: { es: "Pasado y movimiento", en: "Past and movement" },
    chips: ["был", "идти / ездить"],
  },
  l10: { name: { es: "Instrumental", en: "Instrumental" }, chips: ["кем?", "чем?", "с кем?"] },
  l11: {
    name: { es: "Aspecto en pasado y hora", en: "Past aspect and time" },
    chips: ["читал", "прочитал"],
  },
  l12: { name: { es: "Genitivo", en: "Genitive" }, chips: ["у меня есть", "у меня нет"] },
  l13: { name: { es: "Futuro y edad", en: "Future and age" }, chips: ["буду", "прочитаю"] },
  l14: { name: { es: "Когда y rutina", en: "Когда and routines" }, chips: ["когда", "если"] },
  l15: { name: { es: "Repaso 7–14", en: "Review 7–14" }, chips: ["7–14", "seis casos"] },

  // ── Дорога в Россию 2 ──────────────────────────────────────────────
  "b2-l1": {
    name: { es: "Preposicional", en: "Prepositional" },
    chips: ["о", "в", "на", "свой"],
  },
  "b2-l2": {
    name: { es: "Acusativo y estilo indirecto", en: "Accusative and reported speech" },
    chips: ["вижу", "сказал, что"],
  },
  "b2-l3": {
    name: { es: "Genitivo avanzado", en: "Advanced genitive" },
    chips: ["нет", "много", "чтобы"],
  },
  "b2-l4": {
    name: { es: "Dativo y prefijos", en: "Dative and prefixes" },
    chips: ["к кому?", "по чему?"],
  },
  "b2-l5": {
    name: { es: "Instrumental y dichos", en: "Instrumental and reported speech" },
    chips: ["с кем?", "сказал, что"],
  },
  "b2-l6": {
    name: { es: "Adjetivos y concesivas", en: "Adjectives and concessives" },
    chips: ["хотя", "если"],
  },
  "b2-l7": { name: { es: "Test B1", en: "B1 test" }, chips: ["B1", "repaso final"] },

  // ── Дорога в Россию 3 ──────────────────────────────────────────────
  "b3-l1": { name: { es: "Voz pasiva", en: "Passive voice" }, chips: ["-ся", "был написан"] },
  "b3-l2": {
    name: { es: "Participios activos", en: "Active participles" },
    chips: ["живущий", "читавший"],
  },
  "b3-l3": {
    name: { es: "Participios pasivos", en: "Passive participles" },
    chips: ["читаемый", "написанный"],
  },
  "b3-l4": {
    name: { es: "Grados y forma breve", en: "Degrees and short form" },
    chips: ["красивее", "красив"],
  },
  "b3-l5": {
    name: { es: "Movimiento sin prefijo", en: "Movement without prefixes" },
    chips: ["идти", "ходить"],
  },
  "b3-l6": {
    name: { es: "Movimiento con prefijo", en: "Movement with prefixes" },
    chips: ["прийти", "приходить"],
  },
  "b3-l7": {
    name: { es: "Numerales y gerundios", en: "Numerals and gerunds" },
    chips: ["читая", "прочитав"],
  },
  "b3-l8": {
    name: { es: "Tiempo y condición", en: "Time and condition" },
    chips: ["пока", "если бы"],
  },
  "b3-l9": {
    name: { es: "Causa, fin y concesión", en: "Cause, purpose and concession" },
    chips: ["потому что", "чтобы", "хотя"],
  },
};

export function dorogaIndexEntry(module: {
  id: string;
  urokTitleEs: string;
  urokTitleRu: string;
}): DorogaIndexEntry {
  return (
    DOROGA_INDEX_ENTRIES[module.id] ?? {
      name: { es: module.urokTitleEs, en: module.urokTitleRu },
      chips: [],
    }
  );
}

/** Etiqueta completa para el tooltip de la entrada del índice. */
export function dorogaIndexTooltip(
  module: { id: string; urokTitleEs: string; urokTitleRu: string },
  lang: Lang
): string {
  const entry = dorogaIndexEntry(module);
  const name = lang === "es" ? entry.name.es : entry.name.en;
  return entry.chips.length ? `${name} — ${entry.chips.join(" / ")}` : name;
}

// Paleta de los libros: azul (1), naranja (2), verde claro (3).
const BOOK_TONES: Record<number, { chip: string; label: string; active: string; idle: string }> = {
  1: {
    chip: "border-sky-500/30 bg-sky-500/10 text-sky-300",
    label: "text-sky-300 hover:text-sky-200",
    active: "bg-sky-500/20 text-sky-200",
    idle: "text-zinc-400 hover:text-sky-300 hover:bg-sky-500/[0.06]",
  },
  2: {
    chip: "border-orange-500/30 bg-orange-500/10 text-orange-300",
    label: "text-orange-300 hover:text-orange-200",
    active: "bg-orange-500/20 text-orange-200",
    idle: "text-zinc-400 hover:text-orange-300 hover:bg-orange-500/[0.06]",
  },
  3: {
    chip: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    label: "text-emerald-300 hover:text-emerald-200",
    active: "bg-emerald-500/20 text-emerald-200",
    idle: "text-zinc-400 hover:text-emerald-300 hover:bg-emerald-500/[0.06]",
  },
};

/** Color de los chips del índice según el libro. */
export function dorogaChipClass(book: number): string {
  return BOOK_TONES[book]?.chip ?? "border-white/10 bg-white/[0.04] text-zinc-300";
}

/** Color del encabezado «Дорога в Россию N» en el menú lateral. */
export function dorogaBookClass(book: number): string {
  return BOOK_TONES[book]?.label ?? "text-zinc-300 hover:text-zinc-200";
}

/** Color del selector interno de libros en la vista de Gramática.
 *  `py-2 sm:py-1`: en teléfono la pestaña mide 32 px de alto (con `py-1` quedaba en 24). */
export function dorogaBookButtonClass(book: number, active: boolean): string {
  const tone = BOOK_TONES[book];
  const state = active ? tone?.active : tone?.idle;
  return `px-3 py-2 sm:py-1 text-xs transition-colors ${state ?? ""} ${
    active ? "font-semibold" : "font-medium"
  }`;
}
