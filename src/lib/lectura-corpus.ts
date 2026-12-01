// Catálogo único de contextos de Lectura, ordenado por nivel y dificultad.

import { LECTURA_CONTEXTS } from "./lectura-contexts";
import { LECTURA_LEVELS, type LecturaContext, type LecturaLevel } from "./lectura-types";

export const LECTURA_CORPUS: readonly LecturaContext[] = LECTURA_CONTEXTS;

export function getLecturaContextsForLevel(level: LecturaLevel): readonly LecturaContext[] {
  return LECTURA_CORPUS.filter((context) => context.level === level);
}

export function getLecturaLevelOrder(): readonly LecturaLevel[] {
  return LECTURA_LEVELS;
}

export function findLecturaContext(contextId: string): LecturaContext | undefined {
  return LECTURA_CORPUS.find((context) => context.id === contextId);
}
