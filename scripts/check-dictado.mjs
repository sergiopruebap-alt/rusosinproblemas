// Validador reproducible del corpus y de la corrección de Dictado.
// Transpila los módulos TS (sin imports) para ejecutar las mismas funciones
// que usa la UI. No toca la store ni escribe archivos.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const root = process.cwd();
const errors = [];

function loadModule(relativePath, cache = new Map()) {
  const normalized = relativePath.endsWith(".ts") ? relativePath : `${relativePath}.ts`;
  if (cache.has(normalized)) return cache.get(normalized).exports;
  const file = path.join(root, normalized);
  const source = fs.readFileSync(file, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2019,
    },
    fileName: file,
  });
  const cjsModule = { exports: {} };
  cache.set(normalized, cjsModule);
  const localRequire = (specifier) => {
    if (specifier.startsWith(".")) {
      const base = path.posix.normalize(
        path.posix.join(path.posix.dirname(normalized), specifier)
      );
      return loadModule(base, cache);
    }
    return require(specifier);
  };
  new Function("exports", "module", "require", outputText)(
    cjsModule.exports,
    cjsModule,
    localRequire
  );
  return cjsModule.exports;
}

function assert(condition, message) {
  if (!condition) errors.push(message);
}

function assertEqual(actual, expected, message) {
  assert(
    JSON.stringify(actual) === JSON.stringify(expected),
    `${message}: esperado ${JSON.stringify(expected)}, obtenido ${JSON.stringify(actual)}`
  );
}

const textsModule = loadModule("src/lib/dictado-texts.ts");
const correctionModule = loadModule("src/lib/dictado-correction.ts");
const progressModule = loadModule("src/lib/dictado-progress.ts");
const {
  DICTADO_BOOKS,
  DICTADO_LEVELS,
  DICTADO_LEVEL_VOCAB_TARGETS,
  DICTADO_ORIGIN_LABEL,
  DICTADO_PHRASE_TARGETS,
  DICTADO_PROGRESS_ORDER,
  DICTADO_TEXTS,
  DICTADO_PROVENANCE_LABEL,
  DICTADO_VOCAB_CATEGORIES,
  getDictadoBook,
  getDictadoProvenanceLabel,
  getDictadoTextsForLevel,
  getLevelVocabulary,
  validateDictadoTexts,
  getDictadoMetrics,
} = textsModule;
const { normalizeRussian, alignWords, checkPhrase, DICTADO_RULES, getUniqueWords, splitNormalized } =
  correctionModule;
const {
  PROGRESS_RULE_NAMES,
  emptyProgressState,
  readApprovals,
  collectSeenWords,
  computeUnlocks,
  chooseParent,
  buildBranches,
  nextBranchTextId,
  getAttemptFacts,
  applyAttempt,
  recomputeAfterInvalidation,
  deriveProgress,
  buildDebugSnapshot,
} = progressModule;

// --- Corpus ---------------------------------------------------------------
for (const error of validateDictadoTexts(DICTADO_TEXTS)) errors.push(error);
assertEqual(DICTADO_PROVENANCE_LABEL, "creado para práctica", "Aviso de procedencia");
assertEqual(DICTADO_BOOKS, [DICTADO_ORIGIN_LABEL], "Origen didáctico");
assertEqual(DICTADO_LEVELS, ["A1", "A2", "B1", "B2"], "Niveles del catálogo");

for (const level of DICTADO_LEVELS) {
  const levelTexts = getDictadoTextsForLevel(level);
  assert(levelTexts.length > 0, `${level}: sin textos en el catálogo`);
  assert(
    levelTexts[0].id.startsWith(`${level.toLowerCase()}-`),
    `${level}: el primer texto no pertenece al nivel`
  );
}

for (const text of DICTADO_TEXTS) {
  assert(DICTADO_BOOKS.includes(getDictadoBook(text)), `${text.id}: libro no permitido en la etiqueta`);
  assert(
    getDictadoProvenanceLabel(text) === `${getDictadoBook(text)} · ${DICTADO_PROVENANCE_LABEL}`,
    `${text.id}: etiqueta de origen incorrecta`
  );
}

