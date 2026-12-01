// Progreso de Lectura: solo vive en memoria mientras la vista está montada.
// Cuenta el primer intento de cada pregunta; las repeticiones no cambian la nota.

import {
  LECTURA_PASS_RATIO,
  LECTURA_QUESTIONS,
  type LecturaContext,
  type LecturaLevel,
} from "./lectura-types";

export interface LecturaSession {
  level: LecturaLevel;
  firstAttempts: Record<string, boolean>;
  readContextIds: Record<string, boolean>;
}

export function createLecturaSession(level: LecturaLevel): LecturaSession {
  return { level, firstAttempts: {}, readContextIds: {} };
}

export function recordLecturaAttempt(
  session: LecturaSession,
  itemId: string,
  correct: boolean
): { session: LecturaSession; first: boolean } {
  const first = !(itemId in session.firstAttempts);
  return {
    session: first
      ? { ...session, firstAttempts: { ...session.firstAttempts, [itemId]: correct } }
      : session,
    first,
  };
}

export function markLecturaRead(
  session: LecturaSession,
  contextId: string
): LecturaSession {
  return {
    ...session,
    readContextIds: { ...session.readContextIds, [contextId]: true },
  };
}

// «Repetir» borra solo las notas de este contexto en memoria; la lectura
// confirmada se conserva para no obligar a releer el texto al repetir.
export function resetLecturaContextAttempts(
  session: LecturaSession,
  contextId: string,
  items: readonly { id: string; contextId: string }[]
): LecturaSession {
  const next = { ...session.firstAttempts };
  for (const item of items) {
    if (item.contextId === contextId) delete next[item.id];
  }
  return { ...session, firstAttempts: next };
}

export interface LecturaContextStats {
  answered: number;
  correct: number;
  missed: number;
  total: number;
  pct: number;
  passed: boolean;
}

export function getLecturaContextStats(
  session: LecturaSession,
  context: LecturaContext
): LecturaContextStats {
  const total = context.items.length;
  const answered = context.items.filter(
    (item) => item.id in session.firstAttempts
  ).length;
  const correct = context.items.filter(
    (item) => session.firstAttempts[item.id] === true
  ).length;
  const missed = answered - correct;
  return {
    answered,
    correct,
    missed,
    total,
    pct: total ? Math.round((correct / total) * 100) : 0,
    // La compuerta es 15/18 y exige las 18 preguntas respondidas.
    passed:
      total === LECTURA_QUESTIONS &&
      answered === total &&
      correct / total >= LECTURA_PASS_RATIO,
  };
}

export function getUnlockedLecturaContextIds(
  contexts: readonly LecturaContext[],
  session: LecturaSession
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
        return parent ? getLecturaContextStats(session, parent).passed : false;
      });
      if (ready) {
        unlocked.add(context.id);
        changed = true;
      }
    }
  }
  return contexts.filter((context) => unlocked.has(context.id)).map((context) => context.id);
}

export function getLecturaLevelStats(
  session: LecturaSession,
  contexts: readonly LecturaContext[]
) {
  const total = contexts.reduce((sum, context) => sum + context.items.length, 0);
  const correct = contexts.reduce(
    (sum, context) => sum + getLecturaContextStats(session, context).correct,
    0
  );
  return {
    total,
    correct,
    pct: total ? Math.round((correct / total) * 100) : 0,
    passedContexts: contexts.filter((context) => getLecturaContextStats(session, context).passed)
      .length,
  };
}
