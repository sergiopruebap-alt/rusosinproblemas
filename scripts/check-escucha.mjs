// Validador reproducible del corpus y de la sesión de Escucha.
// Usa el cargador común para ejecutar la misma lógica TS que la UI.
// Todos los contextos con `parts` se validan con las reglas v3; los antiguos
// contextos clásicos, si quedara alguno, conservan sus reglas propias.

import { createEscuchaLoader } from "./escucha-loader.mjs";

const loadModule = createEscuchaLoader();
const errors = [];

function assert(condition, message) {
  if (!condition) errors.push(message);
}

const types = loadModule("src/lib/escucha-types.ts");
const corpus = loadModule("src/lib/escucha-corpus.ts");
const session = loadModule("src/lib/escucha-session.ts");
const {
  ESCUCHA_LEVELS,
  ESCUCHA_CONTENT_VERSION,
  ESCUCHA_PASS_RATIO,
  countEscuchaClauses,
  countEscuchaWords,
  isEscuchaV3Context,
} = types;
const { ESCUCHA_CONTEXTS, getEscuchaContextsForLevel } = corpus;
const {
  createEscuchaSession,
  recordEscuchaAttempt,
  getEscuchaContextStats,
  getUnlockedEscuchaContextIds,
  getEscuchaLevelStats,
  resetEscuchaContextAttempts,
} = session;

const EXPECTED_CONTEXT_COUNTS = { A1: 7, A2: 8, B1: 10, B2: 10 };
const EXPECTED_PROVIDER = { svetlana: "edge", dmitry: "edge" };
const VALID_ROLES = new Set(["dialogue", "narrator", "option"]);
const VALID_VOICES = new Set(Object.keys(EXPECTED_PROVIDER));
const trapKinds = new Set([
  "direccion",
  "lugar",
  "tiempo",
  "numero",
  "negacion",
  "persona",
  "caso",
  "palabra",
]);
const cyrillicOnly = /^[\u0400-\u04FFёЁ0-9\s.,!?;:«»()\-—]+$/u;

assert(ESCUCHA_CONTENT_VERSION === 3, "contentVersion debe ser 3");
assert(ESCUCHA_PASS_RATIO === 0.8, "el umbral debe ser 0.8");

function validateSharedContext(context, level, ids, story, storyIds) {
  assert(context.labelRu.length > 0, `${context.id}: falta etiqueta rusa`);
  assert(
    context.title.es.length > 0 && context.title.en.length > 0,
    `${context.id}: título incompleto`
  );
  assert(
    context.description.es.length > 0 && context.description.en.length > 0,
    `${context.id}: descripción incompleta`
  );
  for (const parent of context.requires) {
    assert(
      ids.has(parent) || ESCUCHA_CONTEXTS.some((entry) => entry.id === parent),
      `${context.id}:requisito ${parent} no existe`
    );
  }
  assert(storyIds.size === story.length, `${context.id}: ids de fragmento duplicados`);
  assert(
    story.every((segment) => cyrillicOnly.test(segment.text)),
    `${context.id}: fragmento con caracteres no cirílicos`
  );
  assert(context.items.every((item) => item.level === level), `${context.id}: contexto con nivel incorrecto`);
}