assertEqual(
  getUniqueWords([{ phrases: [{ text: "Мама и папа. Папа дома." }] }]).sort(),
  ["дома", "и", "мама", "папа"],
  "Vocabulario sin repeticiones"
);
const uniqueA1 = getUniqueWords(getDictadoTextsForLevel("A1")).length;
assert(uniqueA1 > 200, `Vocabulario único A1 sospechoso: ${uniqueA1}`);
for (const text of DICTADO_TEXTS) {
  const unique = getUniqueWords([text]).length;
  const occurrences = getDictadoMetrics(text).wordCount;
  // Los guiones se separan como palabras, pero no suman whitespace en `wordCount`.
  const hyphenSplits = text.phrases.reduce(
    (sum, phrase) => sum + (phrase.text.match(/-/g)?.length ?? 0),
    0
  );
  assert(unique > 0 && unique <= occurrences + hyphenSplits, `${text.id}: palabras únicas fuera de rango`);
}

// Vocabulario objetivo por nivel: creciente, sin repetirse como nuevo entre niveles
// y repartido en las categorías pedagógicas del panel.
const vocabByLevel = Object.fromEntries(
  DICTADO_LEVELS.map((level) => [level, getLevelVocabulary(level)])
);
const validCategories = new Set(DICTADO_VOCAB_CATEGORIES);
const targetOwner = new Map();
let accumulatedVocabulary = 0;
for (const level of DICTADO_LEVELS) {
  const items = vocabByLevel[level];
  const minimum = DICTADO_LEVEL_VOCAB_TARGETS[level];
  assert(minimum >= 500, `${level}: objetivo de vocabulario por debajo de 500 (${minimum})`);
  assert(items.length >= minimum, `${level}: vocabulario objetivo insuficiente (${items.length} < ${minimum})`);
  accumulatedVocabulary += items.length;
  const rawKeys = new Set();
  for (const text of DICTADO_TEXTS.filter((entry) => entry.level === level)) {
    for (const item of text.targetWords) {
      const key = item.word.trim().toLocaleLowerCase("ru").replaceAll("ё", "е");
      assert(!rawKeys.has(key), `${level}: palabra repetida dentro del nivel en ${text.id}: ${item.word}`);
      rawKeys.add(key);
    }
  }
  for (const item of items) {
    assert(validCategories.has(item.category), `${level}: categoría inválida ${item.category}`);
    assert(/[А-Яа-яЁё]/.test(item.word) && !item.word.includes("?"), `${level}: palabra objetivo no válida ${item.word}`);
    const key = item.word.trim().toLocaleLowerCase("ru").replaceAll("ё", "е");
    assert(!targetOwner.has(key), `${level}: palabra objetivo repetida de ${targetOwner.get(key)}: ${item.word}`);
    targetOwner.set(key, level);
  }
}
for (let index = 1; index < DICTADO_LEVELS.length; index += 1) {
  const current = DICTADO_LEVELS[index];
  const previous = DICTADO_LEVELS[index - 1];
  assert(
    vocabByLevel[current].length > vocabByLevel[previous].length,
    `El vocabulario objetivo no crece en ${current}: ${vocabByLevel[current].length} vs ${vocabByLevel[previous].length}`
  );
}
assert(accumulatedVocabulary >= 2200, `Vocabulario acumulado insuficiente: ${accumulatedVocabulary}`);

const a1Order = getDictadoTextsForLevel("A1").map((text) => text.id);
assertEqual(
  a1Order,
  [
    "a1-07", "a1-08", "a1-30", "a1-31", "a1-09", "a1-10", "a1-32", "a1-11", "a1-12",
    "a1-02", "a1-13", "a1-14", "a1-04", "a1-15", "a1-16", "a1-33", "a1-17", "a1-18",
    "a1-06", "a1-19", "a1-20", "a1-03", "a1-01", "a1-21", "a1-22", "a1-23", "a1-24",
    "a1-25", "a1-34", "a1-26", "a1-27", "a1-05", "a1-28", "a1-29",
  ],
  "Orden progresivo A1 por lección"
);

for (const level of ["A2", "B1", "B2"]) {
  const ordered = getDictadoTextsForLevel(level).map((text) => text.id);
  assertEqual(ordered, [...DICTADO_PROGRESS_ORDER[level]], `Orden progresivo ${level}`);
}

