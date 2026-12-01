// Progreso de Escucha: solo vive en memoria mientras la vista está montada.
// Cuenta el primer intento de cada ítem; las repeticiones no cambian la nota.

import {
  ESCUCHA_PASS_RATIO,
  type EscuchaContext,
  type EscuchaLevel,
} from "./escucha-types";

export interface EscuchaSession {
  level: EscuchaLevel;
  firstAttempts: Record<string, boolean>;
}

export function createEscuchaSession(level: EscuchaLevel): EscuchaSession {
  return { level, firstAttempts: {} };
}

export function recordEscuchaAttempt(
  session: EscuchaSession,
  itemId: string,
  correct: boolean
): { session: EscuchaSession; first: boolean } {
  const first = !(itemId in session.firstAttempts);
  return {
    session: first
      ? { ...session, firstAttempts: { ...session.firstAttempts, [itemId]: correct } }
      : session,
    first,
  };
}

// «Nuevo intento» borra solo las notas de este contexto en memoria.
export function resetEscuchaContextAttempts(
  session: EscuchaSession,
  contextId: string,
  items: readonly { id: string; contextId: string }[]
): EscuchaSession {
  const next = { ...session.firstAttempts };
  for (const item of items) {
    if (item.contextId === contextId) delete next[item.id];
  }
  return { ...session, firstAttempts: next };
}

export interface EscuchaContextStats {
  answered: number;
  correct: number;
  total: number;
  pct: number;
  passed: boolean;
}

export function getEscuchaContextStats(
  session: EscuchaSession,
  context: EscuchaContext
): EscuchaContextStats {
  const total = context.items.length;
  const answered = context.items.filter(
    (item) => item.id in session.firstAttempts
  ).length;
  const correct = context.items.filter(
    (item) => session.firstAttempts[item.id] === true
  ).length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  return {
    answered,
    correct,
    total,
    pct,
    // El contexto siguiente no se abre con 15/18 si falta un ejercicio.
    passed:
      total > 0 &&
      answered === total &&
      correct / total >= ESCUCHA_PASS_RATIO,
  };
}

export function getUnlockedEscuchaContextIds(
  contexts: readonly EscuchaContext[],
  session: EscuchaSession
): string[] {
  const byId = new Map(contexts.map((context) => [context.id, context]));
  const unlocked = new Set<string>();
  let changed = true;
  while (changed) {
    changed = false;
    for (const context of contexts) {
      if (unlocked.has(context.id)) continue;
      const ready = context.requires.every((parentId) => {
        const parent = byId.get(parentId);
        return parent ? getEscuchaContextStats(session, parent).passed : false;
      });
      if (ready) {
        unlocked.add(context.id);
        changed = true;
      }
    }
  }
  return contexts.filter((context) => unlocked.has(context.id)).map((context) => context.id);
}

export function getEscuchaLevelStats(
  session: EscuchaSession,
  contexts: readonly EscuchaContext[]
) {
  const total = contexts.reduce((sum, context) => sum + context.items.length, 0);
  const correct = contexts.reduce(
    (sum, context) => sum + getEscuchaContextStats(session, context).correct,
    0
  );
  return {
    total,
    correct,
    pct: total ? Math.round((correct / total) * 100) : 0,
    passedContexts: contexts.filter((context) => getEscuchaContextStats(session, context).passed)
      .length,
  };
}
