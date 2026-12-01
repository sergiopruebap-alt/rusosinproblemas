// Banco de vocabulario didáctico de Dictado.
//
// No es una store: es contenido estático del corpus. Cada nivel aporta palabras
// nuevas que se reparten entre sus unidades al construir el catálogo. Las
// palabras ya usadas por otro nivel se descartan, para que "nuevo" signifique
// nuevo en todo el curso y no solo dentro de una ficha.

import {
  DICTADO_LEVELS,
  type DictadoLevel,
  type DictadoText,
  type DictadoVocabItem,
  type DictadoVocabTuple,
} from "./dictado-corpus-types";
import { DICTADO_VOCAB_A1 } from "./dictado-vocab-a1";
import { DICTADO_VOCAB_A2 } from "./dictado-vocab-a2";
import { DICTADO_VOCAB_B1 } from "./dictado-vocab-b1";
import { DICTADO_VOCAB_B2 } from "./dictado-vocab-b2";

/** Objetivo mínimo de palabras nuevas del banco en cada nivel. */
export const DICTADO_LEVEL_VOCAB_TARGETS: Record<DictadoLevel, number> = {
  A1: 520,
  A2: 550,
  B1: 580,
  B2: 600,
};

export const DICTADO_EXTRA_VOCAB: Record<DictadoLevel, readonly DictadoVocabTuple[]> = {
  A1: DICTADO_VOCAB_A1,
  A2: DICTADO_VOCAB_A2,
  B1: DICTADO_VOCAB_B1,
  B2: DICTADO_VOCAB_B2,
};

function vocabularyKey(word: string): string {
  return word.trim().toLocaleLowerCase("ru").replaceAll("ё", "е");
}

function toItem(tuple: DictadoVocabTuple): DictadoVocabItem {
  const [word, es, en, category] = tuple;
  return { word, es, en, category };
}

/**
 * Reparte el banco entre las unidades de cada nivel, en orden de estudio.
 * Las palabras base del corpus se reservan primero: ninguna incorporación
 * puede arrebatárselas a un nivel posterior.
 */
export function attachVocabularyBanks(
  corpora: Record<DictadoLevel, readonly DictadoText[]>
): Record<DictadoLevel, DictadoText[]> {
  const globalSeen = new Set<string>();
  for (const level of DICTADO_LEVELS) {
    for (const text of corpora[level]) {
      for (const item of text.targetWords) {
        const key = vocabularyKey(item.word);
        if (key) globalSeen.add(key);
      }
    }
  }

  const result = {} as Record<DictadoLevel, DictadoText[]>;
  for (const level of DICTADO_LEVELS) {
    const texts = corpora[level].map((text) => ({
      ...text,
      targetWords: [...text.targetWords],
    }));
    const localSeen = new Set<string>();
    let count = 0;
    for (const text of texts) {
      for (const item of text.targetWords) {
        const key = vocabularyKey(item.word);
        if (key) localSeen.add(key);
      }
      count += text.targetWords.length;
    }

    const needed = Math.max(0, DICTADO_LEVEL_VOCAB_TARGETS[level] - count);
    const additions: DictadoVocabItem[] = [];
    for (const tuple of DICTADO_EXTRA_VOCAB[level]) {
      if (additions.length >= needed) break;
      const item = toItem(tuple);
      const key = vocabularyKey(item.word);
      if (!key || localSeen.has(key) || globalSeen.has(key)) continue;
      localSeen.add(key);
      globalSeen.add(key);
      additions.push(item);
    }

    additions.forEach((item, index) => {
      texts[index % texts.length].targetWords.push(item);
    });
    result[level] = texts;
  }
  return result;
}
