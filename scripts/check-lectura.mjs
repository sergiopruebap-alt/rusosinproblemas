// Validador reproducible del corpus de Lectura y de su sesión en memoria.
// Usa el cargador común para ejecutar la misma lógica TS que la UI.

import { createEscuchaLoader } from "./escucha-loader.mjs";

const loadModule = createEscuchaLoader();
const errors = [];

function assert(condition, message) {
  if (!condition) errors.push(message);
}

const types = loadModule("src/lib/lectura-types.ts");
const corpus = loadModule("src/lib/lectura-corpus.ts");
const sessionModule = loadModule("src/lib/lectura-session.ts");
const {
  LECTURA_CONTENT_VERSION,
  LECTURA_LEVELS,
  LECTURA_QUESTIONS,
  LECTURA_PASS_MARK,
  LECTURA_PASS_RATIO,
  countLecturaClauses,
  countLecturaWords,
} = types;
const { LECTURA_CORPUS, getLecturaContextsForLevel } = corpus;
const {
  createLecturaSession,
  getLecturaContextStats,
  getLecturaLevelStats,
  getUnlockedLecturaContextIds,
  markLecturaRead,
  recordLecturaAttempt,
  resetLecturaContextAttempts,
} = sessionModule;

const EXPECTED_COUNTS = { A1: 18, A2: 18, B1: 18, B2: 18 };
const EXPECTED_AVERAGE_ORDER = { A1: 9, A2: 15, B1: 21, B2: 27 };
const LEGACY_IDS = new Set([
  "a1-esenin",
  "a1-mikroteksty",
  "a1-pushkin-1799",
  "a1-gagarin-vnuk",
  "a1-nesterova",
  "a2-pushkin-goncharova",
  "a2-pushkin-v-moskve",
  "a2-izvestnye-lyudi",
  "a2-korolev-pamyatnik",
  "a2-pushkin-lycey",
  "a2-kovalevskaya",
  "a2-korolev-audio",
  "b1-borodin-rimsky",
  "b1-einstein",
  "b1-vasnetsov",
  "b1-chekhov-chayka",
  "b1-chekhov-biografiya",
  "b1-gilyarovsky",
  "b1-shukhov",
  "b2-bazhov",
  "b2-neizvestny",
  "b2-muldashev",
  "b2-olya-zhuranova",
]);
const TRAP_KINDS = new Set([
  "persona",
  "lugar",
  "tiempo",
  "numero",
  "causa",
  "negacion",
  "inferencia",
  "evidencia",
]);
// Cirílico, latino y griego (divulgación científica), dígitos, marcas
// diacríticas y puntuación/símbolos. Se rechazan letras de otros alfabetos.
const cyrillicOnly = /^[\p{Script=Cyrillic}\p{Script=Latin}\p{Script=Greek}\p{N}\p{M}\s\p{P}\p{S}]+$/u;

assert(LECTURA_CONTENT_VERSION === 1, "contentVersion debe ser 1");
assert(LECTURA_QUESTIONS === 18, "deben ser 18 preguntas");
assert(LECTURA_PASS_MARK === 15, "la compuerta debe ser 15/18");
assert(LECTURA_PASS_RATIO === 0.8, "el umbral debe ser 0.8");

const allIds = new Set();
const allItemIds = new Set();
const allOptionIds = new Set();
const wordTotals = {};

