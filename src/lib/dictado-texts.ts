// Corpus público de Dictado. Contenido en ruso, sin traducción en las frases.
//
// Política actual (docs/designs/dictado-sources.md): corpus didáctico original.
// El nivel se asigna por vocabulario, gramática y dificultad, no por libro.
// Las traducciones ES/EN viven solo en el panel de vocabulario.

import {
  DICTADO_BOOKS,
  DICTADO_FOCUS_KEYS,
  DICTADO_LEVELS,
  DICTADO_ORIGIN_LABEL,
  DICTADO_PHRASE_TARGETS,
  DICTADO_PROVENANCE_LABEL,
  DICTADO_VOCAB_CATEGORIES,
  type DictadoFocusKey,
  type DictadoLevel,
  type DictadoPhrase,
  type DictadoText,
  type DictadoVocabCategory,
  type DictadoVocabItem,
} from "./dictado-corpus-types";
import { DICTADO_A1 } from "./dictado-corpus-a1";
import { DICTADO_A2 } from "./dictado-corpus-a2";
import { DICTADO_B1 } from "./dictado-corpus-b1";
import { DICTADO_B2 } from "./dictado-corpus-b2";
import {
  attachVocabularyBanks,
  DICTADO_LEVEL_VOCAB_TARGETS,
} from "./dictado-vocab-bank";

export {
  DICTADO_BOOKS,
  DICTADO_FOCUS_KEYS,
  DICTADO_LEVELS,
  DICTADO_LEVEL_VOCAB_TARGETS,
  DICTADO_ORIGIN_LABEL,
  DICTADO_PHRASE_TARGETS,
  DICTADO_PROVENANCE_LABEL,
  DICTADO_VOCAB_CATEGORIES,
  type DictadoFocusKey,
  type DictadoLevel,
  type DictadoPhrase,
  type DictadoText,
  type DictadoVocabCategory,
  type DictadoVocabItem,
};

const SOURCE_CORPORA: Record<DictadoLevel, readonly DictadoText[]> = {
  A1: DICTADO_A1,
  A2: DICTADO_A2,
  B1: DICTADO_B1,
  B2: DICTADO_B2,
};

export interface DictadoMetrics {
  sentenceCount: number;
  wordCount: number;
  /** Estimación orientativa; depende del proveedor TTS. */
  durationSec: number;
}

export function getDictadoMetrics(text: DictadoText): DictadoMetrics {
  const wordCount = text.phrases.reduce(
    (sum, phrase) => sum + phrase.text.trim().split(/\s+/).filter(Boolean).length,
    0
  );
  return {
    sentenceCount: text.phrases.length,
    wordCount,
    durationSec: Math.max(20, Math.ceil(wordCount / 1.8) + text.phrases.length * 2),
  };
}

export function getDictadoText(id: string | null): DictadoText | null {
  return DICTADO_TEXTS.find((text) => text.id === id) ?? null;
}

/** Etiqueta de origen legible, sin ruta interna. */
export function getDictadoBook(text: DictadoText): string {
  return DICTADO_BOOKS.find((book) => text.sourceLabel.startsWith(book)) ?? DICTADO_ORIGIN_LABEL;
}

/** Etiqueta completa para tooltip; nunca se muestra como badge. */
export function getDictadoProvenanceLabel(text: DictadoText): string {
  return `${getDictadoBook(text)} · ${DICTADO_PROVENANCE_LABEL}`;
}

/** Número estable del ID; solo para desempates del orden declarado. */
export function getDictadoLesson(text: DictadoText): number {
  const match = text.id.match(/-(\d{2})$/);
  return match ? Number(match[1]) : 999;
}

/**
 * Orden progresivo explícito, fijado por el autor del corpus.
 * No altera los IDs estables: solo controla la secuencia del catálogo.
 */
export const DICTADO_PROGRESS_ORDER: Record<DictadoLevel, readonly string[]> = {
  A1: [
    "a1-07", "a1-08", "a1-30", "a1-31", "a1-09", "a1-10", "a1-32", "a1-11", "a1-12",
    "a1-02", "a1-13", "a1-14", "a1-04", "a1-15", "a1-16", "a1-33", "a1-17", "a1-18",
    "a1-06", "a1-19", "a1-20", "a1-03", "a1-01", "a1-21", "a1-22", "a1-23", "a1-24",
    "a1-25", "a1-34", "a1-26", "a1-27", "a1-05", "a1-28", "a1-29",
  ],
  A2: [
    "a2-01", "a2-02", "a2-05", "a2-06", "a2-04", "a2-03",
    "a2-07", "a2-08", "a2-09", "a2-10", "a2-11", "a2-12", "a2-13", "a2-14", "a2-15",
    "a2-16", "a2-17", "a2-18", "a2-19", "a2-20", "a2-21", "a2-22", "a2-23", "a2-24",
    "a2-25", "a2-26", "a2-27", "a2-28", "a2-29", "a2-30",
  ],
  B1: [
    "b1-01", "b1-02", "b1-03", "b1-04", "b1-05", "b1-06",
    "b1-07", "b1-08", "b1-09", "b1-10", "b1-11", "b1-12", "b1-13", "b1-14", "b1-15",
    "b1-16", "b1-17", "b1-18", "b1-19", "b1-20", "b1-21", "b1-22", "b1-23", "b1-24",
    "b1-25", "b1-26", "b1-27", "b1-28", "b1-29", "b1-30",
  ],
  B2: [
    "b2-01", "b2-02", "b2-03", "b2-04", "b2-05", "b2-06",
    "b2-07", "b2-08", "b2-09", "b2-10", "b2-11", "b2-12", "b2-13", "b2-14", "b2-15",
    "b2-16", "b2-17", "b2-18", "b2-19", "b2-20", "b2-21", "b2-22", "b2-23", "b2-24",
    "b2-25", "b2-26", "b2-27", "b2-28", "b2-29", "b2-30",
  ],
};