function validateSharedItem(item, context, storyIds, ids) {
  const prefix = item.id;
  assert(!ids.has(item.id), `${prefix}: id duplicado`);
  ids.add(item.id);
  assert(item.contextId === context.id, `${prefix}: contextId incorrecto`);
  assert(cyrillicOnly.test(item.audio), `${prefix}: audio con caracteres no cirílicos`);
  assert(trapKinds.has(item.trap), `${prefix}: tipo de trampa desconocido ${item.trap}`);
  assert(item.options.length === 5, `${prefix}: debe tener 5 opciones`);
  assert(
    new Set(item.options.map((option) => option.id)).size === 5,
    `${prefix}: ids de opciones duplicados`
  );
  assert(
    new Set(item.options.map((option) => option.text)).size === 5,
    `${prefix}: textos de opciones duplicados`
  );
  for (const option of item.options) {
    assert(cyrillicOnly.test(option.text), `${prefix}: opción con caracteres no cirílicos (${option.id})`);
  }
  const correct = item.options.find((option) => option.id === item.answerId);
  assert(!!correct, `${prefix}: answerId no existe`);
  if (correct) {
    assert(
      correct.why.es === "" && correct.why.en === "",
      `${prefix}: la respuesta correcta no debe tener explicación de error`
    );
  }
  for (const option of item.options) {
    if (option.id === item.answerId) continue;
    assert(
      option.why.es.length > 0 && option.why.en.length > 0,
      `${prefix}: falta explicación en ${option.id}`
    );
  }
  assert(
    item.source.label.length > 0 && item.source.reference.length > 0,
    `${prefix}: procedencia incompleta`
  );
  for (const segmentId of item.segmentIds ?? []) {
    assert(storyIds.has(segmentId), `${prefix}: el fragmento ${segmentId} no existe`);
  }
  assert(item.metrics.words === countEscuchaWords(item.audio), `${prefix}: words no coincide`);
  assert(item.metrics.chars === item.audio.length, `${prefix}: chars no coincide`);
  assert(item.metrics.clauses === countEscuchaClauses(item.audio), `${prefix}: clauses no coincide`);
  assert(item.metrics.newWords > 0, `${prefix}: newWords debe ser positivo`);
  return correct;
}

function validateClassicContext(context, story, storyIds, ids) {
  if (story.length > 0) {
    assert(story.length >= 20, `${context.id}: la historia debe tener al menos 20 fragmentos`);
    assert(
      story.every((segment) => (segment.speaker ?? "").length > 0),
      `${context.id}: falta hablante en un fragmento`
    );
  }
  assert(
    context.items.length >= 5 && context.items.length <= 13,
    `${context.id}: tamaño fuera de 5..13`
  );
  const first = context.items[0];
  const last = context.items[context.items.length - 1];
  if (!context.parts?.length) {
    assert(
      countEscuchaWords(last.audio) > countEscuchaWords(first.audio),
      `${context.id}: el último audio debe ser más largo que el primero`
    );
    assert(
      last.metrics.newWords > first.metrics.newWords,
      `${context.id}: el último ejercicio debe aportar más vocabulario nuevo`
    );
  }
  for (const item of context.items) {
    assert(!item.kind || item.kind === "classic", `${item.id}: kind clásico inesperado`);
    assert(!item.paraphrase, `${item.id}: un ítem clásico no puede ser paráfrasis`);
    const correct = validateSharedItem(item, context, storyIds, ids);
    if (story.length > 0 && correct) {
      assert(!!item.prompt && item.prompt.es.length > 0 && item.prompt.en.length > 0, `${item.id}: falta pregunta en los dos idiomas`);
      assert(item.segmentIds?.length > 0, `${item.id}: falta segmentIds`);
      assert(item.audio === correct.text, `${item.id}: en una historia, audio debe ser la frase correcta`);
      const quoted = (item.segmentIds ?? [])
        .map((segmentId) => story.find((segment) => segment.id === segmentId)?.text ?? "")
        .join(" ");
      assert(quoted.includes(correct.text), `${item.id}: la respuesta correcta no aparece en los fragmentos citados`);
    } else {
      assert(!item.prompt && !item.segmentIds, `${item.id}: campos de historia en un contexto sin historia`);
    }
  }
}