for (const level of LECTURA_LEVELS) {
  const contexts = getLecturaContextsForLevel(level);
  assert(
    contexts.length === EXPECTED_COUNTS[level],
    `${level}: ${contexts.length} contextos, esperados ${EXPECTED_COUNTS[level]}`
  );
  wordTotals[level] = { sum: 0, count: 0 };

  contexts.forEach((context, index) => {
    assert(!allIds.has(context.id), `${context.id}: id duplicado`);
    allIds.add(context.id);
    assert(context.level === level, `${context.id}: nivel incorrecto`);
    assert(context.labelRu.length > 0, `${context.id}: falta etiqueta rusa`);
    assert(
      context.title.es.length > 0 && context.title.en.length > 0,
      `${context.id}: título incompleto`
    );
    assert(
      context.description.es.length > 0 && context.description.en.length > 0,
      `${context.id}: descripción incompleta`
    );
    assert(
      context.source.label.length > 0 && context.source.reference.length > 0,
      `${context.id}: procedencia incompleta`
    );
    if (!LEGACY_IDS.has(context.id)) {
      assert(
        typeof context.source.url === "string" && /^https:\/\//.test(context.source.url),
        `${context.id}: falta sourceUrl con HTTPS`
      );
    }
    assert(
      context.paragraphs.length >= 6 && context.paragraphs.length <= 12,
      `${context.id}: entre 6 y 12 párrafos`
    );
    assert(
      context.paragraphs.every((paragraph) => cyrillicOnly.test(paragraph)),
      `${context.id}: párrafo con caracteres no cirílicos`
    );
    const expectedRequires = index === 0 ? [] : [contexts[index - 1].id];
    assert(
      JSON.stringify(context.requires) === JSON.stringify(expectedRequires),
      `${context.id}: requires debe ser secuencial ${JSON.stringify(expectedRequires)}`
    );

    assert(context.items.length === LECTURA_QUESTIONS, `${context.id}: 18 preguntas`);
    const phases = { comprension: 0, inferencia: 0, evidencia: 0 };
    for (const [itemIndex, item] of context.items.entries()) {
      const prefix = item.id;
      assert(!allItemIds.has(prefix), `${prefix}: id duplicado`);
      allItemIds.add(prefix);
      assert(item.contextId === context.id, `${prefix}: contextId incorrecto`);
      assert(item.level === level, `${prefix}: nivel incorrecto`);
      assert(item.number === itemIndex + 1, `${prefix}: numeración incorrecta`);
      assert(item.phase in phases, `${prefix}: fase desconocida ${item.phase}`);
      phases[item.phase] += 1;
      assert(TRAP_KINDS.has(item.trap), `${prefix}: trampa desconocida ${item.trap}`);
      assert(item.promptRu.includes("?"), `${prefix}: pregunta rusa sin ?`);
      assert(
        item.prompt.es.includes("?") && item.prompt.en.includes("?"),
        `${prefix}: pregunta ES/EN sin ?`
      );
      assert(
        item.evidenceIndex >= 1 && item.evidenceIndex <= context.paragraphs.length,
        `${prefix}: índice de párrafo fuera de rango`
      );
      assert(item.evidenceRu.trim().length > 0, `${prefix}: falta el hecho literal de evidencia`);
      assert(item.options.length === 5, `${prefix}: 5 opciones`);
      assert(
        new Set(item.options.map((option) => option.id)).size === 5,
        `${prefix}: ids de opción duplicados`
      );
      assert(
        new Set(item.options.map((option) => option.ru)).size === 5,
        `${prefix}: textos de opción duplicados`
      );
      for (const option of item.options) {
        assert(!allOptionIds.has(option.id), `${option.id}: id duplicado`);
        allOptionIds.add(option.id);
        assert(cyrillicOnly.test(option.ru), `${option.id}: opción no cirílica`);
      }
      const correct = item.options.find((option) => option.id === item.answerId);
      assert(!!correct, `${prefix}: answerId inexistente`);
      if (correct) {
        assert(
          correct.why.es === "" && correct.why.en === "",
          `${prefix}: la correcta no lleva explicación de error`
        );
        wordTotals[level].sum += countLecturaWords(correct.ru);
        wordTotals[level].count += 1;
      }
      for (const option of item.options) {
        if (option.id === item.answerId) continue;
        assert(
          option.why.es.length > 0 && option.why.en.length > 0,
          `${option.id}: falta explicación ES/EN`
        );
      }
      assert(
        item.metrics.words === countLecturaWords(
          item.options.find((option) => option.id === item.answerId)?.ru ?? ""
        ),
        `${prefix}: words no coincide`
      );
      assert(item.metrics.newWords > 0, `${prefix}: newWords debe ser positivo`);
      assert(
        item.metrics.clauses === countLecturaClauses(
          item.options.find((option) => option.id === item.answerId)?.ru ?? ""
        ),
        `${prefix}: clauses no coincide`
      );
    }
    assert(phases.comprension === 6, `${context.id}: 6 de comprensión`);
    assert(phases.inferencia === 6, `${context.id}: 6 de inferencia`);
    assert(phases.evidencia === 6, `${context.id}: 6 de evidencia`);
    assert(
      context.items.filter((item) => item.kind === "directa").length === 6,
      `${context.id}: 6 directas`
    );
    assert(
      context.items.filter((item) => item.kind === "criterio").length === 12,
      `${context.id}: 12 de criterio`
    );
  });
}