const EXPECTED_TEXT_COUNTS = { A1: 34, A2: 30, B1: 30, B2: 30 };
assertEqual(DICTADO_TEXTS.length, 124, "Número total de unidades");
for (const level of DICTADO_LEVELS) {
  const count = DICTADO_TEXTS.filter((text) => text.level === level).length;
  assertEqual(count, EXPECTED_TEXT_COUNTS[level], `${level}: número de unidades`);
  const metrics = getDictadoMetrics(DICTADO_TEXTS.find((text) => text.level === level));
  assert(metrics.durationSec > 0 && metrics.wordCount > 0, `${level}: métricas inválidas`);
}
assertEqual(
  DICTADO_TEXTS.reduce((sum, text) => sum + text.phrases.length, 0),
  1172,
  "Número total de frases"
);

let previousPhraseTarget = 0;
for (const level of DICTADO_LEVELS) {
  const target = DICTADO_PHRASE_TARGETS[level];
  const counts = DICTADO_TEXTS.filter((text) => text.level === level).map(
    (text) => text.phrases.length
  );
  assert(
    counts.every((count) => count === target),
    `${level}: extensiones ${JSON.stringify(counts)}, esperadas ${target} en todas`
  );
  assert(target > previousPhraseTarget, `${level}: la extensión no crece respecto al nivel anterior`);
  previousPhraseTarget = target;
}

for (const text of DICTADO_TEXTS) {
  assert(text.source.official === false, `${text.id}: source.official debe ser false`);
  for (const phrase of text.phrases) {
    assert(/[А-Яа-яЁё]/.test(phrase.text), `${phrase.phraseId}: sin cirílico`);
    const value = phrase.text.trim();
    assert(/[.!?]$/.test(value), `${phrase.phraseId}: sin signo final de puntuación`);
    const questionAt = value.indexOf("?");
    assert(
      questionAt < 0 || questionAt === value.length - 1,
      `${phrase.phraseId}: pregunta dentro de la frase; separe la respuesta para el TTS`
    );
  }
}

// --- Normalización --------------------------------------------------------
assertEqual(
  normalizeRussian("  Махмуд\u00ADов   ЕЩЁ  ", "ignoreCaseAndPeriods"),
  "махмудов еще",
  "NFC/ё/guion blando/espacios"
);
assertEqual(normalizeRussian("е\u0301", "ignoreCaseAndPeriods"), "е", "NFC de ё");
assertEqual(normalizeRussian("Привет, мир!", "ignoreCaseAndPeriods"), "привет мир", "Regla 1");
assertEqual(normalizeRussian("Привет, мир!", "caseSensitive"), "Привет мир", "Regla 2");
assertEqual(
  normalizeRussian("Привет, мир!", "caseAndPunctuationSensitive"),
  "Привет, мир!",
  "Regla 3"
);
assertEqual(DICTADO_RULES.length, 3, "Tres reglas mutuamente excluyentes");

// --- Alineación LCS -------------------------------------------------------
assertEqual(
  alignWords(["я", "читаю", "книгу"], ["я", "книгу"]).map((token) => token.kind),
  ["correct", "missing", "correct"],
  "Palabra faltante no desplaza las demás"
);
assertEqual(
  alignWords(["я", "читаю"], ["я", "пишу"]).map((token) => token.kind),
  ["correct", "wrong"],
  "Sustitución"
);
assertEqual(
  alignWords(["я"], ["я", "тоже"]).map((token) => token.kind),
  ["correct", "extra"],
  "Palabra añadida"
);

// --- Corrección de frase --------------------------------------------------
assertEqual(
  checkPhrase("Здравствуйте!", "здравствуйте", "ignoreCaseAndPeriods").correct,
  true,
  "Mayúsculas y puntos se ignoran"
);
assertEqual(
  checkPhrase("Здравствуйте!", "здравствуйте", "caseAndPunctuationSensitive").correct,
  false,
  "Regla estricta respeta mayúsculas y puntuación"
);
assertEqual(
  checkPhrase("Ещё", "Еще", "caseSensitive").correct,
  true,
  "ё/е equivalen con mayúsculas importando"
);
assertEqual(
  checkPhrase("Ещё", "еще", "ignoreCaseAndPeriods").correct,
  true,
  "ё/е equivalen sin importar mayúsculas"
);
const empty = checkPhrase("Я читаю", "", "ignoreCaseAndPeriods");
assertEqual(empty.correct, false, "Respuesta vacía no es correcta");
assertEqual(empty.tokens.map((token) => token.kind), ["missing", "missing"], "Faltan todas");

