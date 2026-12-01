// Catálogo único de contextos de Escucha, ordenado por nivel y dificultad.

import { ESCUCHA_A1 } from "./escucha-corpus-a1";
import { ESCUCHA_V3_CONTEXTS } from "./escucha-v3-contexts";
import { ESCUCHA_LEVELS, type EscuchaContext, type EscuchaLevel } from "./escucha-types";

// El piloto original se conserva tal cual; el resto de contextos ya se
// generan con el constructor v3 común. Los contextos clásicos antiguos
// siguen en sus ficheros de nivel como referencia, pero no se exponen.
const PILOTO_A1 = ESCUCHA_A1.find((context) => context.id === "a1-tertrad");
if (!PILOTO_A1) throw new Error("Falta el contexto piloto a1-tertrad");

export const ESCUCHA_CONTEXTS: readonly EscuchaContext[] = [
  PILOTO_A1,
  ...ESCUCHA_V3_CONTEXTS,
];

export function getEscuchaContextsForLevel(level: EscuchaLevel): readonly EscuchaContext[] {
  return ESCUCHA_CONTEXTS.filter((context) => context.level === level);
}

export function getEscuchaLevelOrder(): readonly EscuchaLevel[] {
  return ESCUCHA_LEVELS;
}

export function findEscuchaContext(contextId: string): EscuchaContext | undefined {
  return ESCUCHA_CONTEXTS.find((context) => context.id === contextId);
}