assert(LECTURA_CORPUS.length === 72, `catálogo de ${LECTURA_CORPUS.length} contextos, esperado 72`);
assert(allOptionIds.size === 72 * 18 * 5, `${allOptionIds.size} opciones, esperadas 6480`);

const averages = {};
for (const level of LECTURA_LEVELS) {
  averages[level] = Math.round(wordTotals[level].sum / wordTotals[level].count);
  assert(
    Math.abs(averages[level] - EXPECTED_AVERAGE_ORDER[level]) <= 2,
    `${level}: media ${averages[level]}, esperada ~${EXPECTED_AVERAGE_ORDER[level]}`
  );
}
for (let i = 1; i < LECTURA_LEVELS.length; i += 1) {
  const previous = averages[LECTURA_LEVELS[i - 1]];
  const current = averages[LECTURA_LEVELS[i]];
  assert(current > previous, `${LECTURA_LEVELS[i]}: media ${current} debe superar ${previous}`);
}

// La sesión solo avanza con 15/18 y todas respondidas; el primer intento manda.
const session = createLecturaSession("A1");
const firstContext = LECTURA_CORPUS[0];
assert(
  getUnlockedLecturaContextIds(LECTURA_CORPUS, session).includes(firstContext.id),
  "el primer contexto debe estar abierto"
);
for (const item of firstContext.items.slice(0, LECTURA_PASS_MARK)) {
  const { session: next } = recordLecturaAttempt(session, item.id, true);
  Object.assign(session, next);
}
assert(
  !getLecturaContextStats(session, firstContext).passed,
  "14/18 no debe abrir el siguiente contexto"
);
for (const item of firstContext.items.slice(LECTURA_PASS_MARK)) {
  const { session: next } = recordLecturaAttempt(session, item.id, true);
  Object.assign(session, next);
}
assert(getLecturaContextStats(session, firstContext).passed, "15/18 debe superar el contexto");
assert(
  getUnlockedLecturaContextIds(LECTURA_CORPUS, session).includes(LECTURA_CORPUS[1].id),
  "el segundo contexto debe abrirse tras superar el primero"
);
const marked = markLecturaRead(session, firstContext.id);
assert(marked.readContextIds[firstContext.id] === true, "markLecturaRead no marca la lectura");
const reset = resetLecturaContextAttempts(marked, firstContext.id, firstContext.items);
assert(
  getLecturaContextStats(reset, firstContext).answered === 0,
  "repetir debe borrar las notas del contexto"
);
assert(reset.readContextIds[firstContext.id] === true, "repetir no debe borrar la lectura confirmada");
const levelStats = getLecturaLevelStats(session, getLecturaContextsForLevel("A1"));
assert(levelStats.passedContexts === 1, `levelStats.passedContexts=${levelStats.passedContexts}`);

if (errors.length) {
  console.error(`Lectura: ${errors.length} errores`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Lectura OK · ${LECTURA_CORPUS.length} textos · ${allItemIds.size} preguntas · ${allOptionIds.size} opciones · medias ${LECTURA_LEVELS.map((level) => `${level}=${averages[level]}`).join(" ")}`
);