// --- Progreso, desbloqueo y ramas -----------------------------------------
function fakeText(id, words, contentVersion = 5) {
  return {
    id,
    contentVersion,
    phrases: words.map((word) => ({ text: `${word}.` })),
  };
}

function makeDeps(texts, rules = PROGRESS_RULE_NAMES) {
  return {
    texts,
    rules,
    getUniqueWords,
    normalize: normalizeRussian,
    split: splitNormalized,
  };
}

function approvalFor(id, ruleIndex = 0, contentVersion = 5) {
  return {
    textId: id,
    contentVersion,
    achievedRuleIndex: ruleIndex,
    latestPctByRule: {},
    bestPctByRule: {},
  };
}

function stateWith(approvals = {}, history = {}) {
  return { schemaVersion: 1, profileId: "local-default", approvals, history };
}

function makeRow(expectedCount, correctCount, extraCount = 0, invalidAudio = false) {
  const expectedWords = Array.from({ length: expectedCount }, (_, i) => `w${i}`);
  const wrongWords = Array.from({ length: expectedCount - correctCount }, (_, i) => `x${i}`);
  const extraWords = Array.from({ length: extraCount }, (_, i) => `e${i}`);
  return {
    expected: expectedWords.join(" "),
    answer: [...expectedWords.slice(0, correctCount), ...wrongWords, ...extraWords].join(" "),
    correctWords: correctCount,
    expectedWords: expectedCount,
    extraWords: extraCount,
    invalidAudio,
  };
}

function factsFor(rows, rule = PROGRESS_RULE_NAMES[0], deps = null) {
  return getAttemptFacts(rows, rule, deps ?? realDeps);
}

const a1Texts = getDictadoTextsForLevel("A1");
const realDeps = makeDeps(a1Texts);
const starterId = a1Order[0];
const starterOnlyState = stateWith({ [starterId]: approvalFor(starterId) });
const starterOnlySeen = collectSeenWords(starterOnlyState.approvals, realDeps);
const starterOnlyUnlocked = computeUnlocks(realDeps, starterOnlyState.approvals, starterId);

for (const level of DICTADO_LEVELS) {
  const levelTexts = getDictadoTextsForLevel(level);
  const levelDeps = makeDeps(levelTexts);
  const levelStarter = levelTexts[0].id;
  assertEqual(
    computeUnlocks(levelDeps, {}, levelStarter).size,
    1,
    `${level}: sin aprobaciones solo abre el primer texto`
  );
  const opened = computeUnlocks(
    levelDeps,
    { [levelStarter]: approvalFor(levelStarter) },
    levelStarter
  );
  assert(opened.has(levelTexts[1].id), `${level}: aprobar el primero abre el segundo`);
}

assertEqual(factsFor([makeRow(20, 17)]).pct, 85, "Fixture 17/20");
assertEqual(factsFor([makeRow(200, 169)]).pct, 85, "169/200 solo muestra 85%");
assertEqual(factsFor([makeRow(200, 199)]).pct, 100, "199/200 solo muestra 100%");
assertEqual(factsFor([makeRow(200, 199)]).exact, false, "199/200 no es texto exacto");
assertEqual(factsFor([makeRow(20, 20)]).exact, true, "Texto exacto");
assertEqual(factsFor([makeRow(20, 20, 1)]).extraCount, 1, "Palabra añadida");
assertEqual(factsFor([makeRow(20, 17, 0, true)]).invalidAudio, true, "Audio inválido");
assertEqual(factsFor([]).pct, 0, "Cero palabras");
assertEqual(factsFor([]).exact, true, "Cero palabras: sin comparación fallida");
assertEqual(
  factsFor(
    [
      {
        expected: "Ещё, дом.",
        answer: "еще дом",
        correctWords: 2,
        expectedWords: 2,
        extraWords: 0,
        invalidAudio: false,
      },
    ],
    "ignoreCaseAndPeriods",
    realDeps
  ).exact,
  true,
  "Normalización de ё/е y puntuación en intento normal"
);
assertEqual(
  factsFor(
    [
      {
        expected: "Ещё, дом.",
        answer: "Еще, дом.",
        correctWords: 2,
        expectedWords: 2,
        extraWords: 0,
        invalidAudio: false,
      },
    ],
    "caseAndPunctuationSensitive",
    realDeps
  ).exact,
  true,
  "Regla estricta conserva mayúsculas y puntuación, no ё"
);

