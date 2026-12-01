// Reglas de progreso de Dictado. Módulo puro: sin React, store, navigator ni
// importaciones, para que scripts/check-dictado.mjs ejecute exactamente lo
// mismo que la UI. Los datos y las funciones de texto se inyectan en `deps`.

export type ProgressRuleName =
  | "ignoreCaseAndPeriods"
  | "caseSensitive"
  | "caseAndPunctuationSensitive";

export const PROGRESS_RULE_NAMES: readonly ProgressRuleName[] = [
  "ignoreCaseAndPeriods",
  "caseSensitive",
  "caseAndPunctuationSensitive",
];

export type RulePctMap = Partial<Record<ProgressRuleName, number>>;

export interface ApprovalRecord {
  textId: string;
  contentVersion: number;
  achievedRuleIndex: number;
  latestPctByRule: RulePctMap;
  bestPctByRule: RulePctMap;
}

export interface HistoryRecord {
  highestRuleIndex: number;
  bestPctByRule: RulePctMap;
}

export interface ProgressState {
  schemaVersion: 1;
  profileId: string;
  approvals: Record<string, ApprovalRecord>;
  history: Record<string, HistoryRecord>;
}

export interface ProgressText {
  id: string;
  contentVersion: number;
  phrases: readonly { text: string }[];
}

export interface ProgressDeps {
  texts: readonly ProgressText[];
  rules: readonly ProgressRuleName[];
  getUniqueWords: (texts: readonly { phrases: readonly { text: string }[] }[]) => string[];
  normalize: (value: string, rule: ProgressRuleName) => string;
  split: (value: string) => string[];
}

export interface AttemptRow {
  expected: string;
  answer: string;
  correctWords: number;
  expectedWords: number;
  extraWords: number;
  invalidAudio: boolean;
}

export interface AttemptFacts {
  correct: number;
  total: number;
  pct: number;
  extraCount: number;
  invalidAudio: boolean;
  exact: boolean;
}

export type AttemptMode = "progress" | "reinforcement";

export type AttemptOutcome =
  | "ignored"
  | "extra-words"
  | "approved"
  | "promoted"
  | "relocked"
  | "kept";

export interface AttemptResult {
  state: ProgressState;
  outcome: AttemptOutcome;
}

export interface BranchModel {
  parents: Record<string, string | null>;
  roots: string[];
  childrenByParent: Record<string, string[]>;
  order: string[];
}

export interface ProgressModel {
  approvals: Record<string, ApprovalRecord>;
  /** Historial de nivel logrado; permite distinguir "no aprobado" de "disponible". */
  history: Record<string, HistoryRecord>;
  seenWords: Set<string>;
  unlocked: Set<string>;
  requiredRuleByText: Record<string, ProgressRuleName>;
  /** Orden fijo del nivel: decide cadena de aprobaciones y navegación. */
  order: string[];
  /** Ramas por similitud: solo trazabilidad informativa, sin efecto en acceso. */
  branches: BranchModel;
}

export function emptyProgressState(profileId = "local-default"): ProgressState {
  return { schemaVersion: 1, profileId, approvals: {}, history: {} };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validRuleIndex(value: unknown, length: number): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value < length;
}

function findText(deps: ProgressDeps, id: string): ProgressText | null {
  return deps.texts.find((text) => text.id === id) ?? null;
}

function readPctMap(value: unknown): RulePctMap {
  const result: RulePctMap = {};
  if (!isRecord(value)) return result;
  for (const rule of PROGRESS_RULE_NAMES) {
    const entry = value[rule];
    if (typeof entry === "number" && Number.isFinite(entry) && entry >= 0 && entry <= 100) {
      result[rule] = entry;
    }
  }
  return result;
}

