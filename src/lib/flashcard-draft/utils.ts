import type { DraftGender, DraftSource } from "./types";

const FEMININE_SOFT = new Set([
  "ночь", "дочь", "помощь", "молодёжь", "молодежь", "степь", "соль", "роль", "боль",
  "вещь", "речь", "модель", "тетрадь", "дверь", "кровать", "площадь", "жизнь",
  "любовь", "очередь", "кровь", "печень",
]);
const NEUTER_YA = new Set([
  "имя", "время", "знамя", "пламя", "племя", "семя", "вымя", "стремя",
]);
const MASCULINE_A = new Set([
  "папа", "дядя", "дедушка", "юноша", "мужчина", "саша", "коля", "аня",
]);

/** Clave para unificar solo variantes de mayúsculas; ё y е se conservan distintas. */
export function draftNormalKey(value: string): string {
  return value.toLowerCase();
}

/** Clave para búsquedas: ё y е se tratan como equivalentes. */
export function draftSearchKey(value: string): string {
  return value.toLowerCase().replace(/ё/g, "е");
}

export function inferDraftGender(ru: string, lemma: string): DraftGender | undefined {
  const word = draftSearchKey(lemma || ru);
  if (!word) return undefined;
  if (NEUTER_YA.has(word)) return "n";
  if (/[ое]$/.test(word)) return "n";
  if (/[ая]$/.test(word)) return MASCULINE_A.has(word) ? "m" : "f";
  if (/[ьи]$/.test(word)) {
    if (word.length > 3 && /[ыи]$/.test(word) && !/ия$/.test(word)) return "pl";
    return FEMININE_SOFT.has(word) ? "f" : "m";
  }
  return "m";
}

export function draftChapterCode(book: string, chapter: number): string {
  const match = book.match(/(\d+)\s*$/);
  const bookNumber = match ? match[1] : "1";
  const prefix = book.includes("Спутник") ? "С" : "Д";
  return `${prefix}${bookNumber}.${String(chapter).padStart(2, "0")}`;
}

export function draftSlug(value: string): string {
  return value
    .replace(/[^a-zA-Zа-яА-ЯёЁ0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function vocabId(level: string, chapter: number, ru: string): string {
  const prefix = `${level.toLowerCase()}-d1c${String(chapter).padStart(3, "0")}`;
  return `v-${prefix}-${draftSlug(ru)}`;
}

export function verbId(rank: number, ru: string): string {
  return `verb-${String(rank).padStart(4, "0")}-${draftSlug(ru)}`;
}

/** Códigos cortos: el origen se lee de un vistazo sin frases largas. */
export const SOURCE_LABEL: Record<DraftSource, string> = {
  "doroga1-cap001": "Д1.01",
  "doroga1-cap002": "Д1.02",
  "doroga1-cap003": "Д1.03",
  "doroga2-cap001": "Д2.01",
  "doroga2-cap002": "Д2.02",
  "doroga2-cap003": "Д2.03",
  "doroga2-cap004": "Д2.04",
  "doroga2-cap005": "Д2.05",
  "doroga2-cap006": "Д2.06",
  "sputnik-cap001": "Сп.01",
  "sputnik-cap002": "Сп.02",
  "glagoly-1000": "Гл.",
  "trki-a1": "ТРКИ A1",
  "trki-a2": "ТРКИ A2",
  "trki-b1": "ТРКИ B1",
  "trki-b2": "ТРКИ B2",
  dictado: "Dic.",
  escucha: "Esc.",
  lectura: "Lect.",
  elaborado: "redactado",
};