const firstTarget = { textId: starterId, ruleName: PROGRESS_RULE_NAMES[0] };
const pass85 = applyAttempt(
  emptyProgressState(),
  factsFor([makeRow(20, 17)]),
  firstTarget,
  "progress",
  realDeps
);
assertEqual(pass85.outcome, "approved", "17/20 aprueba");
assertEqual(pass85.state.approvals[starterId].achievedRuleIndex, 0, "17/20 no promueve");

const rawFail = applyAttempt(
  emptyProgressState(),
  factsFor([makeRow(200, 169)]),
  firstTarget,
  "progress",
  realDeps
);
assertEqual(rawFail.outcome, "kept", "169/200 falla con porcentaje mostrado 85");
assertEqual(Object.keys(rawFail.state.approvals).length, 0, "169/200 no aprueba");

const nearExact = applyAttempt(
  emptyProgressState(),
  factsFor([makeRow(200, 199)]),
  firstTarget,
  "progress",
  realDeps
);
assertEqual(nearExact.outcome, "approved", "199/200 aprueba sin promover");
assertEqual(nearExact.state.approvals[starterId].achievedRuleIndex, 0, "199/200 no promueve");

const exactPass = applyAttempt(
  emptyProgressState(),
  factsFor([makeRow(20, 20)]),
  firstTarget,
  "progress",
  realDeps
);
assertEqual(exactPass.outcome, "promoted", "Texto exacto promueve");
assertEqual(exactPass.state.approvals[starterId].achievedRuleIndex, 1, "Promoción a regla 2");
assertEqual(exactPass.state.history[starterId].highestRuleIndex, 1, "Historial guarda la regla");

const baseState = stateWith({ [starterId]: approvalFor(starterId) });
const extraAttempt = applyAttempt(
  baseState,
  factsFor([makeRow(20, 20, 1)]),
  firstTarget,
  "progress",
  realDeps
);
assertEqual(extraAttempt.outcome, "extra-words", "Palabras extra con 85% o más");
assert(extraAttempt.state === baseState, "Palabras extra no escriben");

const invalidAttempt = applyAttempt(
  baseState,
  factsFor([makeRow(20, 17, 0, true)]),
  firstTarget,
  "progress",
  realDeps
);
assertEqual(invalidAttempt.outcome, "ignored", "Audio inválido no escribe");
assert(invalidAttempt.state === baseState, "Audio inválido conserva el estado");

const lowerAttempt = applyAttempt(
  exactPass.state,
  factsFor([makeRow(20, 20)], PROGRESS_RULE_NAMES[0], realDeps),
  firstTarget,
  "progress",
  realDeps
);
assertEqual(lowerAttempt.outcome, "ignored", "Intento normal por debajo de la regla exigida");

const aboveAttempt = applyAttempt(
  baseState,
  factsFor([makeRow(20, 20)], PROGRESS_RULE_NAMES[2], realDeps),
  { textId: starterId, ruleName: PROGRESS_RULE_NAMES[2] },
  "progress",
  realDeps
);
assertEqual(aboveAttempt.outcome, "ignored", "Regla por encima de la exigida no se ofrece");

const practiceAttempt = applyAttempt(
  baseState,
  factsFor([makeRow(20, 0)]),
  firstTarget,
  "reinforcement",
  realDeps
);
assertEqual(practiceAttempt.outcome, "ignored", "Refuerzo nunca escribe");
assert(practiceAttempt.state === baseState, "Refuerzo conserva aprobación e historial");

const zeroAttempt = applyAttempt(
  emptyProgressState(),
  factsFor([]),
  firstTarget,
  "progress",
  realDeps
);
assertEqual(zeroAttempt.outcome, "kept", "Cero palabras no aprueba sin aprobación previa");