function validateV3Context(context, ids) {
  const story = context.story ?? [];
  const parts = context.parts ?? [];
  const speakers = context.speakers ?? [];
  const items = context.items;
  const clipKeys = new Set();

  assert(
    story.length === 48,
    `${context.id}: la historia debe tener 48 intervenciones de audio`
  );
  assert(parts.length === 6, `${context.id}: la historia debe tener 6 partes`);
  assert(items.length === 18, `${context.id}: la historia debe tener 18 ejercicios`);
  assert(
    items.filter((item) => item.kind === "part").length === 6,
    `${context.id}: deben ser 6 ejercicios de parte`
  );
  assert(
    items.filter((item) => item.kind === "final").length === 12,
    `${context.id}: deben ser 12 preguntas finales`
  );

  const speakerIds = new Set(speakers.map((speaker) => speaker.id));
  assert(speakers.length >= 4, `${context.id}: el registro debe tener al menos 4 hablantes`);
  assert(speakerIds.size === speakers.length, `${context.id}: ids de hablante duplicados`);
  for (const expectedId of ["anna", "dmitry", "narrator", "option"]) {
    assert(speakerIds.has(expectedId), `${context.id}: falta el hablante ${expectedId}`);
  }
  for (const speaker of speakers) {
    assert(VALID_VOICES.has(speaker.voiceId), `${speaker.id}: voz no canónica ${speaker.voiceId}`);
    assert(VALID_ROLES.has(speaker.role), `${speaker.id}: rol no válido ${speaker.role}`);
    assert(
      speaker.expectedProvider === EXPECTED_PROVIDER[speaker.voiceId],
      `${speaker.id}: proveedor no canónico`
    );
  }
  assert(
    speakers.find((speaker) => speaker.id === "anna")?.voiceId === "svetlana",
    `${context.id}: Anna debe usar Svetlana`
  );
  assert(
    speakers.find((speaker) => speaker.id === "dmitry")?.voiceId === "dmitry",
    `${context.id}: Dmitry debe usar Edge Dmitry`
  );

  const storyIds = new Set(story.map((segment) => segment.id));
  assert(storyIds.size === story.length, `${context.id}: ids de fragmento duplicados`);
  for (const segment of story) {
    assert(!!segment.speakerId, `${segment.id}: falta speakerId`);
    assert(speakerIds.has(segment.speakerId), `${segment.id}: speakerId no existe`);
    const speaker = speakers.find((entry) => entry.id === segment.speakerId);
    assert(
      speaker?.role === "dialogue" || speaker?.role === "narrator",
      `${segment.id}: la historia necesita un hablante de diálogo o narrador`
    );
  }

  const partIds = new Set(parts.map((part) => part.id));
  const coveredSegments = [];
  for (const part of parts) {
    assert(part.segmentIds.length === 8, `${part.id}: cada parte debe tener 8 fragmentos`);
    assert(!!part.audioKey, `${part.id}: falta audioKey`);
    assert(!clipKeys.has(part.audioKey), `${part.id}: audioKey duplicado ${part.audioKey}`);
    clipKeys.add(part.audioKey);
    assert(part.label.es.length > 0 && part.label.en.length > 0, `${part.id}: etiqueta incompleta`);
    for (const segmentId of part.segmentIds) {
      assert(storyIds.has(segmentId), `${part.id}: el fragmento ${segmentId} no existe`);
      coveredSegments.push(segmentId);
    }
  }
  assert(
    coveredSegments.length === story.length,
    `${context.id}: las partes deben cubrir cada intervención una sola vez`
  );
  assert(new Set(coveredSegments).size === story.length, `${context.id}: las partes no cubren todas las intervenciones`);

  for (const item of items) {
    const prefix = item.id;
    assert(item.kind === "part" || item.kind === "final", `${prefix}: kind v3 inválido`);
    assert(item.paraphrase === true, `${prefix}: la respuesta correcta debe ser paráfrasis`);
    assert(!!item.audioKey, `${prefix}: falta audioKey`);
    assert(!clipKeys.has(item.audioKey), `${prefix}: audioKey duplicado ${item.audioKey}`);
    clipKeys.add(item.audioKey);
    if (item.kind === "final") {
      assert(!!item.promptAudioId, `${prefix}: falta promptAudioId`);
      assert(!clipKeys.has(item.promptAudioId), `${prefix}: promptAudioId duplicado ${item.promptAudioId}`);
      clipKeys.add(item.promptAudioId);
      assert(cyrillicOnly.test(item.promptAudioText ?? ""), `${prefix}: promptAudioText no es ruso`);
    } else {
      assert(!item.promptAudioId && !item.promptAudioText, `${prefix}: un ejercicio de parte no lleva audio de enunciado`);
    }
    assert(!!item.prompt && item.prompt.es.length > 0 && item.prompt.en.length > 0, `${prefix}: falta texto de enunciado en los dos idiomas`);
    assert(item.segmentIds?.length > 0, `${prefix}: falta evidencia en segmentIds`);

    if (item.kind === "part") {
      assert(!item.prompt.es.includes("?") && !item.prompt.en.includes("?"), `${prefix}: una pausa no debe formular pregunta`);
      assert(!!item.partId && partIds.has(item.partId), `${prefix}: partId no existe`);
      const part = parts.find((entry) => entry.id === item.partId);
      for (const segmentId of item.segmentIds ?? []) {
        assert(part?.segmentIds.includes(segmentId), `${prefix}: el fragmento ${segmentId} no pertenece a ${item.partId}`);
      }
    } else {
      assert(item.prompt.es.includes("?"), `${prefix}: una pregunta final debe formular pregunta`);
      assert(!item.partId, `${prefix}: una pregunta final no debe tener partId`);
    }

    const correct = validateSharedItem(item, context, storyIds, ids);
    if (!correct) continue;
    assert(!!correct.audioText && !!correct.revealText, `${prefix}: la correcta necesita audioText y revealText`);
    assert(correct.audioText === correct.revealText, `${prefix}: la paráfrasis revelada debe coincidir con el audio`);
    const quoted = (item.segmentIds ?? [])
      .map((segmentId) => story.find((segment) => segment.id === segmentId)?.text ?? "")
      .join(" ");
    assert(!quoted.includes(correct.audioText), `${prefix}: la correcta debe ser paráfrasis, no literal`);

    for (const option of item.options) {
      assert(!!option.audioText && !!option.revealText, `${prefix}: falta texto de audio o revelado en ${option.id}`);
      assert(cyrillicOnly.test(option.audioText), `${prefix}: audioText no ruso en ${option.id}`);
      assert(option.audioText === option.revealText, `${prefix}: revealText debe coincidir con audioText en ${option.id}`);
      assert(!!option.audioKey, `${prefix}: falta audioKey en ${option.id}`);
      assert(!clipKeys.has(option.audioKey), `${prefix}: audioKey duplicado ${option.audioKey}`);
      clipKeys.add(option.audioKey);
      assert(option.voiceId === "svetlana", `${prefix}: las opciones usan Svetlana (${option.id})`);
      assert(option.role === "option", `${prefix}: rol de opción inválido (${option.id})`);
    }
  }
  assert(clipKeys.size === 126, `${context.id}: se esperaban 126 clips declarados, hay ${clipKeys.size}`);
}