/** Solo aprobaciones con ID conocido, versión vigente y campos válidos. */
export function readApprovals(
  state: ProgressState | null | undefined,
  deps: ProgressDeps
): Record<string, ApprovalRecord> {
  const result: Record<string, ApprovalRecord> = {};
  if (!isRecord(state) || !isRecord(state.approvals)) return result;

  for (const [textId, raw] of Object.entries(state.approvals)) {
    if (!isRecord(raw)) continue;
    const text = findText(deps, textId);
    if (!text) continue;
    if (raw.textId !== textId) continue;
    if (raw.contentVersion !== text.contentVersion) continue;
    if (!validRuleIndex(raw.achievedRuleIndex, deps.rules.length)) continue;
    result[textId] = {
      textId,
      contentVersion: text.contentVersion,
      achievedRuleIndex: raw.achievedRuleIndex,
      latestPctByRule: readPctMap(raw.latestPctByRule),
      bestPctByRule: readPctMap(raw.bestPctByRule),
    };
  }
  return result;
}

function readHistory(
  state: ProgressState | null | undefined,
  deps: ProgressDeps
): Record<string, HistoryRecord> {
  const result: Record<string, HistoryRecord> = {};
  if (!isRecord(state) || !isRecord(state.history)) return result;

  for (const [textId, raw] of Object.entries(state.history)) {
    if (!findText(deps, textId) || !isRecord(raw)) continue;
    if (!validRuleIndex(raw.highestRuleIndex, deps.rules.length)) continue;
    result[textId] = {
      highestRuleIndex: raw.highestRuleIndex,
      bestPctByRule: readPctMap(raw.bestPctByRule),
    };
  }
  return result;
}

/** Palabras únicas de los textos aprobados, incluidas las escritas mal. */
export function collectSeenWords(
  approvals: Record<string, ApprovalRecord>,
  deps: ProgressDeps
): Set<string> {
  const seen = new Set<string>();
  for (const textId of Object.keys(approvals)) {
    const text = findText(deps, textId);
    if (!text) continue;
    for (const word of deps.getUniqueWords([text])) seen.add(word);
  }
  return seen;
}

/**
 * Cadena fija: el primer texto siempre está abierto y cada texto siguiente se
 * abre solo cuando el anterior tiene una aprobación vigente. La similitud de
 * vocabulario no da acceso; solo se usa para ramas informativas.
 */
export function computeUnlocks(
  deps: ProgressDeps,
  approvals: Record<string, ApprovalRecord>,
  starterId: string
): Set<string> {
  const unlocked = new Set<string>();
  if (deps.texts.length === 0) return unlocked;

  const startIndex = Math.max(
    0,
    deps.texts.findIndex((text) => text.id === starterId)
  );
  unlocked.add(deps.texts[startIndex].id);

  for (let index = startIndex + 1; index < deps.texts.length; index += 1) {
    const previousId = deps.texts[index - 1].id;
    if (!approvals[previousId]) break;
    unlocked.add(deps.texts[index].id);
  }
  return unlocked;
}

/**
 * Padre derivado: aprobado anterior, misma versión y mayor solapamiento
 * absoluto. Empates: orden fijo del corpus y, después, ID más pequeño.
 */
export function chooseParent(
  targetId: string,
  approvals: Record<string, ApprovalRecord>,
  deps: ProgressDeps
): string | null {
  const target = findText(deps, targetId);
  if (!target) return null;
  const targetIndex = deps.texts.findIndex((text) => text.id === targetId);
  const targetWords = new Set(deps.getUniqueWords([target]));

  let bestId: string | null = null;
  let bestOverlap = 0;
  let bestIndex = Number.POSITIVE_INFINITY;

  for (const candidateId of Object.keys(approvals)) {
    if (candidateId === targetId) continue;
    const candidate = findText(deps, candidateId);
    if (!candidate || candidate.contentVersion !== target.contentVersion) continue;
    const index = deps.texts.findIndex((text) => text.id === candidateId);
    if (index < 0 || index >= targetIndex) continue;

    const words = deps.getUniqueWords([candidate]);
    let overlap = 0;
    for (const word of words) {
      if (targetWords.has(word)) overlap += 1;
    }
    if (overlap <= 0) continue;

    const better =
      overlap > bestOverlap ||
      (overlap === bestOverlap &&
        (index < bestIndex || (index === bestIndex && candidateId < (bestId ?? candidateId))));
    if (better) {
      bestId = candidateId;
      bestOverlap = overlap;
      bestIndex = index;
    }
  }
  return bestId;
}