const highState = stateWith(
  { [starterId]: approvalFor(starterId, 1) },
  { [starterId]: { highestRuleIndex: 1, bestPctByRule: {} } }
);
const strictTarget = { textId: starterId, ruleName: PROGRESS_RULE_NAMES[1] };
const relock = applyAttempt(
  highState,
  factsFor([makeRow(20, 16)], PROGRESS_RULE_NAMES[1], realDeps),
  strictTarget,
  "progress",
  realDeps
);
assertEqual(relock.outcome, "relocked", "Menos del 85% en regla exigida rebloquea");
assertEqual(relock.state.approvals[starterId], undefined, "Rebloqueo elimina aprobación");
assertEqual(relock.state.history[starterId].highestRuleIndex, 1, "Rebloqueo conserva historial");

const relockWithExtra = applyAttempt(
  highState,
  factsFor([makeRow(20, 16, 2)], PROGRESS_RULE_NAMES[1], realDeps),
  strictTarget,
  "progress",
  realDeps
);
assertEqual(relockWithExtra.outcome, "relocked", "Palabras extra con menos del 85% rebloquean");

const chainDeps = makeDeps([
  fakeText("starter", ["a", "b", "c", "d"]),
  fakeText("target", Array.from({ length: 20 }, (_, i) => `w${i}`)),
  fakeText("after", ["z"]),
]);
assertEqual(
  computeUnlocks(chainDeps, {}, "starter").size,
  1,
  "Sin aprobaciones solo abre el primer texto"
);
assert(
  !computeUnlocks(chainDeps, { starter: approvalFor("starter") }, "starter").has("after"),
  "La cobertura de vocabulario ya no abre textos"
);
assert(
  computeUnlocks(chainDeps, { starter: approvalFor("starter") }, "starter").has("target"),
  "Aprobar el anterior abre el siguiente"
);
assert(
  computeUnlocks(
    chainDeps,
    { starter: approvalFor("starter"), target: approvalFor("target") },
    "starter"
  ).has("after"),
  "La cadena avanza texto por texto"
);

const parentDeps = makeDeps([
  fakeText("S", ["s"]),
  fakeText("A", ["s", "a"]),
  fakeText("B", ["s", "a", "b"]),
]);
assertEqual(
  chooseParent("B", { S: approvalFor("S"), A: approvalFor("A") }, parentDeps),
  "A",
  "Padre con mayor solapamiento"
);
const tieDeps = makeDeps([
  fakeText("S", ["a", "b"]),
  fakeText("A", ["a", "b", "c"]),
  fakeText("B", ["a", "b", "d"]),
]);
assertEqual(
  chooseParent("B", { S: approvalFor("S"), A: approvalFor("A") }, tieDeps),
  "S",
  "Empate por orden fijo A1"
);
const zeroDeps = makeDeps([fakeText("S", ["a"]), fakeText("Z", ["z"])]);
assertEqual(
  chooseParent("Z", { S: approvalFor("S") }, zeroDeps),
  null,
  "Sin solapamiento no hay padre"
);
const mutualDeps = makeDeps([
  fakeText("X", ["q", "r"]),
  fakeText("Y", ["q", "r", "s"]),
]);
assertEqual(
  chooseParent("Y", { X: approvalFor("X") }, mutualDeps),
  "X",
  "Solapamiento mutuo elige solo el texto anterior"
);
assertEqual(
  chooseParent("X", { Y: approvalFor("Y") }, mutualDeps),
  null,
  "El texto posterior no puede ser padre"
);

const walkDeps = makeDeps([
  fakeText("S", ["s"]),
  fakeText("A", ["s", "a"]),
  fakeText("A1", ["a", "a1"]),
  fakeText("B", ["b"]),
  fakeText("B1", ["b", "b1"]),
  fakeText("C", ["c"]),
]);
const walkApprovals = {
  S: approvalFor("S"),
  A: approvalFor("A"),
  B: approvalFor("B"),
};
const walkBranches = buildBranches(walkDeps, walkApprovals, "S");
assertEqual(
  walkBranches.order,
  ["S", "A", "A1", "B", "B1", "C"],
  "Recorrido: rama actual antes que otra"
);
const walkUnlocked = new Set(["S", "A", "A1", "B", "B1"]);
assertEqual(nextBranchTextId(walkBranches.order, "A", walkUnlocked), "A1", "Siguiente en rama");
assertEqual(nextBranchTextId(walkBranches.order, "B1", walkUnlocked), "S", "Cierre del ciclo");
assertEqual(nextBranchTextId(walkBranches.order, "C", walkUnlocked), "S", "Texto bloqueado al inicio");