const ids = new Set();
for (const level of ESCUCHA_LEVELS) {
  const contexts = getEscuchaContextsForLevel(level);
  assert(
    contexts.length === EXPECTED_CONTEXT_COUNTS[level],
    `${level}: se esperaban ${EXPECTED_CONTEXT_COUNTS[level]} contextos, hay ${contexts.length}`
  );
  for (const context of contexts) {
    const story = context.story ?? [];
    const storyIds = new Set(story.map((segment) => segment.id));
    validateSharedContext(context, level, ids, story, storyIds);
    if (isEscuchaV3Context(context)) {
      validateV3Context(context, ids);
    } else {
      validateClassicContext(context, story, storyIds, ids);
    }
  }
}

// Progresión entre niveles: el audio medio crece de A1 a B2.
const levelWordAverages = ESCUCHA_LEVELS.map((level) => {
  const items = getEscuchaContextsForLevel(level).flatMap((context) => context.items);
  return items.reduce((sum, item) => sum + item.metrics.words, 0) / items.length;
});
for (let index = 1; index < levelWordAverages.length; index += 1) {
  assert(
    levelWordAverages[index] > levelWordAverages[index - 1],
    `la extensión media debe crecer de ${ESCUCHA_LEVELS[index - 1]} a ${ESCUCHA_LEVELS[index]}`
  );
}