/** Ramas derivadas y una única lista de recorrido en orden fijo. */
export function buildBranches(
  deps: ProgressDeps,
  approvals: Record<string, ApprovalRecord>,
  starterId: string
): BranchModel {
  const parents: Record<string, string | null> = {};
  const childrenByParent: Record<string, string[]> = {};
  const roots: string[] = [];

  for (const text of deps.texts) {
    const parent = text.id === starterId ? null : chooseParent(text.id, approvals, deps);
    parents[text.id] = parent;
    if (parent) {
      const children = childrenByParent[parent] ?? [];
      children.push(text.id);
      childrenByParent[parent] = children;
    } else {
      roots.push(text.id);
    }
  }

  const order: string[] = [];
  const visited = new Set<string>();
  const visit = (id: string) => {
    if (visited.has(id)) return;
    visited.add(id);
    order.push(id);
    for (const child of childrenByParent[id] ?? []) visit(child);
  };
  for (const root of roots) visit(root);
  for (const text of deps.texts) visit(text.id);

  return { parents, roots, childrenByParent, order };
}

/** Siguiente texto desbloqueado en el orden que recibe el llamador. */
export function nextBranchTextId(
  order: readonly string[],
  currentId: string | null,
  unlocked: ReadonlySet<string>
): string | null {
  const available = order.filter((id) => unlocked.has(id));
  if (available.length === 0) return null;
  if (!currentId || !available.includes(currentId)) return available[0];
  if (available.length === 1) return available[0];
  const index = available.indexOf(currentId);
  return available[(index + 1) % available.length];
}

/** Hechos enteros de un intento. El porcentaje redondeado es solo display. */
export function getAttemptFacts(
  rows: readonly AttemptRow[],
  rule: ProgressRuleName,
  deps: ProgressDeps
): AttemptFacts {
  let correct = 0;
  let total = 0;
  let extraCount = 0;
  let invalidAudio = false;
  let exact = true;

  for (const row of rows) {
    correct += row.correctWords;
    total += row.expectedWords;
    extraCount += row.extraWords;
    if (row.invalidAudio) invalidAudio = true;
    const expected = deps.split(deps.normalize(row.expected, rule));
    const answer = deps.split(deps.normalize(row.answer, rule));
    if (
      row.invalidAudio ||
      expected.length !== answer.length ||
      expected.some((word, index) => word !== answer[index])
    ) {
      exact = false;
    }
  }

  return {
    correct,
    total,
    pct: total ? Math.round((correct / total) * 100) : 0,
    extraCount,
    invalidAudio,
    exact,
  };
}

function mergeBest(
  previous: RulePctMap,
  rule: ProgressRuleName,
  pct: number
): RulePctMap {
  return { ...previous, [rule]: Math.max(previous[rule] ?? 0, pct) };
}

/**
 * Tabla de intentos. Solo un intento normal en la regla exigida escribe.
 * Con palabras extra no se escribe nada: se conserva la aprobación previa.
 */