assert(starterOnlyUnlocked.size > 1, "El primer texto abre al menos otra rama");
assertEqual(
  [...starterOnlyUnlocked].every((id) => a1Order.includes(id)),
  true,
  "No se desbloquean IDs fuera de A1"
);
const initialBranches = buildBranches(realDeps, starterOnlyState.approvals, starterId);
for (const id of a1Order) {
  assert(initialBranches.order.includes(id), `${id}: no aparece en el recorrido informativo`);
}

// La comprobación de alcance sigue la cadena fija de aprobaciones.
const reachableApprovals = { ...starterOnlyState.approvals };
const reachable = new Set([starterId]);
for (let pass = 0; pass < a1Texts.length; pass += 1) {
  const unlocked = computeUnlocks(realDeps, reachableApprovals, starterId);
  let added = false;
  for (const id of unlocked) {
    if (reachable.has(id)) continue;
    reachable.add(id);
    reachableApprovals[id] = approvalFor(id);
    added = true;
  }
  if (!added) break;
}
assertEqual(reachable.size, a1Texts.length, "Todos los textos A1 son alcanzables en cadena");

let maxContainment = 0;
for (const target of a1Texts) {
  const targetWords = getUniqueWords([target]);
  for (const source of a1Texts) {
    if (source.id === target.id) continue;
    const sourceWords = new Set(getUniqueWords([source]));
    const shared = targetWords.filter((word) => sourceWords.has(word)).length;
    maxContainment = Math.max(maxContainment, (shared * 100) / targetWords.length);
  }
}
assert(
  maxContainment >= 30 && maxContainment < 70,
  `Contención máxima A1: ${maxContainment.toFixed(1)}%`
);

const a2Texts = getDictadoTextsForLevel("A2");
const a2FirstPhrases = new Set(a2Texts[0].phrases.map((phrase) => phrase.text));
const a2LastText = a2Texts[a2Texts.length - 1];
assert(
  !a2LastText.phrases.some((phrase) => a2FirstPhrases.has(phrase.text)),
  "A2: a2-01 y a2-30 no deben compartir frases de cierre"
);

const staleState = stateWith({ [starterId]: approvalFor(starterId, 0, 99) });
const invalidated = recomputeAfterInvalidation(staleState, realDeps, starterId);
assertEqual(Object.keys(invalidated.state.approvals).length, 0, "Versión desfasada elimina aprobación");
assertEqual(invalidated.model.unlocked.size, 1, "Solo queda el primer texto tras invalidar");

const dirtyState = stateWith({
  [starterId]: approvalFor(starterId),
  ghost: approvalFor("ghost"),
  wrongId: { ...approvalFor(starterId), textId: "otro" },
  wrongVersion: approvalFor(starterId, 0, 99),
  badRule: { ...approvalFor(starterId), achievedRuleIndex: 9 },
});
assertEqual(Object.keys(readApprovals(dirtyState, realDeps)), [starterId], "Aprobaciones corruptas se ignoran");

const walkModel = deriveProgress(stateWith(walkApprovals), walkDeps, "S");
const snapshot = buildDebugSnapshot(stateWith(walkApprovals), walkModel, {
  textId: "B1",
  mode: "progress",
  ruleName: PROGRESS_RULE_NAMES[0],
  correct: 18,
  total: 20,
  extraCount: 0,
  invalidAudio: false,
  removalReason: null,
});
assertEqual(snapshot.approvalIds, ["A", "B", "S"], "Snapshot solo con IDs");
assertEqual(snapshot.parent, "B", "Snapshot incluye padre derivado");
assert(!JSON.stringify(snapshot).includes("Привет"), "Snapshot sin texto ruso");

for (const relativePath of [
  "src/lib/dictado-progress.ts",
  "src/lib/dictado-progress-store.ts",
]) {
  const source = fs.readFileSync(path.join(root, relativePath), "utf8");
  for (const forbidden of ["useSrs", "ruso-srs-store", "gameStats", "resetAll", "mistakes", "cards"]) {
    assert(!source.includes(forbidden), `${relativePath}: referencia prohibida ${forbidden}`);
  }
}