/** Orden de estudio: secuencia declarada → nivel → ID. No altera los IDs estables. */
export function compareDictadoProgress(a: DictadoText, b: DictadoText): number {
  if (a.level === b.level) {
    const order = DICTADO_PROGRESS_ORDER[a.level];
    const byOrder = order.indexOf(a.id) - order.indexOf(b.id);
    if (byOrder !== 0 && order.includes(a.id) && order.includes(b.id)) return byOrder;
  }
  const byLevel = DICTADO_LEVELS.indexOf(a.level) - DICTADO_LEVELS.indexOf(b.level);
  if (byLevel !== 0) return byLevel;
  return a.id.localeCompare(b.id);
}

const ORDERED_CORPORA = Object.fromEntries(
  DICTADO_LEVELS.map((level) => [
    level,
    [...SOURCE_CORPORA[level]].sort(compareDictadoProgress),
  ])
) as Record<DictadoLevel, DictadoText[]>;

const CORPORA_WITH_VOCABULARY = attachVocabularyBanks(ORDERED_CORPORA);

/** Catálogo completo: los 124 textos, en orden de estudio y con su vocabulario. */
export const DICTADO_TEXTS: DictadoText[] = DICTADO_LEVELS.flatMap(
  (level) => CORPORA_WITH_VOCABULARY[level]
);

/** Textos de un nivel en orden progresivo, listos para la UI. */
export function getDictadoTextsForLevel(level: DictadoLevel): DictadoText[] {
  return DICTADO_TEXTS.filter((text) => text.level === level).sort(compareDictadoProgress);
}

function vocabularyKey(word: string): string {
  return word.trim().toLocaleLowerCase("ru").replaceAll("ё", "е");
}

/**
 * Vocabulario objetivo acumulado de un nivel, sin repetir palabras.
 * El orden sigue el progreso declarado para que la lista crezca con el curso.
 */
export function getLevelVocabulary(level: DictadoLevel): DictadoVocabItem[] {
  const seen = new Set<string>();
  const result: DictadoVocabItem[] = [];
  for (const text of getDictadoTextsForLevel(level)) {
    for (const item of text.targetWords) {
      const key = vocabularyKey(item.word);
      if (seen.has(key)) continue;
      seen.add(key);
      result.push(item);
    }
  }
  return result;
}

/** Vocabulario de un grupo de textos, útil para derivar lo ya consolidado. */
export function getVocabularyForTexts(texts: DictadoText[]): DictadoVocabItem[] {
  const seen = new Set<string>();
  const result: DictadoVocabItem[] = [];
  for (const text of texts) {
    for (const item of text.targetWords) {
      const key = vocabularyKey(item.word);
      if (seen.has(key)) continue;
      seen.add(key);
      result.push(item);
    }
  }
  return result;
}

/** Vocabulario objetivo de un nivel agrupado por categoría pedagógica. */
export function getVocabularyByCategory(
  level: DictadoLevel
): Record<DictadoVocabCategory, DictadoVocabItem[]> {
  const grouped = Object.fromEntries(
    DICTADO_VOCAB_CATEGORIES.map((category) => [category, [] as DictadoVocabItem[]])
  ) as Record<DictadoVocabCategory, DictadoVocabItem[]>;
  for (const item of getLevelVocabulary(level)) grouped[item.category].push(item);
  return grouped;
}

/** Puntos de foco presentes en un nivel, en orden de estudio. */
export function getLevelFocusKeys(level: DictadoLevel): DictadoFocusKey[] {
  const seen = new Set<DictadoFocusKey>();
  const result: DictadoFocusKey[] = [];
  for (const text of getDictadoTextsForLevel(level)) {
    if (seen.has(text.focus)) continue;
    seen.add(text.focus);
    result.push(text.focus);
  }
  return result;
}

const FORBIDDEN_MARKERS = [
  "(Звучит",
  "Звучит сообщение",
  "(пауза)",
  "...",
  "…",
  "^",
  "___",
  "[",
  "]",
  "Ответ:",
  "Ключ:",
  "Задание",
  "УРОК",
  "а)",
  "б)",
  "в)",
  "г)",
];