// Puerta: 80 % y además todos los ejercicios respondidos.
const passTable = new Map([
  [5, 4], [6, 5], [7, 6], [8, 7], [9, 8], [10, 8], [11, 9], [12, 10], [13, 11], [18, 15],
]);
for (const [size, needed] of passTable) {
  const context = {
    id: `fake-${size}`,
    items: Array.from({ length: size }, (_, index) => ({ id: `fake-${size}-${index}` })),
  };
  const itemIds = context.items.map((item) => item.id);
  const full = createEscuchaSession("A1");
  for (const itemId of itemIds) full.firstAttempts[itemId] = true;
  for (let index = 0; index < size - needed; index += 1) {
    full.firstAttempts[itemIds[index]] = false;
  }
  assert(getEscuchaContextStats(full, context).passed, `${size}: ${needed} aciertos con ${size} respondidas deben aprobar`);

  const shy = { ...full, firstAttempts: { ...full.firstAttempts } };
  shy.firstAttempts[itemIds[size - needed]] = false;
  assert(!getEscuchaContextStats(shy, context).passed, `${size}: ${needed - 1} aciertos no deben aprobar`);

  const unanswered = createEscuchaSession("A1");
  for (let index = 0; index < needed; index += 1) {
    unanswered.firstAttempts[itemIds[index]] = true;
  }
  assert(!getEscuchaContextStats(unanswered, context).passed, `${size}: ${needed} aciertos sin responder todo no deben aprobar`);
  assert(getEscuchaContextStats(unanswered, context).answered === needed, `${size}: answered incorrecto`);
}

// Primer intento, repeticiones, nuevo intento y apertura por requisitos.
const firstContext = getEscuchaContextsForLevel("A1")[0];
const secondContext = getEscuchaContextsForLevel("A1")[1];
let s = createEscuchaSession("A1");
assert(getUnlockedEscuchaContextIds(getEscuchaContextsForLevel("A1"), s).includes(firstContext.id), "el primer contexto debe estar abierto");
assert(!getUnlockedEscuchaContextIds(getEscuchaContextsForLevel("A1"), s).includes(secondContext.id), "el segundo contexto debe estar cerrado");
const itemId = firstContext.items[0].id;
let attempt = recordEscuchaAttempt(s, itemId, false);
assert(attempt.first, "el primer intento debe contarse");
s = attempt.session;
attempt = recordEscuchaAttempt(s, itemId, true);
assert(!attempt.first, "una repetición no debe cambiar la nota");
assert(s.firstAttempts[itemId] === false, "la primera nota debe permanecer");
for (const item of firstContext.items) s = recordEscuchaAttempt(s, item.id, true).session;
s = { ...s, firstAttempts: { ...s.firstAttempts, [itemId]: true } };
const unlocked = getUnlockedEscuchaContextIds(getEscuchaContextsForLevel("A1"), s);
assert(unlocked.includes(secondContext.id), "el contexto siguiente debe abrirse al superar el piloto");
const reset = resetEscuchaContextAttempts(s, firstContext.id, firstContext.items);
assert(Object.keys(reset.firstAttempts).length === 0, "nuevo intento debe borrar solo este contexto");
const stats = getEscuchaLevelStats(s, getEscuchaContextsForLevel("A1"));
assert(stats.total === getEscuchaContextsForLevel("A1").reduce((sum, context) => sum + context.items.length, 0), "total de nivel incorrecto");
assert(stats.passedContexts >= 1, "debe contar contextos aprobados");

if (errors.length) {
  console.error(`Escucha: ${errors.length} errores`);
  for (const error of errors) console.error(` - ${error}`);
  process.exit(1);
}
const allItems = ESCUCHA_CONTEXTS.flatMap((context) => context.items);
console.log(
  `Escucha OK: ${ESCUCHA_CONTEXTS.length} contextos, ${allItems.length} ejercicios, ` +
    `v3=48 fragmentos/6 partes de 8/18 ejercicios/90 opciones, ` +
    `${levelWordAverages.map((value, index) => `${ESCUCHA_LEVELS[index]}=${Math.round(value)}`).join(" ")} palabras media`
);