export function applyAttempt(
  state: ProgressState,
  facts: AttemptFacts,
  target: { textId: string; ruleName: ProgressRuleName },
  mode: AttemptMode,
  deps: ProgressDeps
): AttemptResult {
  const history = readHistory(state, deps);
  const requiredIndex = history[target.textId]?.highestRuleIndex ?? 0;
  const requiredRule = deps.rules[requiredIndex] ?? deps.rules[0];

  if (
    mode === "reinforcement" ||
    target.ruleName !== requiredRule ||
    facts.invalidAudio ||
    !findText(deps, target.textId)
  ) {
    return { state, outcome: "ignored" };
  }

  const approvals = readApprovals(state, deps);
  const previousApproval = approvals[target.textId];
  const passed = facts.total > 0 && facts.correct * 100 >= 85 * facts.total;

  if (!passed) {
    if (!previousApproval) return { state, outcome: "kept" };
    const nextApprovals = { ...approvals };
    delete nextApprovals[target.textId];
    return {
      state: { ...state, approvals: nextApprovals },
      outcome: "relocked",
    };
  }

  // Con 85% o más, las palabras extra solo muestran un aviso: no aprueban
  // ni promueven, pero tampoco rebloquean.
  if (facts.extraCount > 0) return { state, outcome: "extra-words" };

  const promoted = facts.exact && requiredIndex < deps.rules.length - 1;
  const achievedRuleIndex = promoted ? requiredIndex + 1 : requiredIndex;
  const approval: ApprovalRecord = {
    textId: target.textId,
    contentVersion: findText(deps, target.textId)?.contentVersion ?? 0,
    achievedRuleIndex,
    latestPctByRule: { ...(previousApproval?.latestPctByRule ?? {}), [target.ruleName]: facts.pct },
    bestPctByRule: mergeBest(previousApproval?.bestPctByRule ?? {}, target.ruleName, facts.pct),
  };
  const oldHistory = history[target.textId];
  const record: HistoryRecord = {
    highestRuleIndex: Math.max(oldHistory?.highestRuleIndex ?? 0, achievedRuleIndex),
    bestPctByRule: mergeBest(oldHistory?.bestPctByRule ?? {}, target.ruleName, facts.pct),
  };

  return {
    state: {
      ...state,
      approvals: { ...approvals, [target.textId]: approval },
      history: { ...history, [target.textId]: record },
    },
    outcome: promoted ? "promoted" : "approved",
  };
}

/** Recalcula todo después de un cambio de contenido o de aprobaciones. */
export function recomputeAfterInvalidation(
  state: ProgressState,
  deps: ProgressDeps,
  starterId: string
): { state: ProgressState; model: ProgressModel } {
  const approvals = readApprovals(state, deps);
  const clean: ProgressState = { ...state, approvals };
  return { state: clean, model: deriveProgress(clean, deps, starterId) };
}

/** Estado derivado que consume la vista. Nada de esto se guarda. */
export function deriveProgress(
  state: ProgressState,
  deps: ProgressDeps,
  starterId: string
): ProgressModel {
  const approvals = readApprovals(state, deps);
  const history = readHistory(state, deps);
  const seenWords = collectSeenWords(approvals, deps);
  const unlocked = computeUnlocks(deps, approvals, starterId);
  const branches = buildBranches(deps, approvals, starterId);
  const requiredRuleByText: Record<string, ProgressRuleName> = {};
  for (const text of deps.texts) {
    const index = history[text.id]?.highestRuleIndex ?? 0;
    requiredRuleByText[text.id] = deps.rules[index] ?? deps.rules[0];
  }
  return {
    approvals,
    history,
    seenWords,
    unlocked,
    requiredRuleByText,
    order: deps.texts.map((text) => text.id),
    branches,
  };
}

/** Instantánea de soporte: solo IDs y conteos, nunca texto ruso. */
export function buildDebugSnapshot(
  state: ProgressState,
  model: ProgressModel,
  context: {
    textId: string;
    mode: AttemptMode;
    ruleName: ProgressRuleName;
    correct: number;
    total: number;
    extraCount: number;
    invalidAudio: boolean;
    removalReason: string | null;
  }
) {
  const seenTotal = new Set(
    model.seenWords.size ? [...model.seenWords] : []
  ).size;
  return {
    schemaVersion: state.schemaVersion,
    profileId: state.profileId,
    approvalIds: Object.keys(model.approvals).sort(),
    approvalVersions: Object.fromEntries(
      Object.entries(model.approvals).map(([id, approval]) => [id, approval.contentVersion])
    ),
    textId: context.textId,
    mode: context.mode,
    ruleName: context.ruleName,
    correct: context.correct,
    total: context.total,
    extraCount: context.extraCount,
    invalidAudio: context.invalidAudio,
    removalReason: context.removalReason,
    seenWords: seenTotal,
    requiredRule: model.requiredRuleByText[context.textId] ?? null,
    parent: model.branches.parents[context.textId] ?? null,
    unlockedIds: [...model.unlocked].sort(),
    navigationIds: model.order,
  };
}