export function validateDictadoTexts(texts: DictadoText[]): string[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const counts: Record<DictadoLevel, number> = { A1: 0, A2: 0, B1: 0, B2: 0 };

  for (const text of texts) {
    if (!/^(a1|a2|b1|b2)-\d{2}$/.test(text.id)) {
      errors.push(`ID вне формата: ${text.id}`);
    }
    if (seenIds.has(text.id)) errors.push(`ID повторён: ${text.id}`);
    seenIds.add(text.id);
    if (!DICTADO_LEVELS.includes(text.level)) {
      errors.push(`Недопустимый уровень: ${text.id} → ${text.level}`);
    } else {
      counts[text.level] += 1;
    }
    if (text.title.trim().length < 3) errors.push(`Пустой заголовок: ${text.id}`);
    if (text.sourceLabel !== text.source.label || text.sourcePath !== text.source.filePath) {
      errors.push(`Расхождение источника: ${text.id}`);
    }
    if (text.source.kind !== "original-didactic" || text.source.official !== false) {
      errors.push(`Origen no didáctico: ${text.id}`);
    }
    if (!text.sourceLabel.startsWith(DICTADO_ORIGIN_LABEL)) {
      errors.push(`Etiqueta de origen incorrecta: ${text.id} → ${text.sourceLabel}`);
    }
    if (!text.provenanceNote.trim()) {
      errors.push(`Sin nota de procedencia: ${text.id}`);
    }
    if (text.contentVersion !== 5) errors.push(`contentVersion debe ser 5: ${text.id}`);
    if (!DICTADO_FOCUS_KEYS.includes(text.focus)) {
      errors.push(`Foco desconocido: ${text.id} → ${text.focus}`);
    }
    if (text.targetWords.length < 4) {
      errors.push(`Pocas palabras objetivo: ${text.id} (${text.targetWords.length})`);
    }
    const targetKeys = new Set<string>();
    for (const item of text.targetWords) {
      if (!item.word.trim() || !item.es.trim() || !item.en.trim()) {
        errors.push(`Traducción incompleta: ${text.id} → ${item.word}`);
      }
      if (!/[А-Яа-яЁё]/.test(item.word) || /[?]/.test(item.word)) {
        errors.push(`Palabra objetivo no válida: ${text.id} → ${item.word}`);
      }
      if (item.es.trim() === "-" || item.en.trim() === "-") {
        errors.push(`Traducción vacía: ${text.id} → ${item.word}`);
      }
      if (!DICTADO_VOCAB_CATEGORIES.includes(item.category)) {
        errors.push(`Categoría desconocida: ${text.id} → ${item.category}`);
      }
      const key = vocabularyKey(item.word);
      if (targetKeys.has(key)) errors.push(`Pal objetivo repetido en ${text.id}: ${item.word}`);
      targetKeys.add(key);
    }
    const phraseTarget = DICTADO_PHRASE_TARGETS[text.level];
    if (text.phrases.length !== phraseTarget) {
      errors.push(
        `Extensión incorrecta: ${text.id} (${text.phrases.length}), esperadas ${phraseTarget} para ${text.level}`
      );
    }
    const phraseIds = new Set<string>();
    text.phrases.forEach((phrase, index) => {
      const expectedId = `${text.id}-p${index + 1}`;
      if (phrase.phraseId !== expectedId) {
        errors.push(`Нестабильный phraseId: ${phrase.phraseId}, ожидался ${expectedId}`);
      }
      if (phraseIds.has(phrase.phraseId)) errors.push(`Повтор phraseId: ${phrase.phraseId}`);
      phraseIds.add(phrase.phraseId);
      const value = phrase.text.trim();
      if (!value || value.length > 180) {
        errors.push(`Фраза пуста или слишком длинная: ${phrase.phraseId}`);
      }
      if (/\u00AD/.test(value)) errors.push(`Мягкий дефис: ${phrase.phraseId}`);
      if (!/[.!?]$/.test(value)) errors.push(`Фраза без знака в конце: ${phrase.phraseId}`);
      const letters = value.match(/\p{L}/gu) ?? [];
      if (letters.some((char) => !/\p{Script=Cyrillic}/u.test(char))) {
        errors.push(`Фраза fuera de ruso: ${phrase.phraseId}`);
      }
      const questionAt = value.indexOf("?");
      if (questionAt >= 0 && questionAt !== value.length - 1) {
        errors.push(`Вопрос внутри фразы, разделите для интонации TTS: ${phrase.phraseId}`);
      }
      for (const marker of FORBIDDEN_MARKERS) {
        if (value.includes(marker)) errors.push(`Запрещённый маркер «${marker}»: ${phrase.phraseId}`);
      }
    });
  }

  for (const level of DICTADO_LEVELS) {
    const [min, max] = level === "A1" ? [30, 40] : [25, 40];
    if (counts[level] < min || counts[level] > max) {
      errors.push(`Уровень ${level}: ${counts[level]} текстов, ожидалось ${min}-${max}`);
    }
    const order = DICTADO_PROGRESS_ORDER[level];
    const levelIds = texts.filter((text) => text.level === level).map((text) => text.id);
    if (order.length !== levelIds.length || order.some((id) => !levelIds.includes(id))) {
      errors.push(`Порядок ${level}: declared ${order.length}, in corpus ${levelIds.length}`);
    }
  }
  return errors;
}