// --- i18n -----------------------------------------------------------------
function checkI18n() {
  const file = path.join(root, "src/lib/i18n.ts");
  const source = fs.readFileSync(file, "utf8");
  const parsed = ts.createSourceFile(file, source, ts.ScriptTarget.ES2019, true, ts.ScriptKind.TS);
  let uiObject = null;
  parsed.forEachChild((node) => {
    if (!ts.isVariableStatement(node)) return;
    for (const declaration of node.declarationList.declarations) {
      if (declaration.name.getText(parsed) !== "UI" || !declaration.initializer) continue;
      let initializer = declaration.initializer;
      if (ts.isAsExpression(initializer)) initializer = initializer.expression;
      if (ts.isObjectLiteralExpression(initializer)) uiObject = initializer;
    }
  });
  assert(Boolean(uiObject), "No se encontró el objeto UI en i18n.ts");
  if (!uiObject) return;

  const entries = new Map();
  for (const property of uiObject.properties) {
    if (!ts.isPropertyAssignment(property) || !ts.isObjectLiteralExpression(property.initializer)) {
      continue;
    }
    const values = {};
    for (const translation of property.initializer.properties) {
      if (!ts.isPropertyAssignment(translation)) continue;
      const lang = translation.name.getText(parsed);
      if (
        (lang === "es" || lang === "en") &&
        ts.isStringLiteralLike(translation.initializer)
      ) {
        values[lang] = translation.initializer.text;
      }
    }
    entries.set(property.name.getText(parsed), values);
  }

  for (const [key, values] of entries) {
    assert((values.es ?? "").trim().length > 0, `i18n ${key}: falta texto en es`);
    assert((values.en ?? "").trim().length > 0, `i18n ${key}: falta texto en en`);
  }

  const expectedKeys = [
    "dictStatusAvailable",
    "dictStatusLocked",
    "dictStatusNotApproved",
    "dictStatusApproved",
    "dictTitleLevel",
    "dictBreadcrumbLevel",
    "dictLevels",
    "dictChooseLevel",
    "dictLevelA1",
    "dictLevelA2",
    "dictLevelB1",
    "dictLevelB2",
    "dictLevelProgress",
    "dictLevelLocked",
    "dictTempUnlockNotice",
    "dictAllLevelsNote",
    "dictChainTitle",
    "dictChainStep",
    "dictChainProgress",
    "dictChainHint",
    "dictChainNext",
    "dictRuleRequired",
    "dictBestMatch",
    "dictNoParent",
    "dictAlwaysAvailable",
    "dictPath",
    "dictLockedReason",
    "dictRepeatPractice",
    "dictPracticeNotice",
    "dictAttemptPractice",
    "dictAttemptNormal",
    "dictPracticeUnavailable",
    "dictRelockNotice",
    "dictRelockKeptLevel",
    "dictStillUnlocked",
    "dictNoOtherChange",
    "dictExtraWords",
    "dictNextTitle",
    "dictNoNextText",
    "dictSeenProgress",
    "dictCorrectCount",
    "dictClearAction",
    "dictClearConfirm",
    "dictClearNotice",
    "dictHelpSeen",
    "dictHelpParent",
  ];
  for (const key of expectedKeys) {
    assert(entries.has(key), `i18n: falta la clave ${key}`);
  }
  assert(
    (entries.get("dictRuleIgnore")?.es ?? "").includes("puntuación"),
    "dictRuleIgnore debe decir puntuación en es"
  );
  assert(
    (entries.get("dictRuleIgnore")?.en ?? "").includes("punctuation"),
    "dictRuleIgnore debe decir punctuation en en"
  );
}

checkI18n();

if (errors.length > 0) {
  console.error(`Dictado: ${errors.length} error(es)`);
  for (const error of errors) console.error(` - ${error}`);
  process.exit(1);
}
console.log(
  `Dictado OK: ${DICTADO_TEXTS.length} textos, ${DICTADO_LEVELS.length} niveles, ` +
    `${DICTADO_TEXTS.reduce((sum, text) => sum + text.phrases.length, 0)} frases ` +
    `(${DICTADO_LEVELS.map((level) => `${level}:${DICTADO_PHRASE_TARGETS[level]}`).join(" · ")}), ` +
    `${starterOnlySeen.size} palabras vistas, contención máxima ${maxContainment.toFixed(1)}%, ` +
    `${starterOnlyUnlocked.size} desbloqueados en cadena, ${initialBranches.roots.length} raíces, ` +
    `${initialBranches.order.length} textos en ramas informativas, validador y fixtures correctos.`
);
